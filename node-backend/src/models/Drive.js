const mongoose=require('mongoose');
const schema=new mongoose.Schema({company:{type:String,required:true},role:{type:String,required:true},description:String,departments:{type:[String],default:['CSE']},minCgpa:{type:Number,min:0,max:10,default:0},maxBacklogs:{type:Number,min:0,default:0},lastDate:{type:Date,required:true},status:{type:String,enum:['Open','Closed'],default:'Open'}},{timestamps:true});
schema.index({company:'text',role:'text'});
module.exports=mongoose.model('Drive',schema);
