import { Link } from 'react-router-dom'
import SectionHeading from './SectionHeading'

function ActivityDetails({ activity }) {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="page-hero__panel">
            <div className="page-hero__grid">
              <div>
                <span className="eyebrow">{activity.icon}</span>
                <h1>{activity.title}</h1>
                <p>{activity.heroText}</p>

                <div className="page-hero__meta">
                  <span className="tag">{activity.difficulty}</span>
                  <span className="tag">{activity.duration}</span>
                  <span className="tag">{activity.routeLabel}</span>
                </div>
              </div>

              <aside className="page-hero__aside">
                <h3>Γιατί αξίζει</h3>
                <p>{activity.details}</p>

                <div className="page-hero__stats">
                  <div className="stat-pill">
                    <strong>Επίπεδο</strong>
                    <span>{activity.difficulty}</span>
                  </div>
                  <div className="stat-pill">
                    <strong>Διάρκεια</strong>
                    <span>{activity.duration}</span>
                  </div>
                  <div className="stat-pill">
                    <strong>Ιδανικό για</strong>
                    <span>{activity.audience}</span>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container activity-layout">
          <div>
            <SectionHeading
              eyebrow="Λεπτομέρειες δραστηριότητας"
              title={`Η εμπειρία ${activity.shortTitle.toLowerCase()}`}
              description={activity.summary}
            />

            <div className="info-grid">
              <article className="info-card">
                <h3>Περιγραφή</h3>
                <p>{activity.details}</p>
              </article>
              <article className="info-card">
                <h3>Τι να φέρετε</h3>
                <ul className="activity-list">
                  {activity.bring.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            </div>
          </div>

          <aside className="info-card">
            <h3>Γρήγορη σύνοψη</h3>
            <dl>
              <div>
                <dt>Δυσκολία</dt>
                <dd>{activity.difficulty}</dd>
              </div>
              <div>
                <dt>Διάρκεια</dt>
                <dd>{activity.duration}</dd>
              </div>
              <div>
                <dt>Σε ποιους ταιριάζει</dt>
                <dd>{activity.audience}</dd>
              </div>
              <div>
                <dt>Ξεχωρίζει για</dt>
                <dd>{activity.highlight}</dd>
              </div>
            </dl>

            <div className="button-row" style={{ marginTop: '1.5rem' }}>
              <Link className="btn btn-primary" to="/epikoinonia">
                Δήλωση ενδιαφέροντος
              </Link>
              <Link className="btn btn-secondary" to="/">
                Επιστροφή στην αρχική
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}

export default ActivityDetails
