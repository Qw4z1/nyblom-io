import { FC } from "react";
import { BOOKING_URL } from "../helpers/constants";

interface BookCallButtonProps {
  label?: string;
}

/** Opens the booking page for the 20-minute intro call in a new tab. */
const BookCallButton: FC<BookCallButtonProps> = ({
  label = "Book a 20-minute call",
}) => {
  return (
    <div className="py-6">
      <a
        href={BOOKING_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block border-black p-2 rounded-sm border-2 no-underline visited:no-underline hover:bg-yellow hover:p-2 hover:m-0"
      >
        {label}
      </a>
    </div>
  );
};

export default BookCallButton;
