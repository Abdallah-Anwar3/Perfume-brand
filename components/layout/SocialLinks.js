import { SOCIAL_LINKS } from "@/lib/social";

export default function SocialLinks() {
  return (
    <ul className="flex justify-center gap-4">
      {SOCIAL_LINKS.map(({ href, label, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            title={label}
            className="flex size-11 items-center justify-center rounded-full bg-chocolate text-gold transition hover:bg-gold hover:text-burgundy"
          >
            <Icon className="size-5" aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}
