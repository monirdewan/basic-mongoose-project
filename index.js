const express = require("express")
const connectDB = require('./db');

const user = require('./routes/users')

const app = express();

const PORT = 3000;
app.use(express.json())
//connect to database
connectDB()

app.use('/api',user)


app.get('/', (req, res)=>{
    console.log("Mongoose Server Is running")
    res.send("Port is Running Server")
})



app.listen(PORT, ()=>{
    console.log("App server is running on Port " + PORT)
})