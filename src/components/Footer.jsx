import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-card">
          <h3>Το βουνό, το ποτάμι και το χωριό σε μία εμπειρία</h3>
          <p>
            Δημιουργούμε αυθεντικές εξορμήσεις με βάση ένα ορεινό χωριό που συνδυάζει
            φύση, τοπική φιλοξενία και υπαίθριες δραστηριότητες όλον τον χρόνο.
          </p>
          <p className="footer-note">
            Η δομή του site έχει σχεδιαστεί ώστε να υποστηρίξει μελλοντικά κρατήσεις
            εκδρομών και οργανωμένα πακέτα.
          </p>
        </div>

        <div className="footer-card">
          <h3>Περιήγηση</h3>
          <ul className="footer-links">
            <li>
              <Link to="/">Αρχική</Link>
            </li>
            <li>
              <Link to="/anarrichisi">Αναρρίχηση</Link>
            </li>
            <li>
              <Link to="/canyoning">Canyoning</Link>
            </li>
            <li>
              <Link to="/rafting">Rafting</Link>
            </li>
            <li>
              <Link to="/pezoporia">Πεζοπορία</Link>
            </li>
          </ul>
        </div>

        <div className="footer-card">
          <h3>Επικοινωνία</h3>
          <ul className="footer-links">
            <li>
              <a href="tel:+302651012345">+30 26510 12345</a>
            </li>
            <li>
              <a href="mailto:info@villageadventure.gr">info@villageadventure.gr</a>
            </li>
            <li>Πλατεία Χωριού 1, Ορεινή Ελλάδα</li>
            <li>
              <Link to="/epikoinonia">Στείλτε μας ενδιαφέρον</Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}

export default Footer
