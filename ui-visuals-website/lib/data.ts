import fs from "node:fs";
import path from "node:path";
import {
  ApiError,
  apiFetch,
  type AlumniItem,
  type Blog,
  type BlogCategory,
  type EventCategory,
  type EventItem,
  type PersonGroup,
  type PersonItem,
  type TestimonialItem,
} from "@/lib/api";
import { BLOG_POSTS, getBlogPostById } from "@/lib/blogs";
import { ALL_EVENTS, EVENTS_DIRECTORY, FEATURED_EVENT, getEventById } from "@/lib/events";

function resolveImageSrc(src?: string): string | undefined {
  if (!src) return undefined;
  if (src.startsWith("http://") || src.startsWith("https://")) {
    return src;
  }
  if (src.startsWith("/")) {
    const filePath = path.join(process.cwd(), "public", src.slice(1));
    return fs.existsSync(filePath) ? src : undefined;
  }
  return undefined;
}

// ---------------------------------------------------------------------------
// Local fallbacks (used only if the Express API is unreachable, e.g. offline build)
// ---------------------------------------------------------------------------
const FALLBACK_ALUMNI: AlumniItem[] = [
  {
    id: "alum-featured-1",
    name: "Kritish Dhakal",
    role: "Graphics Designer · BigBrackets",
    imageSrc: "/images/alum-kritish.png",
    instagramUrl: "https://instagram.com",
    linkedinUrl: "https://linkedin.com",
    behanceUrl: "https://behance.net",
    isFeatured: true,
    tenure: "Led UI Visuals · 2025 – 2026",
    bio: "Kritish served as a steering leader of UI Visuals from 2025 to 2026, helping shape the community’s direction and strengthen its creative vision. He also served as a community advisor from 2026 to 2027. Today, he is a graphic designer at BigBrackets.",
    order: 0,
  },
  {
    id: "alum-featured-2",
    name: "Aryamaditya Mathema",
    role: "Graphic Designer · UI Visuals",
    imageSrc: "/images/alum-second.png",
    linkedinUrl: "https://www.linkedin.com/search/results/people/?keywords=Aryamaditya%20Mathema",
    isFeatured: true,
    tenure: "UI Visuals member since 2024 · Designer since 2025",
    bio: "Aryamaditya joined UI Visuals in 2024 and has worked as a Graphic Designer since 2025. His work focuses on graphic design and UI/UX.",
    order: 1,
  },
  ...Array.from({ length: 9 }, (_, index) => ({
    id: `alum-${index + 1}`,
    name: "Bishal Saud",
    role: "Steering Member",
    instagramUrl: "https://instagram.com",
    linkedinUrl: "https://linkedin.com",
    isFeatured: false,
    order: index + 2,
  })),
];

