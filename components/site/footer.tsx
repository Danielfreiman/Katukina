import Link from "next/link";
import { SubscriptionForm } from "@/components/commerce/subscription";
import { CookieSettingsButton } from "@/components/privacy/cookie-consent";
export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-top">
        <div className="footer-intro">
          <a href="/#top" aria-label="Katukina.com — home">
            <img
              className="footer-full-logo"
              src="/images/brand/katukina-logo-vertical.svg"
              alt="Katukina.com"
              width={440}
              height={308}
            />
          </a>
          <h2>Nature. Culture. Connection.</h2>
          <p>
            Rapé specialists since 2015. We brought blends from Indigenous makers
            in Acre, Brazil, online when they were still hard to find.
          </p>
          <p>
            Botanicals, incense and meaningful objects. A different way to
            discover nature.
          </p>
        </div>
        <div className="footer-links">
          <div>
            <h3>Explore</h3>
            <Link href="/shop">The shop</Link>
            <Link href="/collections">Collections</Link>
            <Link href="/about">Our Story</Link>
            <Link href="/journal">Journal</Link>
          </div>
          <div>
            <h3>Your account</h3>
            <Link href="/account">My account</Link>
            <Link href="/favorites">Favorites</Link>
            <Link href="/cart">Your bag</Link>
            <Link href="/checkout">Checkout</Link>
            <Link href="/shipping">Shipping & destinations</Link>
          </div>
          <div>
            <h3>A little guidance</h3>
            <Link href="/contact">Contact</Link>
            <Link href="/faq">Frequently Asked Questions</Link>
            <Link href="/terms">Terms &amp; Conditions</Link>
            <Link href="/privacy">Privacy notice</Link>
            <Link href="/cookies">Cookie policy</Link>
            <Link href="/shipping">Delivery information</Link>
          </div>
        </div>
        <div className="footer-news">
          <h3>Stay in the loop</h3>
          <p>
            Discover stories, collection updates and new arrivals from Katukina.
          </p>
          <SubscriptionForm compact />
        </div>
      </div>
      <div className="shell footer-bottom">
        <div className="footer-legal">
          <span>© {new Date().getFullYear()} Katukina</span>
          <CookieSettingsButton id="footer-cookie-settings" />
        </div>
        <div className="footer-payments">
          <div className="footer-card-brands">
            {[
              ["AMEX", "American Express"],
              ["ECMC", "Mastercard"],
              ["JCB", "JCB"],
              ["MAESTRO", "Maestro"],
              ["VISA_DELTA", "Visa Debit"],
            ].map(([file, brand]) => (
              <img
                key={file}
                src={`/images/payments/${file}.gif`}
                alt={brand}
              />
            ))}
          </div>
          <img
            src="/images/payments/worldpay.gif"
            alt="Payments powered by Worldpay"
            width={139}
            height={33}
          />
        </div>
        <a href="#content">Back to the top</a>
      </div>
    </footer>
  );
}
