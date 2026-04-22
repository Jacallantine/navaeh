"use client";

import { useEffect, useRef } from "react";

function useReveal() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("revealed");
          io.unobserve(el);
        }
      },
      { threshold: 0.15 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  return ref;
}

function Reveal({ children, className = "", delay = "0s" }) {
  const ref = useReveal();

  return (
    <div
      ref={ref}
      className={`translate-y-8 opacity-0 transition-all duration-700 ease-out [&.revealed]:translate-y-0 [&.revealed]:opacity-100 ${className}`}
      style={{ transitionDelay: delay }}
    >
      {children}
    </div>
  );
}

const sections = [
  {
    id: "child-labor",
    title: "What is Child Labor in Cocoa Production?",
    text: `Child labor in cocoa production refers to children working in dangerous and exploitative conditions on cocoa farms. In countries like Ivory Coast and Ghana, children are often involved in tasks such as harvesting cocoa pods, carrying heavy loads, and using sharp tools. These conditions can be harmful to their physical health and prevent them from attending school.

This issue exists largely because of poverty, lack of access to education, and the demand for cheap cocoa. Many families rely on the labor of their children to survive, while large corporations continue to benefit from low production costs. As a result, child labor has become a long-standing problem within the cocoa industry.`,
  },
  {
    id: "nestle-role",
    title: "Nestlé’s Role in the Cocoa Industry",
    text: `Nestlé is one of the largest buyers of cocoa in the world, which means it plays a major role in the global chocolate supply chain. Because of this, the company has significant influence over how cocoa is sourced and produced. Over the years, Nestlé has faced lawsuits, criticism, and public pressure related to child labor in its supply chain.

Although Nestlé does not directly own the farms, it sources cocoa from regions where child labor is known to occur. This raises important ethical questions about corporate responsibility and whether companies should be held accountable for the practices within their supply chains.`,
  },
  {
    id: "public-image",
    title: "Nestlé’s Public Image and Messaging",
    text: `Nestlé has released multiple statements and reports claiming that it is working to reduce child labor and improve conditions for farmers. The company promotes programs focused on sustainability, education, and responsible sourcing. These messages are often presented in a positive and reassuring way to build trust with consumers.

However, these statements can also be seen as a form of strategic communication. By focusing on improvements and progress, the company shapes how the public views its actions. This creates a strong, responsible image that may not fully reflect the reality of ongoing issues within the cocoa industry.`,
  },
  {
    id: "gap",
    title: "The Gap Between Image and Reality",
    text: `While Nestlé emphasizes its efforts to address child labor, reports and investigations suggest that the problem still exists. This creates a gap between the company’s public image and the actual conditions in cocoa-producing regions.

This gap is important because it shows how corporations can use messaging to influence public perception. Consumers may believe that the issue is being solved when, in reality, it is still ongoing. This raises concerns about transparency, accountability, and the effectiveness of corporate solutions.`,
  },
  {
    id: "consumers",
    title: "Why This Matters to Consumers",
    text: `Many people purchase chocolate products without thinking about how they are made. However, understanding the ethical issues behind these products is important. Consumer awareness can influence company behavior, especially when people begin to question where their products come from.

By learning about child labor and corporate responsibility, consumers can make more informed choices and support companies that prioritize ethical practices. Awareness is the first step toward change.`,
  },
  {
    id: "conclusion",
    title: "Conclusion",
    text: `The issue of child labor in cocoa production is complex and deeply rooted in global economic systems. While Nestlé has taken steps to address the problem, there is still a need for greater accountability and transparency. This topic highlights the importance of looking beyond corporate messaging and understanding the full reality behind everyday products.

Ultimately, this issue is not just about one company—it is about the broader responsibility of corporations, governments, and consumers to ensure fair and ethical practices. By raising awareness, this website encourages readers to think more critically about the products they consume and the systems that produce them.`,
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <nav className="sticky top-0 z-50 border-b border-[#d8c2b0] bg-[#f7ece2]/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl gap-3 overflow-x-auto px-6 py-3 text-sm whitespace-nowrap">
          <a href="#intro" className="rounded-full bg-[#e8d5c6] px-3 py-1 text-[#5d4335] hover:bg-[#ddc2ad]">Intro</a>
          {sections.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="rounded-full bg-[#efe1d6] px-3 py-1 text-[#5d4335] hover:bg-[#ddc2ad]">
              {s.title}
            </a>
          ))}
        </div>
      </nav>

      <section id="intro" className="mx-auto max-w-6xl px-6 py-20 sm:py-28 scroll-mt-28">
        <Reveal>
        <p className="text-sm tracking-[0.2em] uppercase text-[#876a54] mb-4 animate-fade-up">
          Ethical Awareness Project
        </p>
        <h1 className="text-4xl sm:text-6xl font-bold leading-tight text-[#4f3427] animate-fade-up" style={{ animationDelay: "0.1s" }}>
          The Exploration of Nestles
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-[#61483a] animate-fade-up" style={{ animationDelay: "0.2s" }}>
          Chocolate is one of the most popular products in the world, but many consumers do not think about where it comes from or how it is made. Behind the production of chocolate, especially cocoa farming in West Africa, there are serious ethical concerns involving child labor and exploitation. Nestlé, one of the largest food companies in the world, has been repeatedly criticized for its connection to these practices. While the company promotes its efforts to improve conditions, many reports suggest that child labor is still a major issue in the cocoa industry. This website explores the reality behind Nestlé’s chocolate production, comparing the company’s public image to the ongoing ethical concerns within its supply chain.
        </p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-16 grid grid-cols-1 md:grid-cols-3 gap-6">
        <Reveal>
        <figure className="rounded-2xl overflow-hidden border border-[#d9c6b7] bg-[#f3e7de] animate-scale-in transition-transform duration-500 hover:-translate-y-1">
          <img
            src="https://images.unsplash.com/photo-1606312619070-d48b4c652a52?q=80&w=1200&auto=format&fit=crop"
            alt="Children involved in cocoa harvesting"
            className="h-56 w-full object-cover transition-transform duration-700 hover:scale-105"
          />
          <figcaption className="p-4 text-sm text-[#6f5646]">Children working in cocoa-related labor</figcaption>
        </figure>
        </Reveal>
        <Reveal delay="0.1s">
        <figure className="rounded-2xl overflow-hidden border border-[#d9c6b7] bg-[#f3e7de] animate-scale-in transition-transform duration-500 hover:-translate-y-1" style={{ animationDelay: "0.1s" }}>
          <img
            src="https://images.unsplash.com/photo-1610450949065-1f2841536c88?q=80&w=1200&auto=format&fit=crop"
            alt="Child with cocoa pods"
            className="h-56 w-full object-cover transition-transform duration-700 hover:scale-105"
          />
          <figcaption className="p-4 text-sm text-[#6f5646]">The human side behind chocolate production</figcaption>
        </figure>
        </Reveal>
        <Reveal delay="0.2s">
        <figure className="rounded-2xl overflow-hidden border border-[#d9c6b7] bg-[#f3e7de] animate-scale-in transition-transform duration-500 hover:-translate-y-1" style={{ animationDelay: "0.2s" }}>
          <img
            src="https://images.unsplash.com/photo-1511385348-a52b4a160dc2?q=80&w=1200&auto=format&fit=crop"
            alt="Hands holding cocoa beans"
            className="h-56 w-full object-cover transition-transform duration-700 hover:scale-105"
          />
          <figcaption className="p-4 text-sm text-[#6f5646]">Cocoa supply chains and ethical responsibility</figcaption>
        </figure>
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20 space-y-8">
        {sections.map((section, i) => (
          <Reveal key={section.id} delay={`${0.05 * i}s`}>
          <article id={section.id} className="scroll-mt-28 rounded-2xl border border-[#d8c2b0] bg-[#f8efe8] p-6 sm:p-8 animate-fade-up hover:shadow-sm transition-shadow duration-300" style={{ animationDelay: `${0.06 * i}s` }}>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#4b3024]">{section.title}</h2>
            <div className="mt-4 space-y-4 text-[#5f4638] leading-relaxed whitespace-pre-line">
              {section.text}
            </div>
          </article>
          </Reveal>
        ))}
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20 animate-fade-up">
        <Reveal>
        <blockquote className="rounded-2xl border-l-4 border-[#a67d60] bg-[#efe0d4] p-6 sm:p-8 text-[#4b3327] italic text-xl shadow-sm">
          “Behind every chocolate bar is a supply chain that consumers rarely see—but should understand.”
        </blockquote>
        </Reveal>
      </section>

    </main>
  );
}
