const router=require('express').Router();
router.get('/stats',async(req,res)=>{try{const url=(process.env.SPRING_API_URL||'http://localhost:8080')+'/api/placement/stats';const response=await fetch(url);if(!response.ok)throw new Error('Spring Boot service unavailable');res.json(await response.json());}catch(e){res.status(503).json({message:'Spring Boot service is not running'});}});
module.exports=router;
