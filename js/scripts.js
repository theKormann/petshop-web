/**
 * ============================================================================
 * SCRIPT PRINCIPAL - PET AMIGO PETSHOP (FASE 2)
 * Disciplina: Fundamentos de Sistemas Web (PUCRS Online)
 * Descrição: Lógica em JavaScript puro para dinamismo das páginas,
 *            funções temporais (setInterval/setTimeout), controle de carrossel,
 *            filtros de catálogo, validação e cálculo do formulário de
 *            cadastro/agendamento e ferramentas de acessibilidade (Aulas 6 a 10).
 * ============================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
    iniciarAcessibilidade();
    iniciarRelogioEStatusLoja();
    iniciarContagemPromocao();
    iniciarRotacaoDicas();
    iniciarControleCarrossel();
    iniciarFiltroProdutos();
    iniciarFormularioAgendamento();
});

/* ============================================================================
   1. RECURSOS DE ACESSIBILIDADE (ALTO CONTRASTE, FONTE E AUDIODESCRIÇÃO)
   ============================================================================ */

/**
 * Inicializa preferências salvas de alto contraste e tamanho de fonte,
 * e conecta os ouvintes de clique da barra de acessibilidade.
 */
function iniciarAcessibilidade() {
    const btnContraste = document.getElementById("btn-alto-contraste");
    const btnAumentar = document.getElementById("btn-fonte-aumentar");
    const btnDiminuir = document.getElementById("btn-fonte-diminuir");
    const btnPadrao = document.getElementById("btn-fonte-padrao");
    const btnLerPagina = document.getElementById("btn-ler-pagina");

    // Restaura estado do Alto Contraste salvo no navegador
    if (localStorage.getItem("petamigo_alto_contraste") === "ativo") {
        document.body.classList.add("alto-contraste");
        if (btnContraste) btnContraste.setAttribute("aria-pressed", "true");
    }

    // Restaura tamanho de fonte salvo (entre 14px e 22px)
    let tamanhoFonte = parseInt(localStorage.getItem("petamigo_tamanho_fonte"), 10) || 16;
    aplicarTamanhoFonte(tamanhoFonte);

    if (btnContraste) {
        btnContraste.addEventListener("click", () => {
            const ativo = document.body.classList.toggle("alto-contraste");
            btnContraste.setAttribute("aria-pressed", String(ativo));
            localStorage.setItem("petamigo_alto_contraste", ativo ? "ativo" : "inativo");
            anunciarParaLeitorTela(ativo ? "Modo de alto contraste ativado." : "Modo de alto contraste desativado.");
        });
    }

    if (btnAumentar) {
        btnAumentar.addEventListener("click", () => {
            if (tamanhoFonte < 22) {
                tamanhoFonte += 2;
                aplicarTamanhoFonte(tamanhoFonte);
                anunciarParaLeitorTela(`Tamanho da fonte aumentado para ${tamanhoFonte} pixels.`);
            }
        });
    }

    if (btnDiminuir) {
        btnDiminuir.addEventListener("click", () => {
            if (tamanhoFonte > 12) {
                tamanhoFonte -= 2;
                aplicarTamanhoFonte(tamanhoFonte);
                anunciarParaLeitorTela(`Tamanho da fonte reduzido para ${tamanhoFonte} pixels.`);
            }
        });
    }

    if (btnPadrao) {
        btnPadrao.addEventListener("click", () => {
            tamanhoFonte = 16;
            aplicarTamanhoFonte(tamanhoFonte);
            anunciarParaLeitorTela("Tamanho da fonte restaurado para o padrão.");
        });
    }

    // Audiodescrição por síntese de voz nativa (Web Speech API)
    if (btnLerPagina) {
        btnLerPagina.addEventListener("click", () => {
            alternarAudiodescricao(btnLerPagina);
        });
    }

    // Botões individuais de audiodescrição de imagens
    document.querySelectorAll(".btn-audiodescricao-img").forEach((btn) => {
        btn.addEventListener("click", () => {
            const targetId = btn.getAttribute("data-img-id");
            const img = document.getElementById(targetId);
            if (img && img.alt) {
                falarTexto(`Descrição da imagem: ${img.alt}`);
            }
        });
    });
}

