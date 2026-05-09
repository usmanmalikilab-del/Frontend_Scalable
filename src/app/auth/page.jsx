"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import AuthPage from "../../pages/AuthPage";

export default function Page() {
  const router = useRouter();

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("user");
      if (storedUser && storedUser !== "undefined" && storedUser !== "null") {
        router.replace("/");
        router.refresh();
      }
    } catch {
      // ignore
    }
  }, [router]);

  return (
    <AuthPage
      onAuthSuccess={() => {
        router.replace("/");
        router.refresh();
      }}
    />
  );
}

