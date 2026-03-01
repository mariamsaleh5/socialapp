import {calculateAge} from "../helpers/Date";
import { regex } from "./Regex.js";
export function getvalidationformdata(watch) {  
    return{
        name:{required: { value: true, message: "Name is required" } , minLength: { value: 3, message: "Name must be at least 3 characters" },maxLength: { value: 30, message: "Name must be at most 30 characters" }},
        email: { required: { value: true, message: "Email is required" } , minLength: { value: 5, message: "Email must be at least 5 characters" },pattern: { value: regex.email, message: "Invalid email address" } },
        password: { required: { value: true, message: "Password is required" },pattern: { value: regex.password, message: "Password must be at least 8 characters and include uppercase, lowercase, number, and special character" }    },
        confirmPassword: { required: { value: true, message: "Confirm Password is required" }  ,validate:value=>(value)===watch("password") || "Passwords do not match" },
        dateOfBirth: { required: { value: true, message: "Birth Date is required" } ,validate:(date)=>{
                          return calculateAge(date) >= 18 || "You must be at least 18 years old"
                        }},
        gender: { required: { value: true, message: "Gender is required" },validate:(gender)=>gender==="male" || gender==="female" || "Please select your gender"}

}

}