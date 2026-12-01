# Política de Decisão — Validação Client-Side e Abertura do `mailto:` (Contato)

## 1. Visão Geral

Este documento descreve a árvore de decisão executada inteiramente no navegador quando o visitante envia o formulário da seção de contato (`script/src/components/sections/ContactSection.jsx`).

O portfólio é um site estático, sem API HTTP interna: os dados digitados não são enviados para nenhum servidor próprio. O fluxo bloqueia reenvios duplicados durante um cooldown curto (`2000ms`), sanitiza e valida os campos de forma síncrona (`script/src/lib/contactValidation.js`), monta um link `mailto:` localizado e aciona diretamente `window.location.href` via `openMailtoUrl` dentro do gesto de envio. Caso a abertura falhe (exceção ou retorno `false`), os dados preenchidos são preservados e um banner acessível (`role="alert"`) exibe um link `mailto:` clicável de reserva; em sucesso, o formulário é limpo e um banner `role="status"` mantém o mesmo link de reserva ao lado do endereço `pedrovotf@gmail.com` sempre visível abaixo do botão.

---

## 2. Fluxograma de Decisão

```mermaid
flowchart TD
    start_submit(["Início: visitante clica em Enviar no formulário de contato"]) --> prevent_default["Bloquear envio nativo (event.preventDefault)"]
    prevent_default --> check_cooldown{"Cooldown isSubmitting (2000ms) ativo?"}
    check_cooldown -->|"Sim"| end_cooldown(["Fim: submissão duplicada ignorada durante o cooldown"])
    check_cooldown -->|"Não"| clear_feedback["Limpar statusFeedback anterior"]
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

    %% Decisao de validacao e disparo do mailto
    check_any_error -->|"Sim (inválido)"| show_errors["Exibir erros por campo (aria-invalid) e banner role=alert com primaryError sem link mailto"]
    show_errors --> end_invalid(["Fim: formulário mantido para correção, nenhum mailto aberto"])

    check_any_error -->|"Não (válido)"| build_mailto[["buildContactMailtoUrl: prefixo de assunto localizado e corpo From/Email/mensagem codificados"]]
    build_mailto --> check_mailto_guards{"openMailtoUrl: string mailto:, destino não vazio, sem CR/LF e targetWindow.location disponível?"}
    check_mailto_guards -->|"Não"| launch_error["Limpar fieldErrors, preservar dados do formulário e manter botão Enviar habilitado"]
    check_mailto_guards -->|"Sim"| assign_href[["Atribuir targetWindow.location.href = mailtoUrl em bloco try/catch"]]
    assign_href --> check_launched{"Disparo concluído sem exceção e com retorno diferente de false?"}

    check_launched -->|"Não (falha na abertura)"| launch_error
    launch_error --> show_launch_error[/"Exibir banner role=alert com t.contact.feedback.error e link mailto clicável de reserva"/]
    show_launch_error --> end_launch_error(["Fim: falha na abertura automática, dados preservados para nova tentativa ou link de reserva"])

    check_launched -->|"Sim"| reset_form["Limpar fieldErrors, redefinir formulário e ativar cooldown isSubmitting por 2000ms (clearTimeout no unmount)"]
    reset_form --> show_success[/"Exibir banner role=status com t.contact.feedback.success e link mailto clicável de reserva"/]
    show_success --> end_success(["Fim: navegação mailto acionada via window.location.href e botão reabilitado após 2000ms"])
```

---

## 3. Especificações e Regras da Política

### 3.1 Etapas do Fluxo

| Ordem | Etapa | Responsável | Comportamento |
| :---: | :--- | :--- | :--- |
| **1** | **Proteção contra duplo envio** | `ContactSection` (`MAILTO_COOLDOWN_MS = 2000`) | Bloqueia submissões repetidas enquanto `isSubmitting` estiver ativo (`disabled`, `aria-busy="true"`, ícone `Loader2` e texto `t.contact.submittingButton`). O timer de reabilitação é limpo no `unmount` via `useEffect`. |
| **2** | **Sanitização** | `sanitizeText` | Converte `\r\n` em `\n`, remove caracteres de controle não imprimíveis (preservando tab e quebra de linha) e aplica `.trim()`. Valores que não são texto viram string vazia. |
| **3** | **Validação acumulativa** | `validateContactPayload` | Avalia todos os campos de uma vez. `fieldErrors` reúne todos os campos com falha, enquanto `primaryError` guarda o primeiro erro encontrado (`1002`–`1006`). |
| **4** | **Montagem do `mailto:`** | `buildContactMailtoUrl` | Usa `DEFAULT_CONTACT_EMAIL` (`pedrovotf@gmail.com`) como destinatário, aplica o prefixo de assunto do idioma e codifica assunto e corpo com `encodeURIComponent`. |
| **5** | **Abertura do cliente de e-mail** | `openMailtoUrl(mailtoUrl, targetWindow)` (injetável via prop `onOpenMailto`) | Verifica se `mailtoUrl` é string iniciada por `mailto:`, com destino não vazio após o prefixo, sem caracteres `\r`/`\n` (prevenção de injeção CRLF) e com `targetWindow.location` disponível. Se válido, atribui `targetWindow.location.href = mailtoUrl` diretamente dentro do gesto de envio em `try / catch`, retornando `true` em sucesso ou `false` em entrada inválida ou exceção. |
| **6** | **Feedback e recuperação** | `ContactSection` | Executa `onOpenMailto` dentro de `try / catch` tratando exceção ou retorno explícito `false` como falha de abertura. **Sucesso**: limpa `fieldErrors`, redefine o formulário para `INITIAL_FORM`, ativa o cooldown de `2000ms` e exibe banner `role="status"` (`t.contact.feedback.success`) com link `mailto:` clicável de reserva. **Falha de abertura**: limpa `fieldErrors`, preserva os dados digitados, mantém o botão habilitado para nova tentativa e exibe banner `role="alert"` (`t.contact.feedback.error`) com link `mailto:` clicável de reserva. **Erro de validação**: mantém os dados, marca campos com `aria-invalid` e exibe banner `role="alert"` sem link `mailto:`. |

