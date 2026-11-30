# Coleção Postman (`LOCAL`) e Referência `cURL` — `POST /api/contact`

## 1. Status da Sincronização Postman (Creation-Only)

> **Modo Aplicado — Canal 2 (Fallback Oficial Offline / Importação Direta)**  
> Durante a tentativa de consulta ao servidor MCP Postman (`nievo_nievo_ai/getWorkspaces`), o prompt de permissão MCP expirou aguardando confirmação do usuário após 60 segundos. Seguindo estritamente as diretrizes da skill `postman`:
>
> - **Nenhuma requisição HTTP foi executada** (zero `curl`, zero `fetch`, zero Collection Runner, zero Newman).
> - **Nenhum ambiente não-`LOCAL` foi lido ou alterado** (apenas o ambiente `LOCAL` foi modelado).
> - **Nenhum arquivo `.env` ou `mcp_secrets.env` foi lido**.
> - Os artefatos completos prontos para importação no Postman (**Collection v2.1.0** + **Environment `LOCAL`**) e todos os comandos **`cURL`** foram gerados abaixo.
> - Para sincronizar automaticamente via Postman MCP na próxima execução, confirme que a chave `postman.postman-api-key` esteja configurada em `mcp_secrets.env` seguindo a skill `setup` (`AI/GEMINI/skills/setup/setup.md`) e aprove a permissão MCP quando solicitada.

---

## 2. Artefatos Prontos para Importação no Postman

| Artefato | Arquivo | Descrição |
| :--- | :--- | :--- |
| **Environment `LOCAL`** | [LOCAL.postman_environment.json](LOCAL.postman_environment.json) | Define exclusivamente variáveis reutilizáveis de infraestrutura local (`host_portfolio`, `host_port_portfolio`). |
| **Collection v2.1.0** | [Portfolio.postman_collection.json](Portfolio.postman_collection.json) | Contém a hierarquia `./Portfolio/api/contact` com `success` e a subpasta `/testes/` cobrindo todos os 8 erros de `ContactErrorCode` + 2 testes de estresse (`413` e `429`). |

### Variáveis Reutilizáveis no Ambiente `LOCAL`

| Variável | Tipo | Valor Inicial | Escopo |
| :--- | :--- | :--- | :--- |
| `host_portfolio` | `default` | `http://localhost` | Host local compartilhado do módulo `Portfolio` |
| `host_port_portfolio` | `default` | `3000` | Porta padrão do Next.js (`script/package.json` + `.github/workflows/nextjs.yml`) |

*(O endpoint `POST /api/contact` é público e não paginado; portanto, nenhuma variável de autenticação ou paginação desnecessária nem campos específicos de payload foram adicionados ao ambiente `LOCAL`.)*

---

## 3. Hierarquia da Coleção

```text
Workspace: Portfolio
└── Collection: Portfolio
    └── Portfolio/
        └── api/
            └── contact/
                ├── success
                └── testes/
                    ├── error_invalid_json_400
                    ├── error_missing_required_fields_400
                    ├── error_invalid_subject_length_400
                    ├── error_invalid_name_length_400
                    ├── error_invalid_message_length_400
                    ├── error_invalid_email_format_400
                    ├── error_payload_too_large_413
                    ├── error_rate_limit_exceeded_429
                    ├── stress_oversized_payload_413
                    └── stress_rate_limit_exceeded_429
```

---

## 4. Referência Completa de Requisições e Comandos `cURL`

### 4.1 `success` — Submissão Válida (`200 OK`)

- **URL no Postman**: `POST {{host_portfolio}}:{{host_port_portfolio}}/api/contact`
- **Status Esperado**: `200 OK` (`code: "CONTACT_SUBMITTED"`)
- **Nota de Execução Repetida (Rate Limit)**: Este endpoint aplica janela deslizante de **5 requisições a cada 60 segundos por IP**. As 5 primeiras execuções válidas retornam `200 OK`; a partir da 6ª execução dentro da mesma janela de 60 segundos, a resposta será `429 Too Many Requests` (`error_rate_limit_exceeded_429`). Para repetir execuções com sucesso durante testes manuais, aguarde o período indicado em `Retry-After` ou altere o cabeçalho `X-Forwarded-For` no ambiente local.

