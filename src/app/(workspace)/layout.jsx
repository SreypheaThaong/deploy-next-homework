import React from "react";
import { getAllWorkspaces } from "@/services/workSpaceService";
import WorkSpaceSidebarComponent from "@/components/WorkSpaceSidebarComponent";
import "../globals.css";
import LogOutComponent from "@/components/LogOutComponent";
import { userService } from "@/services/userService";
import NavBarComponent from "@/components/NavBarComponent";
import SideBarComponent from "@/components/SideBarComponent";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
export const metadata = {
  title: {
    template: "%s | Monster",
    default: "Todo List | Monster",
  },
  description: "Homework 006 - Next.js",
};

export default async function layout({ children }) {
  const workspace = await getAllWorkspaces();
  // console.log("Workspace : ", workspace);

  return (
    <html>
      <body>
        <SidebarProvider>
          <SideBarComponent workspace={workspace} />
          <SidebarTrigger />
          <main className="w-full">{children}</main>
        </SidebarProvider>
      </body>
    </html>
  );
}
