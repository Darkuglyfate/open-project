"use client";

import { useEffect, useState, type ReactNode } from "react";
import NotFound from "../not-found";
import { isStaging } from "../staging";
import { StudioFormDialog } from "../components/StudioForm";
import { sendStudioRequest } from "../components/sendStudioRequest";

const skin = <span className="skin" aria-hidden="true"><canvas /><span className="shine" /></span>;

export function ContactEnvelope() {
  return (
    <StudioFormDialog onSend={sendStudioRequest} projectRequired>
      <a className="contactGlass" href="mailto:info@newartalyans.ru">
      <svg viewBox="0 0 52 52" aria-hidden="true">
      <rect x="14" y="17.1" width="24" height="17.8" rx="3.15" />
      <path d="M14.75 18.65 24.7 26.65Q26 27.7 27.3 26.65l9.95-8" />
      </svg>
      <span className="contactLabel">
      <span lang="ru">Написать на почту</span>
      <span lang="en">Email the studio</span>
      </span>
      </a>
    </StudioFormDialog>
  );
}

export function ContactDock() {
  return (
    <div id="pearl" role="group" aria-label="Связь со студией">
      <button id="line" type="button" className="orb" aria-label="Связаться со студией. Показать телефон и форму заявки" aria-expanded="false" aria-controls="pen">
        {skin}
        <span className="sign" aria-hidden="true">
          <svg viewBox="0 0 52 52">
            <path d="M37.4 32.2v3.35a2.18 2.18 0 0 1-2.45 2.18C24.42 36.5 15.58 27.8 14.35 17.15A2.23 2.23 0 0 1 16.56 14.7h3.33a2.15 2.15 0 0 1 2.15 1.87 15.8 15.8 0 0 0 1.01 3.68 2.2 2.2 0 0 1-.49 2.41l-1.42 1.43a17.6 17.6 0 0 0 6.94 6.93l1.42-1.42a2.22 2.22 0 0 1 2.43-.51c1.14.47 2.38.83 3.6.99a2.18 2.18 0 0 1 1.87 2.12Z" />
          </svg>
        </span>
      </button>
      <StudioFormDialog onSend={sendStudioRequest} projectRequired>
        <button id="pen" className="orb" type="button" tabIndex={-1} aria-hidden="true" aria-label="Открыть форму заявки">
          {skin}
          <span className="sign" aria-hidden="true"><svg viewBox="0 0 52 52">
            <rect x="14" y="17.1" width="24" height="17.8" rx="3.15" />
            <path d="M14.75 18.65 24.7 26.65Q26 27.7 27.3 26.65l9.95-8" />
          </svg></span>
        </button>
      </StudioFormDialog>
      <div id="digits" aria-live="polite" aria-hidden="true">
        <span>+7 (968) 377-27-70</span>
        <button type="button" aria-label="Закрыть номер телефона">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6 18 18M6 18 18 6" /></svg>
        </button>
      </div>
    </div>
  );
}

// These classic scripts share the gallery state. Fetch together and run in order after hydration.
const modules = ["likes", "process-art", "home", "dock", "journey", "zoom", "photos"];
export function Motion({ children }: { children: ReactNode }) {
  const [missing, setMissing] = useState(false);
  useEffect(() => {
    // The preview host can serve index.html for unknown paths. This only handles
    // presentation. The web server still needs SPA Fallback off for an HTTP 404.
    if (isStaging && !["/", "/index.html"].includes(location.pathname)) {
      document.title = "404 · ARTALYANS";
      setMissing(true);
      return;
    }
    if (document.getElementById("artalyans-home")) return;
    for (const name of modules) {
      const script = document.createElement("script");
      script.async = false;
      script.id = "artalyans-" + name;
      script.src = "/artalyans/" + name + ".js?v=126";
      document.body.append(script);
    }
  }, []);
  return missing ? <NotFound /> : children;
}
