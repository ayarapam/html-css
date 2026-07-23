// ── PASSO 1: selecionar todos os elementos ───────────────

const inputTarefa = document.querySelector('#input-tarefa');
const btnAdicionar = document.querySelector('#btn-adicionar');
const listaTarefas = document.querySelector('#lista-tarefas');

// ── PASSO 2: confirmar que os elementos existem ──────────

console.log('input:', inputTarefa);
console.log('botao:', btnAdicionar);
console.log('lista:', listaTarefas);

// ── PASSO 3: criar a função que adiciona a tarefa ────────

function adicionarTarefa() {
    //Ler o valor do input
    const texto = inputTarefa.value;
    
// ── Validação: campo não pode estar vazio ────────────
    if (texto === '') {
        console.log('Campo vazio — não adicionar');
        return; // sai da função sem fazer nada
    }

// ── Validação extra: remover espaços em branco ────────
    if (texto.trim() === '') {
        return; // só espaços também não vale
        }

// Criar o elemento usando a função do slide anterior
    const novoItem = document.createElement('li')

    novoItem.textContent = texto;
    novoItem.classList.add('tarefa');

    const btn = document.createElement("button");
    btn.textContent = 'x';
    btn.classList.add('btn-deletar');
    novoItem.appendChild(btn);

// Inserir no inicio da lista
    listaTarefas.prepend(novoItem);                   

 
// ── Limpar o campo após adicionar ────────────────────
    inputTarefa.value = '';
// ── Devolver o foco ao input para o usuário digitar a próxima tarefa sem clicar no campo ─────────────
    inputTarefa.focus();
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
    if (event.target.classList.contains('btn-deletar')) {
    tarefa.remove();
    } else {
    tarefa.classList.toggle('concluida');
    }
});