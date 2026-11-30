# Política de Decisão — Validação e Rate Limit (`POST /api/contact`)

## 1. Visão Geral

Este documento especifica a árvore de decisão determinística executada pelo endpoint `POST /api/contact` (`script/src/app/api/contact/route.js`), combinando proteção contra abuso em janela deslizante (`script/src/lib/rateLimit.js`), limite de tamanho de corpo HTTP, parsing seguro de JSON e validação acumulativa de campos (`script/src/lib/contactValidation.js`).

A ordem das portas de proteção garante que requisições abusivas (`429`) ou excessivamente grandes (`413`) sejam rejeitadas antes do parsing JSON ou da validação de domínio.

---

## 2. Fluxograma de Decisão

```mermaid
flowchart TD
    start_req(["Início: Requisição POST /api/contact"]) --> receive_http[/"Receber Headers (Accept-Language, IP) e Corpo HTTP"/]
    receive_http --> resolve_context["Resolver headerLocale e clientIp (x-forwarded-for / x-real-ip / anonymous)"]
    resolve_context --> call_ratelimit[["Executar checkRateLimit (janela 60s, max 5 req)"]]

    %% Porta 1: Rate Limit
    call_ratelimit --> check_quota{"Requisições ativas do IP >= 5?"}
    check_quota -->|"Sim (cota excedida)"| end_429(["Fim: 429 Too Many Requests - 1008 RATE_LIMIT_EXCEEDED + Retry-After"])
    check_quota -->|"Não (cota permitida)"| read_body["Registrar timestamp no bucket e ler rawBody UTF-8"]

    %% Porta 2: Limite de payload
    read_body --> check_size{"Tamanho UTF-8 > 10.240 bytes (10 KB)?"}
    check_size -->|"Sim (> 10 KB)"| end_413(["Fim: 413 Payload Too Large - 1007 PAYLOAD_TOO_LARGE"])
    check_size -->|"Não (<= 10 KB)"| parse_json["Executar JSON.parse(rawBody)"]

    %% Porta 3: Parsing JSON
    parse_json --> check_json{"JSON válido e objeto não-nulo (não array)?"}
    check_json -->|"Não"| end_400_json(["Fim: 400 Bad Request - 1001 INVALID_JSON"])
    check_json -->|"Sim"| sanitize_inputs["Resolver locale e sanitizar campos com sanitizeText()"]

    %% Porta 4: Cadeia acumulativa de validacao (validateContactPayload)
    sanitize_inputs --> check_required{"subject, name e message preenchidos?"}
    check_required -->|"Não"| mark_1002["Acumular 1002 MISSING_REQUIRED_FIELDS em fieldErrors"]
    check_required -->|"Sim"| check_subject_len{"subject preenchido com tamanho < 4 ou > 150?"}
    mark_1002 --> check_subject_len

    check_subject_len -->|"Sim (< 4 ou > 150)"| mark_1003["Acumular 1003 INVALID_SUBJECT_LENGTH em fieldErrors"]
    check_subject_len -->|"Não"| check_name_len{"name preenchido com tamanho < 2 ou > 100?"}
    mark_1003 --> check_name_len

    check_name_len -->|"Sim (< 2 ou > 100)"| mark_1004["Acumular 1004 INVALID_NAME_LENGTH em fieldErrors"]
    check_name_len -->|"Não"| check_message_len{"message preenchido com tamanho < 4 ou > 2000?"}
    mark_1004 --> check_message_len

    check_message_len -->|"Sim (< 4 ou > 2000)"| mark_1005["Acumular 1005 INVALID_MESSAGE_LENGTH em fieldErrors"]
    check_message_len -->|"Não"| check_email_present{"email opcional foi informado?"}
    mark_1005 --> check_email_present

    check_email_present -->|"Não (vazio)"| check_any_error{"Algum erro registrado em primaryError?"}
    check_email_present -->|"Sim"| check_email_valid{"email <= 254 chars e formato regex válido?"}

    check_email_valid -->|"Não"| mark_1006["Acumular 1006 INVALID_EMAIL_FORMAT em fieldErrors"]
    check_email_valid -->|"Sim"| check_any_error
    mark_1006 --> check_any_error

    %% Decisao final
    check_any_error -->|"Sim (inválido)"| end_400_fields(["Fim: 400 Bad Request - primaryError (1002..1006) + fieldErrors"])
    check_any_error -->|"Não (válido)"| build_mailto[["Gerar mailtoUrl (buildContactMailtoUrl) e traduzir sucesso"]]
    build_mailto --> emit_success[/"Emitir requestId UUID, recipient, formattedSubject e submittedAt"/]
    emit_success --> end_200(["Fim: 200 OK - CONTACT_SUBMITTED"])
```

