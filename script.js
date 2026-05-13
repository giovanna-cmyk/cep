async function buscarCep() {
const cep = document.getElementById('cep').value;
const resultado = document.getElementById('resultado');

resultado.innerHTML = '';

if (cep.length !== 8) {
    resultado.innerHTML = `<p class= "erro">digite um cep com 8 numeros./p>`;
    return
}

const url = `https://viacep.com.br/ws/${cep}/json/`

const resposta = await fetch(url);
const dados = await resposta.json();

}


btnBuscar.addEventListener('click', realizarBusca);

campoBusca.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        realizarBusca();
    }
});
