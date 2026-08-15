

//change the count-el in the HTML to reflect the new count  
let saveEl = document.getElementById("save-el")
let countEl = document.getElementById("count-el")
console.log(countEl)
let count = 0
 console.log(saveEl)
function increment() {
    count +=  1
    countEl.innerText = count
    console.log(count)
}  
function save() {
    countStr = count + " - "
    saveEl.textContent += countStr
    console.log(count)
    countEl.textContent = 0
    count = 0
}



