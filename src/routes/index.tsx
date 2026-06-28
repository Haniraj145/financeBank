import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  TrendingUp,
  Smartphone,
  Landmark,
  Users,
  ArrowRight,
  PiggyBank,
  Wallet,
  HandCoins,
} from "lucide-react";
import { PageLayout, Section, SectionTitle } from "@/components/site/Layout";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Future Finance Bank — Bank for a Better Tomorrow" },
      { name: "description", content: "Open accounts, grow wealth, and bank digitally with Future Finance Bank. Trusted today, secure tomorrow." },
      { property: "og:title", content: "Future Finance Bank" },
      { property: "og:description", content: "Bank for a Better Tomorrow." },
    ],
  }),
  component: Home,
});

const growth = [
  { m: "Jan", v: 74 },
  { m: "Feb", v: 68 },
  { m: "Mar", v: 34 },
  { m: "Apr", v: 71 },
  { m: "May", v: 58 },
  { m: "Jun", v: 56 },
  { m: "Jul", v: 65 },
  { m: "Aug", v: 74 },
];

function BarGraph({ data = growth }: { data?: { m: string; v: number }[] }) {
  const values = data.map((d) => d.v);
  const max = Math.max(...values);
  const min = Math.min(...values);
  const width = 260;
  const height = 110;
  const pad = 12;
  const barGap = 8;
  const barCount = values.length;
  const totalGap = barGap * (barCount - 1);
  const barWidth = (width - pad * 2 - totalGap) / barCount;

  const scaleY = (v: number) => pad + (1 - (v - min) / (Math.max(1, max - min))) * (height - pad * 2);

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full">
      <defs>
        <linearGradient id="barFill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#bff3d0" />
          <stop offset="100%" stopColor="#6fd79b" />
        </linearGradient>
      </defs>
      {/* axes/grid */}
      <g stroke="#eef7f0" strokeWidth={1}>
        <line x1={pad} x2={width - pad} y1={pad} y2={pad} />
        <line x1={pad} x2={width - pad} y1={(height / 2)} y2={(height / 2)} />
        <line x1={pad} x2={width - pad} y1={height - pad} y2={height - pad} />
      </g>

      {values.map((v, i) => {
        const x = pad + i * (barWidth + barGap);
        const y = scaleY(v);
        const h = Math.max(4, height - pad - y);
        return (
          <motion.rect
            key={i}
            x={x}
            y={y}
            width={barWidth}
            height={h}
            rx={6}
            fill="url(#barFill)"
            initial={{ height: 0, y: height - pad }}
            animate={{ height: h, y: y }}
            transition={{ delay: 0.08 + i * 0.06, duration: 0.6, ease: 'easeOut' }}
          />
        );
      })}

      {/* labels */}
      {data.map((d, i) => {
        const x = pad + i * (barWidth + barGap) + barWidth / 2;
        return (
          <text key={i} x={x} y={height - 2} fontSize={9} textAnchor="middle" fill="#6b6b6b">{d.m}</text>
        );
      })}
    </svg>
  );
}

