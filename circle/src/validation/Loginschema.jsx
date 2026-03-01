  import * as zod from "zod";
import { regex } from "../validation/Regex.js";
//import { getvalidationformdata } from "../validation/Getformvalidation.jsx";


  export const schema = zod.object({
   
    email:zod.string().nonempty("Email is required").regex(regex.email,"Invalid email format"),
    password:zod.string().nonempty("Password is required").regex(regex.password,"Password must be at least 8 characters and include uppercase, lowercase, number, and special character"),
  })