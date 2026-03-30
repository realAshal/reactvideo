import React from 'react';

const LoginForm = () => (
  <div className="login-container">
    <div className="head">
      <h1>Login Form</h1>
    </div>
    <div className="input-fields">
      <div className="field"><input type="email" placeholder="Email Address" /></div>
      <div className="field"><input type="password" placeholder="Password" /></div>
      <div className="field">
        <input type="checkbox" /> Remember me
        <a href="#">Forgot Password?</a>
      </div>
      <div className="field"><input type="submit" className="btn" value="Login" /></div>
      <div className="field">
        <label>Not a Member?</label> <a href="#">Sign up</a>
      </div>
    </div>
  </div>
);

export default LoginForm;