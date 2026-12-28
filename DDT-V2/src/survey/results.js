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
    languages: 'English, Spanish',
    support: 'Companion welcome',
    coverage: 'Medicare · Medicaid · Private insurance',
    phone: '(785) 555-0142',
    about:
      'A year-long lifestyle change program that helps people with prediabetes eat healthier, add physical activity, and manage stress.',
    organization: { name: 'Topeka Community Health Partners', phone: '(785) 555-0100' },
  },
  {
    id: 'dsmes',
    name: 'Diabetes Self-Management Education and Support (DSMES)',
    division: 'Division of Diabetes Translation',
    conditions: ['diabetes'],
    address: '8733 Highland Ave, Casper, WY 82609',
    modes: 'Distance learning (live)',
    languages: 'English',
    support: 'Individual only',
    coverage: 'Medicare · Private insurance',
    phone: '(307) 555-0187',
    about:
      'Live sessions with a diabetes educator covering blood sugar monitoring, healthy eating, medications, and day-to-day self-care.',
    organization: { name: 'Wyoming Diabetes Education Network', phone: '(307) 555-0160' },
  },
  {
    id: 'cardiac_rehab',
    name: 'Cardiac Rehabilitation',
    division: 'Division for Heart Disease and Stroke Prevention',
    conditions: ['heart_disease'],
    address: '410 Harbor View Dr, Norfolk, VA 23510',
    modes: 'In-person',
    languages: 'English, Spanish',
    support: 'Companion welcome',
    coverage: 'Medicare · Medicaid',
    phone: '(757) 555-0123',
    about:
      'A medically supervised program to help you recover after a heart attack, heart surgery, or other heart condition.',
    organization: { name: 'Harbor View Heart Center', phone: '(757) 555-0110' },
  },
  {
    id: 'hha_bpsm',
    name: 'Healthy Heart Ambassador Blood Pressure Self-Monitoring Program',
    division: 'Division for Heart Disease and Stroke Prevention',
    conditions: ['high_bp', 'heart_disease'],
    address: '55 Community Way, Decatur, GA 30030',
    modes: 'In-person · Virtual (scheduled)',
    languages: 'English, Spanish, Vietnamese',
    support: 'Companion welcome',
    coverage: 'Free',
    phone: '(404) 555-0175',
    about:
      'Trained ambassadors teach you to check your blood pressure at home, track readings, and share them with your care team.',
    organization: { name: 'Decatur Community Wellness Coalition', phone: '(404) 555-0150' },
  },
  {
    id: 'fhwp',
    name: 'Family Healthy Weight Programs',
    division: 'Division of Nutrition, Physical Activity, and Obesity',
    conditions: [],
    address: '1200 Family Cir, Columbus, OH 43215',
    modes: 'In-person · Group sessions',
    languages: 'English, Spanish',
    support: 'Family program — companion required for minors',
    coverage: 'Medicaid · Free',
    phone: '(614) 555-0139',
    about:
      'Family-centered sessions that help children and caregivers build healthy eating and activity habits together.',
    organization: { name: 'Columbus Family Health Collaborative', phone: '(614) 555-0120' },
  },
  {
    id: 'set',
    name: 'Supervised Exercise Therapy (SET)',
    division: 'Division of Nutrition, Physical Activity, and Obesity',
    conditions: ['heart_disease', 'pain'],
    address: '77 Motion Blvd, Mesa, AZ 85201',
    modes: 'In-person (supervised)',
    languages: 'English',
    support: 'Individual only',
    coverage: 'Medicare · Private insurance',
    phone: '(480) 555-0164',
    about:
      'Supervised walking and exercise sessions that improve circulation and reduce leg pain from peripheral artery disease.',
    organization: { name: 'Mesa Vascular & Rehab Clinic', phone: '(480) 555-0140' },
  },
  {
    id: 'arthritis',
    name: 'Physical Activity and Self-Management Education Programs for Arthritis',
    division: 'Division of Population Health',
    conditions: ['arthritis', 'pain'],
    address: '310 Walk Ease Ln, Raleigh, NC 27601',
    modes: 'In-person · Online (on demand)',
    languages: 'English, Spanish',
    support: 'Companion welcome',
    coverage: 'Free · Self-pay',
    phone: '(919) 555-0158',
    about:
      'Evidence-based classes that help people with arthritis move more, manage pain, and stay active safely.',
    organization: { name: 'Triangle Arthritis Wellness Alliance', phone: '(919) 555-0130' },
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

  /* --- greeting + personalized message (per content formula):
     restate concerns + motivation, restate readiness (encourage high,
     reassure low), acknowledge barriers, point to the resources and
     programs below. Ready-now users skip Q08-Q12, so motivation and
     barrier sentences drop out gracefully. --- */
  const greeting = browsing
    ? 'Program Locator'
    : rName
      ? `Thanks, ${rName}!`
      : 'Thank you!'

  let paragraphs
  if (browsing) {
    paragraphs = [
      {
        pre: 'Taking the first step to explore health programs is already a strong move toward protecting your health. You don\u2019t have to be perfect or change everything at once \u2014 choose a program that feels manageable, start small, and build confidence one step at a time.',
      },
    ]
  } else {
    paragraphs = buildSurveyParagraphs(answers, ctx, conditions, focusLabel)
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
    paragraphs,
    matchedLine,
    prefill,
    programs,
  }
}

