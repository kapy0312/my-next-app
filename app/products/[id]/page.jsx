import { getProducts, getProduct } from "../data.js";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((p) => ({ id: p.id }));
}

// app/products/[id]/page.jsx
export async function generateMetadata({ params }) {
  const { id } = await params;
  const product = await getProduct(id);

  if (!product) {
    return { title: "找不到商品" };
  }

  return {
    title: `${product.name} - 我的商店`,
    description: `查看 ${product.name} 的詳細規格與價格`,
  };
}


export default async function ProductPage({ params }) {
  const { id } = await params;

  if (id === "999") {
    throw new Error("故意製造的錯誤,測試 error.jsx");
  }

  const product = await getProduct(id);
  if (!product) {
    notFound();
  }

  return (
    <div>
      <h1>{product.name}</h1>
      <p>商品編號: {id}</p>
      <p>價格: NT$ {product.price}</p>
    </div>
  );
}