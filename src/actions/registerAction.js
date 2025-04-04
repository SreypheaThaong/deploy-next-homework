"use server";
import { registerUser } from "@/services/registerService";
import { redirect } from "next/navigation";
import { use } from "react";

export const registerAction = async (request) => {
  console.log("Register Action : ", request.get("email"));
  const username = request.get("username");
  const email = request.get("email");
  const password = request.get("password");
  console.log("Username : ", username);
  console.log("Email : ", email);
  const data = {
    username,
    password,
    email,
  };
  try {
    await registerUser(username, email, password);
  } catch (error) {
    console.log("Error in register action : ", error);
  }
  redirect("/login");
  //   return user;
};
