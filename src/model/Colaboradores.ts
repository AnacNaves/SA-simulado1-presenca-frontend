import { DatabaseModel } from "./DatabaseModel";

const database = new DatabaseModel().pool;

export class Colaboradores {
    private idColaboradores: number = 0;
    private nome: string;
    private email: string;
    private cargo: string;

    public constructor(_nome: string, _email: string, _cargo: string) {
        this.nome=_nome;
        this.email=_email;
        this.cargo=_cargo;
    }

    public getIdColaboradores(): number {
        return this.idColaboradores;
    }

    public setIdColaboradores(_idColaboradores: number): void {
        this.idColaboradores=_idColaboradores;
    }

    public getNome(): string {
        return this.nome;
    }

    public setNome(_nome:string): void {
        this.nome=_nome;
    }

    public getEmail(): string {
        return this.email;
    }

    public setEmail(_email: string): void {
        this.email=_email;
    }

    public getCargo(): string {
        return this.cargo;
    }

    public setCargo(_cargo: string): void {
        this.cargo=_cargo;
    }

static async ListarColaboradores(): Promise<Array<Colaboradores> | null> {
    let listaDeColaboradores: Array<Colaboradores>=[];

    try {
        const queryInsertColaboradores=`SELECT * FROM colaboradores;`;

        const respostaBD=await database.query(queryInsertColaboradores);

        respostaBD.rows.forEach((Colaboradores: any) => {
            let novoColaborador = new Colaboradores(
                Colaboradores.nome,
                Colaboradores.email,
                Colaboradores.cargo,
            );
            novoColaborador.setIdColaboradores(Colaboradores.id_colaboradores);
            listaDeColaboradores.push(novoColaborador);
        });
        return listaDeColaboradores;
    } catch (error) {
        console.log(`Erro ao acessar o modelo: ${error}`);
        return null;
        }
    }
}