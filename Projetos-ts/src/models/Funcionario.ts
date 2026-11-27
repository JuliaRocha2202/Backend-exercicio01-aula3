export class Funcionario {
    public nome: string;
    private idFuncionario: number;
    private salarioBase: number;

    constructor(nome: string, id: number, salario: number) {
        this.nome = nome;
        this.idFuncionario = id;

        if (salario < 820) {
            this.salarioBase = 820;
        } else {
            this.salarioBase = salario;
        }
    }

    public get salario(): number {
        return this.salarioBase;
    }

    public aplicarAumento(percentagem: number): void {
        if (percentagem > 0) {
            this.salarioBase += this.salarioBase * (percentagem / 100);
        }
    }
}