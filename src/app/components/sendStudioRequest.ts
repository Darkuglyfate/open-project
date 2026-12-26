import emailjs from "@emailjs/browser";
import { isStaging } from "../staging";

export const CONTACT_EMAIL = "info@newartalyans.ru";

export function sendStudioRequest(name: string, phone: string, project: string, email?: string) {
  if (isStaging) throw new Error("Live delivery is disabled on this stand");
  return emailjs.send(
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
}
