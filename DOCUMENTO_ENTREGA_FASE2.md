# TEMPLATE PARA ENTREGA DO PROJETO DA DISCIPLINA
**Fundamentos de Sistemas Web – Fase 2**  
**Instituição:** Pontifícia Universidade Católica do Rio Grande do Sul (PUCRS Online)  
**Nome do estudante:** Matheus Kormann  

---

## 🔗 Links de Entrega

- **Link de acesso ao GitHub:** https://github.com/theKormann/petshop-web
- **Link de acesso ao GitHub Pages:** https://thekormann.github.io/petshop-web/

---

## 1. Descrição dos Ajustes Realizados (Integração Fase 1 → Fase 2)

Antes da publicação final da Fase 2, o projeto da Fase 1 foi revisado e recebeu os seguintes ajustes estruturais e funcionais:
1. **Organização Modular e Código Comentado:** Separação das camadas de apresentação e comportamento nos arquivos externos [`css/estilos.css`](css/estilos.css) e [`js/scripts.js`](js/scripts.js), devidamente comentados e organizados por seções conforme as Aulas 6 a 10.
2. **Diagramação Responsiva com Bootstrap 5:** Aplicação de containers, sistema de grid (`row` / `col-*`), cards uniformes, navbar colapsável para dispositivos móveis e invólucros `.table-responsive` nas tabelas para eliminar quebras de layout em telas menores.
3. **Adequação Completa do Formulário (Aula 6):** Inclusão dos campos obrigatórios de **endereço completo** e **sexo do cliente** (`radio`), seleção explícita dos serviços **Banho** e **Tosa** (`checkbox`), escolha entre **Tele-Busca** e **Entrega do pet no local** (`radio`), **calendário (`type="date"`)** com bloqueio automático de datas passadas e seletor de **horário (`type="time"`)**.
4. **Acessibilidade para Deficientes Visuais (Aula 10):** Revisão de todos os atributos `alt` das imagens no formato de audiodescrição detalhada, adição de barra de acessibilidade global (Alto Contraste WCAG AAA, ajuste de fonte `A-`/`A`/`A+`, leitura em voz alta por Web Speech API), skip link, foco visível de teclado e botão para pausar o carrossel.

---

## 2. Requisitos Implementados por Critério de Avaliação

### Critério 1: Diagramação, CSS/Bootstrap, JavaScript, Funções Temporais e Carrossel
- **Bootstrap 5.3.3 + CSS Customizado (`css/estilos.css`):** Paleta institucional personalizada, variáveis CSS, efeitos de hover, badges de status e responsividade em todas as 4 páginas (`index.html`, `produtos.html`, `servicos.html` e `ajuda.html`).
- **Carrossel de Imagens (`index.html`):** Implementação do Bootstrap Carousel (`#carrosselPetshop`) com 3 banners vetoriais exclusivos (`banner-produtos.svg`, `banner-banho-tosa.svg`, `banner-tele-busca.svg`), indicadores, controles de avanço/retrocesso e botão acessível para pausar/retomar a rotação.
- **Funções Temporais e JavaScript (`js/scripts.js`):**
  - `setInterval` (1s): relógio em tempo real e indicador automático se a loja está aberta ou fechada conforme dia da semana e horário;
  - `setInterval` (1s): contagem regressiva da promoção diária até o fim do dia;
  - `setInterval` (6s): rotação automática de dicas de cuidados com pets;
  - `setTimeout` (5s): avisos flutuantes temporários ao adicionar itens no simulador de orçamento ou confirmar agendamentos;
  - Filtro de categorias, busca em tempo real e simulador de orçamento em `produtos.html`.

### Critério 2: Formulário de Cadastro (Cliente + Pet) e Agendamento
- Localizado em `servicos.html#formulario-agendamento`, contemplando:
  - **Cliente:** Nome completo, endereço completo, CPF (com máscara e validação por regex), sexo (`radio`), telefone (com máscara) e e-mail (`type="email"`).
  - **Pet:** Nome, espécie (`select`), raça, idade (`type="number"`) e porte (`select`).
  - **Serviço e Agendamento:** Escolha de **Banho** e/ou **Tosa**, opção entre **Tele-busca** ou **Entrega do pet no local**, **calendário** (`type="date"`) e **horário** (`type="time"`), observações (`textarea`), termo de vacinas (`checkbox` obrigatório), cálculo automático do valor estimado em tempo real e histórico de agendamentos salvo em `localStorage`.

### Critério 3: Recursos de Acessibilidade (Aula 10)
- **Audiodescrição de Imagens:** Todas as imagens (logo, banners do carrossel, 9 produtos e ilustrações de serviços) possuem atributo `alt` detalhado descrevendo cores, formas e contexto visual, além de botões individuais **🔊 Ouvir** e botão global **🔊 Ouvir Página**.
- **Barra de Acessibilidade Persistente:** Alternância de **Modo Alto Contraste** (`body.alto-contraste`) e escala de fonte (`A-`, `A`, `A+`) persistidas entre páginas via `localStorage`.
- **Navegação Assistiva:** Skip link para o conteúdo principal, foco visível (`:focus-visible`), `aria-pressed` nos botões alternadores e região `aria-live="polite"` para anunciar alterações dinâmicas a leitores de tela.
