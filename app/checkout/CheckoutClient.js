"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";

import MaterialSymbol from "@/components/material-symbol";
import { getShopProductDetail } from "@/app/shop/accessories/shop-data";
import { formatCurrencyFromCart, readCart } from "@/lib/shop-cart";

const PAYMENT_OPTIONS = [
  {
    title: "Thanh toán khi nhận hàng (COD)",
    note: "Phù hợp cho đơn giao nội thành và tỉnh lân cận.",
    icon: "local_shipping"
  },
  {
    title: "Ví MoMo / ZaloPay",
    note: "Xác nhận nhanh, thuận tiện trên điện thoại.",
    icon: "account_balance_wallet"
  },
  {
    title: "Chuyển khoản ngân hàng",
    note: "Nhận thông tin chuyển khoản ngay sau khi đặt đơn.",
    icon: "account_balance"
  },
  {
    title: "Thẻ tín dụng / Ghi nợ",
    note: "Hỗ trợ Visa, Mastercard và JCB.",
    icon: "credit_card"
  }
];

function buildCheckoutItemFromProduct(product, optionTitle) {
  return {
    slug: product.slug,
    title: product.title,
    note: optionTitle || product.summary,
    price: product.price,
    image: product.gallery[0]?.src || product.gallery[0]?.poster || "",
    quantity: 1
  };
}

