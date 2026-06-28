import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Phone, Globe, Mail, MapPin, Send } from "lucide-react";
import { useState } from "react";
import { PageLayout, Section, SectionTitle } from "@/components/site/Layout";
import { Floating } from "@/components/site/FloatingImages";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Future Finance Bank" },
      { name: "description", content: "Reach Future Finance Bank at 9136185221 or send us a message." },
      { property: "og:title", content: "Contact Future Finance Bank" },
      { property: "og:description", content: "We're here to help." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  return (
    <PageLayout>
      <section className="relative brand-gradient text-white overflow-hidden">
        <div className="absolute inset-0 opacity-30 animate-drift bg-[radial-gradient(circle_at_30%_40%,oklch(0.86_0.18_95_/_0.4),transparent_40%)]" />
        <Section className="py-16 relative">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl font-extrabold">
            We'd <span className="text-gold">love to hear</span> from you.
          </motion.h1>
          <p className="mt-3 text-white/85 max-w-xl">Call, email or drop a message — our team responds within one business day.</p>
        </Section>
      </section>

      <Section className="mt-14 grid lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          {[
            { i: Phone, t: "Phone", v: "9136185221", href: "tel:9136185221" },
            { i: Globe, t: "Website", v: "www.futurefinancebank.com", href: "#" },
            { i: Mail, t: "Email", v: "hello@futurefinancebank.com", href: "mailto:hello@futurefinancebank.com" },
            { i: MapPin, t: "Head Office", v: "Bandra Kurla Complex, Mumbai 400051", href: "#" },
          ].map((c, i) => (
            <motion.a key={c.t} href={c.href}
              initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ x: 6 }}
              className="flex items-center gap-4 rounded-2xl bg-white p-5 card-soft hover:glow-yellow transition-shadow">
              <Floating y={6} duration={4 + i}>
                <div className="h-12 w-12 rounded-xl gold-gradient flex items-center justify-center"><c.i className="h-6 w-6 text-foreground" /></div>
              </Floating>
              <div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground">{c.t}</div>
                <div className="font-bold text-brand">{c.v}</div>
              </div>
            </motion.a>
          ))}
        </div>

        <motion.form
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          onSubmit={(e) => { e.preventDefault(); toast.success("Message sent! We'll be in touch soon."); setForm({ name: "", email: "", message: "" }); }}
          className="rounded-2xl bg-white p-6 card-soft border border-border space-y-4">
          <SectionTitle title="Send a message" />
          {[
            { k: "name", label: "Your name", type: "text" },
            { k: "email", label: "Email address", type: "email" },
          ].map((f) => (
            <div key={f.k} className="group">
              <label className="text-xs font-semibold text-foreground/70">{f.label}</label>
              <input
                required
                type={f.type}
                value={(form as Record<string, string>)[f.k]}
                onChange={(e) => setForm({ ...form, [f.k]: e.target.value })}
                className="mt-1 w-full rounded-xl border border-border bg-background px-4 py-3 outline-none focus:border-secondary focus:glow-yellow transition-all"
              />
            </div>
          ))}
          <div>
            <label className="text-xs font-semibold text-foreground/70">Message</label>
            <textarea required rows={5}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="mt-1 w-full rounded-xl border border-border bg-background px-4 py-3 outline-none focus:border-secondary focus:glow-yellow transition-all" />
          </div>
          <motion.button
            whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 rounded-full gold-gradient px-6 py-3 font-bold text-foreground hover:glow-yellow transition">
            Send Message <Send className="h-4 w-4" />
          </motion.button>
        </motion.form>
      </Section>
    </PageLayout>
  );
}