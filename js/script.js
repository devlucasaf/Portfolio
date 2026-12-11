// --- FUNÇÃO PRINCIPAL DO SELETOR DE IDIOMAS CUSTOMIZADO ---
function iniciarSeletorIdiomas() {
    const seletorIdioma = document.getElementById("idiomaSite");
    const seletorCustomizado = document.querySelector(".language-selector-custom");

    if (!seletorCustomizado) {
        return;
    }

    const idiomaAtual = seletorCustomizado.querySelector(".current-language");
    const bandeiraAtual = seletorCustomizado.querySelector(".current-language .flag-img");
    const textoAtual = seletorCustomizado.querySelector(".current-language .language-text");
    const opcoesIdioma = seletorCustomizado.querySelectorAll(".language-option");
    const menuSuspenso = seletorCustomizado.querySelector(".language-dropdown");

    // --- DADOS DE CADA IDIOMA DISPONÍVEL ---
    const dadosIdiomas = {
        "pt-br": {
            flag: "./assets/flags/br_flag.png",
            name: "Português",
            fullName: "Português (BR)",
            alt: "Bandeira do Brasil"
        },
        "en-us": {
            flag: "./assets/flags/us_flag.png",
            name: "English",
            fullName: "English (US)",
            alt: "Bandeira dos EUA"
        }
    };

    // --- ATUALIZA O IDIOMA ATUAL ---
    function atualizarExibicaoIdiomaAtual(valorSelecionado) {
        const dados = dadosIdiomas[valorSelecionado];

        if (!dados) {
            return;
        }

        bandeiraAtual.src = dados.flag;
        bandeiraAtual.alt = "";
        textoAtual.textContent = dados.name;

        opcoesIdioma.forEach(opcao => {
            const ativo = opcao.dataset.value === valorSelecionado;
            opcao.classList.toggle("active", ativo);
            opcao.setAttribute("aria-selected", String(ativo));
        });
    }

    // --- EXIBE O MENU SUSPENSO E GIRA A SETA PARA CIMA ---
    function abrirMenuSuspenso() {
        menuSuspenso.classList.add("open");
        seletorCustomizado.classList.add("open");
        idiomaAtual.setAttribute("aria-expanded", "true");
    }

    // --- OCULTA O MENU SUSPENSO E RETORNA A SETA À POSIÇÃO ORIGINAL ---
    function fecharMenuSuspenso() {
        menuSuspenso.classList.remove("open");
        seletorCustomizado.classList.remove("open");
        idiomaAtual.setAttribute("aria-expanded", "false");
    }

    // --- ALTERNA ENTRE ABRIR E FECHAR O MENU SUSPENSO ---
    function alternarMenuSuspenso() {
        if (menuSuspenso.classList.contains("open")) {
            fecharMenuSuspenso();
        } else {
            abrirMenuSuspenso();
        }
    }

    // --- FECHA O MENU QUANDO O CLIQUE OCORRE FORA DO SELETOR ---
    function fecharMenuAoClicarFora(evento) {
        if (!seletorCustomizado.contains(evento.target)) {
            fecharMenuSuspenso();
        }
    }

    // --- REGISTRA TODOS OS OUVINTES DE EVENTOS DO SELETOR DE IDIOMAS ---
    function configurarEventos() {
        idiomaAtual.addEventListener("click", function (e) {
            e.stopPropagation();
            alternarMenuSuspenso();
        });

        // --- ABRE OU FECHA O MENU PELO TECLADO ---
        idiomaAtual.addEventListener("keydown", function (e) {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                alternarMenuSuspenso();
            }
        });

        // --- APLICA O IDIOMA ESCOLHIDO AO CLICAR OU TECLAR NA OPÇÃO ---
        opcoesIdioma.forEach(opcao => {
            function selecionar(e) {
                e.stopPropagation();
                const valorSelecionado = opcao.dataset.value;

                if (seletorIdioma) {
                    seletorIdioma.value = valorSelecionado;

                    const eventoMudanca = new Event("change");
                    seletorIdioma.dispatchEvent(eventoMudanca);
                }

                atualizarExibicaoIdiomaAtual(valorSelecionado);

                fecharMenuSuspenso();
                idiomaAtual.focus();
            }

            opcao.addEventListener("click", selecionar);

            opcao.addEventListener("keydown", function (e) {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    selecionar(e);
                }
            });
        });

        // --- FECHA O MENU AO CLICAR FORA OU PRESSIONAR ESC ---
        document.addEventListener("click", fecharMenuAoClicarFora);

        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape") {
                fecharMenuSuspenso();
            }
        });
    }

    // --- INICIALIZA O SELETOR COM O IDIOMA SALVO E CONFIGURA OS EVENTOS ---
    function inicializar() {
        const idiomaSalvo = localStorage.getItem("preferredLanguage") || "pt-br";
        atualizarExibicaoIdiomaAtual(idiomaSalvo);

        configurarEventos();

        fecharMenuSuspenso();

        console.log("Seletor de idiomas customizado inicializado");
    }

    inicializar();
}

