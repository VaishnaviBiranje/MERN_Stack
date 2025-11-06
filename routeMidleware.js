import express  from  'express'

const app = express();


function checkAgeRoutemidl(req,resp,next){
    if(!req.query.age|| req.query.age<18){
        resp.send("Your Not Allow To This Website.")
    }else{
        next()
    }
}

app.get("/",(req,resp)=>{
    resp.send("<h1>Home Page</h1>");
})
app.use(express.urlencoded({extended:false}))

app.get("/login",(req,resp)=>{
    resp.send(`<form action="/submit" method="post">
        <input type="text" placeholder="enter your email" name="email">
        <input type="text" placeholder="enter your password" name="password">
        <button>Submit</button>
        </form>`)
})

app.post("/submit",(req,resp)=>{
    console.log("user login page are : ",req.body);
    resp.send("Submit Page")
    
})

app.get("/user",checkAgeRoutemidl,(req,resp)=>{
    resp.send("<h1>This is User Page.</h1>")
})

app.get("/product",(req,resp)=>{
    resp.send("<h1>This is Product Page</h1>")
})

app.listen(3200);