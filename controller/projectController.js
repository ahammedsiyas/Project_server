const projects=require('../Model/projectModel')


exports.addProjectController=async(req,res)=>{

    console.log("inside project controller");
    const userId=req.userId
    console.log(userId);
    const{projectTitle,languages,gitHubLink,webSiteLink,projectOverView} =req.body
    const projectImg=req.file.filename
    
    
    
    try {
        const existingProject=await projects.findOne({gitHubLink})
        if(existingProject){
            res.status(406).json("project already added...please add another one")       
         }
         else{
            const newProject=new projects({projectTitle,languages,gitHubLink,webSiteLink,projectOverView,projectImg,userId})
        
            
            await newProject.save()
            res.status(200).json(newProject)
         }
        
    } catch (err) {
        res.status(401).json(err)
        
    }
                     
                    
                                       

    
}


exports.HomeProjectsController=async(req,res)=>{
    console.log("inside home project controller");

    try {

        const homeProjects=await projects.find().limit(3)
        res.status(200).json(homeProjects)
        
    } catch (err) {

        res.status(401).json(err)
        
    }
    
}

exports.AllProjectsController=async(req,res)=>{
    console.log("inside all project controller");
    const{search}=req.query

    try {

        const allProjects=await projects.find({languages:{$regex:search,$options:"i"}})
        res.status(200).json(allProjects)
        
    } catch (err) {

        res.status(401).json(err)
        
    }
    
}


exports.userProjectController=async(req,res)=>{
    console.log("inside user project controller");

    try {

        const userId=req.userId

        const userProject=await projects.find({userId})
        res.status(200).json(userProject)


        
    } catch (error) {
        res.status(401).json(error)
        
    }
    
}

exports.updateProjectController=async(req,res)=>{
    console.log("isnide update controller");
    
    const{id}=req.params
    const{projectTitle,languages,gitHubLink,webSiteLink,projectOverView,projectImg}=req.body
    const updatedImg=req.file?req.file.filename:projectImg
    const userId=req.userId
    
    

    try {

        const updatedProject=await projects.findByIdAndUpdate({_id:id},{projectTitle,languages,gitHubLink,webSiteLink,projectOverView,projectImg:updatedImg,userId},{new:true})
        console.log(updatedProject);
        
        await updatedProject.save()
        res.status(200).json(updatedProject)
        

    } catch (error) {
        res.status(401).json(error)
        
    }
}


exports.deleteProjectController=async(req,res)=>{
    console.log('inside delete controller');

    const {id}=req.params


    try{
        const deletedProject=await projects.findByIdAndDelete({_id:id})
        res.status(200).json(deletedProject)

    }
    catch(err){
        res.status(401).json(err)

    }
    

}

