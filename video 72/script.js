console.log("script is running..")
// let boxes=document.getElementsByClassName("box")
let boxes=document.querySelector(".container").children
console.log(boxes)

function getrandomColor(){
    let val1=Math.ceil(0+Math.random()*(255-0));
    let val2=Math.ceil(0+Math.random()*(255-0));
    let val3=Math.ceil(0+Math.random()*(255-0));
    return `rgb(${val1},${val2},${val3})`
}

Array.from(boxes).forEach(element => {
    element.style.backgroundColor=getrandomColor()
    element.style.color=getrandomColor()
});