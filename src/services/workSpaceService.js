import headerToken from "@/lib/headerToken";

// get all workspaces
export const getAllWorkspaces = async () => {
  const headers = await headerToken();
  console.log("Header : ", headers);
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_AUTH_BASE_URL}/workspaces`,
    {
      headers,
      //   credentials: "include",
    }
  );
  console.log("Response All work space : ", response.status);
  if (response.status !== 200) {
    throw new Error("Failed to fetch workspaces");
  }
  console.log("Response : ", response);
  const workspaces = await response.json();
  console.log("Workspaces : ", workspaces);
  return workspaces;
};

export const getWorkSpaceById = async (id) => {
  const headers = await headerToken();
  console.log("Header : ", headers);
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_AUTH_BASE_URL}/workspace/${id}`,
    {
      headers,
      //   credentials: "include",
    }
  );
  console.log("Response : ", response);
  const workspaces = await response.json();
  console.log("Workspaces id: ", workspaces);
  return workspaces;
};

export const createWorkSpace = async (request) => {
  const headers = await headerToken();
  // console.log("Header : ", headers);
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_AUTH_BASE_URL}/workspace`,
    {
      method: "POST",
      headers,
      body: JSON.stringify(request),
    }
  );
  const workspaces = await response.json();
  console.log("Workspaces in Service create : ", workspaces);
  return workspaces;
};
