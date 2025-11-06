const http = require('http');

//Example 1

// const arg=process.argv;
// const port= arg[2]; 

// http.createServer((req,resp)=>{
// resp.write("<h1>Vaishnavi Biranje........</h1>");
// resp.end();
// }).listen(port)



//Example 2
http.createServer((req,resp)=>{
    
resp.write("<h1>Vaishnavi Biranje........</h1>");
resp.write(process.argv[2]);

resp.end();
}).listen(1200)