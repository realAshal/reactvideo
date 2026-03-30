import React from "react";
import "./LoginForm.css";

export default function LoginForm() {
  return (
    <div className="login-container">
      <h2>Login Form</h2>
      <form>
        <input type="text" placeholder="Username" />
        <input type="password" placeholder="Password" />
        <button type="button">Login</button>
      </form>
    </div>
  );
}