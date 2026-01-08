import { useState, useEffect } from 'react';
import { Menu, X, Search, ChevronDown } from 'lucide-react';
import './Header.css';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { 
      name: 'Admissions', 
      href: '#admissions',
      dropdown: ['Undergraduate', 'Postgraduate', 'International Students', 'Scholarships']
    },
    { 
      name: 'Academics', 
      href: '#academics',
      dropdown: ['Faculties', 'Programs', 'Research', 'Library']
    },
    { 
      name: 'Campus', 
      href: '#campus',
      dropdown: ['Campus Life', 'Facilities', 'Virtual Tour', 'Events']
    },
    { 
      name: 'Research', 
      href: '#research',
      dropdown: ['Research Centers', 'Publications', 'Innovation', 'Partnerships']
    },
    { 
      name: 'International', 
      href: '#international',
      dropdown: ['Study Abroad', 'Exchange Programs', 'Global Partners']
    },
    { 
      name: 'About', 
      href: '#about',
      dropdown: ['Vision & Mission', 'Leadership', 'Rankings', 'Contact']
    },
  ];

  return (
    <header className={`header ${isScrolled ? 'header-scrolled' : ''}`}>
      <div className="container">
        <div className="header-content">
          {/* Logo */}
          <div className="header-logo">
            <a href="/">
              <div className="logo-container">
                <div className="logo-icon">DIU</div>
                <div className="logo-text">
                  <div className="logo-title">Daffodil International</div>
                  <div className="logo-subtitle">University</div>
                </div>
              </div>
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="header-nav">
            {navLinks.map((link) => (
              <div key={link.name} className="nav-item">
                <a href={link.href} className="nav-link">
                  {link.name}
                  {link.dropdown && <ChevronDown size={16} />}
                </a>
                {link.dropdown && (
                  <div className="dropdown-menu">
                    {link.dropdown.map((item) => (
                      <a key={item} href="#" className="dropdown-item">
                        {item}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Header Actions */}
          <div className="header-actions">
            <button className="icon-btn" aria-label="Search">
              <Search size={20} />
            </button>
            <button className="btn btn-primary">Apply Now</button>
            <button 
              className="mobile-menu-btn"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="mobile-menu">
            {navLinks.map((link) => (
              <div key={link.name} className="mobile-nav-item">
                <a href={link.href} className="mobile-nav-link">
                  {link.name}
                </a>
                {link.dropdown && (
                  <div className="mobile-dropdown">
                    {link.dropdown.map((item) => (
                      <a key={item} href="#" className="mobile-dropdown-item">
                        {item}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <button className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
              Apply Now
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
