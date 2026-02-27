console.log("Script is running...")
let btn = document.getElementById("bttn")
btn.addEventListener("click", (e) => {
    alert("my code is running well...")
    document.querySelector("h1").innerHTML="my age is 22"
})
let button1=document.getElementById("btn1")
button1.addEventListener("keydown",(e)=>{
    console.log(e)
})