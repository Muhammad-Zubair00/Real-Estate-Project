import React, { useContext } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useFormik } from 'formik';
import { ValidateLogin } from '../Schema/ValidateLogin';
import { LoginContext } from '../Context/LogInContext';

function Login() {
  const { setLoggedIn } = useContext(LoginContext);
  const navigate = useNavigate();

  const {values, handleBlur, handleChange, handleSubmit, errors, touched} = useFormik({
    initialValues: { email: '',password: '' },
    validationSchema: ValidateLogin,
    
    onSubmit: (values) => {
      const { email, password } = values;

      const userData = JSON.parse(localStorage.getItem('userData'));

      const user = userData.find(
        (user) => user.email === email && user.password === password
      );
      localStorage.setItem("currentUser", JSON.stringify(user.name))
      localStorage.setItem("currentUserId", JSON.stringify(user.userId))

      if (user) {
        toast.success('Logged In');
        setLoggedIn(true);
        navigate('/');
      } else {
        toast.error('User Not Found');
      }
    },
  });

  return (
    <div className="flex justify-center items-center min-h-screen text-t-white bg-dark">
      <div className="w-full max-w-md p-8 rounded-lg shadow-xl bg-dark2">
        <div className="flex justify-center font-bold text-3xl">
          <h1>Login Page</h1>
        </div>
        <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm/6 font-medium">
                Email address
              </label>
              <div className="mt-2">
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="off"
                  placeholder="Enter your email"
                  value={values.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className="w-full mt-2 px-3 py-2 border border-gray-300 rounded-lg shadow-sm text-t-Black"
                />
                {touched.email && errors.email ? (
                  <p className="text-red-500 text-sm">{errors.email}</p>
                ) : null}
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm/6 font-medium">
                Password
              </label>
              <div className="mt-2">
                <input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="Enter your password"
                  value={values.password}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className="w-full mt-2 px-3 py-2 border border-gray-300 rounded-lg shadow-sm text-t-Black"
                />
                {touched.password && errors.password ? (
                  <p className="text-red-500 text-sm">{errors.password}</p>
                ) : null}
              </div>
            </div>

            <div>
              <button
                type="submit"
                className="flex w-full justify-center rounded-md bg-btnColor px-3 py-1.5 text-sm/6 font-semibold text-white shadow-sm hover:bg-btn-HColor focus-visible:outline"
              >
                Sign in
              </button>
            </div>
            <p className="mt-6 text-sm text-center">
              Don't have an account?{' '}
              <NavLink to="/registration" className="text-btnColor hover:underline">
                Register
              </NavLink>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
