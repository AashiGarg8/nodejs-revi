const http = require('http');
const fs=require('fs');
const port = process.env.PORT || 3000;
const server = http.createServer((req,res)=>{
    
    res.setHeader('Content-Type', 'text/html') 
    console.log(req.url)
    if(req.url=='/'){
        res.statusCode = 200;
        res.end('<h1>this is</h1><p>hjjjj</p>');
    }
    else if(req.url=='/about'){
        res.statusCode = 200;
        const data = fs.readFileSync('index.html')
        res.end(data.toString());
    }
    else{
        res.statusCode = 404;
        res.end('<h1>404 error</h1><p>page not found</p>');
    }
})

server.listen(port, ()=>{
    console.log(`Server is listening on port ${port}`);
});

//200=ok
//404=not found
//500=internal server error
