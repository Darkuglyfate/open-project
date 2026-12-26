import emailjs from "@emailjs/browser";
import { isStaging } from "../staging";

export const CONTACT_EMAIL = "info@newartalyans.ru";

export async function sendStudioRequest(name: string, phone: string, project: string, email?: string) {
  if (isStaging) throw new Error("Live delivery is disabled on this stand");
  const response = await emailjs.send(
    "service_tgp68bo",
    "template_3u065yc",
    {
      from_name: name,
      phone,
      message: email ? [project, `Электронная почта: ${email}`].filter(Boolean).join("\n\n") : project,
      to_email: CONTACT_EMAIL,
    },
    "r6ocrylJ1S5_OiFhq"
  );
  // Only an accepted request is a lead. Never include contact data or make a failed
  // analytics call look like a failed delivery to the visitor.
  if (response.status === 200) {
    try {
      const { ym } = window as Window & { ym?: (id: number, method: string, goal: string) => void };
      ym?.(109018491, "reachGoal", "ym-submit-leadform");
    } catch { /* The visitor can block analytics independently of email. */ }
  }
  return response;
}
