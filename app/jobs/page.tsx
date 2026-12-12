import Image from 'next/image'
import Link from 'next/link'

import profile from '@/public/profile.jpg'
import citizenplane from '@/public/works/citizenplane.webp'
import businessDecision from '@/public/works/business-decision-mark.webp'
import openclassrooms from '@/public/works/openclassrooms.webp'
import JsonLd from '../components/json-ld'
import {
  buildPageMetadata,
  createBreadcrumbJsonLd,
  createJsonLdGraph,
  createProfilePageJsonLd,
  jobsOpenGraphImage,
} from '../lib/seo'

const jobsTitle = 'Tech Lead JavaScript et développeur full stack à Lyon'
const jobsDescription =
  'Parcours, compétences, expériences et méthode de Benoit Bruynbroeck, Tech Lead JavaScript et développeur full stack à Lyon, depuis plus de 10 ans.'

export const metadata = buildPageMetadata({
  title: jobsTitle,
  description: jobsDescription,
  path: '/jobs',
  image: jobsOpenGraphImage,
})

const jobsJsonLd = createJsonLdGraph([
  createProfilePageJsonLd({
    path: '/jobs',
    name: jobsTitle,
    description: jobsDescription,
  }),
  createBreadcrumbJsonLd([
    { name: 'Accueil', path: '/' },
    { name: 'Parcours', path: '/jobs' },
  ]),
])

const stats = [
  { value: '6+', label: 'ans de Node.js' },
  { value: '5+', label: 'ans de TypeScript' },
  { value: '50+', label: 'développeurs accompagnés' },
]

const skills = [
  {
    title: 'Frontend',
    pitch: 'Des interfaces rapides, accessibles et agréables au quotidien.',
    items: [
      { name: 'Vue.js', detail: '2+ ans' },
      { name: 'React / Next.js', detail: '2+ ans' },
      { name: 'TypeScript', detail: '5+ ans' },
      { name: 'Tailwind CSS', detail: '2+ ans' },
      { name: 'Figma', detail: '3+ ans' },
    ],
  },
  {
    title: 'Backend',
    pitch: 'Des API REST propres et des services bien structurés.',
    items: [
      { name: 'Node.js', detail: '6+ ans' },
      { name: 'NestJS', detail: '2+ ans' },
      { name: 'AWS', detail: '4+ ans' },
      { name: 'RabbitMQ', detail: '4+ ans' },
      { name: 'Datadog', detail: '3+ ans' },
    ],
  },
  {
    title: 'Data',
    pitch: 'Modéliser, interroger et garder une base de données saine.',
    items: [
      { name: 'PostgreSQL', detail: '6+ ans' },
      { name: 'Objection.js', detail: '6+ ans' },
      { name: 'Redis', detail: '3+ ans' },
      { name: 'MongoDB', detail: '3+ ans' },
      { name: 'Oracle', detail: '3+ ans' },
    ],
  },
]

type Role = {
  period: string
  company: string
  title: string
  summary: string
  highlights: string[]
  stack: string[]
  href?: string
  image?: typeof citizenplane
}

