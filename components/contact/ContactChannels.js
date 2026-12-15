import { SOCIAL_LINKS } from "@/lib/navigation";

export default function ContactChannels() {
  return (
    <ul className="grid gap-4 sm:grid-cols-3">
      {SOCIAL_LINKS.map(({ href, label, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-3 rounded-xl bg-deep p-6 text-cream transition hover:bg-forest"
          >
            <Icon className="size-8 text-brass" aria-hidden="true" />
            <span className="font-bold">{label}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
