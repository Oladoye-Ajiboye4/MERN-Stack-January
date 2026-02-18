import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";

const Forms = () => {
  const formik = useFormik({
    initialValues: {
      fullName: "",
      email: "",
      password: "",
    },

    validationSchema: Yup.object({
      fullName: Yup.string()
        .min(3, "Must be at least 3 characters")
        .required("Required"),
      email: Yup.string().email("Invalid email address").required("Required"),
      password: Yup.string()
        .min(8, "Must be at least 8 characters")
        .required("Required"),
    }),

    onSubmit: (values) => {
      console.log(values);
    },
  });

  return (
    <>
      <h1>Forms</h1>
      <form action="" onSubmit={formik.handleSubmit}>
        <input
          id="fullName"
          type="text"
          placeholder="Enter your name"
          onChange={formik.handleChange}
          value={formik.values.fullName}
          onBlur={formik.handleBlur}
        />
        {formik.touched.fullName && formik.errors.fullName ? (
          <small>{formik.errors.fullName}</small>
        ) : null}
        <input
          id="email"
          type="email"
          placeholder="Enter your email"
          onChange={formik.handleChange}
          value={formik.values.email}
          onBlur={formik.handleBlur}
        />
        {formik.touched.email && formik.errors.email ? (
          <small>{formik.errors.email}</small>
        ) : null}
        <input
          id="password"
          type="password"
          placeholder="Enter your password"
          onChange={formik.handleChange}
          value={formik.values.password}
          onBlur={formik.handleBlur}
        />
        {formik.touched.password && formik.errors.password ? (
          <small>{formik.errors.password}</small>
        ) : null}
        <button type="submit">Submit</button>
      </form>
    </>
  );
};

export default Forms;
