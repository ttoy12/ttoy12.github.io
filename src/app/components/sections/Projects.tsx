'use client'
import React, { useRef, useState } from 'react'
import Image from 'next/image'
import {
  FaCalendarAlt,
  FaChevronLeft,
  FaChevronRight,
  FaExternalLinkAlt,
  FaGithub,
  FaImages,
  FaTrophy,
  FaUser,
  FaUsers
} from 'react-icons/fa'
import {
  BulletList,
  CardLink,
  LinkRow,
  MetaItem,
  MetaLine,
  TagList,
  cardClassName
} from '../CardParts'
import Lightbox, { LightboxItem } from '../Lightbox'
import Reveal from '../Reveal'

interface Project {
  title: string
  subtitle: string
  dates: string
  context: MetaItem
  imageSrc: string
  imageAlt: string
  bullets: string[]
  tags: string[]
  links: CardLink[]
  // Extra images shown in a lightbox; they also become the card's click target when a project has no public link
  screenshots?: LightboxItem[]
}

const personal: MetaItem = {
  icon: <FaUser aria-hidden='true' />,
  text: 'Personal project'
}
const team: MetaItem = {
  icon: <FaUsers aria-hidden='true' />,
  text: 'Team project'
}
const hackathon = (name: string): MetaItem => ({
  icon: <FaTrophy aria-hidden='true' />,
  text: name
})

const live = (href: string): CardLink => ({
  label: 'Live site',
  href,
  icon: <FaExternalLinkAlt className='text-xs' aria-hidden='true' />
})
const code = (href: string): CardLink => ({
  label: 'Code',
  href,
  icon: <FaGithub aria-hidden='true' />
})
const devpost = (href: string): CardLink => ({
  label: 'Devpost',
  href,
  icon: <FaTrophy aria-hidden='true' />
})

