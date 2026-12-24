"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext.jsx";

export default function RootPage() {
  const { account, ready } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!ready) return;
    if (account) {
      router.replace("/dashboard");
    } else {
      router.replace("/login");
    }
  }, [account, ready, router]);

  return null;
}
