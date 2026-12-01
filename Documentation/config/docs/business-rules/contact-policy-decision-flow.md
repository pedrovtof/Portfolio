# Política de Decisão — Validação Client-Side, Gmail Web e Fallbacks (Contato)

## 1. Visão Geral

Este documento descreve as árvores de decisão executadas inteiramente no navegador quando o visitante envia o formulário da seção de contato ou utiliza as ações de cópia (`script/src/components/sections/ContactSection.jsx`).

O portfólio é um site estático, sem API HTTP interna: os dados digitados não são enviados para nenhum servidor próprio. No envio do formulário, o fluxo bloqueia reenvios duplicados durante um cooldown curto (`2000ms`), sanitiza e valida os campos de forma síncrona (`script/src/lib/contactValidation.js`), gera em conjunto a URL single-encoded do **Gmail Web** (`buildContactGmailComposeUrl`), o fallback `mailto:` (`buildContactMailtoUrl`) e o texto pronto para colar (`buildContactCopyText`), e abre o Gmail Web em nova aba via `openGmailComposeUrl` dentro do gesto de envio. Caso o navegador bloqueie o pop-up ou ocorra erro (retorno `false` ou exceção), os dados digitados são preservados e um banner acessível (`role="alert"`) oferece 3 ações: **Abrir no Gmail**, **Abrir cliente de e-mail** (`mailto:`) e **Copiar mensagem**. Em sucesso, o formulário é limpo, o cooldown de `2000ms` é ativado e um banner `role="status"` exibe as mesmas 3 ações, mantendo na barra direta o link `mailto:pedrovotf@gmail.com` acompanhado do botão **Copiar e-mail** em 1 clique.

---

## 2. Fluxogramas de Decisão

### 2.1 Fluxo Principal de Envio (Validação e Abertura do Gmail Web)

