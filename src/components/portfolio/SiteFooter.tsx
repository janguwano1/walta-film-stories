import { contactEmail } from './data';
import { SocialLinks } from './SocialLinks';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <h2 className="site-footer-title">Like &amp; Follow OUR journey on Social Media!</h2>
        <SocialLinks />
        <p className="site-footer-brand">WALTA DOC PRODUCTION</p>
        <div className="site-footer-row">
          <div>
            <p className="site-footer-contact-label">Contact</p>
            <a className="site-footer-email" href={`mailto:${contactEmail}?subject=Inquiry%20about%20Walta%20Gabriel%20Busulwa`}>
              {contactEmail}
            </a>
          </div>
          <p className="site-footer-copy">© 2026 Walta Doc Production. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
