// Littéralement un copié-collé
function generer_damier(){
    // itérateur sur les lignes
    for(let i = 0; i<8; i++){

        // itérateur des colonnes
        for(let j = 0; j<8; j++){
            
            // Créer un nouveau div
            new_div = document.createElement("div")
            // Ajouter le texte à l'intérieur des div
            new_div.innerText = `${i+1}.${j+1}`

            // Appliquer le style "white" sur 1/2 div et "black" sinon
            if((j+i)%2==0){
                new_div.className = "white"
            }else{
                new_div.className = "black"
            }

            // Ajouter le div créé à la page
            document.body.appendChild(new_div)
        }
        // Uniquement dans la boucle itérant sur les lignes, ajouter un retour à la ligne
        new_br = document.createElement('br')
        document.body.appendChild(new_br)
    }
}

// 1.2. Créer le bouton
let new_btn = document.createElement("button")
new_btn.innerText ="Générer un damier"
// ajouter le listener d'évènement click
new_btn.addEventListener("click", ()=>{
    // Appel à la fonction generer_damier()
    generer_damier()
    // Ajout d'un retour à la ligne pour la lisibilité
    document.body.appendChild(document.createElement("br"))
})
//Ajout du bouton à la page
document.body.appendChild(new_btn)
document.body.appendChild(document.createElement("br"))

// 1.3
function generer_tableau(nbr_lignes, nbr_colonnes){
    // itérateur sur les lignes
    for(let i = 0; i<nbr_lignes; i++){

        // itérateur des colonnes
        for(let j = 0; j< nbr_colonnes; j++){
            
            // Créer un nouveau div
            new_div = document.createElement("div")
            // Ajouter le texte à l'intérieur des div
            new_div.innerText = `${i+1}.${j+1}`

            // Appliquer le style "white" sur 1/2 div et "black" sinon
            if((j+i)%2==0){
                new_div.className = "white"
            }else{
                new_div.className = "black"
            }

            // Ajouter le div créé à la page
            document.body.appendChild(new_div)
        }
        // Uniquement dans la boucle itérant sur les lignes, ajouter un retour à la ligne
        new_br = document.createElement('br')
        document.body.appendChild(new_br)
    }
    document.body.appendChild(document.createElement("br"))
}

// 1.4 Créer les 2 inputs "number"
let inp_lignes = document.createElement("input")
inp_lignes.type="number"
inp_lignes.placeholder="Nombres lignes"
inp_lignes.id="nb_lignes"
document.body.appendChild(inp_lignes)

let inp_colonnes = document.createElement("input")
inp_colonnes.type="number"
inp_colonnes.placeholder="Nombres colonnes"
inp_colonnes.id="nb_colonnes"
document.body.appendChild(inp_colonnes)

// Créer le bouton
let new_btn_tab = document.createElement("button")
new_btn_tab.innerText ="Générer un tableau"

// ajouter le listener d'évènement click
new_btn_tab.addEventListener("click", ()=>{
    // Récuperer les valeurs des inputs
    let lignes_voulues = document.getElementById("nb_lignes").value
    let colonnes_voulues = document.getElementById("nb_colonnes").value
    // Appel à la fonction generer_tableau()
    generer_tableau(lignes_voulues, colonnes_voulues)
    // Ajout d'un retour à la ligne pour la lisibilité
    document.body.appendChild(document.createElement("br"))
})
//Ajout du bouton à la page
document.body.appendChild(new_btn_tab)
document.body.appendChild(document.createElement("br"))