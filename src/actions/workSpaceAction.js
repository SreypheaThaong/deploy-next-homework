"use server";

import { createWorkSpace } from "@/services/workSpaceService";
import { revalidateTag } from "next/cache";

export const createWorkSpaceAction = async (request) => {
  console.log("Create WorkSpace Action : ", request);
  const workspace = await createWorkSpace(request);
  revalidateTag("workspace");
  console.log("Workspace Action : ", workspace);
  return workspace;
};
