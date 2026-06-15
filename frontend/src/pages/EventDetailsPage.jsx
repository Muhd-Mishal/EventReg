import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

import { request } from '../api';
import demoEvents from '../data/demoEvents';
import { useAuth } from '../context/AuthContext';

function formatDate(value) {
  return new Date(value).toLocaleString();
}

function EventDetailsPage() {
  const { id } = useParams();
  const { isAuthenticated, token } = useAuth();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [usingDemoData, setUsingDemoData] = useState(false);

  useEffect(() => {
    let ignore = false;

    async function loadEvent() {
      try {
        setLoading(true);
        setError('');
        setUsingDemoData(false);
        const data = await request(`/events/${id}`);
        if (!ignore) {
          setEvent(data);
        }
      } catch (loadError) {
        if (!ignore) {
          const fallbackEvent = demoEvents.find((item) => String(item.id) === String(id));
          if (fallbackEvent) {
            setEvent(fallbackEvent);
            setUsingDemoData(true);
            setError('');
          } else {
            setError(loadError.message);
          }
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadEvent();
    return () => {
      ignore = true;
    };
  }, [id]);

  const handleRegister = async () => {
    try {
      setSubmitting(true);
      setError('');
      setSuccessMessage('');
      await request(`/events/${id}/register`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setSuccessMessage('You are registered for this event.');
      setEvent((current) =>
        current
          ? {
              ...current,
              is_registered: true,
              registrations_count: (current.registrations_count || 0) + 1,
            }
          : current,
      );
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <p className="status-card">Loading event details...</p>;
  }

  if (error && !event) {
    return <p className="error-banner">{error}</p>;
  }

  return (
    <section className="details-card">
      <div className="details-header">
        <div>
          <span className="eyebrow">Event Details</span>
          <h1>{event.title}</h1>
        </div>
        <span className="pill">{event.location}</span>
      </div>
      <p className="details-description">{event.description}</p>
      <div className="details-grid">
        <div>
          <strong>Date</strong>
          <p>{formatDate(event.date)}</p>
        </div>
        <div>
          <strong>Location</strong>
          <p>{event.location}</p>
        </div>
        <div>
          <strong>Registrations</strong>
          <p>{event.registrations_count}</p>
        </div>
      </div>

      {usingDemoData && (
        <p className="status-card">Showing demo event details because the API record was not found.</p>
      )}
      {successMessage && <p className="success-banner">{successMessage}</p>}
      {error && <p className="error-banner">{error}</p>}

      {!isAuthenticated ? (
        <p className="helper-text">
          <Link to="/login">Login</Link> to register for this event.
        </p>
      ) : (
        <button
          className="primary-button"
          type="button"
          onClick={handleRegister}
          disabled={usingDemoData || submitting || event.is_registered}
        >
          {usingDemoData
            ? 'Demo Event'
            : event.is_registered
              ? 'Already Registered'
              : submitting
                ? 'Registering...'
                : 'Register'}
        </button>
      )}
    </section>
  );
}

export default EventDetailsPage;
