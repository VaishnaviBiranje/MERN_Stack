import express from 'express'
import userData from  './users.json' with {type:'json'}
const app = express()

app.get("/",(req,resp)=>{
    // console.log(userData)
    resp.send(userData)
})

app.get("/user/:id",(req,resp)=>{
  const id=  req.params.id
  let filterData = userData.filter((user)=>user.id==id)
    resp.send(filterData)
})

app.get("/username/:name",(req,resp)=>{
    const name =req.params.name
    let uname =userData.filter((user)=>user.name.toLowerCase()==name.toLowerCase())
    resp.send(uname)
})

app.listen(3200)