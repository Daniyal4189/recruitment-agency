"use client";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
export default function Request({ job }: { job?: string }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting, errors },
  } = useForm();
  const [notice, set] = useState("");
  return (
    <form
      noValidate={!job}
      className={job ? "card grid gap-5" : "grid gap-4 p-5 sm:p-7"}
      onSubmit={handleSubmit(async (_, event) => {
        set("");
        const form = event!.target as HTMLFormElement;
        try {
          const res = await fetch(job ? "/api/apply" : "/api/contact", {
            method: "POST",
            body: new FormData(form),
          });
          const data = await res.json();
          if (data.ok) {
            reset();
            form.reset();
          }
          set(data.error || "Thank you. Your submission was received.");
        } catch {
          set("Submission failed. Please try again.");
        }
      })}
    >
      <input hidden tabIndex={-1} autoComplete="off" {...register("website")} />
      <div className="grid sm:grid-cols-2 gap-4">
        <label>
          Full Name
          <input
            required
            minLength={2}
            placeholder="Your full name"
            {...register("full_name", {
              validate: (v) =>
                (v.trim().length >= 2 && v.trim().length <= 120) ||
                "Enter your full name.",
            })}
          />
          {errors.full_name && (
            <span role="alert" className="block text-brand-600 mt-1">
              {String(errors.full_name.message)}
            </span>
          )}
        </label>
        <label>
          {job ? "Phone" : "Email / Phone"}
          <input
            required
            placeholder={job ? "Phone number" : "How can we reach you?"}
            {...register(job ? "phone" : "email_or_phone", {
              validate: (v) =>
                job ||
                /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.trim()) ||
                (/^\+?[\d ()-]{7,25}$/.test(v.trim()) &&
                  v.replace(/\D/g, "").length >= 7) ||
                "Enter a valid email or phone number.",
            })}
          />
          {errors.email_or_phone && (
            <span role="alert" className="block text-brand-600 mt-1">
              {String(errors.email_or_phone.message)}
            </span>
          )}
        </label>
      </div>
      {job ? (
        <>
          <input type="hidden" name="job_id" value={job} />
          <label>
            Email
            <input required type="email" {...register("email")} />
          </label>
          <label>
            CV · PDF or DOC up to 5 MB
            <input type="file" required accept=".pdf,.doc" name="cv" />
          </label>
        </>
      ) : (
        <label>
          Company (optional)
          <input
            placeholder="Company name"
            {...register("company", {
              maxLength: { value: 180, message: "Use at most 180 characters." },
            })}
          />
          {errors.company && (
            <span role="alert" className="block text-brand-600 mt-1">
              {String(errors.company.message)}
            </span>
          )}
        </label>
      )}
      <label>
        Message
        <textarea
          required={!job}
          rows={4}
          maxLength={5000}
          placeholder={
            job
              ? "Additional information"
              : "Tell us about the roles, location and skills you need…"
          }
          {...register("message", {
            validate: (v) => job || !!v.trim() || "Enter your requirements.",
          })}
        />
        {errors.message && (
          <span role="alert" className="block text-brand-600 mt-1">
            {String(errors.message.message)}
          </span>
        )}
      </label>
      <button disabled={isSubmitting}>
        {isSubmitting
          ? "Sending…"
          : job
            ? "Submit Application"
            : "Send Request"}{" "}
        <ArrowUpRight size={19} />
      </button>
      {notice && (
        <output className="text-brand-700 font-semibold" role="status">
          {notice}
        </output>
      )}
    </form>
  );
}
