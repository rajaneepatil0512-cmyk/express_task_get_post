const express = require('express')
const app = express()

// middleware
// static file serve
app.use(express.static('public/'))

// url package - to handle url
var url = require('url')

app.use(express.urlencoded({extended:true}))



app.get('/',(req,res)=>{
    res.render('home.ejs')
})

app.get('/saveform',(req,res)=>{
    var urldata= url.parse(req.url,true)
    res.send(urldata.query)
})

app.post('/saveform',(req,res)=>{
    console.log(req.body)
    const obj = {data:req.body}
    res.render('card.ejs',obj)
})



const HOST = '127.0.0.1'
const PORT = 3000

app.listen(PORT,HOST,()=>{
    console.log(`Server is running on http://${HOST}:${PORT}`)
})