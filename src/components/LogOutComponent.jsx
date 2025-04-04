import React from "react";
import { Button } from "./ui/button";
import { LogOut } from "lucide-react";
import { signOutAction } from "@/actions/signOutAction";

export default function LogOutComponent() {
  return (
    <div className="mx-auto my-12 flex flex-col gap-6 items-center justify-center">
      <form action={signOutAction}>
        <Button
          className={"bg-persian-green text-white py-2.5 rounded-lg font-bold"}>
          <LogOut /> Log out
        </Button>
      </form>
    </div>
  );
}
