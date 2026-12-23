"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

const labels = {
  idle: "Copy email",
  copied: "Copied",
  failed: "Select the address to copy it",
};

export function CopyEmailButton() {
  const [status, setStatus] = useState<keyof typeof labels>("idle");

  useEffect(() => {
    if (status === "idle") return;
    const timer = setTimeout(() => setStatus("idle"), 2500);
    return () => clearTimeout(timer);
  }, [status]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <Button type="button" variant="outline" size="small" aria-live="polite" onClick={copy}>
      {status === "copied" ? <Check aria-hidden /> : <Copy aria-hidden />}
      {labels[status]}
    </Button>
  );
}
