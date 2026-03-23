import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import myAPI from "../api/main";

function Login() {
  const navigate = useNavigate();

  const [username, setUserName] = useState("");
  const [password, setPassword] = useState("");

  // clicking on the submit / login button
  const handleLogin = async (event) => {
    try {
      event.preventDefault();
      const response = await myAPI.login(username, password);
      if (response.status !== 200) {
        console.log("error");
      } else {
        // json
        const result = await response.json();
        console.log(result);
        const { token, _id } = result;
        localStorage.setItem("token", token);
        localStorage.setItem("_id", _id);
        navigate("/dashboard");
      }
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>
      <h2>Login Form</h2>
      <form
        action=""
        className="flex flex-col h-screen justify-center items-center gap-5"
      >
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
        <button
          className="w-75 border border-black p-3 bg-black text-white rounded-md"
          onClick={handleLogin}
          type="submit"
        >
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;
