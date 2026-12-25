import { z } from 'zod';

export const SocialLinkSchema = z.object({
  id: z.string().min(1).max(32),
  label: z.string().min(1).max(40),
  url: z.string().url(),
});

export const SiteConfigSchema = z.object({
  brand: z.object({
    name: z.string().min(1).max(60),
    domain: z.string().url(),
    tagline: z.string().min(1).max(160),
    description: z.string().min(1).max(320),
    experienceYears: z.string().min(1).max(20),
  }),
  contact: z.object({
    phoneDisplay: z.string().min(5).max(30),
    phoneHref: z.string().min(5).max(30),
    whatsappNumber: z.string().regex(/^\d{8,15}$/),
    whatsappMessage: z.string().min(1).max(200),
    email: z.string().email().max(100),
    location: z.string().min(1).max(120),
    mapsUrl: z.string().url(),
  }),
  socials: z.array(SocialLinkSchema),
  aiNotice: z.string().min(10).max(240),
  legal: z.object({
    copyrightHolder: z.string().min(1).max(60),
    copyrightUrl: z.string().url(),
    termsHref: z.string().min(1),
    privacyHref: z.string().min(1),
  }),
});

export const NavLinkSchema = z.object({
  label: z.string().min(1).max(60),
  href: z.string().min(1).max(120),
  description: z.string().max(160).optional(),
  icon: z.string().max(40).optional(),
});

export const NavigationSchema = z.object({
  main: z.array(NavLinkSchema),
  megaMenuServices: z.array(
    z.object({
      slug: z.string().min(1).max(80),
      title: z.string().min(1).max(80),
      subtitle: z.string().min(1).max(160),
      href: z.string().min(1).max(120),
      icon: z.string().min(1).max(40),
    }),
  ),
  technologyDropdown: z.array(NavLinkSchema),
  footerColumns: z.array(
    z.object({
      title: z.string().min(1).max(40),
      links: z.array(NavLinkSchema),
      featuredProductSlug: z.string().min(1).max(60),
    }),
  ),
});

export const HeroSlideSchema = z.object({
  id: z.string().min(1).max(40),
  eyebrow: z.string().min(1).max(60),
  title: z.string().min(1).max(120),
  description: z.string().min(1).max(260),
  ctaLabel: z.string().min(1).max(40),
  ctaHref: z.string().min(1).max(120),
  secondaryCtaLabel: z.string().min(1).max(40),
  secondaryCtaHref: z.string().min(1).max(120),
  badge: z.string().min(1).max(60),
  accentVariant: z.enum(['accent', 'signal']),
  imageSrc: z.string().min(1).max(160),
  depthSrc: z.string().min(1).max(160),
  calloutTop: z.object({
    title: z.string().min(1).max(40),
    subtitle: z.string().min(1).max(60),
  }),
  calloutBottom: z.object({
    title: z.string().min(1).max(40),
    subtitle: z.string().min(1).max(60),
  }),
});

export const HeroDataSchema = z.object({
  slides: z.array(HeroSlideSchema).min(1),
  metrics: z.array(
    z.object({
      value: z.string().min(1).max(24),
      label: z.string().min(1).max(80),
    }),
  ),
});

export const FaqItemSchema = z.object({
  question: z.string().min(5).max(180),
  answer: z.string().min(10).max(500),
});

export const ServiceModuleSchema = z.object({
  id: z.string().min(1).max(40).optional(),
  title: z.string().min(1).max(80),
  badge: z.string().min(1).max(40),
  icon: z.string().min(1).max(40),
  accent: z.enum(['accent', 'signal', 'success', 'cyan', 'violet', 'amber']).optional().default('accent'),
  items: z.array(z.string().min(1).max(140)).min(1),
});

export const ServiceStatSchema = z.object({
  label: z.string().min(1).max(40),
  value: z.string().min(1).max(32),
  desc: z.string().min(1).max(90),
  accent: z.enum(['accent', 'text', 'signal']).optional().default('accent'),
});

