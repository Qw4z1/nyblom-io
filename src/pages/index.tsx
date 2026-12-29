import type { GetStaticProps, NextPage } from "next";
import Link from "next/link";
import BookCallButton from "../components/BookCallButton";
import Card from "../components/Card";
import { Head } from "../components/Head";
import { move } from "../helpers/array";
import { daysBetween } from "../helpers/date";
import { getPostFrontMatter } from "../helpers/getFrontMatter";
import { PostFrontMatter } from "../types/posts";

type HomeCard = PostFrontMatter & { isNew: boolean };

type HomeProps = {
  posts: HomeCard[];
};

export const getStaticProps: GetStaticProps<HomeProps> = async () => {
  const posts = await getPostFrontMatter();
  const cards = posts.map((it) => {
    return {
      isNew: false,
      ...it,
    } as HomeCard;
  });

  // TODO add popular
  let publishedPosts = cards
    .filter((it) => it.published == true)
    .sort((a, b) => (b.popular || 0) - (a.popular || 0))    
    .slice(0, 5);

  const latest = cards.reduce((previous, current) =>
    previous.firstPublished < current.firstPublished ? current : previous
  );

  latest.isNew = daysBetween(latest.firstPublished, new Date()) < 7;
  const latestIndex = publishedPosts.findIndex((it) => it.slug === latest.slug);

  if (latestIndex > -1 && latest.isNew) {
    publishedPosts = move(publishedPosts, latestIndex, 0);
  } else if (latest.isNew) {
    publishedPosts = [latest, ...publishedPosts];
  }

  return { props: { posts: publishedPosts }, revalidate: 60 };
};

const Home: NextPage<HomeProps> = ({ posts }) => {
  return (
    <>
      <Head
        title="Viktor Nyblom, coach for founders and CEOs"
        description="I coach founders and CEOs who have to lead both people and AI."
      />
      <div className="max-w-2xl flex flex-col justify-start items-start m-auto pb-10">
        <h1>Hi! 👋 I&apos;m Viktor.</h1>
        <div className="my-8">
          <p className="text-lg leading-relaxed mb-5">
            I coach <Link href="/founder-coaching">founders and CEOs</Link> who
            have to lead both people and AI.
          </p>
          <p className="text-lg leading-relaxed mb-5">
            I&apos;ve been a founder and a CTO, so I know what it&apos;s like to
            carry the decisions. I call what&apos;s needed now{" "}
            <strong>hybrid leadership</strong>. AI does more of the work, and{" "}
            <strong>your judgment matters more than ever.</strong>
          </p>
          <p className="text-lg leading-relaxed mb-5">
            I asked 27 founders, CEOs and executives how they make hard
            decisions with AI.{" "}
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
        <h2 className="mt-6">Popular from the blog:</h2>
        <div className="pb-8 pt-2">
          {posts.map((it) => (
            <Card
              title={it.title}
              key={it.slug}
              subtitle={it.excerpt}
              publishedDate={it.firstPublished}
              slug={it.slug}
              isNew={it.isNew}
            />
          ))}
        </div>
        <Link
          className="text-xl w-full text-center p-2 hover:p-2 hover:m-0"
          href={"/blog"}
        >
          All posts
        </Link>
      </div>
    </>
  );
};

export default Home;
