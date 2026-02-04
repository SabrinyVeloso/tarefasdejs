const tarefas = [
  { id: 1, titulo: "Estudar JS", concluida: false },
  { id: 2, titulo: "Começar TCC", concluida: true }
]; //Array = Vetor

function listarTarefas() {
  tarefas.forEach(function (tarefa) {
    console.log(
      `#${tarefa.id} - ${tarefa.titulo} - concluida: ${tarefa.concluida}`
    );
  });
}

function criarTarefa(titulo) {
  const novaTarefa = {
    id: tarefas.length + 1,
    titulo: titulo,
    concluida: false
  };

  tarefas.push(novaTarefa);
}

console.log("Lista de tarefas: ");
listarTarefas();

console.log("\nCriando nova tarefa\n");
criarTarefa("Planejar Figma TCC");
criarTarefa("Estudar node");
criarTarefa("escovar os gatos");
criarTarefa("sofrer com o Grêmio");
criarTarefa("Estudar para Av2");

function atualizarTarefa (id, novoTitulo, novoStatus) {
 const tarefa = encontrarTarefaId(id);

 if (!tarefa) {
  console.log (`Tarefa com id ${id} nao encontrada`);
return; 
 }

 if (novoTitulo !== undefined && novoTitulo.trim() !== "") {
  tarefa.titulo = novoTitulo;
 }

 if (novoStatus !== undefined) {
  tarefa.concluida = novoStatus;

 }
 console.log(`Tarefa atualizada: ${tarefa.titulo}`);
}

function excluirTarefa (id) {
  const tarefa = encontrarTarefaId(id);
  if (!tarefa) {
   console.log(`Tarefa com id ${id} nao encontrada`);
   return;
  }
  const indiceEncontrado = tarefas.indexOf(tarefa);
  if (indiceEncontrado !== -1) {
    tarefas.splice(indiceEncontrado, 1);
    console.log(`Tarefa com id ${id} excluida com sucesso`);
  }
}

function encontrarTarefaId(id) {
  return tarefas.find(tarefa => tarefa.id === id);
}

console.log("Atualizando tarefa");
atualizarTarefa(1, " ", true);

console.log("Excluindo tarefa");
excluirTarefa(2);

console.log("Lista atualizada");
listarTarefas();
