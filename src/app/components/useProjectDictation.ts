import { useEffect, useRef, useState } from "react";

type Recognizer = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onstart: () => void;
  onresult: (event: SpeechRecognitionEvent) => void;
  onerror: (event: SpeechRecognitionErrorEvent) => void;
  onend: () => void;
  start(): void;
  stop(): void;
  abort(): void;
};

type SpeechConstructor = new () => Recognizer;

function getRecognizer() {
  const browser = window as Window & {
    SpeechRecognition?: SpeechConstructor;
    webkitSpeechRecognition?: SpeechConstructor;
  };
  return browser.SpeechRecognition ?? browser.webkitSpeechRecognition;
}

function errorText(code: string) {
  switch (code) {
    case "not-allowed":
    case "service-not-allowed":
      return "Нет доступа к микрофону. Введите текст вручную.";
    case "audio-capture":
      return "Микрофон недоступен. Введите текст вручную.";
    case "no-speech":
      return "Не удалось расслышать. Попробуйте ещё раз.";
    case "network":
      return "Проверьте подключение или введите текст вручную.";
    default:
      return "Диктовка недоступна. Введите текст вручную.";
  }
}

export function useProjectDictation(value: string, onChange: (text: string) => void) {
  const [available, setAvailable] = useState(false);
  const [touch, setTouch] = useState(false);
  const [phase, setPhase] = useState<"idle" | "starting" | "listening" | "stopping">("idle");
  const [error, setError] = useState("");
  const session = useRef<Recognizer | null>(null);
  const timeout = useRef<ReturnType<typeof setTimeout>>();
  const active = phase !== "idle";

  function release() {
    const current = session.current;
    session.current = null;
    clearTimeout(timeout.current);
    if (current) {
      try {
        current.abort();
      } catch {
        // The browser may already have stopped after a permission error.
      }
    }
  }

  function cancel() {
    release();
    setPhase("idle");
    setError("");
  }

  useEffect(() => {
    setAvailable(window.isSecureContext && typeof getRecognizer() === "function");
    setTouch(navigator.maxTouchPoints > 0 || window.matchMedia("(pointer: coarse)").matches);
    return release;
  }, []);

  useEffect(() => {
    if (!active) return;
    const onVisibilityChange = () => {
      if (document.hidden) cancel();
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("pagehide", cancel);
    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("pagehide", cancel);
    };
  }, [active]);

  function toggle() {
    if (session.current) {
      if (phase === "starting") return cancel();
      if (phase === "stopping") return;
      setPhase("stopping");
      // Some engines omit the end event. Keep the latest text editable in that case.
      timeout.current = setTimeout(() => {
        cancel();
        setError("Не удалось завершить диктовку. Проверьте текст.");
      }, 4000);
      try {
        session.current.stop();
      } catch {
        cancel();
      }
      return;
    }

    const Speech = getRecognizer();
    if (!Speech) return;
    setError("");
    setPhase("starting");
    try {
      const recognition = new Speech();
      session.current = recognition;
      recognition.lang = document.documentElement.lang === "en" ? "en-US" : "ru-RU";
      recognition.continuous = true;
      recognition.interimResults = true;
      let heard = false;
      recognition.onstart = () => {
        if (session.current !== recognition) return;
        clearTimeout(timeout.current);
        setPhase("listening");
      };
      recognition.onresult = ({ results }) => {
        if (session.current !== recognition) return;
        // Each event revises the transcript for this session, including earlier results.
        const speech = Array.from(results, result => result[0]?.transcript.trim())
          .filter(Boolean).join(" ").replace(/\s+([,.!?])/g, "$1");
        if (!speech) return;
        heard = true;
        const space = value && !/\s$/.test(value) && !/^[,.!?]/.test(speech) ? " " : "";
        onChange(value + space + speech);
      };
      function finish(message: string) {
        if (session.current !== recognition) return;
        session.current = null;
        clearTimeout(timeout.current);
        setPhase("idle");
        setError(message);
      }
      recognition.onerror = event => finish(errorText(event.error));
      recognition.onend = () => finish(heard ? "" : errorText("no-speech"));
      timeout.current = setTimeout(() => {
        cancel();
        setError(errorText("unavailable"));
      }, 20000);
      recognition.start();
    } catch {
      cancel();
      setError(errorText("unavailable"));
    }
  }

  const hint = phase === "starting" ? "Включаем микрофон…"
    : phase === "stopping" ? "Завершаем диктовку…"
    : phase === "listening" ? "Говорите… Идёт диктовка"
    : error;
  return { available, touch, active, phase, hint, error, toggle, cancel, clearError: () => setError("") };
}
