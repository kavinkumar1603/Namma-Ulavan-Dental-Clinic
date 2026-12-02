import { FloatingContact, Footer, Navbar } from "./index";

export function LayoutWrapper({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
      <FloatingContact />
    </>
  );
}
