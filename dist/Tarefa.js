export class Tarefa {
    _descricao;
    concluida;
    id;
    constructor(id, descricao) {
        this.id = id;
        this._descricao = descricao;
        this.concluida = false;
    }
    get descricao() {
        return this._descricao;
    }
    marcarComoConcluida() {
        this.concluida = true;
    }
}
//# sourceMappingURL=Tarefa.js.map