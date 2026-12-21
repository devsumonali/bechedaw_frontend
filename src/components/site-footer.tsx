import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="page-width footer-main">
        <div className="footer-brand-block">
          <Link className="brand footer-brand" href="/">
            <span className="brand-mark" aria-hidden="true">b</span>
            <span>beche<span className="brand-accent">dao</span></span>
          </Link>
          <p>Good things deserve a second home.<br />Find your next favorite, or pass one along.</p>
        </div>
        <div className="footer-links">
          <div><h2>Discover</h2><Link href="/#categories">Categories</Link><Link href="/#featured">Featured finds</Link><Link href="/sell">Sell an item</Link></div>
          <div><h2>BecheDao</h2><Link href="/#how-it-works">How it works</Link><Link href="/about">About us</Link><Link href="/help">Help center</Link></div>
          <div><h2>Say hello</h2><a href="mailto:hello@bechedao.com">hello@bechedao.com</a><span>Made with care in Bangladesh</span></div>
        </div>
      </div>
      <div className="page-width footer-bottom"><span>© 2026 BecheDao. Made for second chances.</span><span>Buy thoughtfully. Sell simply.</span></div>
    </footer>
  );
}
