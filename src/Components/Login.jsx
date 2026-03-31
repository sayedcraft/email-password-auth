import { signInWithEmailAndPassword } from "firebase/auth";
import React, { useState } from "react";
import { Link } from "react-router";
import { auth } from "../Firebase/Firebase.init";

const Login = () => {
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    console.log("LoginBtn clicked", email, password);

    setError("");
    setSuccess(false);

    signInWithEmailAndPassword(auth, email, password)
      .then((result) => {
        console.log(result.user)
        setSuccess(true)
      })
      .catch((error) => {
        console.log(error.message)
        setError(error)
      });
  };
  return (
    <div className="card bg-base-100 w-full mx-auto max-w-sm shrink-0 mt-20 shadow-2xl">
      <div className="card-body">
        <h1 className="text-3xl font-bold">Login Now</h1>
        <form onSubmit={handleLogin}>
          <fieldset className="fieldset">
            <label className="label">Email</label>
            <input
              type="email"
              name="email"
              className="input"
              placeholder="Email"
            />
            <label className="label">Password</label>
            <input
              type="password"
              name="password"
              className="input"
              placeholder="Password"
            />
            <div>
              <a className="link link-hover">Forgot password?</a>
            </div>
            <button className="btn btn-neutral mt-4">Login</button>
          </fieldset>
          {success && (
            <p className="text-green-500 font-bold">
              Account Login Successfully
            </p>
          )}
          {error && <p className="text-red-500 font-bold">{error.message}</p>}
        </form>
        <p>
          New to our website ? Plase
          <Link to="/Register" className="text-blue-400 underline">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
