//const catme=require("cat-me");
//console.log(catme());
//const catname=require("cat-names");
//console.log(catname);

/*const http=require('http')
const server=http.createServer((req,res)=>{
    res.end("this is from server!!!!")
})
server.listen(3000)*/


/*const http=require('http')
const server=http.createServer((req,res)=>{
    if(req.url=="/home"){
        res.end("this is  home page!")
    }
    if(req.url=='/profile'){
         res.end("this is prfl")

    }
   
})
server.listen(3000)*/



const express=require('express');
const app=express();
app.get('/',(req,res)=>{
    res.send("this is from express server");
})
app.get('/profile',(req,res)=>{
    res.send("this is from express profile page");
})
app.get('/home',(req,res)=>{
    res.send("this is from express home page");
})
app.listen(3000);