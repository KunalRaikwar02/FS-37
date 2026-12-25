import React, { useState } from "react";
import { set, useForm } from "react-hook-form";
import { nanoid } from "nanoid";

const Form = ({ setUsers, setToggle, users, updatedData, setUpdatedData }) => {
  let {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    mode: "onChange",
    defaultValues: updatedData,
  });

  let formSubmit = (data) => {
    if (updatedData) {
      // setUsers((prev) => {
      //   return prev.map((val) => {
      //     return val.id === updateData.id ? {...data} : val
      //   })
      // })

      let updatedUsers = users.map((val) => {
        return val.id === updatedData.id
          ? { ...data, id: updatedData.id }
          : val;
      });

      setUsers(updatedUsers);
      localStorage.setItem("users", JSON.stringify(updatedUsers));
    } else {
      let arr = [...users, { ...data, id: nanoid() }];
      setUsers(arr);
      localStorage.setItem("users", JSON.stringify(arr));
    }

    reset();
    setUpdatedData(null);
    setToggle((prev) => !prev);
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <h1 className="text-xl font-bold">Create User</h1>

      <form
        onSubmit={handleSubmit(formSubmit)}
        className="w-90 flex flex-col gap-3 p-4 rounded border-2 border-black"
      >
        <input
          {...register("name", {
            required: "Name is required",
            pattern: {
              value: /^\S.*$/,
              message: "Blank spaces is not allowed",
            },
          })}
          className="p-2 rounded outline-0 border boder-black"
          type="text"
          placeholder="Name"
        />
        {errors.name && <p className="text-red-600">{errors.name.message}</p>}

        <input
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
              message: "Please enter valid email ",
            },
          })}
          className="p-2 rounded outline-0 border boder-black"
          type="email"
          placeholder="Email"
        />
        {errors.email && <p className="text-red-600">{errors.email.message}</p>}

        <input
          {...register("mobile", {
            required: "Mobile is required",
            minLength: { value: 10, message: "Minimum 10 digit are required" },
            maxLength: { value: 10, message: "Maximum 10 digit are required" },
          })}
          className="p-2 rounded outline-0 border boder-black"
          type="number"
          placeholder="Mobile"
        />
        {errors.mobile && (
          <p className="text-red-600">{errors.mobile.message}</p>
        )}

        <input
          {...register("image", {
            required: "Image is required",
          })}
          className="p-2 rounded outline-0 border boder-black"
          type="url"
          placeholder="Image"
        />
        {errors.image && <p className="text-red-600">{errors.image.message}</p>}

        <button className="text-white bg-blue-700 p-2 rounded-xl cursor-pointer">
          Add User
        </button>
      </form>
    </div>
  );
};

export default Form;
