import { Tarefa } from "./Tarefa.js";
export class ListaDeTarefas {
    tarefas = [];
    proximoId = 1;
    adicionarTarefa(descricao) {
        const novaTarefa = new Tarefa(this.proximoId++, descricao);
        this.tarefas.push(novaTarefa);
        console.log(`Tarefa "${descricao}" adicionada com sucesso!`);
    }
    listarTarefas() {
        console.log("\n--- Lista de Tarefas ---");
        this.tarefas.forEach((tarefa) => {
            const status = tarefa.concluida ? "[X]" : "[ ]";
            console.log(`${status} ${tarefa.id} - ${tarefa.descricao}`);
        });
        console.log("-------------------");
    }
    marcarTarefaComoConcluida(id) {
        const tarefa = this.encontrarTarefaPorId(id);
        if (tarefa) {
            tarefa.marcarComoConcluida();
            console.log(`Tarefa "${tarefa.descricao}" marcada como concluida!`);
            return;
        }
        console.log("Tarefa nao encontrada");
    }
    encontrarTarefaPorId(id) {
        return this.tarefas.find((tarefa) => tarefa.id === id);
    }
}
//# sourceMappingURL=ListaDeTarefas.js.map