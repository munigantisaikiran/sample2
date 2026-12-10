const http = require('http')
const express = require('express')
const app = express()
app.use(express.json())

app.get('/signup',(req,res)=>{
    console.log(req.body)
    res.send("working")
})

app.listen(3000)