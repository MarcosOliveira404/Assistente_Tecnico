
/* ======================================================
   TECHASSIST
   SCRIPT.JS — SISTEMA PRINCIPAL
   ====================================================== */


/* ======================================================
   01 — ELEMENTOS HTML
   ====================================================== */

const input = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const suggestions = document.getElementById("suggestions");
const problemList = document.getElementById("problemList");
const resultCard = document.getElementById("resultCard");
const darkModeButton = document.getElementById("darkMode");


/* ======================================================
   02 — BANCO DE DADOS
   ====================================================== */

let banco = [
    ...(typeof hardware !== "undefined" ? hardware : []),
    ...(typeof windows !== "undefined" ? windows : []),
    ...(typeof internet !== "undefined" ? internet : []),
    ...(typeof drivers !== "undefined" ? drivers : []),
    ...(typeof bios !== "undefined" ? bios : []),
    ...(typeof software !== "undefined" ? software : []),
    ...(typeof seguranca !== "undefined" ? seguranca : []),
    ...(typeof impressoras !== "undefined" ? impressoras : [])
];


/* ======================================================
   03 — PREPARAR CATEGORIAS
   ====================================================== */

function prepararCategorias() {

    banco.forEach(problema => {

        if (!problema.categoria) {

            const titulo = (
                problema.titulo || ""
            ).toLowerCase();

            if (hardware?.some?.(item => item === problema)) {
                problema.categoria = "hardware";
            }

            else if (windows?.some?.(item => item === problema)) {
                problema.categoria = "windows";
            }

            else if (internet?.some?.(item => item === problema)) {
                problema.categoria = "internet";
            }

            else if (drivers?.some?.(item => item === problema)) {
                problema.categoria = "drivers";
            }

            else if (bios?.some?.(item => item === problema)) {
                problema.categoria = "bios";
            }

            else if (software?.some?.(item => item === problema)) {
                problema.categoria = "software";
            }

            else if (seguranca?.some?.(item => item === problema)) {
                problema.categoria = "seguranca";
            }

            else if (impressoras?.some?.(item => item === problema)) {
                problema.categoria = "impressoras";
            }

        }

    });

}


/* ======================================================
   04 — BUSCAR POR CATEGORIA
   ====================================================== */

function buscarPorCategoria(categoria) {

    return banco.filter(problema =>
        problema.categoria?.toLowerCase() ===
        categoria.toLowerCase()
    );

}


/* ======================================================
   05 — EVENTOS DAS CATEGORIAS
   ====================================================== */

document.querySelectorAll(".category").forEach(elemento => {

    elemento.addEventListener("click", () => {

        const categoria =
            elemento.dataset.category ||
            elemento.textContent.trim().toLowerCase();

        const problemas = buscarPorCategoria(categoria);

        listarCategoria(categoria, problemas);

    });

});




/* ======================================================
   06 — PESQUISA
   ====================================================== */

