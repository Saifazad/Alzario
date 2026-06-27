import Navbar from "@/components/public/Navbar";
import Footer from "@/components/public/Footer";
import WhatsAppButton from "@/components/public/WhatsAppButton";
import { getSettings, getServices } from "@/lib/api";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [settings, services] = await Promise.all([getSettings(), getServices()]);

  return (
    <>
      <Navbar settings={settings} />
      <main className="flex-1">{children}</main>
      <Footer settings={settings} services={services} />
      {settings.socials.whatsapp && (
        <WhatsAppButton phone={settings.socials.whatsapp} />
      )}
    </>
  );
}
