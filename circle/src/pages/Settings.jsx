import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Input, addToast, Alert } from "@heroui/react";
import { apiserivce } from "../services/apiservices.js";
import {changePasswordSchema} from "../validation/changevalidation.jsx";

export default function Settings() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [isVisible, setIsVisible] = useState(false); 

  const { handleSubmit, register, formState: { errors }, reset } = useForm({
    resolver: zodResolver(changePasswordSchema),
  });

const onSubmit = async (data) => {
  setIsLoading(true);
  setError("");

  try {
   
    const { currentPassword, password } = data;
    console.log("changePasswordSchema",data);
   
    await apiserivce.changepassword({
        password: currentPassword, 
        newPassword: password      
    });

    addToast({
      title: "Success",
      description: "Password updated successfully.",
      color: "success",
    });

    reset(); // مسح الفورم بعد النجاح
  } catch (err) {
   
    setError(err.response?.data?.error || "Failed to update password");
  } finally {
    setIsLoading(false);
  }
};

  const inputProps = (label, name, errorField) => ({
    ...register(name),
    label,
    variant: "bordered",
    labelPlacement: "outside",
    placeholder: `Enter ${label.toLowerCase()}`,
    type: isVisible ? "text" : "password",
    isInvalid: !!errorField,
    errorMessage: errorField?.message,
    endContent: (
      <button type="button" onClick={() => setIsVisible(!isVisible)}>
        <i className={`fa-regular ${isVisible ? 'fa-eye-slash' : 'fa-eye'} text-gray-400`} />
      </button>
    ),
    classNames: {
      label: "font-semibold text-gray-700",
      inputWrapper: "rounded-xl border-gray-200"
    }
  });

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-2xl shadow-sm border border-gray-100">
      <div className="flex items-center gap-2 mb-1">
        <i className="fa-solid fa-key text-blue-500 text-xl"></i>
        <h2 className="text-xl font-bold text-gray-800">Change Password</h2>
      </div>
      <p className="text-gray-500 text-sm mb-8">Update your password to keep your account secure</p>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
        <Input {...inputProps("Current Password", "currentPassword", errors.currentPassword)} />
        <Input {...inputProps("New Password", "password", errors.password)} />
        <Input {...inputProps("Confirm New Password", "rePassword", errors.rePassword)} />

        {/* Password Requirements Box */}
        <div className="bg-blue-50/50 p-4 rounded-xl">
           <p className="text-sm font-semibold text-gray-600 mb-2">Password must contain:</p>
           <ul className="text-xs text-gray-500 space-y-2">
             <li className="flex items-center gap-2">
               <div className={`w-1.5 h-1.5 rounded-full ${errors.password?.message?.includes('8') ? 'bg-red-400' : 'bg-gray-400'}`} />
               At least 8 characters
             </li>
             <li className="flex items-center gap-2">
               <div className="w-1.5 h-1.5 rounded-full bg-gray-400" />
               One uppercase letter (A-Z)
             </li>
             <li className="flex items-center gap-2">
               <div className="w-1.5 h-1.5 rounded-full bg-gray-400" />
               One special character (#?!@$%^&*-)
             </li>
           </ul>
        </div>

        <Button 
          type="submit" 
          isLoading={isLoading}
          className="bg-gradient-to-r from-blue-500 to-cyan-400 text-white font-bold h-12 rounded-xl"
        >
          Update Password <i className="fa-solid fa-check ml-2"></i>
        </Button>

        {error && <Alert color="danger" title={error} variant="faded" />}
      </form>
    </div>
  );
}