// LOGIN
function login() {
  let user = document.getElementById("usuario").value;
  let tipo = document.getElementById("tipo").value;
  let msg = document.getElementById("msg");

  if (!user) {
    msg.innerText = "Digite um usuário!";
    return;
  }

  window.location.href = "index.html";


}

// CARREGAR PETS COM API
async function carregarPets() {
  const container = document.getElementById("pets");

  if (!container) return;

  for (let i = 0; i < 6; i++) {
    let resposta = await fetch("https://dog.ceo/api/breeds/image/random");
    let dados = await resposta.json();

    let pet = document.createElement("div");
    pet.className = "pet";

    pet.innerHTML = `
      <img src="${dados.message}">
      <h3>Pet ${i + 1}</h3>
      <p>Disponível para adoção</p>
    `;

    container.appendChild(pet);
  }
}

carregarPets();