// --- FUNÇÃO RESPONSÁVEL POR INICIALIZAR TODA A PÁGINA ---
function inicializarPagina() {
    console.log("Inicializando página...");

    iniciarSeletorIdiomas();

    // --- CONFIGURA O EVENTO DE MUDANÇA DO SELECT DE IDIOMA ---
    const seletorIdioma = document.getElementById("idiomaSite");
    if (seletorIdioma) {
        seletorIdioma.addEventListener("change", function () {
            console.log("Idioma alterado para:", this.value);

            if (typeof applyTranslation === "function") {
                applyTranslation(this.value);
            } else {
                console.error("Função applyTranslation não encontrada");
            }
        });
    }

    // --- RECUPERA O IDIOMA SALVO E APLICA A TRADUÇÃO ---
    const idiomaSalvo = localStorage.getItem("preferredLanguage") || "pt-br";
    console.log("Idioma salvo:", idiomaSalvo);

    if (seletorIdioma) {
        seletorIdioma.value = idiomaSalvo;
    }

    if (typeof applyTranslation === "function") {
        applyTranslation(idiomaSalvo);
    }

    if (typeof translations !== "undefined") {
        console.log(`Traduções disponíveis: pt-br (${Object.keys(translations["pt-br"]).length} itens), en-us (${Object.keys(translations["en-us"]).length} itens)`);
    }

    configurarModal();
    configurarBotoesProjetos();

    console.log("Página inicializada com sucesso!");
}

// --- AGUARDA O CARREGAMENTO DO DOM PARA INICIALIZAR A PÁGINA ---
document.addEventListener("DOMContentLoaded", function () {
    console.log("DOM completamente carregado");

    setTimeout(() => {
        inicializarPagina();
    }, 100);
});

// --- VERIFICA VIA REQUISIÇÃO HEAD SE UM ARQUIVO EXISTE ---
function verificarArquivoExiste(url) {
    return fetch(url, { method: "HEAD" })
        .then(resposta => resposta.ok)
        .catch(() => false);
}

// --- CONFERE SE AS IMAGENS DAS BANDEIRAS ESTÃO DISPONÍVEIS ---
function verificarBandeiras() {
    const bandeiras = [
        "./assets/flags/br_flag.png",
        "./assets/flags/us_flag.png"
    ];

    bandeiras.forEach(bandeira => {
        verificarArquivoExiste(bandeira).then(existe => {
            if (!existe) {
                console.warn(`Bandeira não encontrada: ${bandeira}`);
            } else {
                console.log(`Bandeira encontrada: ${bandeira}`);
            }
        });
    });
}

// --- VERIFICA AS BANDEIRAS (APENAS ONDE HÁ SELETOR DE IDIOMAS) ---
window.addEventListener("load", function () {
    if (document.querySelector(".language-selector-custom")) {
        setTimeout(verificarBandeiras, 500);
    }
});

