import { useState } from 'react'
import emailjs from '@emailjs/browser'

const initialForm = {
  name: '',
  email: '',
  message: '',
}

function ContactPage() {
  const [formData, setFormData] = useState(initialForm)
  const [isSending, setIsSending] = useState(false)
  const [submitState, setSubmitState] = useState({ type: '', message: '' })

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((current) => ({
      ...current,
      [name]: value,
    }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

    if (!serviceId || !templateId || !publicKey) {
      setSubmitState({
        type: 'error',
        message:
          'Η φόρμα δεν έχει ρυθμιστεί ακόμη σωστά. Ελέγξτε τα κλειδιά EmailJS στο αρχείο .env.',
      })
      return
    }

    setIsSending(true)
    setSubmitState({ type: '', message: '' })

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          name: formData.name,
          email: formData.email,
          message: formData.message,
        },
        {
          publicKey,
        },
      )

      setSubmitState({
        type: 'success',
        message: 'Το μήνυμά σας στάλθηκε επιτυχώς. Θα επικοινωνήσουμε μαζί σας σύντομα.',
      })
      setFormData(initialForm)
    } catch {
      setSubmitState({
        type: 'error',
        message:
          'Παρουσιάστηκε πρόβλημα κατά την αποστολή. Δοκιμάστε ξανά σε λίγο ή επικοινωνήστε τηλεφωνικά.',
      })
    } finally {
      setIsSending(false)
    }
  }

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="page-hero__panel">
            <div className="page-hero__grid">
              <div>
                <span className="eyebrow">Επικοινωνία</span>
                <h1>Σχεδιάστε την επίσκεψή σας με ανθρώπινη καθοδήγηση</h1>
                <p>
                  Είμαστε εδώ για να σας βοηθήσουμε να οργανώσετε μια ορεινή εμπειρία
                  που ταιριάζει στην παρέα, τον χρόνο και το επίπεδό σας.
                </p>
              </div>

              <aside className="page-hero__aside">
                <h3>Τι μπορούμε να οργανώσουμε</h3>
                <p>
                  Πληροφορίες για δραστηριότητες, συνδυαστικές προτάσεις, ιδέες για
                  διήμερο ή τριήμερο και μελλοντικά πακέτα για οργανωμένα γκρουπ.
                </p>
              </aside>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container contact-layout">
          <div className="contact-card">
            <h3>Στοιχεία επικοινωνίας</h3>

            <div className="contact-card__block">
              <p>
                <strong>Village Adventure</strong>
              </p>
              <p>Πλατεία Χωριού 1, Ορεινή Ελλάδα</p>
            </div>

            <div className="contact-card__block">
              <p>
                Τηλέφωνο:{' '}
                <a href="tel:+302651012345" aria-label="Τηλέφωνο επικοινωνίας">
                  +30 26510 12345
                </a>
              </p>
              <p>
                Email:{' '}
                <a href="mailto:info@villageadventure.gr">info@villageadventure.gr</a>
              </p>
            </div>

            <div className="contact-card__block">
              <h3>Ώρες επικοινωνίας</h3>
              <ul className="contact-list">
                <li>Δευτέρα έως Παρασκευή: 09:00 - 18:00</li>
                <li>Σάββατο: 10:00 - 15:00</li>
                <li>Κυριακή: κατόπιν συνεννόησης για γκρουπ</li>
              </ul>
            </div>
          </div>

          <div className="form-card">
            <h3>Φόρμα ενδιαφέροντος</h3>
            <p>
              Συμπληρώστε τα στοιχεία σας και το μήνυμά σας. Η φόρμα είναι οπτική
              προετοιμασία για μελλοντική σύνδεση με booking σύστημα.
            </p>

            <form onSubmit={handleSubmit}>
              <div className="form-field">
                <label htmlFor="name">Ονοματεπώνυμο</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Το όνομά σας"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="name@example.gr"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="message">Μήνυμα</label>
                <textarea
                  id="message"
                  name="message"
                  rows="6"
                  placeholder="Πείτε μας πότε θέλετε να έρθετε και ποια δραστηριότητα σας ενδιαφέρει."
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button className="btn btn-primary" type="submit" disabled={isSending}>
                {isSending ? 'Αποστολή σε εξέλιξη...' : 'Αποστολή ενδιαφέροντος'}
              </button>
            </form>

            {submitState.message ? (
              <p className={`form-status form-status--${submitState.type}`} role="status">
                {submitState.message}
              </p>
            ) : null}

            <p className="form-note">
              Η αποστολή γίνεται απευθείας μέσω EmailJS, χωρίς backend λειτουργικότητα.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}

export default ContactPage
