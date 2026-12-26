import { useLayoutEffect, useRef } from "react";

type Email = { value: string; valid: boolean } | null;
type Draft = { step: number; fields: string[]; email: Email };

// Drafts are scoped to this tab. The fallback stays in memory if storage is disabled.
export const enquiryDraft = (() => {
  const key = 'artalyans:enquiry:v1';
  let fallback: string | null = null;
  let memoryOnly = false;
  function read(): Draft {
    let saved = fallback;
    if (!memoryOnly) {
      try { saved = window.sessionStorage.getItem(key); }
      catch { memoryOnly = true; }
    }
    try {
      const d = JSON.parse(saved ?? "null");
      if (d && [0,1,2].includes(d.step) && Array.isArray(d.fields) &&
          d.fields.length === 3 && d.fields.every((x: unknown) => typeof x === 'string') &&
          (d.email === null || (typeof d.email?.value === 'string' && typeof d.email.valid === 'boolean'))) {
        return d;
      }
    } catch { /* Discard an unreadable draft. */ }
    if (saved != null) write(null);
    return {step:0, fields:['','',''], email:null};
  }
  function write(value: string | null) {
    fallback = value;
    if (memoryOnly) return;
    try {
      if (value === null) window.sessionStorage.removeItem(key);
      else window.sessionStorage.setItem(key, value);
    } catch { memoryOnly = true; }
  }
  function save(step: number, fields: string[], email: Email) {
    const value = step === 0 && fields.every(s => !s) && email === null
      ? null : JSON.stringify({step, fields, email});
    if (value !== fallback || value === null) write(value);
    return value;
  }
  function sent(snapshot: string | null) {
    // Closing an in-flight request must not erase a later, different enquiry.
    if (fallback === snapshot) write(null);
  }
  return {read,save,sent};
})();
export function useEnquiryDraft(step: number, fields: string[], email: Email, complete: boolean) {
  const latest = useRef<string | null>(null);
  useLayoutEffect(() => {
    if (!complete) latest.current = enquiryDraft.save(step, fields, email);
  }, [step, fields, email, complete]);
  return latest;
}
