require('dotenv').config()
const express=require('express')
const cors=require('cors')
const router=require('./routes/router')
require('./Db/dbConnection')


// create express server
const pfServer=express()

// enable cors in server
pfServer.use(cors())

// use default middleware
pfServer.use(express.json())

pfServer.use(router)

pfServer.use('/uploads',express.static('./uploads'))

// create PORT for server
const PORT=process.env.PORT|| 3000

pfServer.listen(PORT,()=>{
    console.log('pf server running at',PORT);
    
})

pfServer.get('/',(req,res)=>{
    res.status(200).send(`<h1>server running</h1>`)
})