### 3.2 Precedência de Erros Acumulativos (`validateContactPayload`)

Quando vários campos falham ao mesmo tempo, todos aparecem em `error.fieldErrors`, mas `error.id` e `error.code` refletem o **primeiro erro encontrado**, nesta ordem:

1. `1002` — `MISSING_REQUIRED_FIELDS` (`subject`, `name`, `message`)
2. `1003` — `INVALID_SUBJECT_LENGTH` (menos de `4` ou mais de `150` caracteres)
3. `1004` — `INVALID_NAME_LENGTH` (menos de `2` ou mais de `100` caracteres)
4. `1005` — `INVALID_MESSAGE_LENGTH` (menos de `4` ou mais de `2000` caracteres)
5. `1006` — `INVALID_EMAIL_FORMAT` (quando `email` não está vazio e passa de `254` caracteres ou não corresponde a `/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/`)

Os limites vêm de `CONTACT_LIMITS` (`subjectMin`, `subjectMax`, `nameMin`, `nameMax`, `messageMin`, `messageMax`, `emailMax`). Cada descritor de `ContactErrorCode` mantém `id`, `code` e `status` (`400`) como referência semântica, embora nenhuma requisição HTTP seja feita.

### 3.3 Idioma, Mensagens e Prefixo de Assunto

- **Mensagens de erro de validação**: `getContactErrorMessage` usa o idioma ativo do `LanguageProvider` (`pt-BR`, `en` ou `es`) e cai para `pt-BR` quando o idioma não é suportado.
- **Feedback de disparo e estado do botão (`translations.js`)**:
  - `contact.submittingButton`: `"Abrindo..."` (`pt-BR`), `"Opening..."` (`en`), `"Abriendo..."` (`es`) — exibido com ícone `Loader2` durante o cooldown de `2000ms` (`MAILTO_COOLDOWN_MS`).
  - `contact.feedback.success`: mensagem de sucesso exibida em `role="status"` acompanhada do link `mailto:` clicável de reserva.
  - `contact.feedback.error`: mensagem localizada exibida em `role="alert"` quando `onOpenMailto` retorna `false` ou lança exceção, preservando os campos preenchidos e oferecendo o link `mailto:` clicável de reserva.
- **Prefixo aplicado ao assunto em `buildContactMailtoUrl`**:
  - `pt-BR`: `"Portfólio proposta - "`
  - `en`: `"Portfolio inquiry - "`
  - `es`: `"Consulta sobre el portafolio - "`
- **Corpo do e-mail**: `From: <nome>`, seguido de `Email: <email>` quando informado, uma linha em branco e a mensagem.

### 3.4 Limitações Conhecidas

- A atribuição direta de `window.location.href` elimina cancelamentos causados por cliques sintéticos em âncoras ocultas removidas do DOM, mas a abertura efetiva do `mailto:` continua dependendo de um cliente de e-mail padrão configurado no sistema operacional ou navegador do visitante. Caso a navegação seja bloqueada ou falhe, o formulário preserva os dados digitados e exibe o banner `role="alert"` com link clicável de reserva; o endereço `pedrovotf@gmail.com` também permanece visível abaixo do botão para cópia manual.
- Como não existe backend, não há rate limit nem validação no servidor — o cooldown `MAILTO_COOLDOWN_MS` (`2000ms`) atua apenas no navegador contra cliques duplicados acidentais. O envio real da mensagem acontece somente se o visitante confirmar no próprio cliente de e-mail.

### 3.5 Arquivos Relacionados

- `script/src/components/sections/ContactSection.jsx`
- `script/src/lib/contactValidation.js`
- `script/src/data/portfolioData.js`
- `script/src/data/translations.js`
- `script/src/app/globals.css`
- `script/src/__tests__/components/ContactSection.test.jsx`
- `script/src/__tests__/lib/contactValidation.test.js`
