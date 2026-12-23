import { services } from "@/data/services";
import { industries } from "@/data/industries";
import { posts, projects, jobs } from "@/data/site";
import { getAllTeamRoles } from "@/data/dedicated-team";

export const library = [
  ...services.map((item) => ({
    title: item.title,
    category: "Services",
    detail: item.tagline,
    href: `/services/${item.slug}`,
  })),
  ...industries.map((item) => ({
    title: item.title,
    category: "Industries",
    detail: item.tagline,
    href: `/industries/${item.slug}`,
  })),
  ...projects.map((item) => ({
    title: item.title,
    category: "Portfolio",
    detail: `${item.client} · ${item.industry}`,
    href: `/portfolio/${item.slug}`,
  })),
  ...posts.map((item) => ({
    title: item.title,
    category: "Blog",
    detail: `${item.author} · ${item.date}`,
    href: `/blog/${item.slug}`,
  })),
  ...jobs.map((item) => ({
    title: item.title,
    category: "Careers",
    detail: `${item.team} · ${item.location}`,
    href: `/careers/${item.slug}`,
  })),
  ...getAllTeamRoles().map((item) => ({
    title: item.title,
    category: "Dedicated team",
    detail: item.categoryTitle,
    href: `/dedicated-team/${item.slug}`,
  })),
  ...[
    { title: "Home", href: "/" },
    { title: "About us", href: "/about" },
    { title: "Contact", href: "/contact" },
    { title: "Schedule a call", href: "/schedule-call" },
  ].map((item) => ({
    ...item,
    category: "Pages",
    detail: "Main website page",
  })),
];
export const libraryCategories = [
  ...new Set(library.map((item) => item.category)),
];
