/*jelenítsd meg a kutyat az oldalon
megjelenít metódus*/
import { megjelenit } from "./kartya.js"
import Faszi from "./Faszi.js"


const szexipali = {
    kep:"kepek/bill-skarsgard-body-t.webp",
    nev: "szexipali"
}

const szuloElem=document.querySelector(".tarolo")

const pali=new Faszi(szexipali, szuloElem)

console.log(pali)
pali.megjelenit()

console.log(pali.szuloElem)
console.log(pali.obj) /*privát adattag, kívülről nem elérhető*/
console.log(pali.getObj()) /*getterrel el tudom OLVASNI az értékét*/

const masik = {
    kep:"kepek/alexander.avif",
    nev: "másik pali"
}

const pali2=new Faszi(masik, szuloElem)
pali2.setObj("oltott")

/*ha minden kutya oltást kap, akkor legyen tulajdonsága, hogy oltott*/