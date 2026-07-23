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
// Ler o valor do input
    const texto = inputTarefa.value;
    console.log('Texto digitado:', texto);

// Criar o novo item da lista
    const novoItem = '<li class="tarefa">' + texto + '</li>';

// Inserir no final da lista
    listaTarefas.innerHTML += novoItem;
    console.log('Tarefa adicionada!');

    }

// Continuando adicionarTarefa() — versão melhorada

function adicionarTarefa() {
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

// ── Adicionar a tarefa na lista ───────────────────────
listaTarefas.innerHTML += '<li class="tarefa">' + texto + '</li>';

// ── Limpar o campo após adicionar ────────────────────
inputTarefa.value = '';

// ── Devolver o foco ao input para o usuário digitar
// ── a próxima tarefa sem clicar no campo ─────────────
    inputTarefa.focus();
    }

btnAdicionar.addEventListener('click', adicionarTarefa);
