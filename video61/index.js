let random = Math.random()
let a = prompt("Enter first number")
let c = prompt("Enter the operation to be performed")
let b = prompt("Enter secound number")
let obj ={
    "+":"-",
    "*":"+",
    "-":"/",
    "/":"*"
}
console.log("the random value of math.random is ",random)
console.log()
if (random>0.1) {
    console.log(`The result is ${eval(`${a}${c}${b}`)}`)
}
else {
    c=obj[c]
    alert(`The result is ${eval(`${a}${c}${b}`)}`)
}