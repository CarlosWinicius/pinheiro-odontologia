# Site da Dra. Meiryanne Pinheiro

Para ver no computador (Node 20 ou mais novo):

    npm ci
    npm run dev:client

Depois abra http://localhost:5000.

- Página principal (versão A): `client/src/versoes/A.tsx` e `a.css`
- Outras propostas: `/versao-b/` e `/versao-c/`, em `client/src/versoes/`
- Tratamentos, cidades, telefone e links: `client/src/dados.ts`
- Casos de antes e depois: `client/src/versoes/Casos.tsx`
- Fotos originais e arquivos da marca: `attached_assets/`

`npm run build` gera o site pronto em `dist/public`.

O site é só arquivos estáticos e não depende de servidor. Com o GitHub Pages
ligado (fonte: GitHub Actions), cada envio para o `main` publica a nova versão.
