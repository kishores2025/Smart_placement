const jwt=require('jsonwebtoken');const User=require('../models/User');
async function protect(req,res,next){try{const token=(req.headers.authorization||'').split(' ')[1];if(!token)return res.status(401).json({message:'Please log in'});const decoded=jwt.verify(token,process.env.JWT_SECRET);req.user=await User.findById(decoded.id).select('-password');if(!req.user)return res.status(401).json({message:'Account not found'});next();}catch(e){res.status(401).json({message:'Invalid or expired login'});}}
function adminOnly(req,res,next){if(req.user?.role!=='admin')return res.status(403).json({message:'Administrator access required'});next();}
module.exports={protect,adminOnly};
