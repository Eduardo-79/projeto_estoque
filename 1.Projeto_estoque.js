    const readline = require('readline-sync');

console.log('\n>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>');
console.log('\n      BEM VINDO AO CONTROLE DE ESTOQUE DE PEÇAS!!!!!! ');
console.log('\n<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<');

let estoque = parseInt(readline.question('\ndigite a quantidade de pecas em estoque:'));
if (estoque <= 0){
    console.log('DIGITE UM VALOR VÁLIDO!!!!!!');
    }

while (true){
    console.log('\n1 - ENTRADA DE PEÇAS');
    console.log('\n2 - SAÍDA DE PEÇAS');
    console.log('\n0 - SAIR DO PROGRAMA');
    let op = parseInt(readline.question('\ndigite uma opcao:'));

    if (op !== 1 && op !== 2 && op!== 0){
        console.log("POR FAVOR, DIGITE UMA OPÇÃO VÁLIDA!!!!!");
    }  
    if (op === 1){
        console.log('adicionar peças');
        let qtd = parseInt(readline.question('digite a quantidade de pecas:'));
        if (qtd <= 0)
            console.log('VALOR NÃO PODE SER MENOR OU IGUAL A ZERO !!!!!');
            console.log('\nVOCE TEM', estoque += qtd, 'PEÇAS NO ESTOQUE');   
        }
    if (op === 2){
        console.log('retirar  peças');
        console.log('estoque:', estoque);
        
        let qtd = parseInt(readline.question('digite a quantidade de pecas:'));
        if (qtd > estoque)
            console.log('QUANTIDADE INSUFICIENTE. TENTE NOVAMENTE!!!!!');
            else
                console.log('\nVOCE TEM', estoque -= qtd, 'PEÇA(S) NO ESTOQUE');  
        }
    if (op === 0){
        console.log('VC SAIU DO PROGRAMA!');
        break;   
    }
}          
console.log('OBRIGADO E VOLTE SEMPRE!!!!!!!');
    



