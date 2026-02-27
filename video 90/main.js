const express = require('express')
const app = express()
const port = 3000
const fs = require("fs")
// app.use(express.static("public"))

//midleware 1 -- logger for application
app.use((req, res, next) => {
    fs.appendFileSync("logs.txt",`${Date.now()} is a ${req.method}\n`)
    console.log(`${Date.now()} is a ${req.method}`)
    console.log('m1')
    next()
})

// //middleware 2
app.use((req, res, next) => {
    console.log('m2')
    next()
})

app.get('/', (req, res) => {
    res.send('Hello World!')
})

app.get('/contact', (req, res) => {
    res.send('Hello contact!')
})

app.get('/about', (req, res) => {
    res.send('Hello About!')
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
