// ── Seleção dos elementos ─────────────────────────────────
let tarefas = [];
const inputTarefa = document.querySelector('#input-tarefa');
const btnAdicionar = document.querySelector('#btn-adicionar');
const listaTarefas = document.querySelector('#lista-tarefas');

// ── Função que cria o elemento li completo ────────────────

function criarElementoTarefa(texto) {
    // 1. Criar o li
    const li = document.createElement('li');
    li.classList.add('tarefa');

    // 2. Criar o span com o texto da tarefa
    const span = document.createElement('span');
    span.classList.add('texto-tarefa');
    span.textContent = texto;

    // 3. Criar o botão de deletar
    const btnDeletar = document.createElement('button');
    btnDeletar.classList.add('btn-deletar');
    btnDeletar.textContent = '✕';

    // 4. Montar: inserir span e botão dentro do li
    li.appendChild(span);
    li.appendChild(btnDeletar);

    // 5. Retornar o li pronto para ser inserido na lista
    return li;
}
// ── Função que adiciona a tarefa na lista ────────────────
function adicionarTarefa() {
    const texto = inputTarefa.value.trim();

    // Validação: campo não pode estar vazio
    if (texto === '') return;

    // Criar o elemento usando a função do slide anterior
    const novoItem = criarElementoTarefa(texto);

    // Inserir no final da lista
    listaTarefas.appendChild(novoItem);

    // Limpar campo e devolver foco
    inputTarefa.value = '';
    inputTarefa.focus();

   // Salvar no array e atualizar o localStorage
    tarefas.push(texto);
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
}


// ── Event listener no botão Adicionar ────────────────────
btnAdicionar.addEventListener('click', adicionarTarefa);

// ── Event delegation na lista (deletar + concluir) ───────
listaTarefas.addEventListener('click', function(event) {
    const tarefa = event.target.closest('.tarefa');
    if (!tarefa) return;
    if (event.target.classList.contains('btn-deletar')) {
        
        tarefa.remove();
    } else {
    tarefa.classList.toggle('concluida');
    }

// ── Função que adiciona a tarefa na lista ────────────────
function carregarTarefas(){
    const tarefasSalvas = localStorage.getItem("tarefas");
    tarefas = JSON.parse(tarefasSalvas);

    console.log("tarefas carregadas:", tarefas);
    tarefa
}

carregarTarefas()

});