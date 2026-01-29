"use client";

import { useState } from "react";

export default function SignUp() {
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [name, setName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");

  async function handleSignUp(e: React.FormEvent) {
    e.preventDefault();
    try {
      const request = JSON.stringify({
        username,
        password,
        name,
        phone,
      });
      const url = `${process.env.NEXT_PUBLIC_BASE_URL}/admins`;
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "app-key": process.env.NEXT_PUBLIC_APP_KEY || "",
        },
        body: request,
      });
      if (!response.ok) {
        alert("Gagal melakukan registrasi admin");
        return
      }
      const responseData = await response.json();
      alert(responseData.message);
    } catch (error) {
      console.error("Error during sign up", error);
    }
  }

  return (
    <div className="w-full h-dvh bg-blue-50 flex items-center justify-center ">
      <div className="bg-white p-10 h-[800px] w-full md:w-1/2 lg:w-1/3 rounded-lg">
        <h1 className="text-center font-bold text-blue-800 text-2xl">
          Register Admin
        </h1>
        <div className="flex flex-col items-center justify-center">
          <form className="pt-15" onSubmit={handleSignUp} action="">
            <label
              className="text-bold text-xl text-blue-800"
              htmlFor="username"
            >
              Username:
            </label>{" "}
            <br />
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              name="username"
              className="bg-gray-100 rounded-md h-[50px] w-130 p-2 text-lg text-black border border-gray-300 rounded-xl"
            />
          </form>

          <form className="pt-10" action="">
            <label
              className="text-bold text-xl text-blue-800"
              htmlFor="password"
            >
              Password:
            </label>{" "}
            <br />
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              name="username"
              className="bg-gray-100 rounded-md h-[50px] w-130 p-2 text-lg text-black border border-gray-300 rounded-xl"
            />
          </form>

          <form className="pt-10" action="">
            <label className="text-bold text-xl text-blue-800" htmlFor="name">
              Name:
            </label>{" "}
            <br />
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              name="name"
              className="bg-gray-100 rounded-md h-[50px] w-130 p-2 text-lg text-black border border-gray-300 rounded-xl"
            />
          </form>

          <form className="pt-10" action="">
            <label className="text-bold text-xl text-blue-800" htmlFor="phone">
              Phone:
            </label>{" "}
            <br />
            <input
              type="number"
              id="phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              name="phone"
              className="bg-gray-100 rounded-md h-[50px] w-130 p-2 text-lg text-black border border-gray-300 rounded-xl"
            />
          </form>

          <button
            type="submit" onClick={handleSignUp}
            className="bg-gradient-to-r from-blue-400 to-blue-700 text-white rounded-md h-[50px] w-130 p-2 text-lg mt-10 hover:bg-blue-600 rounded-xl"
          >
            Sign Up
          </button>
        </div>
      </div>
    </div>
  );
}
