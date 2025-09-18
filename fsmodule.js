const fs=require('fs');
/*fs.readFile('file.txt', 'utf8',(err,data)=>{
    console.log(err, data)
})*/                 //asynchronous

//const a = fs.readFileSync('file.txt')
//console.log(a.toString())           //synchronous


/*fs.writeFileSync('file.txt', 'hello world');
    console.log("file written");
*/    //synchronous


/*fs.writeFile('file.txt', 'hello world', ()=>{
    console.log("file written");
})*/         //asynchronous

 
console.log("Finished reading file")