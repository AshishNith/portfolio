import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import SandCanvas from "@/components/SandCanvas";
import Call from "@/sections/Call";
import Clients from "@/sections/Clients";
import Closing from "@/sections/Closing";
import Company from "@/sections/Company";
import Hero from "@/sections/Hero";
import Journey from "@/sections/Journey";
import OffDuty from "@/sections/OffDuty";
import Work from "@/sections/Work";

const Index = () => (
  <div className="relative">
    <SandCanvas />
    <Navbar />
    <main>
      <Hero />
      <Journey />
      <Company />
      <Call />
      <Work />
      <Clients />
      <OffDuty />
      <Closing />
    </main>
    <Footer />
  </div>
);

export default Index;