function aplicarTamanhoFonte(tamanhoPx) {
    document.documentElement.style.fontSize = `${tamanhoPx}px`;
    localStorage.setItem("petamigo_tamanho_fonte", String(tamanhoPx));
}

function anunciarParaLeitorTela(mensagem) {
    const regiao = document.getElementById("anunciador-acessibilidade");
    if (regiao) {
        regiao.textContent = mensagem;
    }
}

function falarTexto(texto) {
    if (!("speechSynthesis" in window)) {
        exibirAvisoTemporario("Seu navegador não suporta síntese de voz automática. Todas as imagens já possuem texto alternativo (alt) para leitores de tela.", "warning");
        return;
    }
    window.speechSynthesis.cancel();
    const fala = new SpeechSynthesisUtterance(texto);
    fala.lang = "pt-BR";
    fala.rate = 1.0;
    window.speechSynthesis.speak(fala);
}

function alternarAudiodescricao(botao) {
    if (!("speechSynthesis" in window)) {
        exibirAvisoTemporario("Síntese de voz não suportada neste navegador.", "warning");
        return;
    }
    if (window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
        botao.innerHTML = "🔊 Ouvir Página";
        botao.setAttribute("aria-pressed", "false");
        return;
    }
    const main = document.getElementById("conteudo-principal");
    const titulo = document.querySelector("header h1")?.innerText || "Pet Amigo Petshop";
    const textoResumo = main ? main.innerText.slice(0, 900) : "";
    const fala = new SpeechSynthesisUtterance(`${titulo}. ${textoResumo}`);
    fala.lang = "pt-BR";
    fala.onend = () => {
        botao.innerHTML = "🔊 Ouvir Página";
        botao.setAttribute("aria-pressed", "false");
    };
    botao.innerHTML = "⏹️ Parar Áudio";
    botao.setAttribute("aria-pressed", "true");
    window.speechSynthesis.speak(fala);
}

/* ============================================================================
   2. FUNÇÕES TEMPORAIS (setInterval / setTimeout) - AULAS 8 E 9
   ============================================================================ */

/**
 * Atualiza a cada segundo o relógio digital e verifica se o Petshop
 * encontra-se aberto ou fechado no horário atual.
 */
function iniciarRelogioEStatusLoja() {
    const elRelogio = document.getElementById("relogio-tempo-real");
    const elStatus = document.getElementById("status-loja");
    if (!elRelogio && !elStatus) return;

    const atualizar = () => {
        const agora = new Date();
        const opcoesData = { weekday: "short", day: "2-digit", month: "2-digit", year: "numeric" };
        const dataFormatada = agora.toLocaleDateString("pt-BR", opcoesData);
        const horaFormatada = agora.toLocaleTimeString("pt-BR");

        if (elRelogio) {
            elRelogio.textContent = `${dataFormatada} • ${horaFormatada}`;
        }

        if (elStatus) {
            const diaSemana = agora.getDay(); // 0 = Domingo, 6 = Sábado
            const horaDecimal = agora.getHours() + agora.getMinutes() / 60;
            let aberto = false;

            if (diaSemana >= 1 && diaSemana <= 5) {
                aberto = horaDecimal >= 8 && horaDecimal < 19;
            } else if (diaSemana === 6) {
                aberto = horaDecimal >= 8 && horaDecimal < 17;
            }

            if (aberto) {
                elStatus.textContent = "Aberto agora";
                elStatus.className = "badge badge-status-aberto ms-1";
            } else {
                elStatus.textContent = "Fechado no momento (Agende online)";
                elStatus.className = "badge badge-status-fechado ms-1";
            }
        }
    };

    atualizar();
    setInterval(atualizar, 1000); // Função temporal contínua (1 segundo)
}

/**
 * Contagem regressiva até o fim do dia para a promoção de Banho & Tosa / Tele-Busca.
 */
