const express=require('express')


const userController=require('../controller/userController')
const projectController=require('../controller/projectController')

const jwtMiddleware=require('../middleware/jwtMiddleware')
const multerMiddlware=require('../middleware/multerMiddleware')
const router=new express.Router()



router.post('/register',userController.registerController)
router.post('/login',userController.loginController)
router.post('/projects',jwtMiddleware,multerMiddlware.single('projectImg'),projectController.addProjectController)
router.get('/get-homeprojects',projectController.HomeProjectsController)
router.get('/get-allprojects',jwtMiddleware,projectController.AllProjectsController)
router.get('/get-userprojects',jwtMiddleware,projectController.userProjectController)
router.put('/edit/project/:id',jwtMiddleware,multerMiddlware.single('projectImg'),projectController.updateProjectController)
router.delete('/delete-project/:id',jwtMiddleware,projectController.deleteProjectController)
router.put('/edit-profile',jwtMiddleware,multerMiddlware.single('profilePic'),userController.profileController)



module.exports=router