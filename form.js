// const http = require('http');
// http.createServer((req,resp)=>{
//     resp.writeHead(200,{"content-type": 'text/html'})
//     if(req.url== '/'){
//         resp.write(`
//             <form action="/submit" method="post">
//             <input type="text" placeholder="enter name"/>
//             <input type="text" placeholder="enter email"/>
//             <button>Submit</button>   
//             </form>
//             `);
//     }
//     else if(req.url == '/submit')
//     {
//         resp.write('<h1>Data is submited..</h1>');
//     }
//     resp.end();
// }).listen(1300) 



// const http = require('http');
// const fs  = require('fs');
// http.createServer((req,resp)=>{

//     fs.readFile('html/form.html','utf-8',(error,data)=>{
//        if(error){
//         resp.writeHead(500,{"content-type": 'text/plain'})
//         resp.end("internal server error");
//         return;
//        } 

//        resp.writeHead(200,{"content-type": 'text/html'});
//     if(req.url== '/'){
//         resp.write(data);
//     }
//     else if(req.url == '/submit')
//     {
//         resp.write('<h1>Data is submited..</h1>');
//     }
//     resp.end();
       
//     })
// }).listen(3300)






const http = require('http');
const fs  = require('fs');
const querystring = require('querystring');


http.createServer((req,resp)=>{

    fs.readFile('html/form.html','utf-8',(error,data)=>{
       if(error){
        resp.writeHead(500,{"content-type": 'text/plain'})
        resp.end("internal server error");
        return;
       } 

       resp.writeHead(200,{"content-type": 'text/html'});
    if(req.url== '/'){
        resp.write(data);
    }
    else if(req.url == '/submit')
    {
        let dataBody =[];
        req.on('data',(chunks)=>{
            dataBody.push(chunks);
        });

        req.on('end',()=>{
            let rawdata = Buffer.concat(dataBody).toString();
            let readabledata = querystring.parse(rawdata);
            let dataString = "my name is"+ readabledata.name + " and my email id is "+readabledata.email;
            fs.writeFileSync("text/"+ readabledata.name + ".txt",dataString);
            console.log("file create");
           
        //    resp.write(JSON.stringify(readabledata));  
            resp.end();
        })
        //resp.write('<h1>Data is submited..</h1>');
    }
   

    })
}).listen(3300)

