let numeros;
let num1;
let num2;


let ans;
const answers = [];

function sumar(num1, num2) {
    return Number(num1) + Number(num2);
}
function restar(num1, num2) {
    return num1 - num2;
}
function multiplicar(num1, num2) {
    return num1 * num2;
}
function dividir(num1, num2) {
    if (num2 === 0) {
        return "Error"
    }
    else {
        return num1 / num2
    }
}

function numKeys(num) {
    numeros += num.getAttribute("data-value")
    display.innerHTML = numeros;
}

function borrarTodo() {
    num1 = "";
    num2 = "";
    simbolo = null
    numeros = "";
    display.innerHTML = numeros;
}

function guardarHistorial(){
    if (ans != null) {
        answers.push(ans);
    }
}
function answer(){
    if(ans != null){
    numeros = "";
    numeros += ans;
    display.innerHTML = numeros;}
}

function borrar() {
    numeros = numeros.slice(0, -1);
    display.innerHTML = numeros;
}

const suma = document.getElementById("suma");
const resta = document.getElementById("resta");
const multiplicacion = document.getElementById("multiplicacion");
const division = document.getElementById("division");
const igual = document.getElementById("igual");
const display = document.getElementById("display");


console.log(numeros)

suma?.addEventListener("click", () => {
    if (!(numeros.includes("+"))) {
        num1 = numeros
        numeros = ""
        simbolo = "+"
    }
});
resta?.addEventListener("click", () => {
    if (!(numeros.includes("-"))) {
        num1 = numeros
        numeros = ""
        simbolo = "-"
    }
});
multiplicacion?.addEventListener("click", () => {
    if (!(numeros.includes("x"))) {
        num1 = numeros
        numeros = ""
        simbolo = "x"
    }
});
division?.addEventListener("click", () => {
    if (!(numeros.includes("-"))) {
        num1 = numeros
        numeros = ""
        simbolo = "%"
    }
});

igual?.addEventListener("click", () => {
    num2 = numeros
    if (num1 != null && num2 != null) {
        switch (simbolo) {
            case "+":
                numeros = sumar(num1, num2)
                break;
            case "-":
                numeros = restar(num1, num2)
                break;
            case "x":
                numeros = multiplicar(num1, num2)
                break;
            case "%":
                if(dividir(num1, num2) === "Error"){
                    display.innerHTML = "Error"
                }else{
                numeros = dividir(num1, num2)}
                break;
        }
        ans = numeros;
        display.innerHTML = numeros;
    }
});