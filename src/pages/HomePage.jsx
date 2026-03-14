import { Link } from 'react-router-dom'
import ActivityCard from '../components/ActivityCard'
import SectionHeading from '../components/SectionHeading'

const reasons = [
  {
    title: 'Αυθεντική ορεινή ατμόσφαιρα',
    text: 'Πέτρινα σοκάκια, ξενώνες με θέα και μια καθημερινότητα που κρατά τον παραδοσιακό χαρακτήρα του τόπου.',
  },
  {
    title: 'Δραστηριότητες σε όλες τις εποχές',
    text: 'Από ποτάμι και φαράγγια μέχρι μονοπάτια και βράχια, κάθε εποχή αναδεικνύει διαφορετικό πρόσωπο της περιοχής.',
  },
  {
    title: 'Ιδανική βάση για γκρουπ',
    text: 'Η τοποθεσία προσφέρεται για οργανωμένες αποδράσεις, σχολικές εκδρομές, παρέες και εταιρικά retreats.',
  },
  {
    title: 'Τοπικές εμπειρίες',
    text: 'Γεύσεις, φιλοξενία και ήπιος ρυθμός ζωής που συμπληρώνουν ιδανικά την υπαίθρια περιπέτεια.',
  },
]

const instructors = [
  {
    name: 'Γιάννης Παπαδόπουλος',
    role: 'Οδηγός βουνού και συνοδός πεζοπορίας',
    text: 'Με πολυετή εμπειρία σε ορεινές διαδρομές και άριστη γνώση της περιοχής, οργανώνει ήπιες αλλά και πιο απαιτητικές πεζοπορικές εξορμήσεις.',
    focus: 'Πεζοπορία • Ορεινή καθοδήγηση',
  },
  {
    name: 'Μαρία Κωνσταντίνου',
    role: 'Εκπαιδεύτρια canyoning και rafting',
    text: 'Συνοδεύει ομάδες σε ποτάμιες δραστηριότητες με έμφαση στην ασφάλεια, την καλή διάθεση και τη σωστή προσαρμογή κάθε εμπειρίας στο επίπεδο του γκρουπ.',
    focus: 'Canyoning • Rafting',
  },
  {
    name: 'Νίκος Θεοδώρου',
    role: 'Εκπαιδευτής αναρρίχησης',
    text: 'Αναλαμβάνει εισαγωγικές και προχωρημένες αναρριχητικές διαδρομές, βοηθώντας κάθε επισκέπτη να απολαύσει το βουνό με σωστή τεχνική και υποστήριξη.',
    focus: 'Αναρρίχηση • Τεχνική υποστήριξη',
  },
]

