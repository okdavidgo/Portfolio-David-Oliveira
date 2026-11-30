/* ==========================================================================
   PORTFÓLIO DAVID CARDOSO - JAVASCRIPT PURO (SEM FRAMEWORKS)
   Funcionalidades:
   1. Alternância de tema Claro/Escuro com persistência em localStorage
   2. Menu responsivo (mobile) e destaque dinâmico da seção ativa
   3. Modal de ficha técnica dos projetos do portfólio
   4. Validação completa e simulação de envio do formulário de contato
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
    // Atualiza automaticamente o ano no rodapé
    const spanAno = document.getElementById("anoAtual");
    if (spanAno) {
        spanAno.textContent = new Date().getFullYear();
    }

    /* ---------------- 1. ALTERNÂNCIA DE TEMA CLARO / ESCURO ---------------- */
    const btnTema = document.getElementById("btnTema");
    const iconeTema = document.getElementById("iconeTema");
    const textoTema = document.getElementById("textoTema");

    function aplicarTema(tema) {
        const escuro = tema === "escuro";
        document.body.classList.toggle("tema-escuro", escuro);
        iconeTema.textContent = escuro ? "☀️" : "🌙";
        textoTema.textContent = escuro ? "Claro" : "Escuro";
        localStorage.setItem("temaPortfolioDavid", tema);
    }

    // Restaura a preferência salva anteriormente pelo usuário
    const temaSalvo = localStorage.getItem("temaPortfolioDavid");
    if (temaSalvo === "escuro") {
        aplicarTema("escuro");
    }

    btnTema.addEventListener("click", () => {
        const estaEscuro = document.body.classList.contains("tema-escuro");
        aplicarTema(estaEscuro ? "claro" : "escuro");
    });

    /* ---------------- 2. MENU RESPONSIVO E LINK ATIVO ---------------- */
    const btnMenuMobile = document.getElementById("btnMenuMobile");
    const menuPrincipal = document.getElementById("menuPrincipal");
    const linksMenu = document.querySelectorAll(".menu-link");
    const secoes = document.querySelectorAll("main section[id]");

    btnMenuMobile.addEventListener("click", () => {
        const aberto = menuPrincipal.classList.toggle("aberto");
        btnMenuMobile.setAttribute("aria-expanded", String(aberto));
    });

    // Fecha o menu móvel ao clicar em qualquer link
    linksMenu.forEach((link) => {
        link.addEventListener("click", () => {
            menuPrincipal.classList.remove("aberto");
            btnMenuMobile.setAttribute("aria-expanded", "false");
        });
    });

    // Destaca automaticamente o item do menu correspondente à seção visível na tela
    function atualizarMenuAtivo() {
        const posicaoScroll = window.scrollY + 120;
        secoes.forEach((secao) => {
            const topo = secao.offsetTop;
            const altura = secao.offsetHeight;
            const id = secao.getAttribute("id");

            if (posicaoScroll >= topo && posicaoScroll < topo + altura) {
                linksMenu.forEach((link) => {
                    link.classList.toggle("ativo", link.getAttribute("href") === `#${id}`);
                });
            }
        });
    }

    window.addEventListener("scroll", atualizarMenuAtivo);
    atualizarMenuAtivo();

    /* ---------------- 3. CONTROLE DO MODAL REUTILIZÁVEL ---------------- */
    const modalOverlay = document.getElementById("modalOverlay");
    const modalTitulo = document.getElementById("modalTitulo");
    const modalCorpo = document.getElementById("modalCorpo");
    const btnFecharModal = document.getElementById("btnFecharModal");
    const btnOkModal = document.getElementById("btnOkModal");

    function abrirModal(titulo, htmlConteudo) {
        modalTitulo.textContent = titulo;
        modalCorpo.innerHTML = htmlConteudo;
        modalOverlay.hidden = false;
        modalOverlay.setAttribute("aria-hidden", "false");
        btnOkModal.focus();
    }

    function fecharModal() {
        modalOverlay.hidden = true;
        modalOverlay.setAttribute("aria-hidden", "true");
    }

    btnFecharModal.addEventListener("click", fecharModal);
    btnOkModal.addEventListener("click", fecharModal);

    // Fecha o modal ao clicar fora da caixa ou pressionar ESC
    modalOverlay.addEventListener("click", (evento) => {
        if (evento.target === modalOverlay) {
            fecharModal();
        }
    });

    document.addEventListener("keydown", (evento) => {
        if (evento.key === "Escape" && !modalOverlay.hidden) {
            fecharModal();
        }
    });

    // Conteúdo técnico detalhado para os cartões de Portfólio
    const detalhesProjetos = {
        engenharia: {
            titulo: "Estimador de Materiais e Custo de Obra (DOC Engenharia)",
            conteudo: `
                <p><strong>Objetivo:</strong> Agilizar pré-orçamentos de reformas, coberturas e pequenas estruturas em visitas técnicas.</p>
                <p><strong>Tecnologias:</strong> HTML5 semântico, CSS3 responsivo e cálculos em tempo real via JavaScript puro.</p>
                <p><strong>Aplicação prática:</strong> Calcula área construída, estimativa de volume de concreto com margem de perda e custo global estimado.</p>
            `
        },
        comex: {
            titulo: "Simulador de Valor Aduaneiro (CIF) e Compliance",
            conteudo: `
                <p><strong>Objetivo:</strong> Apoiar análises preliminares de custo de importação e conferência documental antes do desembaraço.</p>
                <p><strong>Tecnologias:</strong> JavaScript puro para composição cambial (FOB + Frete + Seguro) e verificação interativa de documentos obrigatórios.</p>
                <p><strong>Diferencial:</strong> Reduz erros manuais na conferência de valores base para tributação aduaneira.</p>
            `
        },
        impressao3d: {
            titulo: "Prototipagem Funcional CAD & Impressão 3D",
            conteudo: `
                <p><strong>Escopo:</strong> Desenvolvimento completo de suporte articulado funcional em manufatura aditiva (Bambu Lab A1), desde a modelagem geométrica até a validação mecânica.</p>
                <p><strong>Resultado de ensaio:</strong> Protótipo submetido a teste estático de carga atingindo <strong>67,3 kg</strong> sem falha estrutural.</p>
                <p><strong>Conceitos aplicados:</strong> Orientação de camadas, distribuição de tensões, densidade de preenchimento e tolerâncias dimensionais.</p>
            `
        },
        portfolioWeb: {
            titulo: "Arquitetura deste Portfólio Web",
            conteudo: `
                <p><strong>Requisitos atendidos:</strong> Construído integralmente em HTML5, CSS3 e JavaScript puro, sem utilização de frameworks CSS ou JS.</p>
                <p><strong>Recursos implementados:</strong> Navegação fixa por âncoras, alternador de tema claro/escuro com <em>localStorage</em>, menu responsivo, subaplicações interativas e validação de formulário por expressão regular.</p>
            `
        }
    };

    document.querySelectorAll(".btn-detalhes").forEach((botao) => {
        botao.addEventListener("click", () => {
            const chave = botao.getAttribute("data-projeto");
            const info = detalhesProjetos[chave];
            if (info) {
                abrirModal(info.titulo, info.conteudo);
            }
        });
    });

    // Pré-preenche a mensagem quando o usuário clica em "Solicitar Info"
    document.querySelectorAll(".btn-contato-assunto").forEach((link) => {
        link.addEventListener("click", () => {
            const assunto = link.getAttribute("data-assunto");
            const campoMensagem = document.getElementById("mensagem");
            if (campoMensagem && assunto) {
                campoMensagem.value = `Olá David, gostaria de mais informações sobre: ${assunto}.`;
            }
        });
    });

    /* ---------------- 4. VALIDAÇÃO E SIMULAÇÃO DO FORMULÁRIO ---------------- */
    const formContato = document.getElementById("formContato");
    const campoNome = document.getElementById("nome");
    const campoEmail = document.getElementById("email");
    const campoMensagem = document.getElementById("mensagem");

    const erroNome = document.getElementById("erroNome");
    const erroEmail = document.getElementById("erroEmail");
    const erroMensagem = document.getElementById("erroMensagem");

    // Expressão regular para validação de formato padrão de e-mail (usuario@dominio.com)
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    function definirErro(campo, elementoErro, mensagem) {
        if (mensagem) {
            campo.classList.add("invalido");
            elementoErro.textContent = mensagem;
        } else {
            campo.classList.remove("invalido");
            elementoErro.textContent = "";
        }
    }

    // Limpa o erro visual enquanto o usuário corrige o campo
    [
        [campoNome, erroNome],
        [campoEmail, erroEmail],
        [campoMensagem, erroMensagem]
    ].forEach(([campo, erro]) => {
        campo.addEventListener("input", () => definirErro(campo, erro, ""));
    });

    formContato.addEventListener("submit", (evento) => {
        // Impede o recarregamento real da página para validação e simulação em JS
        evento.preventDefault();

        const nomeValor = campoNome.value.trim();
        const emailValor = campoEmail.value.trim();
        const mensagemValor = campoMensagem.value.trim();

        let formularioValido = true;

        if (nomeValor.length < 3) {
            definirErro(campoNome, erroNome, "Por favor, informe seu nome completo (mínimo 3 caracteres).");
            formularioValido = false;
        } else {
            definirErro(campoNome, erroNome, "");
        }

        if (!emailValor) {
            definirErro(campoEmail, erroEmail, "Por favor, informe seu endereço de e-mail.");
            formularioValido = false;
        } else if (!regexEmail.test(emailValor)) {
            definirErro(campoEmail, erroEmail, "Formato de e-mail inválido. Exemplo: usuario@dominio.com");
            formularioValido = false;
        } else {
            definirErro(campoEmail, erroEmail, "");
        }

        if (mensagemValor.length < 10) {
            definirErro(campoMensagem, erroMensagem, "Por favor, escreva uma mensagem com pelo menos 10 caracteres.");
            formularioValido = false;
        } else {
            definirErro(campoMensagem, erroMensagem, "");
        }

        // Se todos os campos estiverem válidos, limpa o formulário e confirma o envio
        if (formularioValido) {
            formContato.reset();
            abrirModal(
                "Mensagem enviada com sucesso!",
                `
                <p class="modal-sucesso">Seu contato foi registrado com sucesso.</p>
                <p>Obrigado, <strong>${nomeValor}</strong>. Em breve retornarei para o e-mail <strong>${emailValor}</strong>.</p>
                `
            );
        }
    });
});