```mermaid
flowchart TD
    start_submit(["Início: visitante clica em Enviar no formulário de contato"]) --> prevent_default["Bloquear envio nativo (event.preventDefault)"]
    prevent_default --> check_cooldown{"Cooldown isSubmitting (2000ms) ativo?"}
    check_cooldown -->|"Sim"| end_cooldown(["Fim: submissão duplicada ignorada durante o cooldown"])
    check_cooldown -->|"Não"| clear_feedback["Limpar statusFeedback, resetar messageCopyStatus para idle e cancelar copyMessageTimerRef"]
    clear_feedback --> read_form[/"Ler subject, name, email e message do estado do formulário e locale ativo"/]
    read_form --> sanitize_inputs["Sanitizar campos com sanitizeText: normaliza quebras de linha, remove caracteres de controle e aplica trim"]

    %% Cadeia acumulativa de validacao (validateContactPayload)
    sanitize_inputs --> check_required{"subject, name e message preenchidos?"}
    check_required -->|"Não"| mark_1002["Acumular 1002 MISSING_REQUIRED_FIELDS em fieldErrors"]
    check_required -->|"Sim"| check_subject_len{"subject preenchido com tamanho menor que 4 ou maior que 150?"}
    mark_1002 --> check_subject_len

    check_subject_len -->|"Sim"| mark_1003["Acumular 1003 INVALID_SUBJECT_LENGTH em fieldErrors"]
    check_subject_len -->|"Não"| check_name_len{"name preenchido com tamanho menor que 2 ou maior que 100?"}
    mark_1003 --> check_name_len

    check_name_len -->|"Sim"| mark_1004["Acumular 1004 INVALID_NAME_LENGTH em fieldErrors"]
    check_name_len -->|"Não"| check_message_len{"message preenchida com tamanho menor que 4 ou maior que 2000?"}
    mark_1004 --> check_message_len

    check_message_len -->|"Sim"| mark_1005["Acumular 1005 INVALID_MESSAGE_LENGTH em fieldErrors"]
    check_message_len -->|"Não"| check_email_present{"email opcional foi informado?"}
    mark_1005 --> check_email_present

    check_email_present -->|"Não (vazio)"| check_any_error{"Algum erro registrado em primaryError?"}
    check_email_present -->|"Sim"| check_email_valid{"email com até 254 caracteres e formato válido?"}

    check_email_valid -->|"Não"| mark_1006["Acumular 1006 INVALID_EMAIL_FORMAT em fieldErrors"]
    check_email_valid -->|"Sim"| check_any_error
    mark_1006 --> check_any_error

    %% Decisao de validacao e disparo do Gmail Web
    check_any_error -->|"Sim (inválido)"| show_errors["Exibir erros por campo (aria-invalid) e banner role=alert com primaryError sem ações de envio"]
    show_errors --> end_invalid(["Fim: formulário mantido para correção, nenhuma aba aberta"])

    check_any_error -->|"Não (válido)"| build_payloads[["Gerar gmailUrl (buildContactGmailComposeUrl), mailtoUrl (buildContactMailtoUrl) e copyText (buildContactCopyText)"]]
    build_payloads --> check_gmail_guards{"openGmailComposeUrl: prefixo Gmail Web válido, query não vazia, sem CR/LF e targetWindow.open disponível?"}
    check_gmail_guards -->|"Não"| launch_error["Limpar fieldErrors, manter isSubmitting falso, preservar dados do formulário e manter botão Enviar habilitado"]
    check_gmail_guards -->|"Sim"| open_tab[["Executar targetWindow.open(gmailUrl, _blank) sem flag noopener em bloco try/catch"]]
    open_tab --> check_launched{"Nova aba retornada (não bloqueada por pop-up) e sem exceção?"}

    check_launched -->|"Não (pop-up bloqueado ou falha)"| launch_error
    launch_error --> show_launch_error[/"Exibir banner role=alert com t.contact.feedback.error e 3 ações: Abrir no Gmail, Abrir cliente de e-mail e Copiar mensagem"/]
    show_launch_error --> end_launch_error(["Fim: pop-up bloqueado ou falha na abertura, dados preservados com 3 ações de recuperação"])

    check_launched -->|"Sim"| neutralize_opener["Tentar neutralizar reverse tabnabbing atribuindo openedWindow.opener = null em try/catch"]
    neutralize_opener --> reset_form["Limpar fieldErrors, redefinir formulário e ativar cooldown isSubmitting por 2000ms (CONTACT_SUBMIT_COOLDOWN_MS)"]
    reset_form --> show_success[/"Exibir banner role=status com t.contact.feedback.success e 3 ações: Abrir no Gmail, Abrir cliente de e-mail e Copiar mensagem"/]
    show_success --> end_success(["Fim: Gmail Web aberto em nova aba e botão Enviar reabilitado após 2000ms"])
```

### 2.2 Fluxo de Cópia para a Área de Transferência (Mensagem e E-mail Direto)

