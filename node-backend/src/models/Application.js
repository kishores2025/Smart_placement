const mongoose=require('mongoose');
const schema=new mongoose.Schema({student:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},drive:{type:mongoose.Schema.Types.ObjectId,ref:'Drive',required:true},status:{type:String,enum:['Applied','Shortlisted','Rejected','Selected'],default:'Applied'}},{timestamps:true});
schema.index({student:1,drive:1},{unique:true});
module.exports=mongoose.model('Application',schema);