function HomePage({ activities }) {
  return (
    <>
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__content">
            <span className="eyebrow">Ορεινός προορισμός εμπειριών</span>
            <h1>Ανακαλύψτε το χωριό μέσα από φύση, δράση και αυθεντική φιλοξενία</h1>
            <p>
              Ένας σύγχρονος τουριστικός προορισμός στο βουνό, ιδανικός για όσους
              αναζητούν δραστηριότητες στη φύση, μικρές αποδράσεις και μελλοντικά
              οργανωμένα πακέτα εκδρομών.
            </p>

            <div className="button-row">
              <Link className="btn btn-primary" to="/epikoinonia">
                Ζητήστε πληροφορίες
              </Link>
              <Link className="btn btn-secondary" to="/pezoporia">
                Δείτε δραστηριότητες
              </Link>
            </div>

            <div className="hero__stats">
              <div className="stat-pill">
                <strong>4</strong>
                <span>κύριες υπαίθριες εμπειρίες</span>
              </div>
              <div className="stat-pill">
                <strong>12 μήνες</strong>
                <span>προορισμός για όλον τον χρόνο</span>
              </div>
              <div className="stat-pill">
                <strong>1 βάση</strong>
                <span>χωριό για διαμονή και εκδρομές</span>
              </div>
            </div>
          </div>

          <div className="hero__panel">
            <div className="hero__visual">
              <div className="hero__visual-copy">
                <strong>Η περιπέτεια ξεκινά από την πλατεία του χωριού</strong>
                <p>
                  Βουνό, ποτάμι και δάσος ενώνονται σε έναν προορισμό που μπορεί να
                  εξελιχθεί εύκολα σε πλήρες κέντρο excursion και group bookings.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split-grid">
          <div>
            <SectionHeading
              eyebrow="Το χωριό"
              title="Ένας τόπος που προσκαλεί τον επισκέπτη να μείνει περισσότερο"
              description="Το χωριό λειτουργεί ως φυσική αφετηρία για εξερεύνηση. Η μικρή κλίμακά του, η πρόσβαση σε δραστηριότητες και η επαφή με το τοπίο το κάνουν ιδανικό για σύντομες ή πολυήμερες αποδράσεις."
            />
          </div>

          <div className="feature-card">
            <h3>Γιατί οι επισκέπτες το επιλέγουν</h3>
            <p>
              Εδώ δεν έρχεσαι μόνο για μια δραστηριότητα. Έρχεσαι για την αίσθηση του
              βουνού, την ηρεμία του τοπίου και τη δυνατότητα να συνδυάσεις δράση,
              χαλάρωση και αυθεντική τοπική εμπειρία.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container">
          <SectionHeading
            eyebrow="Γιατί να έρθετε"
            title="Τέσσερις λόγοι που κάνουν την εμπειρία ξεχωριστή"
            description="Η περιοχή μπορεί να υποστηρίξει τόσο μεμονωμένους ταξιδιώτες όσο και μελλοντικά οργανωμένα group packages."
          />

          <div className="features-grid">
            {reasons.map((reason, index) => (
              <article className="feature-card" key={reason.title}>
                <span className="feature-card__index">0{index + 1}</span>
                <h3>{reason.title}</h3>
                <p>{reason.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Δραστηριότητες"
            title="Επιλέξτε την εμπειρία που ταιριάζει στο ταξίδι σας"
            description="Κάθε δραστηριότητα έχει τον δικό της χαρακτήρα και μπορεί να σταθεί αυτόνομα ή να ενταχθεί σε μελλοντικό πολυήμερο πακέτο."
          />

          <div className="activities-grid">
            {Object.values(activities).map((activity) => (
              <ActivityCard key={activity.slug} activity={activity} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container">
          <SectionHeading
            eyebrow="Οι εκπαιδευτές μας"
            title="Οι άνθρωποι που αναλαμβάνουν τις εκδρομές και τις δραστηριότητες"
            description="Η ομάδα μας αποτελείται από έμπειρους συνοδούς και εκπαιδευτές που γνωρίζουν το βουνό, το ποτάμι και τις ανάγκες κάθε επισκέπτη."
          />

          <div className="instructors-grid">
            {instructors.map((instructor, index) => (
              <article className="feature-card instructor-card" key={instructor.name}>
                <span className="feature-card__index">0{index + 1}</span>
                <h3>{instructor.name}</h3>
                <p className="instructor-card__role">{instructor.role}</p>
                <p>{instructor.text}</p>
                <span className="tag">{instructor.focus}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container">
          <article className="package-card">
            <SectionHeading
              eyebrow="Μελλοντική επέκταση"
              title="Group Packages και Book a Tour"
              description="Η σελίδα έχει σχεδιαστεί ώστε να μπορεί να φιλοξενήσει στο επόμενο βήμα οργανωμένα πακέτα, κρατήσεις εκδρομών, φόρμες ενδιαφέροντος και ειδικές προτάσεις για ομάδες."
            />
            <div className="button-row">
              <Link className="btn btn-primary" to="/epikoinonia">
                Επικοινωνία για γκρουπ
              </Link>
              <a className="btn btn-secondary" href="#contact-teaser">
                Δείτε το επόμενο βήμα
              </a>
            </div>
          </article>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container">
          <div className="contact-teaser" id="contact-teaser">
            <div>
              <h3>Οργανώστε την επόμενη απόδρασή σας στο χωριό</h3>
              <p>
                Επικοινωνήστε μαζί μας για διαμονή, δραστηριότητες, ιδέες για παρέες ή
                προετοιμασία μελλοντικού excursion package προσαρμοσμένου στις ανάγκες
                της ομάδας σας.
              </p>
            </div>
            <Link className="btn btn-primary" to="/epikoinonia">
              Μετάβαση στην επικοινωνία
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

export default HomePage
