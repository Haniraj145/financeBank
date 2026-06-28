import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  PiggyBank,
  Wallet,
  TrendingUp,
  Repeat,
  Briefcase,
  Globe2,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { PageLayout, Section, SectionTitle } from "@/components/site/Layout";
import { Floating } from "@/components/site/FloatingImages";
import coinsChar from "@/assets/coins-character.jpeg.asset.json";
import shieldCoins from "@/assets/shield-coins.jpeg.asset.json";
import banner from "@/assets/banner.jpeg.asset.json";

export const Route = createFileRoute("/accounts")({
  head: () => ({
    meta: [
      { title: "Accounts — Future Finance Bank" },
      { name: "description", content: "Saving, Current, Fixed Deposit, Recurring Deposit, Salary and NRI accounts tailored to your goals." },
      { property: "og:title", content: "Accounts — Future Finance Bank" },
      { property: "og:description", content: "Six purpose-built accounts for every life stage." },
    ],
  }),
  component: AccountsPage,
});

const accounts = [
  { t: "Saving Account", i: PiggyBank, rate: "6.50% p.a.",
    features: ["Zero balance options", "Free debit card", "UPI & net banking", "Auto-sweep to FD"] },
  { t: "Current Account", i: Wallet, rate: "Business ready",
    features: ["Unlimited transactions", "Overdraft facility", "Payment gateway", "Multi-user access"] },
  { t: "Fixed Deposit", i: TrendingUp, rate: "8.25% p.a.",
    features: ["Tenure 7d – 10y", "Loan against FD", "Auto-renewal", "Senior citizen bonus"] },
  { t: "Recurring Deposit", i: Repeat, rate: "7.10% p.a.",
    features: ["Start at ₹100/mo", "Flexible tenure", "Goal-based plans", "Auto-debit"] },
  { t: "Salary Account", i: Briefcase, rate: "Zero balance",
    features: ["Insurance cover", "Personal loan offers", "Reward points", "Corporate benefits"] },
  { t: "NRI Account", i: Globe2, rate: "Global access",
    features: ["NRE / NRO / FCNR", "Tax-free interest*", "Repatriable funds", "Multi-currency"] },
];

const extraImgs = [
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMXwyOmvVBVnPmdR9l0t2N_XdBwKjk2EUW6eRspwbrWA&s=10',
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQukvPpljr5888A1bC3zG3O40_vES0KINL3sP6Q2pByzg&s=10',
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWKS5esGqJnXOUUu3ugZqL5Q5FnmlIThGk3atRnr07YfeDZAHr741f62U&s=10',
];

const extraAccounts = extraImgs.map((img, i) => ({
  t: `Flex Saver ${i + 1}`,
  i: PiggyBank,
  rate: `${5 + i}.5% p.a.`,
  features: ["Flexible withdrawals", "Auto top-up", "Family pooling"],
  img,
}));

function AccountsPage() {
  return (
    <PageLayout>
      <section className="relative overflow-hidden brand-gradient text-white">
        <Section className="py-16">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl font-extrabold"
          >
            Accounts that <span className="text-gold">grow with you.</span>
          </motion.h1>
          <p className="mt-3 text-white/85 max-w-xl">
            Pick from six accounts engineered for everyday life, business and wealth.
          </p>
        </Section>
      </section>

      <Section className="mt-14">
        <SectionTitle eyebrow="6 Account Types" title="Choose your account" center />
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...accounts, ...extraAccounts].map((a, i) => (
            <motion.div
              key={a.t}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.07 }}
              whileHover={{ y: -8 }}
              className="group relative rounded-2xl bg-white p-6 card-soft border-2 border-transparent hover:border-secondary hover:glow-yellow transition-all"
            >
              <Floating duration={5 + i * 0.3} y={6} className="inline-block">
                <div className="h-14 w-14 rounded-2xl brand-gradient flex items-center justify-center text-white">
                  <a.i className="h-7 w-7" />
                </div>
              </Floating>
              {a.img && (
                <img src={a.img} alt="" className="mt-3 w-full rounded-lg object-cover" style={{ height: 'calc(7rem + 70px)' }} />
              )}
              <div className="mt-4 flex items-center justify-between">
                <h3 className="text-xl font-bold text-brand">{a.t}</h3>
                <span className="text-xs font-semibold rounded-full gold-gradient px-2.5 py-1">{a.rate}</span>
              </div>
              <ul className="mt-4 space-y-2">
                {a.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-foreground/80">
                    <CheckCircle2 className="h-4 w-4 text-brand mt-0.5 shrink-0" /> {f}
                  </li>
                ))}
              </ul>
              <Link to="/contact" className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand">
                Open this account <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </motion.div>
          ))}
        </div>
      </Section>
    </PageLayout>
  );
}