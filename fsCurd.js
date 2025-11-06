const fs = require('fs');

fs.writeFileSync("files/apple.txt","this is fruit");
//fs.writeFileSync("files/banana.txt","this is yellow fruit");

//fs.unlinkSync("files/banana.txt");

const data = fs.readFileSync("files/apple.txt","utf-8");
console.log(data);

fs.appendFileSync("files/apple.txt"," this is good for health");

