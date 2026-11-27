import readline from 'readline-sync';
import { Funcionario } from './models/Funcionario.js';

const nomeInput: string = readline.question("Nome: ");
const idInput: number = readline.questionInt("ID: ");
const salarioInput: number = readline.questionFloat("Salario inicial: ");

const funcionario = new Funcionario(nomeInput, idInput, salarioInput);

console.log("Salario inicial: €" + funcionario.salario);

const aumento: number = readline.questionFloat("Porcentagem de aumento: ");

funcionario.aplicarAumento(aumento);

console.log("Salario final: €" + funcionario.salario);