//queryselector usa os elementos seletores do css
//retorna o primeiro elemento encontrado

//1 por tag
// const titulo = document.querySelector('h1');
// titulo.textContent = 'TaskFlow Pro';
//h1 exibe: TaskFlow Pro

//2 por class
// const primeiraTarefa = document.querySelector('.tarefa');

// 3 por id (mais comum no taskflow)
// const input = document.querySelector ('#input-tarefa');
// console.log(input); //<input id='input-tarefa'....


//4 verificando no console
//textcontent - texto puro sem html
// console.log(titulo.textContent); //<h1>taskflow<\h1>
// const tarefa = document.querySelector('.tarefa');
// console.log(tarefa);


// 5 retorna lista com todos os .tarefas
// const tarefas =
//     document.querySelectorAll('.tarefa');
// console.log(tarefas);


// 6 adiciona um item ao final da lista
// const lista = document.querySelector ('#lista-tarefas');
// lista.innerHTML += '<li class="tarefa">Nova!</li>';

// lista.innerHTML = ''; // 7 apaga todos os itens


//8 alterar o css
// const button = document.querySelector('#btn-adicionar')
// console.log(button)


//passo 1: selecionar todos os elementos necessarios
const inputTarefa = document.querySelector('#input-tarefa');
const btnAdicionar = document.querySelector('#btn-adicionar');
const listaTarefas = document.querySelector('#lista-tarefas');
const titulo = document.querySelector('h1');

//passo 2: confirmar que os elementos foram encontrados 
console.log('input', inputTarefa);
console.log('botao', btnAdicionar);
console.log('lista', listaTarefas);

//passo 3: ler conteudo atual
console.log('Titulo:', titulo.textContent); //'TaskFlow'

//passo 4: ler valor do input (o que o usuário digitou)
console.log('Valor do input:', inputTarefa.value);

//passo 5: experimentar uma modificação
titulo.textContent = 'TaskFlow 🥸'; //muda o h1 na pagina

//passo 6: usar classList para concluir uma tarefa
const primeiraTarefa = document.querySelector(".tarefa");
primeiraTarefa.classList.add('concluida'); //aplica CSS de concluida

//experimentando modificações

//alterar placeholder do input
inputTarefa.placeholder = 'digite sua tarefa aqui...';

//alterar texto do botão
btnAdicionar.textContent = '+ adicionar tarefa';

//desabilitar/habilitar o botão