export default function CheckoutClient() {
  const searchParams = useSearchParams();
  const [cartItems, setCartItems] = useState([]);
  const [paymentIndex, setPaymentIndex] = useState(0);
  const [orderState, setOrderState] = useState("idle");

  useEffect(() => {
    const slug = searchParams.get("product");
    const optionTitle = searchParams.get("option");
    const cart = readCart();

    if (cart.length) {
      setCartItems(cart);
      return;
    }

    if (!slug) return;
    const product = getShopProductDetail(slug);
    if (!product) return;

    setCartItems([buildCheckoutItemFromProduct(product, optionTitle)]);
  }, [searchParams]);

  const totals = useMemo(() => {
    const subtotal = cartItems.reduce((sum, item) => {
      const numeric = Number.parseInt(String(item.price).replace(/[^\d]/g, ""), 10);
      if (Number.isNaN(numeric)) return sum;
      return sum + numeric * (item.quantity || 1);
    }, 0);

    const shipping = subtotal > 0 ? 35000 : 0;
    const discount = shipping;
    const total = subtotal + shipping - discount;

    return {
      subtotal,
      shipping,
      discount,
      total
    };
  }, [cartItems]);

  const handlePlaceOrder = () => {
    setOrderState("submitted");
  };

  const itemCount = cartItems.reduce((sum, item) => sum + (item.quantity || 1), 0);

  return (
    <main className="pvcheckout-page wrap">
      <section className="pvcheckout-intro">
        <div className="pvcheckout-breadcrumb">
          <Link href="/">Trang chủ</Link>
          <span>/</span>
          <Link href="/shop/">Cửa hàng</Link>
          <span>/</span>
          <strong>Thanh toán</strong>
        </div>
        <div className="pvcheckout-header">
          <div>
            <h1>Thanh toán</h1>
            <p>Hoàn tất giao dịch an toàn và nhanh chóng cho đơn hàng chăm sóc thú cưng của bạn.</p>
          </div>
          <div className="pvcheckout-secure-badge">
            <MaterialSymbol name="lock" />
            <span>Kết nối an toàn</span>
          </div>
        </div>
      </section>

      <section className="pvcheckout-shell">
        <div className="pvcheckout-main">
          <article className="pvcheckout-card">
            <div className="pvcheckout-card-head">
              <h2><MaterialSymbol name="local_shipping" /> Thông tin giao hàng</h2>
            </div>
            <div className="pvcheckout-form-grid">
              <label>
                <span>Họ và tên</span>
                <input defaultValue="Nguyễn Văn A" type="text" />
              </label>
              <label>
                <span>Số điện thoại</span>
                <input defaultValue="0901234567" type="tel" />
              </label>
              <label>
                <span>Tỉnh / Thành phố</span>
                <select defaultValue="Hồ Chí Minh">
                  <option>Hồ Chí Minh</option>
                  <option>Hà Nội</option>
                  <option>Đà Nẵng</option>
                </select>
              </label>
              <label>
                <span>Quận/Huyện</span>
                <select defaultValue="Quận 1">
                  <option>Quận 1</option>
                  <option>Quận 3</option>
                  <option>Bình Thạnh</option>
                </select>
              </label>
              <label className="is-wide">
                <span>Địa chỉ cụ thể</span>
                <div className="pvcheckout-input-icon">
                  <MaterialSymbol name="location_on" />
                  <input defaultValue="123 Lê Lợi, Phường Bến Nghé" type="text" />
                </div>
              </label>
            </div>
          </article>

          <article className="pvcheckout-card">
            <div className="pvcheckout-card-head">
              <h2><MaterialSymbol name="payments" /> Phương thức thanh toán</h2>
              <span><MaterialSymbol name="verified_user" /> Bảo mật 100%</span>
            </div>
            <div className="pvcheckout-payments">
              {PAYMENT_OPTIONS.map((option, index) => (
                <button
                  key={option.title}
                  type="button"
                  className={`pvcheckout-payment${paymentIndex === index ? " is-active" : ""}`}
                  onClick={() => setPaymentIndex(index)}
                >
                  <div className="pvcheckout-payment-leading">
                    <div className="pvcheckout-payment-radio" aria-hidden="true" />
                    <MaterialSymbol name={option.icon} />
                  </div>
                  <div className="pvcheckout-payment-copy">
                    <strong>{option.title}</strong>
                    {option.note ? <p>{option.note}</p> : null}
                  </div>
                </button>
              ))}
            </div>
            <div className="pvcheckout-trustline">
              <span>
                <MaterialSymbol name="verified_user" />
                <span>Bảo vệ người tiêu dùng</span>
              </span>
              <span>
                <MaterialSymbol name="enhanced_encryption" />
                <span>Mã hóa an toàn</span>
              </span>
            </div>
          </article>
        </div>

        <aside className="pvcheckout-summary">
          <article className="pvcheckout-card">
            <div className="pvcheckout-card-head">
              <h2>Tóm tắt đơn hàng</h2>
              <span>{itemCount} sản phẩm</span>
            </div>
            <div className="pvcheckout-items">
              {cartItems.length ? (
                cartItems.map((item) => (
                  <div key={`${item.slug}-${item.optionTitle || item.note}`} className="pvcheckout-item">
                    <img alt={item.title} src={item.image} />
                    <div>
                      <strong>{item.title}</strong>
                      <p>{item.optionTitle || item.note}</p>
                    </div>
                    <span>
                      {item.quantity > 1 ? `${item.quantity}x ` : ""}
                      {formatCurrencyFromCart(item.price, item.quantity || 1)}
                    </span>
                  </div>
                ))
              ) : (
                <div className="pvcheckout-empty">
                  <p>Giỏ hàng đang trống. Hãy chọn sản phẩm từ cửa hàng để tiếp tục.</p>
                  <Link href="/shop/" className="pvcheckout-secondary">
                    Quay lại cửa hàng
                  </Link>
                </div>
              )}
            </div>
            <div className="pvcheckout-ai-note">
              <MaterialSymbol name="psychology" />
              <div>
                <strong>Bác sĩ Paws gợi ý thêm</strong>
                <p>Thêm một món phụ kiện nhỏ hoặc chọn gói giao định kỳ để giữ ưu đãi vận chuyển tối ưu hơn.</p>
              </div>
            </div>
            <dl className="pvcheckout-totals">
              <div>
                <dt>Tạm tính</dt>
                <dd>{formatCurrencyFromCart(totals.subtotal)}</dd>
              </div>
              <div>
                <dt>Vận chuyển</dt>
                <dd>{formatCurrencyFromCart(totals.shipping)}</dd>
              </div>
              <div>
                <dt>Ưu đãi AI dành riêng cho bạn</dt>
                <dd>- {formatCurrencyFromCart(totals.discount)}</dd>
              </div>
              <div className="is-total">
                <dt>Tổng thanh toán</dt>
                <dd>{formatCurrencyFromCart(totals.total)}</dd>
              </div>
            </dl>
            <button type="button" className="pvcheckout-primary" onClick={handlePlaceOrder} disabled={!cartItems.length}>
              {orderState === "submitted" ? "Đã ghi nhận đơn hàng" : "Đặt hàng ngay"}
            </button>
            <p className="pvcheckout-disclaimer">Dữ liệu của bạn được bảo mật tuyệt đối.</p>
          </article>
        </aside>
      </section>
    </main>
  );
}
