import express from 'express';
const app = express();


app.get("/",(req,resp)=>{
    resp.send("Home Page. ")
})

app.get("/user",(req,resp)=>{
    resp.send1(" User page. ")
})

app.get("/error",(req,resp)=>{
    resp.send("Error Page. ")
})


function errorhandl(error,req,resp,next){
    resp.status(error.status||500).send("Try After Some Time.")
}
app.use(errorhandl)

app.listen(3200)