```mermaid
flowchart TD
    start_copy(["Início: visitante clica em Copiar mensagem ou Copiar e-mail"]) --> resolve_text["Resolver texto alvo: statusFeedback.copyText ou DEFAULT_CONTACT_EMAIL"]
    resolve_text --> check_text{"Texto é string não vazia após trim?"}
    check_text -->|"Não"| copy_failed["Retornar false sem lançar exceção"]
    check_text -->|"Sim"| check_clipboard_api{"navigator.clipboard.writeText está disponível?"}

    check_clipboard_api -->|"Sim"| try_clipboard_api[["Executar await targetNavigator.clipboard.writeText(text) em try/catch"]]
    try_clipboard_api --> check_api_ok{"Clipboard API concluiu sem erro?"}
    check_api_ok -->|"Sim"| copy_ok["Retornar true"]
    check_api_ok -->|"Não (permissão negada ou erro)"| check_dom_fallback

    check_clipboard_api -->|"Não"| check_dom_fallback{"targetDocument, createElement, body e execCommand disponíveis?"}
    check_dom_fallback -->|"Não"| copy_failed
    check_dom_fallback -->|"Sim"| try_exec_copy[["Criar textarea readonly fora da tela, selecionar, executar document.execCommand(copy) e remover no finally"]]
    try_exec_copy --> check_exec_ok{"execCommand retornou true sem exceção?"}
    check_exec_ok -->|"Sim"| copy_ok
    check_exec_ok -->|"Não"| copy_failed

    copy_ok --> check_mounted_ok{"Componente ainda montado (isMountedRef.current)?"}
    check_mounted_ok -->|"Não"| end_unmounted(["Fim: atualização descartada após desmontagem do componente"])
    check_mounted_ok -->|"Sim"| set_copied[/"Definir status copied, cancelar timer anterior e agendar retorno para idle em 2500ms (COPY_FEEDBACK_DURATION_MS)"/]
    set_copied --> end_copied(["Fim: confirmação visual exibida por 2500ms e timer limpo no unmount"])

    copy_failed --> check_mounted_fail{"Componente ainda montado (isMountedRef.current)?"}
    check_mounted_fail -->|"Não"| end_unmounted
    check_mounted_fail -->|"Sim"| set_copy_error[/"Definir status error e exibir aviso acessível aria-live=polite com t.contact.copyError"/]
    set_copy_error --> end_copy_error(["Fim: falha na cópia comunicada sem quebrar a página"])
```

---

## 3. Especificações e Regras da Política

### 3.1 Etapas do Fluxo

| Ordem | Etapa | Responsável | Comportamento |
| :---: | :--- | :--- | :--- |
| **1** | **Proteção contra duplo envio** | `ContactSection` (`CONTACT_SUBMIT_COOLDOWN_MS = 2000`) | Bloqueia submissões repetidas enquanto `isSubmitting` estiver ativo (`disabled`, `aria-busy="true"`, ícone `Loader2` e texto `t.contact.submittingButton`). Ao iniciar um novo envio válido ou inválido, também limpa `statusFeedback`, reseta `messageCopyStatus` para `'idle'` e cancela `copyMessageTimerRef`. |
| **2** | **Sanitização** | `sanitizeText` | Converte `\r\n` em `\n`, remove caracteres de controle não imprimíveis (preservando tab e quebra de linha) e aplica `.trim()`. Valores que não são texto viram string vazia. |
| **3** | **Validação acumulativa** | `validateContactPayload` | Avalia todos os campos de uma vez. `fieldErrors` reúne todos os campos com falha, enquanto `primaryError` guarda o primeiro erro encontrado (`1002`–`1006`). |
| **4** | **Formatação compartilhada e builders** | `formatContactMessageParts`, `buildContactGmailComposeUrl`, `buildContactMailtoUrl`, `buildContactCopyText` | Usa `DEFAULT_CONTACT_EMAIL` (`pedrovotf@gmail.com`) como destinatário, aplica o prefixo de assunto do idioma e gera: (a) URL single-encoded do Gmail Web (`https://mail.google.com/mail/?view=cm&fs=1&to=...&su=...&body=...`), (b) URL `mailto:` de fallback e (c) texto multi-linha localizado pronto para colar. |
| **5** | **Abertura do Gmail Web em nova aba** | `openGmailComposeUrl(gmailUrl, targetWindow)` (injetável via prop `onOpenGmail`) | Verifica se `gmailUrl` é string iniciada por `https://mail.google.com/mail/?`, com query não vazia, sem caracteres `\r`/`\n` e com `targetWindow.open` disponível. Chama `targetWindow.open(gmailUrl, '_blank')` sem a feature `'noopener'` (permitindo detectar bloqueio de pop-up quando o retorno é `null`), neutraliza reverse tabnabbing via `openedWindow.opener = null` em `try/catch` e retorna `boolean`. |
| **6** | **Feedback e recuperação pós-envio** | `ContactSection` | Executa `onOpenGmail` dentro de `try/catch`, tratando exceção ou retorno explícito `false` como bloqueio/falha. **Sucesso**: limpa `fieldErrors`, redefine o formulário para `INITIAL_FORM`, ativa o cooldown de `2000ms` e exibe banner `role="status"` (`t.contact.feedback.success`) com 3 ações (**Abrir no Gmail** `<a target="_blank" rel="noopener noreferrer">`, **Abrir cliente de e-mail** `mailto:` e **Copiar mensagem**). **Pop-up bloqueado / falha**: limpa `fieldErrors`, **preserva os dados digitados**, mantém o botão habilitado e exibe banner `role="alert"` (`t.contact.feedback.error`) com as mesmas 3 ações. **Erro de validação**: mantém os dados, marca campos com `aria-invalid` e exibe `role="alert"` sem ações de envio. |
| **7** | **Cópia para área de transferência e limpeza** | `copyTextToClipboard` (injetável via prop `onCopyText`), `COPY_FEEDBACK_DURATION_MS = 2500` | Tenta `navigator.clipboard.writeText(text)` primeiro; se indisponível ou negado, cria um `<textarea readonly>` fora da tela, executa `document.execCommand('copy')` e remove o elemento no bloco `finally`, sempre resolvendo para `Promise<boolean>` sem lançar exceções. Usado tanto em **Copiar mensagem** (`handleCopyMessage`) quanto em **Copiar e-mail** (`handleCopyEmail`), exibindo confirmação por `2500ms` ou `t.contact.copyError` em `aria-live="polite"`. No `unmount`, `isMountedRef.current` é definido como `false` e os 3 timers (`cooldownTimerRef`, `copyMessageTimerRef`, `copyEmailTimerRef`) são limpos via `clearTimeout`. |

