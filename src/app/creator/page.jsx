"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import CreatorDashboardPage from "../../pages/CreatorDashboardPage";
import LoadingState from "../../components/LoadingState";

export default function Page() {
  const router = useRouter();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("user");
      const user =
        storedUser && storedUser !== "undefined" && storedUser !== "null"
          ? JSON.parse(storedUser)
          : null;

      if (user?.role !== "creator") {
        router.replace("/");
        router.refresh();
        return;
      }
    } catch {
      router.replace("/");
      router.refresh();
      return;
    } finally {
      setReady(true);
    }
  }, [router]);

  if (!ready) return <LoadingState label="Loading..." />;
  return <CreatorDashboardPage />;
}

