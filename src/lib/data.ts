import rawSite from '@data/site.json';
import rawNavigation from '@data/navigation.json';
import rawHero from '@data/hero.json';
import rawServices from '@data/services.json';
import rawProducts from '@data/products.json';
import rawPortfolio from '@data/portfolio.json';

import {
  SiteConfigSchema,
  NavigationSchema,
  HeroDataSchema,
  ServicesDataSchema,
  ProductsDataSchema,
  PortfolioDataSchema,
  type SiteConfig,
  type NavigationData,
  type HeroData,
  type ServiceItem,
  type ProductItem,
  type PortfolioItem,
} from '@schemas/content';

export const siteConfig: SiteConfig = SiteConfigSchema.parse(rawSite);
export const navigationData: NavigationData = NavigationSchema.parse(rawNavigation);
export const heroData: HeroData = HeroDataSchema.parse(rawHero);
export const servicesData: ServiceItem[] = ServicesDataSchema.parse(rawServices);
export const productsData: ProductItem[] = ProductsDataSchema.parse(rawProducts);
export const portfolioData: PortfolioItem[] = PortfolioDataSchema.parse(rawPortfolio);

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return servicesData.find((item) => item.slug === slug);
}

export function getProductBySlug(slug: string): ProductItem | undefined {
  return productsData.find((item) => item.slug === slug);
}

export function getWhatsAppHref(customMessage?: string): string {
  const text = encodeURIComponent(customMessage ?? siteConfig.contact.whatsappMessage);
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${text}`;
}
