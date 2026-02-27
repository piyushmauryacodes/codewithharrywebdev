// console.log("hello world!")
let arr = [12, 43, 23, 5, 3, 23, 8]

for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length-1; j++) {
        if (arr[j] > arr[j + 1]) {
            let temp = arr[j]
            arr[j] = arr[j + 1]
            arr[j + 1] = temp
        }
    }
}
console.log(arr)