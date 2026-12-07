# Publicar no Cloudflare Workers a partir do GitHub

O site é sincronizado com o GitHub pela integração Git do Lovable. A partir daí,
o Cloudflare Workers Builds lê o repositório, constrói o site e publica o Worker.

## O que o repositório já traz

| Arquivo | Para que serve |
| --- | --- |
| `wrangler.jsonc` | Configuração do Worker: nome, entrada `dist/server/index.mjs`, arquivos estáticos de `dist/client` |
| `vite.config.ts` | Garante que o build gere exatamente essas pastas, dentro e fora do Lovable |
| `.gitignore` | Deixa de fora `dist/`, `.wrangler/` e `.dev.vars` |

O build (`npm run build`) gera:

```text
dist/server/index.mjs   -> Worker (páginas + funções de servidor)
dist/client/            -> arquivos estáticos servidos pelo mesmo Worker
dist/server/wrangler.json  -> cópia da configuração gerada automaticamente
```

## Passos no Cloudflare

1. No painel do Cloudflare, abra **Workers & Pages → Create → Workers Builds → Connect**.
2. Escolha a conta GitHub e o repositório criado pelo Lovable.
3. Nas opções de build:
   - **Build command:** `npm run build`
   - **Deploy command:** `npx wrangler deploy`
4. Salve e faça o primeiro deploy. Cada push na branch sincronizada gera um novo deploy.

Se o repositório for privado, autorize o app **Cloudflare Workers Builds** no GitHub
a lê-lo.

## Antes do primeiro deploy

- O Worker precisa de um nome livre. Ele está em `"name"` no `wrangler.jsonc`
  (`acao-do-paraiso`); troque se já estiver em uso.
- Variáveis de ambiente: adicione em **Settings → Variables and Secrets** no
  Cloudflare e, para testar localmente, no arquivo `.dev.vars` (que não vai ao Git).
  Hoje o site não usa nenhuma.
- Domínio próprio: em **Workers & Pages → seu Worker → Settings → Domains and Routes**,
  aponte `www.acaodoparaiso.org` (ou outro) para o Worker.

## Testar localmente

Com o código clonado e o Node.js 22 ou mais novo:

```bash
npm install
npm run build
npx wrangler dev      # abre o site em http://localhost:8787
npx wrangler deploy   # publica
```