export const ServiceSchema = z.object({
  slug: z.string().min(1).max(80),
  title: z.string().min(1).max(80),
  subtitle: z.string().min(1).max(140).optional(),
  shortDesc: z.string().min(1).max(200),
  fullDesc: z.string().min(1).max(800),
  icon: z.string().min(1).max(40),
  category: z.string().min(1).max(40),
  stats: z.array(ServiceStatSchema).optional(),
  modules: z.array(ServiceModuleSchema).optional(),
  highlights: z.array(z.string().min(1).max(120)).min(1),
  deliverables: z.array(z.string().min(1).max(140)).min(1),
  seoTitle: z.string().min(1).max(80),
  seoDescription: z.string().min(1).max(180),
  heroImage: z.string().min(1).max(160),
  heroDepth: z.string().min(1).max(160),
  faqs: z.array(FaqItemSchema),
});

export const ServicesDataSchema = z.array(ServiceSchema).min(1);

export const ProductSchema = z.object({
  slug: z.string().min(1).max(80),
  name: z.string().min(1).max(80),
  tagline: z.string().min(1).max(140),
  category: z.string().min(1).max(60),
  summary: z.string().min(1).max(320),
  description: z.string().min(1).max(900),
  features: z.array(z.string().min(1).max(140)).min(1),
  targetAudience: z.string().min(1).max(180),
  seoTitle: z.string().min(1).max(80),
  seoDescription: z.string().min(1).max(180),
  badge: z.string().min(1).max(40),
  icon: z.string().min(1).max(40),
  liveUrl: z.string().url().optional(),
  logoPath: z.string().min(1).max(160).optional(),
  featuredOnHome: z.boolean().default(false),
});

export const ProductsDataSchema = z.array(ProductSchema).min(1);

export const PortfolioItemSchema = z.object({
  id: z.string().min(1).max(60),
  title: z.string().min(1).max(80),
  category: z.string().min(1).max(60),
  serviceSlug: z.string().min(1).max(80),
  summary: z.string().min(1).max(260),
  technologies: z.array(z.string().min(1).max(40)).min(1),
  href: z.string().max(160).optional(),
});

export const PortfolioDataSchema = z.array(PortfolioItemSchema).min(1);

const NO_CONTROL_CHARS = /^[^\r\n\u0000-\u001F\u007F]*$/;

export const ContactPayloadSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Ingrese su nombre completo (mínimo 2 caracteres).')
    .max(80, 'Máximo 80 caracteres.')
    .regex(NO_CONTROL_CHARS, 'El nombre contiene caracteres no permitidos.'),
  email: z
    .string()
    .trim()
    .email('Ingrese un correo electrónico válido.')
    .max(100, 'Máximo 100 caracteres.')
    .regex(NO_CONTROL_CHARS, 'Correo electrónico inválido.'),
  phone: z
    .string()
    .trim()
    .max(20, 'Máximo 20 caracteres.')
    .regex(/^[+\d\s()-]*$/, 'Use solo números, espacios y símbolos + ( ) -.')
    .optional()
    .default(''),
  service: z
    .string()
    .trim()
    .max(80, 'Área de interés inválida.')
    .regex(NO_CONTROL_CHARS, 'Área de interés inválida.')
    .optional()
    .default('Consulta general'),
  message: z
    .string()
    .trim()
    .min(10, 'Describa brevemente su consulta (mínimo 10 caracteres).')
    .max(5000, 'Máximo 5000 caracteres.'),
  website: z.string().max(120).optional().default(''),
});

export type SiteConfig = z.infer<typeof SiteConfigSchema>;
export type NavigationData = z.infer<typeof NavigationSchema>;
export type HeroData = z.infer<typeof HeroDataSchema>;
export type ServiceItem = z.infer<typeof ServiceSchema>;
export type ProductItem = z.infer<typeof ProductSchema>;
export type PortfolioItem = z.infer<typeof PortfolioItemSchema>;
export type ContactPayload = z.infer<typeof ContactPayloadSchema>;
