import type { Locale } from "@/content/i18n";
import { getUi, profile } from "@/content/site";
import ContactForm from "./ContactForm";
import SocialLinks from "./SocialLinks";

export default function Contact({ lang }: { lang: Locale }) {
  const ui = getUi(lang).contact;

  return (
    <section aria-labelledby="contact-title" className="wide relative flex flex-col items-center gap-4 pb-8 pt-8 text-center">
      {/* Warm glow rising from the bottom of the page. */}
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 left-1/2 -z-10 h-[28rem] w-screen -translate-x-1/2 bg-[radial-gradient(55%_90%_at_70%_100%,rgba(253,216,164,0.44),transparent_70%),radial-gradient(50%_80%_at_25%_100%,rgba(157,115,129,0.46),transparent_70%)]"
      />
      <h2 id="contact-title" className="font-slab text-3xl font-bold text-peach sm:text-4xl">
        {ui.title}
      </h2>
      <p className="max-w-3xl">{ui.text}</p>
      <ContactForm to={profile.email} labels={ui} />
      <SocialLinks className="justify-center" />
    </section>
  );
}
