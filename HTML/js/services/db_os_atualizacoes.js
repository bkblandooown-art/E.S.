const loadAtualizacao = () => {
    const dadosAtualizacao = localStorage.getItem("db_Atualizacao");
    if (!dadosAtualizacao || dadosAtualizacao === "undefined" || dadosAtualizacao === "null") {
        return [];
    }
    return JSON.parse(dadosAtualizacao);
};

const saveAtualizacao = (criaAtualizacao) => {
    localStorage.setItem("db_Atualizacao", JSON.stringify(criaAtualizacao));
};