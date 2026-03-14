const mongoose = require("mongoose");

const teacherProfileSchema = new mongoose.Schema({
  email: { type: String, unique: true },

  name: {type:String,require:true},
  phone: {type:String,require:true},
  domain: {type:String,require:true},
  domainduration: { type: Number, required: true },
  subjects: {type:String,require:true},
  location: {type:String,require:true},
  college: {type:String,require:true}
});

module.exports = mongoose.model("TeacherProfile", teacherProfileSchema);