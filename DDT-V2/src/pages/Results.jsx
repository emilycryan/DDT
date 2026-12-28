import { useRef, useState } from 'react'
import { useSurvey } from '../context/SurveyContext.jsx'
import {
  getResults,
  FEATURED_RESOURCES,
  LANGUAGE_FILTER_OPTIONS,
  COVERAGE_FILTER_OPTIONS,
} from '../survey/results.js'
import resultsPeople from '../assets/results-people.webp'
import locatorMap from '../assets/locator-map.jpg'
import formatIcon from '@uswds/uswds/img/usa-icons/location_city.svg'
import languageIcon from '@uswds/uswds/img/usa-icons/language.svg'
import supportIcon from '@uswds/uswds/img/usa-icons/groups.svg'
import coverageIcon from '@uswds/uswds/img/usa-icons/medical_services.svg'
import ProgramDetails, {
  DETAILS_PANEL_ID,
  directionsUrl,
} from '../components/ProgramDetails.jsx'

export default function Results() {
  const { answers, restart, resultsOrigin, backToSurvey } = useSurvey()
  const results = getResults(answers)
  const [selectedId, setSelectedId] = useState(null)
  const detailButtons = useRef({})
  const selectedProgram = results.programs.find((p) => p.id === selectedId)

  const toggleDetails = (id) => {
    if (selectedId === id) closeDetails()
    else setSelectedId(id)
  }

  // Return focus to the "View details" button that opened the panel.
  const closeDetails = () => {
    const opener = detailButtons.current[selectedId]
    setSelectedId(null)
    opener?.focus()
  }

  return (
    <main id="main-content">
      {/* Greeting + "not sure where to start" card */}
      <section className="usa-section padding-bottom-2">
        <div className="grid-container">
          <div className="grid-row grid-gap-4">
            <div className="tablet:grid-col-7">
              <h1 className="font-heading-2xl text-primary-darker margin-top-0">
                {results.greeting}
              </h1>
              {results.paragraphs.map((para, index) => (
                <p
                  key={index}
                  className={`${index === 0 ? 'font-body-lg' : 'font-body-md'} line-height-body-5`}
                >
                  {para.pre}
                  {para.focus && <strong>{para.focus}</strong>}
                  {para.post}
                </p>
              ))}
            </div>
            <div className="tablet:grid-col-5 margin-top-2 tablet:margin-top-0 display-flex flex-align-end flex-justify-end">
              <img
                src={resultsPeople}
                alt=""
                className="results-hero__img"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured resources (placeholder content) */}
      <section className="padding-bottom-4">
        <div className="grid-container">
          <p className="font-mono-3xs text-base text-uppercase margin-bottom-1">
            Featured resources
          </p>
          <div className="grid-row grid-gap-2">
            {FEATURED_RESOURCES.map((resource) => (
              <div
                key={resource.title}
                className="grid-col-6 tablet:grid-col margin-bottom-2"
              >
                <div className="border-1px border-base-lighter padding-2 height-full">
                  <span className="usa-tag bg-primary-lighter text-primary-darker">
                    {resource.tag}
                  </span>
                  <h3 className="font-heading-xs margin-top-1 margin-bottom-05">
                    {resource.title}
                  </h3>
                  <p className="font-body-3xs text-base margin-y-0">
                    {resource.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Find a Program Near You */}
      <section className="padding-bottom-4">
        <div className="grid-container">
          <div className="border-1px border-base-lighter padding-3">
            <h2 className="font-heading-lg text-primary-darker margin-top-0 margin-bottom-05">
              Find a Program Near You
            </h2>
            <p className="text-base margin-top-0">{results.matchedLine}</p>

            <div className="grid-row grid-gap-2">
              <div className="tablet:grid-col-4">
                <label className="usa-label margin-top-0" htmlFor="filter-location">
                  State / ZIP
                </label>
                <input
                  className="usa-input"
                  id="filter-location"
                  type="text"
                  defaultValue={results.prefill.location}
                />
              </div>
              <div className="tablet:grid-col-4">
                <label className="usa-label margin-top-0" htmlFor="filter-language">
                  Language
                </label>
                <select
                  className="usa-select"
                  id="filter-language"
                  defaultValue={results.prefill.language}
                >
                  {LANGUAGE_FILTER_OPTIONS.map((lang) => (
                    <option key={lang} value={lang}>
                      {lang}
                    </option>
                  ))}
                </select>
              </div>
              <div className="tablet:grid-col-4">
                <label className="usa-label margin-top-0" htmlFor="filter-coverage">
                  Coverage
                </label>
                <select
                  className="usa-select"
                  id="filter-coverage"
                  defaultValue={results.prefill.coverage}
                >
                  {COVERAGE_FILTER_OPTIONS.map((coverage) => (
                    <option key={coverage} value={coverage}>
                      {coverage}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid-row grid-gap-2 margin-top-3">
              <div className="tablet:grid-col-6">
                <div className="results-list" tabIndex="0" aria-label="Program results">
                {results.programs.map((program) => {
                  const isSelected = program.id === selectedId
                  return (
                  <div
                    key={program.id}
                    className={`padding-2 margin-bottom-2 ${
                      isSelected ? 'border-2px border-primary' : 'border-1px border-base-lighter'
                    }`}
                  >
                    <h3 className="font-heading-xs margin-y-0">{program.name}</h3>
                    <p className="font-body-3xs text-base margin-y-05">
                      {program.address}
                    </p>
                    {[
                      { icon: formatIcon, sr: 'Format', label: program.modes },
                      { icon: languageIcon, sr: 'Languages offered', label: program.languages },
                      { icon: supportIcon, sr: 'Support', label: program.support },
                      { icon: coverageIcon, sr: 'Coverage', label: program.coverage },
                    ].map((attribute) => (
                      <p
                        key={attribute.sr}
                        className="font-body-3xs text-base margin-y-05 display-flex flex-align-center"
                      >
                        <img
                          src={attribute.icon}
                          alt=""
                          width="14"
                          height="14"
                          className="margin-right-05"
                        />
                        <span className="usa-sr-only">{attribute.sr}: </span>
                        {attribute.label}
                      </p>
                    ))}
                    <p className="font-body-2xs margin-y-0">
                      <button
                        type="button"
                        className="usa-button usa-button--unstyled font-body-2xs"
                        aria-expanded={isSelected}
                        aria-controls={isSelected ? DETAILS_PANEL_ID : undefined}
                        ref={(el) => {
                          detailButtons.current[program.id] = el
                        }}
                        onClick={() => toggleDetails(program.id)}
                      >
                        {isSelected ? 'Hide details' : 'View details'}
                        <span className="usa-sr-only"> for {program.name}</span>
                      </button>
                      <span className="text-base margin-x-1">·</span>
                      <a
                        className="usa-link usa-link--external"
                        href={directionsUrl(program.address)}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Directions
                        <span className="usa-sr-only">
                          {' '}to {program.name} (opens in a new tab)
                        </span>
                      </a>
                    </p>
                  </div>
                  )
                })}
                </div>
              </div>
              <div className="tablet:grid-col-6">
                {selectedProgram ? (
                  <ProgramDetails program={selectedProgram} onClose={closeDetails} />
                ) : (
                  <img
                    src={locatorMap}
                    alt="Map showing nearby program locations (placeholder)"
                    className="results-map__img border-1px border-base-lighter"
                  />
                )}
              </div>
            </div>
          </div>

          <div className="usa-alert usa-alert--info usa-alert--slim margin-top-4">
            <div className="usa-alert__body">
              <p className="usa-alert__text">
                Prototype: featured resources, filters, program listings, and
                the map are placeholders. The real program inventory and
                locator come later.
              </p>
            </div>
          </div>

          <button
            type="button"
            className="usa-button usa-button--outline margin-top-4"
            onClick={restart}
          >
            Start over
          </button>

          {resultsOrigin === 'survey' && (
            <button
              type="button"
              className="usa-button usa-button--unstyled display-block margin-top-4"
              onClick={backToSurvey}
            >
              &larr; Back
            </button>
          )}
        </div>
      </section>
    </main>
  )
}
