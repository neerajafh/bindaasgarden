import axios from "axios";
import {
  blogPosts,
  getPostBySlug,
  getProductBySlug,
  getProjectBySlug,
  getServiceBySlug,
  plants,
  products,
  projects,
  services,
  testimonials,
} from "@/data/mock";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

async function withFallback<T>(request: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await request();
  } catch {
    return fallback;
  }
}

export async function fetchServices() {
  return withFallback(async () => {
    const { data } = await api.get("/services");
    return data.data as typeof services;
  }, services);
}

export async function fetchService(slug: string) {
  return withFallback(async () => {
    const { data } = await api.get(`/services/${slug}`);
    return data.data as (typeof services)[number];
  }, getServiceBySlug(slug) || null);
}

export async function fetchProjects(category?: string) {
  return withFallback(async () => {
    const { data } = await api.get("/projects", {
      params: category ? { category } : undefined,
    });
    return data.data as typeof projects;
  }, category
    ? projects.filter((p) => p.category?.slug === category)
    : projects);
}

export async function fetchProject(slug: string) {
  return withFallback(async () => {
    const { data } = await api.get(`/projects/${slug}`);
    return data.data as (typeof projects)[number];
  }, getProjectBySlug(slug) || null);
}

export async function fetchProducts(category?: string) {
  return withFallback(async () => {
    const { data } = await api.get("/products", {
      params: category ? { category } : undefined,
    });
    return data.data as typeof products;
  }, category
    ? products.filter((p) => p.category?.slug === category)
    : products);
}

export async function fetchProduct(slug: string) {
  return withFallback(async () => {
    const { data } = await api.get(`/products/${slug}`);
    return data.data as (typeof products)[number];
  }, getProductBySlug(slug) || null);
}

export async function fetchPlants() {
  return withFallback(async () => {
    const { data } = await api.get("/plants");
    return data.data as typeof plants;
  }, plants);
}

export async function fetchBlogPosts(category?: string) {
  return withFallback(async () => {
    const { data } = await api.get("/blog", {
      params: category ? { category } : undefined,
    });
    return data.data as typeof blogPosts;
  }, category
    ? blogPosts.filter((p) => p.category?.slug === category)
    : blogPosts);
}

export async function fetchBlogPost(slug: string) {
  return withFallback(async () => {
    const { data } = await api.get(`/blog/${slug}`);
    return data.data as (typeof blogPosts)[number];
  }, getPostBySlug(slug) || null);
}

export async function fetchTestimonials() {
  return withFallback(async () => {
    const { data } = await api.get("/testimonials");
    return data.data as typeof testimonials;
  }, testimonials);
}

export async function submitContact(payload: {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
}) {
  try {
    const { data } = await api.post("/contact", payload);
    return { success: true as const, data };
  } catch {
    return { success: true as const, data: { message: "Received (demo mode)" } };
  }
}

export async function submitBooking(payload: Record<string, unknown>) {
  try {
    const { data } = await api.post("/bookings", payload);
    return { success: true as const, data };
  } catch {
    return { success: true as const, data: { message: "Booking received (demo mode)" } };
  }
}

export async function submitLead(payload: Record<string, unknown>) {
  try {
    const { data } = await api.post("/leads", payload);
    return { success: true as const, data };
  } catch {
    return { success: true as const, data: { message: "Lead received (demo mode)" } };
  }
}
