
import React from "react";
import {
  Building2,
  Bot,
  BookOpen,
  Settings2,
  Grid2X2,
  ChartPie,
  Map,
  MoreHorizontal,
  ChevronDown,
  ChevronRight,
  PanelLeft,
} from "lucide-react";

const menuItems = [
  { name: "Models", icon: Bot },
  { name: "Documentation", icon: BookOpen },
  { name: "Settings", icon: Settings2 },
];

const projects = [
  { name: "Design Engineering", icon: Grid2X2 },
  { name: "Sales & Marketing", icon: ChartPie },
  { name: "Travel", icon: Map },
];

export default function Sidebar({ open = true, onToggle }) {
  return (
    <aside
      className={`
        flex h-full shrink-0 flex-col
        border-r border-[#292929]
        bg-[#171717] text-white
        transition-all duration-300
        ${open ? "w-80" : "w-0 overflow-hidden"}
      `}
    >
      {/* Workspace */}
      <div className="flex h-[90px] items-center justify-between px-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600">
            <Building2 size={21} />
          </div>

          <div>
            <h2 className="text-base font-semibold">Acme Inc</h2>
            <p className="text-sm text-gray-300">Enterprise</p>
          </div>
        </div>

        <button className="rounded-md p-2 hover:bg-[#292929]">
          <ChevronDown size={19} />
        </button>
      </div>

      {/* Main navigation */}
      <div className="px-3">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.name}
              className="flex h-10 w-full items-center justify-between rounded-lg px-3 text-[15px] font-medium text-gray-200 transition hover:bg-[#292929]"
            >
              <span className="flex items-center gap-3">
                <Icon size={19} strokeWidth={1.8} />
                {item.name}
              </span>

              <ChevronRight size={18} />
            </button>
          );
        })}
      </div>

      {/* Projects */}
      <div className="mt-7 px-3">
        <p className="mb-3 px-2 text-sm font-semibold text-gray-400">
          Projects
        </p>

        {projects.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.name}
              className="flex h-10 w-full items-center gap-3 rounded-lg px-3 text-[15px] font-medium text-gray-200 transition hover:bg-[#292929]"
            >
              <Icon size={19} strokeWidth={1.8} />
              {item.name}
            </button>
          );
        })}

        <button className="flex h-10 w-full items-center gap-3 rounded-lg px-3 text-[15px] font-medium text-gray-400 transition hover:bg-[#292929] hover:text-white">
          <MoreHorizontal size={20} />
          More
        </button>
      </div>

      {/* User profile */}
      <div className="mt-auto p-5">
        <button className="flex w-full items-center justify-between rounded-lg py-2 text-left hover:bg-[#292929]">
          <div className="flex items-center gap-3">
            <img
              src="https://api.dicebear.com/9.x/adventurer/svg?seed=shadcn"
              alt="Profile"
              className="h-10 w-10 rounded-full border border-gray-600"
            />

            <div>
              <h3 className="text-base font-semibold">shadcn</h3>
              <p className="text-sm text-gray-300">
                itzme@gmail.com
              </p>
            </div>
          </div>

          <ChevronDown size={19} />
        </button>
      </div>
    </aside>
  );
}
