import headerToken from "@/lib/headerToken";

export const getAlltaskService = async (id) => {
  const headers = await headerToken();
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_AUTH_BASE_URL}/tasks/workspace/${id}`,
    {
      headers,
    }
  );
  console.log("Response Service: ", response);
  const task = await response.json();
  console.log("Task : ", task);
  return task;
};
