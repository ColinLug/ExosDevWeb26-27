// Dans cet exercice, le but sera que vous expliquiez les fonctions données
// en annotant avec des commentaires chaque étapes de la fonction.
// Aussi, renommez les fonctions, les paramètres et si nécessaire les 
// variables avec un nom qui vous semble approprié.

// À titre d'exemple :

function uneFonction(param1, param2){
    let var1 = param1 + param2
    return var1
}

// Pourrait devenir :

/**
 * La fonction prend en paramètres 2 nombres et retourne leur somme
 * @param {Number} premier_nombre - Le premier nombre
 * @param {Number} deuxieme_nombre - Le deuxième nombre
 * @returns {Number} La somme entre les 2 nombres
 */
function additionnerDeuxNombres(premier_nombre, deuxieme_nombre){
    // Création d'une variable somme et initialisation à la valeur de l'addition des deux paramètres
    let somme = premier_nombre + deuxieme_nombre
    // Retour de la valeur contenue dans somme
    return somme
}

// N'hésitez pas à appeler les fonctions avec des valeurs diverses afin de mieux comprendre ce qu'elles font.
// À vous de commenter à présent !

function fonction1(param1){
    let var1 = "Salut " + param1 + " !"
    console.log(var1)
}

function fonction2(param1, param2){
    let var1 = Math.ceil(Math.random()*(param2-param1) + param1)
    return var1
}

function fonction3(param1, param2){
    for(let i=0; i<param1; i++){
        let var1 = document.createElement("p")
        var1.innerHTML = param2
        document.body.appendChild(var1)
    }
}

function fonction4(){
    let var1 = document.body.querySelectorAll("p")
    let var2 = false

    for(let i = 0; i < var1.length; i++){
        if(var1[i].innerHTML.length > 50){
            var1[i].style.backgroundColor = "pink"
            var2 = true
        }else{
            var1[i].style.backgroundColor = "lightblue"
        }
    }
    return var2
}

function fonction5(param1, param2, param3){
    let var1 = []
    let var2 = []
    param1.forEach((el) => {
        if(typeof el=="number"){
            if(el > param2){
                console.log(`${el} plus grand que ${param2}`)
                var1.push(el)
            }else{
                console.log(`${el} plus petit ou égal à ${param2}`)
                var2.push(el)
            }
        }
    });
    if(param3){
        return [var1, var2]
    }else{
        return var1
    }
}

function fonction6(param1) {
  let var1 = 0;
  param1.forEach( ( val ) => {
    var1 += val;
  });
  
  return var1 / param1.length;
}

function fonction7(param1) {
  return param1 % 2 === 0;
};

function fonction8(param1){
    let var1 = document.createElement("a")
    var1.href = param1
    let var2 = document.createElement("img")
    var2.src = param1
    var1.appendChild(var2)
    document.body.appendChild(var1)
}

function fonction9(param1, param2){
    if(param2){
        let var1 = document.body.querySelector(param1)
        var1.addEventListener("click",()=>{
            document.body.removeChild(var1)
        })
    }else{
        let var1 = document.getElementById(param1)
        var1.addEventListener("click",()=>{
            document.body.removeChild(var1)
        })
    }
}

function fonction10(param1){
    let var1 = ['♠', '♥', '♦', '♣']
    let var2 = []
    let var3 = 2
    if(param1){
        var3 = 6
    }
    var1.forEach((el)=>{
        for(let i = var3; i<=14; i++){
            var2.push(i+el)
        }
    })
    return var2
}