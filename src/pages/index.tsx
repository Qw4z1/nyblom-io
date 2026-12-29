import type { NextPage } from "next";
import Link from "next/link";
import BookCallButton from "../components/BookCallButton";
import { Head } from "../components/Head";
import Testimonials from "../components/testimonials/Testimonials";

const Home: NextPage = () => {
  return (
    <>
      <Head
        title="Viktor Nyblom, coach for founders and CEOs"
        description="I coach founders and CEOs who want to be extraordinarily successful in both life and business."
      />
      <div className="max-w-2xl flex flex-col justify-start items-start m-auto pb-10">
        <h1>Hi! 👋 I&apos;m Viktor.</h1>
        <div className="my-8">
          <p className="text-lg leading-relaxed mb-5">
            I coach <Link href="/founder-coaching">founders and CEOs</Link> who
            want to be extraordinarily successful in both life and business. A
            lot of coaches focus on one or the other. I know you can&apos;t have
            one without the other.
          </p>
          <p className="text-lg leading-relaxed mb-5">
            I&apos;ve been a founder and a CTO, so I know what it&apos;s like to
            carry the decisions. I also know what it&apos;s like to lose
            yourself in them. In 2019{" "}
            <Link href="/blog/breaking_point">I burned out</Link>. The company
            was growing faster than I was, and the people closest to me paid for
            it too. That&apos;s why I coach both the leader and the person.
          </p>
          <p className="text-lg leading-relaxed mb-5">
            AI does more of the work now, and{" "}
            <strong>your judgment matters more than ever.</strong> I call it{" "}
            <strong>hybrid leadership</strong>. I asked 27 founders, CEOs and
            executives how they make hard decisions with AI.{" "}
            <strong>
              <Link href="/report">Read what they told me</Link>.
            </strong>
          </p>
          <p className="text-lg leading-relaxed mb-5">
            Want to work on this with me, on your own or with your whole
            leadership team? Let&apos;s talk.
          </p>
          <BookCallButton />
        </div>
        <section className="w-full">
          <Testimonials tKey="home" />
        </section>
      </div>
    </>
  );
};

export default Home;
