// src/components/Register/index.js
import React, { useState, useEffect } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import ReactHookFormControl from "../ReactHookFormControl/ReactHookFormControl";
import "./index.css";
import { regex } from "../../utils";

const arraySelect = [
  { key: "Ho Chi Minh", value: "hcm" },
  { key: "Ha Noi", value: "hn" },
];

const arrayRadio = [
  { key: "Male", value: "male" },
  { key: "Female", value: "female" },
];

const arrayCheckbox = [
  { key: "ReactJS", value: "reactJS" },
  { key: "NextJS", value: "nextJS" },
];

const Register = () => {
  const [formValue, setFormValue] = useState({});

  const defaultValues = {
    email: "",
    url: "",
    description: "",
    select: "",
    radio: "male",
    checkbox: [],
    age: "",
    datePicker: null, // dayjs | null
    password: "",
    rePassword: "",
  };

  const validationSchema = Yup.object({
    email: Yup.string()
      .matches(regex.email, "Invalid email format")
      .required("Required"),

    url: Yup.string()
      .matches(regex.url, "Invalid URL format")
      .required("Required"),

    password: Yup.string().trim().required("Required"),

    rePassword: Yup.string()
      .trim()
      .required("Required")
      .oneOf([Yup.ref("password")], "Password must match"),

    age: Yup.number()
      .transform((value, originalValue) =>
        originalValue === "" ? undefined : value
      )
      .max(100, "Too Old!")
      .required("Required")
      .positive()
      .integer(),

    description: Yup.string().required("Required"),
    select: Yup.string().required("Required"),
    radio: Yup.string().required("Required"),

    checkbox: Yup.array()
      .min(1, "Please select at least one option")
      .required("Required"),

    datePicker: Yup.mixed().required("Required").nullable(),
  });

  const methods = useForm({
    defaultValues,
    resolver: yupResolver(validationSchema),
    mode: "onTouched", // validate khi blur lần đầu
    reValidateMode: "onChange", // sau đó thay đổi là validate lại
  });

  // ----- sync password & rePassword realtime -----
  const {
    watch,
    trigger,
    formState: { touchedFields },
  } = methods;

  const passwordValue = watch("password");
  const rePasswordValue = watch("rePassword");

  useEffect(() => {
    const rePasswordTouched = touchedFields?.rePassword;

    // Nếu user chưa từng chạm / nhập gì vào rePassword thì không validate
    if (!rePasswordTouched && !rePasswordValue) return;

    // Khi password hoặc rePassword đổi → re-validate rePassword
    trigger("rePassword");
  }, [passwordValue, rePasswordValue, touchedFields, trigger]);
  // ------------------------------------------------

  const onSubmit = (values) => {
    const dateFormat = values.datePicker;
    console.log(values);

    setFormValue({
      ...values,
      datePicker: dateFormat ? dateFormat.format("YYYY-MM-DD, HH-mm-ss") : null,
    });

    alert("123");
  };

  return (
    <FormProvider {...methods}>
      <div className="register-main">
        <form className="register" onSubmit={methods.handleSubmit(onSubmit)}>
          <div>
            <ReactHookFormControl
              control="input"
              type="email"
              label="Email"
              name="email"
              placeholder="Input email"
            />
          </div>

          <div>
            <ReactHookFormControl
              control="input"
              type="text"
              label="Url"
              name="url"
              placeholder="Input url. Example: https://google.com"
            />
          </div>

          <div>
            <ReactHookFormControl
              control="input"
              type="text"
              label="Password"
              name="password"
              placeholder="Input password"
              isPassword={true}
            />
          </div>

          <div>
            <ReactHookFormControl
              control="input"
              type="text"
              label="Age"
              name="age"
              placeholder="Input age"
            />
          </div>

          <div>
            <ReactHookFormControl
              control="input"
              type="text"
              label="Re-password"
              name="rePassword"
              placeholder="Input re-password"
              isPassword={true}
            />
          </div>

          <div>
            <ReactHookFormControl
              control="textarea"
              type="text"
              label="Description"
              name="description"
              placeholder="Input description"
            />
          </div>

          <div>
            <ReactHookFormControl
              control="select"
              type="text"
              label="City"
              options={arraySelect}
              name="select"
              placeholder="Choose select 1"
            />
          </div>

          <div>
            <ReactHookFormControl
              control="radio"
              label="Radio"
              name="radio"
              options={arrayRadio}
            />
          </div>

          <div>
            <ReactHookFormControl
              control="checkbox"
              label="Checkbox"
              name="checkbox"
              options={arrayCheckbox}
            />
          </div>

          <div>
            <ReactHookFormControl
              control="date"
              type="text"
              label="Date"
              name="datePicker"
              placeholder="Choose date picker"
            />
          </div>

          <div className="btn-main">
            <button className="btn" type="submit">
              Submit
            </button>
          </div>
        </form>

        <div className="data">{JSON.stringify(formValue)}</div>
      </div>
    </FormProvider>
  );
};

export default Register;
