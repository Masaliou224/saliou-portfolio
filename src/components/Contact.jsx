import React, { useState } from "react";
import { send } from "emailjs-com";
import { useTranslation } from "react-i18next";
import { Github, Linkedin, Mail } from "lucide-react";

const Contact = () => {
  const { t } = useTranslation();
  const [toSend, setToSend] = useState({
    from_name: "",
    to_name: "",
    message: "",
    reply_to: "",
  });
  const [status, setStatus] = useState(null); // null | "sending" | "sent" | "error"

  const handleChange = (e) => {
    setToSend({ ...toSend, [e.target.name]: e.target.value });
  };

  const onSubmit = (e) => {
    e.preventDefault();
    setStatus("sending");
    send("service_mh6t30b", "template_4xeh8pj", toSend, "Cnydribx9dFw6wvvC")
      .then(() => {
        setStatus("sent");
        setToSend({ from_name: "", to_name: "", message: "", reply_to: "" });
      })
      .catch(() => setStatus("error"));
  };

  return (
    <section id="contact" className="pt-page-top pb-page-bottom px-page-x scroll-mt-[52px]">
      <span className="font-mono text-[11px] uppercase tracking-wider text-accent mb-item block">
        {t("contact.eyebrow")}
      </span>
      <h2 className="font-display text-2xl md:text-3xl font-semibold mb-item">
        {t("contact.title")}
      </h2>
      <p className="text-mist-dim max-w-2xl text-[15px] mb-section">
        {t("contact.intro")}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-[1fr_1.3fr] gap-section">
        <div className="flex flex-col gap-list">
          <a
            href="mailto:bi.massaliou@gmail.com"
            className="flex items-center gap-3.5 min-h-[44px] lg:min-h-0 hover:text-accent transition-colors"
          >
            <span className="w-9 h-9 rounded-lg bg-surface2 border border-line flex items-center justify-center text-accent flex-shrink-0">
              <Mail size={16} />
            </span>
            <span className="text-sm min-w-0 break-all">bi.massaliou@gmail.com</span>
          </a>
          <a
            href="https://www.linkedin.com/in/masaliou224/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3.5 min-h-[44px] lg:min-h-0 hover:text-accent transition-colors"
          >
            <span className="w-9 h-9 rounded-lg bg-surface2 border border-line flex items-center justify-center text-accent flex-shrink-0">
              <Linkedin size={16} />
            </span>
            <span className="text-sm">linkedin.com/in/masaliou224</span>
          </a>
          <a
            href="https://github.com/Masaliou224"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3.5 min-h-[44px] lg:min-h-0 hover:text-accent transition-colors"
          >
            <span className="w-9 h-9 rounded-lg bg-surface2 border border-line flex items-center justify-center text-accent flex-shrink-0">
              <Github size={16} />
            </span>
            <span className="text-sm">github.com/Masaliou224</span>
          </a>
        </div>

        <form onSubmit={onSubmit} className="flex flex-col gap-grid">
          <div>
            <label className="font-mono text-[11px] text-mist-faint block mb-1.5">
              {t("contact.form.name_label")}
            </label>
            <input
              type="text"
              name="from_name"
              placeholder={t("contact.form.name_placeholder")}
              value={toSend.from_name}
              onChange={handleChange}
              required
              className="w-full bg-surface border border-line rounded-lg min-h-[44px] lg:min-h-0 py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>
          <div>
            <label className="font-mono text-[11px] text-mist-faint block mb-1.5">
              {t("contact.form.email_label")}
            </label>
            <input
              type="email"
              name="reply_to"
              placeholder={t("contact.form.email_placeholder")}
              value={toSend.reply_to}
              onChange={handleChange}
              required
              className="w-full bg-surface border border-line rounded-lg min-h-[44px] lg:min-h-0 py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>
          <div>
            <label className="font-mono text-[11px] text-mist-faint block mb-1.5">
              {t("contact.form.message_label")}
            </label>
            <textarea
              name="message"
              placeholder={t("contact.form.message_placeholder")}
              rows="5"
              value={toSend.message}
              onChange={handleChange}
              required
              className="w-full bg-surface border border-line rounded-lg min-h-[44px] lg:min-h-0 py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent resize-y"
            />
          </div>
          <button
            type="submit"
            disabled={status === "sending"}
            className="self-start bg-accent text-ink font-semibold text-sm rounded-card py-3 px-5 hover:bg-emerald-400 transition-colors disabled:opacity-60"
          >
            {status === "sending" && t("contact.form.submit_sending")}
            {status === "sent" && t("contact.form.submit_sent")}
            {status === "error" && t("contact.form.submit_error")}
            {!status && t("contact.form.submit_default")}
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
