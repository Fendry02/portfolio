import { CheckIcon } from '@phosphor-icons/react/dist/ssr'
import Image from 'next/image'

import profile from '@/public/profile.jpg'
import citizenplane from '@/public/works/citizenplane.webp'
import businessDecision from '@/public/works/business-decision-mark.webp'
import openclassrooms from '@/public/works/openclassrooms.webp'
import {
  ButtonGroup,
  ButtonLink,
  PageHero,
  Section,
  SectionHeader,
  container,
} from '../components/apso'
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
      { name: 'Vue.js', detail: '6+ ans' },
      { name: 'React / Next.js', detail: '5+ ans' },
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
    text: 'Pratique des SDK OpenAI et Anthropic : prompt engineering, function calling, pipelines RAG et agents, utilisés par de vrais clients, en production.',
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

const portraitBadge = (
  <svg
    aria-hidden="true"
    viewBox="0 0 16 16"
    className="h-3 w-3 text-[color:var(--brand-blue-strong)]"
    fill="currentColor"
  >
    <path d="M8 1.5a4.5 4.5 0 0 0-4.5 4.5c0 3.2 4.05 7.92 4.22 8.12a.36.36 0 0 0 .56 0C8.45 13.92 12.5 9.2 12.5 6A4.5 4.5 0 0 0 8 1.5Zm0 6.25A1.75 1.75 0 1 1 8 4.25a1.75 1.75 0 0 1 0 3.5Z" />
  </svg>
)

