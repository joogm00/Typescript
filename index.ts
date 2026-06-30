/*function mensagem(){        
    console.log("Hello world");
} 

mensagem();*/

// TIPOS PRIMITIVOS

let nome = "Joao";   //string
let idade = 20;    //number
let altura = 1.78;    //number
let ativo = true;   //boolean
let vazio = null;   //null
let indefinido = undefined;  //undefined

console.log(nome, typeof(nome) )
console.log(idade, altura, ativo, vazio, indefinido);

//ANY -> Aceita qualquer tipo de dados -> sempre evitar de usar

let qualquer: any;

qualquer = "ola";
qualquer = 20;
qualquer = true;

//UNKNOWN -> Desconhecido -> Tipo seguro para valores desconhecidos

let valor: unknown;

valor = "Typescript";
valor = 120;

if(typeof valor === "string"){
    console.log( valor.toLocaleUpperCase);
}

//ARRAY
let numeros: number[] = [1, 2, 3, 4];

let nomes: string[] = ["Joao", "Lucas", "Flavia", "Ana"];

//TUPLA 
let aluno: [string, number];
aluno = ["Joao", 16];


//OBJETOS 
let pessoa: {
    nome: string;
    idade: number;
    ativo: boolean
}

pessoa = {
    nome: "Joao",
    idade: 16,
    ativo: true,
}

//UNION Types -> Mais de um tipo de dado

let codigo: string | number;
codigo = 123;
codigo = "ABC-abc";

//LITERAL TYPES -> Apenas valores especificos 

let statusUs: "Ativo" | "Inativo" ;

statusUs = "Ativo";

//TYPE Alias

type Produto = {
    nome: String;
    preco: number;
}

const mouse: Produto = {
    nome: "Mouse Gamer",
    preco: 150,
}

//INTERFACE -> Contrato inquebravel 
interface Cliente {
    nome: string,
    email: string,
}

const cliente: Cliente = {
    nome: "Joao",
    email: "joogm.00@gmail.com",
}

//ENUM

enum Cor {Vermelho, Verde, Azul, Amarelo}

let corFav: Cor = Cor.Azul;

//ENUM de String

enum Perfil{ ADMIN = "Administrador", USER = "Usuario"}

let perfil: Perfil.ADMIN;