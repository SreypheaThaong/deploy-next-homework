"use server";

import { signIn } from "@/auth";

export const signInAction = async (formData) => {
  console.log("Form  Data : ", formData.get("email"), formData.get("password"));
  const email = formData.get("email");
  const password = formData.get("password");

  //   console.log("User Data : ", userData);
  await signIn("credentials", {
    email,
    password,
    redirectTo: "/workspace",
  });
};
