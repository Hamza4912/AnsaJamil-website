import { useState } from "react";
import Hero from "../components/Hero";
import About from "../components/About";
import Expertise from "../components/Expertise";
import Services from "../components/Services";
import Approach from "../components/Approach";
import Workshops from "../components/Workshops";
import Quiz from "../components/Quiz";
import MythFact from "../components/MythFact";
import Resources from "../components/Resources";
import FAQ from "../components/FAQ";
import BookingForm from "../components/BookingForm";
import Contact from "../components/Contact";
import BlogList from "./BlogList";

export default function Home() {
  const [service, setService] = useState(0);
  return (
    <>
      <Hero />
      <About />
      <Expertise />
      <Services onPick={setService} />
      <Approach />
      <Workshops />
      <section id="learn">
        <div className="w">
          <h2>Learn & explore</h2>
          <div className="two" style={{ alignItems: "start" }}><Quiz /><MythFact /></div>
        </div>
      </section>
      <Resources />
      <BlogList />
      <FAQ />
      <BookingForm service={service} setService={setService} />
      <Contact />
    </>
  );
}