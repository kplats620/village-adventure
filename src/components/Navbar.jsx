import { NavLink } from 'react-router-dom'

const navItems = [
  { to: '/', label: 'Αρχική', end: true },
  { to: '/anarrichisi', label: 'Αναρρίχηση' },
  { to: '/canyoning', label: 'Canyoning' },
  { to: '/rafting', label: 'Rafting' },
  { to: '/pezoporia', label: 'Πεζοπορία' },
  { to: '/epikoinonia', label: 'Επικοινωνία' },
]

function Navbar() {
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <NavLink to="/" className="brand">
          <span className="brand__mark">ορ</span>
          <span className="brand__text">
            <strong>Village Adventure</strong>
            <span>Ορεινές εμπειρίες στο χωριό</span>
          </span>
        </NavLink>

        <nav className="nav-links" aria-label="Κύρια πλοήγηση">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}

export default Navbar
