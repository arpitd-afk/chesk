import Link from "next/link";

const plans = [
  {
    name: "Starter",
    price: 29,
    desc: "Perfect for small academies just getting started with online chess education.",
    features: [
      "Up to 50 students",
      "3 coach accounts",
      "Basic chessboard",
      "Class scheduling",
      "Assignment system",
      "Email support",
    ],
    featured: false,
    cta: "Start Free Trial",
  },
  {
    name: "Pro",
    price: 79,
    desc: "For growing academies that need advanced features and more capacity.",
    features: [
      "Up to 200 students",
      "10 coach accounts",
      "Interactive classroom",
      "Tournament system",
      "Advanced analytics",
      "Parent portal",
      "Priority support",
      "Custom branding",
    ],
    featured: true,
    cta: "Start Free Trial",
  },
  {
    name: "Enterprise",
    price: 199,
    desc: "For large academies and institutions requiring maximum scale and support.",
    features: [
      "Unlimited students",
      "Unlimited coaches",
      "All Pro features",
      "API access",
      "Dedicated support",
      "Custom integrations",
      "SLA guarantee",
      "White-label option",
      "Data export",
    ],
    featured: false,
    cta: "Contact Sales",
  },
];

const faqs = [
  {
    q: "Can I try before buying?",
    a: "Absolutely! Every plan comes with a free 14-day trial. No credit card required.",
  },
  {
    q: "Can I switch plans later?",
    a: "Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately.",
  },
  {
    q: "Is my data secure?",
    a: "Yes. We use industry-standard encryption, role-based access control, and complete data isolation between academies.",
  },
  {
    q: "Do you offer discounts for annual billing?",
    a: "Yes! Save 20% when you choose annual billing on any plan.",
  },
];

export default function PricingPage() {
  return (
    <>
      <section className="min-h-[50vh] flex items-center relative overflow-hidden pt-20">
        <div className="absolute inset-0">
          <div className="hero-grid-bg absolute inset-0" />
        </div>
        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-500/10 border border-primary-500/20 rounded-full text-xs font-medium text-primary-400 mb-6">
            💎 Simple Pricing
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-black mb-6">
            Plans That <span className="text-gradient">Scale With You</span>
          </h1>
          <p className="text-lg text-slate-400 max-w-xl mx-auto">
            Start free for 14 days. No credit card required. Upgrade or
            downgrade anytime.
          </p>
        </div>
      </section>

      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
            {plans.map((plan, i) => (
              <div
                key={i}
                className={`glass-card-static p-8 relative transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(64,84,238,0.15)] ${
                  plan.featured
                    ? "border-gold-500 shadow-[0_0_30px_rgba(250,204,21,0.1)] scale-105"
                    : ""
                }`}
              >
                {plan.featured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-gold-500 to-gold-600 text-gray-900 px-5 py-1 rounded-full text-[0.7rem] font-bold uppercase tracking-wider">
                    Most Popular
                  </div>
                )}
                <h3 className="text-lg font-semibold text-slate-400 mb-4">
                  {plan.name}
                </h3>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="font-display text-5xl font-extrabold">
                    ${plan.price}
                  </span>
                  <span className="text-sm text-slate-500">/month</span>
                </div>
                <p className="text-sm text-slate-400 mb-6 pb-6 border-b border-slate-700/30">
                  {plan.desc}
                </p>
                <ul className="flex flex-col gap-3 mb-8 list-none">
                  {plan.features.map((f, j) => (
                    <li
                      key={j}
                      className="flex items-center gap-3 text-sm text-slate-400"
                    >
                      <svg
                        className="w-4 h-4 text-emerald-400 shrink-0"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href={plan.cta === "Contact Sales" ? "/contact" : "/register"}
                  className={`block w-full text-center px-6 py-3 rounded-xl font-semibold transition-all ${
                    plan.featured
                      ? "bg-gradient-to-br from-gold-500 to-gold-600 text-gray-900 shadow-lg shadow-gold-500/30 hover:shadow-gold-500/50"
                      : "border border-slate-600/50 text-slate-200 hover:border-primary-500 hover:text-primary-400"
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="font-display text-3xl font-extrabold text-center mb-12">
            Frequently Asked Questions
          </h2>
          <div className="max-w-2xl mx-auto flex flex-col gap-4">
            {faqs.map((faq, i) => (
              <div key={i} className="glass-card-static p-6">
                <h4 className="font-semibold mb-2">{faq.q}</h4>
                <p className="text-sm text-slate-400">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
