import {
  SiAntdesign,
  SiReact,
  SiTailwindcss,
  SiBootstrap,
  SiNextdotjs,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiCss3,
} from "react-icons/si";
import Card from "./Card";
import Title from "./Title";
import { FadeIn } from "./FadeIn";

const Feature = () => {
  return (
    <section
      id="features"
      className="w-full py-20 border-b-[1px] border-b-gray-700"
    >
      <FadeIn>
        <Title title="Features" des="What I Do" />
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 xl:gap-20">
          <Card
            title="Portfolio & Business Websites"
            des="Developing fast, SEO-friendly, cross-browser, and mobile-responsive websites tailored to personal brands and businesses."
            icons={[<SiReact />, <SiNextdotjs />, <SiTailwindcss />, <SiBootstrap />]}
          />
          <Card
            title="Full-Stack Web Development"
            des="Building responsive, dynamic web applications using MongoDB, Express.js, React.js, Next.js, and Node.js."
            icons={[<SiNodedotjs />, <SiReact />, <SiExpress />, <SiMongodb />]}
          />
          <Card
            title="Frontend Development"
            des="Crafting interactive, accessible, and scalable user interfaces with React.js, Next.js, and TypeScript."
            icons={[<SiReact />, <SiNextdotjs />, <SiTailwindcss />, <SiBootstrap />]}
          />
          <Card
            title="Backend Development"
            des="Developing scalable server-side applications, authentication workflows, and APIs with Node.js and Express.js."
            icons={[<SiNodedotjs />, <SiExpress />, <SiMongodb />]}
          />
          <Card
            title="Responsive Web Design"
            des="Ensuring clean cross-browser layouts and mobile-friendly designs that adapt seamlessly across screen sizes."
            icons={[<SiAntdesign />, <SiTailwindcss />, <SiBootstrap />, <SiCss3 />]}
          />
          <Card
            title="API Development and Integration"
            des="Designing and integrating RESTful APIs to enable reliable, low-latency data flow between client and server."
            icons={[<SiNodedotjs />, <SiReact />, <SiExpress />, <SiMongodb />]}
          />
        </div>
      </FadeIn>
    </section>
  );
};

export default Feature;
