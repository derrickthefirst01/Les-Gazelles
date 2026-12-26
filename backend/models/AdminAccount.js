const mongoose=require('mongoose');
const schema=new mongoose.Schema({key:{type:String,default:'primary',unique:true},email:{type:String,required:true,lowercase:true,trim:true},salt:{type:String,required:true},passwordHash:{type:String,required:true}},{timestamps:true});
module.exports=mongoose.model('AdminAccount',schema);