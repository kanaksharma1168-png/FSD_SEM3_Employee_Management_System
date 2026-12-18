import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema({
    name:{
        type: String,
        reqired:[true,"Name is required"],
        trim:true
    },
    email:{
        type:String,
        required:[true,"Email is required"],
        unique:true,
        lowercase:true
    },
    department:{
        type:String,
        required: [true,"Department is required "],
    },
    salary:{
        type:Number,
        reqired:[true,"Salary data is required"],
        min:0
    }
})
const Employee=mongoose.model("Employees",employeeSchema)
export default Employee