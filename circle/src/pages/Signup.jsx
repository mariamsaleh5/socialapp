import React from "react";
import { Button, Input, Select, SelectItem } from "@heroui/react";
import Usericon from "../components/Usericon.jsx";
import { useForm } from "react-hook-form";
import axios from "axios";
import { Alert } from "@heroui/react";
import { apiserivce } from "../services/apiservices.js";
//import * as zod from "zod";
//import { regex } from "../validation/Regex.js";
//import { getvalidationformdata } from "../validation/Getformvalidation.jsx";
import { zodResolver } from "@hookform/resolvers/zod";
import { schema } from "../validation/Registerschema.jsx";
import { useState } from "react";
import { addToast } from "@heroui/react";
import { useNavigate } from "react-router-dom";
//import { calculateAge } from "../helpers/Date.js";
export default function Signup() {
 const [isloading, setisloading] =useState(false);
 const [error, seterror] = useState("");
 const navigate = useNavigate();
  const { handleSubmit, register, formState: { errors } } = useForm({
  resolver: zodResolver(schema),
  defaultValues: {
    name: "mariam",
    email: "mariemmidany11@gmail.com",
    password: "123Aa@aa",
    rePassword: "123Aa@aa",
    gender: "female",
    dateOfBirth: "2005-01-01",
  }
});

async function signup(data) {
  setisloading(true);
  seterror("");

  try {
    await apiserivce.signup(data);

    addToast({
      title: "success",
      description: "Your account has been created successfully.",
      color: "success",
    });

    navigate("/auth/signin");
  } catch (err) {
    if (err.response) {
      seterror(err.response.data.error);
    } else {
      seterror("An error occurred: " + err.message);
    }
  } finally {
    setisloading(false);
  }
}

  console.log(!!errors.name);
  function getinputprops(label, type,feild) {
    return {
      variant: "bordered",
      label,
      type,
      isRequired: true,
      isInvalid:!!feild,
      errorMessage: feild?.message
    };
  }

  
  return (
    <>
      <div className="border-2 border-gray-300 p-[50px] rounded-lg w-full min-h-[1000px] max-w-md mx-auto mt-10 ">
        {/* title */}
        <div className="grid gap-3 mt-[50px]">
          <h1 className="text-3xl font-bold mb-4 text-gray-700">
            Create Account
          </h1>
          <p className="text-gray-600">
            Already have an account?{" "}
            <a href="/auth/signin" className="text-blue-500 hover:underline">
              Sign in
            </a>
          </p>
        </div>

        {/* social buttons */}
        <div className="flex justify-around mt-[50px]">
          <Button variant="bordered">
            <i className="fa-brands fa-google mr-2" style={{ color: "#ee2020" }}></i>
            Google
          </Button>

          <Button color="primary">
            <i className="fa-brands fa-facebook mr-2"></i>
            Facebook
          </Button>
        </div>

        {/* divider */}
        <div className="flex items-center gap-3 my-6 mt-[50px]">
          <div className="flex-1 border-t border-gray-300 opacity-40"></div>
          <span className="text-gray-500 text-sm whitespace-nowrap">
            or continue with email
          </span>
          <div className="flex-1 border-t border-gray-300 opacity-40"></div>
        </div>

        {/* form */}
        <form onSubmit={handleSubmit(signup)} >
          <div className="grid gap-10">
            {/* name */}
            <Input 
              {...register("name")}
              {...getinputprops("First Name", "text",errors.name)}
              startContent={<Usericon />}
            />

            {/* email */}
            <Input
              {...register("email")}
              {...getinputprops("Email", "email",errors.email)}
              startContent={
                <i
                  className="fa-regular fa-envelope text-gray-300"
                  style={{ fontSize: "18px" }}
                ></i>
              }
            />

            {/* password */}
            <Input  
              {...register("password")}
              {...getinputprops("Password", "password",errors.password)}
              startContent={
                <i
                  className="fa-solid fa-lock text-gray-300"
                  style={{ fontSize: "18px" }}
                ></i>
              }
            />

            {/* confirm password */}
            <Input 
              {...register("rePassword")}
              {...getinputprops("Confirm Password", "password",errors.rePassword)}

              startContent={
                <i
                  className="fa-solid fa-lock text-gray-300"
                  style={{ fontSize: "18px" }}
                ></i>
              }
            />

            {/* birth date + gender */}
            <div className="flex items-center gap-2">
              <Input 
                {...register("dateOfBirth")}
                {...getinputprops("Birth Date", "date",errors.dateOfBirth)}
                startContent={
                  <i
                    className="fa-solid fa-calendar text-gray-300"
                    style={{ fontSize: "18px" }}
                  ></i>
                }
              />

              <Select
  {...register("gender")}
  {...getinputprops("Gender", "text", errors.gender)} 
  placeholder="Select your gender"
  className="max-w-xs"
  startContent={<i className="fa-solid fa-venus-mars text-gray-300"></i>}
>
  <SelectItem key="male" textValue="Male">Male</SelectItem>
  <SelectItem key="female" textValue="Female">Female</SelectItem>
</Select>
            </div>
          </div>

          {/* submit */}
          <Button isLoading={isloading}
            type="submit"
            className="bg-linear-to-tr from-gray-700 to-gray-400 text-white w-full mt-[60px]"
            radius="lg"
          >
            Create Account
          </Button>
          {error && <Alert color="danger" title={error} variant="faded" classNames={{base : "py-0 mt-[50px]"}}  />}
        </form>
      </div>
    </>
  );
}
