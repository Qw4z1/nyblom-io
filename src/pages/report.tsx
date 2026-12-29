import type { NextPage } from "next";
import BookCallButton from "../components/BookCallButton";
import { Head } from "../components/Head";
import { REPORT_PDF_PATH } from "../helpers/constants";

// Numbers checked against the report: pages 7, 9, 11 and 18.
const findings = [
  {
    title: "Only 2 of 27 said their decisions got faster.",
    text: "The rest described better material and the same pace. More information also means more to discuss, and someone still has to make the bet.",
  },
  {
    title: "21 of 27 said people problems are still the hardest.",
    text: "They almost always come down to judgment calls about people. AI can't make those, at least not yet.",
  },
  {
    title: "14 of 27 said AI agrees with them too easily.",
    text: "That's why I suggest starting with pushback. Set up your AI to argue against you, so it sharpens your judgment.",
  },
];

const Report: NextPage = () => {
  return (
    <>
      <Head
        title="The hard part is choosing"
        description="What 27 founders, CEOs and executives told me about making hard decisions with AI."
      />
      <div className="py-4 max-w-2xl w-full flex flex-col justify-start items-start m-auto">
        <h1>The hard part is choosing</h1>
        <div className="my-6">
          <p className="text-lg font-medium">
            I expected AI to make decisions faster and alignment easier. That
            isn&apos;t what I found.
          </p>
          <p>
            I asked 27 founders, CEOs and executives how they make hard
            decisions with AI. Every conversation started the same way: tell me
            about a difficult decision you made recently. Then we followed it
            from start to finish.
          </p>
          <p>
            The report has five findings, the tools leaders have built to stay
            on track, and what I think it all means.
          </p>
        </div>

        <h2>Read the whole report</h2>
        <p>
          <a href={REPORT_PDF_PATH} target="_blank" rel="noopener noreferrer">
            Download the report
          </a>{" "}
          (PDF, 18 pages, 1.2 MB)
        </p>

        <h2 className="mt-10">What they told me</h2>
        <p>Here are three things that stood out.</p>
        <ol className="space-y-6">
          {findings.map((it, index) => (
            <li key={it.title} className="flex items-baseline">
              <span className="shrink-0 bg-yellow text-black font-extrabold rounded-sm px-3 py-1 text-lg mr-4">
                {index + 1}
              </span>
              <div>
                <h3 className="font-bold mt-0">{it.title}</h3>
                <p>{it.text}</p>
              </div>
            </li>
          ))}
        </ol>

        <h2 className="mt-14">What do you think?</h2>
        <p>
          Things are moving fast, and I&apos;m always curious to hear what
          people think. Maybe you recognise yourself in the report. Maybe you
          see it in a completely different way. Either way, I&apos;d love to
          hear about it over a coffee.
        </p>
        <BookCallButton label="Book a remote coffee" />
      </div>
    </>
  );
};

export default Report;
