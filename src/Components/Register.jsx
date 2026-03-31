import { createUserWithEmailAndPassword } from "firebase/auth";
import React, { useState } from "react";
import { auth } from "../Firebase/Firebase.init";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Link } from "react-router";

const Register = () => {
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [showPassword,setShowPassword]=useState(false)

  const handleRegister = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    const terms = e.target.terms;
    console.log("RegistrationBtn clicked", email, password,terms);

    setError("");
    setSuccess(false);

    createUserWithEmailAndPassword(auth, email, password)
      .then((result) => {
        console.log("result holo ", result.user);
        e.target.reset();
        setSuccess(true);
      })
      .catch((error) => {
        console.log("Problem holo", error.message);
        e.target.reset();
        setError(error);
      });
  };


  const toggleShowPass=(e)=>{
    e.preventDefault()
    setShowPassword(!showPassword)
  }

  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content flex-col lg:flex-row-reverse">
        <div className="text-center lg:text-left">
          <h1 className="text-4xl font-bold">Register now!</h1>
        </div>
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <div className="card-body">
            <form onSubmit={handleRegister}>
              <fieldset className="fieldset">
                <label className="label">Email</label>
                <input
                  name="email"
                  type="email"
                  className="input"
                  placeholder="Email"
                />
                <div className="relative">
                  <label className="label">Password</label>
                <input
                  name="password"
                  type={showPassword? 'text': 'password'}
                  className="input"
                  placeholder="Password"
                />
                <button onClick={toggleShowPass} className="btn btn-xs absolute top-7 right-3">
                  {
                    showPassword? <FaEyeSlash></FaEyeSlash>:<FaEye></FaEye>
                  }
                </button>
                </div>
                <div>
                  <label>
                    <input name="terms" type="checkbox" class="checkbox"  />Accept Our Terms and Condition
                  </label>
                </div>
                <div>
                  <a className="link link-hover">Forgot password?</a>
                </div>
                <button className="btn btn-neutral mt-4">Register</button>
              </fieldset>
              {success && (
                <p className="text-green-500 font-bold">
                  Account create Successfully
                </p>
              )}
              {error && (
                <p className="text-red-500 font-bold">{error.message}</p>
              )}
            </form>
            <p>Already have an account? Plase <Link to='/login' className="text-blue-400 underline">Login</Link></p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
