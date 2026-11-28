/* =========================================================
   CONFIGURAÇÃO DO SITE
   Endereço da API usado por todas as páginas. Carregue este
   arquivo antes de qualquer outro script.

   Para testar com a API rodando no computador, abra o console
   do navegador e execute:
       localStorage.setItem("accuracy_api", "http://localhost:8080")
   e para voltar à API publicada:
       localStorage.removeItem("accuracy_api")
========================================================= */
(function () {
    "use strict";

    const API_PUBLICADA = "https://tcc3edsmodetecgr2.websiteseguro.com/accuracyApi";

    let escolhida = "";
    try {
        escolhida = localStorage.getItem("accuracy_api") || "";
    } catch (erro) {
        escolhida = "";
    }

    // Endereço sem barra no fim; pode ter uma pasta (ex.: https://dominio/accuracyApi).
    window.ACCURACY_API_URL = /^https?:\/\/[^\s/]+(:\d+)?(\/[^\s?#]*[^\s?#/])?$/.test(escolhida)
        ? escolhida
        : API_PUBLICADA;
})();
