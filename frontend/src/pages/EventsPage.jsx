import { useEffect, useState } from 'react';

import { request } from '../api';
import EventCard from '../components/EventCard';
import Pagination from '../components/Pagination';
import demoEvents from '../data/demoEvents';

const PAGE_SIZE = 3;

function getDemoResults(searchTerm, currentPage) {
  const normalizedSearch = searchTerm.trim().toLowerCase();
  const filteredEvents = demoEvents.filter((event) => {
    if (!normalizedSearch) {
      return true;
    }

    return [event.title, event.description, event.location].some((value) =>
      value.toLowerCase().includes(normalizedSearch),
    );
  });

  const startIndex = (currentPage - 1) * PAGE_SIZE;

  return {
    count: filteredEvents.length,
    results: filteredEvents.slice(startIndex, startIndex + PAGE_SIZE),
    next: startIndex + PAGE_SIZE < filteredEvents.length ? currentPage + 1 : null,
    previous: currentPage > 1 ? currentPage - 1 : null,
  };
}

function EventsPage() {
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ count: 0, next: null, previous: null });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [usingDemoData, setUsingDemoData] = useState(false);

  useEffect(() => {
    let ignore = false;

    async function loadEvents() {
      try {
        setLoading(true);
        setError('');
        setUsingDemoData(false);
        const params = new URLSearchParams({ page: String(page) });
        if (search.trim()) {
          params.set('search', search.trim());
        }
        const data = await request(`/events?${params.toString()}`);
        if (!ignore) {
          setEvents(data.results.slice(0, PAGE_SIZE));
          setPagination({
            count: data.count,
            next: data.next,
            previous: data.previous,
          });
        }
      } catch (loadError) {
        if (!ignore) {
          const fallback = getDemoResults(search, page);
          setEvents(fallback.results);
          setPagination({
            count: fallback.count,
            next: fallback.next,
            previous: fallback.previous,
          });
          setUsingDemoData(true);
          setError('');
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadEvents();
    return () => {
      ignore = true;
    };
  }, [page, search]);

  const totalPages = Math.max(1, Math.ceil(pagination.count / PAGE_SIZE));

  return (
    <section className="stack-lg">
      <div className="search-panel">
        <label className="search-box top-search" htmlFor="search">
          <span className="search-label">Search events</span>
          <input
            id="search"
            type="search"
            placeholder="Search by title, location, or keyword"
            value={search}
            onChange={(event) => {
              setPage(1);
              setSearch(event.target.value);
            }}
          />
        </label>
      </div>

      <div className="page-hero compact hero-tight">
        <div>
          <span className="eyebrow">Discover</span>
          <h1>Find your next event, workshop, or community meetup.</h1>
        </div>
      </div>

      {usingDemoData && <p className="status-card">Showing demo events for testing.</p>}
      {error && <p className="error-banner">{error}</p>}
      {loading ? <p className="status-card">Loading events...</p> : null}

      {!loading && !events.length ? (
        <p className="status-card">No events found. Try another search term.</p>
      ) : null}

      <div className="event-grid">
        {events.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>

      <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
    </section>
  );
}

export default EventsPage;
