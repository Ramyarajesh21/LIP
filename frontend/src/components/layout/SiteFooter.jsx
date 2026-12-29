import { LocaleAnchor } from '../../locale.jsx';
import { ArrowUp } from 'lucide-react';
import { brand } from '../../data/homeContent.js';

const footerGroups = [
  { title: 'Organisation', links: [['About Us', '/about'], ['Vision & Mission', '/#vision'], ['Human Development', '/human-development']] },
  { title: 'Learning', links: [['Learning Programmes', '/programmes'], ['Educator Network', '/programmes/educators'], ['LIVE IN PEACE Clubs', '/programmes/clubs']] },
  { title: 'Get Involved', links: [['Join LIVE IN PEACE', '/join-membership'], ['Volunteer your time.', '/programmes/volunteers'], ['Collaborate as an institution.', '/get-involved/partnerships']] },
];

export function SiteFooter() {
  return (
    <footer id="footer" className="site-footer">
      <div className="footer-main page-container">
        <div className="footer-brand">
          <LocaleAnchor href="/" aria-label={'LIVE IN PEACE GLOBAL ' + 'Home'}><img src="/assets/logos/live-in-peace-primary-white.webp" width="410" height="137" alt="LIVE IN PEACE GLOBAL" /></LocaleAnchor>
          <p lang="en">LIVE IN PEACE is an inclusive initiative dedicated to helping individuals, families and communities learn, grow and contribute to a better humanity.</p>
        </div>
        {footerGroups.map((group) => <div className="footer-group" key={group.title}>
          <h2>{group.title}</h2>
          {group.links.map(([label, href]) => <LocaleAnchor href={href} key={label}>{label}</LocaleAnchor>)}
        </div>)}
        <div className="footer-group footer-group--governance">
          <h2>{'Governance'}</h2>
          <LocaleAnchor href="/#commitment">{'Our Commitment'}</LocaleAnchor>
        </div>
      </div>
      <div className="footer-bottom page-container">
        <p lang="en">© {new Date().getFullYear()} {brand.name}. All rights reserved.</p>
        <LocaleAnchor className="back-to-top" href="#root" lang="en" aria-label="Back to top"><ArrowUp size={19} aria-hidden="true" /></LocaleAnchor>
      </div>
    </footer>
  );
}
