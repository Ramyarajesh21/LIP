import { ArrowUp } from 'lucide-react';
import { brand } from '../../data/homeContent.js';
import { useLocation } from 'react-router-dom';

const footerGroups = [
  { title: 'Organisation', links: [['About Us', '#about'], ['Vision & Mission', '#vision'], ['Human Development', '#framework']] },
  { title: 'Learning', links: [['Learning Programmes', '#programmes'], ['Educator Network', '#educators'], ['LIVE IN PEACE Clubs', '#clubs']] },
  { title: 'Get Involved', links: [['Join LIVE IN PEACE', '#join'], ['Volunteer your time.', '#join'], ['Collaborate as an institution.', '#join']] },
];

export function SiteFooter() {
  const { pathname } = useLocation();
  const hrefFor = (href) => pathname === '/about' ? (href === '#about' ? '/about' : `/${href}`) : pathname === '/human-development' ? (href === '#framework' ? '/human-development' : `/${href}`) : href;
  return (
    <footer id="footer" className="site-footer">
      <div className="footer-main page-container">
        <div className="footer-brand">
          <a href={pathname === '/about' || pathname === '/human-development' ? '/' : '#home'} aria-label="LIVE IN PEACE GLOBAL home"><img src="/assets/logos/live-in-peace-primary-white.png" width="410" height="137" alt="LIVE IN PEACE GLOBAL" /></a>
          <p>LIVE IN PEACE is an inclusive initiative dedicated to helping individuals, families and communities learn, grow and contribute to a better humanity.</p>
        </div>
        {footerGroups.map((group) => <div className="footer-group" key={group.title}>
          <h2>{group.title}</h2>
          {group.links.map(([label, href]) => <a href={hrefFor(href)} key={label}>{label}</a>)}
        </div>)}
        <div className="footer-group footer-group--governance">
          <h2>Governance</h2>
          <a href={hrefFor('#commitment')}>Our Commitment</a>
        </div>
      </div>
      <div className="footer-bottom page-container">
        <p>© {new Date().getFullYear()} {brand.name}. All rights reserved.</p>
        <a className="back-to-top" href={pathname === '/about' ? '#about-top' : pathname === '/human-development' ? '#human-development-top' : '#home'} aria-label="Back to top"><ArrowUp size={19} aria-hidden="true" /></a>
      </div>
    </footer>
  );
}
