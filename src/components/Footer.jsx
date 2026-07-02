import { FOOTER } from "../constants/config";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] py-10 px-6 lg:px-10">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3 text-sm text-[var(--color-muted)]">
        <p>{FOOTER.copyright}</p>
        <p>{FOOTER.credit}</p>
      </div>
    </footer>
  );
}
