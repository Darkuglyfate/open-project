import { enquiryDraft, useEnquiryDraft } from "./enquiryDraft";
import { firstInvalidStep, validPhone } from "./enquiryValidation";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowLeft, ArrowRight, Check, Mail, Mic, Pencil, Phone, Plus, Square, UserRound, X } from "lucide-react";
import { useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type FormEvent, type ReactElement } from "react";
import styles from "./StudioForm.module.css";
import { useProjectDictation } from "./useProjectDictation";
import { isStaging } from "../staging";

function emailWarning() {
  return document.documentElement.lang === "en" ? "Check the email address or leave it blank." : "Проверьте адрес почты или оставьте поле пустым.";
}

const steps = [
  { tab: "Имя", title: "Связь со студией", hint: "Как к вам обращаться?", label: "Ваше имя", icon: UserRound },
  { tab: "Контакты", title: "Ваши контакты", hint: "Укажите номер для связи", label: "Телефон", icon: Phone },
  { tab: "Проект", title: "Ваш проект", hint: "Опишите задачу для студии", label: "Описание проекта", icon: Pencil },
];

type FormProps = {
  onSend: (name: string, phone: string, project: string, email?: string) => Promise<unknown>;
  modal?: boolean;
  projectRequired?: boolean;
};

// Keep quick taps visible for a few frames even after the finger lifts.
function useButtonPress() {
  const [pressed, setPressed] = useState(false);
  const release = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const started = useRef(0);

  useEffect(() => () => clearTimeout(release.current), []);

  return {
    "data-pressed": pressed || undefined,
    onPointerDown(event: React.PointerEvent<HTMLButtonElement>) {
      if (!event.isPrimary || event.button !== 0) return;
      clearTimeout(release.current);
      started.current = performance.now();
      setPressed(true);
    },
    onPointerUp(event: React.PointerEvent<HTMLButtonElement>) {
      if (!event.isPrimary || !started.current) return;
      const remaining = Math.max(0, 105 - (performance.now() - started.current));
      started.current = 0;
      release.current = setTimeout(() => setPressed(false), remaining);
      if (event.pointerType === "touch" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        navigator.vibrate?.(10);
      }
    },
    onPointerCancel() {
      started.current = 0;
      setPressed(false);
    },
    onPointerLeave() {
      if (started.current) {
        started.current = 0;
        setPressed(false);
      }
    },
  };
}

