import React from "react";
import * as yup from "yup";
import { useNavigate } from "react-router-dom";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import { axiosInstance } from "../../axios.config";
import { login } from "../../store/features/userSlice";
import { useDispatch } from "react-redux";
import { useTranslation, Trans } from "react-i18next";

let schema = yup.object().shape({
  username: yup.string().required(),
  password: yup.string().min(6).max(8).required(),
});

function Login() {
  const { t, i18n } = useTranslation();
  const submitHandler = (data) => {
    axiosInstance
      .post("/auth/login", data)
      .then((response) => {
        console.log(response);
        dispatch(login(response.data.user));
        navigate("/disease-detection");
      })
      .catch((error) => {
        console.log(error);
      });
  };
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: yupResolver(schema) });
  const navigate = useNavigate();

  const dispatch = useDispatch();
  console.log(errors);

  return (
    <form
      className="grid grid-rows-6 grid-flow-col gap-4 h-full w-11/12 mx-auto"
      autoComplete="true"
      onSubmit={handleSubmit(submitHandler)}
    >
      <div className="row-span-2">
        <label className="block">
          <span className="after:content-['*'] after:ml-0.5 after:text-red-400 block text-sm font-medium text-slate-200">
            {t("description.auth.0")}
          </span>
          <input
            type="username"
            name="username"
            className={`mt-1 px-3 py-2 bg-slate-900/80 text-slate-100 border shadow-sm border-slate-700 placeholder-slate-400 focus:outline-none  block w-full rounded-xl sm:text-sm focus:ring-1 ${
              errors && errors.username
                ? "border-red-400 focus:border-red-500 focus:ring-red-500"
                : "focus:border-amber-300 focus:ring-amber-300"
            }`}
            placeholde="******"
            {...register("username")}
          />
        </label>
        {errors && errors.username ? (
          <p className="text-red-500 text-sm italic ml-6 py-2">
            {errors.username.message}
          </p>
        ) : (
          <></>
        )}
      </div>
      <div className="row-span-2">
        <label className="block">
          <span className="after:content-['*'] after:ml-0.5 after:text-red-400 block text-sm font-medium text-slate-200">
            {t("description.auth.1")}
          </span>
          <input
            type="password"
            name="password"
            className={`mt-1 px-3 py-2 bg-slate-900/80 text-slate-100 border shadow-sm border-slate-700 placeholder-slate-400 focus:outline-none  block w-full rounded-xl sm:text-sm focus:ring-1 ${
              errors && errors.password
                ? "border-red-400 focus:border-red-500 focus:ring-red-500"
                : "focus:border-amber-300 focus:ring-amber-300"
            }`}
            placeholde="******"
            {...register("password")}
          />
        </label>
        {errors && errors.password ? (
          <p className="text-red-500 text-sm italic ml-6 py-2">
            {errors.password.message}
          </p>
        ) : (
          <></>
        )}
      </div>
      <div className="flex row-span-2">
        <input
          type="submit"
          value={t("description.auth.3")}
          className="mx-auto h-11 w-44 bg-gradient-to-r from-amber-300 to-orange-500 text-slate-950 rounded-full font-semibold shadow-lg shadow-amber-300/20 hover:brightness-110 cursor-pointer transition"
        />
      </div>
    </form>
  );
}

export default Login;
