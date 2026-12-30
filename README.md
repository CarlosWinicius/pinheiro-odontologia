# Site da Dra. Meiryanne Pinheiro

Para ver no computador (Node 20 ou mais novo):

    npm ci
    npm run dev:client

Depois abra http://localhost:5000.

- Textos, tratamentos, cidades e links: `client/src/conteudo.ts`
- Página: `client/src/pages/Home.tsx`
- Cores e layout: `client/src/index.css`
- Fotos originais e arquivos da marca: `attached_assets/`

`npm run build` gera o site pronto em `dist/public`.

O site é só arquivos estáticos e não depende de servidor. Com o GitHub Pages
ligado (fonte: GitHub Actions), cada envio para o `main` publica a nova versão.
