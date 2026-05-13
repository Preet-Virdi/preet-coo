import { useState, useEffect, useRef } from "react";

const style = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;0,700;1,300;1,400&family=DM+Sans:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #050B18;
    --surface: #0A1425;
    --surface2: #0F1C35;
    --border: #1A2B45;
    --gold: #C8A84B;
    --gold-light: #E5C96A;
    --gold-dim: rgba(200,168,75,0.15);
    --text: #EDE9E0;
    --muted: #7A90A8;
    --teal: #2CC4B0;
    --white: #F7F4EE;
    --serif: 'Cormorant Garamond', Georgia, serif;
    --sans: 'DM Sans', system-ui, sans-serif;
  }

  html { scroll-behavior: smooth; }

  body {
    background: var(--bg);
    color: var(--text);
    font-family: var(--sans);
    font-size: 16px;
    line-height: 1.6;
    overflow-x: hidden;
  }

  ::selection { background: var(--gold-dim); color: var(--gold-light); }

  /* NAV */
  nav {
    position: fixed; top: 0; left: 0; right: 0; z-index: 100;
    display: flex; align-items: center; justify-content: space-between;
    padding: 20px 48px;
    background: linear-gradient(to bottom, rgba(5,11,24,0.98), transparent);
    backdrop-filter: blur(8px);
    border-bottom: 1px solid rgba(200,168,75,0.08);
    transition: all 0.3s;
  }
  .nav-logo {
    font-family: var(--serif);
    font-size: 22px;
    font-weight: 600;
    letter-spacing: 0.02em;
    color: var(--white);
  }
  .nav-logo span { color: var(--gold); }
  .nav-links {
    display: flex; gap: 36px; list-style: none;
  }
  .nav-links a {
    color: var(--muted); text-decoration: none;
    font-size: 13px; font-weight: 500; letter-spacing: 0.08em; text-transform: uppercase;
    transition: color 0.2s;
  }
  .nav-links a:hover { color: var(--gold); }
  .nav-cta {
    background: transparent; border: 1px solid var(--gold);
    color: var(--gold); padding: 10px 24px; border-radius: 2px;
    font-family: var(--sans); font-size: 12px; font-weight: 600;
    letter-spacing: 0.1em; text-transform: uppercase;
    cursor: pointer; transition: all 0.25s;
  }
  .nav-cta:hover { background: var(--gold); color: var(--bg); }

  /* HERO */
  .hero {
    min-height: 100vh;
    display: flex; align-items: center;
    padding: 120px 48px 80px;
    position: relative;
    overflow: hidden;
  }
  .hero-bg {
    position: absolute; inset: 0; z-index: 0;
    background: radial-gradient(ellipse 80% 60% at 60% 40%, rgba(200,168,75,0.06) 0%, transparent 60%),
                radial-gradient(ellipse 50% 80% at 10% 80%, rgba(44,196,176,0.04) 0%, transparent 50%);
  }
  .hero-grid {
    position: absolute; inset: 0; z-index: 0; opacity: 0.03;
    background-image: linear-gradient(var(--border) 1px, transparent 1px),
                      linear-gradient(90deg, var(--border) 1px, transparent 1px);
    background-size: 60px 60px;
  }
  .hero-content {
    position: relative; z-index: 1;
    max-width: 900px;
    animation: fadeUp 0.9s ease forwards;
  }
  .hero-eyebrow {
    display: inline-flex; align-items: center; gap: 10px;
    font-size: 11px; font-weight: 600; letter-spacing: 0.18em; text-transform: uppercase;
    color: var(--gold); margin-bottom: 28px;
  }
  .hero-eyebrow::before {
    content: ''; display: block; width: 32px; height: 1px; background: var(--gold);
  }
  .hero-h1 {
    font-family: var(--serif);
    font-size: clamp(44px, 6vw, 82px);
    font-weight: 300;
    line-height: 1.08;
    letter-spacing: -0.01em;
    color: var(--white);
    margin-bottom: 28px;
  }
  .hero-h1 em {
    font-style: italic; color: var(--gold);
  }
  .hero-sub {
    font-size: 18px; font-weight: 300;
    color: var(--muted); line-height: 1.7;
    max-width: 580px; margin-bottom: 48px;
  }
  .hero-actions {
    display: flex; gap: 16px; flex-wrap: wrap;
  }
  .btn-primary {
    background: var(--gold); color: var(--bg);
    padding: 16px 36px; border-radius: 2px; border: none;
    font-family: var(--sans); font-size: 13px; font-weight: 600;
    letter-spacing: 0.08em; text-transform: uppercase;
    cursor: pointer; transition: all 0.25s;
  }
  .btn-primary:hover { background: var(--gold-light); transform: translateY(-1px); box-shadow: 0 8px 32px rgba(200,168,75,0.25); }
  .btn-ghost {
    background: transparent; color: var(--text);
    padding: 16px 36px; border-radius: 2px; border: 1px solid var(--border);
    font-family: var(--sans); font-size: 13px; font-weight: 500;
    letter-spacing: 0.08em; text-transform: uppercase;
    cursor: pointer; transition: all 0.25s;
  }
  .btn-ghost:hover { border-color: var(--muted); color: var(--white); }
  .hero-stat-row {
    display: flex; gap: 48px; margin-top: 72px; padding-top: 48px;
    border-top: 1px solid var(--border);
    flex-wrap: wrap;
  }
  .hero-stat { }
  .hero-stat-num {
    font-family: var(--serif); font-size: 40px; font-weight: 300;
    color: var(--white); display: block; line-height: 1;
  }
  .hero-stat-num span { color: var(--gold); }
  .hero-stat-label {
    font-size: 12px; font-weight: 500; letter-spacing: 0.08em;
    text-transform: uppercase; color: var(--muted); margin-top: 6px; display: block;
  }

  /* LOGOS */
  .logos-section {
    padding: 48px 48px;
    border-top: 1px solid var(--border);
    border-bottom: 1px solid var(--border);
    background: var(--surface);
  }
  .logos-label {
    text-align: center;
    font-size: 11px; font-weight: 600; letter-spacing: 0.16em; text-transform: uppercase;
    color: var(--muted); margin-bottom: 28px;
  }
  .logos-row {
    display: flex; justify-content: center; align-items: center;
    gap: 56px; flex-wrap: wrap;
  }
  .logo-pill {
    font-family: var(--serif); font-size: 18px; font-weight: 600;
    color: rgba(240,237,230,0.2); letter-spacing: 0.04em;
    transition: color 0.3s; cursor: default;
  }
  .logo-pill:hover { color: rgba(200,168,75,0.6); }

  /* SECTION COMMON */
  section { padding: 100px 48px; }
  .section-inner { max-width: 1100px; margin: 0 auto; }
  .section-tag {
    display: inline-flex; align-items: center; gap: 10px;
    font-size: 11px; font-weight: 600; letter-spacing: 0.16em; text-transform: uppercase;
    color: var(--gold); margin-bottom: 20px;
  }
  .section-tag::before { content: ''; display: block; width: 24px; height: 1px; background: var(--gold); }
  .section-h2 {
    font-family: var(--serif); font-size: clamp(36px, 4vw, 54px);
    font-weight: 300; line-height: 1.12; color: var(--white);
    margin-bottom: 20px;
  }
  .section-h2 em { font-style: italic; color: var(--gold); }
  .section-lead {
    font-size: 17px; font-weight: 300; color: var(--muted);
    line-height: 1.75; max-width: 600px; margin-bottom: 60px;
  }

  /* PROBLEM */
  .problem-section { background: var(--surface); }
  .problem-grid {
    display: grid; grid-template-columns: 1fr 1fr; gap: 48px; align-items: start;
  }
  .problem-list { list-style: none; }
  .problem-item {
    display: flex; gap: 16px; padding: 20px 0;
    border-bottom: 1px solid var(--border);
  }
  .problem-item:last-child { border-bottom: none; }
  .problem-num {
    font-family: var(--serif); font-size: 32px; font-weight: 300;
    color: var(--border); line-height: 1; min-width: 36px;
  }
  .problem-text { }
  .problem-title { font-weight: 600; font-size: 15px; color: var(--text); margin-bottom: 4px; }
  .problem-desc { font-size: 14px; color: var(--muted); line-height: 1.6; }
  .problem-quote {
    background: var(--surface2); border-left: 3px solid var(--gold);
    padding: 36px 32px; border-radius: 0 4px 4px 0;
  }
  .problem-quote blockquote {
    font-family: var(--serif); font-size: 22px; font-style: italic;
    font-weight: 300; color: var(--white); line-height: 1.6; margin-bottom: 24px;
  }
  .problem-quote cite {
    font-size: 12px; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase;
    color: var(--gold); font-style: normal;
  }

  /* SERVICES */
  .services-grid {
    display: grid; grid-template-columns: repeat(3, 1fr); gap: 2px;
    background: var(--border);
    border: 1px solid var(--border);
    border-radius: 4px; overflow: hidden;
  }
  .service-card {
    background: var(--surface); padding: 40px 32px;
    position: relative; transition: background 0.3s;
  }
  .service-card.featured { background: var(--surface2); }
  .service-card:hover { background: var(--surface2); }
  .service-badge {
    display: inline-block;
    font-size: 10px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase;
    color: var(--bg); background: var(--gold); padding: 4px 10px; border-radius: 2px;
    margin-bottom: 20px;
  }
  .service-tier {
    font-family: var(--serif); font-size: 28px; font-weight: 300;
    color: var(--white); margin-bottom: 4px;
  }
  .service-tagline { font-size: 13px; color: var(--muted); margin-bottom: 24px; line-height: 1.5; }
  .service-price {
    display: flex; align-items: baseline; gap: 4px; margin-bottom: 28px;
    padding-bottom: 28px; border-bottom: 1px solid var(--border);
  }
  .service-price-num {
    font-family: var(--serif); font-size: 42px; font-weight: 300; color: var(--white);
  }
  .service-price-period { font-size: 14px; color: var(--muted); }
  .service-features { list-style: none; margin-bottom: 32px; }
  .service-feature {
    display: flex; gap: 10px; font-size: 14px; color: var(--muted);
    padding: 8px 0; border-bottom: 1px solid rgba(26,43,69,0.5);
    line-height: 1.5;
  }
  .service-feature:last-child { border-bottom: none; }
  .service-feature::before { content: '—'; color: var(--gold); flex-shrink: 0; }
  .service-cta {
    width: 100%; padding: 14px; border-radius: 2px;
    font-family: var(--sans); font-size: 12px; font-weight: 600;
    letter-spacing: 0.1em; text-transform: uppercase; cursor: pointer;
    transition: all 0.25s;
    background: transparent; color: var(--gold); border: 1px solid var(--gold);
  }
  .service-cta:hover { background: var(--gold); color: var(--bg); }
  .service-card.featured .service-cta {
    background: var(--gold); color: var(--bg); border-color: var(--gold);
  }
  .service-card.featured .service-cta:hover { background: var(--gold-light); }

  /* HOW IT WORKS */
  .how-section { background: var(--bg); }
  .steps-row {
    display: grid; grid-template-columns: repeat(4, 1fr);
    gap: 32px; position: relative;
  }
  .steps-row::before {
    content: ''; position: absolute; top: 28px; left: 12.5%; right: 12.5%;
    height: 1px; background: linear-gradient(to right, transparent, var(--border) 20%, var(--border) 80%, transparent);
    z-index: 0;
  }
  .step-card { position: relative; z-index: 1; }
  .step-num {
    width: 56px; height: 56px; border-radius: 50%;
    background: var(--surface); border: 1px solid var(--border);
    display: flex; align-items: center; justify-content: center;
    font-family: var(--serif); font-size: 20px; font-weight: 300; color: var(--gold);
    margin-bottom: 20px; transition: all 0.3s;
  }
  .step-card:hover .step-num { background: var(--gold-dim); border-color: var(--gold); }
  .step-title { font-weight: 600; font-size: 15px; color: var(--text); margin-bottom: 8px; }
  .step-desc { font-size: 14px; color: var(--muted); line-height: 1.65; }

  /* LEARNING HUB */
  .learn-section { background: var(--surface); }
  .learn-grid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 24px; }
  .learn-card {
    background: var(--bg); border: 1px solid var(--border);
    border-radius: 4px; overflow: hidden;
    transition: border-color 0.3s, transform 0.3s;
  }
  .learn-card:hover { border-color: var(--gold); transform: translateY(-3px); }
  .learn-card-top {
    padding: 28px 28px 0;
  }
  .learn-card-type {
    font-size: 10px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase;
    color: var(--teal); margin-bottom: 12px;
  }
  .learn-card-title {
    font-family: var(--serif); font-size: 22px; font-weight: 400; color: var(--white);
    line-height: 1.3; margin-bottom: 10px;
  }
  .learn-card-desc { font-size: 14px; color: var(--muted); line-height: 1.6; margin-bottom: 20px; }
  .learn-card-divider { height: 1px; background: var(--border); }
  .learn-card-bottom {
    padding: 20px 28px;
    display: flex; align-items: center; justify-content: space-between;
  }
  .learn-card-price {
    font-family: var(--serif); font-size: 24px; font-weight: 300; color: var(--white);
  }
  .learn-card-price small { font-size: 13px; color: var(--muted); font-family: var(--sans); }
  .learn-card-btn {
    background: transparent; border: 1px solid var(--border);
    color: var(--muted); padding: 10px 20px; border-radius: 2px;
    font-family: var(--sans); font-size: 12px; font-weight: 600;
    letter-spacing: 0.08em; text-transform: uppercase;
    cursor: pointer; transition: all 0.25s;
  }
  .learn-card-btn:hover { border-color: var(--gold); color: var(--gold); }

  /* RESULTS */
  .results-section { background: var(--surface2); }
  .results-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 2px; }
  .result-card {
    background: var(--surface); padding: 36px 28px; text-align: center;
    transition: background 0.3s;
  }
  .result-card:hover { background: var(--surface2); }
  .result-num {
    font-family: var(--serif); font-size: 52px; font-weight: 300;
    color: var(--white); display: block; line-height: 1; margin-bottom: 8px;
  }
  .result-num span { color: var(--gold); }
  .result-label { font-size: 12px; font-weight: 500; letter-spacing: 0.08em; text-transform: uppercase; color: var(--muted); }
  .result-company { font-size: 11px; color: var(--border); margin-top: 4px; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; }

  /* BOOKING */
  .booking-section {
    background: linear-gradient(135deg, var(--surface2) 0%, var(--bg) 100%);
    border-top: 1px solid var(--border);
    border-bottom: 1px solid var(--border);
  }
  .booking-inner {
    display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: center;
  }
  .booking-form {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 4px; padding: 40px;
  }
  .booking-form-title {
    font-family: var(--serif); font-size: 28px; font-weight: 300;
    color: var(--white); margin-bottom: 8px;
  }
  .booking-form-sub { font-size: 14px; color: var(--muted); margin-bottom: 28px; }
  .form-group { margin-bottom: 16px; }
  .form-label { display: block; font-size: 11px; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: var(--muted); margin-bottom: 6px; }
  .form-input, .form-select, .form-textarea {
    width: 100%; padding: 12px 16px; border-radius: 2px;
    background: var(--bg); border: 1px solid var(--border);
    color: var(--text); font-family: var(--sans); font-size: 14px;
    transition: border-color 0.2s; outline: none;
  }
  .form-input:focus, .form-select:focus, .form-textarea:focus { border-color: var(--gold); }
  .form-select { appearance: none; cursor: pointer; }
  .form-textarea { resize: vertical; min-height: 90px; }
  .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
  .booking-info { }
  .booking-info-title { font-family: var(--serif); font-size: 36px; font-weight: 300; color: var(--white); line-height: 1.15; margin-bottom: 20px; }
  .booking-info-title em { color: var(--gold); font-style: italic; }
  .booking-info-text { font-size: 16px; color: var(--muted); line-height: 1.75; margin-bottom: 32px; }
  .booking-checklist { list-style: none; }
  .booking-check { display: flex; gap: 12px; padding: 10px 0; font-size: 14px; color: var(--muted); }
  .booking-check::before { content: '✓'; color: var(--teal); font-weight: 700; flex-shrink: 0; }

  /* FOOTER */
  footer {
    background: var(--bg); border-top: 1px solid var(--border);
    padding: 48px 48px 32px;
  }
  .footer-inner {
    max-width: 1100px; margin: 0 auto;
  }
  .footer-top { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 40px; }
  .footer-brand { }
  .footer-logo { font-family: var(--serif); font-size: 24px; font-weight: 600; color: var(--white); }
  .footer-logo span { color: var(--gold); }
  .footer-tagline { font-size: 13px; color: var(--muted); margin-top: 6px; }
  .footer-links { display: flex; gap: 32px; }
  .footer-link { color: var(--muted); text-decoration: none; font-size: 13px; transition: color 0.2s; }
  .footer-link:hover { color: var(--gold); }
  .footer-bottom { border-top: 1px solid var(--border); padding-top: 24px; display: flex; justify-content: space-between; align-items: center; }
  .footer-copy { font-size: 12px; color: var(--muted); }
  .footer-badge {
    font-size: 11px; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase;
    color: var(--gold); opacity: 0.6;
  }

  /* TOAST */
  .toast {
    position: fixed; bottom: 32px; right: 32px; z-index: 999;
    background: var(--surface2); border: 1px solid var(--gold);
    color: var(--white); padding: 16px 24px; border-radius: 4px;
    font-size: 14px; box-shadow: 0 16px 48px rgba(0,0,0,0.5);
    animation: slideIn 0.3s ease;
  }
  .toast strong { color: var(--gold); }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(24px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes slideIn {
    from { opacity: 0; transform: translateX(20px); }
    to { opacity: 1; transform: translateX(0); }
  }

  @media (max-width: 900px) {
    nav { padding: 16px 24px; }
    .nav-links { display: none; }
    section { padding: 60px 24px; }
    .hero { padding: 100px 24px 60px; }
    .logos-section { padding: 40px 24px; }
    .problem-grid, .booking-inner { grid-template-columns: 1fr; gap: 32px; }
    .services-grid { grid-template-columns: 1fr; gap: 2px; }
    .steps-row { grid-template-columns: 1fr 1fr; gap: 24px; }
    .steps-row::before { display: none; }
    .learn-grid { grid-template-columns: 1fr; }
    .results-grid { grid-template-columns: 1fr 1fr; }
    .logos-row { gap: 28px; }
    footer { padding: 40px 24px 24px; }
    .footer-top { flex-direction: column; gap: 24px; }
  }
`;

const SERVICES = [
  {
    tier: "Advisory",
    price: "$5,000",
    tagline: "Strategic guidance for ops leaders navigating critical inflection points.",
    features: [
      "4 hours/month of direct advisory sessions",
      "Async Q&A via Slack or email",
      "Monthly ops health assessment",
      "Frameworks & templates vault access",
      "30-day rolling engagement",
    ],
    cta: "Apply for Advisory",
    featured: false,
  },
  {
    tier: "Fractional COO",
    price: "$10,000",
    tagline: "Embedded operational leadership — without the full-time executive overhead.",
    features: [
      "Up to 20 hours/month hands-on engagement",
      "KPI dashboard design and weekly review",
      "SOP development and vendor management",
      "Hiring support and org design",
      "Board and investor ops reporting",
      "Dedicated async communication channel",
      "60-day minimum engagement",
    ],
    cta: "Apply for Fractional COO",
    featured: true,
  },
  {
    tier: "Embedded Partner",
    price: "$20,000",
    tagline: "Full operational leadership. Your COO function, fully activated.",
    features: [
      "Up to 40 hours/month embedded work",
      "Full COO scope: teams, 3PLs, vendors",
      "Network introductions to carriers and talent",
      "Strategic expansion and M&A ops support",
      "Quarterly board presentation",
      "Direct access — text and call",
      "90-day minimum engagement",
    ],
    cta: "Apply for Embedded",
    featured: false,
  },
];

const STEPS = [
  { n: "01", title: "Discovery Call", desc: "30-minute no-obligation call to understand your ops challenges, team structure, and immediate priorities." },
  { n: "02", title: "Ops Audit", desc: "A focused 5-business-day assessment of your current state: KPIs, processes, vendor relationships, and talent gaps." },
  { n: "03", title: "Engagement Launch", desc: "Engagement begins with a structured 30-day sprint targeting your single biggest ops constraint." },
  { n: "04", title: "Ongoing Delivery", desc: "Weekly touchpoints, async deliverables, and measurable progress tracked against defined OKRs every month." },
];

const RESULTS = [
  { num: "$79", unit: "M", label: "Fixed Cost Savings Delivered", company: "Amazon AMXL Network" },
  { num: "20", unit: "%+", label: "Fulfillment Efficiency Gain", company: "Stitch Fix" },
  { num: "26", unit: "%", label: "On-Time Service Level Lift", company: "Stitch Fix" },
  { num: "60", unit: "%+", label: "Attrition Reduction", company: "Amazon Carteret, NJ" },
];

const LEARN_PRODUCTS = [
  {
    type: "Self-Paced Course",
    title: "The Operations Playbook",
    desc: "12 modules covering 3PL selection, KPI architecture, SLA design, vendor scorecards, and ops org design — drawn from 20 years at the top of the industry.",
    price: "$497",
    priceNote: "one-time",
    btn: "Enroll Now",
  },
  {
    type: "Monthly Membership",
    title: "Operations Office Hours",
    desc: "Two live group Q&A sessions per month. Submit your ops challenges in advance. Get direct answers from a former Amazon Regional Director and Stitch Fix SVP.",
    price: "$197",
    priceNote: "/month",
    btn: "Join Now",
  },
  {
    type: "Intensive Session",
    title: "The Strategy Day",
    desc: "A full 4-hour working session focused exclusively on your most pressing operations problem. Includes a written action plan delivered within 48 hours.",
    price: "$2,500",
    priceNote: "flat fee",
    btn: "Book a Day",
  },
];

export default function App() {
  const [form, setForm] = useState({ name: "", company: "", email: "", revenue: "", service: "", message: "" });
  const [toast, setToast] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

 const handleSubmit = async () => {
  if (!form.name || !form.email || !form.company) return;
  try {
    await fetch("https://formspree.io/f/mnjwrrka", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.name,
        company: form.company,
        email: form.email,
        revenue: form.revenue,
        service: form.service,
        message: form.message,
      }),
    });
    setToast(true);
    setForm({ name: "", company: "", email: "", revenue: "", service: "", message: "" });
    setTimeout(() => setToast(false), 4000);
  } catch (err) {
    alert("Something went wrong. Please email optiodelivers@gmail.com directly.");
  }
};

  return (
    <>
      <style>{style}</style>

      {/* NAV */}
      <nav style={{ background: scrolled ? "rgba(5,11,24,0.97)" : undefined }}>
        <div className="nav-logo">Preet <span>Virdi</span></div>
        <ul className="nav-links">
          <li><a href="#services">Services</a></li>
          <li><a href="#results">Results</a></li>
          <li><a href="#learn">Learning Hub</a></li>
          <li><a href="#booking">Contact</a></li>
        </ul>
        <button className="nav-cta" onClick={() => document.getElementById("booking").scrollIntoView({ behavior: "smooth" })}>
          Book a Call
        </button>
      </nav>

      {/* HERO */}
      <section className="hero" id="hero">
        <div className="hero-bg" />
        <div className="hero-grid" />
        <div className="hero-content">
          <div className="hero-eyebrow">Fractional COO · Operations Advisory</div>
          <h1 className="hero-h1">
            The executive operations<br />
            layer your startup <em>needs</em> —<br />
            without the full-time cost.
          </h1>
          <p className="hero-sub">
            Former Amazon Regional Director. Stitch Fix SVP Global Operations.
            20 years building and scaling supply chains that process millions of transactions daily.
            Now available to your Series A–C company at a fraction of the cost.
          </p>
          <div className="hero-actions">
            <button className="btn-primary" onClick={() => document.getElementById("booking").scrollIntoView({ behavior: "smooth" })}>
              Book a Discovery Call
            </button>
            <button className="btn-ghost" onClick={() => document.getElementById("services").scrollIntoView({ behavior: "smooth" })}>
              View Services
            </button>
          </div>
          <div className="hero-stat-row">
            <div className="hero-stat">
              <span className="hero-stat-num">20<span>+</span></span>
              <span className="hero-stat-label">Years at Scale</span>
            </div>
            <div className="hero-stat">
              <span className="hero-stat-num">$79<span>M</span></span>
              <span className="hero-stat-label">Documented Savings</span>
            </div>
            <div className="hero-stat">
              <span className="hero-stat-num">12<span>K</span></span>
              <span className="hero-stat-label">Associates Led</span>
            </div>
            <div className="hero-stat">
              <span className="hero-stat-num">5<span>+</span></span>
              <span className="hero-stat-label">Iconic Brands</span>
            </div>
          </div>
        </div>
      </section>

      {/* LOGOS */}
      <div className="logos-section">
        <p className="logos-label">Experience from the companies that set the standard</p>
        <div className="logos-row">
          {["Amazon", "Stitch Fix", "RH", "Tiffany & Co.", "Williams-Sonoma", "Sendoso", "NYU Stern"].map(co => (
            <span key={co} className="logo-pill">{co}</span>
          ))}
        </div>
      </div>

      {/* PROBLEM */}
      <section className="problem-section" id="problem">
        <div className="section-inner">
          <div className="problem-grid">
            <div>
              <div className="section-tag">The Problem</div>
              <h2 className="section-h2">
                Your operations are<br /><em>costing you the raise.</em>
              </h2>
              <ul className="problem-list">
                {[
                  ["Ops chaos undermines investor confidence", "Messy KPIs, inconsistent SLAs, and undefined processes signal to VCs that you are not ready to scale."],
                  ["A full-time COO is out of budget", "A qualified VP of Operations costs $250K–$400K+ in total compensation. Equity is expensive. Timing is uncertain."],
                  ["Your founding team is operationally exposed", "Tech and product founders are building the product. No one owns the operational infrastructure that makes delivery possible."],
                  ["3PL and vendor relationships are bleeding margin", "Without experienced oversight, your logistics partners underperform and your contracts lack the protections you need."],
                ].map(([title, desc], i) => (
                  <li key={i} className="problem-item">
                    <span className="problem-num">0{i + 1}</span>
                    <div className="problem-text">
                      <div className="problem-title">{title}</div>
                      <div className="problem-desc">{desc}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="problem-quote">
              <blockquote>
                "The difference between a startup that scales and one that stalls is almost always execution. Not the idea. Not the funding. The operations."
              </blockquote>
              <cite>— Preet Virdi · Amazon Regional Director · Stitch Fix SVP</cite>
              <p style={{ marginTop: "24px", fontSize: "14px", color: "var(--muted)", lineHeight: "1.7" }}>
                After two decades operating at the highest levels of fulfillment and supply chain — leading teams of 12,000+, designing Amazon's AMXL network, and scaling Stitch Fix's global ops — the pattern is clear: the companies that win build operational excellence early.
              </p>
              <p style={{ marginTop: "16px", fontSize: "14px", color: "var(--muted)", lineHeight: "1.7" }}>
                That is exactly what this engagement delivers. Not consulting decks. Actual operational transformation, executed.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" style={{ background: "var(--bg)" }}>
        <div className="section-inner">
          <div className="section-tag">Services</div>
          <h2 className="section-h2">
            Three ways to work<br /><em>together.</em>
          </h2>
          <p className="section-lead">
            Every engagement is capped intentionally. This is not a volume practice.
            Preet works with a maximum of four clients at any time to ensure depth of focus.
          </p>
          <div className="services-grid">
            {SERVICES.map((s) => (
              <div key={s.tier} className={`service-card${s.featured ? " featured" : ""}`}>
                {s.featured && <span className="service-badge">Most Popular</span>}
                <div className="service-tier">{s.tier}</div>
                <div className="service-tagline">{s.tagline}</div>
                <div className="service-price">
                  <span className="service-price-num">{s.price}</span>
                  <span className="service-price-period">/month</span>
                </div>
                <ul className="service-features">
                  {s.features.map((f) => (
                    <li key={f} className="service-feature">{f}</li>
                  ))}
                </ul>
                <button className="service-cta" onClick={() => document.getElementById("booking").scrollIntoView({ behavior: "smooth" })}>
                  {s.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="how-section" id="how">
        <div className="section-inner">
          <div className="section-tag">Process</div>
          <h2 className="section-h2">From first call to<br /><em>measurable impact.</em></h2>
          <p className="section-lead">
            No lengthy onboarding. No billable hours spent on discovery. The process is designed for speed — your ops problem gets addressed in the first week.
          </p>
          <div className="steps-row">
            {STEPS.map((s) => (
              <div key={s.n} className="step-card">
                <div className="step-num">{s.n}</div>
                <div className="step-title">{s.title}</div>
                <div className="step-desc">{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RESULTS */}
      <section className="results-section" id="results">
        <div className="section-inner">
          <div className="section-tag">Track Record</div>
          <h2 className="section-h2">Numbers that<br /><em>held up to scrutiny.</em></h2>
          <p className="section-lead" style={{ marginBottom: "40px" }}>
            Every metric below is documented, verifiable, and sourced from real operational leadership — not consulting engagements. This is what execution looks like at scale.
          </p>
          <div className="results-grid">
            {RESULTS.map((r) => (
              <div key={r.label} className="result-card">
                <span className="result-num">{r.num}<span>{r.unit}</span></span>
                <div className="result-label">{r.label}</div>
                <div className="result-company">{r.company}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LEARNING HUB */}
      <section className="learn-section" id="learn">
        <div className="section-inner">
          <div className="section-tag">Learning Hub</div>
          <h2 className="section-h2">Learn operations the<br /><em>Amazon way.</em></h2>
          <p className="section-lead">
            Not ready for a retained engagement? Access 20 years of hard-won operational frameworks through structured learning products designed for founders and ops leaders.
          </p>
          <div className="learn-grid">
            {LEARN_PRODUCTS.map((p) => (
              <div key={p.title} className="learn-card">
                <div className="learn-card-top">
                  <div className="learn-card-type">{p.type}</div>
                  <div className="learn-card-title">{p.title}</div>
                  <div className="learn-card-desc">{p.desc}</div>
                </div>
                <div className="learn-card-divider" />
                <div className="learn-card-bottom">
                  <div className="learn-card-price">{p.price} <small>{p.priceNote}</small></div>
                  <button className="learn-card-btn" onClick={() => document.getElementById("booking").scrollIntoView({ behavior: "smooth" })}>{p.btn}</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BOOKING */}
      <section className="booking-section" id="booking">
        <div className="section-inner">
          <div className="booking-inner">
            <div className="booking-info">
              <div className="section-tag">Get Started</div>
              <h2 className="booking-info-title">
                Book a free<br /><em>discovery call.</em>
              </h2>
              <p className="booking-info-text">
                A 30-minute, no-obligation conversation to understand your operations, identify the single biggest constraint on your growth, and determine whether an engagement makes sense.
              </p>
              <ul className="booking-checklist">
                {[
                  "Response within 24 business hours",
                  "No sales pressure — genuine fit evaluation",
                  "Immediate value: you will leave with one actionable insight",
                  "Engagements begin within 5 business days of agreement",
                  "Maximum of 4 active clients at any time",
                ].map((item) => (
                  <li key={item} className="booking-check">{item}</li>
                ))}
              </ul>
            </div>
            <div className="booking-form">
              <div className="booking-form-title">Apply for an Engagement</div>
              <div className="booking-form-sub">Complete the form and Preet will respond within 24 hours.</div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Your Name</label>
                  <input className="form-input" placeholder="Jane Smith" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                </div>
                <div className="form-group">
                  <label className="form-label">Company</label>
                  <input className="form-input" placeholder="Acme Inc." value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Work Email</label>
                <input className="form-input" type="email" placeholder="jane@acme.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Annual Revenue</label>
                  <select className="form-select" value={form.revenue} onChange={e => setForm({ ...form, revenue: e.target.value })}>
                    <option value="">Select range</option>
                    <option>Under $1M</option>
                    <option>$1M – $5M</option>
                    <option>$5M – $20M</option>
                    <option>$20M – $50M</option>
                    <option>$50M+</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Service Interest</label>
                  <select className="form-select" value={form.service} onChange={e => setForm({ ...form, service: e.target.value })}>
                    <option value="">Select tier</option>
                    <option>Advisory ($5K/mo)</option>
                    <option>Fractional COO ($10K/mo)</option>
                    <option>Embedded Partner ($20K/mo)</option>
                    <option>Learning Hub</option>
                    <option>Strategy Day ($2,500)</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Biggest Ops Challenge</label>
                <textarea className="form-textarea" placeholder="Describe your current operations situation and the #1 thing holding you back..." value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} />
              </div>
              <button className="btn-primary" style={{ width: "100%", marginTop: "8px" }} onClick={handleSubmit}>
                Submit Application
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="footer-inner">
          <div className="footer-top">
            <div className="footer-brand">
              <div className="footer-logo">Preet <span>Virdi</span></div>
              <div className="footer-tagline">Fractional COO · Operations Advisory · Learning Hub</div>
            </div>
            <div className="footer-links">
              <a href="#services" className="footer-link">Services</a>
              <a href="#results" className="footer-link">Results</a>
              <a href="#learn" className="footer-link">Learning Hub</a>
              <a href="https://www.linkedin.com/in/preetvirdi/" className="footer-link" target="_blank" rel="noreferrer">LinkedIn</a>
              <a href="mailto:optiodelivers@gmail.com" className="footer-link">Email</a>
            </div>
          </div>
          <div className="footer-bottom">
            <div className="footer-copy">© 2026 Preet Virdi. All rights reserved. Hicksville, NY.</div>
            <div className="footer-badge">Amazon · Stitch Fix · RH · Tiffany · Williams-Sonoma</div>
          </div>
        </div>
      </footer>

      {toast && (
        <div className="toast">
          <strong>Application received.</strong> Preet will respond within 24 business hours.
        </div>
      )}
    </>
  );
}
