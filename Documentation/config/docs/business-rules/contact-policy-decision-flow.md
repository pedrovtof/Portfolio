# Política de Decisão — Validação Client-Side e Abertura do `mailto:` (Contato)

## 1. Visão Geral

Este documento descreve a árvore de decisão executada inteiramente no navegador quando o visitante envia o formulário da seção de contato (`script/src/components/sections/ContactSection.jsx`).

O portfólio é um site estático, sem API HTTP interna: os dados digitados não são enviados para nenhum servidor próprio. O fluxo sanitiza e valida os campos de forma síncrona (`script/src/lib/contactValidation.js`), monta um link `mailto:` localizado e abre imediatamente o cliente de e-mail padrão do visitante. Se não houver cliente de e-mail configurado, a abertura pode não ter efeito; nesse caso o visitante ainda conta com um link clicável de reserva e com o endereço `pedrovotf@gmail.com` visível abaixo do botão de envio.

---

## 2. Fluxograma de Decisão

```mermaid
flowchart TD
    start_submit(["Início: visitante clica em Enviar no formulário de contato"]) --> prevent_default["Bloquear envio nativo (event.preventDefault) e limpar feedback anterior"]
    prevent_default --> read_form[/"Ler subject, name, email e message do estado do formulário e locale ativo"/]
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

    %% Decisao final
    check_any_error -->|"Sim (inválido)"| show_errors["Exibir erros por campo (aria-invalid) e banner role=alert com a mensagem de primaryError"]
    show_errors --> end_invalid(["Fim: formulário mantido para correção, nenhum mailto aberto"])

    check_any_error -->|"Não (válido)"| build_mailto[["buildContactMailtoUrl: prefixo de assunto localizado e corpo From/Email/mensagem codificados"]]
    build_mailto --> open_mailto[["openMailtoUrl: âncora oculta temporária, clique síncrono e remoção em finally"]]
    open_mailto --> reset_form["Limpar fieldErrors e redefinir o formulário"]
    reset_form --> show_success[/"Exibir banner role=status com mensagem de sucesso e link mailto de reserva"/]
    show_success --> end_success(["Fim: cliente de e-mail do visitante aberto com a mensagem pré-preenchida"])
```

---

## 3. Especificações e Regras da Política

### 3.1 Etapas do Fluxo

| Ordem | Etapa | Responsável | Comportamento |
| :---: | :--- | :--- | :--- |
| **1** | **Sanitização** | `sanitizeText` | Converte `\r\n` em `\n`, remove caracteres de controle não imprimíveis (preservando tab e quebra de linha) e aplica `.trim()`. Valores que não são texto viram string vazia. |
| **2** | **Validação acumulativa** | `validateContactPayload` | Avalia todos os campos de uma vez. `fieldErrors` reúne todos os campos com falha, enquanto `primaryError` guarda o primeiro erro encontrado (`1002`–`1006`). |
| **3** | **Montagem do `mailto:`** | `buildContactMailtoUrl` | Usa `DEFAULT_CONTACT_EMAIL` (`pedrovotf@gmail.com`) como destinatário, aplica o prefixo de assunto do idioma e codifica assunto e corpo com `encodeURIComponent`. |
| **4** | **Abertura do cliente de e-mail** | `openMailtoUrl` (injetável via prop `onOpenMailto`) | Ignora valores que não começam com `mailto:` ou quando não há `document.body`. Caso contrário, cria uma âncora oculta, dispara `click()` dentro do mesmo gesto do usuário e remove o elemento no bloco `finally`. |
| **5** | **Feedback** | `ContactSection` | Sucesso: limpa o formulário e exibe banner `role="status"` com link clicável para o mesmo `mailto:`. Erro: mantém os dados, marca os campos com `aria-invalid` e exibe banner `role="alert"`. |

### 3.2 Precedência de Erros Acumulativos (`validateContactPayload`)

Quando vários campos falham ao mesmo tempo, todos aparecem em `error.fieldErrors`, mas `error.id` e `error.code` refletem o **primeiro erro encontrado**, nesta ordem:

1. `1002` — `MISSING_REQUIRED_FIELDS` (`subject`, `name`, `message`)
2. `1003` — `INVALID_SUBJECT_LENGTH` (menos de `4` ou mais de `150` caracteres)
3. `1004` — `INVALID_NAME_LENGTH` (menos de `2` ou mais de `100` caracteres)
4. `1005` — `INVALID_MESSAGE_LENGTH` (menos de `4` ou mais de `2000` caracteres)
5. `1006` — `INVALID_EMAIL_FORMAT` (quando `email` não está vazio e passa de `254` caracteres ou não corresponde a `/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/`)

Os limites vêm de `CONTACT_LIMITS` (`subjectMin`, `subjectMax`, `nameMin`, `nameMax`, `messageMin`, `messageMax`, `emailMax`). Cada descritor de `ContactErrorCode` mantém `id`, `code` e `status` (`400`) como referência semântica, embora nenhuma requisição HTTP seja feita.

### 3.3 Idioma, Mensagens e Prefixo de Assunto

- **Mensagens de erro**: `getContactErrorMessage` usa o idioma ativo do `LanguageProvider` (`pt-BR`, `en` ou `es`) e cai para `pt-BR` quando o idioma não é suportado.
- **Prefixo aplicado ao assunto em `buildContactMailtoUrl`**:
  - `pt-BR`: `"Portfólio proposta - "`
  - `en`: `"Portfolio inquiry - "`
  - `es`: `"Consulta sobre el portafolio - "`
- **Corpo do e-mail**: `From: <nome>`, seguido de `Email: <email>` quando informado, uma linha em branco e a mensagem.

### 3.4 Limitações Conhecidas

- A abertura do `mailto:` depende de o visitante ter um cliente de e-mail padrão configurado no sistema ou navegador. Sem ele, o clique pode não produzir efeito visível; o link de reserva e o endereço exibido permitem copiar o contato manualmente.
- Como não existe backend, não há rate limit nem validação no servidor. O envio real da mensagem acontece somente se o visitante confirmar no próprio cliente de e-mail.

### 3.5 Arquivos Relacionados

- `script/src/components/sections/ContactSection.jsx`
- `script/src/lib/contactValidation.js`
- `script/src/data/portfolioData.js`
- `script/src/data/translations.js`
- `script/src/__tests__/components/ContactSection.test.jsx`
- `script/src/__tests__/lib/contactValidation.test.js`
