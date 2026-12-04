const loadService = () => {
    const dadosService = localStorage.getItem("db_Service");
    if (!dadosService || dadosService === "undefined" || dadosService === "null") {
        return [];
    }
    return JSON.parse(dadosService);
};

const saveService = (criaService) => {
    localStorage.setItem("db_Service", JSON.stringify(criaService));
};