import { socials } from "@/content/site";

export default function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex gap-4 ${className}`}>
      {socials.map(({ name, href, icon: Icon }) => (
        <li key={name}>
          <a
            href={href}
            aria-label={name}
            {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="block text-peach transition-all duration-300 hover:-translate-y-1 hover:rotate-2 hover:drop-shadow-[0_0_10px_rgba(253,216,164,0.8)]"
          >
            <Icon aria-hidden className="size-[30px]" />
          </a>
        </li>
      ))}
    </ul>
  );
}
