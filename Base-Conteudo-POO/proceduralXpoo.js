//-------------
// Programação Procedural/Estruturada transformada em POO
//-------------

// Cód. procedural
let numero1 = 10;
let numero2 = 20;

function add (n1, n2) {
    return n1 + n2;
}

let z = add(numero1, numero2);
console.log(z);

// Mesmo cód Orientado a Objeto
const calculadora = {
    num1: 10,
    num2: 20,
    soma: function() { 
        return this.num1 + this.num2;
    }
};
console.log(calculadora.soma());

// Cód. procedural
let hrExtra = 100;
let qtHrs = 20;
let salarioFixo = 500;

function calculaSalario(hrExtra, qtHrs) {
    return salarioFixo + (hrExtra * qtHrs);
}

let total = calculaSalario(hrExtra, qtHrs);
console.log('R$ '+ total);

// Mesmo cód Orientado a Objeto
// Aqui há o conceito de encapsulamento também
const empregado = {
    horaExtra: 100,
    qtdadeHrs: 20,
    rendimentoFixo: 500,
    calculaRenda: function () {
        return this.rendimentoFixo + 
        (this.horaExtra * this.qtdadeHrs);
    }
};

console.log('R$ '+ empregado.calculaRenda());

