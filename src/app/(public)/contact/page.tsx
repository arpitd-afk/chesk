"use client";

import { useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    academy: "",
    type: "general",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const contacts = [
    {
      icon: "📧",
      title: "Email",
      info: "hello@chessmaster.com",
      color: "bg-primary-500/10 text-primary-400",
    },
    {
      icon: "📞",
      title: "Phone",
      info: "+1 (555) 123-4567",
      color: "bg-gold-500/10 text-gold-400",
    },
    {
      icon: "💬",
      title: "Live Chat",
      info: "Available Mon-Fri, 9am-6pm",
      color: "bg-emerald-500/10 text-emerald-400",
    },
    {
      icon: "📍",
      title: "Location",
      info: "123 Chess Street, Game City",
      color: "bg-purple-500/10 text-purple-400",
    },
  ];

  return (
    <>
      <section className="min-h-[50vh] flex items-center relative overflow-hidden pt-20">
        <div className="absolute inset-0">
          <div className="hero-grid-bg absolute inset-0" />
        </div>
        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-500/10 border border-primary-500/20 rounded-full text-xs font-medium text-primary-400 mb-6">
            📧 Get in Touch
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-black mb-6">
            We&apos;d Love to{" "}
            <span className="text-gradient">Hear From You</span>
          </h1>
          <p className="text-lg text-slate-400 max-w-xl mx-auto">
            Have questions? Want to onboard your academy? Drop us a message.
          </p>
        </div>
      </section>

      <section className="pb-20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Form */}
            <div className="glass-card-static p-8">
              <h3 className="font-display text-xl font-bold mb-6">
                Send a Message
              </h3>
              {submitted ? (
                <div className="text-center py-12">
                  <div className="text-5xl mb-4">✅</div>
                  <h4 className="font-bold mb-2">Message Sent!</h4>
                  <p className="text-sm text-slate-400">
                    We&apos;ll get back to you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-slate-400">
                      Full Name
                    </label>
                    <input
                      className="px-4 py-3 bg-surface-tertiary border border-slate-700/30 rounded-lg text-slate-100 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all placeholder:text-slate-600"
                      type="text"
                      placeholder="John Doe"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-slate-400">
                      Email Address
                    </label>
                    <input
                      className="px-4 py-3 bg-surface-tertiary border border-slate-700/30 rounded-lg text-slate-100 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all placeholder:text-slate-600"
                      type="email"
                      placeholder="john@academy.com"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-slate-400">
                      Academy Name (Optional)
                    </label>
                    <input
                      className="px-4 py-3 bg-surface-tertiary border border-slate-700/30 rounded-lg text-slate-100 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all placeholder:text-slate-600"
                      type="text"
                      placeholder="Your Academy"
                      value={formData.academy}
                      onChange={(e) =>
                        setFormData({ ...formData, academy: e.target.value })
                      }
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-slate-400">
                      Inquiry Type
                    </label>
                    <select
                      className="px-4 py-3 bg-surface-tertiary border border-slate-700/30 rounded-lg text-slate-100 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all appearance-none"
                      value={formData.type}
                      onChange={(e) =>
                        setFormData({ ...formData, type: e.target.value })
                      }
                    >
                      <option value="general">General Inquiry</option>
                      <option value="onboarding">Academy Onboarding</option>
                      <option value="support">Technical Support</option>
                      <option value="enterprise">Enterprise Sales</option>
                      <option value="partnership">Partnership</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-slate-400">
                      Message
                    </label>
                    <textarea
                      className="px-4 py-3 bg-surface-tertiary border border-slate-700/30 rounded-lg text-slate-100 text-sm outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all resize-y min-h-[120px] placeholder:text-slate-600"
                      placeholder="Tell us how we can help..."
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-6 py-3.5 rounded-xl bg-gradient-to-br from-gold-500 to-gold-600 text-gray-900 font-semibold shadow-lg shadow-gold-500/30 hover:shadow-gold-500/50 transition-all"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>

            {/* Contact Info */}
            <div className="flex flex-col gap-4">
              {contacts.map((c, i) => (
                <div
                  key={i}
                  className="glass-card-static p-6 flex items-center gap-4"
                >
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl ${c.color}`}
                  >
                    {c.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold mb-0.5">{c.title}</h4>
                    <p className="text-sm text-slate-400">{c.info}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
