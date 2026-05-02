import { notFound } from "next/navigation";

import { SHOP_PRODUCTS, getShopProductDetail } from "@/app/shop/accessories/shop-data";
import ShopAccessoryDetailClient from "@/app/shop/accessories/[slug]/ShopAccessoryDetailClient";

export function generateStaticParams() {
  return SHOP_PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return getShopProductDetail(slug)?.metadata || {};
}

export default async function ShopAccessoryDetailPage({ params }) {
  const { slug } = await params;
  const product = getShopProductDetail(slug);

  if (!product) notFound();

  return <ShopAccessoryDetailClient product={product} />;
}
