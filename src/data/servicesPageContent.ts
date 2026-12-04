export type RequestStepTab = '1-2' | '3-4'

export type RequestStep = {
  heading: string
  description: string
}

export const staffingTypes = [
  {
    id: 'healthcare-assistants',
    title: 'Healthcare Assistants',
    description:
      'Compassionate carers assisting with everyday care routines, hygiene, and client support.',
  },
  {
    id: 'care-assistants',
    title: 'Care Assistants',
    description:
      'Dedicated staff supporting daily living activities across residential and community settings.',
  },
  {
    id: 'support-workers',
    title: 'Support Workers',
    description:
      'Specialized personnel promoting independence and structured support in care environments.',
  },
]

export const requestSteps: Record<RequestStepTab, [RequestStep, RequestStep]> = {
  '1-2': [
    {
      heading: 'Complete the Request Staff form.',
      description:
        'Submit your facility details, shift patterns, and worker requirements.',
    },
    {
      heading: 'We review the organisation, role and shift requirements.',
      description:
        'Our team assesses suitability, worker availability, and operational timelines.',
    },
  ],
  '3-4': [
    {
      heading:
        'We contact the organisation regarding availability, rates and Terms of Business.',
      description:
        'We discuss placement details, transparent pricing, and contractual terms.',
    },
    {
      heading:
        'A booking is confirmed only when expressly accepted by REF Staffing Ltd.',
      description:
        'You receive a formal confirmation once worker compliance and scheduling are locked in.',
    },
  ],
}

export const serviceCommitments = [
  {
    title: 'A Local Heart, National Reach',
    description:
      'While we are proud of our Leicester roots, our network of qualified professionals allows us to support care settings across the entire United Kingdom.',
  },
  {
    title: 'Rigorous Vetting',
    description:
      'Our 6-point compliance check isn’t just a formality—it’s our promise. We only hire professionals we would trust with our own families.',
  },
  {
    title: 'Out-of-hours support is available for confirmed assignments',
    description:
      'Care doesn’t stop at 5 PM. Neither do we. Our team is available around the clock to handle emergency cover and last-minute requirements.',
  },
  {
    title: 'Person-Centred Matching',
    description:
      'We don’t just fill shifts; we match skills and personalities to the specific culture of your care environment.',
  },
]
