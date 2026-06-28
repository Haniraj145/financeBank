import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Landmark, Building2, LineChart, Smartphone, Headphones } from "lucide-react";
import { PageLayout, Section, SectionTitle } from "@/components/site/Layout";
import { Floating } from "@/components/site/FloatingImages";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Future Finance Bank" },
      { name: "description", content: "Personal Banking, Business Banking, Wealth Management, Digital Banking and Customer First services." },
      { property: "og:title", content: "Services — Future Finance Bank" },
      { property: "og:description", content: "Comprehensive banking services with a human touch." },
    ],
  }),
  component: ServicesPage,
});

const services = [
  { i: Landmark, t: "Personal Banking", d: "Savings, loans, cards and insurance built around your everyday." },
  { i: Building2, t: "Business Banking", d: "Current accounts, working capital, trade finance and payments." },
  { i: LineChart, t: "Wealth Management", d: "Mutual funds, equities, bonds and bespoke advisory." },
  { i: Smartphone, t: "Digital Banking", d: "Award-winning mobile app, instant UPI and smart cards." },
  { i: Headphones, t: "Customer First", d: "24x7 support, dedicated managers and quick resolutions." },
];


function ServicesPage() {
  return (
    <PageLayout>
      <section className="relative overflow-hidden brand-gradient text-white">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 animate-drift bg-[radial-gradient(circle_at_20%_30%,oklch(0.86_0.18_95_/_0.4),transparent_40%),radial-gradient(circle_at_80%_70%,oklch(0.42_0.14_145_/_0.5),transparent_40%)]" />
        </div>
        <Section className="py-16 relative">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl font-extrabold">
            Services for <span className="text-gold">every ambition.</span>
          </motion.h1>
          <p className="mt-3 text-white/85 max-w-xl">
            From your first salary to your family business — we serve every milestone.
          </p>
        </Section>
      </section>

      <Section className="mt-14">
        <SectionTitle eyebrow="What we offer" title="A full suite of banking services" center />
        <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={s.t}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="relative overflow-hidden rounded-2xl p-6 text-white card-soft brand-gradient"
            >
              <Floating y={8} duration={5 + i * 0.4}>
                <div className="h-14 w-14 rounded-2xl gold-gradient flex items-center justify-center text-foreground">
                  <s.i className="h-7 w-7" />
                </div>
              </Floating>
              <h3 className="mt-4 text-xl font-bold">{s.t}</h3>
              <p className="mt-2 text-white/85 text-sm">{s.d}</p>
              {s.img && <img src={s.img} alt="" className="mt-4 w-full rounded-lg object-cover h-36" />}
              <div className="absolute -right-10 -bottom-10 h-40 w-40 rounded-full bg-secondary/20 blur-2xl" />
            </motion.div>
          ))}
        </div>
      </Section>
    </PageLayout>
  );
}