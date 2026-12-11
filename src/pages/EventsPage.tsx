import { useState } from 'react';
import { content } from '../content/content';
import '../styles/events.css';

type View = 'events' | 'leadership';

export default function EventsPage() {
  const { events } = content;
  const [view, setView] = useState<View>('events');

  // Content heading is stored on three lines; flatten it into one short line
  // so the header stays compact and the whole page fits in a single frame.
  const heading = events.heading.replace(/\s*\n\s*/g, ' ');

  return (
    <div className="events-page section-wrap">
      <header className="events-head" data-reveal>
        <p className="events-head__meta">
          <span className="meta-tag">{events.index}</span>
          <span className="meta-tag">{events.eyebrow}</span>
        </p>
        <h1 className="events-head__title display-heading">{heading}</h1>
      </header>

      <div className="events-tabs" role="group" aria-label="Events and leadership views">
        <button
          className="events-tab"
          type="button"
          aria-pressed={view === 'events'}
          aria-controls="events-view"
          onClick={() => setView('events')}
        >
          EVENTS
        </button>
        <button
          className="events-tab"
          type="button"
          aria-pressed={view === 'leadership'}
          aria-controls="leadership-view"
          onClick={() => setView('leadership')}
        >
          LEADERSHIP
        </button>
      </div>

      <section
        className="events-view"
        id="events-view"
        role="region"
        aria-label={events.eventsLabel}
        hidden={view !== 'events'}
      >
        <ul className="events-grid">
          {events.organized.map((event, i) => (
            <li className="events-card" id={event.id} key={event.id}>
              <div className="events-card__top">
                <span className="events-card__num" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="events-card__type">{event.type}</span>
              </div>

              <h2 className="events-card__name">{event.name}</h2>

              <p className="events-card__meta">
                <span>{event.date}</span>
                <span>{event.scale}</span>
              </p>

              <p className="events-card__highlight">{event.description}</p>

              <dl className="events-card__metrics">
                {event.metrics.map((metric) => (
                  <div className="events-card__metric" key={metric.label}>
                    <dt>{metric.label}</dt>
                    <dd>{metric.value}</dd>
                  </div>
                ))}
              </dl>

              <p className="events-card__contribution">
                <span>CONTRIBUTION</span>
                {event.contribution}
              </p>
            </li>
          ))}
        </ul>

        <p className="events-note">
          <span>NOTE</span>
          {events.note}
        </p>
      </section>

      <section
        className="events-view"
        id="leadership-view"
        role="region"
        aria-label={events.rolesLabel}
        hidden={view !== 'leadership'}
      >
        <ol className="roles-list">
          {events.roles.map((role) => (
            <li className="role-row" data-kind={role.kind} key={`${role.title}-${role.organization}`}>
              <span className="role-row__kind">{role.kind}</span>
              <div className="role-row__main">
                <h2 className="role-row__title">{role.title}</h2>
                <span className="role-row__org">{role.organization}</span>
              </div>
              <span className="role-row__period">{role.period}</span>
              <p className="role-row__desc">{role.description}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
