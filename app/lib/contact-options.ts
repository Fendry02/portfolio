// Kept free of zod so client components can import it without pulling the
// validation library into the browser bundle.
export const PROJECT_TYPES = [
  'Solutions IA',
  'Site vitrine',
  'Application web et mobile',
  'Formation IA',
  'Autre',
] as const