---

## 3. Especificações e Regras da Política

### 3.1 Precedência de Portas de Proteção

| Ordem | Porta de Decisão | Critério Exato | Código e Status em Caso de Falha |
| :---: | :--- | :--- | :--- |
| **1** | **Rate Limit por IP** | Janela deslizante de `60.000 ms`, limite de `5` requisições por chave (`x-forwarded-for`, `x-real-ip` ou `anonymous`). | `1008` `RATE_LIMIT_EXCEEDED` (`429`) + cabeçalho `Retry-After` (mínimo `1` segundo). |
| **2** | **Tamanho Máximo de Payload** | `Buffer.byteLength(rawBody, 'utf8') > 10240`. | `1007` `PAYLOAD_TOO_LARGE` (`413`). |
| **3** | **Integridade do JSON** | `JSON.parse(rawBody)` bem-sucedido, valor truthy, `typeof === 'object'` e `!Array.isArray(...)`. | `1001` `INVALID_JSON` (`400`). |
| **4** | **Validação Acumulativa de Campos** | Executada após `sanitizeText()` (normaliza `\r\n` -> `\n`, remove caracteres de controle não imprimíveis exceto tab/newline e aplica `.trim()`). | Primeiro erro define `primaryError` (`1002`–`1006`, HTTP `400`), enquanto `fieldErrors` acumula todos os campos com falha simultaneamente. |

### 3.2 Precedência de Erros Acumulativos (`validateContactPayload`)

Quando múltiplos campos falham na mesma requisição, todos os campos inválidos são retornados em `error.fieldErrors`, porém `error.id` e `error.code` refletem o **primeiro erro encontrado** na seguinte ordem determinística:

1. `1002` — `MISSING_REQUIRED_FIELDS` (`subject`, `name`, `message`)
2. `1003` — `INVALID_SUBJECT_LENGTH` (`< 4` ou `> 150` caracteres)
3. `1004` — `INVALID_NAME_LENGTH` (`< 2` ou `> 100` caracteres)
4. `1005` — `INVALID_MESSAGE_LENGTH` (`< 4` ou `> 2000` caracteres)
5. `1006` — `INVALID_EMAIL_FORMAT` (quando `email` é não vazio e excede `254` caracteres ou não corresponde a `/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/`)

### 3.3 Resolução de Idioma e Prefixo de Assunto

- **Antes do parsing JSON** (`429`, `413`, `1001`): utiliza `Accept-Language` (`en*` -> `en`, `es*` -> `es`, demais -> `pt-BR`).
- **Após o parsing JSON** (`1002`–`1006` e `200 OK`): prioriza `parsedBody.locale` se suportado (`pt-BR`, `en`, `es`), caindo para `headerLocale` e, por fim, `pt-BR`.
- **Prefixo aplicado ao assunto em `buildContactMailtoUrl`**:
  - `pt-BR`: `"Portfólio proposta - "`
  - `en`: `"Portfolio inquiry - "`
  - `es`: `"Consulta sobre el portafolio - "`

### 3.4 Arquivos Relacionados

- `script/src/app/api/contact/route.js`
- `script/src/lib/contactValidation.js`
- `script/src/lib/rateLimit.js`
- `script/src/__tests__/api/contactRoute.test.js`
- `script/src/__tests__/lib/contactValidation.test.js`
- `script/src/__tests__/lib/rateLimit.test.js`
