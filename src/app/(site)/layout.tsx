import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { StickyCta } from "@/components/StickyCta";
import { Splash } from "@/components/Splash";

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Splash />
      <Header />
      <main id="contenu" className="flex-1 pt-[72px] md:pt-14">
        {children}
      </main>
      <Footer />
      <StickyCta />
    </>
  );
}
