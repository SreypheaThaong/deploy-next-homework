import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Clock, Ellipsis } from "lucide-react";
import React from "react";
import { format, parseISO } from "date-fns";

export default function CardComponent({
  title,
  detail,
  tag,
  status,
  start,
  end,
}) {
  console.log("start", start);
  console.log("Card: ", title, detail, tag, status, start, end);

  return (
    <div className="border border-gray-300 rounded-xl mt-4">
      <div className="p-5">
        <div className="flex justify-between">
          <h2 className="text-xl font-bold capitalize">{title}</h2>
          <Ellipsis />
        </div>

        {/* task detials */}
        <p className="line-clamp-2 text-light-steel-blue my-2 h-12">
          {detail ? detail : "No Description"}
        </p>

        <div className="flex justify-between items-center mt-4">
          {/* tag */}
          <p className="bg-purple-100 text-purple-500 py-1.5 px-3 rounded-lg">
            {tag}
          </p>
          {/* status */}
          <div
            className={`rounded-full w-8 h-8  ${
              status == "NOT_STARTED"
                ? "bg-watermelon-red"
                : status == "IN_PROGRESS"
                ? "bg-blue-600"
                : "bg-green-700"
            }`}></div>
        </div>
      </div>

      {/* progress */}
      <div className="flex justify-between items-center border-t border-t-gray-300 p-5">
        <Select>
          <SelectTrigger
            className={`w-36 truncate
               ${
                 status == "NOT_STARTED"
                   ? "border-watermelon-red text-watermelon-red"
                   : status == "IN_PROGRESS"
                   ? "border-blue-500 text-blue-500"
                   : "border-green-700 text-green-700"
               }
            `}>
            <SelectValue placeholder={status} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="NOT_STARTED">NOT_STARTED</SelectItem>
            <SelectItem value="IN_PROGRESS">IN_PROGRESS</SelectItem>
            <SelectItem value="FINISHED">FINISHED</SelectItem>
          </SelectContent>
        </Select>

        {/* date */}
        <p className="flex gap-3 text-light-steel-blue">
          <Clock size={22} /> {end}
        </p>
      </div>
    </div>
  );
}
