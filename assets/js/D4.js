/* ESERCIZIO 1
 Scrivi una funzione di nome "area", che riceve due parametri (l1, l2) e calcola l'area del rettangolo associato.
*/
function area(l1, l2) {
  return l1 * l2;
}

console.log(area(3, 4));

/* ESERCIZIO 2
 Scrivi una funzione di nome "crazySum", che riceve due numeri interi come parametri.
 La funzione deve ritornare la somma dei due parametri, ma se il valore dei due parametri è il medesimo deve invece tornare
 la loro somma moltiplicata per tre.
*/

function crazySum(numb1, numb2) {
  if (numb1 === numb2) {
    return (numb1 + numb2) * 3;
  }
  return numb1 + numb2;
}

console.log(crazySum(5, 6));
console.log(crazySum(6, 6));
/* ESERCIZIO 3
 Scrivi una funzione di nome "crazyDiff" che calcola la differenza assoluta tra un numero fornito come parametro e 19.
 Deve inoltre tornare la differenza assoluta moltiplicata per tre qualora il numero fornito sia maggiore di 19.
*/
function crazyDiff(numb1) {
  if (numb1 > 19) {
    return Math.abs(numb1 - 19) * 3;
  }
  return Math.abs(numb1 - 19);
}

console.log(crazyDiff(3));
console.log(crazyDiff(-10));
console.log(crazyDiff(-90));
console.log(crazyDiff(70));

/* ESERCIZIO 4
 Scrivi una funzione di nome "boundary" che accetta un numero intero n come parametro, e ritorna true se n è compreso tra 20 e 100 (incluso) oppure
 se n è uguale a 400.
*/

function boundary(numb1) {
  if ((numb1 > 20 && numb1 <= 100) || numb1 === 400) return "true";
}

console.log(boundary(50));
console.log(boundary(400));
/* ESERCIZIO 5
 Scrivi una funzione di nome "epify" che accetta una stringa come parametro.
 La funzione deve aggiungere la parola "EPICODE" all'inizio della stringa fornita, ma se la stringa fornita comincia già con "EPICODE" allora deve
 ritornare la stringa originale senza alterarla.
*/

function epify(string) {
  if (string.toLowerCase().startsWith("epicode")) {
    return string;
  }
  return "EPICODE" + string;
}

console.log(epify("is a good place"));
console.log(epify("EPICODE is a good place"));
console.log(epify("epicode is a good place"));

/* ESERCIZIO 6
 Scrivi una funzione di nome "check3and7" che accetta un numero positivo come parametro. La funzione deve controllare che il parametro sia un multiplo
 di 3 o di 7. (Suggerimento: usa l'operatore modulo)
*/

function check3and7(numb1) {
  if (numb1 % 3 === 0) {
    return "multiplo di 3";
  } else if (numb1 % 7 === 0) {
    return "multiplo di 7";
  }
}

console.log(check3and7(9));
console.log(check3and7(49));
console.log(check3and7(58));

/* ESERCIZIO 7
 Scrivi una funzione di nome "reverseString", il cui scopo è invertire una stringa fornita come parametro (es. "EPICODE" --> "EDOCIPE")
*/
function reverseString(string) {
  let reversed = "";
  for (i = string.length - 1; i >= 0; i--) {
    reversed += string[i];
  }
  return reversed;
}

console.log(reverseString("EPICODE"));
console.log(reverseString("SUPERCALIFRAGILISTICHESPIRALIDOSO"));
/* ESERCIZIO 8
 Scrivi una funzione di nome "upperFirst", che riceve come parametro una stringa formata da diverse parole.
 La funzione deve rendere maiuscola la prima lettera di ogni parola contenuta nella stringa.
*/

/*function upperFirst(string) {
    string-=.startsWith(string)
    return string
    
}

console.log(reverseString("proviamo a vedere"));

/* ESERCIZIO 9
 Scrivi una funzione di nome "cutString", che riceve come parametro una stringa. La funzione deve creare una nuova stringa senza il primo e l'ultimo carattere
 della stringa originale.
*/

function cutString() {}

/* ESERCIZIO 10
 Scrivi una funzione di nome "giveMeRandom", che accetta come parametro un numero n e ritorna un'array contenente n numeri casuali inclusi tra 0 e 10.
*/

function giveMeRandom() {}
