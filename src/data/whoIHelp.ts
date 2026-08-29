export interface AudienceGroup {
  id: string
  title: string
  description: string
  points: string[]
}

export const audienceGroups: AudienceGroup[] = [
  {
    id: 'sole-traders',
    title: 'Sole traders',
    description:
      'You are brilliant at what you do — but spreadsheets and admin are not really your thing. I can take that off your plate.',
    points: [
      'Simple, tidy record-keeping',
      'Help with invoicing and expenses',
      'A calm voice when admin feels overwhelming',
      'Support that fits around how you actually work',
    ],
  },
  {
    id: 'small-limited',
    title: 'Small limited companies',
    description:
      'Running a small company means wearing lots of hats. I help keep the financial side organised so you can lead your business with confidence.',
    points: [
      'Accurate monthly bookkeeping',
      'Client query support',
      'Admin help when you need an extra pair of hands',
      'Processes that scale as you grow',
    ],
  },
  {
    id: 'straightforward',
    title: 'Businesses keeping it simple',
    description:
      'If you want straightforward bookkeeping and admin without unnecessary complexity, I am a good fit. I keep your records tidy and ready for your accountant when you need them.',
    points: [
      'Clear, honest communication',
      'No unnecessary complexity',
      'Records ready for your accountant',
      'English HMRC processes followed throughout',
    ],
  },
]
