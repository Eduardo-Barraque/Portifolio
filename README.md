# Portfólio — Eduardo Barraque Vitória

Site pessoal estático (HTML, CSS e JavaScript puros, sem dependências nem etapa de build).

## Estrutura

```
index.html              Conteúdo (em português, idioma padrão)
assets/css/styles.css   Estilos
assets/js/main.js       Idiomas (PT/EN), datas, menu e interações
assets/favicon.svg      Ícone
```

## Idiomas

O site está em **português** e **inglês**. O idioma é escolhido nesta ordem:

1. Parâmetro na URL: `?lang=pt` ou `?lang=en`
2. Escolha feita pelo visitante no botão PT/EN (salva no navegador)
3. Idioma do navegador (o primeiro da lista de preferência que seja PT ou EN)
4. **Português**, se o navegador não informar idioma, usar outro idioma ou ocorrer qualquer erro

Para editar textos: português direto no `index.html`; inglês no objeto `EN` em `assets/js/main.js`
(as chaves correspondem ao atributo `data-i18n` de cada elemento).

As durações dos cargos (ex.: "3 anos e 7 meses") são calculadas automaticamente a partir dos
atributos `data-start` / `data-end`, então o cargo atual se mantém correto com o passar do tempo.

## Rodando localmente

```bash
python3 -m http.server 8000
# abra http://localhost:8000
```

## Publicação

Por ser estático, pode ser publicado em GitHub Pages, Netlify, Vercel ou Cloudflare Pages
apontando para a raiz do repositório.
