document.addEventListener("DOMContentLoaded", function() {
    const btnAbrir = document.getElementById("abrir-menu");
    const btnFechar = document.getElementById("fechar-menu");
    const menuOverlay = document.getElementById("menu-overlay");

    // Abrir o menu
    btnAbrir.addEventListener("click", function() {
        menuOverlay.classList.add("ativo");
        // Impede o scroll do site enquanto o menu está aberto
        document.body.style.overflow = "hidden"; 
    });

    // Fechar o menu no botão X
    btnFechar.addEventListener("click", function() {
        menuOverlay.classList.remove("ativo");
        // Devolve o scroll ao site
        document.body.style.overflow = "auto"; 
    });
});

// ==========================================
// LÓGICA DA SECÇÃO DE BILHETES (MWC27)
// ==========================================

document.addEventListener("DOMContentLoaded", function() {
    
    // Verifica se estamos na página que tem o formulário (para evitar erros)
    const formBilhetes = document.getElementById("form-bilhetes");
    if (!formBilhetes) return;

    // 1. Array com 8 Sessões Fictícias (O JS vai sortear 4)
    const todasSessoes = [
        { titulo: "O Futuro da Inteligência Artificial", orador: "Amy Webb", data: "2027-03-15", hora: "10:00" },
        { titulo: "Redes 6G e Conectividade", orador: "Dr. Yoon Park", data: "2027-03-16", hora: "14:00" },
        { titulo: "Cibersegurança na Era Digital", orador: "Dr Hany Farid", data: "2027-03-17", hora: "11:30" },
        { titulo: "Tecnologia e Saúde", orador: "Anima Anandkumar", data: "2027-03-18", hora: "15:00" },
        { titulo: "Startups Disruptivas", orador: "Tarek Mansour", data: "2027-03-19", hora: "09:00" },
        { titulo: "Cloud Computing e Empresas", orador: "Ana Silva", data: "2027-03-20", hora: "13:00" },
        { titulo: "O Futuro do Trabalho Híbrido", orador: "John Doe", data: "2027-03-21", hora: "16:00" },
        { titulo: "Blockchain e Web3", orador: "Maria Santos", data: "2027-03-15", hora: "17:00" }
    ];

    let precoTotalCalculado = 0; // Variável global para guardar o valor final

    // Elementos do DOM
    const btnCalcular = document.getElementById("btn-calcular");
    const btnDetalhes = document.getElementById("btn-detalhes");
    const btnConfirmar = document.getElementById("btn-confirmar");
    const btnCancelar = document.getElementById("btn-cancelar");
    const btnFinalizar = document.getElementById("btn-finalizar");

    // ==========================================
    // 1. EVENTO: CALCULAR PREÇO
    // ==========================================
    btnCalcular.addEventListener("click", function() {
        // Esconder erros anteriores
        const erroForm = document.getElementById("erro-form");
        erroForm.style.display = "none";

        // Recolher dados do formulário
        const tipo = document.getElementById("tipo-bilhete").value;
        const numBilhetes = parseInt(document.getElementById("num-bilhetes").value);
        const dataInicioStr = document.getElementById("data-inicio").value;
        const dataFimStr = document.getElementById("data-fim").value;
        const incluirWorkshop = document.getElementById("incluir-workshop").checked;

        // --- Validações ---
        if (!dataInicioStr || !dataFimStr) {
            erroForm.textContent = "Por favor, preencha as datas de início e fim.";
            erroForm.style.display = "block";
            return;
        }

        if (numBilhetes < 1 || numBilhetes > 6 || isNaN(numBilhetes)) {
            erroForm.textContent = "O número de bilhetes tem de ser entre 1 e 6.";
            erroForm.style.display = "block";
            return;
        }

        const dataInicio = new Date(dataInicioStr);
        const dataFim = new Date(dataFimStr);
        
        // Validação do período do evento (15 a 21 de Março de 2027)
        const minDate = new Date("2027-03-15");
        const maxDate = new Date("2027-03-21");

        if (dataInicio < minDate || dataFim > maxDate) {
            erroForm.textContent = "As datas devem estar entre 15 e 21 de março de 2027.";
            erroForm.style.display = "block";
            return;
        }

        if (dataInicio > dataFim) {
            erroForm.textContent = "A data de fim não pode ser anterior à data de início.";
            erroForm.style.display = "block";
            return;
        }

        // --- Cálculo dos Dias ---
        // O Math.ceil arredonda para cima. O +1 serve para incluir o dia de início.
        const diffTime = Math.abs(dataFim - dataInicio);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1; 

        let diasUteis = 0;
        let diasFimSemana = 0;

        // Loop para contar os dias úteis e de fim de semana
        let currentDate = new Date(dataInicio);
        for (let i = 0; i < diffDays; i++) {
            const diaSemana = currentDate.getDay(); // 0 = Domingo, 6 = Sábado
            if (diaSemana === 0 || diaSemana === 6) {
                diasFimSemana++;
            } else {
                diasUteis++;
            }
            // Avança um dia
            currentDate.setDate(currentDate.getDate() + 1);
        }

        // --- Cálculo do Preço Base ---
        const precoDiaUtil = tipo === "VIP" ? 50 : 30;
        const precoFimSemana = tipo === "VIP" ? 70 : 45;

        let custoTotalBilhetes = (diasUteis * precoDiaUtil + diasFimSemana * precoFimSemana) * numBilhetes;

        // --- Aplicar Desconto ---
        let percentagemDesconto = 0;
        if (diffDays === 2) percentagemDesconto = 0.10; // 10%
        if (diffDays >= 3) percentagemDesconto = 0.20;  // 20%

        const valorDesconto = custoTotalBilhetes * percentagemDesconto;
        custoTotalBilhetes -= valorDesconto; // Subtrai o desconto

        // --- Adicionar Workshop ---
        let custoWorkshop = 0;
        if (incluirWorkshop) {
            custoWorkshop = 25 * numBilhetes; // 25€ por bilhete
        }

        // --- Preço Final ---
        precoTotalCalculado = custoTotalBilhetes + custoWorkshop;

        // --- Gerar o HTML dos Detalhes ---
        const detalhesPreco = `
            <strong>Bilhetes Base:</strong> (${diasUteis} dias úteis × ${precoDiaUtil}€) + (${diasFimSemana} dias fds × ${precoFimSemana}€) = ${(custoTotalBilhetes + valorDesconto).toFixed(2)}€<br>
            <strong>Desconto (${(percentagemDesconto * 100).toFixed(0)}%):</strong> -${valorDesconto.toFixed(2)}€<br>
            <strong>Workshop:</strong> ${custoWorkshop.toFixed(2)}€<br>
            <hr>
            <strong>Total a pagar:</strong> ${precoTotalCalculado.toFixed(2)}€
        `;
        document.getElementById("detalhes-preco").innerHTML = detalhesPreco;

        // --- Mostrar Resultados no Ecrã ---
        document.getElementById("valor-total").textContent = `Total: ${precoTotalCalculado.toFixed(2)}€ `;
        
        // Gerar a lista de bilhetes (ex: VIP-1, VIP-2)
        let listaBilhetesStr = [];
        for (let i = 1; i <= numBilhetes; i++) {
            listaBilhetesStr.push(`${tipo}-${i}`);
        }
        document.getElementById("lista-bilhetes").textContent = listaBilhetesStr.join(", ");

        // Sortear 4 sessões sem repetições
        const sessoesEscolhidas = [...todasSessoes].sort(() => 0.5 - Math.random()).slice(0, 4);
        const listaPrograma = document.getElementById("lista-programa");
        listaPrograma.innerHTML = ""; // Limpar resultados anteriores
        
        sessoesEscolhidas.forEach(sessao => {
            const li = document.createElement("li");
            // Formatar a data (de YYYY-MM-DD para DD/MM)
            const [ano, mes, dia] = sessao.data.split("-");
            li.innerHTML = `<strong>${sessao.titulo}</strong> - ${sessao.orador} (${dia}/${mes} às ${sessao.hora})`;
            listaPrograma.appendChild(li);
        });

        // Mostrar a caixa de resultados e repor o estado dos botões
        document.getElementById("resultados").style.display = "block";
        document.getElementById("form-comprador").style.display = "none";
        document.getElementById("mensagem-sucesso").style.display = "none";
        document.getElementById("acoes").style.display = "flex";
        document.getElementById("btn-detalhes").style.display = "inline";
        document.getElementById("detalhes-preco").style.display = "none";
        document.getElementById("btn-detalhes").textContent = "(ver detalhes)";
    });

    // ==========================================
    // 2. EVENTO: MOSTRAR / ESCONDER DETALHES
    // ==========================================
    btnDetalhes.addEventListener("click", function() {
        const divDetalhes = document.getElementById("detalhes-preco");
        if (divDetalhes.style.display === "none") {
            divDetalhes.style.display = "block";
            btnDetalhes.textContent = "(ocultar detalhes)";
        } else {
            divDetalhes.style.display = "none";
            btnDetalhes.textContent = "(ver detalhes)";
        }
    });

    // ==========================================
    // 3. EVENTO: CONFIRMAR (MOSTRAR FORM COMPRADOR)
    // ==========================================
    btnConfirmar.addEventListener("click", function() {
        document.getElementById("acoes").style.display = "none";
        document.getElementById("form-comprador").style.display = "block";
        document.getElementById("btn-detalhes").style.display = "none";
        document.getElementById("detalhes-preco").style.display = "none";
    });

    // ==========================================
    // 4. EVENTO: CANCELAR (RESET TOTAL)
    // ==========================================
    btnCancelar.addEventListener("click", function() {
        // Limpar o formulário
        document.getElementById("form-bilhetes").reset();
        
        // Esconder todas as caixas
        document.getElementById("resultados").style.display = "none";
        document.getElementById("erro-form").style.display = "none";
        document.getElementById("erro-comprador").style.display = "none";
        document.getElementById("form-comprador").style.display = "none";
        document.getElementById("mensagem-sucesso").style.display = "none";
    });

    // ==========================================
    // 5. EVENTO: FINALIZAR COMPRA (VALIDAR NOME/EMAIL)
    // ==========================================
    btnFinalizar.addEventListener("click", function() {
        const nome = document.getElementById("nome").value.trim();
        const email = document.getElementById("email").value.trim();
        const erroComprador = document.getElementById("erro-comprador");

        // Esconder erros anteriores
        erroComprador.style.display = "none";

        // Validação de campos vazios
        if (nome === "" || email === "") {
            erroComprador.textContent = "Por favor, preencha o seu nome e email.";
            erroComprador.style.display = "block";
            return;
        }

        // Validação do formato do email (Expressão Regular)
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            erroComprador.textContent = "Por favor, insira um endereço de email válido.";
            erroComprador.style.display = "block";
            return;
        }

        // Se passar as validações, mostrar mensagem de sucesso!
        erroComprador.style.display = "none";
        document.getElementById("form-comprador").style.display = "none";
        
        const msgSucesso = document.getElementById("mensagem-sucesso");
        // Usa strong para destacar o nome e o valor
        msgSucesso.innerHTML = `Obrigado, <strong>${nome}</strong>! A sua compra de <strong>${precoTotalCalculado.toFixed(2)}€</strong> foi registada.`;
        msgSucesso.style.display = "block";
    });

});

// ==========================================
// SETAS DO CARROSSEL DOS SPEAKERS
// ==========================================
document.addEventListener("DOMContentLoaded", function() {
    const track = document.getElementById("speakers-track");
    const btnPrev = document.getElementById("btn-prev");
    const btnNext = document.getElementById("btn-next");

    // Anda um cartão de cada vez (largura do cartão + espaço de 20px)
    function andar(direcao) {
        const largura = track.querySelector(".card-speaker").offsetWidth + 20;
        track.scrollBy({ left: direcao * largura, behavior: "smooth" });
    }

    btnPrev.addEventListener("click", function() { andar(-1); });
    btnNext.addEventListener("click", function() { andar(1); });
});
