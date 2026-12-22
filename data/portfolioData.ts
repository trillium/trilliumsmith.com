export interface PortfolioProject {
  title: string
  description: string
  stack: string[]
  href: string
  imgSrc: string
  imgAlt: string
  writeUp?: { href: string; label: string }
}

// Order is the order shown on /portfolio.
const portfolioData: PortfolioProject[] = [
  {
    title: 'Barterboo',
    description:
      'A service-for-service exchange for neighbors in Los Angeles: trade what you can do for what you need, with no money changing hands. I built the listings, trade proposals, messaging, vouches, and invite-only communities.',
    stack: ['Next.js', 'TypeScript', 'Supabase', 'Tailwind CSS'],
    href: 'https://barterboo.com',
    imgSrc: '/static/images/portfolio/barterboo.webp',
    imgAlt: 'The Barterboo home page headline, Trade skills, help each other',
  },
  {
    title: 'Bellbottom House',
    description:
      'A community house in Westchester, Los Angeles. I built its site: room listings with an availability calendar, booking requests, the housemate application, and alerts that reach the house by Discord, GroupMe, and email.',
    stack: ['Next.js', 'TypeScript', 'Bun', 'Tailwind CSS'],
    href: 'https://bellbottom.house',
    imgSrc: '/static/images/portfolio/bellbottom.webp',
    imgAlt: 'The Bellbottom House home page beside a photo of its living room',
  },
  {
    title: 'Trillium Massage',
    description:
      'Booking software I built for my own massage practice, now run by five businesses in three industries. Clients book against live calendar availability, each booking is checked for clashes inside a single database transaction, and each business keeps its data in its own separate database schema.',
    stack: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'MapLibre', 'Tailwind CSS'],
    href: 'https://trilliummassage.la',
    imgSrc: '/static/images/portfolio/trillium-massage.webp',
    imgAlt: 'The Trillium Massage home page, Let the spa come to you',
    writeUp: { href: '/blog/trillium-massage', label: 'Read how I built it' },
  },
]

export default portfolioData
