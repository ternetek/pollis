const SOCIALS = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/lospollis_snack/",
    handle: "@lospollis_snack",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61584820065907",
    handle: "Los Pollis Snack",
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@los.pollis.snack",
    handle: "@los.pollis.snack",
  },
];

export function SocialLinks() {
  return (
    <div className="rounded-2xl border border-[color:var(--color-border)] bg-[color:var(--color-bg-primary)] p-4">
      <p className="text-sm text-[color:var(--color-text-secondary)]">
        Siguenos en redes
      </p>
      <div className="mt-3 grid gap-2 sm:grid-cols-3">
        {SOCIALS.map((social) => (
          <a
            key={social.label}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex min-h-[44px] flex-col justify-center rounded-xl border border-[color:var(--color-border)] bg-[color:var(--color-bg-secondary)] px-3 py-3 transition hover:-translate-y-0.5 hover:border-[color:var(--color-accent)] active:scale-[0.99]"
          >
            <p className="text-sm font-medium text-[color:var(--color-text-primary)]">
              {social.label}
            </p>
            <p className="text-xs text-[color:var(--color-text-secondary)] group-hover:text-[color:var(--color-accent-text)]">
              {social.handle}
            </p>
          </a>
        ))}
      </div>
    </div>
  );
}