/* ---------- personalized message helpers ---------- */

function joinList(items) {
  if (items.length <= 1) return items[0] || ''
  if (items.length === 2) return `${items[0]} and ${items[1]}`
  return `${items.slice(0, -1).join(', ')}, and ${items[items.length - 1]}`
}

const MOTIVATION_PHRASES = {
  self: {
    provider: 'a recommendation from your health care provider',
    diagnosis: 'a recent diagnosis or test result',
    changes: 'noticing changes in how you feel',
    feel_better: 'wanting to feel better and have more energy',
    activities: 'wanting to keep doing the activities you enjoy',
    lower_risk: 'wanting to lower your chances of future health problems',
    be_there: 'wanting to be there for the people who matter to you',
    someone_close: 'seeing someone close to you experience a health problem',
    encouraged: 'encouragement from a friend or family member',
    support_changes: 'wanting support with changes you\u2019ve been trying to make',
  },
  caregiver: {
    provider: 'a recommendation from their health care provider',
    diagnosis: 'a recent diagnosis or test result',
    changes: 'noticing changes in how they feel',
    feel_better: 'wanting to feel better and have more energy',
    activities: 'wanting to keep doing the activities they enjoy',
    lower_risk: 'wanting to lower their chances of future health problems',
    be_there: 'wanting to be there for the people who matter to them',
    someone_close: 'seeing someone close to them experience a health problem',
    encouraged: 'encouragement from a friend or family member',
    support_changes: 'wanting support with changes they\u2019ve been trying to make',
  },
}

const READINESS_SENTENCES = {
  self: {
    ready_now:
      'You\u2019re ready to start now \u2014 that\u2019s a great place to be, and we\u2019re here to help you take that step.',
    few_months:
      'You\u2019d like to start in the next few months \u2014 that\u2019s great momentum, and this is a good time to find the right fit.',
    interested_unsure:
      'You\u2019re interested but not sure when you\u2019d like to start \u2014 that\u2019s completely okay. You can enroll in a program whenever the time feels right.',
    exploring:
      'You\u2019re exploring your options, and that\u2019s a great first step. There\u2019s no deadline \u2014 you can enroll whenever the time feels right.',
    not_interested:
      'You\u2019re not interested in starting a program right now, and that\u2019s okay \u2014 these options will be here whenever the time feels right.',
  },
  caregiver: {
    ready_now:
      'They\u2019re ready to start now \u2014 that\u2019s a great place to be, and we\u2019re here to help with that step.',
    few_months:
      'They\u2019d like to start in the next few months \u2014 that\u2019s great momentum, and this is a good time to find the right fit.',
    interested_unsure:
      'They\u2019re interested but not sure when to start \u2014 that\u2019s completely okay. They can enroll in a program whenever the time feels right.',
    exploring:
      'They\u2019re exploring their options, and that\u2019s a great first step. There\u2019s no deadline \u2014 they can enroll whenever the time feels right.',
    not_interested:
      'They\u2019re not interested in starting a program right now, and that\u2019s okay \u2014 these options will be here whenever the time feels right.',
    not_sure:
      'It\u2019s okay not to be sure how they feel about starting \u2014 the options below will be here whenever they\u2019re ready.',
  },
}