### 3.2 Precedência de Erros Acumulativos (`validateContactPayload`)

Quando vários campos falham ao mesmo tempo, todos aparecem em `error.fieldErrors`, mas `error.id` e `error.code` refletem o **primeiro erro encontrado**, nesta ordem:

1. `1002` — `MISSING_REQUIRED_FIELDS` (`subject`, `name`, `message`)
2. `1003` — `INVALID_SUBJECT_LENGTH` (menos de `4` ou mais de `150` caracteres)
3. `1004` — `INVALID_NAME_LENGTH` (menos de `2` ou mais de `100` caracteres)
4. `1005` — `INVALID_MESSAGE_LENGTH` (menos de `4` ou mais de `2000` caracteres)
5. `1006` — `INVALID_EMAIL_FORMAT` (quando `email` não está vazio e passa de `254` caracteres ou não corresponde a `/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/`)

Os limites vêm de `CONTACT_LIMITS` (`subjectMin`, `subjectMax`, `nameMin`, `nameMax`, `messageMin`, `messageMax`, `emailMax`). Cada descritor de `ContactErrorCode` mantém `id`, `code` e `status` (`400`) como referência semântica, embora nenhuma requisição HTTP seja feita.

### 3.3 Idioma, Mensagens, Prefixo de Assunto e Formatos Gerados

- **Mensagens de erro de validação**: `getContactErrorMessage` usa o idioma ativo do `LanguageProvider` (`pt-BR`, `en` ou `es`) e cai para `pt-BR` quando o idioma não é suportado.
- **Rótulos de ação e feedback (`translations.js`)**:
  - `contact.submittingButton`: `"Abrindo..."` (`pt-BR`), `"Opening..."` (`en`), `"Abriendo..."` (`es`) — exibido com ícone `Loader2` durante o cooldown de `2000ms` (`CONTACT_SUBMIT_COOLDOWN_MS`).
  - `contact.openGmail`: `"Abrir no Gmail"` (`pt-BR`), `"Open in Gmail"` (`en`), `"Abrir en Gmail"` (`es`).
  - `contact.openEmailClient`: `"Abrir cliente de e-mail"` (`pt-BR`), `"Open email client"` (`en`), `"Abrir cliente de correo"` (`es`).
  - `contact.copyMessage` / `contact.copiedMessage`: `"Copiar mensagem"` / `"Mensagem copiada!"` (`pt-BR`), `"Copy message"` / `"Message copied!"` (`en`), `"Copiar mensaje"` / `"¡Mensaje copiado!"` (`es`).
  - `contact.copyEmail` / `contact.copiedEmail`: `"Copiar e-mail"` / `"E-mail copiado!"` (`pt-BR`), `"Copy email"` / `"Email copied!"` (`en`), `"Copiar correo"` / `"¡Correo copiado!"` (`es`).
  - `contact.copyError`: `"Não foi possível copiar automaticamente."` (`pt-BR`), `"Could not copy automatically."` (`en`), `"No se pudo copiar automáticamente."` (`es`).
  - `contact.feedback.success`: aviso `role="status"` confirmando abertura do Gmail Web em nova aba, acompanhado das 3 ações (**Abrir no Gmail**, **Abrir cliente de e-mail** e **Copiar mensagem**).
  - `contact.feedback.error`: aviso `role="alert"` exibido quando `onOpenGmail` retorna `false` ou lança exceção (por exemplo, bloqueio de pop-up), preservando os campos preenchidos e oferecendo as mesmas 3 ações.
