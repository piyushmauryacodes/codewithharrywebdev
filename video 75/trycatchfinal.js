let a = prompt("Enter first number: ")
let b = prompt("Enter secound number: ")
if(isNaN(a) || isNaN(b)){
    console.log("sorry this is not allowed...")
}
else{
    let sum= parseInt(a)+parseInt(b)
try {
    console.log("The sum is ",sum )
} catch (error) {
    console.log("Error aa gya bhai...")
}
}
