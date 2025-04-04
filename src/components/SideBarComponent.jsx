import React from "react";
import WorkSpaceSidebarComponent from "./WorkSpaceSidebarComponent";
import LogOutComponent from "./LogOutComponent";
import Logo from "./logo";
import { Sidebar } from "./ui/sidebar";

export default function SideBarComponent({ workspace }) {
  return (
    <Sidebar>
      <div className="">
        <div className="flex flex-col p-3 space-y-2">
          <div className="mt-2">
            {" "}
            <Logo />
          </div>
          <WorkSpaceSidebarComponent workspace={workspace} />
        </div>
        <LogOutComponent />
      </div>
    </Sidebar>
  );
}
