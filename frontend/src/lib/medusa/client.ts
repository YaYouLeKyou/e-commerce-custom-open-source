import { Medusa } from "@medusajs/medusa-js";

export const medusaClient = new Medusa({
  baseUrl: process.env.NEXT_PUBLIC_MEDUSA_BACKEND_URL || "http://localhost:9000",
});

export type Product = {
  id: string;
  title: string;
  handle: string;
  description?: string;
  thumbnail?: string;
  images?: { url: string }[];
  variants?: {
    id: string;
    title?: string;
    prices?: {
      amount: number;
      currency_code: string;
    }[];
  }[];
  categories?: {
    id: string;
    name: string;
    handle: string;
  }[];
};

export type Category = {
  id: string;
  name: string;
  handle: string;
  description?: string;
  products?: { id: string }[];
};