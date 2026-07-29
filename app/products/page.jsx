import Link from "next/link";
import { getProducts } from "./data.js";

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <ul>
      {products.map((p) => (
        <li key={p.id}>
          <Link href={`/products/${p.id}`}>{p.id} {p.name}</Link>
        </li>
      ))}
    </ul>
  );
}