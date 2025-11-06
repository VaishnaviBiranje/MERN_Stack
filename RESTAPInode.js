import express from 'express'
import { MongoClient } from 'mongodb'

const dbName = "school"
const url = "mongodb://localhost:27017"

const client =new MongoClient(url)


const app = express();
app.use(express.urlencoded({extended:true}))


client.connect().then((connection)=>{
   const db = connection.db(dbName);

    app.get("/api",async(req,resp)=>{
        const collection = db.collection('sudent')
        const student = await collection.find().toArray()
        resp.send(student)
    })
})
//app.set('view engine','ejs')

// app.get("/add",(req,resp)=>{

//     resp.send(`<form method="post" action='/add-student' >
//         <input type="text" name="name" placeholder="enter your name"/>
//         <br> <br>
//         <input type="text" name="age" placeholder="enter your age"/>
//          <br> <br>
//         <input type="text" name="email" placeholder="enter your email"/>
//          <br> <br>
//          <button>Add Student</button>
//         </form>`)
// })
// app.post("/add-student",async(req,resp)=>{
//     const db = connection.db(dbName);
//     const collection = db.collection('sudent')
//     const result = await collection.insertOne(req.body)

//     resp.send("save data")
// })




app.listen(3200)