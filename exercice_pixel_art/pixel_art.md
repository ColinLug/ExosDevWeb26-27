# Page pour du Pixel Art
Dans cet exercice nous allons essayer pas à pas de créer un mini logiciel pour faire du pixel art. De façon très basique, pour faire du _pixel art_ il suffit "simplement" d'une grille de cases qui peuvent se colorier quand on clique dessus. Attention les dessins disparaissent si vous rechargez votre page :'(
## Étape 1 : un pixel
Nous pouvons commencer par créer un pauvre pixel tout seul qui constituera la base de notre logiciel. Ce sera un `div` auquel on changera la couleur de fond.
Ajoutez lui une classe "pixel" et un écouteur d'évènement qui changera sa couleur de fond en noir au click.
Changez également son `innerHTML` en "`&nbsp;`".

## Étape 2 : une grille de pixel
Créons maintenant une grille de pixels, par exemple de 16x16. Testez que vos pixels fonctionnent correctement en dessinant une fleur.

## Étape 3 : une barre d'outils
Créez 2 `div` avec la classe "container" qui serviront pour le premier à contenir la barre d'outils et pour le second la grille de pixels.\
Dans la barre d'outils ajoutez 6 `input`, un de type `color`, 3 autres de type `button` et 2 derniers de type `number`.\
Ils serviront, respectivement, à : changer la couleur de dessin, télécharger l'image, télécharger un fichier texte correspondant à l'image, à tout effacer, et les 2 derniers à définir la taille de la grille.\
Nous ajouterons au fur et à mesure ces fonctionnalités.

## Étape 4 : changer la couleur
Faites en sorte de récupérer la `value` de l'`<input type="color">` et de changer votre code pour que le `click` sur un pixel change la couleur de fond non plus en noir mais en la couleur récupérée

## Étape 5 : une gomme
Rajoutez un écouteur d'évènement de click droit (`contextmenu`) aux pixels qui réinitialise la couleur de fond du pixel.\
Vous pourriez ajouter un `.preventDefault()` pour ne pas avoir le comportement par défaut du click droit.\
Nous avons maintenant le click gauche qui dessine et le click droit qui efface !

## Étape 6 : garder une trace du dessin
Créez une variable tout en haut de votre script et initialisez la à un tableau vide. Nous voulons que notre variable contienne une représentation en matrice de notre image. Par exemple : 
```
[
    ["#000", "#000", "#000"],
    ["rgba(0,0,0,0)", "#000", "rgba(0,0,0,0)"],
    ["rgba(0,0,0,0)", "#000", "rgba(0,0,0,0)"],
]
```
Serait la valeur de notre variable si on avait dessiné un "T" sur une grille de 3x3. (rgba(0,0,0,0) est un pixel de couleur noir entièrement transparent, soit un pixel sans couler, #000 représente le code hex de la couleur noire).\
Pour ce faire, lors de la création de la grille, faites en sorte de créer un double tableau de la même taille contenant des `"rgba(0,0,0,0)"` à tous les emplacements/pixels. N'oubliez pas également de changer la valeur du tableau correspondante lors d'un dessin sur la grille.

## Étape 7 : système de sauvegarde
Ajoutez un écouteur d'évènement `click` à un bouton qui déclenchera la fonction ci-dessous en changeant en la variable correspondante dans votre script à `le_double_tableau`. Cette fonction permet de télécharger le double tableau dans un fichier texte
```
function exportArray(){
    const link = document.createElement("a");
    link.download = "mon_dessin.txt";
    link.href = "data:text/plain,"+ encodeURIComponent(JSON.stringify(le_double_tableau))
    link.click();
}
```
Créez maintenant une fonction nommée `importArray` qui prend un double tableau en paramètre. La fonction devra passer sur chacun des éléments (qui sont ici des couleurs) du tableau et changer la couleur de fond des pixels correspondant en l'élément du tableau mentionné.\
Ces deux fonctions permettent de sauvegarder un travail pas fini et de le réimporter plus tard.

## Étape 8 : télécharger l'image correspondante
--EN TRAVAUX--
Ajoutez un écouteur d'évènement à un bouton et ajoutez-lui cette fonction pour télécharger l'image.
```
function exportImage() {
    const PIXEL = 16
    const totalWidth = le_double_tableau[0].length
    const totalHeight = le_double_tableau.length

    let canvas = document.createElement("canvas")
    canvas.width = totalWidth * PIXEL
    canvas.height = totalHeight * PIXEL
    let ctx = canvas.getContext("2d")

    ctx.fillStyle = "rgba(0,0,0,0)"
    ctx.fillRect(0, 0, canvas.width, canvas.height)


    le_double_tableau.forEach((row, y) => {
        row.forEach((color, x) => {
            if (color && color !== "rgba(0,0,0,0)") {
                ctx.fillStyle = color
                ctx.fillRect(x * PIXEL, y * PIXEL, PIXEL, PIXEL)
            }
        })
    });

    const link = document.createElement("a");
    link.download = "mon_image_pixel_art.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
}
```