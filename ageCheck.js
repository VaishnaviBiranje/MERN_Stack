import express from 'express'
const app = express();

function ageCheck1(req,resp,next){
    if(!req.query.age || req.query.age<18){
        resp.send("Alert ! you can not access this page.")
    }
    else{
        next()
    }

}

app.use(ageCheck1);

app.get("/",(req,resp)=>{
    resp.send("<h1>This is Home page.</h1>")
});

app.get("/admin",(req,resp)=>{
    resp.send("<h1>THis is  admin page.</h1>")
});

app.get("/login",(req,resp)=>{
    resp.send("<h1>This is login page.</h1>")
});

app.listen(3200);