function iniciarContagemPromocao() {
    const elContador = document.getElementById("contador-oferta");
    if (!elContador) return;

    const atualizarContador = () => {
        const agora = new Date();
        const fimDoDia = new Date(agora.getFullYear(), agora.getMonth(), agora.getDate(), 23, 59, 59);
        const diferencaMs = fimDoDia - agora;

        const horas = String(Math.floor((diferencaMs / (1000 * 60 * 60)) % 24)).padStart(2, "0");
        const minutos = String(Math.floor((diferencaMs / (1000 * 60)) % 60)).padStart(2, "0");
        const segundos = String(Math.floor((diferencaMs / 1000) % 60)).padStart(2, "0");

        elContador.textContent = `${horas}h ${minutos}m ${segundos}s`;
    };

    atualizarContador();
    setInterval(atualizarContador, 1000);
}

/**
 * Alterna dicas de cuidados com pets automaticamente a cada 6 segundos.
 */
function iniciarRotacaoDicas() {
    const elDica = document.getElementById("dica-rotativa");
    if (!elDica) return;

    const dicas = [
        "🐾 Dica Pet Amigo: Mantenha a hidratação do seu cão ou gato sempre com água fresca e trocada diariamente.",
        "🛁 Banho e Tosa: Escovar os pelos do seu pet 2 vezes por semana evita nós e reduz a queda pela casa.",
        "🚐 Tele-Busca Segura: Nossa van climatizada utiliza caixas individuais higienizadas a cada transporte.",
        "🍖 Nutrição: Rações secas não perecíveis devem ser guardadas na embalagem original bem fechada."
    ];

    let indice = 0;
    setInterval(() => {
        indice = (indice + 1) % dicas.length;
        elDica.textContent = dicas[indice];
    }, 6000);
}

/**
 * Exibe um alerta flutuante que se fecha automaticamente após 5 segundos via setTimeout.
 */
function exibirAvisoTemporario(mensagem, tipo = "success") {
    const container = document.getElementById("container-avisos-temporarios");
    if (!container) return;

    const alerta = document.createElement("div");
    alerta.className = `alert alert-${tipo} alert-dismissible fade show shadow-sm`;
    alerta.setAttribute("role", "status");
    alerta.innerHTML = `
        <span>${mensagem}</span>
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Fechar aviso"></button>
    `;

    container.appendChild(alerta);

    // Função temporal setTimeout para remover o aviso após 5 segundos
    setTimeout(() => {
        alerta.classList.remove("show");
        setTimeout(() => alerta.remove(), 300);
    }, 5000);
}

/* ============================================================================
   3. CONTROLE DO CARROSSEL BOOTSTRAP COM ACESSIBILIDADE
   ============================================================================ */
function iniciarControleCarrossel() {
    const carrosselEl = document.getElementById("carrosselPetshop");
    const btnPausar = document.getElementById("btn-pausar-carrossel");
    if (!carrosselEl || typeof bootstrap === "undefined") return;

    const instancia = bootstrap.Carousel.getOrCreateInstance(carrosselEl, {
        interval: 4500,
        pause: "hover"
    });

    let pausado = false;

    if (btnPausar) {
        btnPausar.addEventListener("click", () => {
            pausado = !pausado;
            if (pausado) {
                instancia.pause();
                btnPausar.textContent = "▶️ Retomar Carrossel";
                btnPausar.setAttribute("aria-pressed", "true");
                anunciarParaLeitorTela("Carrossel de destaques pausado.");
            } else {
                instancia.cycle();
                btnPausar.textContent = "⏸️ Pausar Carrossel";
                btnPausar.setAttribute("aria-pressed", "false");
                anunciarParaLeitorTela("Carrossel de destaques retomado.");
            }
        });
    }

    carrosselEl.addEventListener("slid.bs.carousel", (evento) => {
        const tituloSlide = evento.relatedTarget?.querySelector("h3")?.textContent;
        if (tituloSlide) {
            anunciarParaLeitorTela(`Slide exibido: ${tituloSlide}`);
        }
    });
}

/* ============================================================================
   4. FILTRO DINÂMICO E SIMULADOR DE ORÇAMENTO EM PRODUTOS.HTML
   ============================================================================ */
