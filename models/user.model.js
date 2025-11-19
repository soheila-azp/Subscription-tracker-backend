import mongoose from "mongoose";
const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:[true,'user name is required'],
        trim:true,
        minLength:2,
        maxLength:50,
    },
     email:{
        type:String,
        required:[true,'user email is required'],
        unique:true,
        lowercase:true,
        trim:true,
        match: [/\S+@\S+\.\S+/, 'Please fill a valid email address'],
    },
    password:{
        type:String,
        required:[true,'user password is required'],
        minLength:2,
    },
     role: { 
    type: String, 
    enum: ["user", "admin", "moderator"], 
    default: "user" 
  },
  // برای ایمیل کانفیرمیشن
  isVerified: { type: Boolean, default: false },
  verificationToken: { type: String },

  // برای ریست پسورد
  resetPasswordToken: { type: String },
  resetPasswordExpires: { type: Date },
},
{timestamps:true})

const User = mongoose.model('User',userSchema)

export default User