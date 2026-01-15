function indovina() {
    for (let i = 0; i < paroleDaIndovinare.length; i++) {
        if (parola == paroleDaIndovinare[n]) return true;
        return false;
    }
}

let paroleDaIndovinare = ["programma", "tastiera", "mouse", "gatto", "cane"];
let parola = prompt("inserisci una parola per provare a indovinare ");
let n = Math.floor(Math.random()*paroleDaIndovinare.length);

let indovinato=indovina();
if (indovinato==true) document.getElementById("indovina").innerText = "hai indovinato! la parola era \n "+ parola;
else {
    document.getElementById("indovina").innerText = "non hai indovinato";
    let riprova = prompt("non hai indovinato, vuoi riprovare? (si/no)");

    while (riprova=="si") {
            parola = prompt("inserisci una parola per provare a indovinare ");
            indovinato=indovina()
            if (indovinato==true) {
                document.getElementById("indovina").innerText = "hai indovinato! la parola era \n "+ parola;
                break;
            }
            else riprova = prompt("non hai indovinato, vuoi riprovare? (si/no) ")
    }
    if(indovinato==false) document.getElementById("indovina").innerText = "non hai indovinato, la parola era "+ paroleDaIndovinare[n];
    
}


