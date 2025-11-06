import express from 'express'
const app = express();

function checkRout(req,resp,next){
    console.log(req.url);

    next();
}


app.use(checkRout)

app.get("/",(req,resp)=>{
    resp.send("Home Page.")
})

app.get("/user",(req,resp)=>{
    resp.send("Home User.")
})

app.get("/product",(req,resp)=>{
    resp.send("Home product.")
})


app.listen(3200)