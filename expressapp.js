const express = require('express');
const app = express();

const port = 3000;

app.get('/', (req,res)=>{
    res.send('Hello world');
})
app.get('/about', (req,res)=>{
    res.send('Hello aashi');
})

app.listen(port, ()=>{
    console.log(`Server is listening at http://localhost:${port}`)
})

