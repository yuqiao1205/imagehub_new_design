/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import StudioShell from "../components/StudioShell";

export const metadata: Metadata = { title: "Contact | Lauren’s Art Gallery", description: "Get in touch with Lauren about commissions, collaborations, or a piece you love." };
const email = "laurenpy1226@gmail.com";

export default function ContactPage() {
  return (
    <StudioShell active="contact">
      <section className="studio-contact-hero">
        <div>
          <p className="studio-eyebrow">02 / LET’S CONNECT</p>
          <h1>Good things start<br />with a <em>hello.</em></h1>
          <p className="studio-lead">An idea, a question, or just a kind word.<br />There’s room for all of it here.</p>
          <div className="studio-email-block"><span className="studio-eyebrow">A NOTE STRAIGHT TO MY INBOX</span><a href={`mailto:${email}`}>{email}<span aria-hidden="true">↗</span></a><p>Send me an email — I’d love to hear what you have in mind.</p></div>
          <div className="studio-contact-meta"><span>San Francisco, CA</span><span><i aria-hidden="true" /> Open for commissions &amp; collaborations</span></div>
        </div>
        <figure className="studio-contact-art"><img src="/images/flowersaroundcat.jpg" alt="A playful cat surrounded by colorful flowers, drawn by Lauren" /><figcaption>A small hello, from my world to yours.</figcaption><span className="studio-art-stamp" aria-hidden="true">LET’S<br />CREATE ↗</span></figure>
      </section>
      <section className="studio-inquiries" aria-labelledby="inquiries-title">
        <div><p className="studio-eyebrow">WHAT’S ON YOUR MIND?</p><h2 id="inquiries-title">A few ways<br />to <em>connect.</em></h2></div>
        <div className="studio-inquiry-list">
          {[["01", "Something just for you", "Have a personal piece in mind? Share your idea, preferred size, and any dates you’re working toward.", "Commission inquiry"], ["02", "Something together", "For creative collaborations and projects, tell me a little about yourself and what you’d love to make.", "Collaboration inquiry"], ["03", "Just saying hello", "Curious about an artwork or the process behind it? Send your question, or simply drop a note.", "Hello Lauren"]].map(([n, title, copy, subject]) => <a key={n} href={`mailto:${email}?subject=${encodeURIComponent(subject)}`}><span className="studio-eyebrow">{n}</span><div><h3>{title}</h3><p>{copy}</p></div><span aria-hidden="true">↗</span></a>)}
        </div>
      </section>
    </StudioShell>
  );
}
