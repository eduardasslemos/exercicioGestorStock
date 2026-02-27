import promptSync from "prompt-sync";

const prompt = promptSync();
let op: number;
let itens: string[] = [];
let item: string;

do{
    console.log("1. Adicionar item; 2. Listar itens; 3. Remover item; 0. Sair");
    op = Number(prompt("Escolha: "));
    switch(op){
        case 1:
            item = prompt("Qual item deseja adicionar? ");
            itens.push(item);
            break;
        case 2:
            console.log(itens);
            break;
        case 3:
            item = prompt("Qual item deseja remover? ");
            itens.splice((itens.indexOf(item)),1);
            break;
        case 0:
            console.log("Ate mais");
            break;
        default:
            console.log("Digite um numero entre 0 a 3");
    }
}while(op != 0);