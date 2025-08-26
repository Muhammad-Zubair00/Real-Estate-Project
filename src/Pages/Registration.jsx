import React, { useContext } from "react";
import { useFormik } from "formik";
import { validRegisteration } from "../Schema/validateRegistration";
import { NavLink, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { LoginContext } from "../Context/LogInContext";
import 'react-toastify/dist/ReactToastify.css';

const users={
  name: "",
  email: "",
  password: "",
  confirm_password: ""
};

function Registration() {
  const { setLoggedIn } = useContext(LoginContext);
  const navigate = useNavigate();
  let userArr =[];

    const {values, errors, touched, handleBlur, handleChange, handleSubmit}= useFormik({
        initialValues : users,
        validationSchema : validRegisteration,

        onSubmit: (values, action)=>{  
          userArr = JSON.parse(localStorage.getItem("userData")) || [];

          const userId = userArr.length +1;
          values.userId = userId;
          userArr.push(values);

          localStorage.setItem("currentUser", JSON.stringify(values.name))
          localStorage.setItem("currentUserId", JSON.stringify(values.userId))
          localStorage.setItem("userData", JSON.stringify(userArr));

          setLoggedIn(true);
          action.resetForm()
          toast.success('Registered');
          navigate("/")
        },
    });
    
 
    return (
    <div className="flex justify-center items-center min-h-screen bg-dark text-t-white">
      <div className="w-full max-w-md p-8 rounded-lg shadow-xl bg-dark2">
        <h2 className="text-3xl font-bold text-center mb-6">
          Registration Form
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label
              htmlFor="name"
              className="block text-sm font-medium">
              Name
            </label>
            <input
              type="name"
              autoComplete="off"
              name="name"
              id="name"
              placeholder="Enter Your Name"
              value={values.name}
              onChange={handleChange}
              onBlur={handleBlur}
              className="w-full mt-2 px-3 py-2 border border-gray-300 rounded-lg shadow-sm text-t-Black"
            />
            {errors.name && touched.name? <p className="text-sm text-red-600">{errors.name}</p> : null}
          </div>
          <div className="mb-4">
            <label
              htmlFor="email"
              className="block text-sm font-medium">
              Email
            </label>
            <input
              type="email"
              autoComplete="off"
              name="email"
              id="email"
              placeholder="Enter Your Email"
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              className="w-full mt-2 px-3 py-2 border border-gray-300 rounded-lg shadow-sm text-t-Black"
            />
            {errors.email && touched.email? <p className="text-sm text-red-600">{errors.email}</p> : null}
          </div>
          <div className="mb-4">
            <label
              htmlFor="password"
              className="block text-sm font-medium">
              Password
            </label>
            <input
              type="password"
              autoComplete="off"
              name="password"
              id="password"
              placeholder="Enter Password"
              value={values.password}
              onChange={handleChange}
              onBlur={handleBlur}
              className="w-full mt-2 px-3 py-2 border border-gray-300 rounded-lg shadow-sm text-t-Black"
            />
            {errors.password && touched.password? <p className="text-sm text-red-600">{errors.password}</p> : null}
          </div>
          <div className="mb-4">
            <label
              htmlFor="confirm_password"
              className="block text-sm font-medium">
              Confirm Password
            </label>
            <input
              type="password"
              autoComplete="off"
              name="confirm_password"
              id="confirm_password"
              placeholder="Confirm Password"
              value={values.confirm_password}
              onChange={handleChange}
              onBlur={handleBlur}
              className="w-full mt-2 px-3 py-2 border border-gray-300 rounded-lg shadow-sm text-t-Black"
            />
          {errors.confirm_password && touched.confirm_password? <p className="text-sm text-red-600">{errors.confirm_password}</p> : null}
          </div>
          <button
            type="submit"
            className="w-full py-2 px-4 bg-btnColor hover:bg-btn-HColor text-white rounded-lg shadow-md ">
            Register
          </button>
        </form>
        <p className="mt-6 text-sm text-center">
          Already have an acount?{" "}
          <NavLink to="/logIn" className="text-btnColor hover:underline">
            Log In
          </NavLink>
        </p>
      </div>
    </div>
  );
}

export default Registration;
