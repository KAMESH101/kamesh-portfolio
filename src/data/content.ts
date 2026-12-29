export const reasons = [
  { title: 'Custom design', text: 'Layouts, colours and type chosen for your business, not picked from a theme.' },
  { title: 'Mobile first', text: 'I design for the phone first, because that is where many customers will find you.' },
  { title: 'Responsive layouts', text: 'Checked on phones, tablets, laptops and large monitors.' },
  { title: 'Performance', text: 'Compressed images and lean code, so pages stay quick on slower connections.' },
  { title: 'Easy to use', text: 'Clear navigation, readable text and keyboard-friendly controls.' },
  { title: 'Clear communication', text: 'Plain language, regular updates and no surprises in the scope.' },
  { title: 'Reliable delivery', text: 'An agreed plan with stages you can see and review as we go.' },
]

export const process = [
  { title: 'Discovery and requirements', text: 'We talk about your business, your customers and what the website needs to do.' },
  { title: 'Planning and design', text: 'I map the pages and set the visual direction for you to review.' },
  { title: 'Development', text: 'The design becomes a working website, starting with the phone layout.' },
  { title: 'Testing and review', text: 'I check links, forms, screen sizes and speed. You review it on your own devices.' },
  { title: 'Deployment', text: 'The site goes live on your hosting and domain.' },
  { title: 'Handover', text: 'You get the source code, account access and notes on making updates.' },
]

export const journey = [
  { who: 'You', title: 'Share your requirements', text: 'Send the form or a WhatsApp message. Rough ideas are fine.' },
  { who: 'Both', title: 'Discuss the project', text: 'We go through your goals, content, examples you like and budget.' },
  { who: 'Kamesh', title: 'Receive a development plan', text: 'You get the pages, features, timeline and cost in writing.' },
  { who: 'Kamesh', title: 'Website development', text: 'I build the site and share a private preview link as it takes shape.' },
  { who: 'You', title: 'Review and revisions', text: 'You send feedback and I make the changes agreed in the plan.' },
  { who: 'Both', title: 'Launch and handover', text: 'We go live together, and everything is handed over to you.' },
]

/** Evidence links each technology to the featured repositories that use it. */
export const technologies: { group: string; items: { name: string; usedIn: string[] }[] }[] = [
  {
    group: 'Building interfaces',
    items: [
      { name: 'React', usedIn: ['og-box-cafe', 'shivora', 'grabngo', 'lignogold', 'vendorfresh', 'medyphas'] },
      { name: 'JavaScript', usedIn: ['og-box-cafe', 'shivora', 'vendorfresh'] },
      { name: 'TypeScript', usedIn: ['grabngo', 'lignogold', 'medyphas'] },
      { name: 'HTML and CSS', usedIn: ['og-box-cafe', 'shivora', 'vendorfresh'] },
      { name: 'Tailwind CSS', usedIn: ['grabngo', 'lignogold', 'medyphas'] },
      { name: 'Next.js', usedIn: ['lignogold'] },
      { name: 'Three.js', usedIn: ['og-box-cafe'] },
    ],
  },
  {
    group: 'Servers and data',
    items: [
      { name: 'Node.js', usedIn: ['shivora', 'grabngo'] },
      { name: 'Express', usedIn: ['shivora'] },
      { name: 'Python and FastAPI', usedIn: ['medyphas'] },
      { name: 'MongoDB', usedIn: ['shivora'] },
      { name: 'SQL', usedIn: ['vendorfresh', 'medyphas'] },
      { name: 'Supabase', usedIn: ['vendorfresh'] },
    ],
  },
  {
    group: 'Services and tools',
    items: [
      { name: 'Clerk sign-in', usedIn: ['shivora', 'vendorfresh'] },
      { name: 'Razorpay', usedIn: ['grabngo', 'vendorfresh'] },
      { name: 'Vercel', usedIn: ['og-box-cafe', 'shivora', 'grabngo', 'lignogold', 'vendorfresh', 'medyphas'] },
      { name: 'Git and GitHub', usedIn: ['og-box-cafe', 'shivora', 'grabngo', 'lignogold', 'vendorfresh', 'medyphas'] },
    ],
  },
]

export const faqs = [
  {
    q: 'How do I start a website project?',
    a: 'Send the enquiry form or a WhatsApp message with a few lines about your business and what you need. I’ll reply with questions, and we’ll take it from there.',
  },
  {
    q: 'How much does a website cost?',
    a: 'It depends on the number of pages, the features and how much content is ready. Once I understand the project, you’ll get a written quote before any work begins.',
  },
  {
    q: 'How long does development take?',
    a: 'A single landing page takes far less time than an online shop. Your development plan will include a timeline based on the agreed scope and how quickly content and feedback arrive.',
  },
  {
    q: 'Will my website work on mobile devices?',
    a: 'Yes. I design for phones first, then adapt the layout for tablets and larger screens, and check it at each size before launch.',
  },
  {
    q: 'Can I request changes?',
    a: 'Yes. Review and revisions are part of the process. The plan will say how many rounds are included, and I’ll tell you if a request changes the cost or timeline.',
  },
  {
    q: 'Do you provide hosting and domain assistance?',
    a: 'I can help you choose and set up a domain and hosting. The accounts stay in your name, and any fees go directly to the provider.',
  },
  {
    q: 'Do you provide maintenance?',
    a: 'Yes, I can help with updates, fixes and small improvements after launch. We’d agree what that covers for your website.',
  },
  {
    q: 'Can you redesign an existing website?',
    a: 'Yes. Share the link and tell me what isn’t working. I’ll look at what to keep, what to improve and whether a rebuild makes sense.',
  },
]
