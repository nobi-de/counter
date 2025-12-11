let num = document.getElementById("num");
let counternumber = 1;

function add() {
    ++counternumber;
    console.log(counternumber);
    num.innerHTML = counternumber
}

function reset() {
    counternumber = 0;
    console.log(counternumber);
    num.innerHTML = counternumber
}

function minus() {
    if (counternumber > 0) {
--counternumber;
    console.log(counternumber);
    num.innerHTML = counternumber
    }
}

