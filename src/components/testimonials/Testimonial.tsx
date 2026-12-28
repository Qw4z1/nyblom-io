import type { FC } from "react";
import { iTestimonial } from "./util";
import Link from "next/link";

export type TestimonialProps = {
  testimonial: iTestimonial;
};

const Testimonial: FC<TestimonialProps> = ({
  testimonial: { name, title, short, link, translatedFrom },
}) => {
  return (
    <div className="h-auto max-w-full bg-gray-100 rounded-lg">
      <div className="px-2 pt-2 pb-4">
        <blockquote className="m-0">
          <p>“{short}”</p>
        </blockquote>
        <figcaption className="px-4">
          <Link href={link}>{name}</Link>
          <div className="text-slate-700">{title}</div>
          {translatedFrom && (
            <div className="text-slate-700 text-sm">
              Excerpt, translated from {translatedFrom}
            </div>
          )}
        </figcaption>
      </div>
    </div>
  );
};

export default Testimonial;
