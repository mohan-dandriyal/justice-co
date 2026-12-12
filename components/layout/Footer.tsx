import { common as brand, practiceAreas as practice, contact, ui } from "@/data/template";
import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Brand } from "./Brand";
import { Container } from "@/components/common/Container";
import { ScrollToTop } from "@/components/common/ScrollToTop";
import type { LinkItem } from "@/types/content";

function FooterLinks({ links }: { links: LinkItem[] }) {
  return (
    <ul className="footer-links">
      {links.map(({ label, href }) => (
        <li key={href}>
          <Link href={href}>{label}</Link>
        </li>
      ))}
    </ul>
  );
}

export function Footer() {
  const office = contact.office;
  const year = new Date().getUTCFullYear();

  return (
    <footer className="site-footer">
      <Container>
        <div className="footer-grid">
          <div className="footer-about">
            <Brand />
            <p>{brand.description}</p>
            {brand.social.length > 0 && (
              <div className="footer-social">
                <h2>{ui.footer.follow}</h2>
                <FooterLinks links={brand.social} />
              </div>
            )}
          </div>
          <div>
            <h2>{ui.footer.quickLinks}</h2>
            <FooterLinks
              links={[...brand.links, brand.why, ...brand.resources]}
            />
          </div>
          <div>
            <h2>{ui.footer.practiceAreas}</h2>
            <FooterLinks
              links={practice.items.map(({ slug, title }) => ({
                href: `/practice-areas/${slug}`,
                label: title,
              }))}
            />
          </div>
          <div>
            <h2>{ui.footer.contact}</h2>
            <address className="footer-contact">
              <p>
                <MapPin size={16} aria-hidden="true" />
                {office.address}
              </p>
              <p>
                <Mail size={16} aria-hidden="true" />
                {office.email}
              </p>
              <p>
                <Phone size={16} aria-hidden="true" />
                {office.phone}
              </p>
              {
                office.hours && 
              <p>
                <Clock size={16} aria-hidden="true" />
                {office.hours}
              </p>
              }
            </address>
          </div>
        </div>
        {/* <p className="site-draft">{brand.draft}</p> */}
        <div className="footer-bottom">
          <p className="copyright">
            © {year} {brand.copyright} {brand.poweredBy.prefix}{" "}
            <a href={brand.poweredBy.href} target="_blank" rel="noopener noreferrer">
              {brand.poweredBy.label}
            </a>
          </p>
          <FooterLinks links={brand.legal} />
          <ScrollToTop label={ui.footer.backToTop} />
        </div>
      </Container>
    </footer>
  );
}
