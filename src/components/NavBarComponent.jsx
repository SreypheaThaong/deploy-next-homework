import React from "react";
import { ChevronRight, Bell } from "lucide-react";
import Image from "next/image";
import { userService } from "@/services/userService";

export default async function NavBarComponent({ workspace }) {
  console.log("NavBarComponent : ", workspace);
  const user = await userService();
  console.log("User in main : ", user);
  const userPayload = user?.payload;
  console.log("usrPa", userPayload?.username);
  return (
    <div className="flex justify-between">
      <div className="flex items-center gap-3 p-5">
        <h1>Workspace</h1>
        <ChevronRight />
        <h1>{workspace?.payload?.workspaceName}</h1>
      </div>
      <div className="flex gap-2 items-center justify-between p-5">
        <Bell />
        <div className="flex items-center gap-3">
          <Image
            src={`${userPayload?.profile}`}
            alt="profile"
            width={40}
            height={40}
            className="rounded-full"
          />
          <div>
            <h1 className="capitalize">{user?.payload?.username}</h1>
            <p className="text-sm text-blue-500">{user?.payload?.email}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
