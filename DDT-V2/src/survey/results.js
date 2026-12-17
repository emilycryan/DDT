import { buildCtx } from './questions.js'

/**
 * Placeholder program inventory, from the deck's "Key Lifestyle Change
 * Interventions Supported" slide. Condition tags drive the filtering;
 * addresses and delivery modes are placeholders until the real
 * inventory exists.
 */
export const PROGRAMS = [
  {
    id: 'national_dpp',
    name: 'National Diabetes Prevention Program (National DPP)',
    division: 'Division of Diabetes Translation',
    conditions: ['prediabetes'],
    address: '240 SW Fowler Ave, Topeka, KS 66606',
    modes: 'In-person · Online (on demand) · Distance learning',
  },
  {
    id: 'dsmes',
    name: 'Diabetes Self-Management Education and Support (DSMES)',
    division: 'Division of Diabetes Translation',
    conditions: ['diabetes'],
    address: '8733 Highland Ave, Casper, WY 82609',
    modes: 'Distance learning (live)',
  },
  {
    id: 'cardiac_rehab',
    name: 'Cardiac Rehabilitation',
    division: 'Division for Heart Disease and Stroke Prevention',
    conditions: ['heart_disease'],
    address: '410 Harbor View Dr, Norfolk, VA 23510',
    modes: 'In-person',
  },
  {
    id: 'hha_bpsm',
    name: 'Healthy Heart Ambassador Blood Pressure Self-Monitoring Program',
    division: 'Division for Heart Disease and Stroke Prevention',
    conditions: ['high_bp', 'heart_disease'],
    address: '55 Community Way, Decatur, GA 30030',
    modes: 'In-person · Virtual (scheduled)',
  },
  {
    id: 'fhwp',
    name: 'Family Healthy Weight Programs',
    division: 'Division of Nutrition, Physical Activity, and Obesity',
    conditions: [],
    address: '1200 Family Cir, Columbus, OH 43215',
    modes: 'In-person · Group sessions',
  },
  {
    id: 'set',
    name: 'Supervised Exercise Therapy (SET)',
    division: 'Division of Nutrition, Physical Activity, and Obesity',
    conditions: ['heart_disease', 'pain'],
    address: '77 Motion Blvd, Mesa, AZ 85201',
    modes: 'In-person (supervised)',
  },
  {
    id: 'arthritis',
    name: 'Physical Activity and Self-Management Education Programs for Arthritis',
    division: 'Division of Population Health',
    conditions: ['arthritis', 'pain'],
    address: '310 Walk Ease Ln, Raleigh, NC 27601',
    modes: 'In-person · Online (on demand)',
  },
]

/** Placeholder featured resources, per the final-screen mockup. */
export const FEATURED_RESOURCES = [
  {
    tag: 'Video',
    title: 'Building Healthy Communities',
    description: 'Learn strategies to support healthy environments.',
  },
  {
    tag: 'Quiz',
    title: 'Know Your Blood Pressure',
    description: 'Take a quiz on physical activity guidelines.',
  },
  {
    tag: 'Tips',
    title: 'One Step at a Time!',
    description: 'Tips for getting strong and agile.',
  },
  {
    tag: 'Training',
    title: 'Chronic Disease 101',
    description: 'Explore self-paced training modules.',
  },
  {
    tag: 'Fact sheet',
    title: 'Healthy Eating Tips',
    description: 'Simple steps for better nutrition.',
  },
]

export const LANGUAGE_FILTER_OPTIONS = [
  'English',
  'Spanish',
  'Chinese / Simplified Mandarin',
  'Tagalog / Filipino',
  'Vietnamese',
  'Arabic',
  'French',
  'Korean',
  'Portuguese',
  'Hindi',
]

export const COVERAGE_FILTER_OPTIONS = [
  'Private insurance',
  'Medicare',
  'Medicaid',
  'Free',
  'Self-pay',
]

const CONDITION_LABELS = {
  prediabetes: 'prediabetes or type 2 diabetes risk',
  diabetes: 'diabetes',
  heart_disease: 'heart disease',
  high_bp: 'high blood pressure',
  arthritis: 'arthritis',
  pain: 'long-term pain',
}

const FORMAT_LABELS = {
  in_person: 'in-person',
  virtual: 'live virtual (scheduled sessions)',
  online: 'online (on demand)',
}

/** Compute everything the final screen shows, from the in-memory answers. */
export function getResults(answers) {
  const ctx = buildCtx(answers)
  const { stream, isCaregiver, rName, pName } = ctx
  const browsing = stream === 'browse'

  const conditions = (answers.health_condition || []).filter(
    (c) => c !== 'not_sure',
  )
  // first selected condition drives the headline personalization
  const focusLabel =
    conditions.length > 0 ? CONDITION_LABELS[conditions[0]] : null

  /* --- greeting + intro message (focus is bolded by the page) --- */
  const greeting = browsing
    ? 'Welcome!'
    : rName
      ? `Thanks, ${rName}!`
      : 'Thank you!'
  const closing =
    '\u2009You don\u2019t have to be perfect or change everything at once \u2014 choose a program that feels manageable, start small, and build confidence one step at a time.'

  let messagePre = ''
  let focus = null
  let messagePost = ''
  if (browsing) {
    messagePre = `Taking the first step to explore health programs is already a strong move toward protecting your health.${closing}`
  } else if (isCaregiver) {
    const who = pName || 'the person you care for'
    if (focusLabel) {
      messagePre = 'Taking the first step to explore a '
      focus = focusLabel
      messagePost = ` program for ${who} is already a strong move toward protecting their health.${closing}`
    } else {
      messagePre = `Taking the first step to explore health programs for ${who} is already a strong move toward protecting their health.${closing}`
    }
  } else if (focusLabel) {
    messagePre = 'Taking the first step to explore a '
    focus = focusLabel
    messagePost = ` program is already a strong move toward protecting your health.${closing}`
  } else {
    messagePre = `Taking the first step to explore health programs is already a strong move toward protecting your health.${closing}`
  }

  /* --- "Find a Program Near You" matched line --- */
  const formatList = (answers.format || [])
    .filter((f) => FORMAT_LABELS[f])
    .map((f) => FORMAT_LABELS[f])
  let matchedLine
  if (browsing) {
    matchedLine =
      'Showing all programs. Answer a few questions anytime to get recommendations matched to you.'
  } else {
    const matchedTo =
      conditions.length > 0
        ? conditions.map((c) => CONDITION_LABELS[c]).join(' and ')
        : 'your needs'
    matchedLine = `Based on your answers, matched to ${matchedTo}${
      formatList.length > 0 ? ` \u2014 ${formatList.join(', ')}` : ''
    }.`
  }

  /* --- locator filter prefills --- */
  const loc = answers.location || {}
  const languages = answers.language || []
  const prefill = {
    location: loc.zip || loc.state || '',
    language:
      languages.find((l) => LANGUAGE_FILTER_OPTIONS.includes(l)) || 'English',
    coverage: 'Private insurance',
  }

  /* --- program filtering ---
     Filter by condition only when conditions are defined (per deck:
     "Not sure" must not filter the locator). */
  let programs = PROGRAMS
  if (!browsing && conditions.length > 0) {
    const matched = PROGRAMS.filter((p) =>
      p.conditions.some((c) => conditions.includes(c)),
    )
    if (matched.length > 0) programs = matched
  }

  return {
    browsing,
    greeting,
    messagePre,
    focus,
    messagePost,
    matchedLine,
    prefill,
    programs,
  }
}
