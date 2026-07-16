import { useCallback, useState } from "react";
import { isValidEmail } from "../../lib/validators";

interface UseLeadCaptureOptions {
  agentId?: string;
  source?: string;
  /** When set, the file at this path is downloaded right after the email is saved. */
  downloadUrl?: string;
}

function triggerDownload(url: string) {
  const link = document.createElement("a");
  link.href = url;
  link.download = "";
  link.rel = "noopener";
  document.body.appendChild(link);
  link.click();
  link.remove();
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
  const { agentId, source, downloadUrl } = options;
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

    // Email is saved — start the file download immediately.
    if (downloadUrl) {
      triggerDownload(downloadUrl);
    }
  }, [email, agentId, source, downloadUrl]);

  const download = useCallback(() => {
    if (downloadUrl) {
      triggerDownload(downloadUrl);
    }
  }, [downloadUrl]);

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
    download,
    reset,
    closeUpsell,
    acceptUpsell,
  };
}
