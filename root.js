import express from 'express';
import path from 'path';
const app = express()

const publicpath = path.resolve('public')


app.use(express.static(publicpath));
console.log(publicpath)

app.get("/",(req,resp)=>{
    const abspath = path.resolve('View/home.html')
    
    resp.sendFile(abspath);

})

app.get("/login",(req,resp)=>{
    const abspath = path.resolve("View/login.html")
    resp.sendFile(abspath)
})

app.get("/about",(req,resp)=>{
    const abspath = path.resolve("View/about.html")
    resp.sendFile(abspath)
})


app.use((req,resp)=>{
    const abspath = path.resolve("View/404.html")
    resp.status(404).sendFile(abspath)
})
app.listen(3200)