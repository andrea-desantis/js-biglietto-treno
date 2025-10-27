// Il programma dovrà chiedere all'utente il numero di chilometri 
// che vuole percorrere e l'età del passeggero (attraverso il prompt).
// Sulla base di queste informazioni dovrà calcolare 
// il prezzo totale del viaggio, secondo queste regole:
// il prezzo del biglietto è definito in base ai km (0.21 € al km) 
// va applicato uno sconto del 20% per i minorenni
// va applicato uno sconto del 40% per gli over 65.
// L'output del prezzo finale va stampato in forma umana 
// (con massimo due decimali, per indicare centesimi sul prezzo). 
// Questo richiederà un minimo di ricerca.



// dati ed inizializazzioni
let kmVoluti = prompt("inserisci i Kilometri che desideri viaggiare") ;
let eta = prompt("inserisci la tua età") ; 
let prezzoTot = 0 ;
let prezzoPerKm = 0.21 * kmVoluti ;



    // se l eta supera i 65 anni
if (eta >= 65){
       
    prezzoTot = prezzoPerKm / 100 * 60;
    console.log(prezzoTot.toFixed(2) + ' euro');
}
// se l eta è inferiore ai 18 anni 
else if(eta < 18){
    prezzoTot = prezzoPerKm / 100 * 80;
    console.log(prezzoTot.toFixed(2) + ' euro');
}
// in qualsiasi altro caso
else {
console.log(prezzoPerKm.toFixed(2))
}


