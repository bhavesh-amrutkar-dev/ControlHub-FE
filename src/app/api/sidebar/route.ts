import { NextResponse } from "next/server";

export async function GET() {
  const sidebarItems = [
    {
      id: 1,
      label: "Dashboard",
      path: "/dashboard",
      icon: "LayoutDashboard",
    },
    {
      id: 2,
      label: "Data Management",
      path: "/data-management",
      icon: "Database",
    },
    {
      id: 3,
      label: "Users",
      path: "/users",
      icon: "Users",
    },
    {
      id: 4,
      label: "Activity",
      path: "/activity",
      icon: "ActivitySquare",
    },
    {
      id: 5,
      label: "Settings",
      path: "/settings",
      icon: "Settings",
    },
  ];

  return NextResponse.json(sidebarItems);
}