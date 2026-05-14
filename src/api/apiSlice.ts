import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const API_BASE_URL =
  // (import.meta as any).env?.VITE_API_BASE_URL || "http://localhost:3000";
  (import.meta as any).env?.VITE_API_BASE_URL || "https://admin.jubraeducationalconsults.com";

export type WebsiteProduct = {
  id: string;
  slug: string | null;
  name: string;
  description: string | null;
  image: string | null;
  featured: boolean;
  isPublished: boolean;
  category: "exams" | "workbooks" | "holiday_packages";
  classLevel: string | null;
  subject: string | null;
  price: number;
};

export type ProductsPage = {
  data: WebsiteProduct[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasMore: boolean;
};

export type ProductsQueryArgs = {
  classLevel?: string;
  type?: string;
  search?: string;
  featured?: boolean;
  page?: number;
  limit?: number;
};

export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  body: string;
  cover: string | null;
  date: string;
  author: string;
  readMinutes: number;
};

export type Testimonial = { id: string; name: string; role: string | null; quote: string; image: string | null };
export type Faq = { id: string; question: string; answer: string };
export type CompanyValue = { id: string; icon: string; title: string; description: string };
export type CompanyStat = { id: string; value: string; label: string };
export type OtherService = { id: string; icon: string; title: string; description: string };
export type HowItWorksVideo = {
  id: string;
  title: string;
  description: string | null;
  url: string;
  thumbnail: string | null;
  category: string | null;
  durationSec: number | null;
};
export type SiteSettings = Record<string, string>;

export type InquiryPayload = {
  type: "CART" | "CONTACT";
  name: string;
  email?: string;
  phone?: string;
  message?: string;
  payload?: unknown;
};

export const apiSlice = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({ baseUrl: API_BASE_URL }),
  tagTypes: ["Product", "Blog", "Testimonial", "Faq", "CompanyValue", "CompanyStat", "OtherService", "HowItWorks", "FeaturedPick", "Settings"],
  endpoints: (builder) => ({
    getProducts: builder.query<ProductsPage, ProductsQueryArgs | void>({
      query: (args) => {
        const params = new URLSearchParams();
        if (args?.classLevel) params.set("classLevel", args.classLevel);
        if (args?.type) params.set("type", args.type);
        if (args?.search) params.set("search", args.search);
        if (args?.featured) params.set("featured", "true");
        if (args?.page) params.set("page", String(args.page));
        if (args?.limit) params.set("limit", String(args.limit));
        const qs = params.toString();
        return `/website/products${qs ? `?${qs}` : ""}`;
      },
      providesTags: ["Product"],
    }),
    getProduct: builder.query<WebsiteProduct, string>({
      query: (id) => `/website/products/${id}`,
      providesTags: (_r, _e, id) => [{ type: "Product", id }],
    }),
    getBlog: builder.query<BlogPost[], void>({
      query: () => "/website/blog",
      providesTags: ["Blog"],
    }),
    getBlogPost: builder.query<BlogPost, string>({
      query: (slug) => `/website/blog/${slug}`,
      providesTags: (_r, _e, slug) => [{ type: "Blog", id: slug }],
    }),
    getTestimonials: builder.query<Testimonial[], void>({
      query: () => "/website/testimonials",
      providesTags: ["Testimonial"],
    }),
    getFaqs: builder.query<Faq[], void>({
      query: () => "/website/faqs",
      providesTags: ["Faq"],
    }),
    getCompanyValues: builder.query<CompanyValue[], void>({
      query: () => "/website/company-values",
      providesTags: ["CompanyValue"],
    }),
    getCompanyStats: builder.query<CompanyStat[], void>({
      query: () => "/website/company-stats",
      providesTags: ["CompanyStat"],
    }),
    getOtherServices: builder.query<OtherService[], void>({
      query: () => "/website/other-services",
      providesTags: ["OtherService"],
    }),
    getHowItWorksVideos: builder.query<HowItWorksVideo[], void>({
      query: () => "/website/how-it-works",
      providesTags: ["HowItWorks"],
    }),
    getFeaturedPicks: builder.query<WebsiteProduct[], void>({
      query: () => "/website/featured-picks",
      providesTags: ["FeaturedPick"],
    }),
    getSiteSettings: builder.query<SiteSettings, void>({
      query: () => "/website/site-settings",
      providesTags: ["Settings"],
    }),
    submitInquiry: builder.mutation<{ id: string }, InquiryPayload>({
      query: (body) => ({ url: "/website/inquiries", method: "POST", body }),
    }),
  }),
});

export const {
  useGetProductsQuery,
  useGetProductQuery,
  useGetBlogQuery,
  useGetBlogPostQuery,
  useGetTestimonialsQuery,
  useGetFaqsQuery,
  useGetCompanyValuesQuery,
  useGetCompanyStatsQuery,
  useGetOtherServicesQuery,
  useGetHowItWorksVideosQuery,
  useGetFeaturedPicksQuery,
  useGetSiteSettingsQuery,
  useSubmitInquiryMutation,
} = apiSlice;
