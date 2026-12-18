import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import McpBanner from "@/components/McpBanner";
import { SITE_URL } from "@/lib/metadata";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <McpBanner url={`${SITE_URL}/mcp`} />
      <Navbar />
      <main id="main-content">{children}</main>
      <Footer />
    </>
  );
}
