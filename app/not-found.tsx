import Link from "next/link";
import { LinkButton } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] flex-col items-center justify-center bg-ivory px-6 text-center">
      <span className="font-body text-xs uppercase tracking-[0.4em] text-gold-dark/90">
        404
      </span>
      <h1 className="mt-6 font-display text-5xl font-extrabold text-espresso sm:text-6xl">
        This stage is empty.
      </h1>
      <p className="mt-5 max-w-md font-body text-muted">
        The page you&apos;re looking for doesn&apos;t exist. Let&apos;s get
        you back to the show.
      </p>
      <LinkButton href="/" variant="primary" className="mt-10">
        Back to Home
      </LinkButton>
      <Link href="/contact" className="mt-4 font-body text-xs uppercase tracking-[0.2em] text-muted hover:text-gold-dark">
        Or contact us
      </Link>
    </section>
  );
}
