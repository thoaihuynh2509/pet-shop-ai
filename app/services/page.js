import Link from "next/link";
import { CalendarDays, HeartPulse, Hotel, ScissorsLineDashed, Stethoscope } from "lucide-react";

export const metadata = {
  title: "Services | PetVibe VN",
  description: "Dịch vụ thú cưng gồm grooming, khám, lưu trú và tư vấn chăm sóc."
};

const SERVICES = [
  {
    title: "Grooming",
    description: "Cắt tỉa, tắm và chăm sóc định kỳ cho chó mèo sống trong môi trường thành thị.",
    icon: ScissorsLineDashed
  },
  {
    title: "Vet consult",
    description: "Khám ban đầu, tư vấn triệu chứng và lên lịch tái khám khi cần.",
    icon: Stethoscope
  },
  {
    title: "Boarding",
    description: "Lưu trú ngắn ngày với checklist bàn giao rõ ràng cho người nuôi bận rộn.",
    icon: Hotel
  },
  {
    title: "Wellness plans",
    description: "Theo dõi dinh dưỡng, tiêm nhắc và lịch chăm sóc theo độ tuổi từng bé.",
    icon: HeartPulse
  }
];

export default function ServicesPage() {
  return (
    <main className="wrap route-hub-page">
      <section className="hero route-hub-hero">
        <p className="kicker">Services</p>
        <h1>Dịch vụ chăm sóc đi cùng trải nghiệm mua sắm</h1>
        <p>
          Route này gom các nhu cầu ngoài commerce: grooming, khám, lưu trú và kế hoạch chăm sóc định kỳ.
          Nó giúp site nhìn đúng như một pet-care platform thay vì chỉ là site content.
        </p>
        <div className="actions">
          <Link className="cta" href="/advice/">
            Xem lời khuyên phù hợp
          </Link>
          <Link className="cta secondary" href="/pet-profiles/">
            Mở hồ sơ thú cưng
          </Link>
        </div>
      </section>

      <section className="route-hub-grid">
        {SERVICES.map((item) => {
          const Icon = item.icon;
          return (
            <article key={item.title} className="card route-hub-card">
              <Icon size={22} />
              <h2>{item.title}</h2>
              <p>{item.description}</p>
            </article>
          );
        })}
      </section>

      <section className="card route-hub-note">
        <div>
          <CalendarDays size={20} />
          <strong>Bước tiếp theo hợp lý</strong>
        </div>
        <p>
          Khi cần triển khai thật, route này nên là nơi đặt booking flow. Hiện tại tôi giữ nó ở mức landing
          để taxonomy và navigation chuyển trước, không làm nở scope sang backend đặt lịch.
        </p>
      </section>
    </main>
  );
}
