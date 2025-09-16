const mongoose=require('mongoose')

const connectionstring=process.env.CONNECTION_STRING

mongoose.connect(connectionstring).then(res=>{
    console.log("server connected to mongodb");
    
}).catch(err=>{
    console.log("failed");
    console.log(err);
    
    
})