export default function Jobs() {
  return (
    <main id="home" className="text-base-content">
      <JsonLd data={jobsJsonLd} />

      {/* ─────────────────────────── HERO ─────────────────────────── */}
      <PageHero
        headingId="jobs-hero-heading"
        breadcrumbs={[{ name: 'Accueil', href: '/' }, { name: 'Parcours' }]}
        title={
          <>
            Je suis Benoit,{' '}
            <span className="text-[color:var(--brand-blue-strong)]">
              Tech Lead JavaScript.
            </span>
          </>
        }
        intro="Développeur full stack, l’IA intégrée à ma façon de travailler, je transforme des idées produit complexes en plateformes web qui tiennent la charge, de la base de données à l’interface. Je tiens à un code propre, une architecture saine et des produits réellement utilisés."
        actions={
          <ButtonGroup>
            <ButtonLink href="/realisations">Voir mes réalisations</ButtonLink>
            <ButtonLink
              href="mailto:bruy.benoit@gmail.com"
              variant="ghost"
              icon={false}
            >
              Me contacter
            </ButtonLink>
          </ButtonGroup>
        }
        aside={
          <div className="apso-card mx-auto w-full max-w-md p-3 lg:max-w-none">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[0.875rem] sm:aspect-square">
              <Image
                src={profile}
                alt="Portrait de Benoit Bruynbroeck"
                fill
                priority
                sizes="(max-width: 640px) 90vw, (max-width: 1024px) 448px, 480px"
                className="object-cover object-[center_32%]"
              />
              <div className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-lg border border-[color:var(--surface-line)] bg-[color:var(--surface-page)]/80 px-2.5 py-1 text-[13px] font-medium text-base-content/80 backdrop-blur">
                {portraitBadge}
                Lyon, France
              </div>
            </div>
            <dl className="flex items-center gap-3.5 px-3 pb-2 pt-4">
              <dt className="order-2 text-left text-sm leading-snug text-base-content/65">
                ans
                <br />
                d’expérience
              </dt>
              <dd className="apso-h3 order-1 text-4xl leading-none text-[color:var(--brand-blue-strong)]">
                10
                <span className="align-top text-2xl">+</span>
              </dd>
            </dl>
          </div>
        }
      >
        <dl className="grid gap-3 sm:grid-cols-3">
          {stats.map((s) => (
            <div key={s.label} className="apso-chip flex flex-col-reverse">
              <dt className="mt-1 text-sm text-base-content/60">{s.label}</dt>
              <dd className="apso-h3 text-3xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </PageHero>

      {/* ──────────────────── AI-AUGMENTED WORKFLOW ──────────────────── */}
      <Section labelledBy="ai-heading">
        <div className="apso-card p-7 sm:p-10 lg:p-12">
          <div className="grid gap-10 lg:grid-cols-[0.4fr_0.6fr] lg:gap-14">
            <div>
              <h2 id="ai-heading" className="apso-h2">
                L’IA fait partie de ma façon de livrer
              </h2>

              <p className="apso-lead mt-5 max-w-md">
                J’utilise les outils d’IA comme mon éditeur de code : en
                permanence. Des livraisons plus rapides, moins d’erreurs bêtes,
                et plus d’attention pour les décisions qui comptent.
              </p>

              <ul className="mt-7 flex flex-wrap gap-2">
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
                  <li
                    key={tag}
                    className="rounded-lg bg-[color:var(--surface-raised)] px-2.5 py-1 text-sm font-medium text-base-content/80"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </div>

            <ol className="grid gap-3 sm:grid-cols-2">
              {aiPractices.map((p, index) => (
                <li
                  key={p.title}
                  className="flex flex-col rounded-[0.875rem] bg-[color:var(--surface-raised)] p-5"
                >
                  <span className="apso-step-index" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-5 text-base font-semibold leading-tight tracking-tight">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-base leading-7 text-base-content/65">
                    {p.text}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Section>

      {/* ──────────────────── APPROACH / PHILOSOPHY ──────────────────── */}
      <Section labelledBy="approach-heading">
        <div className="grid gap-10 lg:grid-cols-[0.42fr_0.58fr] lg:gap-16">
          <div>
            <h2 id="approach-heading" className="apso-h2">
              Trois principes, appliqués partout
            </h2>
            <p className="apso-lead mt-5 max-w-md">
              J’écris du code qui a une raison d’être, je justifie mes choix
              d’architecture et je construis des solutions faites pour durer
              bien après leur première version.
            </p>
          </div>

          <ol className="grid gap-3">
            {principles.map((p, index) => (
              <li key={p.title} className="apso-card flex gap-5 p-6">
                <span className="apso-step-index shrink-0" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="text-lg font-semibold tracking-tight">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-base leading-7 text-base-content/65">
                    {p.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* ──────────────────── SKILLS ──────────────────── */}
      <Section id="skills" labelledBy="skills-heading">
        <SectionHeader
          id="skills-heading"
          title="De la base de données au navigateur"
        />

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {skills.map((group) => (
            <article key={group.title} className="apso-card flex flex-col p-7">
              <h3 className="apso-h3 text-2xl">{group.title}</h3>
              <p className="mt-3 text-base leading-7 text-base-content/65">
                {group.pitch}
              </p>

              <ul className="mt-6 divide-y divide-[color:var(--surface-line)] border-t border-[color:var(--surface-line)]">
                {group.items.map((item) => (
                  <li
                    key={item.name}
                    className="flex items-center justify-between py-2.5 text-base"
                  >
                    <span className="font-medium tracking-tight">
                      {item.name}
                    </span>
                    <span className="rounded-md bg-[color:var(--surface-raised)] px-2 py-0.5 text-sm tabular-nums text-base-content/70">
                      {item.detail}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Section>

      {/* ──────────────────── EXPERIENCE ──────────────────── */}
      <Section id="experience" labelledBy="experience-heading">
        <SectionHeader
          id="experience-heading"
          title="Les postes, projets et équipes qui m’ont formé"
        />

        <ol className="relative mt-12 space-y-4">
          {roles.map((role) => (
            <li key={`${role.period}-${role.company}`}>
              <article className="apso-card grid gap-5 p-6 sm:p-7 md:grid-cols-[170px_1fr_auto] md:items-start md:gap-8">
                <div className="flex items-center gap-3 md:flex-col md:items-start md:gap-3">
                  {role.image ? (
                    <Image
                      src={role.image}
                      alt={`Logo ${role.company}`}
                      width={48}
                      height={48}
                      className="h-12 w-12 shrink-0 rounded-xl bg-white object-cover"
                    />
                  ) : (
                    <div
                      aria-hidden="true"
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[color:var(--surface-raised)] text-sm font-semibold text-base-content/70"
                    >
                      {role.company.slice(0, 2).toUpperCase()}
                    </div>
                  )}
                  <time className="text-sm tabular-nums text-base-content/60">
                    {role.period}
                  </time>
                </div>

                <div>
                  <p className="text-sm font-medium text-[color:var(--brand-blue-strong)]">
                    {role.company}
                  </p>
                  <h3 className="apso-h3 mt-1.5 text-2xl">{role.title}</h3>
                  <p className="mt-3 text-base leading-7 text-base-content/65">
                    {role.summary}
                  </p>

                  {role.highlights.length > 0 && (
                    <ul className="mt-5 grid gap-2.5">
                      {role.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-start gap-3 leading-7"
                        >
                          <span className="apso-check mt-1" aria-hidden="true">
                            <CheckIcon size={11} weight="bold" />
                          </span>
                          <span className="text-base-content/80">{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {role.stack.length > 0 && (
                    <ul className="mt-5 flex flex-wrap gap-1.5">
                      {role.stack.map((s) => (
                        <li
                          key={s}
                          className="rounded-md bg-[color:var(--surface-raised)] px-2 py-0.5 text-sm font-medium text-base-content/75"
                        >
                          {s}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {role.href ? (
                  <div className="flex md:justify-end">
                    <a
                      href={role.href}
                      target="_blank"
                      rel="noreferrer"
                      className="interactive text-sm font-medium text-[color:var(--brand-blue-strong)] hover:underline"
                    >
                      Voir le site ↗
                    </a>
                  </div>
                ) : null}
              </article>
            </li>
          ))}
        </ol>
      </Section>

      {/* ──────────────────── CONTACT ──────────────────── */}
      <section
        id="contact"
        aria-labelledby="jobs-contact-heading"
        className="surface-light mt-10 py-20 lg:py-28"
      >
        <div className={`${container} flex flex-col items-center text-center`}>
          <h2
            id="jobs-contact-heading"
            className="apso-h2 text-[clamp(2.4rem,5vw,3.75rem)]"
          >
            Parlons-en.
          </h2>

          <p className="mt-6 max-w-xl text-base leading-7 text-base-content/70 md:text-lg md:leading-8">
            Je reste ouvert aux projets intéressants. Que vous recrutiez,
            cadriez un projet ou vouliez simplement parler JavaScript,
            écrivez-moi.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <ButtonLink href="mailto:bruy.benoit@gmail.com">
              Me contacter
            </ButtonLink>
            <a
              href="https://www.linkedin.com/in/benoit-bruynbroeck-a21214b4/"
              target="_blank"
              rel="noreferrer"
              className="interactive rounded-[0.625rem] border border-[color:var(--surface-line)] px-[1.125rem] py-2.5 text-[0.9375rem] font-medium text-base-content/80 hover:border-base-content/40 hover:text-base-content"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/Fendry02"
              target="_blank"
              rel="noreferrer"
              className="interactive rounded-[0.625rem] border border-[color:var(--surface-line)] px-[1.125rem] py-2.5 text-[0.9375rem] font-medium text-base-content/80 hover:border-base-content/40 hover:text-base-content"
            >
              GitHub
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
