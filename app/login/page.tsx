"use client";

import { useState } from "react";
import { loginAdmin } from "@/lib/actions/auth";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { adminConfig } from "@/lib/config";

export default function LoginPage() {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const result = await loginAdmin(formData);

    if (result?.error) {
      setError(result.error);
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <h1 className="font-display text-2xl mb-2 text-center text-gold">
          {adminConfig.name}
        </h1>
        <p className="mb-8 text-center text-sm text-muted">Sign in to continue</p>
        <form onSubmit={handleLogin} className="space-y-4 rounded-sm border-gold-hairline bg-surface p-6">
          <Input
            label="Email"
            name="email"
            type="email"
            required
          />
          <Input
            label="Password"
            name="password"
            type="password"
            required
          />
          {error ? <p className="text-sm text-red-400">{error}</p> : null}
          <Button type="submit" className="w-full" isLoading={loading}>
            Sign In
          </Button>
        </form>
      </div>
    </div>
  );
}