const BARRIER_PHRASES = {
  fees: 'program costs',
  expenses: 'other expenses',
  time: 'finding time',
  transportation: 'transportation',
  caregiving: 'caregiving responsibilities',
  work: 'work responsibilities',
  symptoms: 'health symptoms',
  energy: 'limited energy',
  stress: 'stress',
  life: 'a busy life',
  online_tools: 'using online tools',
  expectations: 'not knowing what to expect',
  usefulness: 'uncertainty about whether a program would help',
  independent: 'preferring to work on goals independently',
  groups: 'not enjoying group activities',
  lack_support: 'limited support from others',
}

function buildSurveyParagraphs(answers, ctx, conditions, focusLabel) {
  const { isCaregiver, pName } = ctx
  const voice = isCaregiver ? 'caregiver' : 'self'
  const who = pName || 'the person you care for'

  /* P1 — restate concerns + motivation */
  const conditionText =
    conditions.length > 0
      ? joinList(conditions.map((c) => CONDITION_LABELS[c]))
      : null
  const p1 = {}
  if (conditionText) {
    p1.pre = 'Taking this step to find support with '
    p1.focus = conditionText
    p1.post = isCaregiver
      ? ` for ${who} is already a strong move toward protecting their health.`
      : ' is already a strong move toward protecting your health.'
  } else {
    p1.pre = isCaregiver
      ? `Taking this step to explore health options for ${who} is already a strong move toward protecting their health.`
      : 'Taking this step to explore your health options is already a strong move toward protecting your health.'
    p1.post = ''
  }
  const motivationPhrases = (answers.motivation || [])
    .map((value) =>
      value === 'other' && answers.motivation_other
        ? answers.motivation_other
        : MOTIVATION_PHRASES[voice][value],
    )
    .filter(Boolean)
    .slice(0, 2)
  if (motivationPhrases.length > 0) {
    p1.post += isCaregiver
      ? ` It sounds like ${joinList(motivationPhrases)} prompted this search.`
      : ` It sounds like ${joinList(motivationPhrases)} brought you here today.`
  }

  /* P2 — readiness (encourage or reassure) + barriers */
  const sentences = []
  const readiness = READINESS_SENTENCES[voice][answers.readiness]
  if (readiness) sentences.push(readiness)
  const barrierPhrases = (answers.barriers || [])
    .map((value) => BARRIER_PHRASES[value])
    .filter(Boolean)
    .slice(0, 3)
  if (barrierPhrases.length > 0) {
    sentences.push(
      isCaregiver
        ? `Things like ${joinList(barrierPhrases)} can make taking part harder \u2014 keep them in mind as you compare programs, since many offer flexible options.`
        : `Things like ${joinList(barrierPhrases)} can make taking part harder \u2014 keep them in mind as you compare programs, since many offer flexible options.`,
    )
  }
  const p2 = sentences.length > 0 ? { pre: sentences.join(' ') } : null

  /* P3 — point to the resources and programs below */
  const learnAbout = focusLabel ? ` about ${focusLabel}` : ''
  const p3 = {
    pre: isCaregiver
      ? `The resources below can help you learn more${learnAbout} and support ${who} in feeling ready to enroll. The programs listed address their health goals \u2014 contact a program directly for specific information about enrollment and eligibility.`
      : `The resources below can help you learn more${learnAbout} and feel ready to enroll. The programs listed address your health goals \u2014 contact a program directly for specific information about enrollment and eligibility.`,
  }

  return [p1, p2, p3].filter(Boolean)
}
