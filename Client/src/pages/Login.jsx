import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const onSubmit = (e) => {
    e.preventDefault();
    console.log(email);
    console.log(password);
    navigate("/dashboard");
  };
  return (
    <>
      <div className="w-full h-screen flex justify-center items-center bg-teal-50">
        <form
          onSubmit={onSubmit}
          className="w-1/4 h-[41%] bg-white rounded-lg px-3 flex flex-col gap-3 items-center py-4 shadow-xl rounded-xl"
        >
          <h1 className="text-teal-600 lg:text-3xl font-bold py-3">
            Welcome Back
          </h1>
          <input
            type="email"
            placeholder="Enter your email id..."
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
            }}
            required
            className="w-full text-lg bg-gray-300 py-2 px-3 rounded-lg bg-teal-100 focus:outline-none focus:ring-3 focus:ring-teal-500"
          />
          <input
            type="password"
            placeholder="Enter your password..."
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
            }}
            required
            className="w-full text-lg bg-gray-300 py-2 px-3 rounded-lg bg-teal-100 focus:outline-none focus:ring-3 focus:ring-teal-500"
          />
          <button className="w-full py-2 bg-teal-400 rounded-full text-white font-bold text-xl hover:text-teal-400 hover:bg-white hover:border-2 hover:border-teal-400">
            Login
          </button>
          <h1>
            New to the site?{" "}
            <Link to={"/signup"} className="text-teal-400 font-bold">
              Register here
            </Link>
          </h1>
        </form>
      </div>
    </>
  );
}
