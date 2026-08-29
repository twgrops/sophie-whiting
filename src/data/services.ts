export interface Service {
  id: string
  title: string
  description: string
  items: string[]
}

export const services: Service[] = [
  {
    id: 'bookkeeping',
    title: 'Bookkeeping',
    description:
      'Keeping your numbers tidy, up to date, and easy to understand — from purchase invoices to bank reconciliations and everything in between.',
    items: [
      'Process purchase invoices',
      'Reconcile bank statements and resolve discrepancies',
      'Expense processing and reports',
      'Payment run summaries',
      'Sales invoicing',
      'Credit control',
    ],
  },
  {
    id: 'virtual-assistant',
    title: 'Virtual Assistant / Admin Support',
    description:
      'Friendly admin support behind the scenes — so you can focus on running your business, not chasing paperwork.',
    items: [
      'Organising calendars',
      'Scheduling meetings',
      'Handling travel arrangements',
      'General customer support',
      'Email and live chat support',
      'Inbox management',
      'Client queries and calls',
    ],
  },
  {
    id: 'data-entry',
    title: 'Data Entry & Operational Support',
    description:
      'Accurate, organised support for the day-to-day tasks that keep your business running smoothly behind the scenes.',
    items: [
      'Data entry',
      'Spreadsheet updates',
      'Document formatting',
      'File organisation',
      'CRM updates',
      'Template creation',
      'Light reporting',
    ],
  },
]

export const softwareTools = [
  'Xero',
  'BrightPay',
  'Dext',
  'Hubdoc',
  'Inform Direct',
  'Microsoft Office (Excel, Word, Outlook)',
  'Trello',
  'AI tools such as Microsoft Copilot for productivity',
]
