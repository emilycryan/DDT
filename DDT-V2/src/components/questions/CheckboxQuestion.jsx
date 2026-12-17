import { useState } from 'react'

/**
 * Multi-select (Q05, Q06, Q08, Q12, Q13a, Q13b). Options flagged
 * `other: true` reveal a free-text field; its text is stored under
 * answers.<questionId>_other.
 */
export default function CheckboxQuestion({ question, options, initial, initialOther, onAnswer }) {
  const [selected, setSelected] = useState(initial ?? [])
  const [otherText, setOtherText] = useState(initialOther ?? '')

  const exclusiveValues = options.filter((o) => o.exclusive).map((o) => o.value)

  function toggle(value) {
    setSelected((prev) => {
      if (prev.includes(value)) {
        return prev.filter((v) => v !== value)
      }
      // an exclusive option (e.g. "I prefer not to answer") wipes out
      // every other selection; picking anything else unchecks it
      if (exclusiveValues.includes(value)) {
        setOtherText('')
        return [value]
      }
      return [...prev.filter((v) => !exclusiveValues.includes(v)), value]
    })
  }

  const otherSelected = options.some(
    (o) => o.other && selected.includes(o.value),
  )

  function submit(event) {
    event.preventDefault()
    if (selected.length === 0) return
    const extra = otherSelected
      ? { [`${question.id}_other`]: otherText.trim() }
      : {}
    onAnswer(selected, extra)
  }

  return (
    <form className="usa-form maxw-tablet" onSubmit={submit}>
      <fieldset className="usa-fieldset">
        {options.map((option, index) => (
          <div key={option.value}>
            {option.group && option.group !== options[index - 1]?.group && (
              <h2 className="font-heading-sm text-ink margin-top-3 margin-bottom-1">
                {option.group}
              </h2>
            )}
            <div className="usa-checkbox">
              <input
                className="usa-checkbox__input usa-checkbox__input--tile"
                id={`${question.id}-${option.value}`}
                type="checkbox"
                name={question.id}
                value={option.value}
                checked={selected.includes(option.value)}
                onChange={() => toggle(option.value)}
              />
              <label
                className="usa-checkbox__label"
                htmlFor={`${question.id}-${option.value}`}
              >
                {option.label}
              </label>
            </div>
            {option.other && selected.includes(option.value) && (
              <div className="margin-left-4 margin-top-1">
                <label
                  className="usa-sr-only"
                  htmlFor={`${question.id}-other-text`}
                >
                  Please describe
                </label>
                <input
                  className="usa-input"
                  id={`${question.id}-other-text`}
                  type="text"
                  value={otherText}
                  onChange={(event) => setOtherText(event.target.value)}
                />
              </div>
            )}
          </div>
        ))}
      </fieldset>
      <button
        type="submit"
        className="usa-button margin-top-3"
        disabled={selected.length === 0}
      >
        Next
      </button>
    </form>
  )
}
