const express = require('express');
const app = express();
const port = 5000
app.get('/home', function (req, res) {
    //console.log('Hello World')
    res.send('Hello,Iam Home Page')
    //res.end()

})
app.get('/about', function (req, res) {
    // const id=req.query.id
    //res.send('welcome back alien'+id)
    res.send('This is About Page')
})
app.get('/user/20', function (req, res) {

    res.send('Your Searched For 121')
})

app.listen(port, (req, res) => {
    console.log('Server Start running Sucessfully...')
});

