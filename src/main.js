const express =require('express');
require('dotenv').config({path:"./.env"})

const contactRoute= require('./routes/contact.routes.js')
const {logReq}=require("./middlewares/first.js")

const app =express()
const PORT= process.env.PORT || 3001;

//Middlewares
app.use(express.json())
app.use(logReq)


app.use("/users",contactRoute)



app.listen(PORT, ()=>
{
    console.log(`hey the server is running at port http://localhost:${PORT}`)
})



