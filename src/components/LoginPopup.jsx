// import React from "react";
// import "./LoginPopup.css";

// const LoginPopup = ({ onClose }) => {
//   return (
//     <div className="login-overlay">
//       <div className="login-box">
//         <span className="login-close" onClick={onClose}>✕</span>

//         <button className="login-btn">LOGIN</button>

//         <p className="login-text">
//           NEW USER? <span>REGISTER NOW</span>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default LoginPopup;
import React, { useState } from "react";
import "./LoginPopup.css";

const LoginPopup = ({ onClose }) => {
  const [isRegister, setIsRegister] = useState(false); // toggle login/register
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [message, setMessage] = useState(""); // success/error messages

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isRegister) {
      // Example: Register API call simulation
      console.log("Registering user:", formData);
      setMessage("Registration successful! You can now login.");
      setIsRegister(false); // switch to login after register
      setFormData({ name: "", email: "", password: "" });
    } else {
      // Example: Login API call simulation
      console.log("Logging in user:", formData);
      setMessage("Login successful!");
      onClose(); // close popup after login
    }
  };

  return (
    <div className="login-overlay">
      <div className="login-box">
        <span className="login-close" onClick={onClose}>✕</span>

        <h2>{isRegister ? "Register" : "Login"}</h2>

        <form onSubmit={handleSubmit}>
          {isRegister && (
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          )}
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
          />
          <button type="submit">{isRegister ? "Register" : "Login"}</button>
        </form>

        {message && <p className="form-message">{message}</p>}

        <p className="login-text">
          {isRegister ? "ALREADY HAVE AN ACCOUNT?" : "NEW USER?"}{" "}
          <span onClick={() => { setIsRegister(!isRegister); setMessage(""); }}>
            {isRegister ? "LOGIN NOW" : "REGISTER NOW"}
          </span>
        </p>
      </div>
    </div>
  );
};

export default LoginPopup;
