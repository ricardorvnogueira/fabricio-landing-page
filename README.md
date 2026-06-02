# Fabrício Camargo, CEA — Landing Page

Landing page (portfólio pessoal) de **Fabrício Camargo, CEA** — Especialista em
Investimentos (ANBIMA) e estudante de Economia no Ibmec.

Construída como trabalho acadêmico com **React + Vite + Tailwind CSS**.
Paleta azul corporativo + branco, design responsivo e animações de scroll.

## Rodar localmente

```bash
npm install
npm run dev
```

Abra http://localhost:5173/

Para gerar a versão de produção:

```bash
npm run build      # gera a pasta dist/
npm run preview    # pré-visualiza o build
```

## Deploy no Render (Static Site)

1. Suba este projeto para um repositório no seu **GitHub**.
2. No [dashboard do Render](https://dashboard.render.com) clique em **New → Static Site**.
3. Conecte o repositório do GitHub.
4. Configure (o Render já detecta pelo `render.yaml`, mas confira):
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** `dist`
5. Clique em **Create Static Site**. Em alguns minutos a página estará no ar
   numa URL `*.onrender.com`.

> O arquivo `render.yaml` na raiz já contém esse blueprint pronto — basta usar
> a opção **New → Blueprint** no Render apontando para o repositório.

## Estrutura

```
src/
  components/   Reveal (animação de scroll) e Monogram (FC)
  constants/    Dados do perfil (texto, certificações, skills, contato)
  sections/     Navbar, Hero, About, Highlight, Certifications,
                Skills, Education, Contact, Footer
  index.css     Design system (tokens, tipografia, utilitários)
```

Para atualizar o conteúdo (texto, certificações, contato), edite apenas
`src/constants/index.js`.
