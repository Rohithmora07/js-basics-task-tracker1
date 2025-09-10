// Difficulty: very easy


function showTask() {
 const input = document.getElementById("taskInput");
 const output = document.getElementById("output");


 // ── TEACHING-BUG #2 (logic) ──
 output.innerText = input.value;


 // ── TEACHING-BUG #5 (style) ──
 output.style.fontSize = "24px";
}


function makeBold() {
 const output = document.getElementById("output");
 output.innerHTML = "<b>" + output.innerText + "</b>";
}
function makeItalic(){
    const output=document.getElementById("output");
    output.innerHTML="<i>"+output.innerText+"</i>";
}
function tryHTML() {
 const output = document.getElementById("output");
 // This will show how textContent treats HTML tags
 output.textContent = "<b>This is bold</b> and <i>this is italic</i>";
}


function clearTask() {
 const output = document.getElementById("output");
 output.textContent = "";
}

function tryInnerHTML() {
 const output = document.getElementById("output");
 // This will show how innerHTML renders HTML tags
 output.innerHTML = "<b>This is bold</b> and <i>this is italic</i>";
}
