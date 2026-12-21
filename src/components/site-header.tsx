import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="top-note">A better way to buy and sell, right here in Bangladesh.</div>
      <div className="header-main page-width">
        <Link className="brand" href="/" aria-label="BecheDao home">
          <span className="brand-mark" aria-hidden="true">b</span>
          <span>beche<span className="brand-accent">dao</span></span>
        </Link>
        <nav className="main-nav" aria-label="Main navigation">
          <Link href="/#categories">Categories</Link>
          <Link href="/#featured">Explore</Link>
          <Link href="/#how-it-works">How it works</Link>
        </nav>
        <div className="header-actions">
          <Link className="login-link" href="/login">Log in</Link>
          <Link className="sell-button" href="/sell">＋ Sell an item</Link>
        </div>
      </div>
    </header>
  );
}
