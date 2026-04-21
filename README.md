# gabuy

Site institucional em React + Vite para centralizar aplicativos, começando pelo Liboo, com arquitetura escalável, rotas organizadas e documentação legal separada por app.

## Arquitetura proposta

### Objetivo da estrutura

- manter layout, navegação e componentes compartilhados separados do conteúdo de cada app
- permitir que cada novo app tenha seu próprio domínio de páginas sem acoplar lógica ao restante do site
- centralizar dados de catálogo e rotas em configuração simples
- facilitar deploy estático no GitHub Pages

### Estrutura de pastas

```text
src/
  apps/
    liboo/
      LibooPage.jsx
      LibooPrivacyPage.jsx
      LibooTermsPage.jsx
      LibooSupportPage.jsx
      index.js
      libooContent.js
  components/
    AppCard.jsx
    Footer.jsx
    LegalDocument.jsx
    Navbar.jsx
    PageMeta.jsx
  config/
    apps.js
    site.js
  layouts/
    BaseLayout.jsx
  pages/
    AppsPage.jsx
    HomePage.jsx
    NotFoundPage.jsx
  routes/
    router.jsx
  styles/
    global.css
  App.jsx
  main.jsx
```

### Estratégia para múltiplos apps

- cada app vive em `src/apps/<slug>`
- páginas específicas, textos legais e futuros componentes do app ficam dentro da pasta do próprio app
- o catálogo global fica em `src/config/apps.js`, onde cada app expõe nome, descrição, status e rotas
- a UI compartilhada continua em `components` e `layouts`, evitando duplicação

### Estratégia para páginas legais

- cada app possui rotas próprias para `privacy`, `terms` e `support`
- documentos legais usam o componente reutilizável `LegalDocument`
- o conteúdo legal fica isolado no arquivo de conteúdo do app, facilitando revisão sem mexer na estrutura visual

### Estratégia de deploy no GitHub Pages

- `vite.config.js` define `base` para produção usando o nome do repositório
- `createBrowserRouter` usa `basename` derivado de `import.meta.env.BASE_URL`
- `public/404.html` redireciona rotas internas para a SPA, evitando erro ao atualizar páginas como `/apps/liboo/privacy`
- o script `npm run deploy` publica a pasta `dist` no branch `gh-pages`

## Como rodar localmente

### 1. Instalar dependências

```bash
npm install
```

### 2. Iniciar ambiente de desenvolvimento

```bash
npm run dev
```

### 3. Gerar build de produção

```bash
npm run build
```

### 4. Visualizar build localmente

```bash
npm run preview
```

## Publicar no GitHub Pages

### Opção simples com `gh-pages`

1. Confirme que o repositório no GitHub se chama `gabuy`.
2. Instale as dependências com `npm install`.
3. Gere e publique:

```bash
npm run deploy
```

4. No GitHub, em `Settings > Pages`, selecione o branch `gh-pages` como origem da publicação.

### Se o repositório tiver outro nome

Atualize o fallback em `vite.config.js`:

```js
const repositoryName = process.env.GITHUB_REPOSITORY?.split("/")[1] || "gabuy";
```

Troque `"gabuy"` pelo nome real do repositório.

## Rotas implementadas

- `/`
- `/apps`
- `/apps/liboo`
- `/apps/liboo/privacy`
- `/apps/liboo/terms`
- `/apps/liboo/support`

## Como adicionar novos apps

### 1. Criar a pasta do app

Exemplo:

```text
src/apps/meu-app/
```

### 2. Adicionar páginas do app

Crie os arquivos equivalentes:

- `MeuAppPage.jsx`
- `MeuAppPrivacyPage.jsx`
- `MeuAppTermsPage.jsx`
- `MeuAppSupportPage.jsx`
- `meuAppContent.js`
- `index.js`

### 3. Registrar no catálogo central

Adicione o novo objeto em `src/config/apps.js` com:

- `id`
- `slug`
- `name`
- `category`
- `summary`
- `description`
- `status`
- `features`
- `routes`

### 4. Registrar as rotas

Inclua as novas rotas em `src/routes/router.jsx`.

## Como editar páginas legais

- para o Liboo, edite `src/apps/liboo/libooContent.js`
- as seções de privacidade e termos estão separadas em arrays de conteúdo
- a estrutura visual é reaproveitada automaticamente pelo componente `LegalDocument`

## Decisões de implementação

- `BaseLayout` concentra `Navbar` e `Footer`
- `AppCard` é reutilizado na home e no catálogo de apps
- `PageMeta` atualiza título e descrição por página
- a identidade visual usa tipografia editorial + interface clean para evitar aparência genérica
- o projeto é totalmente estático e compatível com hosting sem backend

## Observações

- o e-mail institucional atual está como `contato@gabuy.app`; ajuste para o canal real antes de publicar
- o projeto foi preparado para crescimento incremental, com isolamento por app e baixa duplicação
