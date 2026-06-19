import { supabase } from "../supabaseClient";

interface CsvProductRow {
  title: string;
  description: string;
  price: string;
  discount_price: string;
  category: string;
  gender: string;
  images: string;
  sizes: string;
  colors: string;
  stock: string;
  is_trending: string;
  is_featured: string;
}

const parseColors = (colorsString: string) => {
  if (!colorsString) return [];

  return colorsString
    .split("|")
    .map((color) => {
      const [name, hex, image] = color.split(":");

      return {
        name: name?.trim(),
        hex: hex?.trim(),
        images: image ? [image.trim()] : [],
      };
    })
    .filter((color) => color.name && color.hex);
};

const transformCsvRow = (row: CsvProductRow) => {
  return {
    title: row.title?.trim(),
    description: row.description?.trim() || null,

    price: Number(row.price || 0),

    discount_price: row.discount_price
      ? Number(row.discount_price)
      : null,

    category: row.category?.trim() || null,

    gender: row.gender?.trim() || null,

    images: row.images
      ? row.images
          .split("|")
          .map((img) => img.trim())
          .filter(Boolean)
      : [],

    sizes: row.sizes
      ? row.sizes
          .split("|")
          .map((size) => size.trim())
          .filter(Boolean)
      : [],

    colors: parseColors(row.colors),

    stock: Number(row.stock || 0),

    is_trending:
      String(row.is_trending).toLowerCase() === "true",

    is_featured:
      String(row.is_featured).toLowerCase() === "true",
  };
};

export const bulkInsertProducts = async (
  csvRows: CsvProductRow[]
) => {
  try {
    if (!csvRows?.length) {
      throw new Error("No products found in CSV.");
    }

    const products = csvRows
      .filter((row) => row.title)
      .map(transformCsvRow);

    const { data, error } = await supabase
      .from("products")
      .insert(products)
      .select();

    if (error) {
      throw error;
    }

    return data;
  } catch (error) {
    console.error("bulkInsertProducts:", error);
    throw error;
  }
};


export const getAllProducts = async () => {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .order("created_at", {
      ascending: false,
    });

  if (error) throw error;

  return data || [];
};

export const deleteProduct = async (
  productId: string
) => {
  const { error } = await supabase
    .from("products")
    .delete()
    .eq("id", productId);

  if (error) throw error;

  return true;
};