function Header() {
  return (
    <header className="w-full border-b border-neutral/15 bg-bg">
      <div className="max-w-[75rem] mx-auto px-6 py-4 flex items-center justify-between gap-4">
        <a
          href="#top"
          className="font-headline font-bold text-body text-neutral tracking-tight"
        >
          Maurice Hill
        </a>

        <nav aria-label="Contact" className="flex items-center gap-5">
          <a
            href="mailto:tomarionhill@gmail.com"
            className="font-body font-semibold text-body text-neutral/75 hover:text-neutral transition-colors"
          >
            Email
          </a>
          <a
            href="https://github.com/Maurice-Hill"
            target="_blank"
            rel="noreferrer"
            className="font-body font-semibold text-body text-neutral/75 hover:text-neutral transition-colors"
          >
            GitHub
          </a>
        </nav>
      </div>
    </header>
  );
}

export default Header;