```bash
curl --location 'http://localhost:3000/api/contact' \
  --header 'Content-Type: application/json' \
  --header 'Accept: application/json' \
  --header 'Accept-Language: pt-BR' \
  --data-raw '{
    "subject": "Consultoria em Arquitetura de Dados",
    "name": "Maria Silva",
    "email": "maria.silva@exemplo.com",
    "message": "Olá Pedro, gostaria de conversar sobre um projeto de banco de dados em GCP.",
    "locale": "pt-BR"
  }'
```

---

### 4.2 `/testes/` — Cobertura 100% de `ContactErrorCode`

#### 1. `error_invalid_json_400` (`ContactErrorCode.INVALID_JSON`, ID `1001`, HTTP `400`)

```bash
curl --location 'http://localhost:3000/api/contact' \
  --header 'Content-Type: application/json' \
  --header 'Accept: application/json' \
  --header 'Accept-Language: pt-BR' \
  --data-raw '{"subject": "JSON incompleto"'
```

#### 2. `error_missing_required_fields_400` (`ContactErrorCode.MISSING_REQUIRED_FIELDS`, ID `1002`, HTTP `400`)

```bash
curl --location 'http://localhost:3000/api/contact' \
  --header 'Content-Type: application/json' \
  --header 'Accept: application/json' \
  --header 'Accept-Language: pt-BR' \
  --data-raw '{
    "subject": "",
    "name": "",
    "message": "",
    "locale": "pt-BR"
  }'
```

#### 3. `error_invalid_subject_length_400` (`ContactErrorCode.INVALID_SUBJECT_LENGTH`, ID `1003`, HTTP `400`)

```bash
curl --location 'http://localhost:3000/api/contact' \
  --header 'Content-Type: application/json' \
  --header 'Accept: application/json' \
  --header 'Accept-Language: pt-BR' \
  --data-raw '{
    "subject": "Oi",
    "name": "Maria Silva",
    "email": "maria.silva@exemplo.com",
    "message": "Mensagem válida para testar o limite mínimo de assunto.",
    "locale": "pt-BR"
  }'
```

#### 4. `error_invalid_name_length_400` (`ContactErrorCode.INVALID_NAME_LENGTH`, ID `1004`, HTTP `400`)

```bash
curl --location 'http://localhost:3000/api/contact' \
  --header 'Content-Type: application/json' \
  --header 'Accept: application/json' \
  --header 'Accept-Language: pt-BR' \
  --data-raw '{
    "subject": "Proposta de Consultoria",
    "name": "A",
    "email": "maria.silva@exemplo.com",
    "message": "Mensagem válida para testar o limite mínimo de nome.",
    "locale": "pt-BR"
  }'
```

#### 5. `error_invalid_message_length_400` (`ContactErrorCode.INVALID_MESSAGE_LENGTH`, ID `1005`, HTTP `400`)

```bash
curl --location 'http://localhost:3000/api/contact' \
  --header 'Content-Type: application/json' \
  --header 'Accept: application/json' \
  --header 'Accept-Language: pt-BR' \
  --data-raw '{
    "subject": "Proposta de Consultoria",
    "name": "Maria Silva",
    "email": "maria.silva@exemplo.com",
    "message": "Oi",
    "locale": "pt-BR"
  }'
```

#### 6. `error_invalid_email_format_400` (`ContactErrorCode.INVALID_EMAIL_FORMAT`, ID `1006`, HTTP `400`)

```bash
curl --location 'http://localhost:3000/api/contact' \
  --header 'Content-Type: application/json' \
  --header 'Accept: application/json' \
  --header 'Accept-Language: pt-BR' \
  --data-raw '{
    "subject": "Proposta de Consultoria",
    "name": "Maria Silva",
    "email": "email-invalido-sem-dominio",
    "message": "Mensagem válida para testar a validação de formato de e-mail.",
    "locale": "pt-BR"
  }'
```

