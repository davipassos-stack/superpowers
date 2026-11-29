# Aoi Omakase · site (versão Noite índigo)

Site de uma página para um balcão de omakase. A abertura segue o estilo de um omakase minimalista (título em serifa,
botões redondos, foto sob um véu escuro), aqui em azul índigo com padrão de ondas seigaiha. O resto mistura essa calma
com a estrutura de um site pop japonês: cardápio em abas, katakana na vertical e uma única sombra chapada, no cardápio.

HTML, CSS e JS puros. Não tem build nem dependências: a pasta inteira já é o site.

## Antes de publicar

- [ ] **Nome, endereço, WhatsApp e Instagram**: em `site.js`, no objeto `SITE`. Sem WhatsApp, o formulário avisa que as
      reservas ainda não estão abertas. Sem Instagram, os links e o cartão do Instagram somem sozinhos.
- [ ] **Título e descrição da página**: nas tags `<title>`, `description` e `og:*` no topo do `index.html`.
- [ ] **Cardápio, preços, sequência do omakase e horários**: direto no `index.html`. Os dias com sessão ficam também em
      `SITE.diasAbertos` (o formulário só aceita esses dias).
- [ ] **Fotos**: as de `img/` são fotos genéricas de sushi com licença livre, do Wikimedia Commons, sem ligação com
      nenhum restaurante. Podem ficar no site desde que o crédito do rodapé continue lá (as licenças CC BY e CC BY-SA
      exigem). Se trocar por fotos do restaurante, atualize os créditos. Não use fotos tiradas do Google Imagens: quase
      todas têm dono.
- [ ] **Imagem de compartilhamento**: `share.jpg` (1200×630). Depois de publicar, troque `og:image` pelo endereço
      completo, por exemplo `https://seudominio.com.br/share.jpg`, e ative a linha do `canonical`.
- [ ] **Ícones**: `favicon.svg`, `favicon-32.png` e `favicon-180.png`.

Cores e fontes ficam no topo do `style.css`.

## Como publicar

Qualquer hospedagem de site estático serve. Três caminhos sem custo:

- **Vercel**: Add New › Project › importe o repositório `davipassos-stack/superpowers`, escolha a branch, em
  *Root Directory* coloque `sites/aoi-omakase`, deixe *Framework Preset* em **Other** e sem comando de build. Deploy.
- **Netlify**: arraste a pasta `sites/aoi-omakase` para [app.netlify.com/drop](https://app.netlify.com/drop).
- **GitHub Pages**: Settings › Pages › *Deploy from a branch*, escolha a branch e a pasta raiz. O site fica em
  `https://davipassos-stack.github.io/superpowers/sites/aoi-omakase/`.

Para testar no computador: `python3 -m http.server` dentro desta pasta e abra `http://localhost:8000`.

## O que já está pronto

- Topo que fica sólido depois da abertura e vira menu recolhido no celular.
- Cardápio em abas, com setas do teclado. Sem JavaScript, todas as categorias aparecem uma embaixo da outra.
- Reserva que confere os campos, recusa dias fechados ou passados e abre o WhatsApp com o pedido pronto (nome, dia,
  sessão, pessoas e restrições alimentares).
- Acessibilidade: link "Pular para o conteúdo", foco visível, rótulo em todos os campos, erro escrito embaixo de cada
  campo, contraste alto e animações desligadas para quem prefere menos movimento.
