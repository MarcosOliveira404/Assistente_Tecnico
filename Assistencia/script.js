// ======================================================
// TechAssist
// Script.js - Parte 01
// Inicialização e Banco de Dados
// ======================================================


// ======================================================
// ELEMENTOS HTML
// ======================================================

const input = document.getElementById("searchInput");

const searchButton = document.getElementById("searchButton");

const suggestions = document.getElementById("suggestions");

const problemList = document.getElementById("problemList");

const resultCard = document.getElementById("resultCard");

const darkModeButton = document.getElementById("darkMode");



// ======================================================
// VERIFICAÇÃO DOS ELEMENTOS
// ======================================================

console.log("Elementos:");

console.log({

input,

searchButton,

suggestions,

problemList,

resultCard,

darkModeButton

});




// ======================================================
// BANCO DE DADOS
// ======================================================


let banco = [

...(typeof hardware !== "undefined" ? hardware : []),

...(typeof windows !== "undefined" ? windows : []),

...(typeof internet !== "undefined" ? internet : []),

...(typeof drivers !== "undefined" ? drivers : []),

...(typeof bios !== "undefined" ? bios : []),

...(typeof software !== "undefined" ? software : []),

...(typeof seguranca !== "undefined" ? seguranca : []),

...(typeof impressoras !== "undefined" ? impressoras : [])

];



console.log(
"Banco carregado:",
banco.length
);




// ======================================================
// ADICIONAR CATEGORIA AUTOMATICAMENTE
// ======================================================


function prepararCategorias(){


banco.forEach(item=>{


    if(item.categoria){

        return;

    }



    if(typeof hardware !== "undefined" &&
       hardware.includes(item)){


        item.categoria="hardware";


    }


    else if(typeof windows !== "undefined" &&
            windows.includes(item)){


        item.categoria="windows";


    }


    else if(typeof internet !== "undefined" &&
            internet.includes(item)){


        item.categoria="internet";


    }


    else if(typeof drivers !== "undefined" &&
            drivers.includes(item)){


        item.categoria="drivers";


    }


    else if(typeof bios !== "undefined" &&
            bios.includes(item)){


        item.categoria="bios";


    }


    else if(typeof software !== "undefined" &&
            software.includes(item)){


        item.categoria="software";


    }


    else if(typeof seguranca !== "undefined" &&
            seguranca.includes(item)){


        item.categoria="seguranca";


    }


    else if(typeof impressoras !== "undefined" &&
            impressoras.includes(item)){


        item.categoria="impressoras";


    }



});



console.log("Categorias preparadas");


console.table(

banco.map(item=>({

titulo:item.titulo,

categoria:item.categoria

}))

);


}




prepararCategorias();




// ======================================================
// BUSCAR POR CATEGORIA
// ======================================================


function buscarPorCategoria(categoria){


return banco.filter(item=>

item.categoria === categoria

);


}



// ======================================================
// EVENTO DAS CATEGORIAS
// ======================================================


document
.querySelectorAll(".category")
.forEach(card=>{


card.addEventListener("click",()=>{


const categoria =
card.dataset.category;



console.log(
"Categoria clicada:",
categoria
);



const problemas =
buscarPorCategoria(categoria);



console.log(
"Problemas encontrados:",
problemas
);



listarCategoria(categoria);



});



});




// ======================================================
// FIM PARTE 01
// ======================================================



















































































// ======================================================
// TechAssist
// Script.js - Parte 02
// Pesquisa, Sugestões e Eventos
// ======================================================



// ======================================================
// PESQUISA PRINCIPAL
// ======================================================


function pesquisar(){


    const texto = input.value
        .toLowerCase()
        .trim();



    if(texto === ""){


        limparResultado();

        return;

    }



    const resultado = banco.find(item=>{


        const titulo =
        item.titulo.toLowerCase();



        if(titulo.includes(texto)){


            return true;


        }



        if(item.palavras){


            return item.palavras.some(palavra=>


                palavra
                .toLowerCase()
                .includes(texto)


            );


        }



        return false;


    });




    if(resultado){


        mostrarResultado(resultado);



    }else{


        mostrarErro();


    }


}





// ======================================================
// LIMPAR RESULTADO
// ======================================================


function limparResultado(){



    resultCard.innerHTML=`


        <div class="empty">


            <i class="fa-solid fa-magnifying-glass"></i>



            <p>

                Digite um problema
                ou escolha uma categoria.

            </p>


        </div>


    `;


}






// ======================================================
// ERRO DE PESQUISA
// ======================================================


function mostrarErro(){


    resultCard.innerHTML=`


        <div class="empty">


            <i class="fa-solid fa-circle-exclamation"></i>



            <h3>

                Problema não encontrado

            </h3>



            <p>

                Tente utilizar outras palavras-chave.

            </p>


        </div>


    `;


}






