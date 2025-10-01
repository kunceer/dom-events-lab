//Pseudocode 

//1. click a number -> show number on display
//2. click an operator -> save number & that operation, clear display
//3. click equals -> do the calculation, show result
//4. click clear -> resets everything



/*-------------------------------- Variables --------------------------------*/

let firstValue = null;
let secondValue = null;
let operation = null;


/*------------------------ Cached Element References ------------------------*/
let numbers = document.querySelectorAll(".number")
let operationButton = document.querySelectorAll(".operator")
let display = document.querySelector(".display")
let equalsButton = document.querySelector(".equals")
let clearButton = document.querySelector(".operator:nth-child(1)")

//console.log(display)
display.innerText = 0

/*-------------------------------- Functions --------------------------------*/
//basic math functions
const add = (a, b) => a + b
const subtract = (a, b) => a - b
const multiply = (a, b) => a * b
const divide = (a, b) => a /b

//Display Calculation Results
const renderCalculation = () => {
    let total;
    if (operation === "+") total = add(firstValue, secondValue);
    if (operation === "-") total = subtract(firstValue, secondValue)
    if (operation === "*") total = multiply(firstValue, secondValue)
    if (operation === "/") total = divide(firstValue, secondValue)

    console.log('calculating', firstValue, operation, secondValue, "=", total)
    display.innerText = total
}

const handleEqualClick = (e) => {
    secondValue = parseInt(display.innerText);
    console.log("second value Enter", secondValue)
    renderCalculation()

    //reset after calculation
    firstValue = null;
    secondValue = null;
    operation = null;

    console.log("cleared:", firstValue, operation, secondValue)
}

const clear = () => {
    display.innerText = 0
    firstValue = null;
    secondValue = null;
    operation = null;
    console.log("calc cleared")
}

/*----------------------------- Event Listeners -----------------------------*/

numbers.forEach((number) =>{
    number.addEventListener('click', (e) =>{
        if (display.innerText === "0"){
            display.innerText = e.target.innerText
        } else {
            display.innerText += e.target.innerText
        }
        console.log('number clicked:', e.target.innerText)
    })
})

operationButton.forEach((operator) =>{
    operator.addEventListener('click', (e) => {
        firstValue = parseInt(display.innerText);
        operation = e.target.innerText
        display.innerText = ''
        console.log('operator clicked:', e.target.innerText)
    } )
})

equalsButton.addEventListener('click', handleEqualClick )

clearButton.addEventListener("click", clear)