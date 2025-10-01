const inputNum = document.getElementById("inputNum").value.toUpperCase();
const inputSys = document.getElementById("inputSys");
const outputSys = document.getElementById("outputSys");
const outputNum = document.getElementById("outputNum");

const values = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";

let decimalVal = 0;

const inputSysInt = parseInt(inputSys.value);
const outputSysInt = parseInt(outputSys.value);


function checkInput() {
    if (inputNum == "") {
        alert("Input number is empty");
    }
    if (inputSys.value == "") {
        alert("Input system is empty");
    }
    if (outputSys.value == "") {
        alert("Output system is empty");
    }

    if(inputSysInt < 2 || inputSysInt > 36 || outputSysInt < 2 || outputSysInt > 36) {
        alert("System is not between 2 - 36")
    }

    let digitsPassed = 0;

    for(let i = 0; i < inputNum.length;i++) {
        for(let j = 0; j < inputSysInt; j++) {
            if(values.charAt(j) == inputNum.charAt(i)) {
                digitsPassed++;
            }
        }
    }
    if(digitsPassed != inputNum.length) {
        alert("This number is not valid in this numeral system");
    }
}


function convertToDecimal() {
    for(let i = 0; i < inputNum.length; i++) {
        decimalVal += parseInt(values.indexOf(inputNum.charAt(i))) * Math.pow(inputSysInt, inputNum.length - i - 1);
    }
    console.log(decimalVal);

}

function convertFromDecimal() {
    let output = "";
    let reminder = 0;
    let tempDecimalValue = decimalVal;

    while(tempDecimalValue > 0) {
        reminder = tempDecimalValue % outputSysInt;
        tempDecimalValue = Math.floor(tempDecimalValue / outputSysInt);
        output = values.charAt(reminder) + output;
    }

    console.log(output);

    outputNum.value = output;
}


function convert() {
    checkInput();

    convertToDecimal();

    convertFromDecimal();
}