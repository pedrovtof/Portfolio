# API — `POST /api/contact`

## 1. Visão Geral

O endpoint `POST /api/contact` é o Route Handler App Router responsável por receber submissões do formulário de contato do portfólio, aplicar proteção contra abuso (rate limiting por IP e limite de tamanho do payload), validar e sanitizar os campos recebidos e gerar um link `mailto:` pré-formatado no idioma do visitante (`pt-BR`, `en` ou `es`).

- **Método e Rota**: `POST /api/contact`
- **Autenticação**: Pública (sem token Bearer/JWT)
- **Persistência**: Stateless (sem banco de dados; utiliza bucket sliding-window em memória para rate limiting)
- **Destinatário configurável**: variável de ambiente opcional `CONTACT_RECIPIENT_EMAIL` (padrão `pedrovotf@gmail.com`, conforme `script/.env.example`)

---

## 2. Diagrama de Sequência

```mermaid
sequenceDiagram
    autonumber
    actor Client as Visitante / Cliente HTTP

    box Camada Frontend
        participant Form as ContactSection
    end

    box Camada API (Next.js App Router)
        participant Route as POST /api/contact
    end

    box Camada de Dominio e Protecao
        participant RateLimit as rateLimit.js
        participant Validation as contactValidation.js
        participant I18n as translations.js
    end

    opt Submissao pela interface web
        Client ->>+ Form: Preenche e envia formulario
        Form ->>+ Validation: validateContactPayload(form, locale)
        Validation -->>- Form: Resultado da pre-validacao client-side
        alt Falha na pre-validacao do formulario
            Form -->> Client: Exibe erros por campo (fieldErrors) e alerta acessivel
        else Campos validos no cliente
            Form ->> Route: fetch POST /api/contact (JSON)
        end
        deactivate Form
    end

    Client ->>+ Route: POST /api/contact (Headers + Corpo JSON)
    Route ->> Route: resolveHeaderLocale(request) e resolveClientIp(request)
    Route ->>+ RateLimit: checkRateLimit(clientIp)
    RateLimit -->>- Route: quota (allowed, remaining, retryAfterSeconds)

    alt Limite excedido (mais de 5 req em 60s)
        Route -->> Client: 429 Too Many Requests (1008 RATE_LIMIT_EXCEEDED + Retry-After)
    else Dentro da cota permitida
        Route ->> Route: request.text() e checagem UTF-8 maxBodyBytes (10 KB)
        alt Corpo maior que 10.240 bytes
            Route -->> Client: 413 Payload Too Large (1007 PAYLOAD_TOO_LARGE)
        else Tamanho dentro do limite
            Route ->> Route: JSON.parse(rawBody) e validacao de objeto nao-array
            alt JSON invalido ou tipo nao-objeto
                Route -->> Client: 400 Bad Request (1001 INVALID_JSON)
            else Objeto JSON valido
                Route ->>+ Validation: validateContactPayload(parsedBody, locale)
                Validation ->> Validation: sanitizeText() e avaliacao das regras 1002 a 1006
                Validation -->>- Route: validation (valid, data ou error + fieldErrors)
                alt Falha de validacao (1002..1006)
                    Route -->> Client: 400 Bad Request (error.id, error.code, error.message, fieldErrors)
                else Payload valido
                    Route ->>+ Validation: buildContactMailtoUrl(recipient, subject, name, email, message, locale)
                    Validation -->>- Route: mailtoDetails (recipient, formattedSubject, mailtoUrl)
                    Route ->>+ I18n: getTranslations(validation.data.locale)
                    I18n -->>- Route: t.contact.feedback.success
                    Route -->> Client: 200 OK (CONTACT_SUBMITTED + requestId, mailtoUrl, submittedAt)
                end
            end
        end
    end
    deactivate Route
```

---

## 3. Especificações e Contratos

### 3.1 Cabeçalhos Aceitos

| Cabeçalho | Obrigatório | Descrição |
| :--- | :---: | :--- |
| `Content-Type` | Sim | Deve ser `application/json`. |
| `Accept` | Não | Recomendado `application/json`. |
| `Accept-Language` | Não | Define o idioma de fallback para respostas de erro antes do parsing do corpo (`en*` -> `en`, `es*` -> `es`, demais -> `pt-BR`). |
| `x-forwarded-for` / `x-real-ip` | Não | Utilizados por `resolveClientIp()` para identificar o IP do cliente no rate limiter (fallback: `anonymous`). |

### 3.2 Contrato de Requisição (`JSON`)

