import { Link } from 'react-router-dom';

function formatDate(value) {
  return new Date(value).toLocaleString();
}

function EventCard({ event }) {
  return (
    <article className="event-card">
      <div className="event-card-header">
        <span className="eyebrow">Upcoming Event</span>
        <span className="pill">{event.location}</span>
      </div>
      <div className="event-card-body">
        <h3>{event.title}</h3>
        <p>{event.description}</p>
      </div>
      <div className="event-meta">
        <span>{formatDate(event.date)}</span>
        <span>{event.registrations_count} registered</span>
      </div>
      <Link className="primary-button event-card-action" to={`/events/${event.id}`}>
        View Details
      </Link>
    </article>
  );
}

export default EventCard;
