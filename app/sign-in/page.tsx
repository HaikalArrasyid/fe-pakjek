"use client";
import React, { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { start } from "repl";
import { storeCookies } from "../../helper/cookies";
import { getCookies } from "../../helper/cookies";
import { deleteCookies } from "../../helper/cookies";

export interface LoginResponse {
  success?: boolean;
  message: string;
  token?: string;
  role?: string;
  error?: string;
  statuscode?: number;
}

export default function SignIn() {
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  async function handleSignIn(e: React.FormEvent) {
    e.preventDefault();

    try {
      const url = `${process.env.NEXT_PUBLIC_BASE_URL}/auth`;
      const requestData = { username, password };

      const response = await fetch(url, {
        method: "POST",
        body: JSON.stringify(requestData),
        headers: {
          "Content-Type": "application/json",
          "APP-KEY": process.env.NEXT_PUBLIC_APP_KEY || "",
        },
      });

      const responseData: LoginResponse = await response.json();
      const message = responseData.message || "An error occurred";

      if (!response.ok) {
        toast.error(message, { containerId: `toastLogin` });
        return;
      }

      if (responseData.success === true) {
        toast.success("Login Success! Redirecting...", {
          containerId: `toastLogin`,
        });

        startTransition(async function (){
          await storeCookies("token", responseData.token || "");
          if (responseData.role == "ADMIN") 
              setTimeout(() => router.push("/admin/profile"), 5000)
          await storeCookies("token", responseData.token || "");
          if (responseData.role == "CUSTOMER")
              setTimeout(() => router.push("/customer/profile"), 5000)
        })

        if (responseData.token)
          localStorage.setItem("token", responseData.token);
        if (responseData.role) localStorage.setItem("role", responseData.role);

      } else {
        toast.warning(message, { containerId: `toastLogin` });
      }
    } catch (error) {
      console.error("Error during sign in", error);
      toast.error("Something went wrong on the server", {
        containerId: `toastLogin`,
      });
    }
  }

  return (
    <div className="bg-blue-100 w-full h-dvh flex justify-center items-center">
      <ToastContainer
        containerId={`toastLogin`}
        position="top-right"
        autoClose={4000}
      />

      <div className="bg-white w-full md:w-1/2 lg:w-1/3 p-10 rounded-lg flex flex-col shadow-lg">
        <h1 className="font-semibold text-blue-500 text-xl text-center mb-2">
          Sign In
        </h1>
        <small className="mt-2 text-sm text-slate-500 text-center block">
          Use Your credential to sign in
        </small>

        <form onSubmit={handleSignIn} className="w-full mt-5">
          <div className="mb-5">
            <label
              htmlFor="username"
              className="text-blue-400 font-semibold block"
            >
              Username
            </label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full border border-gray-300 rounded-sm p-2 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div className="mb-5">
            <label
              htmlFor="password"
              className="text-blue-400 font-semibold block"
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-gray-300 rounded-sm p-2 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-linear-to-r from-blue-400 via-blue-500 to-blue-600 text-white py-2 rounded-lg mt-4 hover:bg-blue-600 transition-colors font-semibold shadow-md"
          >
            Sign In
          </button>
        </form>

        <div className="mt-4 text-center text-sm text-slate-500">
          If you don't have an account, please{" "}
          <Link
            href="/sign-up"
            className="font-semibold text-blue-500 hover:underline ml-1"
          >
            register here
          </Link>
        </div>
      </div>
    </div>
  );
}