function HomeHeroGraphic() {
  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-4 shadow-[0_40px_80px_-60px_rgba(15,23,42,0.15)]">
      <div className="relative overflow-hidden rounded-[1.75rem] bg-[#f8f6eb]">
        <video
          className="w-full h-56 sm:h-72 md:h-96 lg:h-[28rem] object-cover rounded-[1.75rem]"
          src="https://cdn.pixabay.com/video/2016/09/21/5432-183788556_medium.mp4"
          autoPlay
          muted
          loop
          playsInline
        />
      </div>
      <div className="mt-5 rounded-3xl border border-slate-200 bg-slate-50 p-4 shadow-sm">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">Portfolio Growth</p>
            <p className="mt-2 text-2xl font-bold text-brand">9.4 L <span className="text-gold">+24%</span></p>
          </div>
          
        </div>
        <div className="mt-4 h-40 rounded-3xl bg-white p-3 shadow-inner">
          <div className="relative h-full">
              <div className="absolute inset-0 left-0 bottom-0 h-full w-full rounded-3xl bg-transparent p-2">
              <BarGraph data={growth} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Home() {
  return (
    <PageLayout>
      {/* HERO */}
      <section className="relative overflow-hidden bg-background text-foreground">
        <div className="absolute inset-0 bg-grid opacity-15" />
        <div className="absolute left-10 top-24 h-28 w-28 rounded-full bg-brand-green/10 blur-3xl" />
        <div className="absolute right-0 top-20 h-40 w-40 rounded-full bg-brand-yellow/10 blur-3xl" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-24 pb-28 relative">
          <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl relative z-10"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-brand-green/15 bg-white/95 px-4 py-2 text-xs font-semibold text-brand shadow-sm">
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-brand-green text-white">
                  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                </span>
                Trusted Today · Secure Tomorrow
              </span>
              <h1 className="mt-6 text-5xl sm:text-6xl xl:text-7xl font-extrabold tracking-tight leading-[0.95] text-foreground">
                Bank for a <span className="text-brand hero-highlight">Better</span> Tomorrow.
              </h1>
              <p className="mt-6 text-lg leading-8 text-foreground/75 max-w-xl">
                Future Finance Bank brings you secure, modern banking with personalised accounts, intelligent insights and a digital-first experience built around you and your family.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  to="/accounts"
                  className="group inline-flex items-center gap-2 rounded-full bg-brand-green px-7 py-3.5 font-semibold text-white shadow-[0_20px_60px_-24px_rgba(25,83,31,0.85)] transition hover:bg-brand-green-dark"
                >
                  Open Account
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-7 py-3.5 font-semibold text-foreground transition hover:bg-slate-50"
                >
                  Explore Services
                </Link>
              </div>

              <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-xl">
                {[
                  { n: "12M+", l: "Customers" },
                  { n: "₹84K Cr", l: "Deposits" },
                  { n: "1,200+", l: "Branches" },
                ].map((s, i) => (
                  <motion.div
                    key={s.l}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + i * 0.1 }}
                    className="rounded-3xl bg-white p-5 shadow-sm border border-slate-200"
                  >
                    <div className="text-3xl font-extrabold text-brand">{s.n}</div>
                    <div className="text-xs uppercase tracking-[0.35em] text-foreground/60 mt-1">{s.l}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="relative z-10"
            >
              <HomeHeroGraphic />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quick services strip */}
      <Section className="-mt-12 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 rounded-2xl bg-white card-soft p-4">
          {[
            { i: Landmark, t: "Personal Bank" },
            { i: HandCoins, t: "Business Bank" },
            { i: TrendingUp, t: "Wealth Mgmt" },
            { i: Smartphone, t: "Digital Bank" },
            { i: Users, t: "Customer First" },
          ].map(({ i: Icon, t }, idx) => (
            <motion.div
              key={t}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.06 }}
              className="flex items-center gap-3 p-3 rounded-xl hover:bg-muted transition"
            >
              <div className="h-10 w-10 rounded-full brand-gradient flex items-center justify-center text-white">
                <Icon className="h-5 w-5" />
              </div>
              <div className="text-sm font-semibold">{t}</div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Account preview */}
      <Section className="mt-20">
        <SectionTitle eyebrow="Accounts" title="Accounts designed around you." subtitle="Built for every life-stage." />
        <div className="mt-10 grid md:grid-cols-3 gap-5">
          {[
            { t: "Saving Account", i: PiggyBank, d: "Earn 6.5% p.a interest" },
            { t: "Current Account", i: Wallet, d: "Zero balance for business" },
            { t: "Fixed Deposit Account", i: TrendingUp, d: "Up to 8.2% returns" },
          ].map(({ t, i: Icon, d }, idx) => (
            <motion.div
              key={t}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              className="group rounded-2xl bg-white p-6 card-soft border border-border hover:border-secondary transition-all"
            >
              <div className="h-12 w-12 rounded-xl gold-gradient flex items-center justify-center group-hover:glow-yellow transition">
                <Icon className="h-6 w-6 text-foreground" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-brand">{t}</h3>
              <p className="text-sm text-muted-foreground mt-1">{d}</p>
              <Link to="/accounts" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand">
                Learn more <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section className="mt-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl brand-gradient text-white p-10 md:p-14"
        >
          <h3 className="text-3xl md:text-4xl font-extrabold max-w-2xl">
            Your Future. <span className="text-gold">Our Commitment.</span> Our Bank.
          </h3>
          <p className="mt-3 text-white/85 max-w-xl">
            Join 12 million+ Indians building generational wealth with Future Finance Bank.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3 items-start sm:items-center">
            <Link to="/contact" className="rounded-full gold-gradient px-6 py-3 font-semibold text-foreground hover:glow-yellow transition">Talk to an Advisor</Link>
            <span className="text-sm text-white/80">Call us anytime: 9136185221</span>
          </div>
        </motion.div>
      </Section>
    </PageLayout>
  );
}
