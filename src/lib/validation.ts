import { z } from "zod";

export const SignupSchema = z.object({
  name: z.string().trim().min(2, "Le nom doit faire au moins 2 caractères."),
  email: z.string().trim().toLowerCase().email("Adresse email invalide."),
  password: z
    .string()
    .min(6, "Le mot de passe doit faire au moins 6 caractères."),
});

export const LoginSchema = z.object({
  email: z.string().trim().toLowerCase().email("Adresse email invalide."),
  password: z.string().min(1, "Mot de passe requis."),
});

export const StoreSchema = z.object({
  name: z.string().trim().min(2, "Le nom de la boutique est requis."),
  description: z.string().trim().max(500).optional().or(z.literal("")),
  city: z.string().trim().max(80).optional().or(z.literal("")),
  market: z.string().trim().max(80).optional().or(z.literal("")),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
  logoUrl: z
    .string()
    .trim()
    .url("URL de logo invalide.")
    .optional()
    .or(z.literal("")),
});

export const ProductSchema = z.object({
  name: z.string().trim().min(2, "Le nom du produit est requis."),
  description: z.string().trim().max(2000).optional().or(z.literal("")),
  category: z.string().trim().max(80).optional().or(z.literal("")),
  priceXaf: z.coerce
    .number()
    .int("Le prix doit être un entier.")
    .min(0, "Le prix doit être positif."),
  stock: z.coerce
    .number()
    .int("Le stock doit être un entier.")
    .min(0, "Le stock doit être positif."),
  lowStockThreshold: z.coerce.number().int().min(0).default(5),
  sku: z.string().trim().max(60).optional().or(z.literal("")),
  imageUrl: z
    .string()
    .trim()
    .url("URL d'image invalide.")
    .optional()
    .or(z.literal("")),
  isActive: z.coerce.boolean().default(true),
});

export const CheckoutSchema = z.object({
  customerName: z.string().trim().min(2, "Votre nom est requis."),
  customerPhone: z
    .string()
    .trim()
    .min(6, "Numéro de téléphone requis."),
  customerAddress: z.string().trim().min(3, "Adresse de livraison requise."),
  city: z.string().trim().max(80).optional().or(z.literal("")),
  paymentMethod: z.enum(["MOMO_MTN", "MOMO_ORANGE", "CASH_ON_DELIVERY"]),
});
