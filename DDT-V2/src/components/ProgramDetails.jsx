import { useEffect, useRef } from 'react'

export const DETAILS_PANEL_ID = 'program-details'

/** Google Maps directions link for a street address. */
export function directionsUrl(address) {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`
}

function Tags({ items }) {
  return (
    <ul className="add-list-reset display-flex flex-wrap margin-0">
      {items.map((item) => (
        <li key={item} className="program-details__tag">
          {item}
        </li>
      ))}
    </ul>
  )
}

const splitList = (value) => value.split(/\s*[·,]\s*/).filter(Boolean)

/**
 * Full program details, shown in place of the map. Focus moves to the
 * heading on open; Escape, the close button, and "Back to results" all
 * call onClose, which returns focus to the "View details" button.
 */
export default function ProgramDetails({ program, onClose }) {
  const headingRef = useRef(null)

  useEffect(() => {
    headingRef.current?.focus()
  }, [program.id])

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') onClose()
  }

  return (
    <section
      id={DETAILS_PANEL_ID}
      className="program-details border-1px border-base-lighter padding-3"
      aria-labelledby="program-details-title"
      onKeyDown={handleKeyDown}
    >
      <div className="display-flex flex-justify flex-align-start">
        <h3
          id="program-details-title"
          ref={headingRef}
          tabIndex="-1"
          className="font-heading-md text-primary-darker margin-y-0"
        >
          {program.name}
        </h3>
        <button
          type="button"
          className="usa-button usa-button--unstyled program-details__close"
          aria-label="Close program details"
          onClick={onClose}
        >
          <span aria-hidden="true">&times;</span>
        </button>
      </div>

      <h4 className="font-heading-sm margin-top-3 margin-bottom-1">Location</h4>
      <p className="margin-y-05">{program.address}</p>
      <p className="margin-y-05">
        <a href={`tel:${program.phone.replace(/\D/g, '')}`}>{program.phone}</a>
      </p>
      <p className="margin-y-05">
        <a
          className="usa-link usa-link--external"
          href={directionsUrl(program.address)}
          target="_blank"
          rel="noreferrer"
        >
          Get directions<span className="usa-sr-only"> (opens in a new tab)</span>
        </a>
      </p>

      <h4 className="font-heading-sm margin-top-3 margin-bottom-1">
        Program details
      </h4>
      <p className="margin-top-0">{program.about}</p>

      <h5 className="font-heading-xs margin-top-2 margin-bottom-1">Delivery format</h5>
      <Tags items={splitList(program.modes)} />
      <h5 className="font-heading-xs margin-top-2 margin-bottom-1">Languages</h5>
      <Tags items={splitList(program.languages)} />
      <h5 className="font-heading-xs margin-top-2 margin-bottom-1">Support</h5>
      <Tags items={[program.support]} />
      <h5 className="font-heading-xs margin-top-2 margin-bottom-1">Coverage</h5>
      <Tags items={splitList(program.coverage)} />

      <h4 className="font-heading-sm margin-top-3 margin-bottom-1">
        Organization associated with this site
      </h4>
      <dl className="program-details__org margin-y-0">
        <dt>Organization name</dt>
        <dd>{program.organization.name}</dd>
        <dt>Phone</dt>
        <dd>{program.organization.phone}</dd>
      </dl>

      <div className="text-center margin-top-4">
        <button type="button" className="usa-button margin-right-0" onClick={onClose}>
          Back to results
        </button>
      </div>
    </section>
  )
}
