import express from 'express'
import { MongoClient } from 'mongodb';


let dbName = "school"
const url ="mongodb://localhost:27017"

const client = new MongoClient(url)
const app = express();
async function dbconnection(){
    await client.connect()
    const db = client.db(dbName);
    const collection = db.collection('sudent')

    const result = await collection.find().toArray()
    console.log(result)
}

dbconnection()

app.listen(3200)

