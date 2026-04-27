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

// DOM (DOCUMENT OBJECT MODEL) MODELO DE DOCUMENTO
// PERMITE O JAVASCRPT CONVERSAR COM O NAVEGADOR
// PARA MANIPULAR O HTML E CSS.
const titulo = document.getElementById("titulo");
titulo.innerText = "Dom transformando o texto";
titulo.style.color="blue";

const produtos =[
    {nome:"Teclado Gamer", preco:200, emPromocao:true},
    {nome:"Mouse Gamer", preco:150, emPromocao:false},
    {nome:"Monitor", preco:1300, emPromocao:true},
    {nome:"Pad Mouse", preco:50, emPromocao:false},
];
console.log(produtos);
const container=document.getElementById("list-produtos");

function produtosCard(lista){
    const htmlProdutos= lista.map(item =>`
        <div class=card>
            <h3>${item.nome}</h3>
            <p>Preço R$ ${item.preco}</p>
            ${item.emPromocao ? '<span>Promoção</span>':''}
        </div> 
        `).join("");//transforma o array em uma unica string

        container.innerHTML=htmlProdutos;
}
produtosCard(produtos)