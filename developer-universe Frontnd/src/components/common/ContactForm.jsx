import { useState } from "react";
import { useForm } from "react-hook-form";
import { Send } from "lucide-react";
import { sendContact } from "../../services/api";
export default function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();
  const [status, setStatus] = useState(null);
  const onSubmit = async (v) => {
    setStatus(null);
    try {
      await sendContact(v);
      setStatus({
        ok: true,
        msg: "Message sent. Thank you — I will get back to you soon.",
      });
      reset();
    } catch (e) {
      setStatus({ ok: false, msg: e.message });
    }
  };
  const F = ({ id, label, children, err }) => (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {children}
      {err && (
        <p className="error" role="alert">
          {err.message}
        </p>
      )}
    </div>
  );
  return (
    <form
      className="glass card form"
      onSubmit={handleSubmit(onSubmit)}
      noValidate
    >
      <F id="name" label="Name" err={errors.name}>
        <input
          id="name"
          autoComplete="name"
          {...register("name", {
            required: "Please enter your name",
            minLength: { value: 2, message: "Name is too short" },
          })}
        />
      </F>
      <F id="email" label="Email" err={errors.email}>
        <input
          id="email"
          type="email"
          autoComplete="email"
          {...register("email", {
            required: "Please enter your email",
            pattern: {
              value: /^\S+@\S+\.\S+$/,
              message: "Enter a valid email address",
            },
          })}
        />
      </F>
      <F id="subject" label="Subject" err={errors.subject}>
        <input
          id="subject"
          {...register("subject", { required: "Please add a subject" })}
        />
      </F>
      <F id="message" label="Message" err={errors.message}>
        <textarea
          id="message"
          rows={5}
          {...register("message", {
            required: "Please write a message",
            minLength: {
              value: 10,
              message: "Message must be at least 10 characters",
            },
          })}
        />
      </F>
      <button className="btn btn-primary" disabled={isSubmitting}>
        <Send size={16} /> {isSubmitting ? "Sending…" : "Send message"}
      </button>
      {status && (
        <p role="status" className={status.ok ? "success" : "error"}>
          {status.msg}
        </p>
      )}
    </form>
  );
}
