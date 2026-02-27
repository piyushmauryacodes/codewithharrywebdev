const express = require('express')

const blog = require('./routes/blog')
const shop = require('./routes/shop')

const app = express()
const port = 3000


app.use(express.static("public"))// use of midleware here

app.use('/blog', blog)
app.use('/shop', shop)

app.get('/', (req, res) => {
  console.log("it is a get request")
  res.send('Hello World2!')
})

app.post('/', (req, res) => {
  console.log("it is a post request")
  res.send('hello its a post request')
})

app.put('/', (req, res) => {
  console.log("it is a put request")
  res.send('hello its a put request')
})

app.get("/index", (req, res) => {
  console.log("it is a index home page")
  res.sendFile('templates/index.html', {root:__dirname})
})


app.get("/api", (req, res) => {
  res.json({a:1,b:2,c:3, "name":["piyush","piyushi"]})
})


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
