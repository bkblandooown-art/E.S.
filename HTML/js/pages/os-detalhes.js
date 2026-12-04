const menuLateral = () => {
    const capturaAtual = window.location.pathname;

    const nomePage = capturaAtual.includes("/os-cadastro")

    const pagina = "os"

    renderSideMenu(nomePage, pagina)
};

const getUrl = window.location.search;
const getPar = new URLSearchParams(getUrl);

const OsIdUrl = getPar.get("id");

let carregaOSDb = loadOs();
let baseOs = carregaOSDb.find(os => os.id === OsIdUrl);



const OsStatus = () => {

    const tituloOS = document.querySelector(".conteudo-titulo");

    tituloOS.innerHTML = '';

    if (baseOs.status === "Fechado") {
        tituloOS.innerHTML = `
    <h3 class="dados-titulo" id="osidTitulo">${OsIdUrl}</h3>
    <p><span class="status-aberto fechado"><i class="bi bi-circle-fill"></i></span>${baseOs.status}</p>
`;
    } else {
        tituloOS.innerHTML = `
    <h3 class="dados-titulo" id="osidTitulo">${OsIdUrl}</h3>
    <p><span class="status-aberto"><i class="bi bi-circle-fill"></i></span>${baseOs.status}</p>
`;
    };

};

const dadosVeiculo = loadVeiculo();
const listaVeiculos = dadosVeiculo.find(v => v.id === baseOs.veiculoCadastradoPlaca);

const dadosCliente = loadClient();
const listaCliente = dadosCliente.find(v => v.id === baseOs.idUserCadastrado);

let copiaDadosOS = [];
let pecasDaOsAtual = [];

const preencheDados = () => {

    const marcaVeiculo = document.getElementById("veiculoMarca");
    const modeloVeiculo = document.getElementById("veiculoModelo");
    const placaVeiculo = document.getElementById("veiculoPlaca");
    const defeitoVeiculo = document.getElementById("veiculoDefeito");

    marcaVeiculo.value = listaVeiculos.marcaValor;
    modeloVeiculo.value = listaVeiculos.modelValor;
    placaVeiculo.value = listaVeiculos.placaValor;
    defeitoVeiculo.value = baseOs.defeitoValor;

    const idClient = document.getElementById("clienteId");
    const nomeClient = document.getElementById("clienteNome");
    const docClient = document.getElementById("clienteCpf");
    const contatoClient = document.getElementById("clienteContato");

    idClient.value = listaCliente.id;
    nomeClient.value = listaCliente.clientValor;
    docClient.value = listaCliente.cpfCnpjValor;
    contatoClient.value = listaCliente.contatoValor;

};

let listaAtualizacoes = loadAtualizacao();

const formAtualizacao = document.getElementById("AtualizacaoForm");

const titleAtualizacao = document.getElementById("titleAtualiza");
const descAtualizacao = document.getElementById("descricaoProcedimento");

const containerForm = document.querySelector(".Atualizacao-container");


const formAtuliza = () => {

    if (!formAtualizacao) return

formAtualizacao.addEventListener("submit", (e) => {
    e.preventDefault();

    const newUpdate = {
        id: idAtualizacao(),
        osIdAtual: baseOs.id,
        titleUpdate: titleAtualizacao.value,
        descricao: descAtualizacao.value,
        data: dataDeCriacao(),
        pecasAtualizadas: [...pecasDaOsAtual],
        servicosAtual: [...listaServiceOs]
    };

    listaAtualizacoes.push(newUpdate);
    
    saveAtualizacao(listaAtualizacoes);

    formAtualizacao.reset();

    pecasDaOsAtual = [];
    listaServiceOs = [];

    renderListaService();
    renderizarTabelaDePecas()

    dadosOsInfo()

});

};

const timelineInfo = document.getElementById("listaAtualizacoes");