function iniciarFiltroProdutos() {
    const botoesFiltro = document.querySelectorAll(".btn-filtro-categoria");
    const campoBusca = document.getElementById("busca-produto");
    const cardsProduto = document.querySelectorAll(".item-produto");
    const contadorVisiveis = document.getElementById("contador-produtos-visiveis");

    if (cardsProduto.length === 0) return;

    let categoriaAtual = "todos";

    const aplicarFiltros = () => {
        const termo = (campoBusca?.value || "").trim().toLowerCase();
        let visiveis = 0;

        cardsProduto.forEach((card) => {
            const cat = card.getAttribute("data-categoria");
            const texto = card.textContent.toLowerCase();
            const combinaCategoria = categoriaAtual === "todos" || cat === categoriaAtual;
            const combinaTexto = termo === "" || texto.includes(termo);

            if (combinaCategoria && combinaTexto) {
                card.classList.remove("d-none");
                visiveis++;
            } else {
                card.classList.add("d-none");
            }
        });

        if (contadorVisiveis) {
            contadorVisiveis.textContent = `${visiveis} produto(s) exibido(s)`;
        }
    };

    botoesFiltro.forEach((btn) => {
        btn.addEventListener("click", () => {
            botoesFiltro.forEach((b) => {
                b.classList.remove("active", "btn-pet-primario");
                b.classList.add("btn-outline-secondary");
            });
            btn.classList.add("active", "btn-pet-primario");
            btn.classList.remove("btn-outline-secondary");
            categoriaAtual = btn.getAttribute("data-filtro");
            aplicarFiltros();
            anunciarParaLeitorTela(`Filtro aplicado: ${btn.textContent.trim()}.`);
        });
    });

    if (campoBusca) {
        campoBusca.addEventListener("input", aplicarFiltros);
    }

    // Simulador simples de orçamento/carrinho de produtos
    let totalOrcamento = 0;
    let qtdItens = 0;
    const elQtd = document.getElementById("orcamento-qtd");
    const elTotal = document.getElementById("orcamento-total");
    const btnLimparOrcamento = document.getElementById("btn-limpar-orcamento");

    document.querySelectorAll(".btn-adicionar-orcamento").forEach((btn) => {
        btn.addEventListener("click", () => {
            const nome = btn.getAttribute("data-nome");
            const preco = parseFloat(btn.getAttribute("data-preco")) || 0;
            qtdItens += 1;
            totalOrcamento += preco;

            if (elQtd) elQtd.textContent = String(qtdItens);
            if (elTotal) elTotal.textContent = formatarMoeda(totalOrcamento);

            exibirAvisoTemporario(`<strong>${nome}</strong> adicionado à simulação de orçamento (${formatarMoeda(preco)}).`, "success");
            anunciarParaLeitorTela(`${nome} adicionado ao orçamento. Total atual: ${formatarMoeda(totalOrcamento)}.`);
        });
    });

    if (btnLimparOrcamento) {
        btnLimparOrcamento.addEventListener("click", () => {
            qtdItens = 0;
            totalOrcamento = 0;
            if (elQtd) elQtd.textContent = "0";
            if (elTotal) elTotal.textContent = "R$ 0,00";
            exibirAvisoTemporario("Simulação de orçamento zerada.", "info");
        });
    }
}

/* ============================================================================
   5. FORMULÁRIO DE CADASTRO (CLIENTE + PET) E AGENDAMENTO (SERVICOS.HTML)
   ============================================================================ */
