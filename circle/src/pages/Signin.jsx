import React, { useContext, useState } from "react";
import { Button, Input, Alert } from "@heroui/react";
import { set, useForm } from "react-hook-form";
import axios from "axios";
import { zodResolver } from "@hookform/resolvers/zod";
import { schema } from "../validation/Loginschema.jsx";
import { useNavigate } from "react-router-dom";
import { addToast } from "@heroui/react";
import { AuthContext } from "../context/authcontext";
import { apiserivce } from "../services/apiservices"; 
export default function Signin() {
  const [isloading, setisloading] = useState(false);
  const [error, seterror] = useState("");
  const navigate = useNavigate();
  const {  setUserToken } = useContext(AuthContext);

  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      email: "mariemmidany11@gmail.com",
      password: "123Aa@aa",
    },
  });

async function signin(logindata) {
  setisloading(true);
  seterror("");

  try {
    const res = await apiserivce.signin(logindata);

    console.log(res);

    const token = res.data.token;   

    localStorage.setItem("token", token);
    setUserToken(token);

    navigate("/"); 
  } catch (err) {
    seterror(err.response?.data?.error || "Login failed");
  } finally {
    setisloading(false);
  }
}


  function getinputprops(label, type, field) {
    return {
      variant: "bordered",
      label,
      type,
      isRequired: true,
      isInvalid: !!field,
      errorMessage: field?.message,
    };
  }

  return (
    <div className="border-2 border-gray-300 p-[50px] rounded-lg w-full min-h-[500px] max-w-md mx-auto mt-10">
      {/* title */}
      <div className="grid gap-3 mt-[50px]">
        <h1 className="text-3xl font-bold mb-4 text-gray-700">Login</h1>

        <p className="text-gray-600">
          Dont have an account?{" "}
          <a href="/auth/signup" className="text-blue-500 hover:underline">
            Sign up
          </a>
        </p>
      </div>

      {/* social buttons */}
      <div className="flex justify-around mt-[50px]">
        <Button variant="bordered">
          <i
            className="fa-brands fa-google mr-2"
            style={{ color: "#ee2020" }}
          ></i>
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
      <form onSubmit={handleSubmit(signin)}>
        <div className="grid gap-10">
          {/* email */}
          <Input
            {...register("email")}
            {...getinputprops("Email", "email", errors.email)}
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
            {...getinputprops("Password", "password", errors.password)}
            startContent={
              <i
                className="fa-solid fa-lock text-gray-300"
                style={{ fontSize: "18px" }}
              ></i>
            }
          />
        </div>

        {/* submit */}
        <Button
          isLoading={isloading}
          type="submit"
          className="bg-linear-to-tr from-blue-700 to-blue-400 text-white w-full mt-[60px]"
          radius="lg"
        >
          Login <i className="fa-solid fa-arrow-right"></i>
        </Button>

        {/* error alert */}
        {error && (
          <Alert
            color="danger"
            title={error}
            variant="faded"
            classNames={{ base: "py-0 mt-[50px]" }}
          />
        )}
      </form>
    </div>
  );
}
