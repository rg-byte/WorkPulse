import mongoose from "mongoose";
const employeeSchema = new mongoose.Schema(
    {
        employeeId: {type:String,required:true,unique:true,uppercase:true,trim:true},
        fullname: {type:String,required:true,trim:true},
        email: {type:String,required:true,unique:true,lowercase:true,trim:true},
        phone: {type:String,trim:true},
        department: {type:mongoose.Schema.Types.ObjectId,ref:"Department",required:true},
        designation: {type:String,required:true,trim:true},
        salary: {type:Number,required:true,min:0},
        joiningDate: {type:Date,required:true},
        status: {type:String,enum:["active","inactive"],default:"active"}
    },
    {timestamps:true}
);

employeeSchema.index({department:1,status:1})
employeeSchema.index({status:1})
employeeSchema.index({joiningDate:-1})
employeeSchema.index({createdAt:-1})
employeeSchema.index({fullName:1})

export default mongoose.model("Employee",employeeSchema)