import "./globals.css";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";

export const metadata = {
  title: "PetVibe VN",
  description: "Pet care platform with shopping, services, pet profiles, and advice for Vietnam pet owners."
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
