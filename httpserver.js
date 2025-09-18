const http = require('http');
const port = process.env.PORT || 3000;
const server = http.createServer((req,res)=>{
    console.log(req.url)
    console.log(req)
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/html') //y client ko btane k liye hota h kis trh ka data ja rha h
    res.end('<h1> This is Code</h1> <p>Hey this is the way you rock the world!</p>');

})

server.listen(port, ()=>{
    console.log(`Server is listening on port ${port}`);
});

//200=ok
//404=not found
//500=internal server error
