const telaLat = document.querySelector("#tela-lat");
const telaLon = document.querySelector("#tela-lon");
const telaVel = document.querySelector("#tela-vel");
const btnCapturar = document.querySelector("#btn-capturar");
const listaCordenadas = document.querySelector("#lista-coordenadas");

let diario = JSON.parse(localStorage.getItem("api")) || [];

async function api() {
  const url = "https://api.wheretheiss.at/v1/satellites/25544";

  try {
    const resposta = await fetch(url);
    if (!resposta.ok) {
      throw new Error("ERROOOO");
    }
    const dados = await resposta.json();
    console.log(dados);

    telaLat.innerHTML = dados.latitude.toFixed(4);
    telaLon.innerHTML = dados.longitude.toFixed(4);
    telaVel.innerHTML =
      Math.floor(dados.velocity) + ' <span class="unidade">km/h</span>';

    btnCapturar.disabled = false;
  } catch (error) {
    console.log(error);
    telaLat.innerHTML = "ERRO";
    telaLon.innerHTML = "ERRO";
  }
}

api();

setInterval(() => {
  api();
}, 3000);

btnCapturar.addEventListener("click", () => {
  const lat = telaLat.innerHTML;
  const lon = telaLon.innerHTML;

  const local = {
    id: Date.now(),
    latitude: lat,
    longitude: lon,
  };

  diario.push(local);
  localStorage.setItem("api", JSON.stringify(diario));
  renderizar();
});

function renderizar() {
  listaCordenadas.innerHTML = "";
  diario.forEach((item, index) => {
    const novoLi = document.createElement("li");
    novoLi.innerHTML = `Lat: ${item.latitude} | Lon: ${item.longitude}`;

    const apagarBtn = document.createElement("button");
    apagarBtn.innerHTML = "🗑️";
    apagarBtn.addEventListener("click", () => {
      diario.splice(index, 1);
      localStorage.setItem("api", JSON.stringify(diario));
      renderizar();
    });

    novoLi.appendChild(apagarBtn);
    listaCordenadas.appendChild(novoLi);
  });
}
renderizar();
