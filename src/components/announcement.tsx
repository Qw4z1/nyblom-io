import Link from "next/link";
import { BOOKING_URL } from "../helpers/constants";

const Announcement = () => {
  return (
    <div className="pt-8">
      <h2 className="italic">Heads up!</h2>
      <p className="italic">
        Are you a founder or CEO with a hard decision in front of you? I{" "}
        <Link href="/founder-coaching">coach founders and CEOs</Link> who have
        to lead both people and AI.
        <br />
        <br />
        👉{" "}
        <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
          Book a 20-minute call
        </a>{" "}
        and tell me what you&apos;re working on.
      </p>
    </div>
  );
};

export { Announcement };
