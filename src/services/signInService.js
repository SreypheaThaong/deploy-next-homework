export const singInSerivce = async (user) => {
  const reponse = await fetch(
    `${process.env.NEXT_PUBLIC_AUTH_BASE_URL}/auth/login`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(user),
    }
  );
  const signedInUser = await reponse.json();
  return signedInUser;
};
