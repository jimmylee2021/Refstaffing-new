import { useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import siteLogo from '../../assets/Group 435.svg'

type SiteHeaderProps = {
  activePage?:
    | 'home'
    | 'services'
    | 'about'
    | 'contact'
    | 'request-staff'
    | 'recruitment'
    | 'dbs'
    | 'right-to-work'
    | 'mandatory-training'
    | 'etips'
    | 'safeguarding'
    | 'quality-assurance'
    | 'none'
}

const categoryDirectories = [
  {
    name: 'Compliance & Training',
    icon: '/assets/category-directory/layout.svg',
    links: [
      { title: 'Recruitment and vetting', href: '/recruitment-and-vetting' },
      { title: 'DBS checked staff', href: '/dbs-checked-staff' },
      { title: 'Right to Work Verification', href: '/right-to-work' },
      { title: 'Mandatory Training', href: '/mandatory-training' },
      { title: 'ETIPS Training', href: '/etips-training' },
      { title: 'Safeguarding Compliance', href: '/safeguarding-compliance' },
      { title: 'Quality Assurance', href: '/quality-assurance#quality-controls' },
    ],
  },
  {
    name: 'Recruitment',
    icon: '/assets/category-directory/user-plus.svg',
    links: [
      { title: 'Request Staff', href: '/request-staff' },
      { title: 'Join The Team', href: 'mailto:info@refstaffingltd.co.uk?subject=Join%20the%20team' },
    ],
  },
]

function SiteHeader({ activePage = 'home' }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [categoriesOpen, setCategoriesOpen] = useState(false)
  const [activeCategory, setActiveCategory] = useState(categoryDirectories[0].name)
  const [categorySearch, setCategorySearch] = useState('')
  const categoryButtonRef = useRef<HTMLButtonElement>(null)
  const selectedDirectory = categoryDirectories.find((category) => category.name === activeCategory)
  const filteredLinks = selectedDirectory?.links.filter((link) =>
    link.title.toLowerCase().includes(categorySearch.trim().toLowerCase()),
  ) ?? []

  function closeCategoryOverlay() {
    setCategoriesOpen(false)
    setCategorySearch('')
    categoryButtonRef.current?.focus()
  }

  function closeMenus() {
    setMenuOpen(false)
    setCategoriesOpen(false)
    setCategorySearch('')
  }

  return (
    <>
      <header className="site-header">
        <a className="brand" href="/#home" onClick={closeMenus} aria-label="Ref Staffing Ltd home">
          <img className="brand-logo" src={siteLogo} alt="" />
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`main-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
          <a href="/#home" onClick={closeMenus} aria-current={activePage === 'home' ? 'page' : undefined}>Home</a>
          <a href="/services" onClick={closeMenus} aria-current={activePage === 'services' ? 'page' : undefined}>Services</a>
          <a href="/about-us" onClick={closeMenus} aria-current={activePage === 'about' ? 'page' : undefined}>About Us</a>
          <a href="/contact-us" onClick={closeMenus} aria-current={activePage === 'contact' ? 'page' : undefined}>Contact Us</a>
          <div className="category-menu">
            <button
              aria-controls="category-dropdown"
              aria-expanded={categoriesOpen}
              ref={categoryButtonRef}
              type="button"
              onClick={() => {
                setCategoriesOpen(true)
                setMenuOpen(false)
              }}
            >
              Categories
              <img src="/assets/chevron-down.svg" alt="" aria-hidden="true" />
            </button>
          </div>
        </nav>

        <div className="header-actions">
          <a
            className="button button-teal header-request"
            href="/request-staff"
          >
            Request Staff
          </a>
          <a className="button button-outline" href="/#contact">Apply Now</a>
        </div>
      </header>
      {categoriesOpen && createPortal(
        <div
          className="category-dropdown-overlay"
          onClick={closeCategoryOverlay}
          onKeyDown={(event) => {
            if (event.key === 'Escape') {
              closeCategoryOverlay()
            }
          }}
        >
          <section
            className="category-dropdown"
            id="category-dropdown"
            role="dialog"
            aria-modal="true"
            aria-label="Category directory"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="category-dropdown-heading">
              <h2>Categories</h2>
              <button
                className="category-close"
                type="button"
                aria-label="Close categories"
                onClick={closeCategoryOverlay}
              >
                Close <span aria-hidden="true">&times;</span>
              </button>
            </div>
            <label className="category-search">
              <img src="/assets/category-directory/search.svg" alt="" aria-hidden="true" />
              <input
                aria-label="Search categories"
                type="search"
                placeholder="Search category"
                value={categorySearch}
                onChange={(event) => setCategorySearch(event.target.value)}
                autoFocus
              />
            </label>
            <div className="category-directory">
              <div className="category-rail" role="group" aria-label="Categories">
                {categoryDirectories.map((category) => (
                  <button
                    key={category.name}
                    type="button"
                    aria-pressed={activeCategory === category.name}
                    className={activeCategory === category.name ? 'is-selected' : ''}
                    onClick={() => setActiveCategory(category.name)}
                  >
                    <img src={category.icon} alt="" aria-hidden="true" />
                    <span>{category.name}</span>
                  </button>
                ))}
              </div>
              <div className="category-links" aria-live="polite">
                {filteredLinks.length > 0 ? (
                  filteredLinks.map((link) => (
                    <a key={link.title} href={link.href} onClick={closeMenus}>
                      {link.title}
                    </a>
                  ))
                ) : (
                  <p className="category-empty">No matching links found.</p>
                )}
              </div>
            </div>
          </section>
        </div>,
        document.body,
      )}
    </>
  )
}

export default SiteHeader