// ======================================================
// SUGESTÕES
// ======================================================


function atualizarSugestoes(){



    const texto =
    input.value
    .toLowerCase()
    .trim();




    if(texto.length < 2){


        suggestions.innerHTML="";

        return;


    }




    const lista = banco.filter(item=>{


        const titulo =
        item.titulo
        .toLowerCase();



        const palavras =
        item.palavras || [];



        return (

            titulo.includes(texto)

            ||

            palavras.some(palavra=>

                palavra
                .toLowerCase()
                .includes(texto)

            )

        );


    });






    suggestions.innerHTML = lista

    .slice(0,8)

    .map(item=>`


        <div 
        class="suggestion"
        data-title="${item.titulo}">


            <i class="fa-solid fa-search"></i>


            ${item.titulo}


        </div>


    `)

    .join("");







    document
    .querySelectorAll(".suggestion")
    .forEach(element=>{


        element.onclick=()=>{


            input.value =
            element.dataset.title;



            suggestions.innerHTML="";



            pesquisar();


        };


    });



}






// ======================================================
// EVENTOS DA PESQUISA
// ======================================================


searchButton.addEventListener(
"click",
()=>{


    pesquisar();


});






input.addEventListener(
"input",
()=>{


    atualizarSugestoes();


});






input.addEventListener(
"keypress",
(e)=>{


    if(e.key==="Enter"){


        pesquisar();


    }


});





// ======================================================
// FIM PARTE 02
// ======================================================










































































// ======================================================
// TechAssist
// Parte 03 - Categorias, Diagnóstico e Tema
// ======================================================



// ======================================================
// LISTAR PROBLEMAS DA CATEGORIA
// ======================================================


function listarCategoria(categoria){


    const lista =
    buscarPorCategoria(categoria);



    console.log(
        "Categoria:",
        categoria
    );


    console.log(
        "Problemas:",
        lista
    );





    if(lista.length === 0){


        problemList.innerHTML = `


            <div class="empty">


                <p>

                    Nenhum problema encontrado.

                </p>


            </div>


        `;


        return;


    }





    problemList.innerHTML = lista.map(problema=>`



        <div 
        class="problem-item"
        data-title="${problema.titulo}">



            <i class="fa-solid fa-circle-dot"></i>



            <span>

                ${problema.titulo}

            </span>



        </div>



    `).join("");







    document
    .querySelectorAll(".problem-item")
    .forEach(item=>{



        item.addEventListener(
        "click",
        ()=>{


            const titulo =
            item.dataset.title;



            const problema =
            banco.find(p=>

                p.titulo === titulo

            );



            if(problema){


                mostrarResultado(problema);


            }



        });


    });



}








// ======================================================
// MOSTRAR DIAGNÓSTICO
// ======================================================


function mostrarResultado(problema){



resultCard.innerHTML = `


<div class="diagnostic">



<h2>

${problema.titulo}

</h2>



<hr>




<h3>

<i class="fa-solid fa-triangle-exclamation"></i>

Possíveis causas

</h3>



<ul>


${
(problema.causas || [])
.map(causa=>`

<li>

${causa}

</li>

`)
.join("")
}


</ul>





<h3>

<i class="fa-solid fa-screwdriver-wrench"></i>

Soluções recomendadas

</h3>





<ol>


${
(problema.solucoes || [])
.map(solucao=>`

<li>

${solucao}

</li>

`)
.join("")
}



</ol>





<p>


<strong>

Dificuldade:

</strong>


${problema.dificuldade || "Não informado"}



</p>




</div>



`;





resultCard.scrollIntoView({

behavior:"smooth",

block:"start"

});


}







// ======================================================
// MODO ESCURO
// ======================================================


function alternarTema(){


document.body.classList.toggle("dark");



const ativo =
document.body.classList.contains("dark");



localStorage.setItem(
"tema",
ativo
);



}







function carregarTema(){


const tema =
localStorage.getItem("tema");



if(tema === "true"){


document.body.classList.add("dark");


}


}




if(darkModeButton){


darkModeButton.addEventListener(
"click",
alternarTema
);


}








// ======================================================
// FECHAR SUGESTÕES
// ======================================================


document.addEventListener(
"click",
(e)=>{


if(
!e.target.closest(".search-box")
){


suggestions.innerHTML="";


}


});








// ======================================================
// INICIALIZAÇÃO
// ======================================================


window.addEventListener(
"load",
()=>{


carregarTema();



console.log(
"=============================="
);


console.log(
"TechAssist iniciado"
);



console.log(
"Problemas:",
banco.length
);



console.log(
"=============================="
);



});



// ======================================================
// FIM PARTE 03
// ======================================================