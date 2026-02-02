/*const http= require('http')
const server=http.createServer((req,res)=>
{
    if(req.url==='/home')
    {
        res.end("welcome to home page");
    }
    res.end("hello from server and welcome to node js");
})
server.listen(8000)*/


const express = require('express');
const app=express();
app.get('/',(req,res)=>
    {
        res.send("hello from express server");
    })
app.get('/profile',(req,res)=>
{
    res.send("welcome to profile page");
})

app.get('/home',(req,res)=>
{
    res.send("welcome to home page");
})

app.listen(8000,()=>
{
    console.log("server started at port 8000");
});
