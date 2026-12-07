const router=require('express').Router();const {protect}=require('../middleware/auth');
router.get('/me',protect,(req,res)=>res.json({name:req.user.name,email:req.user.email,department:req.user.department,cgpa:req.user.cgpa,skills:req.user.skills,backlogs:req.user.backlogs}));
router.put('/me',protect,async(req,res)=>{try{const {name,department,cgpa,skills,backlogs}=req.body;if(cgpa<0||cgpa>10)return res.status(400).json({message:'CGPA must be between 0 and 10'});const user=await require('../models/User').findByIdAndUpdate(req.user._id,{name,department,cgpa,skills,backlogs},{new:true,runValidators:true}).select('-password');res.json(user);}catch(e){res.status(400).json({message:e.message});}});
module.exports=router;
