import NavBarComponent from "@/components/NavBarComponent";
import TaskComponent from "@/components/TaskComponent";
import { getAlltaskService } from "@/services/taskService";
import { getWorkSpaceById } from "@/services/workSpaceService";
import React from "react";

export default async function page({ params }) {
  const { id } = await params;
  const task = await getAlltaskService(id);

  const workspace = await getWorkSpaceById(id);
  return (
    <div>
      <NavBarComponent workspace={workspace} />
      {/* <h1 className="text-3xl font-bold underline">Task</h1> */}
      <div className="mx-auto container">
        {" "}
        <TaskComponent task={task} workspace={workspace} />
      </div>
    </div>
  );
}