const FALLBACK_PEOPLE: PersonItem[] = [
  {
    id: "person-dipesh",
    name: "Dipesh Shrestha",
    role: "Herald DevCorps Head",
    group: "devcorps_head",
    imageSrc: "/images/person-dipesh.png",
    order: 0,
  },
  {
    id: "person-anuj",
    name: "Anuj Pratap Singh",
    role: "Steering Leader, 2026",
    group: "steering_leader",
    imageSrc: "/images/person-anuj.png",
    order: 1,
  },
  {
    id: "person-lasata",
    name: "Lasata Maharjan",
    role: "Steering Leader, 2026",
    group: "steering_leader",
    imageSrc: "/images/person-lasata.png",
    order: 2,
  },
  {
    id: "person-prajwal",
    name: "Prajwal Tamang",
    role: "Creative Lead",
    group: "circle_lead",
    imageSrc: "/images/person-prajwal.png",
    order: 3,
  },
  {
    id: "person-reshu",
    name: "Reshu Maharjan",
    role: "Communications Lead",
    group: "circle_lead",
    imageSrc: "/images/person-reshu.png",
    order: 4,
  },
  {
    id: "person-shubham",
    name: "Shubham Pant",
    role: "Development Lead",
    group: "circle_lead",
    imageSrc: "/images/person-shubham.png",
    order: 5,
  },
  {
    id: "person-yash",
    name: "Yash Bajracharya",
    role: "Operations Lead",
    group: "circle_lead",
    imageSrc: "/images/person-yash.png",
    order: 6,
  },
  {
    id: "person-aarakshree",
    name: "Aarakshree Singh",
    role: "Steering Member",
    group: "steering_member",
    order: 7,
  },
  {
    id: "person-agraj",
    name: "Agraj Pratap Singh",
    role: "Steering Member",
    group: "steering_member",
    order: 8,
  },
  {
    id: "person-amitabha",
    name: "Amitabha Shakya",
    role: "Steering Member",
    group: "steering_member",
    order: 9,
  },
  {
    id: "person-bibika",
    name: "Bibika Shrestha",
    role: "Steering Member",
    group: "steering_member",
    order: 10,
  },
  {
    id: "person-bishal",
    name: "Bishal Saud",
    role: "Steering Member",
    group: "steering_member",
    order: 11,
  },
  {
    id: "person-dawa",
    name: "Dawa Tamang",
    role: "Steering Member",
    group: "steering_member",
    order: 12,
  },
];

const FALLBACK_TESTIMONIALS: TestimonialItem[] = [
  {
    id: "quote-aman",
    quote:
      "“Being part of UI Visuals has enriched my college life by helping me grow through creativity, collaboration, leadership, and design. It’s more than a community. It’s a family that shapes future creators.”",
    name: "Aman Kumar Mahato",
    role: "Former Steering Leader",
    avatarSrc: "/images/quote-aman.png",
    order: 0,
  },
  {
    id: "quote-kenab",
    quote:
      "“I grew from a member into a mentor through events like Design Xplore and winning Community of the Year. UI Visuals has shaped my skills, growth, and memories.”",
    name: "Kenab Kushal KC",
    role: "Former Steering Leader",
    avatarSrc: "/images/quote-kenab.png",
    order: 1,
  },
  {
    id: "quote-saurav",
    quote:
      "“As the Steering Leader and Design Head of UI Visuals in 2022/23, I’m proud to have contributed to a passionate community, collaborated with talented individuals, and helped shape its future.”",
    name: "Saurav Adhikari",
    role: "Former Steering Leader",
    avatarSrc: "/images/quote-saurav.png",
    order: 2,
  },
];

function toFallbackEvent(
  event: (typeof ALL_EVENTS)[number],
  isFeatured: boolean
): EventItem {
  return {
    ...event,
    isFeatured,
  };
}

// ---------------------------------------------------------------------------
// Blogs
// ---------------------------------------------------------------------------
export async function fetchBlogs(params?: {
  category?: BlogCategory;
  search?: string;
}): Promise<Blog[]> {
  const query = new URLSearchParams();
  if (params?.category) query.set("category", params.category);
  if (params?.search) query.set("search", params.search);
  const qs = query.toString();

  try {
    const blogs = await apiFetch<Blog[]>(`/blogs${qs ? `?${qs}` : ""}`, {
      cache: "no-store",
    });
    return blogs.map((blog) => ({
      ...blog,
      imageSrc: resolveImageSrc(blog.imageSrc),
    }));
  } catch {
    return BLOG_POSTS.filter((post) => {
      if (params?.category && post.category !== params.category) return false;
      if (
        params?.search &&
        !post.cardTitle.toLowerCase().includes(params.search.toLowerCase())
      ) {
        return false;
      }
      return true;
    });
  }
}

export async function fetchBlogById(id: string): Promise<Blog | null> {
  try {
    const blog = await apiFetch<Blog>(`/blogs/${encodeURIComponent(id)}`, {
      cache: "no-store",
    });
    return { ...blog, imageSrc: resolveImageSrc(blog.imageSrc) };
  } catch (err) {
    if (err instanceof ApiError && err.status === 404) {
      return null;
    }
    return getBlogPostById(id) ?? null;
  }
}

