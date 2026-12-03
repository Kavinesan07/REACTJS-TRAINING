import { FieldGroup, Field,FieldLabel } from "@/components/ui/field";
import React from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const Register = () => {
  const [data, setData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
  });

  const [newErrors, setNewErrors] = useState({});

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const validate = () => {
    let errors = {};
    if (!/^[a-zA-Z]+$/.test(data.username)) {
      errors.username = "Username must contain only letters";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      errors.email = "Please enter a valid email address";
    }
    if (!/^[6-9]\d{9}$/.test(data.phone)) {
      errors.phone = "Please enter a valid 10-digit phone number";
    }
    if (
      !/^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+])[A-Za-z\d!@#$%^&*()_+]{8,}$/.test(
        data.password,
      )
    ) {
      errors.password =
        "Password must be 8+ characters, uppercase, number and special character";
    }
    if (data.password !== data.confirmPassword) {
      errors.confirmPassword = "Passwords do not match";
    }
    setNewErrors(errors);

    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validate()) {
      alert("Register successfully");
      console.log(data);
    }
  };

  return (
    <div className=" register flex items-center justify-center min-h-screen">
      <div className="register-card w-full max-w-md rounded-lg border bg-white p-15 shadow-md">
        <h2 className="text-center text-2xl font-bold">Register</h2>
        <form onSubmit={handleSubmit} className="mt-6">
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="username semi-bold">Username</FieldLabel>
              <input
                type="text"
                id="username"
                name="username"
                placeholder="Enter your username"
                value={data.username}
                onChange={handleChange}
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="email">Email</FieldLabel>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your email"
                value={data.email}
                onChange={handleChange}
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="phone">Phone</FieldLabel>
              <input
                type="text"
                id="phone"
                name="phone"
                placeholder="Enter your phone number"
                value={data.phone}
                onChange={handleChange}
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="password">Password</FieldLabel>
              <input
                type="password"
                id="password"
                placeholder="Enter your password"
                name="password"
                value={data.password}
                onChange={handleChange}
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="confirmPassword">Confirm Password</FieldLabel>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                placeholder="Confirm your password"
                value={data.confirmPassword}
                onChange={handleChange}
              />
            </Field>
          </FieldGroup>
          
          <Button className="mt-5 w-full bg-green-500 text-white py-2 px-4 rounded-md hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50" type="submit"> register </Button>
        </form>
      </div>
    </div>
  );
};

export default Register
