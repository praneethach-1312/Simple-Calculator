const display= document.getElementById("display");
console.log(display);
const buttons = document.querySelectorAll(".buttons button");
let expression="";
buttons.forEach((button) => {
    button.addEventListener("click",() => {
        const value = button.textContent;
        console.log(value);
        if(value === "AC"){
            expression="";
            display.value = "";
        }
        else if(value==="DE"){
            expression = expression.slice(0,-1);
            display.value = expression;
        }
        else if(value==="="){
            try{
                expression = eval(
                    expression
                     .replace("×","*")
                     .replace("÷","/")
                ).toString();
                display.value = expression;
            }catch{
                display.value = "Error";
                expression = "";
            }
       }
       else{
        console.log(expression);
        expression += value;
        console.log(expression);
        display.value = expression;
       }
    });
});
