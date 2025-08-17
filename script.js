const display = document.getElementById("display");

function appendtodisplay(input){
display.value += input
}
function ClearDisplay(){
const empty = "";
display.value = empty;
}
function calculate(){
display.value = eval(display.value)
}
