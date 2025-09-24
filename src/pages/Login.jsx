import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useNavigate, useLocation, Link } from "react-router-dom";
import useAuth from "../context/useAuth";
import axios from "axios";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/profile";

  return (
    <div className="mt-20 flex justify-center">
      <div className="w-full max-w-md bg-white rounded shadow p-6">
        <h2 className="text-2xl font-bold mb-4">Login</h2>

        <Formik
          initialValues={{ username: "", password: "" }}
          validationSchema={Yup.object({
            username: Yup.string().required("Required"),
            password: Yup.string().min(6,"Too short").required("Required"),
          })}
          onSubmit={async (values, { setSubmitting, setErrors }) => {
            try {
              const res = await axios.post("https://dummyjson.com/auth/login", {
                username: values.username,
                password: values.password,
              });

              login(res.data); // res.data => user + token
              navigate(from, { replace: true });
            } catch (err) {
              console.error(err);
              setErrors({ password: "Invalid username or password" });
            } finally {
              setSubmitting(false);
            }
          }}
        >
          <Form className="flex flex-col gap-3">
            <div>
              <label className="block mb-1">Username</label>
              <Field name="username" className="w-full p-2 border rounded" />
              <ErrorMessage name="username" component="div" className="text-red-500 text-sm" />
            </div>

            <div>
              <label className="block mb-1">Password</label>
              <Field name="password" type="password" className="w-full p-2 border rounded" />
              <ErrorMessage name="password" component="div" className="text-red-500 text-sm" />
            </div>

            <button type="submit" className="bg-green-600 text-white py-2 rounded mt-2">Login</button>
          </Form>
        </Formik>

        <p className="mt-4 text-sm">
          Don’t have an account? <Link to="/register" className="text-green-600">Register</Link>
        </p>
      </div>
    </div>
  );
}