// Ordered strongest/most recent first; each card's meta line notes whether it was solo, team, or a hackathon.
const projects: Project[] = [
  {
    title: 'Property Manager',
    subtitle: 'Private, local-first desktop app for landlords',
    dates: 'Sep 2026 – Present',
    context: personal,
    imageSrc: '/PropertyManager/dashboard.png',
    imageAlt: 'Property Manager dashboard with sample data',
    bullets: [
      'Replaces a spreadsheets-and-folders workflow with one app for properties, tenants, leases, rent, maintenance, and documents',
      'Keeps all data on the user’s computer with no cloud account, plus backup and restore',
      'Imports and exports Excel workbooks, and receives documents from a phone over home Wi-Fi via QR code',
      'Built for and in daily use by a real property manager on Windows',
      'Developed with Claude Code from a written spec, decision log, and milestone plan, with tests and screenshot tooling to check the agent’s work'
    ],
    tags: ['Tauri', 'Rust', 'React', 'TypeScript', 'SQLite', 'Tailwind CSS'],
    links: [],
    screenshots: [
      {
        src: '/PropertyManager/dashboard.png',
        caption: 'Dashboard: occupancy, rent received, and what needs attention'
      },
      {
        src: '/PropertyManager/property.png',
        caption: 'A property with its units, leases, and tenants'
      },
      {
        src: '/PropertyManager/rent.png',
        caption: 'Monthly rent tracking with late payments flagged'
      },
      {
        src: '/PropertyManager/maintenance.png',
        caption: 'Maintenance requests by priority, status, and vendor'
      },
      {
        src: '/PropertyManager/import.png',
        caption: 'Importing an existing Excel spreadsheet'
      }
    ]
  },
  {
    title: 'StrikeStack',
    subtitle: 'Bowling arsenal manager',
    dates: 'Apr 2026 – Present',
    context: personal,
    imageSrc: '/StrikeStack/dashboard.jpg',
    imageAlt: 'StrikeStack dashboard with a demo bowler’s latest session',
    bullets: [
      'Lets bowlers organize their bags, track equipment, and record scores and performance stats',
      'Recommends bowling balls with a custom AI suggestion engine',
      'Equipment catalog powered by bowwwl.com data, used with permission',
      'Developed with Claude Code using repo-level agent instructions that require type checks, tests, and linting before a change is done'
    ],
    tags: [
      'Next.js',
      'TypeScript',
      'Supabase',
      'Tailwind CSS',
      'shadcn/ui',
      'Gemini',
      'Vitest'
    ],
    links: [live('https://www.strikestackbowling.com/')],
    screenshots: [
      {
        src: '/StrikeStack/dashboard.jpg',
        caption:
          'Dashboard: average trend, last session, milestones, and ball averages'
      },
      {
        src: '/StrikeStack/arsenal.jpg',
        caption: 'Arsenal: owned balls organized into bags'
      },
      {
        src: '/StrikeStack/stats.jpg',
        caption: 'Analytics: strike, spare, and single-pin conversion stats'
      },
      {
        src: '/StrikeStack/logger.jpg',
        caption:
          'Score tracker: sessions with per-game scores and the ball used'
      },
      {
        src: '/StrikeStack/suggest.jpg',
        caption: 'Suggestions: build a 3-ball lineup or find similar balls'
      },
      {
        src: '/StrikeStack/library.jpg',
        caption: 'Equipment library: searchable catalog of 2,700+ balls'
      }
    ]
  },
  {
    title: 'Link2Me',
    subtitle: 'Link-in-bio profiles with dynamic QR codes',
    dates: 'Mar 2026 – Present',
    context: personal,
    imageSrc: '/link2me_profile.jpg',
    imageAlt: 'Link2Me profile page',
    bullets: [
      'Users build a customizable profile with their links, bio, and appearance',
      'Generates dynamic QR codes that redirect to the user’s profile',
      'Admin dashboard tracks daily, unique, and total profile views'
    ],
    tags: ['Next.js', 'TypeScript', 'Supabase', 'Tailwind CSS', 'dnd-kit'],
    links: [live('https://www.link2me.me/')]
  },
  {
    title: 'Slots of Flavor',
    subtitle: 'Random restaurant picker',
    dates: 'Sep 2024 – Present',
    context: personal,
    imageSrc: '/Slots_of_Flavor_Welcome.jpg',
    imageAlt: 'Slots of Flavor welcome page',
    bullets: [
      'Spins a slot-machine reel through nearby open restaurants filtered by location, craving, distance, and price',
      'Migrated restaurant search from the Yelp API to the Google Places API and redesigned the app mobile-first',
      'Email and Google sign-in with Firebase Auth; liked and disliked spots saved in Cloud Firestore',
      'Reached 50+ active users'
    ],
    tags: [
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Firebase',
      'Google Places API'
    ],
    links: [
      live('https://slots-of-flavor.vercel.app'),
      code('https://github.com/ttoy12/Slots-of-Flavor')
    ]
  },
  {
    title: 'Recipe Helper',
    subtitle: 'Recipes from photos of your ingredients',
    dates: 'Apr 2024',
    context: hackathon('LA Hacks 2024'),
    imageSrc: '/recipe_helper_example.jpg',
    imageAlt: 'Recipe Helper app',
    bullets: [
      'Generates recipes from ingredient photos using the Gemini API',
      'Hackathon build used React, Material UI, and Firebase',
      'Later rebuilt in Next.js and deployed live'
    ],
    tags: ['React', 'Next.js', 'Gemini API', 'Firebase', 'Material UI'],
    links: [
      live('https://recipe-helper-wine.vercel.app'),
      code('https://github.com/ttoy12/recipe_helper'),
      devpost('https://devpost.com/software/recipe-help')
    ]
  },
  {
    title: 'Detective Dollar',
    subtitle: 'Mobile expense tracker',
    dates: 'Oct 2023 – Dec 2023',
    context: team,
    imageSrc: '/DetectiveDollar/DetectiveDollar2.png',
    imageAlt: 'Detective Dollar app screens',
    bullets: [
      'Cross-platform iOS and Android expense tracker built with Expo',
      'Stores expenses locally with SQLite',
      'Visualizes spending habits with react-native-gifted-charts'
    ],
    tags: ['React Native', 'Expo', 'SQLite', 'gifted-charts'],
    links: [code('https://github.com/RazrSlyr/DetectiveDollar')],
    screenshots: [
      {
        src: '/DetectiveDollar/DetectiveDollar2.png',
        caption:
          'Home page: total spending and transactions for the selected day'
      },
      {
        src: '/DetectiveDollar/DetectiveDollar5.png',
        caption: 'Searchable history of every expense'
      },
      {
        src: '/DetectiveDollar/DetectiveDollar4.jpg',
        caption: 'Statistics: a year of spending broken down by category'
      }
    ]
  }
]