function iniciarFormularioAgendamento() {
    const form = document.getElementById("form-agendamento-pet");
    if (!form) return;

    const campoData = document.getElementById("campo-data");
    const campoCpf = document.getElementById("campo-cpf");
    const campoTelefone = document.getElementById("campo-telefone");
    const campoPorte = document.getElementById("campo-porte");
    const checkBanho = document.getElementById("servico-banho");
    const checkTosa = document.getElementById("servico-tosa");
    const radioTeleBusca = document.getElementById("metodo-telebusca");
    const radioLocal = document.getElementById("metodo-local");
    const elValorEstimado = document.getElementById("valor-estimado-agendamento");
    const elInfoMetodo = document.getElementById("info-metodo-agendamento");
    const elConfirmacao = document.getElementById("painel-confirmacao-agendamento");
    const elTabelaAgendamentos = document.getElementById("corpo-agendamentos-salvos");

    // Define data mínima do calendário como hoje (impede agendamentos no passado)
    if (campoData) {
        const hoje = new Date();
        const yyyy = hoje.getFullYear();
        const mm = String(hoje.getMonth() + 1).padStart(2, "0");
        const dd = String(hoje.getDate()).padStart(2, "0");
        campoData.min = `${yyyy}-${mm}-${dd}`;
        if (!campoData.value) {
            campoData.value = `${yyyy}-${mm}-${dd}`;
        }
    }

    // Máscara dinâmica de CPF (000.000.000-00)
    if (campoCpf) {
        campoCpf.addEventListener("input", (e) => {
            let v = e.target.value.replace(/\D/g, "").slice(0, 11);
            v = v.replace(/(\d{3})(\d)/, "$1.$2");
            v = v.replace(/(\d{3})(\d)/, "$1.$2");
            v = v.replace(/(\d{3})(\d{1,2})$/, "$1-$2");
            e.target.value = v;
        });
    }

    // Máscara dinâmica de Telefone ((00) 00000-0000)
    if (campoTelefone) {
        campoTelefone.addEventListener("input", (e) => {
            let v = e.target.value.replace(/\D/g, "").slice(0, 11);
            v = v.replace(/^(\d{2})(\d)/g, "($1) $2");
            v = v.replace(/(\d{5})(\d)/, "$1-$2");
            e.target.value = v;
        });
    }

    // Calcula em tempo real o valor estimado com base nos 2 serviços (banho e tosa), porte e tele-busca
    const atualizarEstimativa = () => {
        const porte = campoPorte?.value || "pequeno";
        const temBanho = checkBanho?.checked || false;
        const temTosa = checkTosa?.checked || false;
        const comTeleBusca = radioTeleBusca?.checked || false;

        const tabelaBanho = { pequeno: 55, medio: 65, grande: 85 };
        const tabelaTosa = { pequeno: 45, medio: 55, grande: 65 };
        const taxaTeleBusca = { pequeno: 25, medio: 25, grande: 30 };

        let total = 0;
        if (temBanho) total += tabelaBanho[porte] || 55;
        if (temTosa) total += tabelaTosa[porte] || 45;
        if (comTeleBusca && (temBanho || temTosa)) {
            total += taxaTeleBusca[porte] || 25;
        }

        if (elValorEstimado) {
            elValorEstimado.textContent = formatarMoeda(total);
        }

        if (elInfoMetodo) {
            if (comTeleBusca) {
                elInfoMetodo.innerHTML = `<strong>Tele-Busca Selecionada:</strong> Nossa van climatizada buscará o pet no endereço cadastrado no cliente no dia e horário agendados (acréscimo de ${formatarMoeda(taxaTeleBusca[porte] || 25)}).`;
            } else {
                elInfoMetodo.innerHTML = `<strong>Entrega no Local Selecionada:</strong> O tutor levará e retirará o pet diretamente na loja física (Rua dos Bichinhos, 123) no dia e horário agendados (sem taxa de transporte).`;
            }
        }
    };

    [campoPorte, checkBanho, checkTosa, radioTeleBusca, radioLocal].forEach((el) => {
        if (el) el.addEventListener("change", atualizarEstimativa);
    });
    atualizarEstimativa();

    // Carrega agendamentos anteriores salvos no navegador
    renderizarAgendamentosSalvos(elTabelaAgendamentos);

    // Validação e processamento do envio do formulário
    form.addEventListener("submit", (evento) => {
        evento.preventDefault();

        const temBanho = checkBanho?.checked || false;
        const temTosa = checkTosa?.checked || false;

        if (!temBanho && !temTosa) {
            exibirAvisoTemporario("Selecione pelo menos um serviço (Banho e/ou Tosa) para concluir o agendamento.", "danger");
            checkBanho?.focus();
            return;
        }

        const servicosLista = [];
        if (temBanho) servicosLista.push("Banho");
        if (temTosa) servicosLista.push("Tosa");

        const sexoSelecionado = form.querySelector('input[name="sexo_cliente"]:checked')?.value || "Não informado";
        const metodoSelecionado = form.querySelector('input[name="metodo_agendamento"]:checked')?.value || "Entrega no Local";

        const registro = {
            cliente: document.getElementById("campo-nome-tutor").value.trim(),
            cpf: campoCpf.value.trim(),
            sexo: sexoSelecionado,
            telefone: campoTelefone.value.trim(),
            email: document.getElementById("campo-email").value.trim(),
            endereco: document.getElementById("campo-endereco").value.trim(),
            petNome: document.getElementById("campo-nome-pet").value.trim(),
            petRaca: document.getElementById("campo-raca").value.trim(),
            petIdade: document.getElementById("campo-idade").value,
            petPorte: campoPorte.options[campoPorte.selectedIndex]?.text || campoPorte.value,
            servicos: servicosLista.join(" + "),
            metodo: metodoSelecionado,
            data: campoData.value,
            horario: document.getElementById("campo-horario").value,
            valor: elValorEstimado ? elValorEstimado.textContent : "A confirmar"
        };

        // Salva no localStorage
        const lista = JSON.parse(localStorage.getItem("petamigo_agendamentos") || "[]");
        lista.unshift(registro);
        localStorage.setItem("petamigo_agendamentos", JSON.stringify(lista.slice(0, 10)));

        renderizarAgendamentosSalvos(elTabelaAgendamentos);

        if (elConfirmacao) {
            const dataBr = registro.data.split("-").reverse().join("/");
            elConfirmacao.classList.remove("d-none");
            elConfirmacao.innerHTML = `
                <h4 class="h5 text-success fw-bold mb-2">✅ Cadastro e Agendamento Confirmados!</h4>
                <p class="mb-1"><strong>Cliente:</strong> ${escaparHtml(registro.cliente)} (CPF: ${escaparHtml(registro.cpf)} | Sexo: ${escaparHtml(registro.sexo)})</p>
                <p class="mb-1"><strong>Endereço:</strong> ${escaparHtml(registro.endereco)}</p>
                <p class="mb-1"><strong>Pet:</strong> ${escaparHtml(registro.petNome)} • Raça: ${escaparHtml(registro.petRaca)} • Idade: ${escaparHtml(registro.petIdade)} ano(s)</p>
                <p class="mb-1"><strong>Serviço(s):</strong> ${escaparHtml(registro.servicos)} | <strong>Modalidade:</strong> ${escaparHtml(registro.metodo)}</p>
                <p class="mb-1"><strong>Data e Horário:</strong> ${dataBr} às ${escaparHtml(registro.horario)}</p>
                <p class="mb-0"><strong>Valor Total Estimado:</strong> <span class="fw-bold">${escaparHtml(registro.valor)}</span></p>
            `;
            elConfirmacao.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }

        exibirAvisoTemporario(`Agendamento de <strong>${escaparHtml(registro.petNome)}</strong> registrado para ${registro.data.split("-").reverse().join("/")} às ${escaparHtml(registro.horario)}!`, "success");
        anunciarParaLeitorTela(`Agendamento confirmado para ${registro.petNome}. Valor estimado: ${registro.valor}.`);
    });
}

function renderizarAgendamentosSalvos(tbody) {
    if (!tbody) return;
    const lista = JSON.parse(localStorage.getItem("petamigo_agendamentos") || "[]");
    if (lista.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" class="text-center text-muted">Nenhum agendamento registrado nesta sessão ainda.</td></tr>`;
        return;
    }

    tbody.innerHTML = lista.map((item) => {
        const dataBr = item.data ? item.data.split("-").reverse().join("/") : "-";
        return `
            <tr>
                <td>${escaparHtml(item.cliente)}</td>
                <td>${escaparHtml(item.petNome)} (${escaparHtml(item.petRaca)})</td>
                <td>${escaparHtml(item.servicos)}</td>
                <td>${escaparHtml(item.metodo)}</td>
                <td>${dataBr} às ${escaparHtml(item.horario)}</td>
                <td class="fw-bold">${escaparHtml(item.valor)}</td>
            </tr>
        `;
    }).join("");
}

/* ============================================================================
   6. FUNÇÕES UTILITÁRIAS
   ============================================================================ */
function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function escaparHtml(str) {
    return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}