- **Prefixo aplicado ao assunto (`formatContactMessageParts`)**:
  - `pt-BR`: `"Portfólio proposta - "`
  - `en`: `"Portfolio inquiry - "`
  - `es`: `"Consulta sobre el portafolio - "`
- **Corpo da mensagem (`body`)**: `From: <nome>`, seguido de `Email: <email>` quando informado, uma linha em branco e a mensagem.
- **URL do Gmail Web (`buildContactGmailComposeUrl`)**: `https://mail.google.com/mail/?view=cm&fs=1&to=<recipient>&su=<formattedSubject>&body=<body>`, com codificação única (`encodeURIComponent`) em cada parâmetro.
- **Texto pronto para cópia (`buildContactCopyText`)**: usa rótulos localizados `Para` / `Assunto` (`pt-BR` e `es`) ou `To` / `Subject` (`en`), seguidos por linha em branco e `body`.

### 3.4 Limitações Conhecidas

- **Bloqueadores de pop-up**: navegadores podem bloquear a abertura automática da nova aba do Gmail Web. Para detectar com precisão o bloqueio (retorno `null`), `openGmailComposeUrl` evita a feature `'noopener'` no `window.open` e neutraliza reverse tabnabbing atribuindo `openedWindow.opener = null` logo em seguida. Quando bloqueado, o formulário preserva os dados digitados e o banner `role="alert"` oferece o link direto **Abrir no Gmail** (`target="_blank" rel="noopener noreferrer"`), o fallback **Abrir cliente de e-mail** (`mailto:`) e o botão **Copiar mensagem**.
- **Visitantes sem conta Gmail autenticada**: quem utiliza outro provedor de e-mail pode acionar **Abrir cliente de e-mail** (`mailto:`), clicar em **Copiar mensagem** para colar no cliente preferido ou usar o botão **Copiar e-mail** em 1 clique na barra direta (`pedrovotf@gmail.com`).
- **Restrições da área de transferência**: em contextos sem Clipboard API e sem suporte a `document.execCommand('copy')`, `copyTextToClipboard` retorna `false` sem lançar exceções e a interface comunica `t.contact.copyError` via `aria-live="polite"`.
- **Sem backend / rate limit no servidor**: o cooldown `CONTACT_SUBMIT_COOLDOWN_MS` (`2000ms`) atua apenas no navegador contra cliques duplicados acidentais. O envio real do e-mail acontece somente quando o visitante confirma o disparo no Gmail Web ou no próprio cliente de e-mail.

### 3.5 Arquivos Relacionados

- `script/src/components/sections/ContactSection.jsx`
- `script/src/lib/contactValidation.js`
- `script/src/data/portfolioData.js`
- `script/src/data/translations.js`
- `script/src/app/globals.css`
- `script/src/__tests__/components/ContactSection.test.jsx`
- `script/src/__tests__/lib/contactValidation.test.js`
- `script/src/__tests__/lib/translations.test.js`
