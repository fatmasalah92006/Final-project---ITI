import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useNavigate, Link } from "react-router-dom";
import useAuth from "../context/useAuth";
import axios from "axios";

export default function Register() {
  const { login } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="mt-20 flex justify-center">
      <div className="w-full max-w-md bg-white rounded shadow p-6">
        <h2 className="text-2xl font-bold mb-4">Register</h2>

        <Formik
          initialValues={{ username: "", email: "", password: "" }}
          validationSchema={Yup.object({
            username: Yup.string().required("Required"),
            email: Yup.string().email("Invalid email").required("Required"),
            password: Yup.string().min(6, "Minimum 6 chars").required("Required"),
          })}
          onSubmit={async (values, { setSubmitting }) => {
            try {
              const res = await axios.post("https://dummyjson.com/users/add", {
                firstName: values.username,
                email: values.email,
                password: values.password,
              });

              
              const userData = { ...res.data, token: "dummy-token" };
              login(userData);

              navigate("/profile", { replace: true });
            } catch (err) {
              console.error(err);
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
              <label className="block mb-1">Email</label>
              <Field name="email" type="email" className="w-full p-2 border rounded" />
              <ErrorMessage name="email" component="div" className="text-red-500 text-sm" />
            </div>

            <div>
              <label className="block mb-1">Password</label>
              <Field name="password" type="password" className="w-full p-2 border rounded" />
              <ErrorMessage name="password" component="div" className="text-red-500 text-sm" />
            </div>

            <button type="submit" className="bg-green-600 text-white py-2 rounded mt-2">Register</button>
          </Form>
        </Formik>

        <p className="mt-4 text-sm">
          Already have an account? <Link to="/login" className="text-green-600">Login</Link>
        </p>
      </div>
    </div>
  );
}