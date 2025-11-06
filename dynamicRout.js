import express from 'express'
const app = express();


app.get("/",(req,resp)=>{
    const users = ['vaishnavi','swami','ganesh','krishna'];
    let data =`<ul>`;
    for(let i=0;i<users.length;i++){
        console.log(users[i]);
        data += `<li><a href="user/${users[i]}">${users[i]}</a></li>`
    }
    data +=`</ul>`
    resp.send(data)
});

app.get("/user/:name",(req,resp)=>{
    let username = req.params.name
    resp.send(`This is ${username} profile.`)
});


app.listen(3200)