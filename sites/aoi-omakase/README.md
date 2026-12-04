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

## Cores

Todas ficam em `:root`, no topo do `style.css`. Trocar o valor ali muda a cor no site inteiro. O contraste é medido
sobre o fundo `#081230`; para texto, o mínimo é 4,5:1.

| Cor | Variável | Onde aparece | Contraste |
| --- | --- | --- | --- |
| `#081230` índigo noturno | `--fundo` | Fundo do site inteiro, fundo dos campos do formulário, topo depois de rolar (a 82–95%) | — |
| `#0c1a46` índigo faixa | `--fundo-2` | Faixa da reserva, cartão de visita, menu aberto no celular, texto dos botões claros | — |
| `#0b173d` índigo painel | `--painel` | Painel do cardápio | — |
| `#0a1650` azul abertura | (em `.entrada__fundo`) | Abertura enquanto a foto carrega | — |
| `#f5f2ed` creme | `--creme` | Títulos, logo AOI, botões e botões redondos, aba escolhida, endereço, horários, preço do omakase | 16,5:1 |
| `#e9edfb` branco azulado | `--texto` | Texto corrido, nomes dos pratos, sequência do omakase, texto digitado nos campos | 15,8:1 |
| `#a9b4d8` azul acinzentado | `--suave` | Sobretítulos, links do menu, parágrafos, descrições dos pratos, rótulos, outras abas, rodapé | 9,0:1 |
| `#8a7bff` violeta | `--violeta` | Kanji 青 do logo, katakana na vertical e nas abas, números 01–07, sombra chapada do cardápio | 5,6:1 |
| `#f3a9c2` rosa | `--rosa` | Itálicos dos títulos, preços do cardápio, link "Como chegar", traço da aba escolhida | 9,9:1 |
| `#c9d4ff` azul gelo | `--gelo` | "com o chef." da abertura, contorno de foco do teclado, botão cheio ao passar o mouse | 12,6:1 |
| `#ffc2d1` rosa erro | `--erro` | Mensagens de erro e borda do campo com erro | 12,2:1 |

Com transparência:

- **Linhas** (`--linha`, `#9fb4ff` a 24%): divisórias, bordas dos cartões e das fotos, linha embaixo do topo e em cima
  do rodapé. A 40% na borda do painel do cardápio e a 11% no padrão de ondas da abertura.
- **Campos**: borda em azul gelo a 35%, que sobe para 60% ao passar o mouse.
- **Abertura**: botões redondos e indicador de rolar com contorno creme a 50%; texto de apoio e ícones em creme a 80%.
- **Véu da abertura**: degradês de azul (`rgba(16,35,95)` e `rgba(16,35,100)`, de 40% a 52%) até quase preto
  (`rgba(6,12,40)` e `rgba(4,8,26)`, de 80% a 90%) sobre a foto.
- **Ícone** (`favicon.svg`): fundo `#081230` com arcos creme, violeta e rosa.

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
