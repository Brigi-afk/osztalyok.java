export function megjelenit(obj=(kep, nev), szuloElem) {
    let kod=`
    <div class="kartya">
            <img src="${obj.kep}" alt="${obj.nev} Bill">
            <p>${obj.nev}</p>
        </div>
    `
    szuloElem.innerHTML=kod
}

/*a faszit kedvencnek akarom jelölni
időpontot foglalni megbeszélésre
kiválasztani a ruhatárast*/