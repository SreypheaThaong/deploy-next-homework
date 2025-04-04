import { Star } from "lucide-react";
import React from "react";
import CardComponent from "./card";

export default function TaskComponent({ task, workspace }) {
  console.log("Task : ", task);
  console.log("taks ");
  return (
    <div className="mx-auto container space-y-5">
      <div className="flex justify-between pr-10">
        {" "}
        <h1 className="text-2xl font-bold capitalize">
          {workspace?.payload?.workspaceName}
        </h1>
        <Star />
      </div>
      <div className="grid grid-cols-3 gap-4">
        {/* Not start */}
        <div>
          <h1> Not Started</h1>
          <div>
            {task.payload
              ?.filter((item) => item?.status === "NOT_STARTED")
              ?.map((item) => (
                <CardComponent
                  key={item?.taskId}
                  title={item?.taskTitle}
                  detail={item?.taskDetails}
                  tag={item?.tag}
                  status={item?.status}
                  start={item?.stratDate}
                  end={item?.endDate}
                />
              ))}
          </div>
        </div>
        <div>
          <h1> IN PROGRESS</h1>
          <div>
            {task.payload
              ?.filter((item) => item?.status === "IN_PROGRESS")
              ?.map((item) => (
                <CardComponent
                  key={item?.taskId}
                  title={item?.taskTitle}
                  detail={item?.taskDetails}
                  tag={item?.tag}
                  status={item?.status}
                  start={item?.stratDate}
                  end={item?.endDate}
                />
              ))}
          </div>
        </div>
        <div>
          <h1> FINISHED</h1>
          <div>
            {task.payload
              ?.filter((item) => item?.status === "FINISHED")
              ?.map((item) => (
                <CardComponent
                  key={item?.taskId}
                  title={item?.taskTitle}
                  detail={item?.taskDetails}
                  tag={item?.tag}
                  status={item?.status}
                  start={item?.startDate}
                  end={item?.endDate}
                />
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
