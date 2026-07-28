// function saudar (nome){
//     console.log(`'ola', ${nome}` );
// }

// function executarDepois(minhaFuncao){
//     console.log('Antes...');
//     minhaFuncao('Minha cabeça ta piscando LALLALlal!');
//     console.log('Depois...');
// }

// executarDepois(saudar);


//Sintaxe completa 

// const botao = document.querySelector('#btn-adicionar');
// const listaTarefa = document.querySelector('#lista-tarefas');

//Forma 1: função nomeada (mais legivel)
// function adicionarTarefa(){
//     console.log('botão clicado');
// }

// botao.addEventListener('click', adicionarTarefa); 

//forma 2: função anônima
// botao.addEventListener('click', function(){
//     console.log('botão clicado!');
// })

// Adicionar mais de uma funçao em um mesmo id
// botao.addEventListener('click', adicionarTarefa);
// botao.addEventListener('mouseover', function(){
//     console.log('mouse passou por cima!');
// });

//navegador passa automaticamente o objeto para evento
//para funçao callback - basta declarar o parametro
// botao.addEventListener('click', function(event){
//     console.log(event); //obejto com info do evento
//     console.log(event.type); //'click'
//     console.log(event.target);// o elemento que foi clicado
// });

//mais util: event.target identificar qual elemento disparou
// listaTarefa.addEventListener('click', function(event){
//     console.log('Clicou em:', event.target);
//     console.log('Tag:', event.target.tagName);
//     console.log('texto:', event.target.textContent);
// })


const btnAdicionar = document.querySelector('#btn-adicionar');
const inputTarefa = document.querySelector('#input-tarefa');

//ler o valor do input em qualquer momento
//sem precisar de evento só lendo
console.log(inputTarefa.value); //o que está no campo agora

//evento input - dispara a cada tecla
inputTarefa.addEventListener('input', function(){
    const texto = inputTarefa.value;
    console.log('Digitando:', texto);
    //habilitar/desabilitar botão conforme o campo
    if(texto.length > 0){
        btnAdicionar.disabled = false;
    } else {
        btnAdicionar.disabled = true;
    }
});

btnAdicionar.addEventListener('click', function(){
    const texto = inputTarefa.value;
    console.log('Adicionando:', texto);
});
