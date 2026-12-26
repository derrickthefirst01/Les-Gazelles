const mongoose = require('mongoose');
const profile = new mongoose.Schema({name:{type:String,required:true,trim:true},role:{type:String,required:true},focus:String,bio:String,skills:[String],photoUrl:String,projects:[String]});
const schema = new mongoose.Schema({key:{type:String,default:'meet-our-developers',unique:true},title:{type:String,default:'Meet Our Developers'},isPublished:{type:Boolean,default:false},isRemoved:{type:Boolean,default:false},developers:[profile]},{timestamps:true});
module.exports = mongoose.model('DeveloperSection',schema);