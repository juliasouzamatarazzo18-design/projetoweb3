// Método de limpeza e validação
const email = "     fiap@email.com     ";
const emailLimpo = email.trim(); //remove espaços (Inicio e fim)
console.log(emailLimpo);

// Validar: Verifica se o domínio é válido
if(emailLimpo.includes("@")){
    console.log("email válido")
}else{
    console.log("email inválido")
}

// Métodos de transformação de texto (split, tolowCase, Join)

const tituloArtigo = "Aprendendo Javascript RAIZ DEV";
//DEIXA O TEXTO EM MAIÚSCULO OU MINÚSCULO: toLowCase
const texto1 = tituloArtigo.toLowerCase();
console.log(texto1);
//transforma um texto em array ou seja em uma lista
const texto2 = tituloArtigo.split(" ");
console.log(texto2);
//o join faz o interso, ele junta tudo em uma única string
const texto3 = texto2.join("");
console.log(texto3);

//método tofixed
const precoProduto=199.99;
const desconto=0.15; //15%
const precoFinal = precoProduto * (1 - desconto);
console.log(precoFinal);
console.log(`R$ ${precoFinal.toFixed(2)}`);