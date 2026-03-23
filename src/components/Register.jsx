import React, { useState } from "react";

function Register() {
  const [username, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");

  return (
    <div>
      <h1>Registration Form</h1>
      <form
        action=""
        className="flex flex-col h-screen justify-center items-center gap-5"
      >
        <input
          type="text"
          placeholder="Enter your firstname"
          className="p-2.5 border border-gray-500 w-75 rounded-md"
          onChange={(event) => setFirstName(event.target.value)}
        />
        <input
          type="text"
          placeholder="Enter your username"
          className="p-2.5 border border-gray-500 w-75 rounded-md"
          onChange={(event) => setUserName(event.target.value)}
        />
        <input
          type="password"
          placeholder="Enter your password"
          className="p-2.5 border border-gray-500 w-75 focus:outline-none rounded-md"
          onChange={(event) => setPassword(event.target.value)}
        />
        <button className="w-75 border border-black p-3 bg-black text-white rounded-md">
          Login
        </button>
      </form>
    </div>
  );
}

export default Register;
