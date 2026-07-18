const formulario = document.getElementById("formulario");
const inputTarefa = document.getElementById("inputTarefa");
const inputDescricao = document.getElementById("inputDescricao");
const inputData = document.getElementById("inputData");
const listaTarefas = document.getElementById("listaTarefas");

// Recupera as tarefas já salvas.
// Se não existir nada, começa com um array vazio.
let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

// Salva o array inteiro no localStorage
function salvarTarefas() {
localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

// Mostra as tarefas na tela
function renderizarTarefas() {
listaTarefas.innerHTML = "";

tarefas.forEach(function (tarefa) {
    const item = document.createElement("li");
    const checkbox = document.createElement("input");
    const texto = document.createElement("span");
    const descricao = document.createElement("span");
    const data = document.createElement("span");
    const botaoExcluir = document.createElement("button");

    checkbox.type = "checkbox";
    checkbox.checked = tarefa.concluida || false;

    if (tarefa.concluida) {
    item.classList.add("concluida");
    } else {
    item.classList.add("pendente");
    }

    texto.textContent = tarefa.titulo;
    descricao.textContent = tarefa.descricao;
    data.textContent = tarefa.data;

    botaoExcluir.textContent = "Excluir";
    botaoExcluir.type = "button";

    checkbox.addEventListener("change", function () {
    tarefa.concluida = checkbox.checked;

    salvarTarefas();
    renderizarTarefas();
    });

    botaoExcluir.addEventListener("click", function () {
    excluirTarefa(tarefa.id);
    });

    item.append(
    checkbox,
    texto,
    descricao,
    data,
    botaoExcluir
    );

    listaTarefas.appendChild(item);
});
}

// CREATE: adiciona uma tarefa
function adicionarTarefa(atividade) {
const novaTarefa = {
    id: Date.now(),
    titulo: atividade.titulo,
    descricao: atividade.descricao,
    data: atividade.data,
    concluida: false,
};

tarefas.push(novaTarefa);

salvarTarefas();
renderizarTarefas();
}

// DELETE: exclui uma tarefa
function excluirTarefa(id) {
tarefas = tarefas.filter(function (tarefa) {
    return tarefa.id !== id;
});

salvarTarefas();
renderizarTarefas();
}

// Captura o envio do formulário
formulario.addEventListener("submit", function (evento) {
evento.preventDefault();

const titulo = inputTarefa.value.trim();
const descricao = inputDescricao.value.trim();
const data = inputData.value;

if (titulo === "") {
    return;
}

adicionarTarefa({
    titulo,
    descricao,
    data
});

inputTarefa.value = "";
inputDescricao.value = "";
inputData.value = "";

inputTarefa.focus();
});

// READ: mostra as tarefas ao abrir a página
renderizarTarefas();

if('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js')
    .then(() => console.log('Service Worker registrado'))
    .catch((error) => console.log('Falha ao registrar o Service Worker', error));
}