const dadosOsInfo = () => {


    timelineInfo.innerHTML=``;

    const infoOs = document.createElement("ul")

    infoOs.classList.add("timeline-lista")
    
    infoOs.innerHTML = `
    <li class="timeline-item item-timeline-criada">
        <div class="timeline-icone">
            <span class="icone-criacao-Timeline"><i class="bi bi-plus-circle-fill"></i></span>
        </div>

        <div class="timeline-conteudo">
            <h4> Criado em: <span id="userName-OS"></span></h4>
            <div class="timeline-meta">
                <span class="timeline-data">${baseOs.dataCriacao}</span>
            </div>
            <div class="timeline-pecas">
                <strong>Problema Relatado:</strong>
                <ul class="itens_add" id="listaItens">
                    <li>${baseOs.defeitoValor}</li>
                </ul>
            </div>
        </div>
    </li>
    `;

    timelineInfo.appendChild(infoOs);

    itensAdd();

    if (baseOs.status === "Fechado") {

        const cardConcluido = document.createElement("li");

        cardConcluido.classList.add("timeline-item-concluido", "timeline-item");

        cardConcluido.innerHTML = `
        <div class="timeline-icone">
                    <span><i class="bi bi-check-circle-fill"></i></span>
                </div>
                <div class="timeline-conteudo">
                    <h4 class="timeline-item-titulo">OS Concluída</h4>
                    <div class="timeline-meta">
                        <span class="timeline-mecanico">User: Admin Root </span>
                        <span class="timeline-data">${baseOs.dataFechamento}</span>
                    </div>
                    <p class="timeline-descricao">${baseOs.descricaoFechamento}</p>
                </div>
        `;

        timelineInfo.appendChild(cardConcluido)
    };
    
    
};

const itensAdd = () => {

    const checkAtualizacao = listaAtualizacoes.filter(up => up.osIdAtual === OsIdUrl)

    checkAtualizacao.forEach(atualizacao => {

        let pecasAtual = "";
        let servicosAtual = "";

        if (atualizacao.pecasAtualizadas.length > 0) {

            const pecasAdcionadas =  atualizacao.pecasAtualizadas.map( pecas => `<li>Nome: ${pecas.produto} - QTD: ${pecas.qtd} - Valor: ${pecas.valor}</li>`).join("");
            
            pecasAtual = `
                <div class="timeline-pecas">
                        <strong>Peças Utilizadas:</strong>
                        <ul class="itens_add">
                            ${pecasAdcionadas}
                        </ul>
                    </div>
            `;
        } 
        
        if ( atualizacao.servicosAtual.length > 0) {

            const servicosAdcionadas = atualizacao.servicosAtual.map( servico => `<li>Nome: ${servico.servicos} - Valor: ${servico.valor}</li>`).join("");
            
            servicosAtual = `
                <div class="timeline-pecas">
                        <strong>Servicos Realizados:</strong>
                        <ul class="itens_add">
                            ${servicosAdcionadas}
                        </ul>
                    </div>
            `;

        };

        const addlixeira = baseOs.status === "Aberto" ? `
        <button type="button" title="Remover" data-id="${atualizacao.id}" class="btn-remove-item remover-linha-update"><span
                    class="trash-alt"><i class="bi bi-trash-fill"></i></span></button>
        ` : "" ;

        const pecasUpdate = document.createElement("ul");

        pecasUpdate.classList.add("timeline-item");

        pecasUpdate.innerHTML = `
            <div class="timeline-icone">
                    <span><i class="bi bi-gear-fill"></i></span> <!-- Pode ser um SVG ou Emoji -->
            </div>

            <!-- Conteúdo do item -->

            <div class="timeline-conteudo">

                <div class="container-title-trash">
                    <h4 class="timeline-item-titulo">${atualizacao.titleUpdate}</h4>
                    ${addlixeira}
                </div>

                <div class="timeline-meta">
                    <!-- Pode colocar a foto/avatar do mecânico aqui -->
                    <span class="timeline-mecanico">UserRoot</span>
                    <span class="timeline-data">${atualizacao.data}</span>
                </div>

                    <p class="timeline-descricao">
                        ${atualizacao.descricao}
                    </p>

                ${pecasAtual}

                ${servicosAtual}

            </div>    
        `;

        timelineInfo.appendChild(pecasUpdate);

    });

    
};


const tablePeca = document.getElementById("tbodyPecas");

