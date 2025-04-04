"use client";
import React from "react";
import { CirclePlus } from "lucide-react";
import { useState } from "react";
import { createWorkSpaceAction } from "@/actions/workSpaceAction";
export default function PopUpComponent() {
  const [open, setOpen] = useState(false);
  const [workspace, setWorkspace] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!workspace.trim()) return;
    createWorkSpaceAction({ workspace });
    setWorkspace("");
    setOpen(false);
  };
  console.log("handleSubmit : ", workspace);
  return (
    <div>
      <button
        className="w-8 h-8 flex items-center justify-center rounded-xl  bg-none text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition"
        onClick={() => setOpen(true)}
        title="Create Workspace">
        <CirclePlus className="stroke-gray-500" />
      </button>
      {open && (
        <div className="fixed inset-0 bg-black/2 backdrop-blur-md flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-96">
            <h2 className="text-xl font-bold mb-4">New Workspace</h2>
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                value={workspace}
                onChange={(e) => setWorkspace(e.target.value)}
                placeholder="Enter workspace name"
                className="w-full border px-4 py-2 rounded mb-4 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                required
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  className="px-3 py-1 bg-gray-300 rounded hover:bg-gray-400"
                  onClick={() => {
                    setOpen(false);
                    setWorkspace("");
                  }}>
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700">
                  Create
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
