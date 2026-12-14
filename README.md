# Power Lift — página de vendas

Página de vendas estática do info produto MVP de powerlifting.
No ar em **https://power.vini.solutions** (Cloudflare Pages, projeto `power-vini`).

## Deploy
Site estático puro (`index.html` + `styles.css` + `script.js`).
No Cloudflare Pages como projeto **`powervini`** (`powervini.pages.dev`), modo **Direct
Upload** (não é git-connected). O domínio `power.vini.solutions` é custom domain desse projeto.

Para publicar mudanças (de dentro desta pasta):
```bash
git add -A && git commit -m "..." && git push      # histórico no GitHub
rm -rf dist && mkdir dist && cp index.html styles.css script.js dist/
npx wrangler@3 pages deploy dist --project-name=powervini --branch=main --commit-dirty=true
```
> O wrangler usa o login OAuth em cache (`~/.wrangler/config/default.toml`, escopo
> `pages:write`). O token de API escopado do cofre NÃO tem permissão de Pages.

## O que você precisa editar (3 coisas)
1. **Link do checkout** — em `script.js`, linha `const CHECKOUT_URL = ...`.
   Cole o link do pagamento (Kiwify/Efí/Stripe). Enquanto estiver com o placeholder,
   os botões só rolam até a seção de preço.
2. **Preço** — hoje R$47. Fica em `index.html` (seção `#precos` e textos dos botões).
3. **Entrega** — os nomes dos materiais (método, planilha, ciclos) são o escopo do MVP;
   ajuste se o produto real tiver outro conteúdo.

## Notas de copy
- Sem depoimentos inventados (produto MVP). Quando tiver prova social real, dá pra
  adicionar uma seção de depoimentos antes de `#precos`.
- Garantia de 7 dias citada = direito de arrependimento (CDC art. 49).
