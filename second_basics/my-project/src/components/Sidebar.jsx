
import React, { useState } from "react";
import { PanelLeft } from "lucide-react";
import Sidebar from "./ui/sidebar";

export default function SidebarComponent() {
  const [open, setOpen] = useState(true);

  return (
    <div className=" siiderbar fixed left-0 top-17 p-[5px] text-white bg-transparent z-50">
      <div className="flex h-[calc(100vh-10px)] overflow-hidden rounded-[24px] bg-transparent">

        {/* Sidebar */}
        <Sidebar
          open={open}
          onToggle={() => setOpen(!open)}
        />

        {/* Main Content */}
        <main className="w-64 flex-1 bg-transparent">
          <div className="flex h-20 items-center px-5">
            <button
              onClick={() => setOpen(!open)}
              className="rounded-md p-2 transition hover:bg-[#222]"
            >
              <PanelLeft size={21} strokeWidth={1.8} />
            </button>
          </div>
        </main>

      </div>
    </div>
  );
}
