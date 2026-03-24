export default class Faszi{
    /*új osztály ami megjeleníti a faszi adatait és hozzárendelünk valamilyen 
    viselkedést egységbe zárjuk és a hozzájuk tartozó adatokat - adattag
    viselkedés - cselekvés - tagfüggvények*/

    /*adattag lehet privát, vagy publikus*/
    #obj={}
    constructor(obj=(kep, nev), szuloElem){
        /*this.kep=obj.kep
        this.nev=obj.nev*/
        this.#obj=obj; /*publikus*/
        this.szuloElem=szuloElem; /*publikus*/
        this.megjelenit();

        this.buttonElem=document.querySelector(".kartya:last-child button")
        console.log(this.buttonElem)
        this.buttonElem.addEventListener("click", function (event) {
            console.log(event.target)
        })
    }

    megjelenit() {
        /*az osztály tagfüggvénye az osztály adattagjain dolgozik*/
    let kod=`
    <div class="kartya">
            <img src="${this.#obj.kep}" alt="${this.#obj.nev} Bill">
            <p>${this.#obj.nev}</p>
            <button>Kedvenc ${this.#obj.nev}</button>
        </div>
    `;
    this.szuloElem.innerHTML+=kod;
}

getObj(){
    /*getter a privát adattagot adja vissza*/
    return this.#obj;
}

setObj(ertek){
    if (ertek === "oltott")
        this.#obj.oltott=true;
    else if(ertek === "nem oltott") this.#obj.oltott=false
    else console.log("nem megfelelő az érték")
}
}

