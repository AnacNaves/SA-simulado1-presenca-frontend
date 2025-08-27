import { DatabaseModel } from "./DatabaseModel";

const database = new DatabaseModel().pool;

export class Turmas {
    private idTurmas: number = 0;
    private idTreinamentos: number;
    private dataInicio: Date;
    private dataFim: Date;

    private constructor(_idTreinamentos: number, _dataInicio: Date, _dataFim: Date) {
        this.idTreinamentos= _idTreinamentos;
        this.dataInicio= _dataInicio;
        this.dataFim= _dataFim;
    }

    public getidTurmas(): number {
        return this.idTurmas;
    }

    public setIdTurmas(_idTurmas: number): void {
        this.idTurmas=_idTurmas;
    }

    public getIdTreinamnetos(): number {
        return this.idTreinamentos;
    }

    public setIdTreinamentos(_idtreinamnetos: number): void {
        this.idTreinamentos=_idtreinamnetos;
    }

    public getDataInicio(): Date {
        return this.dataInicio;
    }

    public setDataInicio(_dataInicio: Date): void {
        this.dataInicio=_dataInicio;
    }

    public getDataFim(): Date {
        return this.dataFim;
    }

    public setDataFim(_dataFim: Date): Void {
        this.dataFim=_dataFim;
    }


    static async ListarTurmas(): Promise<Array<Turmas> | null> {
        let listaDeTurmas: Array<Turmas> = [];
        
        try {
            const querySelectTurmas= `SELECT * FROM turmas;`;

            const respostaBD = await database.query(querySelectTurmas);

            respostaBD.rows.forEach((Turmas: any) => {
                let novaTurma = new Turmas(
                    Turmas.idTreinamnetos,
                    Turmas.dataInicio,
                    Turmas.datFim,
                );
                novaTurma.setIdTurmas(Turmas.idTurmas);
                listaDeTurmas.push(novaTurma);
            })
        }
    }
}