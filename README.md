# Mentes em Foco — Aline Marinho

Site estático completo. Não precisa instalar ferramentas nem compilar.

## Publicar no GitHub Pages
1. Extraia o ZIP.
2. Envie o CONTEÚDO da pasta para a raiz do seu repositório: index.html, styles.css, script.js, .nojekyll e a pasta assets inteira.
3. Em Settings > Pages, escolha Deploy from a branch, branch main e pasta /(root). Salve.
4. Abra o endereço exibido pelo GitHub Pages.

Para conferir localmente, abra index.html no navegador. Mantenha todos os arquivos juntos.

## Identidade
Cores: #FFFFFF, #3a8b8b e #f9b23f. Tons de apoio foram usados para contraste de leitura.
Logo original e as três fotos fornecidas estão em assets. As fotos foram reduzidas para web sem alterar a aparência.
Fonte: o nome/arquivo da fonte oficial não foi fornecido. Títulos usam Georgia; textos usam Segoe UI/Arial. A logo mantém sua tipografia original. Para aplicar a fonte oficial, inclua o arquivo licenciado em assets/fonts, declare @font-face em styles.css e altere --font-display e/ou --font-body.

## Contato
WhatsApp: +55 31 8633-3487, preservado exatamente como informado, sem acrescentar dígitos. O número está em script.js e nos links de fallback do HTML. As mensagens são preenchidas automaticamente; nenhum envio é feito sem ação do visitante.
Localização: link do Google Maps preservado da página anterior. Não há endereço de rua inventado.

## Editar
index.html: conteúdo e estrutura.
styles.css: visual e adaptação para celular.
script.js: WhatsApp, menu e ano do rodapé.
assets/: fotos e logo.

Sem rastreadores, formulário de coleta ou dependências externas. A página funciona em subpastas do GitHub Pages por usar caminhos relativos.

## Atualização das fotografias
- Abertura: nova foto enviada, com Aline de blusa azul no consultório (assets/aline-principal.jpeg).
- Seção “Prazer, Aline Marinho”: foto enviada de blusa preta (assets/aline-3.jpg).
- Seção “Você é mais do que uma hipótese”: retrato de Aline (assets/aline-1.jpg).
- Enquadramento da imagem principal ajustado no CSS para desktop e celular.
O HTML atualizado é index.html. Mantenha styles.css, script.js e assets junto dele.

## Atualização da terceira foto
A seção “Você é mais do que uma hipótese” agora usa assets/aline-2.jpg, a foto sorrindo de blusa preta no consultório. O enquadramento usa object-fit: cover e object-position: 50% 0% no computador e celular: o topo permanece visível e o excesso de altura é cortado embaixo.