export function StudioForm({ onSend, modal = false, projectRequired = true }: FormProps) {
  const inkId = useId();
  const [draft] = useState(enquiryDraft.read);
  // An older draft may already be on the project step with an invalid contact.
  const [step, setStep] = useState(() => Math.min(draft.step,
    firstInvalidStep(draft.fields, draft.email?.valid !== false, projectRequired)));
  const [values, setValues] = useState(draft.fields);
  const [email, setEmail] = useState<{ value: string; valid: boolean } | null>(draft.email);
  const emailOpen = email !== null;
  const emailRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const contactSwitchUntil = useRef(0);
  const [status, setStatus] = useState<"editing" | "sending" | "sent" | "error">("editing");
  const formRef = useRef<HTMLFormElement>(null);
  const focusField = useRef(false);
  const backPress = useButtonPress();
  const nextPress = useButtonPress();
  const micPress = useButtonPress();
  const projectRef = useRef<HTMLTextAreaElement>(null);
  const voice = useProjectDictation(values[2], text => {
    setValues(([name, phone]) => [name, phone, text]);
  });
  const micLabel = voice.active ? "Остановить диктовку" : "Начать диктовку";
  const last = step === steps.length - 1;
  const invalidStep = firstInvalidStep(values, email?.valid !== false, projectRequired);
  const canSubmit = last && invalidStep === steps.length;
  const sending = status === "sending";
  const sent = status === "sent";
  const lastDraft = useEnquiryDraft(step, values, email, sent);
  const previousEmailRow = useRef(emailOpen);

  function keepContactFocus(event: React.MouseEvent<HTMLButtonElement>) {
    // Let the click move focus directly between inputs, bypassing the button.
    event.preventDefault();
    if (document.activeElement === phoneRef.current || document.activeElement === emailRef.current) {
      contactSwitchUntil.current = performance.now() + 180;
    }
  }

  useLayoutEffect(() => {
    const form = formRef.current;
    if (!form) return;
    const scroller = form.closest<HTMLElement>(`.${styles.viewport}`);
    const viewport = window.visualViewport;
    let frame = 0;
    let pendingResize: number;

    // Keep the backdrop fixed. Start the layout and height transitions together
    // even when iOS reports the whole keyboard resize in a single event.
    function alignViewport() {
      if (!scroller) return;
      const height = viewport?.height ?? window.innerHeight;
      // Some keyboards briefly report the full screen between tel and email.
      // Hold only a large expansion, and re-read it if no new resize follows.
      window.clearTimeout(pendingResize);
      const remaining = contactSwitchUntil.current - performance.now();
      if (remaining > 0 && height > parseFloat(scroller.style.height) + 60) {
        pendingResize = window.setTimeout(alignViewport, Math.ceil(remaining));
        return;
      }
      scroller.style.top = `${viewport?.offsetTop ?? 0}px`;
      scroller.style.height = `${height}px`;
      scroller.toggleAttribute("data-compact", height <= 554);
      scroller.toggleAttribute("data-collapse-logo", height <= 446);
    }

    function revealField() {
      const field = form.querySelector("input:focus, textarea:focus")?.parentElement;
      if (!field) return;
      // Use the current frame's bounds, not the final keyboard height.
      const bounds = scroller?.getBoundingClientRect();
      const start = (bounds?.top ?? viewport?.offsetTop ?? 0) + 12;
      const available = (bounds?.height ?? viewport?.height ?? window.innerHeight) - 24;
      const { top, bottom } = field.getBoundingClientRect();
      // Include the action row if it fits without losing the top of the field.
      const target = scroller ? Math.min(form.getBoundingClientRect().bottom, top + available) : bottom;
      const delta = top < start ? top - start : Math.max(0, target - start - available);
      if (!delta) return;
      if (scroller) scroller.scrollTop += delta;
      else window.scrollBy({ top: delta, behavior: "instant" });
    }

    function scheduleReveal() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(revealField);
    }

    const observer = scroller && new ResizeObserver(revealField);
    if (scroller) {
      alignViewport();
      observer.observe(scroller);
      observer.observe(form);
    }
    const resize = scroller ? alignViewport : scheduleReveal;
    form.addEventListener("focusin", scheduleReveal);
    viewport?.addEventListener("resize", resize);
    // Panning must not snap the scroll position back to the focused field.
    viewport?.addEventListener("scroll", alignViewport);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(pendingResize);
      observer?.disconnect();
      form.removeEventListener("focusin", scheduleReveal);
      viewport?.removeEventListener("resize", resize);
      viewport?.removeEventListener("scroll", alignViewport);
      window.removeEventListener("resize", resize);
    };
  }, []);

  useLayoutEffect(() => {
    const field = projectRef.current;
    if (voice.active && field) field.scrollTop = field.scrollHeight;
  }, [voice.active, values[2]]);

  useLayoutEffect(() => {
    if (focusField.current) {
      const input = formRef.current?.querySelector<HTMLElement>("input:enabled, textarea:enabled");
      input?.focus({ preventScroll: true });
      focusField.current = false;
    } else if (sent) {
      formRef.current?.querySelector<HTMLElement>('[role="status"] h3')?.focus({ preventScroll: true });
    }
  }, [step, sent]);

  useLayoutEffect(() => {
    if (emailOpen && step === 1 && !previousEmailRow.current) emailRef.current?.focus({ preventScroll: true });
    previousEmailRow.current = emailOpen;
    if (emailOpen && emailRef.current?.validity.typeMismatch) emailRef.current.setCustomValidity(emailWarning());
  }, [emailOpen, step]);

  useLayoutEffect(() => {
    const field = formRef.current?.querySelector<HTMLInputElement | HTMLTextAreaElement>(
      'input:enabled:not([type=email]), textarea:enabled'
    );
    if (!field) return;
    const en = document.documentElement.lang === "en";
    let message = "";
    if (step === 1 && !validPhone(field.value)) {
      message = en ? "Enter a valid phone number." : "Проверьте номер телефона.";
    } else if (field.required && !field.value.trim()) {
      message = step === 0
        ? (en ? "Enter your name." : "Укажите имя.")
        : (en ? "Describe your project." : "Опишите проект.");
    }
    field.setCustomValidity(message);
  }, [step, values, sent, sending]);

  function goTo(next: number) {
    if (next > step && !formRef.current?.reportValidity()) return;
    if (next > step && invalidStep < next) return;
    if (next === step) return;
    if (last) voice.cancel();
    focusField.current = true;
    setStatus("editing");
    setStep(next);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending || sent || voice.active) return;
    if (!canSubmit) return;
    const submittedDraft = lastDraft.current;
    setStatus("sending");
    try {
      if (isStaging) {
        await new Promise(resolve => setTimeout(resolve, 480));
      } else {
        await onSend(values[0].trim(), values[1].trim(), values[2].trim(), email?.value.trim() || undefined);
      }
      enquiryDraft.sent(submittedDraft);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form ref={formRef} className={styles.card} data-status={status} data-step={step}
      data-dictation={voice.phase}
      onSubmit={submit} aria-label="Связь со студией" aria-busy={sending}
      onKeyDown={event => {
        if (!last && event.key === "Enter" && !event.nativeEvent.isComposing &&
            event.target instanceof HTMLInputElement) {
          event.preventDefault();
          if (!event.repeat) goTo(step + 1);
        }
      }}>
      {modal && (
        <Dialog.Close type="button" className={styles.close} aria-label="Закрыть">
          <X size={19} strokeWidth={1.6} />
        </Dialog.Close>
      )}
      {sent ? <div className={styles.brand}>Артальянс</div> : (
        <div className={styles.tabs} role="group" aria-label="Шаги заявки">
          <span className={styles.slider} style={{ transform: `translateX(${step * 100}%)` }} />
          {steps.map(({ tab }, index) => (
            <button type="button" key={tab} aria-current={index === step ? "step" : undefined}
              disabled={sending || (index > step + 1 && (!validPhone(values[1]) || email?.valid === false))}
              onClick={() => goTo(index)}>{tab}</button>
          ))}
        </div>
      )}

      <div className={styles.logo} aria-hidden="true">
        <svg viewBox="0 0 556 395" focusable="false">
          <defs>
            {/* Map the logo's dark ink to opacity so the raised surface shows through. */}
            <filter id={inkId} colorInterpolationFilters="sRGB">
              <feColorMatrix type="matrix" values="
                0 0 0 0 0
                0 0 0 0 0
                0 0 0 0 0
                -0.42 -0.84 -0.14 1.2 0" />
            </filter>
          </defs>
          <image href="/images/logo.png" width="556" height="395" filter={`url(#${inkId})`} />
        </svg>
        <span className={styles.orbit}><span className={styles.light} /></span>
      </div>

      <div className={styles.content}>
        {(sent || sending) && (
          <div role="status" className={styles.result}>
            <h3 tabIndex={-1}>{isStaging ? "Проверка формы" : sent ? "Заявка отправлена!" : "Отправляем заявку…"}</h3>
            <p>{isStaging ? "Это тестовая версия. Заявка не отправлена." : sent ? "Спасибо! Мы свяжемся с вами в ближайшее время." : "Студия «Артальянс»"}</p>
            <div className={styles.resultAction}>
              {sending ? (
                <span className={styles.badge} aria-hidden="true"><span className={styles.spinner} /></span>
              ) : modal ? (
                <Dialog.Close type="button">
                  <Check size={14} strokeWidth={2.3} aria-hidden="true" />
                  Закрыть
                </Dialog.Close>
              ) : (
                <button type="button" onClick={() => {
                  setValues(["", "", ""]);
                  setEmail(null);
                  goTo(0);
                }}>
                  <Check size={14} strokeWidth={2.3} aria-hidden="true" />
                  {isStaging ? "Проверить ещё" : "Отправить ещё"}
                </button>
              )}
            </div>
          </div>
        )}
        <fieldset className={styles.editor} disabled={sending || sent} aria-hidden={sending || sent}>
          <div className={styles.panels}>
            {steps.map(({ tab, title, hint, label, icon: Icon }, index) => {
              const project = index === steps.length - 1;
              const contacts = index === 1;
              const active = index === step;
              const fieldId = `${inkId}-field-${index}`;
              const field = {
                id: fieldId,
                value: values[index],
                onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
                  const value = event.target.value;
                  if (project && voice.error) voice.clearError();
                  setValues(previous => previous.map((item, i) => i === index ? value : item));
                },
                placeholder: " ",
                disabled: !active,
                required: !project || projectRequired,
                "aria-label": label,
              };

              return (
                <div key={tab} className={styles.panel} aria-hidden={!active}
                  data-position={active ? "current" : index < step ? "before" : "after"}>
                  <h3 aria-live="polite">{title}</h3>
                  {project ? (
                    <p role="status" className={voice.error ? styles.voiceError : undefined}>
                      {voice.hint || (!projectRequired ? "Описание можно пропустить"
                        : voice.available ? "Напишите или продиктуйте задачу"
                        : voice.touch ? "Можно диктовать с клавиатуры" : hint)}
                    </p>
                  ) : <p>{hint}</p>}
                  <div className={contacts ? `${styles.field} ${styles.contactField}` : styles.field}>
                    <Icon size={19} strokeWidth={1.4} aria-hidden="true" />
                    {project ? (
                      <textarea {...field} name="project" rows={3} ref={projectRef} readOnly={voice.active}
                        className={voice.available ? styles.withMic : undefined} />
                    ) : (
                      <input {...field} type={index === 0 ? "text" : "tel"} name={index === 0 ? "name" : "phone"}
                        ref={contacts ? phoneRef : undefined}
                        autoComplete={index === 0 ? "name" : "tel"} enterKeyHint="next" />
                    )}
                    <label htmlFor={fieldId}>{label}</label>
                    {project && voice.available && (
                      <button {...micPress} type="button" className={styles.mic}
                        aria-label={micLabel} title={micLabel}
                        disabled={!active || voice.phase === "stopping"}
                        onClick={() => {
                          projectRef.current?.blur();
                          voice.toggle();
                        }}>
                        {voice.active ? <Square size={16} fill="currentColor" aria-hidden="true" />
                          : <Mic size={21} strokeWidth={1.7} aria-hidden="true" />}
                      </button>
                    )}
                  </div>
                  {contacts && (
                    <div className={styles.emailRow}>
                      <button type="button" className={styles.addEmail} disabled={!active || emailOpen}
                        aria-hidden={emailOpen} aria-controls={`${fieldId}-email`} aria-expanded={emailOpen}
                        onMouseDown={keepContactFocus}
                        onClick={() => setEmail({ value: "", valid: true })}>
                        <Plus size={16} aria-hidden="true" />
                        Добавить почту
                      </button>
                      <div className={`${styles.field} ${styles.contactField}`} aria-hidden={!emailOpen}>
                        <Mail size={18} strokeWidth={1.4} aria-hidden="true" />
                        <input id={`${fieldId}-email`} ref={emailRef} name="email" type="email"
                          autoComplete="email" autoCapitalize="none" spellCheck={false} enterKeyHint="next"
                          placeholder=" " disabled={!active || !emailOpen} value={email?.value ?? ""}
                          onChange={event => {
                            const input = event.currentTarget;
                            const valid = !input.validity.typeMismatch;
                            input.setCustomValidity(valid ? "" : emailWarning());
                            setEmail({ value: input.value, valid });
                          }} />
                        <label htmlFor={`${fieldId}-email`}>Почта (по желанию)</label>
                        <button type="button" className={styles.removeEmail} aria-label="Убрать почту"
                          disabled={!active || !emailOpen} onMouseDown={keepContactFocus} onClick={() => {
                            emailRef.current?.setCustomValidity("");
                            setEmail(null);
                            phoneRef.current?.focus({ preventScroll: true });
                          }}>
                          <X size={17} aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          <div className={styles.dots} aria-hidden="true">
            {steps.map(({ tab }, index) => <span className={index === step ? styles.active : ""} key={tab} />)}
          </div>
          <div className={styles.actions}>
            <button {...backPress} type="button" className={styles.back} disabled={step === 0}
              aria-hidden={step === 0} onClick={() => goTo(step - 1)}>
              <ArrowLeft size={30} strokeWidth={1.55} aria-hidden="true" />
              <span className={styles.caption}>Назад</span>
            </button>
            <button {...nextPress} data-enquiry-action type={canSubmit ? "submit" : "button"}
              className={styles.next} disabled={voice.active}
              onClick={event => {
                if (canSubmit) return;
                // Changing the button type while handling a click must not submit the next step.
                event.preventDefault();
                if (!last) goTo(step + 1);
                else if (invalidStep < step) goTo(invalidStep);
                else formRef.current?.reportValidity();
              }}
              aria-label={last ? (isStaging ? "Проверить без отправки" : "Отправить заявку") : "Далее"}>
              <span className={styles.send} aria-hidden="true">{isStaging ? "Проверить" : "Отправить"}</span>
              <ArrowRight size={30} strokeWidth={1.55} aria-hidden="true" />
              <span className={styles.caption} aria-hidden="true">Далее</span>
            </button>
          </div>
          {status === "error" && (
            <p className={styles.error} role="alert">Ошибка отправки. Попробуйте позже или напишите нам напрямую.</p>
          )}
        </fieldset>
      </div>
    </form>
  );
}

type StudioDialogProps = Omit<FormProps, "modal"> & { children: ReactElement };

export function StudioFormDialog({ children, onSend, projectRequired = false }: StudioDialogProps) {
  const [origin, setOrigin] = useState<CSSProperties>();
  const [open, setOpen] = useState(false);
  const press = useButtonPress();

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild {...press} className={styles.trigger} onClick={event => {
        // Keep mailto available to the link menu. Open the same inquiry above the native archive dialog.
        if (event.currentTarget.matches('a[href^="mailto:"]')) {
          const layer = document.querySelector<HTMLDialogElement>("#formLayer");
          if (!layer) return;
          event.preventDefault();
          if (!layer.open) layer.showModal();
          setOpen(true);
        }
        const rect = event.currentTarget.getBoundingClientRect();
        setOrigin({
          "--from-x": `${rect.left + rect.width / 2}px`,
          "--from-y": `${rect.top + rect.height / 2}px`,
        } as CSSProperties);
      }}>
        {children}
      </Dialog.Trigger>
      <Dialog.Portal container={typeof document === "undefined" ? undefined : document.querySelector<HTMLElement>("#formLayer[open]")}>
        <Dialog.Overlay className={styles.overlay}>
          <div className={styles.viewport}>
            <Dialog.Content className={styles.dialog} style={origin} aria-describedby={undefined}
              onOpenAutoFocus={event => {
                event.preventDefault();
                (event.target as HTMLElement).focus({ preventScroll: true });
              }}>
              <Dialog.Title className="sr-only">Обсудить проект</Dialog.Title>
              <StudioForm modal onSend={onSend} projectRequired={projectRequired} />
            </Dialog.Content>
          </div>
        </Dialog.Overlay>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
