import { useCallback, useState } from "react";
import { isValidEmail } from "../../lib/validators";

interface UseLeadCaptureOptions {
  agentId?: string;
  source?: string;
}

async function saveLead(payload: {
  email: string;
  agentId?: string;
  source?: string;
  upsellAccepted?: boolean;
}): Promise<boolean> {
  try {
    const res = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export function useLeadCapture(options: UseLeadCaptureOptions = {}) {
  const { agentId, source } = options;
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [showUpsell, setShowUpsell] = useState(false);
  const [upsellAccepted, setUpsellAccepted] = useState(false);

  const updateEmail = useCallback((value: string) => {
    setEmail(value);
    setError("");
  }, []);

  const submit = useCallback(async () => {
    if (!isValidEmail(email)) {
      setError("กรุณากรอกอีเมลให้ถูกต้อง");
      return;
    }
    setSubmitting(true);
    setError("");

    const ok = await saveLead({ email: email.trim(), agentId, source });
    setSubmitting(false);

    if (!ok) {
      setError("เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง");
      return;
    }

    setSubmitted(true);
    setShowUpsell(true);
    setUpsellAccepted(false);
  }, [email, agentId, source]);

  const reset = useCallback(() => {
    setSubmitted(false);
    setEmail("");
  }, []);

  const closeUpsell = useCallback(() => setShowUpsell(false), []);

  const acceptUpsell = useCallback(() => {
    setUpsellAccepted(true);
    if (isValidEmail(email)) {
      void saveLead({ email: email.trim(), agentId, source, upsellAccepted: true });
    }
  }, [email, agentId, source]);

  return {
    email,
    submitted,
    submitting,
    error,
    showUpsell,
    upsellAccepted,
    updateEmail,
    submit,
    reset,
    closeUpsell,
    acceptUpsell,
  };
}
