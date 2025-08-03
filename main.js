const express = require('express')
const app = express()
const mongoose = require('mongoose');
const Employee = require("./models/Employee")

mongoose.connect('mongodb://127.0.0.1:27017/company');
const port = 3000

app.set('view engine', 'ejs');


// ✅ Serve static files like videos, CSS, images
app.use(express.static('public'));

const getRandom = (arr)=>{
    let rno = Math.floor(Math.random() * (arr.length - 1))
    return arr[rno]
}

app.get('/', (req, res) => {
    res.render('index');
})

app.get('/generate', async (req, res) => {
    // Clear the collection Employee
    await Employee.deleteMany({})
    //Generate random data

    let randomNames = ["Ayush", "Ankit", "Piyush", "Arvind"]
    let randomLang = ["Python", "Java", "C++", "JavaScript"]
    let randomCity = ["Patna", "Noida", "Delhi", "Faridabad"]
    for (let index = 0; index < 10; index++) {
        let e = await Employee.create({
            name: getRandom(randomNames),
            salary: Math.floor(Math.random() * 23000),
            language: getRandom(randomLang),
            city: getRandom(randomCity),
            isManager: (Math.random()>0.5)?true:false
        })
        console.log(e)

    }

    res.render('index');
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
