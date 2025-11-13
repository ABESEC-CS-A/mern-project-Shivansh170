import { BrowserRouter } from "react-router-dom";
import { Route, Routes } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
export default function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/login" index element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/about" element={<h1>Hello I am the about page</h1>} />
          <Route
            path="/support"
            element={<h1>Hello I am the support page</h1>}
          />
          <Route
            path="/contact"
            element={<h1>Hello I am the contact page</h1>}
          />
          <Route
            path="/dashboard"
            element={<h1>Hello I am the Dashboard</h1>}
          />
          <Route path="*" element={<h1>404 PAGE NOT FOUND</h1>} />
        </Routes>
      </BrowserRouter>
    </>
  );
}
