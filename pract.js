//first project foe counting
let countEl =document.getElementById("count-el")
let saveEl = document.getElementById("save-el")

console.log(countEl)
let count = 0
console.log(saveEl)

function increment () {
    count += 1
    countEl.innerText = count
    console.log(count)
}
 
function save() {
    let countstr = count + " - "
    saveEl.textContent += countstr
    console.log(count)
    countEl.innerText = 0
    count = 0

}