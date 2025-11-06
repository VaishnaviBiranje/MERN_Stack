import express from 'express'
import { MongoClient,ObjectId } from 'mongodb';


let dbName = "school"
const url ="mongodb://localhost:27017"

const client = new MongoClient(url)
const app = express();
app.use(express.urlencoded({extended:true}))
app.use(express.json());  
app.set("view engine",'ejs')

client.connect().then((connection)=>{
   const db = connection.db(dbName);

    app.get("/api",async(req,resp)=>{
        const collection = db.collection("sudent")
        const students = await collection.find().toArray();
        resp.send(students)
    })

        app.get("/ui",async(req,resp)=>{
        const collection = db.collection("sudent")
        const student = await collection.find().toArray();
        resp.render('students',{student})
    })
    app.get("/add",(req,resp)=>{
        resp.send(`<form method="post" action="add-student">
            <input type="text" name="name" placeholder="enter your name">
            <br><br>
            <input type="text" name="email" placeholder="enter your email">
            <br><br>
            <input type="text" name="age" placeholder="enter your age"> 
            <br><br>
            <button>Add Student...</button>           
            </form>`)
    })
    app.post("/add-student",async(req,resp)=>{
        const collection = db.collection("sudent")
        const result = await collection.insertOne(req.body)
        resp.send("data is save..")
    })
    app.post("/add-student-api",async(req,resp)=>{
        console.log(req.body);

        const collection = db.collection("sudent")
        const result = await collection.insertOne(req.body)

        resp.send({"message":req.body})
    })
    app.delete("/delete/:id",async(req,resp)=>{
        console.log(req.params.id);
        const collection =db.collection("sudent")
        const result = await collection.deleteOne({_id: new ObjectId(req.params.id)})
        // resp.send("Working");
        if(result){
            resp.send({
            message:"Student data Deleted.",
            success:true
        })
        }else{
            resp.send({
            message:"Student data not Deleted.",
            success:false
        })
        }
        
    })

    app.get("/ui/student/:id",async(req,resp)=>{
        const id = req.params.id;
        console.log(id);
        const collection = db.collection("sudent")
        const result = await collection.findOne({_id: new ObjectId(req.params.id)})
        resp.render('update-student',{result})
    })

    app.get("/student/:id",async(req,resp)=>{
        const id = req.params.id;
        console.log(id);
        const collection = db.collection("sudent")
        const result = await collection.findOne({_id: new ObjectId(req.params.id)})
        resp.send({
            message:'data fetched',
            success:true,
            result:result
        })
    })


    
})


app.listen(3200)

