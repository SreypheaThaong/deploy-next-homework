import headerToken from "@/lib/headerToken";

export const userService = async () => {
  const headers = await headerToken();
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_AUTH_BASE_URL}/user`,
    {
      headers,
    }
  );
  const user = await response.json();
  console.log("User : ", user);
  return user;
};