const roles: Role[] = [
  {
    period: '2019 – aujourd’hui',
    company: 'CitizenPlane',
    title: 'Tech Lead JavaScript',
    summary:
      'Responsable technique d’une plateforme SaaS B2B de distribution pour compagnies aériennes et agences de voyage.',
    highlights: [
      'Encadrement d’une équipe de plus de 4 développeurs',
      'Refonte du front-end et responsabilité des parcours produit',
      'Montée en charge des API, CI/CD et standards de revue de code',
    ],
    stack: ['Vue.js', 'Node.js', 'TypeScript', 'PostgreSQL', 'Docker', 'AWS'],
    href: 'https://citizenplane.com',
    image: citizenplane,
  },
  {
    period: '2020 – aujourd’hui',
    company: 'OpenClassrooms',
    title: 'Mentor et évaluateur',
    summary:
      'Accompagnement d’étudiants en développement JavaScript full stack sur leurs projets de fin de parcours, de l’architecture à la mise en production.',
    highlights: [
      'Plus de 50 étudiants accompagnés sur les parcours React et Node',
      'Revues de code, évaluation de projets, conseils de carrière',
      'Retours sur les programmes et recommandations d’outils',
    ],
    stack: ['React', 'JavaScript', 'Node.js', 'Git', 'HTML', 'CSS'],
    href: 'https://openclassrooms.com',
    image: openclassrooms,
  },
  {
    period: '2017 – 2019',
    company: 'Business & Decision',
    title: 'Consultant CRM',
    summary:
      'Conseil sur des projets CRM et data pour des grands comptes, dont Accor Hotels et Norauto.',
    highlights: [
      'Conception de pipelines ETL et de flux d’intégration de données',
      'Travail avec les équipes marketing et IT sur les outils de campagne',
      'Premières mises en production dans des environnements exigeants',
    ],
    stack: ['Adobe Campaign', 'Talend', 'Oracle SQL', 'PL/SQL', 'ETL'],
    href: 'https://www.businessdecision.com/',
    image: businessDecision,
  },
  {
    period: '2016 – 2017',
    company: 'PrixLibre',
    title: 'Développeur junior',
    summary:
      'Premier poste, sur une plateforme e-commerce en phase de lancement, au sein d’une startup.',
    highlights: [
      'Développement de fonctionnalités sur la boutique en ligne',
      'Intervention sur toute la stack au sein d’une petite équipe produit',
    ],
    stack: ['PHP', 'AngularJS', 'MySQL'],
  },
  {
    period: '2011 – 2016',
    company: 'ESIEE Amiens',
    title: 'Diplôme d’ingénieur en informatique',
    summary:
      'Formation d’ingénieur orientée génie logiciel et bases de données.',
    highlights: [],
    stack: [],
  },
]

const aiPractices = [
  {
    title: 'Du pair programming, tous les jours',
    text: 'Claude Code, Cursor et Copilot font partie de mon quotidien. Je m’en sers pour amorcer du code, refactorer, explorer une base de code inconnue et relire mon propre travail.',
  },
  {
    title: 'Des fonctionnalités IA en production',
    text: 'Pratique des SDK OpenAI et Anthropic : prompt engineering, function calling, pipelines RAG et agents, pour de vrais utilisateurs, pas seulement des démos.',
  },
  {
    title: 'Plus de qualité, pas moins',
    text: 'L’IA repère tôt les erreurs évidentes et me laisse du temps pour les choix d’architecture, les cas limites et les arbitrages produit qui demandent vraiment un humain.',
  },
  {
    title: 'Rester à jour fait partie du métier',
    text: 'Je suis de près les nouveaux modèles, outils et protocoles, dont MCP, les workflows agentiques et les frameworks d’évaluation, pour que les équipes avec qui je travaille aient le bon outil pour chaque problème.',
  },
]

const principles = [
  {
    title: 'Le fonctionnel d’abord',
    text: 'Immutabilité, fonctions pures et composition plutôt qu’héritage. Un code plus simple à comprendre, à tester et à faire évoluer.',
  },
  {
    title: 'Le code s’écrit pour des humains',
    text: 'Le nommage, la structure et des frontières claires comptent plus que l’astuce. Un code se lit bien plus souvent qu’il ne s’écrit.',
  },
  {
    title: 'Pensé pour grandir',
    text: 'L’architecture doit absorber la charge, les nouvelles fonctionnalités et la croissance de l’équipe, sans tout réécrire chaque année.',
  },
]

const heading2 =
  'text-[clamp(2rem,3vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.025em]'
const accent = 'var(--brand-blue)'
const btnBlue =
  'interactive qclay-button inline-flex items-center justify-center gap-2 rounded-lg bg-[color:var(--brand-blue)] px-5 py-3 text-sm font-medium text-white hover:bg-[color:var(--brand-blue-strong)]'
