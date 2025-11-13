import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [tempPassword, setTempPassword] = useState("");
  const navigate = useNavigate();
  const onSubmit = (e) => {
    e.preventDefault();
    console.log(email);
    console.log(password);
    console.log(tempPassword);
    if (password != tempPassword) alert("Passwords do not match");
    else navigate("/login");
  };
  return (
    <>
      <div className="w-full h-screen flex justify-center items-center bg-teal-50">
        <form
          onSubmit={onSubmit}
          className="w-1/4 h-[47%] bg-white rounded-lg px-3 flex flex-col gap-3 items-center py-4 shadow-xl rounded-xl"
        >
          <h1 className="text-teal-600 lg:text-3xl font-bold py-3">
            Create a new Account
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
          <input
            type="password"
            placeholder="Confirm your password.."
            value={tempPassword}
            onChange={(e) => {
              setTempPassword(e.target.value);
            }}
            required
            className="w-full text-lg bg-gray-300 py-2 px-3 rounded-lg bg-teal-100 focus:outline-none focus:ring-3 focus:ring-teal-500"
          />
          <button className="w-full py-2 bg-teal-400 rounded-full text-white font-bold text-xl hover:text-teal-400 hover:bg-white hover:border-2 hover:border-teal-400">
            Signup
          </button>
          <h1>
            Already Registered?{" "}
            <Link to={"/login"} className="text-teal-400 font-bold">
              Login
            </Link>
          </h1>
        </form>
      </div>
    </>
  );
}
