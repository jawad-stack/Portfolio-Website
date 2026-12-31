import {
  SiExpress,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiOpenai,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiSocketdotio,
  SiStripe,
  SiTailwindcss,
  SiTypescript,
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
        <Title title="Capabilities & Problems I Solve" des="What I Do" />
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 xl:gap-14">
          <Card
            title="Full-Stack Next.js & MERN Apps"
            des="Building scalable React.js, Next.js 14–16, TypeScript, Node.js, Express, MongoDB, and PostgreSQL apps—cutting load times by 30%."
            icons={[
              <SiReact />,
              <SiNextdotjs />,
              <SiNodedotjs />,
              <SiPostgresql />,
            ]}
          />
          <Card
            title="AI Integration & Agentic Systems"
            des="Integrating Google Gemini, OpenAI, and LangGraph pipelines for chatbots, document Q&A, content studios, and natural-language SQL analytics."
            icons={[<SiOpenai />, <SiTypescript />, <SiNextdotjs />, <SiPrisma />]}
          />
          <Card
            title="Technical SEO, GEO & Web Vitals"
            des="Engineering SSR/SSG/ISR architectures, Schema.org JSON-LD, llms.txt, sitemaps, and Core Web Vitals optimization for 90+ search visibility."
            icons={[
              <SiNextdotjs />,
              <SiReact />,
              <SiTailwindcss />,
              <SiTypescript />,
            ]}
          />
          <Card
            title="Payments, Real-Time & APIs"
            des="Integrating Stripe & Paddle billing, official OAuth 2.0, Socket.io, Vonage video, Meta Pixel attribution, WhatsApp flows, and 300+ page PDFs."
            icons={[
              <SiStripe />,
              <SiSocketdotio />,
              <SiNodedotjs />,
              <SiExpress />,
            ]}
          />
          <Card
            title="Marketplaces & D2C Storefronts"
            des="Shipping bilingual multi-sided service marketplaces and D2C e-commerce stores with Zustand/Redux state, inventory control, and conversion tracking."
            icons={[
              <SiReact />,
              <SiMongodb />,
              <SiTailwindcss />,
              <SiPostgresql />,
            ]}
          />
          <Card
            title="Architecture, CMS & Mentorship"
            des="Leading system design, Sanity/Strapi/Storyblok CMS integrations, Playwright E2E coverage, code reviews, and developer mentoring."
            icons={[
              <SiTypescript />,
              <SiPrisma />,
              <SiNodedotjs />,
              <SiExpress />,
            ]}
          />
        </div>
      </FadeIn>
    </section>
  );
};

export default Feature;
