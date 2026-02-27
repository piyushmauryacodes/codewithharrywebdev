const express = require('express')
const app = express()
const mongoose = require('mongoose')
const Employee = require("./models/Employee")

mongoose.connect('mongodb://127.0.0.1:27017/company')
const port = 3000

app.set('view engine', 'ejs')


app.get('/', (req, res) => {
  res.render('index', {})})

const getRandom = (arr) => {
  let rno = Math.floor(Math.random() * (arr.length))
  return arr[rno]
}


app.get('/generate', async (req, res) => {
  //clear the collection Employee
  await Employee.deleteMany({})
  
  //Generate Random Data
  let randomNames = ["Rohan", "Piyush", "Sohan", " Mohan"]
  let randomLang = ["Python", "js", "C++", "Java"]
  let randomCities = ["Bilaspur", "Varnasi", "Ambala", " Amritsar"]
  for (let index = 0; index < 10; index++) {
    let e = await Employee.create({
      name: getRandom(randomNames),
      salary: Math.floor(Math.random() * 20000),
      language: getRandom(randomLang),
      city: getRandom(randomCities),
      isManger: (Math.random() > 0.5 ? true : false)
    })
    console.log(e)
    // await e.save()
  }
  res.json({ message: "10 Employees Generated Successfully!" });
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})


