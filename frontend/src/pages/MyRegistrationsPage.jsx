import { useEffect, useState } from 'react';

import { request } from '../api';
import { useAuth } from '../context/AuthContext';

function formatDate(value) {
  return new Date(value).toLocaleString();
}

function MyRegistrationsPage() {
  const { token } = useAuth();
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let ignore = false;

    async function loadRegistrations() {
      try {
        setLoading(true);
        setError('');
        const data = await request('/my-registrations', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        if (!ignore) {
          setRegistrations(data.results || []);
        }
      } catch (loadError) {
        if (!ignore) {
          setError(loadError.message);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadRegistrations();
    return () => {
      ignore = true;
    };
  }, [token]);

  if (loading) {
    return <p className="status-card">Loading your registrations...</p>;
  }

  if (error) {
    return <p className="error-banner">{error}</p>;
  }

  return (
    <section className="stack-lg">
      <div className="page-hero compact">
        <div>
          <span className="eyebrow">My Events</span>
          <h1>Your registrations in one place.</h1>
        </div>
      </div>

      {!registrations.length ? (
        <p className="status-card">You have not registered for any events yet.</p>
      ) : (
        <div className="registration-list">
          {registrations.map((registration) => (
            <article className="registration-card" key={registration.id}>
              <h3>{registration.event.title}</h3>
              <p>{registration.event.description}</p>
              <div className="event-meta">
                <span>{formatDate(registration.event.date)}</span>
                <span>{registration.event.location}</span>
              </div>
              <small>Registered on {formatDate(registration.registered_at)}</small>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default MyRegistrationsPage;