```json
{
  "subject": "Consultoria em Banco de Dados",
  "name": "Maria Silva",
  "email": "maria.silva@exemplo.com",
  "message": "Olá Pedro, gostaria de conversar sobre arquitetura PostgreSQL em GCP.",
  "locale": "pt-BR"
}
```

| Campo | Tipo | Obrigatório | Regras (`CONTACT_LIMITS`) |
| :--- | :--- | :---: | :--- |
| `subject` | `string` | Sim | Sanitizado (`sanitizeText`), tamanho entre **4** e **150** caracteres. |
| `name` | `string` | Sim | Sanitizado (`sanitizeText`), tamanho entre **2** e **100** caracteres. |
| `email` | `string` | Não | Quando informado, máximo **254** caracteres e deve atender à regex `^[^\s@]+@[^\s@]+\.[^\s@]{2,}$`. |
| `message` | `string` | Sim | Sanitizado (`sanitizeText`), tamanho entre **4** e **2000** caracteres. |
| `locale` | `string` | Não | Valores suportados: `pt-BR`, `en`, `es` (fallback para `Accept-Language` ou `pt-BR`). |
| **Tamanho total do corpo** | `UTF-8` | — | Máximo de **10.240 bytes** (`10 KB`). |

### 3.3 Contrato de Resposta — Sucesso (`200 OK`)

```json
{
  "ok": true,
  "code": "CONTACT_SUBMITTED",
  "message": "Mensagem validada e enviada com sucesso! Você também pode abrir seu cliente de e-mail ou escrever para pedrovotf@gmail.com.",
  "data": {
    "requestId": "9f1c2d3e-4a5b-6c7d-8e9f-0123456789ab",
    "recipient": "pedrovotf@gmail.com",
    "formattedSubject": "Portfólio proposta - Consultoria em Banco de Dados",
    "mailtoUrl": "mailto:pedrovotf@gmail.com?subject=...",
    "submittedAt": "2026-11-30T22:30:00.000Z"
  }
}
```

### 3.4 Catálogo de Erros (`ContactErrorCode`)

Todas as respostas de erro seguem a estrutura JSON `{ "ok": false, "error": { "id", "code", "message", "fieldErrors" } }`:

| ID | Código (`ContactErrorCode`) | HTTP Status | Condição de Disparo | Cabeçalhos Extras |
| :---: | :--- | :---: | :--- | :--- |
| `1001` | `INVALID_JSON` | `400` | Corpo malformado, `null`, primitivo ou array JSON. | — |
| `1002` | `MISSING_REQUIRED_FIELDS` | `400` | Ausência ou string vazia (após sanitização) em `subject`, `name` ou `message`. | — |
| `1003` | `INVALID_SUBJECT_LENGTH` | `400` | `subject` com menos de 4 ou mais de 150 caracteres. | — |
| `1004` | `INVALID_NAME_LENGTH` | `400` | `name` com menos de 2 ou mais de 100 caracteres. | — |
| `1005` | `INVALID_MESSAGE_LENGTH` | `400` | `message` com menos de 4 ou mais de 2000 caracteres. | — |
| `1006` | `INVALID_EMAIL_FORMAT` | `400` | `email` preenchido fora do formato válido ou acima de 254 caracteres. | — |
| `1007` | `PAYLOAD_TOO_LARGE` | `413` | Tamanho bruto UTF-8 superior a `10.240` bytes (`10 KB`). | — |
| `1008` | `RATE_LIMIT_EXCEEDED` | `429` | Mais de 5 requisições dentro da janela deslizante de 60 segundos para o mesmo IP. | `Retry-After` (segundos) |

### 3.5 Coleção Postman e Comandos `cURL`

Os artefatos prontos para importação no Postman (Collection v2.1.0, ambiente `LOCAL` com `host_portfolio` e `host_port_portfolio`, requisição `success` e pasta `/testes/` cobrindo todos os 8 códigos de erro + testes de estresse `413`/`429`) e todos os comandos `cURL` estão documentados em [Coleção Postman (LOCAL e cURL)](../postman/index.md).

### 3.6 Arquivos Relacionados

- `script/src/app/api/contact/route.js`
- `script/src/lib/contactValidation.js`
- `script/src/lib/rateLimit.js`
- `script/src/components/sections/ContactSection.jsx`
- `script/src/__tests__/api/contactRoute.test.js`
- `script/src/__tests__/lib/contactValidation.test.js`
- `script/src/__tests__/lib/rateLimit.test.js`
