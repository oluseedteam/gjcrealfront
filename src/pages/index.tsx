import Layout from "../common/layout";
import Partners from "../components/partners";
import Convert from "../components/convert";
import Wastes from "../components/wastes";
import Band from "../components/band";
import WasteMethods from "../components/methods";
import MobileApp from "../components/mobileApp";
import FaqsComponent from "../components/faqs";
import Testimonials from "../components/testimonials";
import WhyUs from "../components/whyus";
import { ButtonComponent } from "../components/Tags/button";
import { useState, useEffect, useContext } from "react";
import { ParagraphComponent } from "../components/Tags/paragraph";

import { ImageComponent } from "../components/Tags/image";

import heroBg from "../assets/herobg.jpg";
import { useNavigate } from "react-router";
import { Context, getUser } from "../context/UserDetails";

const SectionComponent = () => {
  const navigate = useNavigate();
  return (
    <section className=" grid md:grid-cols-2 grid-cols-1 gap-6 items-center p-3    max-w-5xl justify-between mx-auto">
      <div className="max-w-xl">
        <h1 className="text-4xl font-gsans-bold  capitalize tracking-wider text-shadow font-bold text-light">
          Convert your waste into money with GJC Recycling
        </h1>

        <ParagraphComponent
          text="Unlocking Nigeria's Renewable Energy Potential Through Effective Waste Management."
          type="light"
        />
        <ButtonComponent
          clickHandler={() => navigate("/login")}
          _style="w-32"
          title="Sell Waste"
          type="light"
        />
      </div>
      <div>
        <ImageComponent _style="md:w-[27rem] w-96" src={heroBg} />

        {/* <img src={heroBg} alt="hero background" /> */}
      </div>
    </section>
  );
};

const HomePage = (): JSX.Element => {
  const [loggedIn, setLoggedIn] = useState<Boolean>(
    getUser().loggedIn || false
  );
  const contextValue = useContext(Context);
  const { user, setUser, items } = contextValue;
  const navigate = useNavigate();
  useEffect(() => {
    if (loggedIn) {
      navigate("/dashboard");
    }
  }, []);
  return (
    <>
      {!loggedIn && (
        <Layout name="Home" SectionComponent={SectionComponent}>
          <Partners />
          <Convert />
          <Wastes items={items} />
          <Band />
          <WasteMethods />
          <MobileApp />
          <FaqsComponent />
          <Testimonials />
          <WhyUs />
        </Layout>
      )}
    </>
  );
};

export default HomePage;
