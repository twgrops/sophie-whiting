export interface FAQItem {
  id: string
  question: string
  answer: string
}

export const faqItems: FAQItem[] = [
  {
    id: 'who',
    question: 'Who do you work with?',
    answer:
      'I work with sole traders and small limited companies who want a friendly, reliable bookkeeper and VA — someone who speaks human, not jargon. If that sounds like you, we will probably get on well.',
  },
  {
    id: 'accountant',
    question: 'Are you an accountant?',
    answer:
      'No, I am not an accountant. I am a bookkeeper and virtual assistant. I keep your records accurate and organised, and I work alongside your accountant when you need year-end or tax advice.',
  },
  {
    id: 'location',
    question: 'Where are you based? Can we meet in person?',
    answer:
      'I am based in Royal Leamington Spa, Warwickshire. I work remotely with clients across England, and I am happy to meet locally in Leamington Spa, Warwick, and Kenilworth.',
  },
  {
    id: 'software',
    question: 'What software do you use?',
    answer:
      'I use Xero, BrightPay, Dext, Hubdoc, and Inform Direct regularly — plus Microsoft Office, Trello, and AI tools such as Microsoft Copilot for productivity. If you are already set up on these, great. If not, I can help you choose something sensible for a small business.',
  },
  {
    id: 'getting-started',
    question: 'How do we get started?',
    answer:
      'Book a free call and we will chat about your business, what you need help with, and whether we are a good fit. There is no pressure — just a friendly conversation to see how I can support you.',
  },
]
