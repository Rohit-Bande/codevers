import React, { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";

const LoginForm = () => {
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const validationSchema = Yup.object({
    email: Yup.string()
      .email("Invalid email format")
      .required("Email is required"),
    password: Yup.string()
      .min(6, "Password must be at least 6 characters")
      .required("Password is required"),
  });

  const handleSubmit = (values) => {
    if (
      values.email === "rohit@gmail.com" &&
      values.password === "password123"
    ) {
      localStorage.setItem("token", "dummy-auth-token");
      setError("");
      navigate("/dashboard");
    } else {
      setError("Invalid email or password");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen">
      <Formik
        initialValues={{ email: "", password: "" }}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        <Form className="bg-amber-200 p-10 flex flex-col gap-4 w-80">
          <div>
            <label>Email</label>
            <Field name="email" className="border w-full" />
            <ErrorMessage name="email" component="p" className="text-red-500" />
          </div>

          <div>
            <label>Password</label>
            <Field type="password" name="password" className="border w-full" />
            <ErrorMessage
              name="password"
              component="p"
              className="text-red-500"
            />
          </div>

          {error && <p className="text-red-600">{error}</p>}

          <button type="submit" className="bg-blue-500 text-white py-1">
            Login
          </button>
        </Form>
      </Formik>
    </div>
  );
};

export default LoginForm;
