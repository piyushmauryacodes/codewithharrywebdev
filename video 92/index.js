const express = require('express')
const app = express()
const port = 3000

app.set('view engine', 'ejs');

app.get('/', (req, res) => {
    let sitename = "Adidas"
    let searchtext = " Search Now"
    res.render("index", { sitename: sitename, searchtext: searchtext })
})

app.get('/blog/:slug', (req, res) => {
    let blogtitle = "Adidas why and when?"
    let blogcontent = "Its a very good brand"
    res.render("index", { blogtitle: blogtitle, blogcontent: blogcontent })
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
