import { DatabaseModel } from "./DatabaseModel";

const database = new DatabaseModel().pool;

export class Treinamentos {
    private idTreinamentos: number = 0;
    private titulo: string;
    private descricao: string;
    private cargaHoraria: string;
    private periodo: string;

    public constructor(_titulo: string, _descricao: string, _cargaHoraria: string, _periodo: string) {
        this.titulo = _titulo;
        this.descricao = _descricao;
        this.cargaHoraria = _cargaHoraria;
        this.periodo = _periodo;
    }

    public getIdTreinamentos(): number {
        return this.idTreinamentos;
    }

    public setIdTreinamentos(_idTreinamentos: number): void {
        this.idTreinamentos = _idTreinamentos;
    }

    public getTitulo(): string {
        return this.titulo;
    }

    public setTitulo(_titulo: string): void {
        this.titulo = _titulo;
    }

    public getDescricao(): string {
        return this.descricao;
    }

    public setDescricao(_descricao: string): void {
        this.descricao = _descricao;
    }

    public getCargaHoraria(): string {
        return this.cargaHoraria;
    }

    public setCargaHoraia(_cargaHoraria: string): void {
        this.cargaHoraria = _cargaHoraria;
    }

    public getPeriodo(): string {
        return this.periodo;
    }

    public setPeriodo(_periodo: string): void {
        this.periodo = _periodo;
    }

    static async ListarTreinamentos(): Promise<Array<Treinamentos> | null> {
        let listaDeTreinamentos: Array<Treinamentos> = [];

        try {
            const querySelectTreinamentos = `SELECT * FROM treinamentos;`;

            const respostaBD = await database.query(querySelectTreinamentos);

            respostaBD.rows.forEach((Treinamentos: any) => {
                let novoTreinamentos = new Treinamentos(
                    Treinamentos.titulo,
                    Treinamentos.descricao,
                    Treinamentos.carga_horaria,
                    Treinamentos.periodo
                );
                novoTreinamentos.setIdTreinamento(Treinamentos.id_curso);
                listaDeTreinamentos.push(novoTreinamentos);
            });
            return listaDeTreinamentos;
        } catch (error) {
            console.log(`Erro ao acessar o modelo: ${error}`);
            return null;
        }
    }

    static async cadastrarTreinamentos(treinamento: Treinamentos): Promise<Boolean> {
        try {
            const queryInsertTreinamentos = `INSERT INTO treinamentos (titulo, descricao, catga_horaria, periodo) VALUES (
                '${treinamento.getTitulo().toUpperCase()}',
                '${treinamento.getDescricao().toUpperCase()}',
                '${treinamento.getCargaHoraria().toUpperCase()}',
                '${treinamento.getPeriodo().toUpperCase()}',
            ) RETURNING idtreinamentos;`;
            const result = await database.query(queryInsertTreinamentos);

            if (result.rows.length > 0) {
                console.log(`Treinamento cadastrado com sucessp. ID: ${result.rows[0].id_trenamentos}`);
                return true;
            }
            return false;
        } catch (error) {
            console.log(`Eroor ao cadastrar treinamento: ${error}`);
            return false;
        }
    }

}