const mongoose=require('mongoose')

const projectSchema=new mongoose.Schema({
    projectTitle:{
        type:String,
        required:true
    },

    languages:{
        type:String,
        required:true
    },

      gitHubLink:{
        type:String,
        required:true
    },

      webSiteLink:{
        type:String,
        required:true
    },

      projectOverView:{
        type:String,
        required:true
    },

      projectImg:{
        type:String,
        required:true
    },
    userId:{
      type:String,
      required:true
    }


})

const projects=mongoose.model('projects',projectSchema)
module.exports=projects