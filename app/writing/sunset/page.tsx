import type { Metadata } from "next";
import { Crimson_Text } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import sunset from "./sunset.webp";

const crimson = Crimson_Text({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "sunset",
  description: "a poem by andy xu",
};

export default function Sunset() {
  return (
    <article className="article poem-page">
      <Link href="/writing" className="article-back">
        ← writing
      </Link>

      <div className="poem-layout">
        <Image
          src={sunset}
          alt="Two seabirds in silhouette against a low golden sun over a dark ocean, framed by cliffs"
          className="poem-image"
          sizes="(max-width: 768px) 100vw, 440px"
          placeholder="blur"
          priority
        />
        <div className={`poem ${crimson.className}`}>
          <h1>sunset</h1>
          <p>
            sometimes,
            <br />
            when everything is flying too fast,
            <br />
            it is important
            <br />
            to fold your wings
            <br />
            and sit with the last glimmers of the light
          </p>
        </div>
      </div>
    </article>
  );
}
