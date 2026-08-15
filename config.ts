/**
 * Centralized site content configuration.
 * Replace values here or connect to Supabase site_content table for CMS.
 * Statistics marked as PLACEHOLDER — replace with real metrics when available.
 */

export const siteConfig = {
  name: "ONE Telecom",
  tagline: "Connecting Your World",
  description:
    "Powerful connectivity. Reliable infrastructure. Technology built for what comes next.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://onetelecom.example.com",
  contactEmail: "connect@onetelecom.example.com",
  phone: "+1 (555) 010-ONE1",
  address: "Global Network Operations",
  social: {
    twitter: "https://x.com/onetelecom",
    linkedin: "https://linkedin.com/company/onetelecom",
  },
} as const;

export const heroContent = {
  headline: "CONNECTING YOUR WORLD.",
  subheadline:
    "Powerful connectivity. Reliable infrastructure. Technology built for what comes next.",
  primaryCta: "Explore Connectivity",
  secondaryCta: "Talk to ONE Telecom",
} as const;

export const chapters = [
  {
    id: "connection",
    number: "01",
    title: "THE CONNECTION",
    message: "Everything starts with a connection.",
  },
  {
    id: "network",
    number: "02",
    title: "THE NETWORK",
    message: "One network. Thousands of possibilities.",
  },
  {
    id: "speed",
    number: "03",
    title: "THE SPEED",
    message: "Speed without compromise.",
  },
  {
    id: "infrastructure",
    number: "04",
    title: "THE INFRASTRUCTURE",
    message: "Technology engineered for reliability.",
  },
  {
    id: "coverage",
    number: "05",
    title: "THE COVERAGE",
    message: "Stay connected wherever you go.",
  },
  {
    id: "future",
    number: "06",
    title: "THE FUTURE",
    message: "Building the infrastructure of tomorrow.",
  },
  {
    id: "identity",
    number: "07",
    title: "ONE TELECOM",
    message: "ONE CONNECTION. ENDLESS POSSIBILITIES.",
    cta: "Start Your Connection",
  },
] as const;

export const services = [
  {
    id: "internet",
    number: "01",
    title: "Internet Connectivity",
    description:
      "Reliable high speed internet solutions for homes and businesses.",
    slug: "internet-connectivity",
  },
  {
    id: "enterprise",
    number: "02",
    title: "Enterprise Connectivity",
    description:
      "High performance networking solutions designed for organizations.",
    slug: "enterprise-connectivity",
  },
  {
    id: "fiber",
    number: "03",
    title: "Fiber Connectivity",
    description: "Fast and reliable fiber based infrastructure.",
    slug: "fiber-connectivity",
  },
  {
    id: "wireless",
    number: "04",
    title: "Wireless Connectivity",
    description: "Modern wireless communication solutions.",
    slug: "wireless-connectivity",
  },
  {
    id: "infrastructure",
    number: "05",
    title: "Network Infrastructure",
    description: "Professional networking and telecom infrastructure.",
    slug: "network-infrastructure",
  },
  {
    id: "business",
    number: "06",
    title: "Business Solutions",
    description: "Technology solutions designed around business requirements.",
    slug: "business-solutions",
  },
] as const;

/** PLACEHOLDER metrics — replace with real company data */
export const statistics = [
  {
    id: "reliability",
    value: "99.9%",
    label: "Network Reliability",
    isPlaceholder: true,
  },
  {
    id: "speed",
    value: "High Speed",
    label: "Connectivity",
    isPlaceholder: true,
  },
  {
    id: "monitoring",
    value: "24/7",
    label: "Network Monitoring",
    isPlaceholder: true,
  },
  {
    id: "enterprise",
    value: "Enterprise",
    label: "Infrastructure",
    isPlaceholder: true,
  },
] as const;

export const values = [
  {
    id: "reliability",
    title: "Reliability",
    description:
      "Infrastructure designed to maintain stable connections under real-world conditions.",
  },
  {
    id: "performance",
    title: "High Performance",
    description:
      "Optimized pathways and modern protocols for low latency and high throughput.",
  },
  {
    id: "infrastructure",
    title: "Modern Infrastructure",
    description:
      "Fiber-first architecture with intelligent routing and redundant systems.",
  },
  {
    id: "support",
    title: "Responsive Support",
    description:
      "Dedicated teams monitoring and supporting networks around the clock.",
  },
  {
    id: "scalable",
    title: "Scalable Solutions",
    description:
      "Architectures that grow with demand without compromising stability.",
  },
  {
    id: "future",
    title: "Future Ready Technology",
    description:
      "Built for emerging workloads, edge computing, and next-generation connectivity.",
  },
] as const;

export const techLayers = [
  { id: "user", label: "USER" },
  { id: "access", label: "ACCESS NETWORK" },
  { id: "fiber", label: "FIBER" },
  { id: "core", label: "CORE NETWORK" },
  { id: "datacenter", label: "DATA CENTER" },
  { id: "cloud", label: "CLOUD" },
  { id: "global", label: "GLOBAL NETWORK" },
] as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/#solutions", label: "Solutions" },
  { href: "/#network", label: "Network" },
  { href: "/#technology", label: "Technology" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
] as const;
