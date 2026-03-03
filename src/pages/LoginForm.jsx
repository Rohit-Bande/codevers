import { Field, Form, Formik, ErrorMessage } from "formik";
import * as yup from "yup";
import React, { useState } from "react";
import Dasboard from "./Dashboard";

// let loginValidationSehema = yup.object().shape({
//   email: yup.string().email().matches("/^(?!.*@[^,]*,)/"),
//   password: yup
//     .string()
//     .required("Please Enter your password")
//     .matches(
//       "^(?=.*[A-Za-z])(?=.*d)(?=.*[@$!%*#?&])[A-Za-zd@$!%*#?&]{8,}$",
//       "Must Contain 8 Characters, One Uppercase, One Lowercase, One Number and one special case Character",
//     ),
// });

const LoginForm = () => {
  const [validUser, setValidUser] = useState(false);

  const handleSubmit = (data) => {
    localStorage.setItem("email", JSON.stringify(data.email));
    localStorage.setItem("password", JSON.stringify(data.password));

    if (
      localStorage.getItem("email", JSON.parse(data.email)) ===
        "rohit@gmail.com" &&
      localStorage.getItem("password", JSON.parse(data.password)) === "password"
    ) {
      console.log("click");
      setValidUser(true);
    }
  };

  return (
    <>
      <div>
        <Formik
          //   validationSchema={loginValidationSehema}
          initialValues={{ email: "", password: "" }}
          onSubmit={(values, { resetForm }) => {
            console.log(values);
            handleSubmit(values);
            resetForm();
          }}
        >
          {({ errors }) => (
            <Form className="flex justify-center items-center h-screen">
              <div className="w-100 flex flex-col gap-5 bg-amber-300 p-10">
                <div className=" flex justify-between">
                  <label htmlFor="email">Email</label>
                  <Field className="border" name="email" />
                </div>
                {/* {errors && (
                  <p className="text-red-500 flex justify-end">
                    {errors.email}
                  </p>
                )} */}
                <div className="flex justify-between">
                  <label htmlFor="password">Password</label>
                  <Field type="password" className="border" name="password" />
                </div>
                {/* {errors && (
                  <p className="text-red-500 flex justify-end">
                    {errors.password}
                  </p>
                )} */}

                <div className="text-center">
                  <button className="border px-2 mt-3 cursor-pointer">
                    Login
                  </button>
                </div>
              </div>
            </Form>
          )}
        </Formik>
      </div>

      <Dasboard />
    </>
  );
};

export default LoginForm;
