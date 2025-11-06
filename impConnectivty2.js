import express from 'express'
import { MongoClient } from 'mongodb';


let dbName = "school"
const url ="mongodb://localhost:27017"

const client = new MongoClient(url)
const app = express();

app.set("view engine",'ejs')


app.get("/",async(req,resp)=>{

    await client.connect()
    const db = client.db(dbName);
    const collection = db.collection('sudent')

    const student = await collection.find().toArray()
    console.log(student)

    resp.render('students',{student});
})

app.listen(3200)

