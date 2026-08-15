import { ButtonLink } from "@/components/ui";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 pt-24 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">404</p>
      <h1 className="mt-4 font-display text-5xl font-medium text-ink sm:text-6xl">
        This Page Took a <em className="italic text-gold">Spa Day</em>
      </h1>
      <p className="mt-4 max-w-md text-muted">
        The page you&rsquo;re looking for doesn&rsquo;t exist — but your glow-up is still on the
        schedule.
      </p>
      <div className="mt-8 flex gap-4">
        <ButtonLink href="/" variant="ink">
          Back Home
        </ButtonLink>
        <ButtonLink href="/contact" variant="outline">
          Book a Visit
        </ButtonLink>
      </div>
    </div>
  );
}