const btnAddProd = document.getElementById("btnAddPeca")
const pecaName = document.querySelector(".input-nome");
const pecaValor = document.querySelector(".input-valor");
const pecaQtd = document.querySelector(".input-qtd")
const pecaTotal = document.querySelector(".input-total")

const addPeca = () => {

    tablePeca.addEventListener("input", (e) => {
        const inputDigitado = e.target;

        if (inputDigitado.classList.contains("input-valor") || inputDigitado.classList.contains("input-qtd")) {

            let qtd = parseFloat(pecaQtd.value) || 0;
            let valor = parseFloat(pecaValor.value) || 0;

            const total = valor * qtd;

            pecaTotal.value = total.toFixed(2);
        };
    });

    btnAddProd.addEventListener("click", () => {

        if (pecaName.value === "") return alert("Esse campo não pode estar vazio!");

        const listaPecasAtual = {
            id: idProduto(),
            produto: pecaName.value,
            valor: parseFloat(pecaValor.value) || 0,
            qtd: pecaQtd.value,
            total: parseFloat(pecaTotal.value) || 0
        };

        pecasDaOsAtual.push(listaPecasAtual)

        pecaName.value = "";
        pecaValor.value = "";
        pecaQtd.value = "1";
        pecaTotal.value = "";

        pecaName.focus()

        renderizarTabelaDePecas()
    });
};

const tableListaPeca = document.getElementById("tbodyListaPecas");

const renderizarTabelaDePecas = () =>{

    tableListaPeca.innerHTML = ``;

    pecasDaOsAtual.forEach(pecas => {

        const listaProd = document.createElement("tr");

        listaProd.innerHTML = `
         <td class="input-td nome"><input disabled form="AtualizacaoForm" name="nomePeca" type="text"
         class="input-item input-nome" value="${pecas.produto}"></td>

         <td class="input-td unt"><input disabled form="AtualizacaoForm" name="valorPeca" type="number"
         class="input-item input-valor" value="${pecas.valor}" step="0.01"></td>

         <td class="input-td qtd"><input disabled form="AtualizacaoForm" name="qtdPeca" type="number"
         class="input-item input-qtd" value="${pecas.qtd}"></td>

         <td class="input-td preco-total"><input form="AtualizacaoForm" name="totalPeca" type="number" disabled readonly
         class="input-item input-total" value="${pecas.total}"></td>

         <td class="input-td btn-remove">
         <button type="button" title="Remover" class="btn-remove-item remover-linha" data-id="${pecas.id}"><i class="bi bi-backspace-fill"></i></button>
         </td>
        `;

        tableListaPeca.appendChild(listaProd)

    });
};

const removePeca = () => {

    tableListaPeca.addEventListener("click", (e) => {

        const RemoveBtnProd = e.target.closest(".remover-linha");

        if (RemoveBtnProd) {
            
            let idBtn = RemoveBtnProd.getAttribute("data-id");

            if (!idBtn) return;

            const removeProduto = pecasDaOsAtual.filter(p => p.id !== idBtn); 

            pecasDaOsAtual = removeProduto;

            renderizarTabelaDePecas();
              
        };
    });
};

// fim da adição e remoção de peças ---

const descServico = document.querySelector(".input-desc-service");
const valorServico = document.querySelector(".input-valor-service");
const totalServico = document.querySelector(".input-total-service");

const btnServicoAdd = document.getElementById("btnAddMo")

const tableBodyServico = document.getElementById("tbodyListaService");
const tableBodyServicoInput = document.getElementById("tbodyMo");

let listaServiceOs = [];

const addServico = () => {

    tableBodyServicoInput.addEventListener("input", (e) =>{
        const inputService = e.target;

        if(inputService.classList.contains("input-valor-service") || inputService.classList.contains("input-total-service")) {

            let valor = parseFloat(valorServico.value) || 0;

            let total = valor;

            totalServico.value = total.toFixed(2);

        }
    });

    btnServicoAdd.addEventListener("click", () => {
        
    if (descServico.value === "") return alert("Esse campo não pode estar vazio!");

    const listaService = {
        id: idService(),
        servicos: descServico.value,
        valor: parseFloat(valorServico.value) || 0,
        total: parseFloat(totalServico.value) || 0
    };

    listaServiceOs.push(listaService);

    descServico.value = "";
    valorServico.value = "";
    totalServico.value ="";

    descServico.focus()

    renderListaService()

    });

};