const btnGhost =
  'interactive qclay-button inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-medium text-base-content/70 hover:bg-base-200 hover:text-base-content'

export default function Jobs() {
  return (
    <main className="bg-base-100 text-base-content">
      <JsonLd data={jobsJsonLd} />
      {/* ─────────────────────────── HERO ─────────────────────────── */}
      <section
        id="home"
        aria-labelledby="jobs-hero-heading"
        className="qclay-hero relative overflow-hidden"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 pb-16 pt-8 sm:gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20 lg:px-10 lg:pb-28 lg:pt-16">
          <div className="qclay-reveal-stack flex flex-col justify-center">
            <h1
              id="jobs-hero-heading"
              className="text-[clamp(2.25rem,4.4vw,3.25rem)] font-semibold leading-[1.05] tracking-[-0.025em]"
            >
              Je suis Benoit,{' '}
              <span style={{ color: accent }}>Tech Lead JavaScript.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-7 text-base-content/70 md:text-lg md:leading-8">
              Développeur full stack, l’IA intégrée à ma façon de travailler, je
              transforme des idées produit complexes en plateformes web qui
              tiennent la charge, de la base de données à l’interface. Je tiens
              à un code propre, une architecture saine et des produits
              réellement utilisés.
            </p>

            <div className="mt-8 flex flex-col gap-2.5 sm:flex-row sm:items-center">
              <Link href="/realisations" className={btnBlue}>
                Voir mes réalisations
                <span aria-hidden="true">→</span>
              </Link>
              <a href="mailto:bruy.benoit@gmail.com" className={btnGhost}>
                Me contacter
              </a>
            </div>

            <dl className="qclay-metrics mt-12 grid max-w-md grid-cols-3 gap-x-6 border-t border-base-300 pt-6">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="qclay-metric flex flex-col-reverse justify-end"
                >
                  <dt className="mt-1 text-sm text-base-content/65">
                    {s.label}
                  </dt>
                  <dd className="text-xl font-semibold tracking-tight">
                    {s.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="qclay-portrait-wrap relative mx-auto flex w-full max-w-xs flex-col items-center sm:max-w-md lg:max-w-none lg:self-start">
            <div className="qclay-orbit hidden lg:block" aria-hidden="true" />
            <div
              className="qclay-orbit qclay-orbit-secondary hidden lg:block"
              aria-hidden="true"
            />
            <div className="qclay-portrait relative aspect-square w-full max-w-[240px] sm:max-w-[400px]">
              <Image
                src={profile}
                alt="Portrait de Benoit Bruynbroeck"
                fill
                priority
                sizes="(max-width: 640px) 320px, 400px"
                className="rounded-full object-cover object-[center_32%]"
              />

              <div className="qclay-float-badge absolute right-0 top-4 inline-flex items-center gap-1.5 rounded-md border border-base-300 bg-base-100 px-2.5 py-1 text-[13px] font-medium text-base-content/70">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                  className="h-3 w-3"
                  style={{ color: accent }}
                  fill="currentColor"
                >
                  <path d="M8 1.5a4.5 4.5 0 0 0-4.5 4.5c0 3.2 4.05 7.92 4.22 8.12a.36.36 0 0 0 .56 0C8.45 13.92 12.5 9.2 12.5 6A4.5 4.5 0 0 0 8 1.5Zm0 6.25A1.75 1.75 0 1 1 8 4.25a1.75 1.75 0 0 1 0 3.5Z" />
                </svg>
                Lyon, France
              </div>
            </div>

            <dl className="mt-7 flex items-center gap-3.5 rounded-2xl bg-base-200/70 px-5 py-3.5">
              <dd
                className="text-3xl font-bold leading-none tracking-tight"
                style={{ color: accent }}
              >
                10
                <span className="align-top text-xl">+</span>
              </dd>
              <dt className="text-left text-sm leading-snug text-base-content/70">
                ans
                <br />
                d’expérience
              </dt>
            </dl>
          </div>
        </div>
      </section>

      {/* ──────────────────── AI-AUGMENTED WORKFLOW ──────────────────── */}
      <section
        aria-labelledby="ai-heading"
        className="qclay-section qclay-scroll-reveal cv-auto py-12 lg:py-16"
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <div className="qclay-ai-card relative overflow-hidden rounded-2xl bg-base-content p-8 text-white md:p-12">
            <div className="grid gap-10 lg:grid-cols-[0.38fr_0.62fr] lg:gap-16">
              <div>
                <h2
                  id="ai-heading"
                  className="text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.1] tracking-tight"
                >
                  L’IA fait partie de ma façon de livrer.
                </h2>

                <p className="mt-5 max-w-md text-base leading-7 text-white/65">
                  J’utilise les outils d’IA comme mon éditeur de code : en
                  permanence. Des livraisons plus rapides, moins d’erreurs
                  bêtes, et plus d’attention pour les décisions qui comptent.
                </p>

                <div className="mt-6 flex flex-wrap gap-1.5">
                  {[
                    'Claude Code',
                    'Cursor',
                    'Copilot',
                    'OpenAI SDK',
                    'Anthropic SDK',
                    'MCP',
                    'RAG',
                    'Agents IA',
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-white/10 px-2 py-0.5 text-sm font-medium text-white/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <ol className="qclay-reveal-grid grid gap-2">
                {aiPractices.map((p) => (
                  <li
                    key={p.title}
                    className="qclay-ai-step rounded-lg border border-white/10 p-4"
                  >
                    <h3 className="text-base font-semibold leading-tight tracking-tight">
                      {p.title}
                    </h3>
                    <p className="mt-1.5 text-base leading-7 text-white/70">
                      {p.text}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* ──────────────────── APPROACH / PHILOSOPHY ──────────────────── */}
      <section
        aria-labelledby="approach-heading"
        className="qclay-section qclay-scroll-reveal cv-auto bg-base-200/50 py-20 lg:py-28"
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-[0.38fr_0.62fr] lg:gap-16">
            <div>
              <h2 id="approach-heading" className={heading2}>
                Trois principes, appliqués partout.
              </h2>
              <p className="mt-5 max-w-md text-base leading-7 text-base-content/70">
                J’écris du code qui a une raison d’être, je justifie mes choix
                d’architecture et je construis des solutions faites pour durer
                bien après leur première version.
              </p>
            </div>

            <ol className="qclay-reveal-grid border-t border-base-300">
              {principles.map((p) => (
                <li key={p.title} className="border-b border-base-300 py-6">
                  <h3 className="text-base font-semibold tracking-tight">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-base leading-7 text-base-content/70">
                    {p.text}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ──────────────────── SKILLS ──────────────────── */}
      <section
        id="skills"
        aria-labelledby="skills-heading"
        className="qclay-section qclay-scroll-reveal cv-auto py-20 lg:py-28"
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <div className="max-w-2xl">
            <h2 id="skills-heading" className={heading2}>
              De la base de données au navigateur.
            </h2>
          </div>

          <div className="qclay-reveal-grid mt-10 grid divide-y divide-base-300 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
            {skills.map((group) => (
              <article
                key={group.title}
                className="flex flex-col py-8 lg:px-8 lg:first:pl-0 lg:last:pr-0"
              >
                <h3 className="text-lg font-semibold tracking-tight">
                  {group.title}
                </h3>
                <p className="mt-2.5 text-base leading-7 text-base-content/70">
                  {group.pitch}
                </p>

                <ul className="mt-5 space-y-1.5 border-t border-base-300 pt-4">
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className="flex items-center justify-between text-base"
                    >
                      <span className="font-medium tracking-tight">
                        {item.name}
                      </span>
                      <span className="text-sm tabular-nums text-base-content/60">
                        {item.detail}
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ──────────────────── EXPERIENCE ──────────────────── */}
      <section
        id="experience"
        aria-labelledby="experience-heading"
        className="qclay-section qclay-scroll-reveal cv-auto bg-base-200/50 py-20 lg:py-28"
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <div className="max-w-2xl">
            <h2 id="experience-heading" className={heading2}>
              Les postes, projets et équipes qui m’ont formé.
            </h2>
          </div>

          <ol className="qclay-reveal-grid mt-10 space-y-3">
            {roles.map((role) => (
              <li key={`${role.period}-${role.company}`}>
                <article className="group relative grid gap-5 rounded-xl bg-base-100 p-5 md:grid-cols-[160px_1fr_minmax(0,120px)] md:items-start md:gap-7 md:p-6">
                  <div className="flex items-center gap-3 md:flex-col md:items-start md:gap-2.5">
                    {role.image ? (
                      <Image
                        src={role.image}
                        alt={`Logo ${role.company}`}
                        width={48}
                        height={48}
                        className="h-12 w-12 shrink-0 rounded-md bg-white object-cover ring-1 ring-base-content/10"
                      />
                    ) : (
                      <div
                        aria-hidden="true"
                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-base-200 text-sm font-semibold text-base-content/60"
                      >
                        {role.company.slice(0, 2).toUpperCase()}
                      </div>
                    )}
                    <time className="text-sm tabular-nums text-base-content/65">
                      {role.period}
                    </time>
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-[color:var(--brand-blue-strong)]">
                      {role.company}
                    </p>
                    <h3 className="mt-1 text-xl font-semibold tracking-tight">
                      {role.title}
                    </h3>
                    <p className="mt-2.5 text-base leading-7 text-base-content/70">
                      {role.summary}
                    </p>

                    {role.highlights.length > 0 && (
                      <ul className="mt-4 space-y-1 text-base text-base-content/75">
                        {role.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 inline-block h-1 w-1 shrink-0 rounded-full bg-base-content/30"
                            />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {role.stack.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-1">
                        {role.stack.map((s) => (
                          <span
                            key={s}
                            className="rounded-md bg-base-200/70 px-2 py-0.5 text-sm font-medium text-base-content/70"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex md:justify-end">
                    {role.href ? (
                      <a
                        href={role.href}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm font-medium text-[color:var(--brand-blue-strong)] hover:underline"
                      >
                        Voir le site ↗
                      </a>
                    ) : null}
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ──────────────────── CONTACT ──────────────────── */}
      <section
        id="contact"
        aria-labelledby="jobs-contact-heading"
        className="qclay-section qclay-scroll-reveal cv-auto px-6 py-20 lg:px-10 lg:py-24"
      >
        <div className="qclay-reveal-stack mx-auto flex max-w-2xl flex-col items-center text-center">
          <h2
            id="jobs-contact-heading"
            className="text-[clamp(1.875rem,3.5vw,3rem)] font-semibold leading-[1.1] tracking-tight"
          >
            Parlons-en.
          </h2>

          <p className="mt-4 max-w-xl text-base leading-7 text-base-content/65">
            Je reste ouvert aux projets intéressants. Que vous recrutiez,
            cadriez un projet ou vouliez simplement parler JavaScript,
            écrivez-moi.
          </p>

          <div className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:justify-center">
            <a href="mailto:bruy.benoit@gmail.com" className={btnBlue}>
              Me contacter
              <span aria-hidden="true">→</span>
            </a>
            <a
              href="https://www.linkedin.com/in/benoit-bruynbroeck-a21214b4/"
              target="_blank"
              rel="noreferrer"
              className={btnGhost}
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/Fendry02"
              target="_blank"
              rel="noreferrer"
              className={btnGhost}
            >
              GitHub
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
