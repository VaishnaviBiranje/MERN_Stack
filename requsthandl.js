const http = require('http');

http.createServer((req,resp)=>{
    if(req.url=="/"){
        resp.write("<h1>This is home page..</h1>");

    }
    else if(req.url=="/login"){
     resp.write("<h1>This is login page..</h1>");

    }
    else{
        resp.write("<h1>This other page....</h1>");

    }
    resp.end();
}).listen(4200)