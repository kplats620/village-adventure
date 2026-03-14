import { Link } from 'react-router-dom'

function ActivityCard({ activity }) {
  return (
    <article className="activity-card card">
      <span className="eyebrow">{activity.icon}</span>
      <h3>{activity.title}</h3>
      <p>{activity.summary}</p>

      <div className="activity-card__meta">
        <span className="tag">{activity.difficulty}</span>
        <span className="tag">{activity.duration}</span>
      </div>

      <div className="activity-card__footer">
        <span>{activity.highlight}</span>
        <Link className="activity-card__link" to={`/${activity.slug}`}>
          Δείτε λεπτομέρειες
        </Link>
      </div>
    </article>
  )
}

export default ActivityCard
