import express from 'express'
const app = express();

app.set('view engine','ejs')
app.get("/",(req,resp)=>{
    resp.render('home',{name:'vaishnavi biranje'})
})

app.listen(3200);