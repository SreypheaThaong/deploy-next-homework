"use client";
import React, { useState } from "react";
import { CirclePlus, Ellipsis, Star } from "lucide-react";
import { useSearchParams, useRouter } from "next/navigation";
import PopUpComponent from "./PopUpComponent";

export default function WorkSpaceSidebarComponent({ workspace }) {
  const router = useRouter();
  console.log("Workspace in component : ", workspace);
  const [workspaceData, setWorkspaceData] = useState();
  const handleclick = (id) => {
    setWorkspaceData((prev) => {
      prev?.payload?.map((item) => item.workspaceId === id);
    });
    setWorkspaceData(id);
    router.push("/workspace/" + id);
    console.log("Workspace data before click : ", workspaceData);
  };

  return (
    <div className="mt-3 space-y-2">
      <div className="flex items-center justify-between p-2">
        <h1 className="text-gray-500 text-lg font-bold">WorkSpace</h1>
        <PopUpComponent />
      </div>
      <div className="">
        {workspace?.payload?.map((item) => (
          <div
            key={item?.workspaceId}
            className="flex justify-between cursor-pointer hover:bg-gray-200 px-2 rounded-lg"
            onClick={() => handleclick(item?.workspaceId)}>
            <p className="text-sm font-bold  p-2">{item.workspaceName}</p>
            <Ellipsis />
          </div>
        ))}
      </div>
      <div className="flex items-center  justify-between p-2">
        <h1 className="text-gray-500 text-lg font-bold">Favorite</h1>
        <Star className="stroke-gray-500" />
      </div>
    </div>
  );
}
