let random=Math.random()
let a=prompt("Enter first number")
let b=prompt("Enter calculation operation")
let c=prompt("Enter secound number")
let obj = {
    "+":"-",
    "-":"*",
    "*":"/",
    "/":"+"
}
console.log(random)
if (random>0.1){
    console.log(`The result is ${a}${b}${c} `)
    alert(`the correct result is ${eval(`${a}${b}${c}`)}`)
}
else{
    b=obj[b]
    console.log(`The result is an error ${a}${b}${c}`)
    alert(`the correct result is ${eval(`${a}${b}${c}`)}`)

}