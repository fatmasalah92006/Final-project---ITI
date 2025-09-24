import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

function Checkout() {
  const initialValues = {
    name: "",
    address: "",
    card: "",
  };

  const validationSchema = Yup.object({
    name: Yup.string().required("Required"),
    address: Yup.string().required("Required"),
    card: Yup.string()
      .matches(/^[0-9]{16}$/, "Card must be 16 digits")
      .required("Required"),
  });

  const handleSubmit = (values, { resetForm }) => {
    console.log("Order submitted:", values);
    alert("✅ Order placed successfully!");
    resetForm();
  };

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h2 className="text-2xl font-bold mb-4">Checkout</h2>
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        <Form className="space-y-4">
          <div>
            <label className="block font-medium">Name</label>
            <Field
              name="name"
              className="w-full border p-2 rounded"
              placeholder="John Doe"
            />
            <ErrorMessage
              name="name"
              component="div"
              className="text-red-600 text-sm"
            />
          </div>

          <div>
            <label className="block font-medium">Address</label>
            <Field
              name="address"
              className="w-full border p-2 rounded"
              placeholder="123 Street, City"
            />
            <ErrorMessage
              name="address"
              component="div"
              className="text-red-600 text-sm"
            />
          </div>

          <div>
            <label className="block font-medium">Card Number</label>
            <Field
              name="card"
              className="w-full border p-2 rounded"
              placeholder="1234123412341234"
            />
            <ErrorMessage
              name="card"
              component="div"
              className="text-red-600 text-sm"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Place Order
          </button>
        </Form>
      </Formik>
    </div>
  );
}

export default Checkout;