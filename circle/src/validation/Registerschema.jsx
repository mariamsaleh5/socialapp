  import * as zod from "zod";
import { regex } from "../validation/Regex.js";
//import { getvalidationformdata } from "../validation/Getformvalidation.jsx";

import { calculateAge } from "../helpers/Date.js";
  export const schema = zod.object({
    name:zod.string().nonempty("Name is required").min(3,"Name must be at least 3 characters").max(30,"Name must be at most 30 characters"),
    email:zod.string().nonempty("Email is required").regex(regex.email,"Invalid email format"),
    password:zod.string().nonempty("Password is required").regex(regex.password,"Password must be at least 8 characters and include uppercase, lowercase, number, and special character"),
    rePassword:zod.string().nonempty("Confirm Password is required"),
    dateOfBirth:zod.string().nonempty("Date of Birth is required").refine((date)=>{
      return calculateAge(date) >= 18
    }, "You must be at least 18 years old"),
    gender:zod.string().nonempty("Gender is required").regex(/^(male|female)$/,"Please select your gender"),
  }).refine((data) => data.password === data.rePassword, { message: "Passwords do not match", path: ["rePassword"] });
