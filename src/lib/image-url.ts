import workbookImg from "@/assets/workbooks.jpg";
import examImg from "@/assets/exams.jpg";
import holidayImg from "@/assets/holiday.jpg";
import { API_BASE_URL } from "@/api/apiSlice";

const FALLBACKS: Record<string, string> = {
  workbooks: workbookImg,
  exams: examImg,
  holiday_packages: holidayImg,
};

export function productImage(image: string | null | undefined, category?: string | null) {
  if (image && image.startsWith("http")) return image;
  if (image && image.startsWith("/uploads/")) return `${API_BASE_URL}${image}`;
  if (image) return image;
  if (category && FALLBACKS[category]) return FALLBACKS[category];
  return workbookImg;
}

export function postCover(cover: string | null | undefined, fallback: string) {
  if (cover && cover.startsWith("http")) return cover;
  if (cover && cover.startsWith("/uploads/")) return `${API_BASE_URL}${cover}`;
  if (cover) return cover;
  return fallback;
}
