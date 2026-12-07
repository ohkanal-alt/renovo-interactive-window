# Ancient Scroll Renewal

Clonar meu site: https://www.acaodoparaiso.org/; melhorando seu designe [sofisticado], mantendo as informações e na estrutura altera somente a página Renovo: que se tornará uma Janela Interativa no mesmo aspecto de um livro antigo [biblia] e ao ser fechada direciona à a seção/página Aplicativo.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/0a6e34e0-9f29-4c21-8558-a8525eb2d331).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Publicar no Cloudflare Workers

Este repositório já vem pronto para o Cloudflare Workers Builds: `wrangler.jsonc`
descreve o Worker e `npm run build` gera `dist/server/index.mjs` + `dist/client`.
Passos no painel do Cloudflare em [DEPLOY-CLOUDFLARE.md](./DEPLOY-CLOUDFLARE.md).
