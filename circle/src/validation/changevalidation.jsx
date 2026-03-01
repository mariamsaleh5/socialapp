import * as zod from "zod";

export const changePasswordSchema = zod.object({
  currentPassword: zod.string().min(1, "Current password is required"),
  password: zod.string()
    .min(8, "At least 8 characters")
    .regex(/[A-Z]/, "One uppercase letter (A-Z)")
    .regex(/[a-z]/, "One lowercase letter (a-z)")
    .regex(/[0-9]/, "One number (0-9)")
    .regex(/[#?!@$%^&*-]/, "One special character (#?!@$%^&*-)"),
  rePassword: zod.string()
}).refine((data) => data.password === data.rePassword, {
  message: "Passwords don't match",
  path: ["rePassword"],
});