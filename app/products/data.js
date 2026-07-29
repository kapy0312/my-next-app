import prisma from "@/lib/prisma";

export async function getProducts() {
  const products = await prisma.product.findMany();

  return products.map((p) => ({
    id: String(p.id),
    name: p.name,
    price: p.price,
  }));
}

export async function getProduct(id) {
  const product = await prisma.product.findUnique({
    where: { id: Number(id) },
  });

  if (!product) return null;

  return {
    id: String(product.id),
    name: product.name,
    price: product.price,
  };
}