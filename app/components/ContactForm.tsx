// components/ContactForm.tsx
"use client";

import { useState } from "react";
import { sendContactEmail } from "../actions/send-mail";
import { useLanguage } from "../LanguageContext";

export default function ContactForm() {
    const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
    const { t, isRtl } = useLanguage();

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setStatus("sending");

        const formData = new FormData(e.currentTarget);
        const result = await sendContactEmail(formData);

        if (result.success) {
            setStatus("success");
            (e.target as HTMLFormElement).reset();
        } else {
            setStatus("error");
        }
    }

    return (
        <section className="terminal-form" dir={isRtl ? "rtl" : "ltr"}>
            <form onSubmit={handleSubmit}>
                <div className="terminal-field">
                    <label>
                        {t.contactName}
                    </label>
                    <input
                        name="name"
                        type="text"
                        required
                        placeholder="ENTER_NAME"
                    />
                </div>

                <div className="terminal-field">
                    <label>
                        {t.contactEmail}
                    </label>
                    <input
                        name="email"
                        type="email"
                        dir="ltr"
                        placeholder={t.contactEmailPlaceholder}
                        required
                    />
                </div>

                <div className="terminal-field">
                    <label>
                        {t.contactPhone}
                    </label>
                    <input
                        name="phone"
                        type="tel"
                        dir="ltr"
                        required
                        placeholder="+00 000 000"
                    />
                </div>

                <div className="terminal-field">
                    <label>Subject</label>
                    <input
                        name="subject"
                        type="text"
                        required
                        placeholder="PROJECT / COLLABORATION"
                    />
                </div>

                <div className="terminal-field">
                    <label>
                        {t.contactMessage}
                    </label>
                    <textarea
                        name="message"
                        rows={4}
                        required
                        placeholder="TRANSMIT_YOUR_MESSAGE"
                    />
                </div>

                <button
                    disabled={status === "sending"}
                    className="terminal-submit"
                >
                    {status === "sending" ? t.contactSending : "TRANSMIT MESSAGE"} <span>↗</span>
                </button>

                {status === "success" && (
                    <div className="terminal-status terminal-status--success" role="status">
                        {t.contactSuccess}
                    </div>
                )}
                {status === "error" && (
                    <div className="terminal-status terminal-status--error" role="alert">
                        {t.contactError}
                    </div>
                )}
            </form>
        </section>
    );
}