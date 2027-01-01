"use client";

import { useSearchParams } from "next/navigation";
import { AuthForm } from "@/components/auth-form";

export function RegisterForm() {
  const searchParams = useSearchParams();
  const plan = searchParams.get("plan");
  const selectedPlan =
    plan === "plus"
      ? "Plus"
      : plan === "premium"
        ? "Premium"
        : plan === "free"
          ? "Ücretsiz"
          : undefined;

  return <AuthForm mode="register" selectedPlan={selectedPlan} />;
}
