console.log("promise javascript is running...")
let prom1 = new Promise((resolve, reject) => {
    let a = Math.random()
    if (a > 0.5) {
        reject("random number is not supporting you...")
    } else {
        setTimeout(() => {
            console.log("yes mera code run hogya...")
            resolve("piyush")
        }, 3000); {
        }
    }
}
)

let prom2 = new Promise((resolve, reject) => {
    let a = Math.random()

    setTimeout(() => {
        console.log("yes mera code run hogya...2")
        resolve("piyush2")
    }, 3000); {
    }

})
let prom3 = new Promise((resolve, reject) => {
    let a = Math.random()
    setTimeout(() => {
        console.log("yes mera code run hogya 3")
        resolve("piyush 3")
    }, 4000);
})

let prom4 = new Promise((resolve, reject)=>{
    setTimeout(() => {
        console.log("Yeah mera finall code exection h..")
        resolve(" final code")
    }, 3000);
})

let p3 = Promise.reject([prom1, prom2, prom3,prom4])
p3.then((a) => {
    console.log(a)
}).catch(e => {
    console.log(e)
})
