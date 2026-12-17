import { SOCIAL_LINKS } from "@/lib/social";

export default function ContactChannels() {
  return (
    <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {SOCIAL_LINKS.map(({ href, label, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-3 rounded-xl bg-burgundy p-6 text-cream transition hover:bg-chocolate"
          >
            <Icon className="size-8 text-gold" aria-hidden="true" />
            <span className="font-bold">{label}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