// --- DESTAQUE AUTOMÁTICO DO LINK DE NAVEGAÇÃO CONFORME A SEÇÃO VISÍVEL ---
document.addEventListener("DOMContentLoaded", () => {
    const linksNavegacao = document.querySelectorAll(".nav-link");
    const secoes = document.querySelectorAll("section[id]");

    function ativarLink(idSecao) {
        linksNavegacao.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${idSecao}`) {
                link.classList.add("active");
            }
        });
    }

    // --- OBSERVADOR QUE DETECTA QUAL SEÇÃO ESTÁ VISÍVEL NA TELA ---
    const observador = new IntersectionObserver(
        (entradas) => {
            entradas.forEach(entrada => {
                if (entrada.isIntersecting) {
                    ativarLink(entrada.target.id);
                }
            });
        },
        {
            root: null,
            threshold: 0.2,
            rootMargin: "-100px 0px 0px 0px"
        }
    );

    secoes.forEach(secao => observador.observe(secao));
});

// --- ENVIO DO FORMULÁRIO DE CONTATO VIA EMAILJS ---
document.addEventListener("DOMContentLoaded", () => {
    const formularioContato = document.getElementById("contact-form");

    if (formularioContato && typeof emailjs !== "undefined") {
        emailjs.init("Ky9cHPuZRfL3lS1jY");

        const areaStatus = document.getElementById("form-status");

        // --- FEEDBACK INLINE ---
        function mostrarStatus(mensagem, tipo) {
            if (!areaStatus) {
                return;
            }

            areaStatus.textContent = mensagem;
            areaStatus.classList.remove("is-success", "is-error");

            if (tipo) {
                areaStatus.classList.add(tipo);
            }
        }

        formularioContato.addEventListener("submit", async (e) => {
            e.preventDefault();

            const campoNome = document.getElementById("name");
            const campoEmail = document.getElementById("email");
            const campoMensagem = document.getElementById("message");
            const botaoEnviar = formularioContato.querySelector("button[type='submit']");

            if (!campoNome.value.trim() || !campoEmail.value.trim() || !campoMensagem.value.trim()) {
                mostrarStatus("Por favor, preencha todos os campos.", "is-error");
                campoNome.focus();
                return;
            }

            const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!regexEmail.test(campoEmail.value)) {
                mostrarStatus("Por favor, insira um e-mail válido.", "is-error");
                campoEmail.focus();
                return;
            }

            const textoOriginal = botaoEnviar.textContent;
            botaoEnviar.disabled = true;
            botaoEnviar.textContent = "Enviando...";
            mostrarStatus("Enviando mensagem...", null);

            try {
                const resposta = await emailjs.send("service_portifolio_lucas", "template_contact_form", {
                    from_name: campoNome.value,
                    from_email: campoEmail.value,
                    message: campoMensagem.value,
                    to_email: "freitas.lucasaf@gmail.com"
                });

                if (resposta.status === 200) {
                    mostrarStatus("Mensagem enviada com sucesso! Obrigado pelo contato.", "is-success");
                    formularioContato.reset();
                    botaoEnviar.textContent = "Mensagem enviada ✓";

                    setTimeout(() => {
                        botaoEnviar.textContent = textoOriginal;
                        botaoEnviar.disabled = false;
                    }, 3000);
                } else {
                    throw new Error("Erro ao enviar mensagem");
                }
            } catch (erro) {
                console.error("Erro:", erro);
                mostrarStatus("Não foi possível enviar a mensagem. Tente novamente.", "is-error");
                botaoEnviar.textContent = textoOriginal;
                botaoEnviar.disabled = false;
            }
        });
    }
});


// --- ANIMAÇÕES DE ENTRADA AO ROLAR A PÁGINA ---
document.addEventListener("DOMContentLoaded", () => {
    const observadorRevelar = new IntersectionObserver(
        (entradas, observador) => {
            entradas.forEach(entrada => {
                if (entrada.isIntersecting) {
                    entrada.target.classList.add("visible");
                    observador.unobserve(entrada.target);
                }
            });
        },
        {
            root: null,
            threshold: 0.15,
            rootMargin: "0px 0px -50px 0px"
        }
    );

    document.querySelectorAll(".reveal").forEach(el => observadorRevelar.observe(el));
});


// --- BOTÃO VOLTAR AO TOPO ---
document.addEventListener("DOMContentLoaded", () => {
    const botaoTopo = document.getElementById("back-to-top");

    if (!botaoTopo) {
        return;
    }

    // --- MOSTRA OU OCULTA O BOTÃO CONFORME O SCROLL ---
    function alternarVisibilidade() {
        if (window.scrollY > 400) {
            botaoTopo.classList.add("visible");
        } else {
            botaoTopo.classList.remove("visible");
        }
    }

    window.addEventListener("scroll", alternarVisibilidade, { passive: true });
    alternarVisibilidade();

    // --- ROLA SUAVEMENTE ATÉ O TOPO AO CLICAR ---
    botaoTopo.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
});

// --- FILTRO DE PROJETOS POR TECNOLOGIA ---
document.addEventListener("DOMContentLoaded", () => {
    const barraFiltro = document.getElementById("projects-filter");
    const cardsProjeto = document.querySelectorAll(".projects-grid .project-card");
    const mensagemVazio = document.getElementById("projects-empty");

    if (!barraFiltro || cardsProjeto.length === 0) {
        return;
    }

    const botoesFiltro = barraFiltro.querySelectorAll(".filter-btn");

    // --- APLICA O FILTRO E ANIMA OS CARDS ---
    function aplicarFiltro(tecnologia) {
        let visiveis = 0;

        cardsProjeto.forEach(card => {
            const tecnologias = (card.dataset.tech || "").split(" ");
            const combina = tecnologia === "all" || tecnologias.includes(tecnologia);

            card.classList.remove("filter-enter");
            card.style.animationDelay = "";

            if (!combina) {
                card.classList.add("hidden");
                return;
            }

            card.classList.remove("hidden");

            card.style.animationDelay = `${visiveis * 100}ms`;

            void card.offsetWidth;

            card.classList.add("filter-enter");

            card.addEventListener("animationend", () => {
                card.classList.remove("filter-enter");
                card.style.animationDelay = "";
            },
            { 
                once: true 
            });

            visiveis++;
        });

        if (mensagemVazio) {
            mensagemVazio.hidden = visiveis !== 0;
        }
    }

    // --- CONFIGURA OS BOTÕES DO FILTRO ---
    botoesFiltro.forEach(botao => {
        botao.addEventListener("click", () => {
            botoesFiltro.forEach(outroBotao => {
                outroBotao.classList.remove("active");
            });

            botao.classList.add("active");
            aplicarFiltro(botao.dataset.filter);
        });
    });
});

// --- DADOS DOS PROJETOS ---
const projetos = {
    "sgc": {
        titulo: "SGC – Sistema de Gestão Condominial",
        descricao: "Sistema completo para administração de condomínios, permitindo gerenciar moradores, unidades, solicitações de manutenção, reservas de áreas comuns e comunicação interna. O objetivo é facilitar a gestão e melhorar a experiência dos moradores.",
        status: "Concluído",
        tipo: "Projeto pessoal",
        funcionalidades: [
            "Cadastro e gerenciamento de moradores e unidades",
            "Abertura e acompanhamento de solicitações",
            "Reserva de áreas comuns",
            "Envio de comunicados internos",
            "Painel administrativo com relatórios"
        ],
        participacao: "Desenvolvimento full-stack do sistema, desde a modelagem do banco de dados (SQL Server) até a criação da API REST com Spring Boot e a interface com React. Fui responsável por toda a lógica de negócio, autenticação de usuários e geração de relatórios.",
        desafios: "O principal desafio foi gerenciar o relacionamento entre as entidades (moradores, unidades e solicitações) de forma eficiente, evitando problemas de integridade referencial. Utilizei JPA/Hibernate com Spring Data e fiz um planejamento cuidadoso das chaves estrangeiras para garantir a consistência dos dados.",
        tecnologias: ["React", "Spring Boot", "SQL Server"],
        imagem: "", 
        repositorio: "https://github.com/devlucasaf/SGC-Sistema-de-Gestao-De-Condominio",
        demonstracao: ""
    },
    "football-games-11": {
        titulo: "Football Games 11",
        descricao: "Plataforma interativa de minijogos de futebol para entretenimento rápido, desenvolvida totalmente no front-end com mecânicas simples e responsivas.",
        status: "Concluído",
        tipo: "Projeto pessoal",
        funcionalidades: [
            "Minijogos de futebol com interação via teclado/mouse",
            "Sistema de pontuação e recordes",
            "Interface amigável e responsiva"
        ],
        participacao: "Desenvolvimento completo do front-end, utilizando HTML, CSS e JavaScript puro. Criei toda a lógica dos minijogos, sistema de pontuação e a interface responsiva.",
        desafios: "Implementar a lógica de interação dos jogos no navegador sem bibliotecas, gerenciando colisões e estado com JS puro.",
        tecnologias: ["HTML", "CSS", "JavaScript"],
        imagem: "",
        repositorio: "https://github.com/devlucasaf/Football-Games-11",
        demonstracao: ""
    },
    "naka-tattoos": {
        titulo: "Naka Tattoos",
        descricao: "Site profissional para o tatuador Naka Tattoos, com portfólio, informações de contato, agendamento e apresentação dos trabalhos.",
        status: "Concluído",
        tipo: "Projeto profissional",
        funcionalidades: [
            "Galeria de trabalhos com filtros",
            "Página de contato e redes sociais",
            "Formulário para orçamento",
            "Design moderno e responsivo"
        ],
        participacao: "Desenvolvimento do site profissional, incluindo design, portfólio com filtros, formulário de contato e otimização mobile.",
        desafios: "Garantir carregamento rápido da galeria de imagens e navegação intuitiva, otimizando ativos e organizando o CSS.",
        tecnologias: ["HTML", "CSS", "JavaScript"],
        imagem: "",
        repositorio: "https://github.com/devlucasaf/naka-tattoos",
        demonstracao: ""
    },
    "money-tracker-control": {
        titulo: "Money Tracker Control",
        descricao: "Aplicação de finanças pessoais para registrar receitas e despesas, categorizar transações, visualizar saldo e gerar relatórios simples para controle orçamentário.",
        status: "Concluído",
        tipo: "Projeto pessoal",
        funcionalidades: [
            "Registro de receitas e despesas",
            "Categorização de transações",
            "Exibição de saldo atual e histórico",
            "Filtros por período e categoria"
        ],
        participacao: "Construção da API Back-End com Spring Boot, definição de rotas, regras de negócio e integração com o front-end JavaScript.",
        desafios: "Criar sistema de categorização e filtros dinâmicos com queries eficientes no SQL Server e tratamento de datas na API.",
        tecnologias: ["JavaScript", "Spring Boot", "SQL Server"],
        imagem: "",
        repositorio: "https://github.com/devlucasaf/money-tracker-control",
    },
    "uniaura": {
        titulo: "UniAura",
        descricao: "Sistema de gestão acadêmica para administrar alunos, professores, turmas, disciplinas e matrículas, com controle de notas e frequência, visando otimizar a rotina de instituições de ensino.",
        status: "Em desenvolvimento",
        tipo: "Projeto acadêmico",
        funcionalidades: [
            "Cadastro de alunos, professores e turmas",
            "Matrícula de alunos em disciplinas",
            "Lançamento de notas e frequência",
            "Geração de boletins e relatórios",
            "Painel administrativo completo"
        ],
        participacao: "Desenvolvimento do back-end com Spring Boot, criação das entidades, endpoints REST, modelagem relacional e lógica de matrícula.",
        desafios: "Implementar lógica de matrícula validando conflitos de horário e pré-requisitos, utilizando transações robustas no banco.",
        tecnologias: ["Spring Boot", "SQL Server", "JavaScript"],
        repositorio: "https://github.com/devlucasaf/UniAura",
    },
    "liveevents": {
        titulo: "LiveEvents",
        descricao: "Sistema de gerenciamento de eventos e venda de ingressos online, com funcionalidades para criação de eventos, controle de lotes, pagamentos e emissão de ingressos digitais.",
        status: "Concluído",
        tipo: "Projeto pessoal",
        funcionalidades: [
            "Criação e edição de eventos",
            "Configuração de lotes e preços",
            "Integração com gateway de pagamento (simulado)",
            "Emissão de ingressos com QR Code",
            "Painel do organizador e relatórios"
        ],
        participacao: "Desenvolvimento do back-end com .NET e integração com React, focando na lógica de eventos, lotes e reservas.",
        desafios: "Implementar controle de concorrência para evitar compra duplicada de ingressos, utilizando bloqueios otimistas no banco.",
        tecnologias: [".NET", "React", "SQL Server"],
        repositorio: "https://github.com/devlucasaf/LiveEvents",
    }
};

// --- MODAL REUTILIZÁVEL ---
let currentModalTrigger = null;

// --- ABRE O MODAL PREENCHIDO COM OS DADOS DO PROJETO ---
function abrirModalProjeto(projectId) {
    const projeto = projetos[projectId];
    if (!projeto) {
        console.warn(`Projeto com ID "${projectId}" não encontrado.`);
        return;
    }

    const modal = document.getElementById("project-modal");
    if (!modal) {
        return;
    }

    // --- REFERÊNCIAS DOS ELEMENTOS DO MODAL ---
    const titulo = document.getElementById("modal-title");
    const descricao = document.getElementById("modal-description");
    const status = document.getElementById("modal-status");
    const tipo = document.getElementById("modal-type");
    const features = document.getElementById("modal-features");
    const participation = document.getElementById("modal-participation");
    const challenges = document.getElementById("modal-challenges");
    const techContainer = document.getElementById("modal-tech");
    const repoLink = document.getElementById("modal-repo-link");
    const demoLink = document.getElementById("modal-demo-link");
    const imageWrapper = document.getElementById("modal-image-wrapper");
    const image = document.getElementById("modal-image");

    // --- TÍTULO, DESCRIÇÃO, STATUS E TIPO ---
    titulo.textContent = projeto.titulo;
    descricao.textContent = projeto.descricao;

    status.textContent = projeto.status;
    status.className = "modal-status";
    const statusClass = `status-${projeto.status.toLowerCase().replace(/ /g, "-")}`;
    status.classList.add(statusClass);

    tipo.textContent = projeto.tipo;
    tipo.className = "modal-type";

    // --- LISTA DE FUNCIONALIDADES ---
    features.innerHTML = "";
    if (projeto.funcionalidades && projeto.funcionalidades.length) {
        projeto.funcionalidades.forEach(f => {
            const li = document.createElement("li");
            li.textContent = f;
            features.appendChild(li);
        });
    } else {
        features.innerHTML = "<li data-key='no-features'>[PREENCHER FUNCIONALIDADES]</li>";
    }

    // --- PARTICIPAÇÃO E DESAFIOS TÉCNICOS ---
    participation.textContent = projeto.participacao || "[PREENCHER PARTICIPAÇÃO]";
    challenges.textContent = projeto.desafios || "[PREENCHER DESAFIOS]";

    // --- TAGS DE TECNOLOGIAS ---
    techContainer.innerHTML = "";
    if (projeto.tecnologias && projeto.tecnologias.length) {
        projeto.tecnologias.forEach(tech => {
            const span = document.createElement("span");
            span.className = "tech-tag";
            span.textContent = tech;
            techContainer.appendChild(span);
        });
    }

    // --- IMAGEM OPCIONAL DO PROJETO ---
    if (projeto.imagem && projeto.imagem.trim() !== "") {
        image.src = projeto.imagem;
        image.alt = `Imagem do projeto ${projeto.titulo}`;
        imageWrapper.hidden = false;
    } else {
        imageWrapper.hidden = true;
    }

    // --- LINKS DE REPOSITÓRIO E DEMONSTRAÇÃO ---
    repoLink.href = projeto.repositorio;
    if (projeto.demonstracao && projeto.demonstracao.trim() !== "") {
        demoLink.href = projeto.demonstracao;
        demoLink.hidden = false;
    } else {
        demoLink.hidden = true;
    }

    // --- GUARDA O GATILHO ANTES DE MOVER O FOCO PARA O MODAL ---
    currentModalTrigger = document.activeElement;

    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    const firstFocusable = modal.querySelector(".modal-close");
    if (firstFocusable) {
        setTimeout(() => firstFocusable.focus(), 100);
    }
}

// --- FECHA O MODAL E DEVOLVE O FOCO AO ELEMENTO DE ORIGEM ---
function fecharModalProjeto() {
    const modal = document.getElementById("project-modal");
    if (!modal) {
        return;
    }

    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";

    if (currentModalTrigger) {
        currentModalTrigger.focus();
        currentModalTrigger = null;
    }
}

// --- CONFIGURAR EVENTOS DO MODAL ---
function configurarModal() {
    const modal = document.getElementById("project-modal");
    if (!modal) {
        return;
    }

    const closeBtn = modal.querySelector(".modal-close");
    const backdrop = modal.querySelector(".modal-backdrop");

    if (closeBtn) {
        closeBtn.addEventListener("click", fecharModalProjeto);
    }

    if (backdrop) {
        backdrop.addEventListener("click", fecharModalProjeto);
    }

    // --- FECHAR COM ESCAPE ---
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal.getAttribute("aria-hidden") === "false") {
            e.preventDefault();
            fecharModalProjeto();
        }
    });

    const content = modal.querySelector(".modal-content");
    if (content) {
        content.addEventListener("click", (e) => {
            e.stopPropagation();
        });
    }
}

// --- INICIALIZAR EVENTOS DOS BOTÕES "SAIBA MAIS" ---
function configurarBotoesProjetos() {
    const botoes = document.querySelectorAll(".project-details-btn");
    botoes.forEach(btn => {
        btn.addEventListener("click", function(e) {
            e.stopPropagation();
            const projectId = this.dataset.project;
            if (projectId) {
                abrirModalProjeto(projectId);
            } else {
                console.warn("Botão 'Saiba mais' sem data-project");
            }
        });
    });
}

// --- ALTERNA ENTRE OS TEMAS CLARO E ESCURO ---
function toggleTheme() {
    const body = document.body;
    const isLight = body.classList.contains("light-theme");
    const newTheme = isLight ? "dark" : "light";
    
    body.classList.toggle("light-theme");
    
    const btn = document.getElementById("theme-toggle");
    if (btn) {
        const icon = btn.querySelector("i");
        if (newTheme === "light") {
            icon.className = "fas fa-sun";
        } else {
            icon.className = "fas fa-moon";
        }
    }
    
    localStorage.setItem("theme", newTheme);
}

// --- CARREGA O TEMA SALVO NO NAVEGADOR ---
function loadTheme() {
    const savedTheme = localStorage.getItem("theme");
    const body = document.body;
    const btn = document.getElementById("theme-toggle");
    
    if (savedTheme === "light") {
        body.classList.add("light-theme");
        if (btn) {
            const icon = btn.querySelector("i");
            icon.className = "fas fa-sun";
        }
    } else {
        body.classList.remove("light-theme");
        if (btn) {
            const icon = btn.querySelector("i");
            icon.className = "fas fa-moon";
        }
    }
}

// --- CONFIGURA O BOTÃO DE ALTERNAR TEMA ---
document.addEventListener("DOMContentLoaded", function() {
    const themeToggle = document.getElementById("theme-toggle");
    if (themeToggle) {
        themeToggle.addEventListener("click", toggleTheme);
    }
    
    loadTheme();
});

// --- MENU MOBILE ---
document.addEventListener("DOMContentLoaded", () => {
    const botaoMenu = document.getElementById("menu-toggle");
    const menu = document.getElementById("nav-menu");

    if (!botaoMenu || !menu) {
        return;
    }

    const icone = botaoMenu.querySelector("i");

    // --- APLICA O ESTADO AO MENU ---
    function definirEstadoMenu(aberto) {
        menu.classList.toggle("active", aberto);
        botaoMenu.setAttribute("aria-expanded", String(aberto));
        botaoMenu.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");

        if (icone) {
            if (aberto) {
                icone.className = "fas fa-xmark";
            } else {
                icone.className = "fas fa-bars";
            }
        }
    }

    // --- ALTERNA O MENU AO CLICAR NO BOTÃO ---
    botaoMenu.addEventListener("click", (e) => {
        e.stopPropagation();
        definirEstadoMenu(!menu.classList.contains("active"));
    });

    // --- FECHA O MENU AO NAVEGAR PARA UMA SEÇÃO ---
    menu.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", () => definirEstadoMenu(false));
    });

    // --- FECHA O MENU AO CLICAR FORA DELE ---
    document.addEventListener("click", (e) => {
        if (menu.classList.contains("active") && !menu.contains(e.target) && !botaoMenu.contains(e.target)) {
            definirEstadoMenu(false);
        }
    });

    // --- FECHA O MENU COM A TECLA ESC ---
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && menu.classList.contains("active")) {
            definirEstadoMenu(false);
            botaoMenu.focus();
        }
    });

    // --- FECHA O MENU AO VOLTAR PARA A LARGURA DE DESKTOP ---
    window.addEventListener("resize", () => {
        if (window.innerWidth > 992 && menu.classList.contains("active")) {
            definirEstadoMenu(false);
        }
    }, { passive: true });
});

// --- NAVBAR COMPACTA, PROFUNDÍMETRO E PARALLAX DAS CRIATURAS ---
document.addEventListener("DOMContentLoaded", () => {
    const navbar = document.querySelector(".navbar");
    const valorProfundidade = document.getElementById("profundimetro-valor");
    const zonaProfundidade = document.getElementById("profundimetro-zona");
    const indicadorProfundidade = document.getElementById("profundimetro-indicador");
    const zonas = Array.from(document.querySelectorAll("[data-profundidade]"));
    const criaturas = document.querySelectorAll(".criatura[data-parallax]");
    const reduzMovimento = window.matchMedia("(prefers-reduced-motion: reduce)");
    const profundidadeMaxima = zonas.reduce((maior, zona) => Math.max(maior, Number(zona.dataset.profundidade) || 0), 0);
    let agendado = false;

    const nomesZonas = {
        epipelagica: "Zona epipelágica",
        mesopelagica: "Zona mesopelágica",
        batipelagica: "Zona batipelágica",
        abissal: "Zona abissal",
        hadal: "Zona hadal",
        sonar: "Sinal de sonar"
    };

    // --- TRADUZ UMA CHAVE USANDO O DICIONÁRIO DO IDIOMA ATIVO ---
    function traduzir(chave, padrao) {
        const idioma = localStorage.getItem("preferredLanguage") || "pt-br";
        const dicionario = (window.translations && window.translations[idioma]) || {};
        return dicionario[chave] || padrao;
    }

    // --- FORMATA A PROFUNDIDADE (EX.: "−1.250 m" / "−1,250 m") ---
    function formatarProfundidade(metros) {
        const arredondado = Math.round(metros / 10) * 10;

        if (arredondado <= 0) {
            return "000 m";
        }

        const idioma = localStorage.getItem("preferredLanguage") === "en-us" ? "en-US" : "pt-BR";
        return `−${arredondado.toLocaleString(idioma)} m`;
    }

    // --- INTERPOLA A PROFUNDIDADE ENTRE AS SEÇÕES CONFORME A ROLAGEM ---
    function calcularProfundidade() {
        const referencia = window.scrollY + window.innerHeight * 0.35;
        const topos = zonas.map(zona => zona.getBoundingClientRect().top + window.scrollY);
        let indice = 0;

        topos.forEach((topo, i) => {
            if (referencia >= topo) {
                indice = i;
            }
        });

        const inicio = indice === 0 ? topos[0] + window.innerHeight * 0.35 : topos[indice];
        const temProxima = indice + 1 < zonas.length;
        const fim = temProxima ? topos[indice + 1] : document.documentElement.scrollHeight;
        const fracao = Math.min(Math.max((referencia - inicio) / Math.max(fim - inicio, 1), 0), 1);
        const p0 = Number(zonas[indice].dataset.profundidade) || 0;
        const p1 = temProxima ? Number(zonas[indice + 1].dataset.profundidade) || p0 : p0;

        return {
            metros: p0 + (p1 - p0) * fracao,
            zona: zonas[indice].dataset.zona
        };
    }

    // --- ATUALIZA O PROFUNDÍMETRO E A ZONA ATUAL (USADA PELA NEVE MARINHA) ---
    function atualizarProfundimetro() {
        if (zonas.length === 0) {
            return;
        }

        const { metros, zona } = calcularProfundidade();
        document.body.dataset.zona = zona || "";

        if (valorProfundidade) {
            valorProfundidade.textContent = formatarProfundidade(metros);
        }

        if (zonaProfundidade) {
            zonaProfundidade.textContent = traduzir(`gauge-zone-${zona}`, nomesZonas[zona] || "");
        }

        if (indicadorProfundidade && profundidadeMaxima > 0) {
            indicadorProfundidade.style.top = `${Math.min(metros / profundidadeMaxima, 1) * 100}%`;
        }
    }

    // --- PARALLAX LEVE (≤ 20px) NAS CRIATURAS ---
    function atualizarParallax() {
        if (reduzMovimento.matches) {
            return;
        }

        const alturaJanela = window.innerHeight;

        criaturas.forEach(criatura => {
            const area = criatura.parentElement.getBoundingClientRect();

            if (area.bottom < -200 || area.top > alturaJanela + 200) {
                return;
            }

            const distanciaCentro = area.top + area.height / 2 - alturaJanela / 2;
            const fator = Number(criatura.dataset.parallax) || 0.04;
            const deslocamento = Math.max(-20, Math.min(20, -distanciaCentro * fator));

            criatura.style.setProperty("--parallax", `${deslocamento.toFixed(1)}px`);
        });
    }

    function atualizar() {
        if (navbar) {
            navbar.classList.toggle("scrolled", window.scrollY > 24);
        }

        atualizarProfundimetro();
        atualizarParallax();

        agendado = false;
    }

    // --- LIMITA AS ATUALIZAÇÕES A UM QUADRO DE ANIMAÇÃO ---
    function agendar() {
        if (!agendado) {
            agendado = true;
            window.requestAnimationFrame(atualizar);
        }
    }

    window.addEventListener("scroll", agendar, { passive: true });
    window.addEventListener("resize", agendar, { passive: true });

    // --- REESCREVE O PROFUNDÍMETRO APÓS A TROCA DE IDIOMA ---
    const seletorIdioma = document.getElementById("idiomaSite");
    if (seletorIdioma) {
        seletorIdioma.addEventListener("change", () => setTimeout(atualizarProfundimetro, 0));
    }

    atualizar();
    setTimeout(atualizarProfundimetro, 250);
});

// --- APRISIONAMENTO DE FOCO NO MODAL ---
document.addEventListener("DOMContentLoaded", () => {
    const modal = document.getElementById("project-modal");

    if (!modal) {
        return;
    }

    const seletorFocavel = "a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex='-1'])";

    // --- MANTÉM A TECLA TAB CIRCULANDO DENTRO DO MODAL ---
    modal.addEventListener("keydown", (e) => {
        if (e.key !== "Tab" || modal.getAttribute("aria-hidden") !== "false") {
            return;
        }

        const focaveis = Array.from(modal.querySelectorAll(seletorFocavel))
            .filter(el => el.offsetParent !== null);

        if (focaveis.length === 0) {
            return;
        }

        const primeiro = focaveis[0];
        const ultimo = focaveis[focaveis.length - 1];

        if (e.shiftKey && document.activeElement === primeiro) {
            e.preventDefault();
            ultimo.focus();
        } else if (!e.shiftKey && document.activeElement === ultimo) {
            e.preventDefault();
            primeiro.focus();
        }
    });
});

// --- INICIALIZAÇÃO DA SEÇÃO MINHA TRAJETÓRIA ---
document.addEventListener("DOMContentLoaded", () => {
    const secaoTrajetoria = document.getElementById("trajectory-section");
    if (!secaoTrajetoria) {
        return;
    }

    const botoesFiltro = secaoTrajetoria.querySelectorAll(".timeline-filter-btn");
    const itensTimeline = secaoTrajetoria.querySelectorAll(".timeline-item");
    const itensScrubber = secaoTrajetoria.querySelectorAll(".scrubber-item");
    const botoesExpandir = secaoTrajetoria.querySelectorAll(".timeline-expand-btn");
    const preenchimentoEspinha = secaoTrajetoria.querySelector(".timeline-spine-fill");
    const espinha = secaoTrajetoria.querySelector(".timeline-spine");

    // 1. FILTRAGEM POR CATEGORIA
    botoesFiltro.forEach(btn => {
        btn.addEventListener("click", () => {
            const filtro = btn.dataset.filter;

            botoesFiltro.forEach(b => {
                b.classList.remove("active");
                b.setAttribute("aria-selected", "false");
            });
            btn.classList.add("active");
            btn.setAttribute("aria-selected", "true");

            itensTimeline.forEach(item => {
                const categoria = item.dataset.category;
                const deveExibir = filtro === "all" || categoria === filtro;

                if (deveExibir) {
                    item.classList.remove("is-filtered-out");
                } else {
                    item.classList.add("is-filtered-out");
                }
            });

            atualizarPreenchimentoEspinha();
        });
    });

    // 2. NAVEGAÇÃO RÁPIDA PELOS MARCOS (SCRUBBER BAR)
    itensScrubber.forEach(scrubber => {
        scrubber.addEventListener("click", () => {
            const targetId = scrubber.dataset.target;
            const targetEl = document.getElementById(targetId);

            if (!targetEl) {
                return;
            }

            if (targetEl.classList.contains("is-filtered-out")) {
                const btnTodos = secaoTrajetoria.querySelector('.timeline-filter-btn[data-filter="all"]');
                if (btnTodos) {
                    btnTodos.click();
                }
            }

            itensScrubber.forEach(s => s.classList.remove("active"));
            scrubber.classList.add("active");

            targetEl.scrollIntoView({ behavior: "smooth", block: "center" });

            const card = targetEl.querySelector(".timeline-card");
            if (card) {
                card.classList.remove("highlight-pulse");
                void card.offsetWidth; 
                card.classList.add("highlight-pulse");
            }
        });
    });

    // 3. EXPANSÃO DE DETALHES DE CADA MARCO
    botoesExpandir.forEach(btn => {
        btn.addEventListener("click", () => {
            const card = btn.closest(".timeline-card");
            if (!card) {
                return;
            }

            const detalhes = card.querySelector(".timeline-details");
            const btnText = btn.querySelector(".btn-text");
            if (!detalhes || !btnText) {
                return;
            }

            const estaExpandido = btn.getAttribute("aria-expanded") === "true";
            const novoEstado = !estaExpandido;

            btn.setAttribute("aria-expanded", String(novoEstado));

            const idioma = localStorage.getItem("preferredLanguage") || "pt-br";
            const dict = (window.translations && window.translations[idioma]) || {};

            if (novoEstado) {
                detalhes.hidden = false;
                btnText.setAttribute("data-key", "btn-hide-details");
                btnText.textContent = dict["btn-hide-details"] || (idioma === "en-us" ? "Hide details" : "Ocultar detalhes");
            } else {
                detalhes.hidden = true;
                btnText.setAttribute("data-key", "btn-view-details");
                btnText.textContent = dict["btn-view-details"] || (idioma === "en-us" ? "View details" : "Ver detalhes");
            }

            atualizarPreenchimentoEspinha();
        });
    });

    // 4. ATUALIZAÇÃO DO PREENCHIMENTO DA ESPINHA DURANTE O SCROLL
    function atualizarPreenchimentoEspinha() {
        if (!espinha || !preenchimentoEspinha) {
            return;
        }

        const retanguloSecao = secaoTrajetoria.getBoundingClientRect();
        const alturaJanela = window.innerHeight;

        const topo = retanguloSecao.top;
        const altura = retanguloSecao.height;

        if (topo > alturaJanela) {
            preenchimentoEspinha.style.height = "0%";
            return;
        }

        const progresso = Math.min(Math.max((alturaJanela * 0.6 - topo) / (altura * 0.8), 0), 1);
        preenchimentoEspinha.style.height = `${progresso * 100}%`;
    }

    // 5. OBSERVADOR PARA DESTACAR O MARCO NO SCRUBBER CONFORME A ROLAGEM
    const observadorMarcos = new IntersectionObserver(
        (entradas) => {
            entradas.forEach(entrada => {
                if (entrada.isIntersecting) {
                    const idMarco = entrada.target.id;
                    const scrubberCorrespondente = secaoTrajetoria.querySelector(`.scrubber-item[data-target="${idMarco}"]`);
                    if (scrubberCorrespondente) {
                        itensScrubber.forEach(s => s.classList.remove("active"));
                        scrubberCorrespondente.classList.add("active");
                    }
                }
            });
        },
        {
            root: null,
            threshold: 0.35,
            rootMargin: "-80px 0px -80px 0px"
        }
    );

    itensTimeline.forEach(item => observadorMarcos.observe(item));

    window.addEventListener("scroll", atualizarPreenchimentoEspinha, { passive: true });
    window.addEventListener("resize", atualizarPreenchimentoEspinha, { passive: true });
    setTimeout(atualizarPreenchimentoEspinha, 400);
});
