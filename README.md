# Pet Amigo Petshop - Sistema Web (Fase 1 & Fase 2)
**Disciplina:** Fundamentos de Sistemas Web  
**Curso:** Graduação Online - PUCRS  
**Estudante:** Matheus Kormann  

---

## 🌐 Links do Projeto

- **Repositório GitHub:** https://github.com/theKormann/petshop-web
- **Sistema Web em Produção (GitHub Pages):** https://thekormann.github.io/petshop-web/

---

## 📋 1. Visão Geral do Projeto

Plataforma web completa de comércio eletrônico de produtos e agendamento de serviços para o **Pet Amigo Petshop & Centro de Estética Animal**.

Na **Fase 2** (conteúdos das **Aulas 6 a 10**), o projeto evoluiu sobre a base HTML5 semântica da Fase 1, incorporando:
1. **Diagramação e Customização (CSS3 + Bootstrap 5.3.3):** Layout responsivo em grid, cards, navbar colapsável, tabelas responsivas, paleta personalizada em [`css/estilos.css`](css/estilos.css) e **Carrossel de Destaques** na página inicial.
2. **Interatividade e Funções Temporais em JavaScript ([`js/scripts.js`](js/scripts.js)):**
   - Relógio em tempo real e indicador automático de *Loja Aberta / Fechada* (`setInterval`);
   - Contagem regressiva da oferta diária e rotação automática de dicas de cuidados pet (`setInterval`);
   - Avisos flutuantes temporários com fechamento automático (`setTimeout`);
   - Filtro dinâmico por categoria, busca textual em tempo real e simulador de orçamento em [`produtos.html`](produtos.html);
   - Máscaras de CPF/telefone, cálculo dinâmico de preços, confirmação instantânea e persistência em `localStorage` em [`servicos.html`](servicos.html).
3. **Formulário Completo de Cadastro (Cliente + Pet) e Agendamento (Aula 6):**
   - **Cliente:** Nome completo, endereço completo, CPF, sexo (`radio`), telefone e e-mail;
   - **Pet:** Nome, espécie (`select`), raça, idade (`number`) e porte;
   - **Serviços e Agendamento:** Escolha de **Banho** e/ou **Tosa** (`checkbox`), método de agendamento (**Tele-Busca** ou **Entrega do pet no local**, `radio`), **calendário (`<input type="date">`)** e **horário (`<input type="time">`)**.
4. **Acessibilidade para Deficientes Visuais (Aula 10):**
   - Textos alternativos detalhados como audiodescrição em todas as imagens (`alt`);
   - Botões individuais de leitura em voz alta por síntese de voz (Web Speech API) e botão **"Ouvir Página"**;
   - Barra superior de acessibilidade com **Modo Alto Contraste (WCAG AAA)** e ajuste de tamanho de fonte (`A-`, `A`, `A+`) persistidos em `localStorage`;
   - Skip link (*Pular para o conteúdo principal*), foco visível de teclado, botão para pausar o carrossel e regiões `aria-live`.

---

## 🛠️ 2. Ajustes Realizados da Fase 1 para a Fase 2

1. **Estruturação modular em arquivos externos:** Criação das pastas `css/` (`estilos.css`) e `js/` (`scripts.js`), com código devidamente comentado em português.
2. **Responsividade:** Inclusão do framework Bootstrap 5, substituindo layouts estáticos por grids responsivos, menu hambúrguer mobile e `.table-responsive` em todas as tabelas.
3. **Ampliação do formulário:** Adição dos campos de *Endereço completo*, *Sexo do cliente*, seleção explícita dos serviços *Banho* e *Tosa*, escolha entre *Tele-Busca* e *Entrega do pet no local*, campo de *horário (`type="time"`)* e bloqueio de datas passadas no calendário.
4. **Audiodescrição e Acessibilidade:** Refinamento de todos os atributos `alt` das imagens e adição dos banners vetoriais do carrossel (`banner-produtos.svg`, `banner-banho-tosa.svg`, `banner-tele-busca.svg`).

---

## 📂 3. Organização dos Arquivos do Projeto

```text
petshop-web/
├── index.html                  # Página inicial com carrossel, relógio, destaques e horários
├── produtos.html               # Catálogo das 3 categorias com filtros dinâmicos e simulador
├── servicos.html               # Formulário de cadastro (cliente + pet) e agendamento com calendário
├── ajuda.html                  # Manual de funcionalidades, ajustes realizados, FAQ e acessibilidade
├── css/
│   └── estilos.css             # Folha de estilos customizada e tema de Alto Contraste WCAG
├── js/
│   └── scripts.js              # JavaScript: funções temporais, filtros, agendamento e acessibilidade
├── imagens/                    # Imagens e banners vetoriais locais (SVG)
│   ├── banner-produtos.svg
│   ├── banner-banho-tosa.svg
│   ├── banner-tele-busca.svg
│   └── ... (demais ilustrações dos produtos, serviços e logo)
├── README.md                   # Arquivo de ajuda e documentação do repositório
├── DOCUMENTO_ENTREGA_FASE1.md / .html
└── DOCUMENTO_ENTREGA_FASE2.md / .html
```
