/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import StudioShell from "../components/StudioShell";

export const metadata: Metadata = { title: "About Lauren | Lauren’s Art Gallery", description: "A look behind Lauren’s colorful, hand-drawn world of everyday wonder." };

export default function AboutPage() {
  return (
    <StudioShell active="about">
      <section className="studio-about-hero">
        <div className="studio-intro">
          <p className="studio-eyebrow">01 / BEHIND THE ART</p>
          <h1>A curious heart.<br />A colorful <em>world.</em></h1>
          <p className="studio-lead">Hi, I’m Lauren. I make art that finds a little wonder in the everyday.</p>
          <p className="studio-copy">A cat in the rain. A quiet corner. A landscape that feels like a daydream. My work starts with small things — and follows them somewhere unexpected.</p>
          <Link className="studio-button" href="/#gallery">Explore my work <span aria-hidden="true">↗</span></Link>
          <div className="studio-signature">Made with curiosity, always.</div>
        </div>
        <figure className="studio-art-frame">
          <span className="studio-tape" aria-hidden="true" />
          <img src="/images/fish.jpg" alt="Lauren’s colorful illustration of goldfish among water lilies" />
          <figcaption><span>A little glimpse into my world</span><span aria-hidden="true">↗</span></figcaption>
        </figure>
      </section>
      <section className="studio-story">
        <p className="studio-eyebrow">THE WAY I SEE IT</p>
        <div><h2>Ordinary moments.<br /><em>Extraordinary possibilities.</em></h2><p className="studio-copy">Inspired by Van Gogh’s expressive color, I bring together bold color blocks, acrylic markers, and hand-drawn textures. I’m drawn to images that feel warm, playful, and a little surreal.</p><p className="studio-copy">This gallery is a living sketchbook: a place for finished pieces, digital experiments, and the ideas I discover along the way.</p></div>
      </section>
      <section className="studio-values" aria-label="What inspires the art">
        {[["01", "Color with feeling", "Bold palettes, soft moments, and unexpected combinations."], ["02", "The human touch", "Expressive marks and layered textures that keep each piece personal."], ["03", "Everyday wonder", "Finding stories in animals, nature, and the little things around us."]].map(([n, title, copy]) => <article key={n}><span className="studio-eyebrow">{n} /</span><h3>{title}</h3><p>{copy}</p></article>)}
      </section>
      <section className="studio-cta"><p>Have a little spark of an idea?</p><Link href="/contact">Let’s make something beautiful <span aria-hidden="true">↗</span></Link></section>
    </StudioShell>
  );
}
