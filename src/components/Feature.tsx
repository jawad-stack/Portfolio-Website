import {
  SiAmazons3,
  SiCypress,
  SiGooglecloud,
  SiJenkins,
  SiJest,
  SiMongodb,
  SiMysql,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiOpenai,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiShopify,
  SiSocketdotio,
  SiStripe,
  SiTypescript,
} from "react-icons/si";
import Title from "./Title";
import Card from "./Card";

const Feature = () => {
  return (
    <section
      id="features"
      className="w-full py-20 border-b-[1px] border-b-black"
    >
      <Title title="Core Capabilities" des="What Jawad Iqbal Delivers" />
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 xl:gap-14">
        <Card
          title="Next.js, React & MERN Architecture"
          des="Engineering production SaaS platforms, SSR/SSG web apps, and offline-first PWAs using React.js, Next.js, TypeScript, Node.js, and NestJS."
          icons={[
            <SiNextdotjs key="next" />,
            <SiReact key="react" />,
            <SiNodedotjs key="node" />,
            <SiTypescript key="ts" />,
          ]}
        />
        <Card
          title="Enterprise FinTech & CI/CD"
          des="Building multi-million-dollar supplier payment rails, J.P. Morgan banking integrations, idempotent webhooks, Stripe billing, and Jenkins pipelines."
          icons={[
            <SiStripe key="stripe" />,
            <SiNestjs key="nest" />,
            <SiJenkins key="jenkins" />,
          ]}
        />
        <Card
          title="Gen-AI Chat & Voice Agents"
          des="Deploying real-time Vapi Voice AI agents and deterministic LangGraph / OpenAI workflows with strict schema validation and predictable fallbacks."
          icons={[<SiOpenai key="openai" />, <SiSocketdotio key="socket" />]}
        />
        <Card
          title="Bi-Directional Commerce Sync"
          des="Designing high-throughput multi-supplier integrations synchronizing 20k+ SKUs with Shopify (~40% fewer failures, ~30% higher throughput)."
          icons={[
            <SiShopify key="shopify" />,
            <SiPostgresql key="pg" />,
            <SiPrisma key="prisma" />,
          ]}
        />
        <Card
          title="Databases & Cloud Scalability"
          des="Tuning PostgreSQL, MySQL, and MongoDB for high traffic (400K+ monthly visits) alongside GCP, AWS S3 pipelines, and 99.9%+ uptime SLOs."
          icons={[
            <SiGooglecloud key="gcp" />,
            <SiAmazons3 key="s3" />,
            <SiMysql key="mysql" />,
            <SiMongodb key="mongo" />,
          ]}
        />
        <Card
          title="Venture Delivery & QA Craft"
          des="Shipping live startups at Hawkative Solutions backed by TDD with Jest and Cypress, clean domain modeling, and engineering team mentorship."
          icons={[<SiJest key="jest" />, <SiCypress key="cypress" />]}
        />
      </div>
    </section>
  );
};

export default Feature;
