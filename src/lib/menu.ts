/**
 * Menú oficial de Los Pollis.
 *
 * Source of truth: public/images/menu/LISTA PRECIOS MZO 26.xlsx
 * Fotos optimizadas en: public/images/menu/products/web/
 *
 * Cualquier cambio de precios o catálogo debe reflejarse aquí Y en el xlsx.
 */

export type MenuCategory =
  | "elotes"
  | "preparados"
  | "postres"
  | "paletas"
  | "bebidas";

export type MenuExtra = {
  label: string;
  price: number;
};

export type MenuItem = {
  id: string;
  name: string;
  description?: string;
  price: number;
  category: MenuCategory;
  image?: string;
  badge?: string;
  extras?: MenuExtra[];
};

export type CategoryMeta = {
  id: MenuCategory;
  title: string;
  tagline: string;
};

export const CATEGORY_META: Record<MenuCategory, CategoryMeta> = {
  elotes: {
    id: "elotes",
    title: "Elotes",
    tagline: "Los clásicos, recién preparados",
  },
  preparados: {
    id: "preparados",
    title: "Preparados",
    tagline: "Botanas saladitas con todo el sabor",
  },
  postres: {
    id: "postres",
    title: "Postres y nieves",
    tagline: "Dulces y refrescantes",
  },
  paletas: {
    id: "paletas",
    title: "Paletas",
    tagline: "De agua, de leche y especiales",
  },
  bebidas: {
    id: "bebidas",
    title: "Bebidas",
    tagline: "Para acompañar",
  },
};

export const CATEGORY_ORDER: MenuCategory[] = [
  "elotes",
  "preparados",
  "postres",
  "paletas",
  "bebidas",
];

const WEB_DIR = "/images/menu/products/web";

export const MENU: MenuItem[] = [
  {
    id: "elote-chico",
    name: "Elote chico",
    description: "Desgranado, en vasito.",
    price: 55,
    category: "elotes",
    image: `${WEB_DIR}/elote-desgranado.webp`,
  },
  {
    id: "elote-grande",
    name: "Elote grande",
    description: "Desgranado, porción XL.",
    price: 70,
    category: "elotes",
    image: `${WEB_DIR}/elote-desgranado-2.webp`,
  },
  {
    id: "elote-entero-tradicional",
    name: "Elote entero tradicional",
    description: "Mayonesa, queso y chile.",
    price: 40,
    category: "elotes",
    image: `${WEB_DIR}/elote-entero-tradicional.webp`,
  },
  {
    id: "elote-entero-empanizado",
    name: "Elote entero empanizado",
    description: "Cubierto con tostitos crujientes.",
    price: 70,
    category: "elotes",
    image: `${WEB_DIR}/elote-entero-empanizado.webp`,
  },

  {
    id: "tostitos-preparados",
    name: "Tostitos y variedad preparados",
    description: "Tu botana favorita con todos los toppings.",
    price: 50,
    category: "preparados",
    image: `${WEB_DIR}/tostitos-preparados.webp`,
  },
  {
    id: "tostitos-con-elote",
    name: "Tostitos preparados con elote",
    description: "La versión XL con elote desgranado.",
    price: 75,
    category: "preparados",
    image: `${WEB_DIR}/tostitos-preparados.webp`,
  },
  {
    id: "maruchan-con-elote",
    name: "Maruchan con elote",
    description: "Sopita instantánea con elote y salsas.",
    price: 90,
    category: "preparados",
    image: `${WEB_DIR}/maruchan-con-elote.webp`,
  },
  {
    id: "buldak-con-elote",
    name: "Buldak con elote",
    description: "Ramen coreano picosito con elote.",
    price: 140,
    category: "preparados",
    image: `${WEB_DIR}/buldak-con-elote.webp`,
    badge: "Picosito",
  },
  {
    id: "papas-salseadas",
    name: "Papas salseadas",
    description: "Bañadas en salsas y crema.",
    price: 60,
    category: "preparados",
    image: `${WEB_DIR}/papas-salseadas.webp`,
  },

  {
    id: "chamoyada",
    name: "Chamoyada",
    description: "Mango, limón o pica fresa.",
    price: 70,
    category: "postres",
    image: `${WEB_DIR}/chamoyada.webp`,
  },
  {
    id: "vaso-nieve",
    name: "Vaso de nieve",
    description: "Mango, limón o pica fresa.",
    price: 40,
    category: "postres",
  },
  {
    id: "fresas-crema-chico",
    name: "Fresas con crema chico",
    description: "Fresas frescas con crema dulce.",
    price: 60,
    category: "postres",
    image: `${WEB_DIR}/fresas-con-crema.webp`,
  },
  {
    id: "fresas-crema-grande",
    name: "Fresas con crema grande",
    description: "Porción doble para compartir (o no).",
    price: 80,
    category: "postres",
    image: `${WEB_DIR}/fresas-con-crema.webp`,
    extras: [
      { label: "Más chocolate", price: 10 },
      { label: "Más crema", price: 10 },
    ],
  },

  {
    id: "paleta-loca",
    name: "Paleta loca",
    description: "Paleta de agua bañada en chamoy.",
    price: 50,
    category: "paletas",
    image: `${WEB_DIR}/paleta-loca-4.webp`,
  },
  {
    id: "paleta-agua",
    name: "Paleta de agua",
    description: "Sabores variados.",
    price: 40,
    category: "paletas",
  },
  {
    id: "paleta-leche",
    name: "Paleta de leche",
    description: "Cremosa y dulce.",
    price: 45,
    category: "paletas",
  },
  {
    id: "paleta-esquimal",
    name: "Paleta de leche esquimal",
    description: "Paleta de leche con cobertura.",
    price: 55,
    category: "paletas",
  },

  {
    id: "arizona-preparada",
    name: "Arizona preparada",
    description: "Té helado con chamoy y tajín.",
    price: 80,
    category: "bebidas",
    image: `${WEB_DIR}/arizona-preparado.webp`,
  },
  {
    id: "rusa-con-fresas",
    name: "Rusa con fresas",
    description: "Mineral o Squirt con fresas.",
    price: 90,
    category: "bebidas",
    image: `${WEB_DIR}/rusa-con-fresa-mineral-o-squirt.webp`,
  },
  {
    id: "refresco",
    name: "Refresco",
    description: "En lata.",
    price: 30,
    category: "bebidas",
  },
  {
    id: "agua-sabor",
    name: "Agua de sabor",
    description: "Del día.",
    price: 30,
    category: "bebidas",
  },
  {
    id: "agua-natural",
    name: "Agua natural",
    description: "Embotellada.",
    price: 30,
    category: "bebidas",
  },
];

export function getItemsByCategory(category: MenuCategory): MenuItem[] {
  return MENU.filter((item) => item.category === category);
}