function normalizarTexto(texto) {
    return (texto || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
}


function pesquisar() {

    if (!input || !resultCard) return;

    const termo = normalizarTexto(input.value.trim());

    if (!termo) {

        mostrarErro("Digite um problema para pesquisar.");

        return;

    }

    const problema = banco.find(item => {

        const titulo = normalizarTexto(item.titulo);

        const palavras = Array.isArray(item.palavras)
            ? normalizarTexto(item.palavras.join(" "))
            : normalizarTexto(item.palavras);

        return (
            titulo.includes(termo) ||
            palavras.includes(termo)
        );

    });

    if (problema) {

        mostrarResultado(problema);

    } else {

        mostrarErro(
            "Nenhum diagnóstico encontrado. Tente utilizar outros termos."
        );

    }

}




/* ======================================================
   07 — LIMPAR RESULTADO
   ====================================================== */

function limparResultado() {

    if (!resultCard) return;

    resultCard.innerHTML = "";

}


/* ======================================================
   08 — MOSTRAR ERRO
   ====================================================== */

function mostrarErro(mensagem) {

    if (!resultCard) return;

    resultCard.innerHTML = `
        <div class="error-message">
            <i class="fa-solid fa-circle-exclamation"></i>
            <h3>Não encontramos esse problema</h3>
            <p>${mensagem}</p>
        </div>
    `;

}




/* ======================================================
   09 — SUGESTÕES DE PESQUISA
   ====================================================== */

function atualizarSugestoes() {

    if (!input || !suggestions) return;

    const termo = normalizarTexto(input.value.trim());

    suggestions.innerHTML = "";

    if (termo.length < 2) return;

    const resultados = banco.filter(problema => {

        const titulo = normalizarTexto(problema.titulo);

        const palavras = Array.isArray(problema.palavras)
            ? normalizarTexto(problema.palavras.join(" "))
            : normalizarTexto(problema.palavras);

        return (
            titulo.includes(termo) ||
            palavras.includes(termo)
        );

    }).slice(0, 6);

    resultados.forEach(problema => {

        const item = document.createElement("div");

        item.className = "suggestion";

        item.textContent = problema.titulo;

        item.addEventListener("click", () => {

            input.value = problema.titulo;

            suggestions.innerHTML = "";

            pesquisar();

        });

        suggestions.appendChild(item);

    });

}






/* ======================================================
   10 — EVENTOS DA PESQUISA
   ====================================================== */

if (searchButton && input) {

    searchButton.addEventListener("click", pesquisar);

}

if (input && suggestions) {

    input.addEventListener("input", atualizarSugestoes);

    input.addEventListener("keydown", evento => {

        if (evento.key === "Enter") {

            pesquisar();

        }

    });

}


/* ======================================================
   11 — LISTAR CATEGORIA
   ====================================================== */

function listarCategoria(categoria, problemas) {

    if (!problemList) return;

    problemList.innerHTML = "";

    if (!problemas.length) {

        problemList.innerHTML = `
            <p>Nenhum problema encontrado nesta categoria.</p>
        `;

        return;

    }

    problemas.forEach(problema => {

        const item = document.createElement("div");

        item.className = "problem-item";

        item.textContent = problema.titulo;

        item.addEventListener("click", () => {

            mostrarResultado(problema);

        });

        problemList.appendChild(item);

    });

}










/* ======================================================
   12 — MOSTRAR RESULTADO DO DIAGNÓSTICO
   ====================================================== */

function formatarEquipamento(equipamento) {
    const mapa = {
        desktop: "Desktop",
        notebook: "Notebook",
        ambos: "Desktop e Notebook"
    };

    return mapa[equipamento] || equipamento;
}

function mostrarResultado(problema) {

    if (!resultCard) return;

    const equipamentoHtml = problema.equipamento
        ? `<span class="diagnostic-badge">${formatarEquipamento(problema.equipamento)}</span>`
        : "";

    const categoriaHtml = problema.categoria
        ? `<span class="diagnostic-badge">${problema.categoria}</span>`
        : "";

    const alertaHtml = problema.alertaSeguranca
        ? `
            <div class="diagnostic-alert" role="alert">
                <i class="fa-solid fa-shield-halved"></i>
                <div>
                    <strong>Alerta de segurança:</strong>
                    <span>${problema.alertaSeguranca}</span>
                </div>
            </div>
        `
        : "";

    resultCard.innerHTML = `
        <div class="diagnostic-result">

            <div class="diagnostic-meta">
                ${categoriaHtml}
                ${equipamentoHtml}
            </div>

            <h2>${problema.titulo || "Diagnóstico"}</h2>

            <h3>
                <i class="fa-solid fa-triangle-exclamation"></i>
                Possíveis causas
            </h3>

            <ul>
                ${(problema.causas || []).map(causa => `
                    <li>${causa}</li>
                `).join("")}
            </ul>

            <h3>
                <i class="fa-solid fa-screwdriver-wrench"></i>
                Soluções recomendadas
            </h3>

            <ol>
                ${(problema.solucoes || []).map(solucao => `
                    <li>${solucao}</li>
                `).join("")}
            </ol>

            ${alertaHtml}

            <div class="difficulty">
                <strong>Nível de dificuldade:</strong>
                <span>${problema.dificuldade || "Não informado"}</span>
            </div>

        </div>
    `;

    resultCard.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}






/* ======================================================
   13 — MODO ESCURO
   ====================================================== */

function atualizarIconeTema() {
    if (!darkModeButton) return;

    const icone = darkModeButton.querySelector("i");
    if (!icone) return;

    const ativo = document.body.classList.contains("dark");
    icone.classList.toggle("fa-moon", !ativo);
    icone.classList.toggle("fa-sun", ativo);
}

function alternarTema() {
    document.body.classList.toggle("dark");

    const ativo = document.body.classList.contains("dark");
    localStorage.setItem("tema", ativo ? "dark" : "light");

    atualizarIconeTema();
}

function carregarTema() {
    const tema = localStorage.getItem("tema");

    if (tema === "dark") {
        document.body.classList.add("dark");
    } else {
        document.body.classList.remove("dark");
    }

    atualizarIconeTema();
}

carregarTema();

if (darkModeButton) {
    darkModeButton.addEventListener("click", alternarTema);
}






/* ======================================================
   14 — FECHAR SUGESTÕES E DROPDOWN
   ====================================================== */

document.addEventListener("click", evento => {

    if (
        suggestions &&
        !evento.target.closest(".search-box")
    ) {

        suggestions.innerHTML = "";

    }

    if (!evento.target.closest(".nav-dropdown")) {

        document.querySelectorAll(".nav-dropdown.open").forEach(dropdown => {

            dropdown.classList.remove("open");

            const toggle = dropdown.querySelector(".dropdown-toggle");

            if (toggle) {

                toggle.setAttribute("aria-expanded", "false");

            }

        });

    }

});


/* ======================================================
   14.1 — MENU DROPDOWN (SITES)
   ====================================================== */

document.querySelectorAll(".nav-dropdown").forEach(dropdown => {

    const toggle = dropdown.querySelector(".dropdown-toggle");

    if (!toggle) return;

    toggle.setAttribute("aria-expanded", "false");

    toggle.addEventListener("click", evento => {

        evento.stopPropagation();

        const aberto = dropdown.classList.toggle("open");

        toggle.setAttribute("aria-expanded", String(aberto));

    });

});





















/* ======================================================
   15 — BANCO DE NOTÍCIAS
   ====================================================== */

const newsData = [

    {
        category: "HARDWARE",

        title: "O futuro do hardware e dos computadores",

        image: "https://images.unsplash.com/photo-1518770660439-4636190af475",

        paragraphs: [
            "O hardware é uma das principais bases da evolução tecnológica. Novos componentes permitem computadores mais rápidos, eficientes e capazes de executar tarefas cada vez mais complexas.",

            "Processadores, placas de vídeo, memórias e unidades de armazenamento continuam evoluindo. Conhecer essas tecnologias ajuda a escolher equipamentos adequados para cada necessidade.",

            "Para profissionais de manutenção, acompanhar essas mudanças é fundamental para realizar diagnósticos e atualizações com maior precisão."
        ]
    },

    {
        category: "SISTEMAS",

        title: "Windows: novidades e atualizações",

        image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45",

        paragraphs: [
            "Os sistemas operacionais recebem atualizações para melhorar a estabilidade, corrigir falhas e aprimorar a segurança.",

            "Manter o sistema atualizado é importante, mas também é necessário verificar compatibilidade de drivers, programas e componentes antes de grandes atualizações.",

            "Antes de qualquer procedimento, recomenda-se realizar backup dos arquivos importantes."
        ]
    },

    {
        category: "SEGURANÇA",

        title: "Como proteger seus equipamentos",

        image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b",

        paragraphs: [
            "A segurança digital é essencial para proteger arquivos, informações pessoais e equipamentos contra ameaças.",

            "Utilizar senhas fortes, manter programas atualizados e evitar arquivos de origem desconhecida são medidas importantes.",

            "Também é recomendado manter backups periódicos e utilizar ferramentas de proteção confiáveis."
        ]
    },

    {
        category: "INOVAÇÃO",

        title: "Inteligência artificial e tecnologia",

        image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c",

        paragraphs: [
            "A inteligência artificial está transformando diferentes áreas da tecnologia, desde o desenvolvimento de software até a manutenção de equipamentos.",

            "Ferramentas inteligentes podem auxiliar na análise de informações, automação de tarefas e identificação de padrões.",

            "O conhecimento técnico continua sendo essencial para interpretar resultados e utilizar essas ferramentas corretamente."
        ]
    },

    {
        category: "MANUTENÇÃO",

        title: "Cuidados essenciais com seu computador",

        image: "https://images.unsplash.com/photo-1531297484001-80022131f5a1",

        paragraphs: [
            "A manutenção preventiva ajuda a prolongar a vida útil dos computadores e reduzir problemas inesperados.",

            "Limpeza adequada, controle de temperatura, organização dos arquivos e verificação da saúde do armazenamento são cuidados importantes.",

            "A frequência da manutenção depende do ambiente, da utilização e das condições do equipamento."
        ]
    }

];


/* ======================================================
   16 — ELEMENTOS DO MODAL DE NOTÍCIAS
   ====================================================== */

const newsModal = document.getElementById("newsModal");

const modalNewsImage = document.getElementById("modalNewsImage");

const modalNewsCategory = document.getElementById("modalNewsCategory");

const modalNewsTitle = document.getElementById("modalNewsTitle");

const modalNewsText = document.getElementById("modalNewsText");


/* ======================================================
   17 — ABRIR NOTÍCIA
   ====================================================== */

function openNews(index) {

    if (
        !newsModal ||
        !modalNewsImage ||
        !modalNewsCategory ||
        !modalNewsTitle ||
        !modalNewsText
    ) return;

    const noticia = newsData[index];

    if (!noticia) return;

    modalNewsImage.src = noticia.image;

    modalNewsImage.alt = noticia.title;

    modalNewsCategory.textContent = noticia.category;

    modalNewsTitle.textContent = noticia.title;

    modalNewsText.replaceChildren();

    noticia.paragraphs.forEach(texto => {

        const paragrafo = document.createElement("p");

        paragrafo.textContent = texto;

        modalNewsText.appendChild(paragrafo);

    });

    newsModal.classList.add("active");

    newsModal.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

}


/* ======================================================
   18 — FECHAR NOTÍCIA
   ====================================================== */

function closeNews() {

    if (!newsModal) return;

    newsModal.classList.remove("active");

    newsModal.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

}


/* ======================================================
   19 — EVENTOS DOS CARDS DE NOTÍCIAS
   ====================================================== */

document.querySelectorAll(".news-card[data-news]").forEach(card => {

    card.addEventListener("click", evento => {

        if (evento.target.closest("a")) return;

        const index = Number(card.dataset.news);

        openNews(index);

    });

});


/* ======================================================
   20 — BOTÕES DE FECHAMENTO
   ====================================================== */

document.querySelectorAll("[data-close-news]").forEach(botao => {

    botao.addEventListener("click", closeNews);

});


/* ======================================================
   21 — TECLA ESC PARA FECHAR MODAL
   ====================================================== */

document.addEventListener("keydown", evento => {

    if (
        evento.key === "Escape" &&
        newsModal?.classList.contains("active")
    ) {

        closeNews();

    }

});


/* ======================================================
   22 — INICIALIZAÇÃO
   ====================================================== */



window.addEventListener("load", () => {
    prepararCategorias();

    console.log("TechAssist iniciado.");
    console.log(`Diagnósticos carregados: ${banco.length}`);
});















/* ======================================================
   23. MENU HAMBÚRGUER LATERAL
   ====================================================== */
(() => {
    const menuToggle = document.getElementById("menuToggle");
    const mainNav = document.getElementById("mainNav") || document.querySelector(".main-nav");
    const backdrop = document.getElementById("navBackdrop");

    if (!menuToggle || !mainNav) return;

    const icon = menuToggle.querySelector("i");
    let hideTimeout = null;

    function setMenuState(open) {
        clearTimeout(hideTimeout);

        mainNav.classList.toggle("open", open);
        document.body.classList.toggle("menu-open", open);
        menuToggle.setAttribute("aria-expanded", String(open));

        if (backdrop) {
            if (open) {
                backdrop.hidden = false;
                requestAnimationFrame(() => backdrop.classList.add("active"));
            } else {
                backdrop.classList.remove("active");
                hideTimeout = setTimeout(() => {
                    if (!mainNav.classList.contains("open")) {
                        backdrop.hidden = true;
                    }
                }, 260);
            }
        }

        if (icon) {
            icon.classList.toggle("fa-bars", !open);
            icon.classList.toggle("fa-xmark", open);
        }
    }

    menuToggle.addEventListener("click", () => {
        const isOpen = mainNav.classList.contains("open");
        setMenuState(!isOpen);
    });

    backdrop?.addEventListener("click", () => setMenuState(false));

    mainNav.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => setMenuState(false));
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && mainNav.classList.contains("open")) {
            setMenuState(false);
        }
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 768 && mainNav.classList.contains("open")) {
            setMenuState(false);
        }
    });
})();
















/* ======================================================
   POPUP — SOBRE NÓS
   ====================================================== */
(() => {
    const openBtn = document.getElementById("openAboutModal");
    const modal = document.getElementById("aboutModal");

    if (!openBtn || !modal) return;

    const closeTargets = modal.querySelectorAll("[data-close-about]");

    function setAboutModal(open) {
        modal.classList.toggle("open", open);
        modal.setAttribute("aria-hidden", String(!open));
        document.body.classList.toggle("modal-open", open);
    }

    openBtn.addEventListener("click", () => setAboutModal(true));

    closeTargets.forEach(el => {
        el.addEventListener("click", () => setAboutModal(false));
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && modal.classList.contains("open")) {
            setAboutModal(false);
        }
    });
})();







