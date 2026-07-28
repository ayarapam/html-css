// ── Seleção dos elementos ─────────────────────────────────
let tarefas = [];
const inputTarefa = document.querySelector('#input-tarefa');
const btnAdicionar = document.querySelector('#btn-adicionar');
const listaTarefas = document.querySelector('#lista-tarefas');

// ── Função que cria o elemento lista completo ────────────────

function criarElementoTarefa(texto) {
    // 1. Criar o li = base da lista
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

   // Salvar no array com sua condição não concluida para depois concluir
    tarefas.push({
    texto: texto,
    concluida: false
    });

    //salvar no localstorage
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
    
}


// ── Event listener no botão Adicionar ────────────────────
btnAdicionar.addEventListener('click', adicionarTarefa);

// ── Event listener para a tecla Enter no input ───────────
inputTarefa.addEventListener('keydown', (event)=> {
    if (event.key === 'Enter') {
        adicionarTarefa();
    }
});

// ── Event delegation na lista (deletar + concluir) ───────
listaTarefas.addEventListener('click', function(event) {
    const tarefa = event.target.closest('.tarefa');
    if (!tarefa) return;

    const indice = Array.from(listaTarefas.children).indexOf(tarefa);

    if (event.target.classList.contains('btn-deletar')) {
        tarefa.remove();
        if (indice !== -1) {
            tarefas.splice(indice, 1);
        }
    } else {
        // Alterna classe para concluida
        tarefa.classList.toggle('concluida');

        // Alterna valor true/false no Array
        if (indice !== -1) {
            tarefas[indice].concluida = !tarefas[indice].concluida;
        }
    }
    //salvar alteração
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
});

// ── Função que adiciona a tarefa na lista ────────────────

function carregarTarefas(){
    // Limpar a lista atual
    listaTarefas.innerHTML = '';

    //Buscar dados do localStorage
    const tarefasSalvas = localStorage.getItem("tarefas");

    tarefas = JSON.parse(tarefasSalvas) || []
    // percorre oque tive dentro da array
    for (const tarefa of tarefas) {
    const novoItem = criarElementoTarefa(tarefa.texto);

        //se concluida salva tambem sua condição
        if (tarefa.concluida) {
            novoItem.classList.add("concluida");
        }

        listaTarefas.appendChild(novoItem);
    }

    console.log("tarefas carregadas:", tarefas);
    
}



// ── Rodar Função ao abrir a pagina ────────────────
carregarTarefas()

