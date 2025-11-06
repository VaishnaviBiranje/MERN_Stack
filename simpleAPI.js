const http = require('http');

const userData=[
    {
        name:"vaishnavi",
        age:21,
        email:"vais@gmail.com"
    },
    {
        name:"Swami",
        age:45,
        email:"Swami@gmail.com"
    },
    {
        name:"vishawjeet",
        age:19,
        email:"vishu@gmail.com"
    },
    {
        name:"rani",
        age:41,
        email:"ranii@gmail.com"
    }
]

http.createServer((req,resp)=>{
    resp.setHeader("Content-Type",'application/json');
    resp.write(JSON.stringify(userData));
    resp.end();

}).listen(6100)