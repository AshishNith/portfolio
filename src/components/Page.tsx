import type { ReactNode } from "react";
import Footer from "./Footer";
import Navbar from "./Navbar";

/** Frame shared by every page except the homepage. */
const Page = ({ children }: { children: ReactNode }) => (
  <div className="flex min-h-svh flex-col">
    <Navbar />
    <main className="wrap flex-1 pb-24 pt-32 md:pb-36 md:pt-44">{children}</main>
    <Footer />
  </div>
);

export default Page;
