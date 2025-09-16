const users=require('../Model/userModel')
const jwt=require('jsonwebtoken')


exports.registerController=async(req,res)=>{
    console.log("inside registercontroller");

    const {username,email,password}=req.body

    
 
    
    try {
        const existingUser= await users.findOne({email})

        if(existingUser){
            res.status(406).json("User Already Registered")
        }
        else{
            const newUser= new users({username,email,password})
            await newUser.save()
            res.status(200).json(newUser)
        }
        
    } catch (error) {
        res.status(401).json(error)
        
    }
    
}

exports.loginController=async(req,res)=>{

    const{email,password}=req.body

    try{

        const existingUser=await users.findOne({email,password})

        if(existingUser){
            
            
            const token=jwt.sign({userId:existingUser._id},process.env.JWT_PASSWORD)
            res.status(200).json({user:existingUser,token})
            

        }
        else{
            res.status(404).json("Invalid Email Or Password")
        }

    }
    catch(err){
  res.status(401).json(err)
    }

}

exports.profileController=async(req,res)=>{
    console.log('inside profile controller');
    
    

    const userId=req.userId
    console.log(userId);
    const {username,email,password,github,linkedIn,profilePic}=req.body
    console.log(req.body);
    
    const uploadImg=req.file?req.file.filename:profilePic

    try {

        const updatedUser=await users.findByIdAndUpdate({_id:userId},{username,email,password,github,linkedIn,profilePic:uploadImg},{new:true})
        // console.log(updatedUser);
        
        await updatedUser.save()
        res.status(200).json(updatedUser)
        
    } catch (err) {
        console.log(err);
        

        res.status(401).json(err)
        
    }


}