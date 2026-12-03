import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLogin, setIsLogin] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    alert("Login successfully");
    setIsLogin(true);

    console.log(email);
  };

  return (
    <div className="login flex min-h-screen flex-col items-center justify-center">
      <div className="login-card flex w-full max-w-lg flex-col gap-6 rounded-lg border bg-white p-8 shadow-md">
        <h2 className="text-center text-2xl font-bold">Login</h2>

        <form onSubmit={handleLogin}>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="email">Email</FieldLabel>

              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              <FieldDescription>
                Enter your registered email address.
              </FieldDescription>
            </Field>

            <Field>
              <FieldLabel htmlFor="password">Password</FieldLabel>

              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <FieldDescription>Enter your account password.</FieldDescription>
            </Field>

           
            <Field orientation="horizontal">
              <Button
                type="reset"
                variant="outline"
                onClick={() => {
                  setEmail("");
                  setPassword("");
                  setIsLogin(false);
                }}
              >
                Reset
              </Button>

              <Button
                type="submit"
                className="bg-green-500 text-white hover:bg-green-900"
              >
                Login
              </Button>
            </Field>
          </FieldGroup>
        </form>

        <h3 className="text-center">
          Don't have an account?{" "}
          <Link to="/register" className="text-blue-500 hover:underline">
            Register
          </Link>
        </h3>
      </div>
    </div>
  );
};

export default Login;
