import express from 'express'
import { handluser } from './controller/userController.js';
const app = express();


app.set('view engine','ejs')
app.get("/users",handluser)

app.listen(3200);