const renderListaService = () => {

    tableBodyServico.innerHTML = ``;
    
    listaServiceOs.forEach(servicos => {

    const tableService = document.createElement("tr")

    tableService.innerHTML = `
    <td class="input-td nome">
    <input disabled form="AtualizacaoForm" name="nomeServiço" type="text" class="input-item input-desc-service"
    value="${servicos.servicos}"></td>
    <td class="input-td unt"><input disabled form="AtualizacaoForm" type="number" name="valorServiço" class="input-item input-valor-service"
    value="${servicos.valor}" step="0.01"></td>
    <td class="input-td preco-total"><input disabled form="AtualizacaoForm"  name="totalServiço" type="number" disabled readonly
    class="input-item input-total-service" value="${servicos.total}"></td>
    <td class="input-td btn-remove-service"><button type="button" title="Remover"
    class="btn-remove-item remover-linha-service" data-id="${servicos.id}"><span class="trash-alt"><i
    class="bi bi-backspace-fill"></i></span></button></td>
    `
    tableBodyServico.appendChild(tableService);

    })

};

const removeServico = () => {

    tableBodyServico.addEventListener("click", (e) => {
            
        const RemoveBtnService = e.target.closest(".remover-linha-service");

        if (RemoveBtnService) {
            
            let idBtn = RemoveBtnService.getAttribute("data-id")

            if (!idBtn) return

            const removeServico = listaServiceOs.filter(p => p.id !== idBtn); 

            listaServiceOs = removeServico;

            renderListaService();
        };
    });
}

const containerF = document.getElementById("containeFechar")

const removeFormAtualizacao = () => {
    
    if(baseOs.status === "Fechado" ) {
        containerForm.remove();
        containerF.remove();

    };

};


const modalFormFecha = document.getElementById("modalFecharOs");
const btnfecharOs = document.getElementById("btnFecharOs");

const btnCloseModal = document.getElementById("btnCancelar");
const formConcluirOS = document.getElementById("fecharOs")


const finalizaOs = () => {    

    btnfecharOs.addEventListener("click", () => {
        modalFormFecha.showModal()
    });

    btnCloseModal.addEventListener("click", () =>{
        modalFormFecha.close()
    });

    formConcluirOS.addEventListener("submit", (e) =>{
        e.preventDefault()

        const valueFormeFechaOs = Object.fromEntries(new FormData(e.target));
        
        let finalizaLista = {
            ...valueFormeFechaOs,
            dataFechamento: dataDeCriacao()
        };

        const atualizaOs = carregaOSDb.map( fechar => {
            
            if (fechar.id === OsIdUrl) {
                return {...fechar, status:"Fechado", ...finalizaLista}
            };

            return fechar

        });

        carregaOSDb = atualizaOs
        baseOs = carregaOSDb.find(os => os.id === OsIdUrl)

        saveOs(atualizaOs)

        dadosOsInfo()
        OsStatus()
        removeFormAtualizacao()

        alert("OS fechada");

        formConcluirOS.reset()
        modalFormFecha.close()
    });

};


let copiaUpdate = [];

const delAtualiza = () => {

    timelineInfo.addEventListener('click', (e) =>{
          
        const idBtnUpdate = e.target.closest(".remover-linha-update");
        
        if (!idBtnUpdate) return;

        let idDtaLixeira = idBtnUpdate.getAttribute("data-id");

        

        const removeUpdate = listaAtualizacoes.filter( up => up.id !== idDtaLixeira );
        
        saveAtualizacao(removeUpdate);   

        listaAtualizacoes = removeUpdate;
        
        dadosOsInfo()

    })
    
    
};

delAtualiza();

finalizaOs();
removeFormAtualizacao();
formAtuliza();
dadosOsInfo();
addServico();
removeServico();
removePeca();
addPeca();
preencheDados();
OsStatus();
menuLateral();