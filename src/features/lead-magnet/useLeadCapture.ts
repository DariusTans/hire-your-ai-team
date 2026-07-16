import { useCallback, useState } from "react";
import { isValidEmail } from "../../lib/validators";

export function useLeadCapture() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [showUpsell, setShowUpsell] = useState(false);
  const [upsellAccepted, setUpsellAccepted] = useState(false);

  const updateEmail = useCallback((value: string) => {
    setEmail(value);
    setError("");
  }, []);

  const submit = useCallback(() => {
    if (!isValidEmail(email)) {
      setError("กรุณากรอกอีเมลให้ถูกต้อง");
      return;
    }
    setSubmitted(true);
    setError("");
    setShowUpsell(true);
    setUpsellAccepted(false);
  }, [email]);

  const reset = useCallback(() => {
    setSubmitted(false);
    setEmail("");
  }, []);

  const closeUpsell = useCallback(() => setShowUpsell(false), []);
  const acceptUpsell = useCallback(() => setUpsellAccepted(true), []);

  return {
    email,
    submitted,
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
