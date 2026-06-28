import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ShieldCheck, Sparkles, Heart } from "lucide-react";
import { PageLayout, Section, SectionTitle } from "@/components/site/Layout";
import { Floating } from "@/components/site/FloatingImages";
import banner from "@/assets/banner.jpeg.asset.json";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Future Finance Bank" },
      { name: "description", content: "Your Future. Our Commitment. Our Bank. Discover the story, vision and values of Future Finance Bank." },
      { property: "og:title", content: "About Future Finance Bank" },
      { property: "og:description", content: "Trusted Today. Secure Tomorrow." },
      { property: "og:image", content: banner.url },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <PageLayout>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={banner.url} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 brand-gradient opacity-85" />
        </div>
        <Section className="relative py-24 text-white">
          <motion.h1
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
            className="text-4xl sm:text-6xl font-extrabold max-w-3xl"
          >
            Your Future. <span className="text-gold">Our Commitment.</span> Our Bank.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.6 }}
            className="mt-5 text-lg text-white/85 max-w-2xl"
          >
            For over two decades, Future Finance Bank has been building stronger relationships and creating better futures for families and businesses across India.
          </motion.p>
        </Section>
      </section>

      <Section className="mt-16 grid lg:grid-cols-3 gap-6">
        {[
          { i: ShieldCheck, t: "Our Commitment", d: "We safeguard every rupee with bank-grade security, transparent practices and a customer-first promise." },
          { i: Sparkles, t: "Our Vision", d: "To be India's most trusted digital-first bank — accessible, intelligent and deeply human." },
          { i: Heart, t: "Trusted Today, Secure Tomorrow", d: "Every product is engineered for resilience today and prosperity tomorrow." },
        ].map((v, i) => (
          <motion.div key={v.t}
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className="rounded-2xl bg-white p-6 card-soft border border-border">
            <Floating y={6} duration={5 + i}>
              <div className="h-12 w-12 rounded-xl gold-gradient flex items-center justify-center">
                <v.i className="h-6 w-6 text-foreground" />
              </div>
            </Floating>
            <h3 className="mt-4 text-lg font-bold text-brand">{v.t}</h3>
            <p className="text-sm text-muted-foreground mt-2">{v.d}</p>
          </motion.div>
        ))}
      </Section>

      

      <Section className="mt-20">
        <SectionTitle eyebrow="By the numbers" title="Two decades of trust" center />
        <div className="mt-10 grid sm:grid-cols-2 md:grid-cols-4 gap-6">
          {[{n:"22+",l:"Years"},{n:"2M+",l:"Customers"},{n:"120+",l:"Branches"},{n:"₹3.4T",l:"Deposits"}].map((s, i) => (
            <motion.div key={s.l}
              initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-2xl brand-gradient text-white p-6 text-center card-soft">
              <div className="text-4xl font-extrabold text-gold">{s.n}</div>
              <div className="mt-1 text-sm uppercase tracking-wide text-white/80">{s.l}</div>
            </motion.div>
          ))}
        </div>
      </Section>
    </PageLayout>
  );
}