#### 7. `error_payload_too_large_413` (`ContactErrorCode.PAYLOAD_TOO_LARGE`, ID `1007`, HTTP `413`)

```bash
curl --location 'http://localhost:3000/api/contact' \
  --header 'Content-Type: application/json' \
  --header 'Accept: application/json' \
  --header 'Accept-Language: pt-BR' \
  --data-raw "{\"subject\":\"Payload acima de 10 KB\",\"name\":\"Maria Silva\",\"message\":\"$(printf 'A%.0s' {1..11000})\",\"locale\":\"pt-BR\"}"
```

*(Na coleção `Portfolio.postman_collection.json`, o corpo JSON literal já contém `10.500` caracteres em `message`, ultrapassando o teto de `10.240` bytes sem exigir pré-script.)*

#### 8. `error_rate_limit_exceeded_429` (`ContactErrorCode.RATE_LIMIT_EXCEEDED`, ID `1008`, HTTP `429`)

- **Pré-condição**: Executar 6 chamadas em menos de 60 segundos a partir do mesmo IP (`X-Forwarded-For: 203.0.113.42`). As 5 primeiras retornam `200 OK` e a 6ª retorna `429 Too Many Requests` com o cabeçalho `Retry-After`.

```bash
curl --location 'http://localhost:3000/api/contact' \
  --header 'Content-Type: application/json' \
  --header 'Accept: application/json' \
  --header 'Accept-Language: pt-BR' \
  --header 'X-Forwarded-For: 203.0.113.42' \
  --data-raw '{
    "subject": "Teste de Rate Limit",
    "name": "Maria Silva",
    "email": "maria.silva@exemplo.com",
    "message": "Disparar 6 vezes em menos de 60 segundos para validar o erro 1008.",
    "locale": "pt-BR"
  }'
```

---

### 4.3 `/testes/` — Testes de Pressão e Estresse (`stress_*`)

#### 9. `stress_oversized_payload_413` (HTTP `413`)

- **Cenário**: Pressão sequencial/concorrente com corpos JSON acima de `10.240` bytes para garantir rejeição imediata antes do `JSON.parse` sem degradação de memória.
- **Sugestão para Postman Collection Runner (execução manual pelo desenvolvedor)**: `Iterations: 15`, `Delay: 0ms`.

```bash
curl --location 'http://localhost:3000/api/contact' \
  --header 'Content-Type: application/json' \
  --header 'Accept: application/json' \
  --header 'Accept-Language: pt-BR' \
  --header 'X-Forwarded-For: 203.0.113.99' \
  --data-raw "{\"subject\":\"Stress Oversized Payload\",\"name\":\"Stress Runner\",\"message\":\"$(printf 'X%.0s' {1..12000})\",\"locale\":\"pt-BR\"}"
```

#### 10. `stress_rate_limit_exceeded_429` (HTTP `429`)

- **Cenário**: Rajada de requisições válidas em alta frequência para validar o teto de 5 requisições em 60 segundos na janela deslizante e o retorno consistente do cabeçalho `Retry-After`.
- **Sugestão para Postman Collection Runner (execução manual pelo desenvolvedor)**: `Iterations: 15`, `Delay: 0ms` (as 5 primeiras requisições retornam `200 OK` e da 6ª em diante devem retornar `429 Too Many Requests`).

```bash
curl --location 'http://localhost:3000/api/contact' \
  --header 'Content-Type: application/json' \
  --header 'Accept: application/json' \
  --header 'Accept-Language: pt-BR' \
  --header 'X-Forwarded-For: 203.0.113.100' \
  --data-raw '{
    "subject": "Stress Rate Limit Burst",
    "name": "Stress Runner",
    "email": "stress.runner@exemplo.com",
    "message": "Teste de rajada para validar bloqueio 429 após 5 requisições em 60 segundos.",
    "locale": "pt-BR"
  }'
```
