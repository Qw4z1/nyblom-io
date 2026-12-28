import type { NextPage } from "next";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import BookCallButton from "../components/BookCallButton";
import { Head } from "../components/Head";
import Testimonials from "../components/testimonials/Testimonials";

const topics = [
  {
    emoji: "🧭",
    title: "Judgment",
    text: "AI gives you more material and more options. You still have to choose. We look at how you make your hard decisions, what you might be missing and what you already know but haven't said out loud.",
  },
  {
    emoji: "✅",
    title: "Following through",
    text: "A decision only counts when something changes. We make clear what you decided, what you're saying no to and who needs to hear it. Next time we talk, we look at what happened.",
  },
  {
    emoji: "🤝",
    title: "People",
    text: "The hardest decisions are often about people. A co-founder, a leadership team that nods and then goes off in different directions, or a conversation you keep putting off. We prepare for them together.",
  },
  {
    emoji: "🌱",
    title: "Your energy",
    text: "It's hard to make good decisions when you're worn out. We work on boundaries, on what to delegate and on routines that last.",
  },
];

const steps = [
  "Book a 20-minute call and tell me what you're working on.",
  "If it's a match, we set up our first coaching session and decide on a scope and a goal.",
  "We meet every other week, one on one, and work on your goal.",
  "We wrap up and look back at what has changed.",
  "You choose a new goal or carry on by yourself.",
];

const faqs = [
  {
    q: "Who is this coaching for?",
    a: "Founders and CEOs who carry the big decisions and have to lead both people and AI.",
  },
  {
    q: "What is hybrid leadership?",
    a: "It's what I call leading both people and AI. AI does more of the work, and your judgment matters more than ever.",
  },
  {
    q: "Do I need to know a lot about AI?",
    a: "No. We start with the decisions you're facing, not with the tools.",
  },
  {
    q: "Do you give advice, or only ask questions?",
    a: "Both. I coach, so I ask a lot of questions. I've also been a founder and a CTO, so I'll share what I've seen when it helps you.",
  },
  {
    q: "Can I include my leadership team?",
    a: "Yes. I work with whole leadership teams too. Tell me about your team when we talk.",
  },
  {
    q: "Will I get any new tools?",
    a: "Yes, when they fit your situation. But tools alone won't make you a better leader, so most of the work is about you.",
  },
];

const FounderCoaching: NextPage = () => {
  const [openFaqs, setOpenFaqs] = useState<number[]>([]);

  const toggleFaq = (index: number) => {
    setOpenFaqs((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  return (
    <>
      <Head
        title="Coaching for founders and CEOs"
        description="One-on-one coaching on judgment and following through, for leaders of both people and AI."
      />
      <div className="max-w-4xl w-full flex flex-col justify-start items-start m-auto pb-10">
        <div className="content-center w-full flex justify-center mb-6">
          <Image
            src="/images/twitterhead-large.png"
            alt="Picture of Viktor Nyblom"
            width={200}
            height={200}
            className="rounded-full"
          />
        </div>

        <section className="mt-2 mb-12 w-full">
          <h1 className="text-4xl font-bold mb-2">
            Coaching for founders and CEOs
          </h1>
          <p className="text-lg mb-4 text-gray-700">
            You have to lead both people and AI. I call that hybrid leadership.
            AI does more of the work, and your judgment matters more than ever.
            I help you make the hard decisions and follow through on them.
          </p>
          <div className="w-full flex flex-col items-center">
            <BookCallButton />
          </div>
        </section>

        <section className="mb-12 w-full">
          <h2 className="mb-4">I know what it&apos;s like</h2>
          <p>
            I co-founded an IT consulting company and I&apos;ve been the CTO of
            a startup. So I know what it&apos;s like to carry the decisions.
          </p>
          <p>
            My CTO years also mean that I understand the technology. You
            don&apos;t have to explain it to me, and we can spend our time on
            what you want to do with it.
          </p>
          <p>
            I asked 27 founders, CEOs and executives how they make
            hard decisions with AI.{" "}
            <Link href="/report">Read what they told me</Link>.
          </p>
        </section>

        <section className="mb-12 w-full">
          <h2 className="mb-4">What we work on</h2>
          <div className="space-y-4 text-base text-gray-800">
            {topics.map((it) => (
              <div key={it.title}>
                <span aria-hidden="true" className="mr-1">{it.emoji}</span>{" "}
                <strong>{it.title}:</strong> {it.text}
              </div>
            ))}
          </div>
        </section>

        <section className="mb-12 w-full">
          <h2 className="mb-4">How it works</h2>
          <ol className="space-y-4 text-base text-gray-800">
            {steps.map((step, index) => (
              <li key={step} className="flex items-baseline">
                <span className="shrink-0 bg-yellow text-black font-extrabold rounded-sm px-3 py-1 text-lg mr-4">
                  {index + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="mb-12 w-full">
          <Testimonials tKey="foundercoaching" />
        </section>

        <section className="mb-12 w-full">
          <h2 className="mb-4">FAQ</h2>
          <div className="space-y-2">
            {faqs.map((faq, idx) => (
              <div key={faq.q} className="border rounded-md">
                <button
                  type="button"
                  className="w-full text-left px-4 py-3 font-semibold flex justify-between items-center"
                  onClick={() => toggleFaq(idx)}
                  aria-expanded={openFaqs.includes(idx)}
                  aria-controls={`faq-answer-${idx}`}
                >
                  <span>{faq.q}</span>
                  <span className="ml-2">
                    {openFaqs.includes(idx) ? "−" : "+"}
                  </span>
                </button>
                {openFaqs.includes(idx) && (
                  <div
                    id={`faq-answer-${idx}`}
                    className="px-4 pb-4 text-gray-700"
                  >
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="mb-12 w-full flex flex-col items-center">
          <BookCallButton />
        </section>
      </div>
    </>
  );
};

export default FounderCoaching;
