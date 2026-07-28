// ══════════════════════════════════════════════════════
// 1. SELEÇÃO DOS ELEMENTOS
// ══════════════════════════════════════════════════════
const inputTarefa = document.querySelector('#input-tarefa');
const btnAdicionar = document.querySelector('#btn-adicionar');
const listaTarefas = document.querySelector('#lista-tarefas');
const selPrioridade = document.querySelector('#sel-prioridade');

// ══════════════════════════════════════════════════════
// 2. ESTADO DA APLICAÇÃO
// ══════════════════════════════════════════════════════
let tarefas = [];
let filtroAtivo = 'todas';

// ══════════════════════════════════════════════════════
// 3. FUNÇÕES DE ARMAZENAMENTO
// ══════════════════════════════════════════════════════

// ── Função para salvar no localStorage ───────────────────
function salvarTarefas() {
    localStorage.setItem('tarefas', JSON.stringify(tarefas));
}

// ── Função que adiciona a tarefa na lista ────────────────
function carregarTarefas(){
    //Buscar dados do localStorage
    const tarefasSalvas = localStorage.getItem("tarefas");
    tarefas = JSON.parse(tarefasSalvas) || [];
}


// ══════════════════════════════════════════════════════
// 4. FUNÇÕES DE RENDERIZAÇÃO
// ══════════════════════════════════════════════════════

function atualizarContadores(){
    //criando os contadores 
    //total vai armazenar a quatidade de itens dentro da array
    let total = tarefas.length;
    let pendentes = 0;
    let concluidas = 0;

    //tarefa vai pecorrer cada tarefa e tarefas 
    for (const tarefa of tarefas){
        //verificando se a tarefa está concluida e acontece a contagem
        if (tarefa.concluida) concluidas++; //concluidas = concluidas + 1;
        else pendentes++; } 
    
    //atualizando o html mostrando o numero enconrado na pagina
    document.querySelector('#cont-total').textContent = total + ' tarefas';
    document.querySelector('#cont-pendentes').textContent = pendentes + ' pendentes';
    document.querySelector('#cont-concluidas').textContent = concluidas + ' concluidas';
}

function obterTarefasFiltradas (){
    //uma arrray vazia para guardar as tarefas que passam pelo filtro
    const resultado = [];

    for (const tarefa of tarefas){
        //mostra todas as tarefas da array com o .push
        if (filtroAtivo === 'todas') resultado.push(tarefa);
        //mostra as tarefas.pendentes excluindo as tarefa.concluida
        else if (filtroAtivo === 'pendentes' && !tarefa.concluida) resultado.push(tarefa);
        //mostra as tarefa.concluida
        else if (filtroAtivo === 'concluidas' && tarefa.concluida) resultado.push(tarefa);
    }
    return resultado;
}

// ── Função que cria o elemento lista completo ────────────────
function criarElementoTarefa(texto, prioridade) {
    // 1. Criar o li = base da lista
    const li = document.createElement('li');
    li.classList.add('tarefa');
    //para impor classe de prioridade
    li.classList.add(prioridade); // alta, media ou baixa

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

function renderizarTarefas(){
    // Limpar a lista atual
    listaTarefas.innerHTML = '';
    const filtradas = obterTarefasFiltradas();

    // Percorre cada objeto que está no array tarefas.
    for (const tarefa of filtradas){
        //Chama a função criarElementoTarefa() para criar um <li> com o texto da tarefa.
        const li = criarElementoTarefa(tarefa.texto, tarefa.prioridade); //com prioridade
        //se concluida salva tambem sua condição
        if (tarefa.concluida) {
        li.classList.add("concluida");
        }
        listaTarefas.appendChild(li);
    }
    atualizarContadores();
}    


// ══════════════════════════════════════════════════════
// 5. FUNÇÕES DE AÇÃO
// ══════════════════════════════════════════════════════

// ── Função que adiciona a tarefa na lista ────────────────
function adicionarTarefa() {
    const texto = inputTarefa.value.trim();
    // Validação: campo não pode estar vazio
    if (texto === '') return;

    // Criar o elemento usando a função do slide anterior
    // const novoItem = criarElementoTarefa(texto);

    // Salvar no array com sua condição não concluida para depois concluir
    tarefas.push({
    texto: texto,
    prioridade: selPrioridade.value,
    concluida: false
    });

    // Limpar campo e devolver foco
    inputTarefa.value = '';
    inputTarefa.focus();

    //salvar no localstorage
    salvarTarefas()
    renderizarTarefas()
}

// ══════════════════════════════════════════════════════
// 6. EVENT LISTENERS
// ══════════════════════════════════════════════════════
// ── Event listener no botão Adicionar ────────────────────
btnAdicionar.addEventListener('click', adicionarTarefa);

// ── Event listener para a tecla Enter no input ───────────
inputTarefa.addEventListener('keydown', (event)=> {
    if (event.key === 'Enter') {
        adicionarTarefa();
    }
});

//Botão delete e concluir
//Sempre que alguém clicar dentro da lista, essa função será executada
listaTarefas.addEventListener('click', (event) => {
    //descobre qual tarefa foi clicada procurando o elemento mais proximo que tenha a classe .tarefa
    // usando o event.target para descobrir
    //.closest sobe no html até encontrar e então "li" passa a representar a tarefa inteira
    const li = event.target.closest('.tarefa');

    //pegando a posição da tarefa na tela
    //listaTarefas.chhildren pega todos os elementos filhos da lista e retorna em li
    //array.from transforma essa coleção em array
    //indexOf(li) procura a posição daquele li clicado
    const indice = Array.from(listaTarefas.children).indexOf(li);
    //"Se não encontrou uma tarefa ou o índice é inválido, para a função
    if (!li || indice === -1) return;

    // Encontrar o índice no array ORIGINAL (não no filtrado)
    // Usar o texto como referência
    const textoLi = li.querySelector('.texto-tarefa').textContent;
    //findIndex ele percorre o array até encontrar uma tarefa que combine
    const indiceReal = tarefas.findIndex(
        //verifica se o texto da tarefa é igual ao texto clicado, se estado concluído do objeto é igual à classe CSS
        t => t.texto === textoLi && t.concluida === li.classList.contains('concluida'));
    //Se não encontrou, para; O findIndex retorna: -1
    if (indiceReal === -1) return;
    //Verificando se clicou no botão excluir; O elemento clicado possui a classe btn-deletar
    if (event.target.classList.contains('btn-deletar')) {
        //se sim excluir, splice remove itens de um array
        tarefas.splice(indiceReal, 1);
    //caso contrário marcar como concluída
    } else {
        //se conluida = false vira true ou seja de pedente para concluida
        tarefas[indiceReal].concluida = !tarefas[indiceReal].concluida;
    }
    //salvando e atualizando a tela
    salvarTarefas();
    renderizarTarefas();
});


const botoesFiltro = document.querySelectorAll('.btn-filtro');
for (const btn of botoesFiltro) {
    btn.addEventListener('click', () => {
        //Guardando qual filtro foi escolhido
        filtroAtivo = btn.dataset.filtro;
        //Aqui ele percorre todos os botões e remove a classe .ativo e passa para o proximo filtro escolhido
        for (const b of botoesFiltro) b.classList.remove('ativo');
        btn.classList.add('ativo');
        
        renderizarTarefas();
    });
}


// ══════════════════════════════════════════════════════
// 7. INICIALIZAÇÃO
// ══════════════════════════════════════════════════════
carregarTarefas();
renderizarTarefas();
