export interface WhyPickMeReason {
  id: string
  title: string
  description: string
}

export const whyPickMeReasons: WhyPickMeReason[] = [
  {
    id: 'personal',
    title: 'You work with me — just me',
    description:
      'No call centres, no hand-offs to someone else. When you message me, you are talking to the person who processes your invoices, reconciles your bank, and handles your admin.',
  },
  {
    id: 'experience',
    title: 'Real accountancy practice experience',
    description:
      'I have supported multiple clients at an accountancy practice in Leamington Spa — including payroll, bookkeeping, and finance admin in my previous role. I also have purchase ledger experience in a high-volume environment.',
  },
  {
    id: 'communication',
    title: 'Calm, clear communication',
    description:
      'Before finance, I worked in customer service — phone, email, and live chat — including B2B support and complaint handling. I explain things plainly and keep you in the loop.',
  },
  {
    id: 'reliable',
    title: 'Organised, accurate, and deadline-driven',
    description:
      'I am known for spotting discrepancies early, resolving them quickly, and keeping records accurate — in line with GDPR and HMRC requirements. Deadlines matter to me.',
  },
  {
    id: 'software',
    title: 'Comfortable with the tools you use',
    description:
      'Daily experience with Xero, BrightPay, Dext, Hubdoc, and Inform Direct — plus Microsoft Office, Trello, and AI tools such as Microsoft Copilot. Already set up? Great. Need guidance? I can help.',
  },
  {
    id: 'processes',
    title: 'I improve how things work',
    description:
      'I do not just process transactions — I create SOPs, training videos, and clearer processes. If something is clunky in your admin, I will notice and suggest a better way.',
  },
]
