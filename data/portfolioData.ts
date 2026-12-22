export interface PortfolioProject {
  title: string
  description: string
  stack: string[]
  href: string
  // Words on the main link. Defaults to "Visit the site"; a code repository says "See the code".
  linkLabel?: string
  // A card can go without a picture until a screenshot exists.
  imgSrc?: string
  imgAlt?: string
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
      'Booking and business tools for my own massage practice in Los Angeles. Clients book online against live calendar availability, see the service area on a map, and read reviews, and I run the business from an admin dashboard.',
    stack: ['Next.js', 'TypeScript', 'Supabase', 'MapLibre', 'Tailwind CSS'],
    href: 'https://trilliummassage.la',
    imgSrc: '/static/images/portfolio/trillium-massage.webp',
    imgAlt: 'The Trillium Massage home page, Let the spa come to you',
    writeUp: { href: '/blog/trillium-massage', label: 'Read how I built it' },
  },
  {
    title: 'Beads Bridge',
    description:
      'A secure front door that lets ChatGPT, Claude and Gemini work with my private task and note stores. It runs its own OAuth 2.1 sign-in server and an MCP gateway, and the AI assistants I work with go through it every day.',
    stack: ['TypeScript', 'Express', 'MCP', 'OAuth 2.1'],
    href: 'https://github.com/trillium/beads-bridge',
    linkLabel: 'See the code',
  },
]

export default portfolioData
