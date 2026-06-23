import React, { useState, useEffect } from 'react';
import { 
  ShoppingCart, 
  Package, 
  CreditCard, 
  Truck, 
  ShieldCheck, 
  BookOpen, 
  Phone,
  HelpCircle,
  Menu,
  X,
  Search,
  Home,
  ArrowRight,
  UserPlus,
  Store,
  PackagePlus,
  Users,
  FileUp,
  Receipt,
  TrendingUp,
  TrendingDown,
  Mail
} from 'lucide-react';
import { guides } from './data/guides';
import AiAssistant from './AiAssistant';

const App: React.FC = () => {
  const [activeGuideId, setActiveGuideId] = useState<string | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const guideId = params.get('guide');
    if (guideId) {
      const guideExists = guides.some(g => g.id === guideId);
      if (guideExists) {
        setActiveGuideId(guideId);
      }
    }
  }, []);

  // SEO/GEO: Dynamic Title and Meta Description Update
  useEffect(() => {
    if (activeGuide) {
      document.title = `${activeGuide.title} - Bpilot Support Help Center`;
      const metaDescription = document.querySelector('meta[name="description"]');
      if (metaDescription) {
        metaDescription.setAttribute('content', `${activeGuide.description} Learn how to master this feature in Bpilot Pharmacy Software with our step-by-step guide.`);
      }
    } else {
      document.title = 'Bpilot Support - Pharmacy Management Software Help Center';
      const metaDescription = document.querySelector('meta[name="description"]');
      if (metaDescription) {
        metaDescription.setAttribute('content', 'Access official step-by-step guides for Bpilot Pharmacy Management Software. Master POS billing, inventory tracking, customer udhaar (credit), and supplier deals.');
      }
    }
  }, [activeGuideId]);

  const activeGuide = guides.find(g => g.id === activeGuideId) || null;

  const filteredGuides = guides.filter(guide => 
    guide.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    guide.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const generateSchema = (guide: any) => {
    if (!guide) return '';
    const schema = {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": guide.title,
      "description": guide.description,
      "publisher": {
        "@type": "Organization",
        "name": "Bpilot",
        "logo": {
          "@type": "ImageObject",
          "url": "https://support.bpilot.in/bpilot_logo.png"
        }
      },
      "step": guide.steps.map((step: any, index: number) => ({
        "@type": "HowToStep",
        "position": index + 1,
        "name": step.title,
        "itemListElement": [{
          "@type": "HowToDirection",
          "text": step.description
        }],
        "image": `https://support.bpilot.in${step.image}`
      })),
      "totalTime": "PT5M",
      "estimatedCost": {
        "@type": "MonetaryAmount",
        "currency": "INR",
        "value": "0"
      },
      "supply": [
        {
          "@type": "HowToSupply",
          "name": "Bpilot Software Subscription"
        },
        {
          "@type": "HowToSupply",
          "name": "Computer or Laptop"
        }
      ]
    };
    return JSON.stringify(schema);
  };

  const generateFAQSchema = () => {
    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How to manage pharmacy inventory in Bpilot?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "You can manage inventory by navigating to the Products module, where you can add individual products or bulk import them using Excel templates."
          }
        },
        {
          "@type": "Question",
          "name": "Does Bpilot support customer credit (Udhaar) tracking?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, Bpilot has a dedicated Udhaar tracking system integrated into the POS and Customer Management modules to track outstanding balances."
          }
        },
        {
          "@type": "Question",
          "name": "How to create a sale receipt in Bpilot?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Go to the Receipts / POS module, click New Receipt, add products, select a customer, and complete the transaction to generate a professional receipt."
          }
        }
      ]
    };
    return JSON.stringify(faqSchema);
  };

  const getIcon = (name: string, size = 20) => {
    switch (name) {
      case 'ShoppingCart': return <ShoppingCart size={size} />;
      case 'Package': return <Package size={size} />;
      case 'CreditCard': return <CreditCard size={size} />;
      case 'Truck': return <Truck size={size} />;
      case 'ShieldCheck': return <ShieldCheck size={size} />;
      case 'BookOpen': return <BookOpen size={size} />;
      case 'Phone': return <Phone size={size} />;
      case 'UserPlus': return <UserPlus size={size} />;
      case 'Store': return <Store size={size} />;
      case 'PackagePlus': return <PackagePlus size={size} />;
      case 'Users': return <Users size={size} />;
      case 'FileUp': return <FileUp size={size} />;
      case 'Receipt': return <Receipt size={size} />;
      case 'TrendingUp': return <TrendingUp size={size} />;
      case 'TrendingDown': return <TrendingDown size={size} />;
      default: return <HelpCircle size={size} />;
    }
  };

  return (
    <div className="app-container">
      {/* Structured Data for SEO/AI/GEO */}
      {activeGuide ? (
        <script type="application/ld+json">
          {generateSchema(activeGuide)}
        </script>
      ) : (
        <script type="application/ld+json">
          {generateFAQSchema()}
        </script>
      )}

      {/* Mobile Header */}
      <div className="mobile-header">
        <div className="logo" style={{ marginBottom: 0, cursor: 'pointer' }} onClick={() => setActiveGuideId(null)}>
          <img src="/bpilot_logo.png" alt="Bpilot" style={{ height: '28px', width: 'auto' }} />
          <span style={{ fontSize: '1.2rem' }}>Bpilot Support</span>
        </div>
        <button className="menu-btn" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Overlay */}
      <div className={`overlay ${isMenuOpen ? 'open' : ''}`} onClick={() => setIsMenuOpen(false)} />

      {/* Sidebar */}
      <aside className={`sidebar ${isMenuOpen ? 'open' : ''}`}>
        <div className="logo" onClick={() => setActiveGuideId(null)} style={{ cursor: 'pointer' }}>
          <img src="/bpilot_logo.png" alt="Bpilot" style={{ height: '40px', width: 'auto' }} />
          <span>Bpilot Support</span>
        </div>

        <div className="nav-section">
          <p className="section-title">Getting Started</p>
          <div 
            className={`nav-item ${activeGuideId === null ? 'active' : ''}`}
            onClick={() => {
              setActiveGuideId(null);
              setIsMenuOpen(false);
            }}
          >
            <Home size={20} />
            <span>Home</span>
          </div>
          {guides.map((guide) => (
            <div
              key={guide.id}
              className={`nav-item ${activeGuideId === guide.id ? 'active' : ''}`}
              onClick={() => {
                setActiveGuideId(guide.id);
                setIsMenuOpen(false);
              }}
            >
              {getIcon(guide.icon)}
              <span>{guide.title}</span>
            </div>
          ))}
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {!activeGuide ? (
          <div className="home-view fade-in">
            <div className="home-hero">
              <h1>How can we help you today?</h1>
              <div className="search-container">
                <Search className="search-icon" size={24} />
                <input 
                  type="text" 
                  placeholder="Search for modules, guides, or features..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="search-input"
                />
              </div>
            </div>

            <div className="modules-grid">
              {filteredGuides.map(guide => (
                <div key={guide.id} className="module-card" onClick={() => setActiveGuideId(guide.id)}>
                  <div className="module-icon-wrapper">
                    {getIcon(guide.icon, 32)}
                  </div>
                  <h3>{guide.title}</h3>
                  <p>{guide.description}</p>
                  <div className="module-card-footer">
                    <span>View Guide</span>
                    <ArrowRight size={16} />
                  </div>
                </div>
              ))}
            </div>
            {filteredGuides.length === 0 && (
              <div className="no-results">
                <HelpCircle size={48} />
                <p>No guides found for "{searchQuery}"</p>
              </div>
            )}
          </div>
        ) : (
          <article>
            <header className="guide-header fade-in">
              <button className="back-btn" onClick={() => setActiveGuideId(null)}>
                <ArrowRight size={16} style={{ transform: 'rotate(180deg)' }} />
                <span>Back to Home</span>
              </button>
              <h1 className="guide-title">{activeGuide.title}</h1>
              <p className="guide-desc">{activeGuide.description}</p>
            </header>

            <section className="steps-container">
              {activeGuide.steps.map((step, index) => (
                <div 
                  key={index} 
                  className={`step-card fade-in ${index % 2 !== 0 ? 'reversed' : ''}`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="step-info">
                    <div className="step-number">{index + 1}</div>
                    <div className="step-text">
                      <h2>{step.title}</h2>
                      <p>{step.description}</p>
                    </div>
                  </div>
                  <div className="step-image-container">
                    <img src={step.image} alt={step.title} className="step-image" loading="lazy" />
                  </div>
                </div>
              ))}
            </section>
          </article>
        )}

        <footer style={{ 
          marginTop: '8rem', 
          padding: '2rem 0',
          borderTop: '1px solid var(--border)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1.5rem',
          color: 'var(--text-muted)', 
          fontSize: '0.9rem' 
        }}>
          <div className="footer-socials" style={{ display: 'flex', gap: '2.5rem' }}>
            <a href="https://wa.me/917488574998" target="_blank" rel="noopener noreferrer" className="social-link" title="WhatsApp">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.414 0 .018 5.394 0 12.03a11.81 11.81 0 001.578 5.925L0 24l6.135-1.61a11.817 11.817 0 005.91 1.586h.005c6.637 0 12.032-5.396 12.035-12.032a11.76 11.76 0 00-3.483-8.52"/>
              </svg>
            </a>
            <a href="mailto:bpilotindia@gmail.com" className="social-link" title="Email">
              <Mail size={24} />
            </a>
            <a href="https://youtube.com/@bpilotindia?si=2lI5z2tc-3gNblFK" target="_blank" rel="noopener noreferrer" className="social-link" title="YouTube">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.377.505 9.377.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
            </a>
          </div>
          <p>&copy; 2026 Bpilot Pharmacy Management System. All rights reserved.</p>
        </footer>
      </main>
      <AiAssistant />
    </div>
  );
};

export default App;
