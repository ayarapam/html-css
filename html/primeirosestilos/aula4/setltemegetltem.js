const btnRecuperar = document.querySelector('#btn-recuperar');
const btnSalvar = document.querySelector('#btn-salvar');
const inputNome = document.querySelector('#input-nome');
const inputDados = document.querySelector('#input-dados');


// ── setItem: salvar um valor ──────────────────────────────
function salvar(){
    localStorage.setItem('nome', inputDados.value);
} 

// ── getItem: recuperar um valor ──────────────────────────
function recuperar() { 
    const nome = localStorage.getItem('nome');
    inputNome.value = nome;
    console.log(nome);
}

btnRecuperar.addEventListener('click', recuperar);
btnSalvar.addEventListener('click', salvar);

recuperar()


