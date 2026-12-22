import * as Dialog from "@radix-ui/react-dialog";
import { ArrowLeft, ArrowRight, Check, Pencil, Phone, UserRound, X } from "lucide-react";
import { useEffect, useId, useRef, useState, type FormEvent, type ReactElement } from "react";
import styles from "./StudioForm.module.css";

const steps = [
  { tab: "Имя", title: "Связь со студией", hint: "Как к вам обращаться?", label: "Ваше имя", icon: UserRound },
  { tab: "Телефон", title: "Ваш телефон", hint: "Укажите номер для связи", label: "Телефон", icon: Phone },
  { tab: "Проект", title: "Ваш проект", hint: "Опишите задачу для студии", label: "Описание проекта", icon: Pencil },
];

type FormProps = {
  onSend: (name: string, phone: string, project: string) => Promise<unknown>;
  modal?: boolean;
};

export function StudioForm({ onSend, modal = false }: FormProps) {
  const [step, setStep] = useState(0);
  const [values, setValues] = useState(["", "", ""]);
  const [status, setStatus] = useState<"editing" | "sending" | "sent" | "error">("editing");
  const formRef = useRef<HTMLFormElement>(null);
  const photoNoteId = useId();
  const focusField = useRef(false);
  const { title, hint, label, icon: Icon } = steps[step];
  const last = step === steps.length - 1;
  const sending = status === "sending";
  const sent = status === "sent";

  useEffect(() => {
    if (focusField.current) {
      formRef.current?.querySelector<HTMLElement>("input, textarea")?.focus({ preventScroll: true });
      formRef.current?.scrollIntoView({ block: "nearest" });
      focusField.current = false;
    } else if (sent) {
      formRef.current?.querySelector<HTMLElement>("h3")?.focus({ preventScroll: true });
    }
  }, [step, sent]);

  function goTo(next: number) {
    if (next > step && !formRef.current?.reportValidity()) return;
    if (next === step) return;
    focusField.current = true;
    setStatus("editing");
    setStep(next);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending || sent) return;
    if (!last) {
      goTo(step + 1);
      return;
    }
    setStatus("sending");
    try {
      await onSend(values[0], values[1], values[2]);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  const field = {
    value: values[step],
    onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const value = event.target.value;
      setValues(values.map((previous, index) => index === step ? value : previous));
    },
    placeholder: " ",
    required: !last || !modal,
    "aria-label": label,
  };

  return (
    <form ref={formRef} className={styles.card} data-status={status} data-step={step}
      onSubmit={submit} aria-label="Связь со студией" aria-busy={sending}>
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
              disabled={sending || (index > step + 1 && !values[1])}
              onClick={() => goTo(index)}>{tab}</button>
          ))}
        </div>
      )}

      <div className={styles.logo} aria-hidden="true">
        <img src="/images/logo.png" alt="" />
        <span className={styles.light} />
      </div>

      {sent || sending ? (
        <div role="status" className={styles.result}>
          <h3 tabIndex={-1}>{sent ? "Заявка отправлена!" : "Отправляем заявку…"}</h3>
          <p>{sent ? "Спасибо! Мы свяжемся с вами в ближайшее время." : "Студия «Артальянс»"}</p>
          <span className={styles.badge} aria-hidden="true">
            {sent ? <Check size={32} strokeWidth={1.8} /> : <span className={styles.spinner} />}
          </span>
          {sent && (modal ? <Dialog.Close type="button">Закрыть</Dialog.Close> :
            <button type="button" onClick={() => {
              setValues(["", "", ""]);
              goTo(0);
            }}>Отправить ещё</button>)}
        </div>
      ) : (
        <>
          <div className={styles.panel} key={step}>
            <h3 aria-live="polite">{title}</h3>
            <p>{last && modal ? "Описание можно пропустить" : hint}</p>
            <label className={styles.field}>
              <Icon size={19} strokeWidth={1.4} aria-hidden="true" />
              {last ? (
                <textarea {...field} name="project" rows={3} aria-describedby={photoNoteId} />
              ) : (
                <input {...field} type={step === 0 ? "text" : "tel"} name={step === 0 ? "name" : "phone"}
                  autoComplete={step === 0 ? "name" : "tel"} enterKeyHint="next" />
              )}
              <span>{label}</span>
            </label>
            {last && (
              <p id={photoNoteId} className={styles.photoNote}>
                При обсуждении проекта художники могут попросить вас прислать фото стен и референсы, если они есть.
              </p>
            )}
          </div>
          <div className={styles.dots} aria-hidden="true">
            {steps.map(({ tab }, index) => <span className={index === step ? styles.active : ""} key={tab} />)}
          </div>
          <div className={styles.actions}>
            {step > 0 && (
              <button type="button" className={styles.back} onClick={() => goTo(step - 1)}>
                <ArrowLeft size={30} strokeWidth={1.55} aria-hidden="true" />
                <span className={styles.caption}>Назад</span>
              </button>
            )}
            <button type="submit" className={styles.next} aria-label={last ? "Отправить заявку" : "Далее"}>
              <span className={styles.send}>Отправить</span>
              <ArrowRight size={30} strokeWidth={1.55} aria-hidden="true" />
              {!last && <span className={styles.caption} aria-hidden="true">Далее</span>}
            </button>
          </div>
          {status === "error" && (
            <p className={styles.error} role="alert">Ошибка отправки. Попробуйте позже или напишите нам напрямую.</p>
          )}
        </>
      )}
    </form>
  );
}

export function StudioFormDialog({ children, onSend }: Pick<FormProps, "onSend"> & { children: ReactElement }) {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>{children}</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className={styles.overlay}>
          <Dialog.Content className={styles.dialog} aria-describedby={undefined}
            onOpenAutoFocus={event => {
              event.preventDefault();
              (event.target as HTMLElement).focus({ preventScroll: true });
            }}>
            <Dialog.Title className="sr-only">Обсудить проект</Dialog.Title>
            <StudioForm modal onSend={onSend} />
          </Dialog.Content>
        </Dialog.Overlay>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
