"use client";

import { useEffect, useState } from "react";

interface SidebarItem {
  id: number;
  label: string;
  path: string;
  icon: string;
}

export function useSidebar() {
  const [items, setItems] = useState<SidebarItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSidebar = async () => {
      try {
        const response = await fetch("/api/sidebar");

        const data = await response.json();

        setItems(data);
      } catch (error) {
        console.error(
          "Failed to fetch sidebar:",
          error
        );
      } finally {
        setLoading(false);
      }
    };

    fetchSidebar();
  }, []);

  return { items, loading };
}