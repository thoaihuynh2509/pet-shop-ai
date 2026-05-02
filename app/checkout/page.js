import { Suspense } from "react";

import CheckoutClient from "@/app/checkout/CheckoutClient";

export const metadata = {
  title: "Thanh toán & Giỏ hàng | PetVibe VN",
  description: "Luồng thanh toán PetVibe VN với giao hàng, phương thức thanh toán và tóm tắt đơn hàng."
};

export default function CheckoutPage() {
  return (
    <Suspense fallback={null}>
      <CheckoutClient />
    </Suspense>
  );
}
