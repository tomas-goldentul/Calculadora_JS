let numeros;
let num1;
let num2;
function sumar (num1, num2){
    return num1 + num2;
}
function restar (num1, num2){
    return num1 - num2;
}
function multiplicar (num1, num2){
    return num1 * num2;
}
function dividir (num1, num2){
    if (num2 === 0){
        return "Error"
    }
    else{ 
        return num1 / num2
    }
}


const suma = document.getElementById("suma");
const resta = document.getElementById("resta");
const multiplicacion = document.getElementById("multiplicacion");
const division = document.getElementById("division");
const numKeys = document.querySelectorAll("num-key");
const igual = document.getElementById("igual");
const borrar = document.getElementById("borrar");



numKeys?.addEventListener("click", () => {
                numeros += key.getAttribute("data-value")
            });
            if(!(numeros.includes("+")||numeros.includes("-")||numeros.includes("x")||numeros.includes("%"))){
suma?.addEventListener("click", () => {
                num1 = numeros
                numeros = ""
                simbolo = "+"
            });
resta?.addEventListener("click", () => {
                num1 = numeros
                numeros = ""
                simbolo = "-"
            });
multiplicacion?.addEventListener("click", () => {
                num1 = numeros
                numeros = ""
                simbolo = "x"
            });
division?.addEventListener("click", () => {
                num1 = numeros
                numeros = ""
                simbolo = "%"
            });}else{
                igual?.addEventListener("click", () => {
                num2 = numeros
                if(num1 != null && num2 != null){
                switch(simbolo){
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
                        numeros = dividir(num1, num2)
                    break;
                }}
            });
            }