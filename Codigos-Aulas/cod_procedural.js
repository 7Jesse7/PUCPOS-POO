//-------------
// Programação Procedural 
//-------------

// cód 1
let numero1 = 10;
let numero2 = 20;

function add (n1, n2) {
    return n1 + n2;
}

let z = add(numero1, numero2);
console.log(z);

// cód 2
let hrExtra = 100;
let qtHrs = 20;
let salarioFixo = 500;

function calculaSalario(hrExtra, qtHrs) {
    return salarioFixo + (hrExtra * qtHrs);
}

let total = calculaSalario(hrExtra, qtHrs);
console.log('R$ '+ total);