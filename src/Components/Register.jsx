import { createUserWithEmailAndPassword } from "firebase/auth";
import React, { useState } from "react";
import { auth } from "../Firebase/Firebase.init";

const Register = () => {

  const [error,setError]=useState('')
  const [success,setSuccess]=useState(false)

  const handleRegister = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    console.log("RegistrationBtn clicked", email, password);

    setError('')
    setSuccess(false)

    createUserWithEmailAndPassword(auth, email, password)
      .then((result) => {
        console.log('result holo ',result.user)
        e.target.reset()
        setSuccess(true)
      })
      .catch((error) => {
        console.log('Problem holo',error.message);
        e.target.reset()
        setError(error)
      });
  };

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
                <label className="label">Password</label>
                <input
                  name="password"
                  type="password"
                  className="input"
                  placeholder="Password"
                />
                <div>
                  <a className="link link-hover">Forgot password?</a>
                </div>
                <button className="btn btn-neutral mt-4">Register</button>
              </fieldset>
              {
                success && <p className="text-green-500 font-bold">Account create Successfully</p>
              }
              {
                error && <p className="text-red-500 font-bold">{error.message}</p>
              }
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
