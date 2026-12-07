const mongoose=require('mongoose');
const userSchema=new mongoose.Schema({name:{type:String,required:true,trim:true},email:{type:String,required:true,unique:true,lowercase:true},password:{type:String,required:true},role:{type:String,enum:['student','admin'],default:'student'},department:{type:String,default:'CSE'},cgpa:{type:Number,min:0,max:10,default:0},skills:{type:[String],default:[]},backlogs:{type:Number,min:0,default:0}},{timestamps:true});
userSchema.index({name:'text',email:1});
module.exports=mongoose.model('User',userSchema);