// Prefer the live site; otherwise the first link (usually the code). Undefined when a project has no public links.
const primaryLink = (project: Project): CardLink | undefined =>
  project.links.find(link => link.label === 'Live site') ?? project.links[0]

// Card header image. With screenshots it becomes a carousel: arrows (shown on hover/focus, always on touch),
// dots, and swipe. Its controls sit above the card's stretched link, so clicking the image itself still opens the project.
const ProjectMedia = ({
  project,
  slide,
  onSlideChange
}: {
  project: Project
  slide: number
  onSlideChange: (index: number) => void
}) => {
  const touchStartX = useRef<number | null>(null)
  const slides: LightboxItem[] = project.screenshots?.length
    ? project.screenshots
    : [{ src: project.imageSrc, caption: project.imageAlt }]
  const several = slides.length > 1
  const step = (delta: number) =>
    onSlideChange((slide + delta + slides.length) % slides.length)

  const arrowClassName =
    'absolute top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white opacity-100 transition hover:bg-black/80 focus:opacity-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-300 group-hover/media:opacity-100 motion-reduce:transition-none [@media(hover:hover)]:opacity-0'

  return (
    <div
      className='group/media relative -mx-6 -mt-6 mb-5 h-60 overflow-hidden border-b border-gray-200 bg-gray-800'
      {...(several && {
        role: 'region',
        'aria-roledescription': 'carousel',
        'aria-label': `${project.title} screenshots`,
        onTouchStart: (e: React.TouchEvent) => {
          touchStartX.current = e.touches[0].clientX
        },
        onTouchEnd: (e: React.TouchEvent) => {
          if (touchStartX.current === null) return
          const dx = e.changedTouches[0].clientX - touchStartX.current
          touchStartX.current = null
          if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1)
        }
      })}
    >
      <div
        className='flex h-full transition-transform duration-500 ease-out motion-reduce:transition-none'
        style={{ transform: `translateX(-${slide * 100}%)` }}
      >
        {slides.map((item, index) => (
          <div
            key={item.src}
            className='relative h-full w-full shrink-0 overflow-hidden'
            aria-hidden={index !== slide}
            {...(several && {
              role: 'group',
              'aria-roledescription': 'slide',
              'aria-label': `${index + 1} of ${slides.length}`
            })}
          >
            {/* Blurred, zoomed copy fills the frame so non-matching aspect ratios don't leave empty bars */}
            <Image
              src={item.src}
              alt=''
              aria-hidden='true'
              fill
              sizes='200px'
              className='scale-125 object-cover opacity-80 blur-2xl'
            />
            <Image
              src={item.src}
              alt={index === 0 ? project.imageAlt : item.caption}
              fill
              sizes='(min-width: 768px) 50vw, 100vw'
              className='object-contain p-4 drop-shadow-2xl transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100'
            />
          </div>
        ))}
      </div>

      {several && (
        <>
          <button
            type='button'
            onClick={() => step(-1)}
            className={`${arrowClassName} left-3`}
            aria-label='Previous screenshot'
          >
            <FaChevronLeft aria-hidden='true' />
          </button>
          <button
            type='button'
            onClick={() => step(1)}
            className={`${arrowClassName} right-3`}
            aria-label='Next screenshot'
          >
            <FaChevronRight aria-hidden='true' />
          </button>
          <div className='absolute bottom-2 left-1/2 z-10 flex -translate-x-1/2 gap-1.5 rounded-full bg-black/40 px-2 py-1.5'>
            {slides.map((item, index) => (
              <button
                key={item.src}
                type='button'
                onClick={() => onSlideChange(index)}
                className={`h-2 rounded-full transition-all motion-reduce:transition-none ${index === slide ? 'w-5 bg-white' : 'w-2 bg-white/50 hover:bg-white/80'}`}
                aria-label={`Show screenshot ${index + 1}: ${item.caption}`}
                aria-current={index === slide}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}

const ProjectCard = ({ project }: { project: Project }) => {
  const primary = primaryLink(project)
  const screenshots = project.screenshots ?? []
  const [screenshotIndex, setScreenshotIndex] = useState<number | null>(null)
  // Carousel position; the lightbox opens on whichever screenshot is showing
  const [slide, setSlide] = useState(0)
  const clickable = Boolean(primary) || screenshots.length > 0
  return (
    <article
      className={`${cardClassName} relative overflow-hidden ${clickable ? 'group transition duration-300 focus-within:ring-2 focus-within:ring-accent-500 hover:-translate-y-1 hover:shadow-xl motion-reduce:transition-none motion-reduce:hover:translate-y-0' : ''}`}
    >
      <ProjectMedia project={project} slide={slide} onSlideChange={setSlide} />

      <div className='mb-4'>
        <h3 className='text-xl font-bold text-gray-800 transition-colors group-hover:text-accent-700'>
          {/* Stretched link: its ::after covers the whole card so a click anywhere opens the primary link (or the screenshots) */}
          {primary ? (
            <a
              href={primary.href}
              target='_blank'
              rel='noopener noreferrer'
              className='after:absolute after:inset-0 focus:outline-none'
            >
              {project.title}
              <span className='sr-only'> ({primary.label})</span>
            </a>
          ) : screenshots.length > 0 ? (
            <button
              type='button'
              onClick={() => setScreenshotIndex(slide)}
              className='text-left after:absolute after:inset-0 focus:outline-none'
            >
              {project.title}
              <span className='sr-only'> (view screenshots)</span>
            </button>
          ) : (
            project.title
          )}
        </h3>
        <p className='font-semibold text-gray-700'>{project.subtitle}</p>
        <MetaLine
          items={[
            { icon: <FaCalendarAlt aria-hidden='true' />, text: project.dates },
            project.context
          ]}
        />
      </div>

      <BulletList bullets={project.bullets} />
      {project.links.length > 0 && <LinkRow links={project.links} />}
      {screenshots.length > 0 && (
        <div className='mt-4'>
          <button
            type='button'
            onClick={() => setScreenshotIndex(slide)}
            className='relative z-10 inline-flex items-center gap-2 font-medium text-accent-700 hover:underline'
          >
            <FaImages aria-hidden='true' /> View screenshots (
            {screenshots.length})
          </button>
        </div>
      )}
      <TagList tags={project.tags} />
      <Lightbox
        items={screenshots}
        index={screenshotIndex}
        onChange={index => {
          setScreenshotIndex(index)
          // Leave the carousel on the last screenshot viewed in the lightbox
          if (index !== null) setSlide(index)
        }}
      />
    </article>
  )
}

const Projects: React.FC = () => {
  return (
    <section id='projects' className='bg-gray-50 py-20'>
      <div className='container mx-auto px-4'>
        <Reveal>
          <h2 className='mb-10 text-center text-4xl font-extrabold text-gray-800'>
            Projects
          </h2>
        </Reveal>
        <div className='grid gap-8 md:grid-cols-2'>
          {projects.map((project, index) => (
            <Reveal key={project.title} delay={(index % 2) * 120}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
