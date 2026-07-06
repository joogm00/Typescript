// COMO ENCONTAR O MAIOR NUMERO DE UM ARRAY

/*function maiorNumero(valores: number[]): number{
    let maior = valores[0];

    for(const valor of valores){
        if (valor > maior){
            console.log("Novo maior numero encontrado: ", valor);
            maior = valor;
        }
    }
    return maior;
}

console.log("Maior numero: ", maiorNumero([10, 5, 8, 17, 3, 7, 8, 20, 16]));*/

// Tuplas ->  São arrays com posições fixas e tipos definidos para cada uma das posições 

/*let pessoa: [string, number] = ["Joao", 16];
console.log("Nome:", pessoa[0]);
console.log("Idade:", pessoa[1]);

let produto: [number,string, number] = [1,"Teclado Logitech", 400.0];
console.log("ID:", produto[0]);
console.log("Produto", produto[1]);
console.log("Valor:", produto[2]);

// OBJETOS -> TIPADOS   

type Usuario ={
    nome: string,
    idade: number,
    ativo: boolean,
};

const usuario: Usuario = {
    nome: "Joao",
    idade: 16,
    ativo: true,
};

console.log("Usuario:", usuario);

//PROPRIEDADES OPCIONAIS

type Endereço = {
    rua: string
    numero: number
    complemento?: string   // ? torna a informação como opcional
}

const endereço1: Endereço = {
    rua: "Olegario Maciel",
    numero: 1014,
}

const endereço2: Endereço = {
    rua: "Agenor Maciel",
    numero: 144, 
    complemento: "Predio",
}

console.log("Endereços: ", endereço1, endereço2);

// INTERFACES -> Descreve a estrutura de objetos 

interface Produto{
    id: number,
    nome: string,
    preco: number,
    estoque: boolean,
}

const mouse: Produto = {
    id: 1,
    nome: "Mouse Logitech G8",
    preco: 250.0,
    estoque: true,
}

console.log("Produto: ", mouse);

//EXEMPLO COM INTERFACE

interface ItemCarrinho{
    nome: string,
    preco: number,
    quantidade: number,
}

function calcularTotalCarrinho(itens: ItemCarrinho[]): number{
    let total = 0;

    for(const item of itens){
        const subTotal = item.preco * item.quantidade;
        console.log("Item:", item.nome, "Quatidade:", item.quantidade, "Subtotal:", subTotal);
        total += subTotal;
    }
    return total;
}

const carrinho: ItemCarrinho[] = [
    {nome: "Notebook", preco: 3000, quantidade: 1},
    {nome: "Fone de Ouvido", preco: 300, quantidade: 1},
    {nome: "Carregador portatil", preco: 250, quantidade: 2},
]

console.log("Total do carrinho: ", calcularTotalCarrinho(carrinho));*/

// FUNCOES TIPADAS
// FUNCOES SIMPLES

function somar(n1: number, n2: number){
    return n1 + n2;
}

//FUNCAO COM VALOR PADRAO
// 10% DE DESCONTO PADRAO 
console.log("Resultado: ", somar(12, 15));

function aplicarDesconto(preco: number, desconto: number = 0.1): number {
    return preco - desconto;
}

//ARROW  FUNCTION

const dividir = (a: number, b: number) => {
    return a/b;
}
console.log("Divisão: ", dividir(10, 2));

//Rest Parameters
function somarVarios(...valores: number[]): number {
    let total = 0;

    for(const valor of valores){
        total += valor
    }

    return total;
}

console.log("Soma Total: ", somarVarios(1,2,3,4,5,6,7,8,9,20));