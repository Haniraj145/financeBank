import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
  PieChart, Pie, Cell, Legend,
  LineChart, Line,
  RadialBarChart, RadialBar,
} from "recharts";
import { TrendingUp, PieChart as PieIcon, BarChart3, Activity } from "lucide-react";
import { PageLayout, Section, SectionTitle } from "@/components/site/Layout";
import { Floating } from "@/components/site/FloatingImages";

export const Route = createFileRoute("/analytics")({
  head: () => ({
    meta: [
      { title: "Analytics — Future Finance Bank" },
      { name: "description", content: "Interactive charts on deposits, account distribution, growth and savings progress." },
      { property: "og:title", content: "Analytics — Future Finance Bank" },
      { property: "og:description", content: "Visualize bank performance and customer growth." },
    ],
  }),
  component: AnalyticsPage,
});

const GREEN = "oklch(0.42 0.14 145)";
const YELLOW = "oklch(0.78 0.18 85)";
const GREEN_DARK = "oklch(0.3 0.12 150)";
const GOLD2 = "oklch(0.65 0.16 75)";

const deposits = [
  { q: "Q1", v: 120 }, { q: "Q2", v: 168 }, { q: "Q3", v: 210 },
  { q: "Q4", v: 252 }, { q: "Q5", v: 298 }, { q: "Q6", v: 340 },
];
const distribution = [
  { name: "Saving", value: 38 },
  { name: "Current", value: 18 },
  { name: "FD", value: 22 },
  { name: "RD", value: 10 },
  { name: "Salary", value: 8 },
  { name: "NRI", value: 4 },
];
const colors = [GREEN, YELLOW, GREEN_DARK, GOLD2, "oklch(0.55 0.12 145)", "oklch(0.7 0.14 110)"];
const growth = [
  { m: "Jan", a: 24, b: 18 }, { m: "Feb", a: 32, b: 22 }, { m: "Mar", a: 28, b: 25 },
  { m: "Apr", a: 41, b: 30 }, { m: "May", a: 49, b: 36 }, { m: "Jun", a: 58, b: 41 },
  { m: "Jul", a: 67, b: 48 }, { m: "Aug", a: 74, b: 55 }, { m: "Sep", a: 82, b: 61 },
];
const goals = [
  { name: "Home", value: 78, fill: GREEN },
  { name: "Car", value: 62, fill: YELLOW },
  { name: "Travel", value: 45, fill: GREEN_DARK },
  { name: "Edu", value: 88, fill: GOLD2 },
];

function AnalyticsPage() {
  return (
    <PageLayout>
      <section className="relative brand-gradient text-white overflow-hidden">
        <Section className="py-16">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl font-extrabold">
            Bank <span className="text-gold">analytics</span> at a glance
          </motion.h1>
          <p className="mt-3 text-white/85 max-w-xl">Live dashboards reflecting growth, deposits and customer goals (illustrative data).</p>
        </Section>
      </section>

      <Section className="-mt-10 relative z-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { i: TrendingUp, t: "Total Deposits", v: "₹3.4T", c: "+12.4%" },
          { i: BarChart3, t: "Active Accounts", v: "2.18M", c: "+8.1%" },
          { i: PieIcon, t: "Wealth AUM", v: "₹890B", c: "+15.7%" },
          { i: Activity, t: "App MAU", v: "1.45M", c: "+22.3%" },
        ].map((k, i) => (
          <motion.div key={k.t}
            initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="rounded-2xl bg-white p-5 card-soft flex items-center gap-4">
            <Floating y={6} duration={4 + i}>
              <div className="h-12 w-12 rounded-xl gold-gradient flex items-center justify-center"><k.i className="h-6 w-6 text-foreground" /></div>
            </Floating>
            <div>
              <div className="text-xs text-muted-foreground">{k.t}</div>
              <div className="text-2xl font-extrabold text-brand">{k.v}</div>
              <div className="text-xs font-semibold text-brand/80">{k.c} YoY</div>
            </div>
          </motion.div>
        ))}
      </Section>

      <Section className="mt-12 grid lg:grid-cols-3 gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="lg:col-span-2 rounded-2xl bg-white p-6 card-soft">
          <h3 className="font-bold text-brand">Quarterly Deposits (₹B)</h3>
          <div className="h-72 mt-3">
            <ResponsiveContainer>
              <BarChart data={deposits}>
                <CartesianGrid stroke="oklch(0.92 0.02 140)" vertical={false} />
                <XAxis dataKey="q" stroke="oklch(0.45 0.04 150)" />
                <YAxis stroke="oklch(0.45 0.04 150)" />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid oklch(0.9 0.03 140)" }} />
                <Bar dataKey="v" fill={GREEN} radius={[8, 8, 0, 0]} animationDuration={900} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="rounded-2xl bg-white p-6 card-soft">
          <h3 className="font-bold text-brand">Account Distribution</h3>
          <div className="h-72 mt-3">
            <ResponsiveContainer>
              <PieChart>
                <Pie data={distribution} dataKey="value" nameKey="name" innerRadius={50} outerRadius={90} paddingAngle={2} animationDuration={1000}>
                  {distribution.map((_, i) => <Cell key={i} fill={colors[i % colors.length]} />)}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="lg:col-span-2 rounded-2xl bg-white p-6 card-soft">
          <h3 className="font-bold text-brand">Customer Growth (k)</h3>
          <div className="h-72 mt-3">
            <ResponsiveContainer>
              <LineChart data={growth}>
                <CartesianGrid stroke="oklch(0.92 0.02 140)" />
                <XAxis dataKey="m" stroke="oklch(0.45 0.04 150)" />
                <YAxis stroke="oklch(0.45 0.04 150)" />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="a" name="New" stroke={GREEN} strokeWidth={3} dot={{ r: 3 }} animationDuration={1200} />
                <Line type="monotone" dataKey="b" name="Active" stroke={YELLOW} strokeWidth={3} dot={{ r: 3 }} animationDuration={1400} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="rounded-2xl bg-white p-6 card-soft">
          <h3 className="font-bold text-brand">Savings Goal Progress</h3>
          <div className="h-72 mt-3">
            <ResponsiveContainer>
              <RadialBarChart innerRadius="25%" outerRadius="100%" data={goals} startAngle={90} endAngle={-270}>
                <RadialBar background dataKey="value" cornerRadius={8} />
                <Legend iconSize={10} layout="vertical" verticalAlign="middle" align="right" />
                <Tooltip />
              </RadialBarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </Section>
    </PageLayout>
  );
}