// ---------------------------------------------------------------------------
// Events
// ---------------------------------------------------------------------------
export async function fetchEvents(params?: {
  category?: EventCategory;
  featured?: boolean;
}): Promise<EventItem[]> {
  const query = new URLSearchParams();
  if (params?.category) query.set("category", params.category);
  if (typeof params?.featured === "boolean") {
    query.set("featured", String(params.featured));
  }
  const qs = query.toString();

  try {
    const events = await apiFetch<EventItem[]>(`/events${qs ? `?${qs}` : ""}`, {
      cache: "no-store",
    });
    return events.map((event) => ({
      ...event,
      imageSrc: resolveImageSrc(event.imageSrc),
    }));
  } catch {
    const fallbackAll: EventItem[] = [
      toFallbackEvent(FEATURED_EVENT, true),
      ...EVENTS_DIRECTORY.map((e) => toFallbackEvent(e, false)),
    ];
    return fallbackAll.filter((event) => {
      if (params?.category && event.category !== params.category) return false;
      if (
        typeof params?.featured === "boolean" &&
        event.isFeatured !== params.featured
      ) {
        return false;
      }
      return true;
    });
  }
}

export async function fetchEventById(id: string): Promise<EventItem | null> {
  try {
    const event = await apiFetch<EventItem>(
      `/events/${encodeURIComponent(id)}`,
      { cache: "no-store" }
    );
    return { ...event, imageSrc: resolveImageSrc(event.imageSrc) };
  } catch (err) {
    if (err instanceof ApiError && err.status === 404) {
      return null;
    }
    const local = getEventById(id);
    return local ? toFallbackEvent(local, local.id === FEATURED_EVENT.id) : null;
  }
}

// ---------------------------------------------------------------------------
// Alumni
// ---------------------------------------------------------------------------
export async function fetchAlumni(params?: {
  featured?: boolean;
}): Promise<AlumniItem[]> {
  const query = new URLSearchParams();
  if (typeof params?.featured === "boolean") {
    query.set("featured", String(params.featured));
  }
  const qs = query.toString();

  try {
    const alumni = await apiFetch<AlumniItem[]>(
      `/alumni${qs ? `?${qs}` : ""}`,
      { cache: "no-store" }
    );
    return alumni.map((item) => ({
      ...item,
      imageSrc: resolveImageSrc(item.imageSrc),
    }));
  } catch {
    if (typeof params?.featured === "boolean") {
      return FALLBACK_ALUMNI.filter((a) => a.isFeatured === params.featured);
    }
    return FALLBACK_ALUMNI;
  }
}

// ---------------------------------------------------------------------------
// People
// ---------------------------------------------------------------------------
export async function fetchPeople(params?: {
  group?: PersonGroup;
}): Promise<PersonItem[]> {
  const query = new URLSearchParams();
  if (params?.group) query.set("group", params.group);
  const qs = query.toString();

  try {
    const people = await apiFetch<PersonItem[]>(
      `/people${qs ? `?${qs}` : ""}`,
      { cache: "no-store" }
    );
    return people.map((person) => ({
      ...person,
      imageSrc: resolveImageSrc(person.imageSrc),
    }));
  } catch {
    if (params?.group) {
      return FALLBACK_PEOPLE.filter((p) => p.group === params.group);
    }
    return FALLBACK_PEOPLE;
  }
}

// ---------------------------------------------------------------------------
// Testimonials
// ---------------------------------------------------------------------------
export async function fetchTestimonials(): Promise<TestimonialItem[]> {
  try {
    const testimonials = await apiFetch<TestimonialItem[]>("/testimonials", {
      cache: "no-store",
    });
    return testimonials.map((item) => ({
      ...item,
      avatarSrc: resolveImageSrc(item.avatarSrc),
    }));
  } catch {
    return FALLBACK_TESTIMONIALS;
  }
}
