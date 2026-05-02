import { Suspense } from "react";

import ShopAccessoriesClient from "@/app/shop/accessories/ShopAccessoriesClient";
import {
  SHOP_CATEGORIES,
  SHOP_PRICE_BANDS,
  SHOP_PRODUCTS
} from "@/app/shop/accessories/shop-data";

export const metadata = {
  title: "Cửa hàng PetVibe VN | Sản phẩm chọn lọc bởi AI",
  description: "Cửa hàng PetVibe VN với bộ lọc thông minh, gợi ý theo hồ sơ thú cưng và sản phẩm chọn lọc bởi AI."
};

export default function ShopAccessoriesPage() {
  return (
    <main className="pvshop-page wrap">
      <Suspense fallback={<div className="pvshop-loading">Đang tải bộ lọc cửa hàng...</div>}>
        <ShopAccessoriesClient
          products={SHOP_PRODUCTS}
          categories={SHOP_CATEGORIES}
          priceBands={SHOP_PRICE_BANDS}
        />
      </Suspense>
    </main>
  );
}
