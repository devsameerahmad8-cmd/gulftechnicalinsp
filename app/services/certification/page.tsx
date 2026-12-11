import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { ServiceAside } from "@/components/ServiceAside";
import { company } from "@/lib/site";

export const metadata: Metadata = {
  title: "Personal Certification in Saudi Arabia",
  description:
    "Personal certification for operators, riggers, inspectors and safety personnel in Saudi Arabia.",
  alternates: { canonical: "/services/certification" },
  openGraph: { url: "https://www.gulftechnicalinspection.com/services/certification" },
};

/*
 * Personal Certification page — content word by word from Times United
 * (tuvinsp.com/personal-certification/), swapping only the company name
 * to Gulf Technical Inspection and contacts to GTI's own.
 * GTI layout only; no TU layout or design.
 */

const whyMatters = [
  {
    title: "Global Recognition",
    copy: "ISO 17024 is universally acknowledged, allowing certified individuals to stand out in a crowded job market, not just locally but on an international scale. It's a mark of excellence recognized and respected by employers worldwide.",
  },
  {
    title: "Enhanced Credibility",
    copy: "ISO 17024 certification is a third-party validation of your expertise, enhancing your professional credibility. Employers, clients, and peers will have confidence in your abilities.",
  },
  {
    title: "Increased Career Opportunities",
    copy: "Certification opens doors to career advancement, as it demonstrates your commitment to continuous learning and professional development. It can also lead to promotions, salary increases, and new job opportunities.",
  },
  {
    title: "Compliance with Industry Standards",
    copy: "ISO 17024 certification ensures that you meet the highest industry standards, aligning your knowledge and skills with the latest best practices in your field.",
  },
  {
    title: "Credibility and Trust",
    copy: "Certification from ISO 17024 signifies that you meet industry standards, increasing your professional credibility. Employers, peers, and clients trust your abilities and knowledge.",
  },
  {
    title: "Career Advancement",
    copy: "ISO 17024 certification opens doors to career growth and advancement. It can lead to promotions, higher earning potential, and new job opportunities.",
  },
  {
    title: "Alignment with Industry Best Practices",
    copy: "By earning ISO 17024 certification, you demonstrate your commitment to adhering to the latest best practices and industry standards.",
  },
];

const processSteps = [
  {
    title: "Eligibility Review",
    copy: "Certification bodies assess your qualifications, experience, and educational background to ensure you meet the prerequisites for certification.",
  },
  {
    title: "Examination or Assessment",
    copy: "Depending on the certification, you may need to pass an examination, complete a practical assessment, or provide a portfolio of work.",
  },
  {
    title: "Certification",
    copy: "Upon successful completion of the assessment, you receive your certification, which is recognized globally.",
  },
  {
    title: "Recertification",
    copy: "Many ISO 17024 certifications require periodic renewal to ensure you stay current with industry developments.",
  },
];

const industries = [
  "Information Technology",
  "Healthcare and Medical Fields",
  "Engineering",
  "Project Management",
  "Quality Assurance and Auditing",
  "Environmental Management",
  "Safety and Security",
  "Language Proficiency",
];

const whyChoose = [
  {
    title: "Expertise and Experience",
    copy: "Our team of professionals and assessors has extensive experience in ISO 17024 certification processes and industry-specific requirements.",
  },
  {
    title: "Tailored Solutions",
    copy: "We understand that each individual and industry is unique. Our services are customized to align with your specific career goals and professional requirements.",
  },
  {
    title: "Global Recognition",
    copy: "Our certifications are recognized globally, offering you opportunities not only in your local job market but across borders.",
  },
  {
    title: "Support and Guidance",
    copy: "We're committed to your success. Our team provides guidance and support throughout the certification journey, from eligibility assessment to successful certification.",
  },
];

type Scheme = { title: string; copy?: string; points?: string[] };

const operatorSchemes: Scheme[] = [
  { title: "Mobile Crane Operator Certification", copy: "For individuals operating mobile cranes on construction sites" },
  { title: "Tower Crane Operator Certification", copy: "Specifically for those operating tower cranes, this certification ensures expertise in handling these specialized construction machines." },
  { title: "EOT Crane Operator Certification", copy: "For individuals operating electric overhead cranes" },
  { title: "Boom Truck Operator Certification", copy: "Certification for operators of boom trucks, which combine crane and bucket truck functionality for tasks like material handling and aerial work." },
  { title: "Hoisting Equipment Operator Certification", copy: "Offered for those operating hoisting equipment." },
  { title: "Hoist and Winch Operator Certification", copy: "Focuses on the safe operation of hoists and winches used for lifting and pulling loads in various industries." },
  { title: "Aerial Lift and Scissor Lift Operator Certification", copy: "Focusing on the safe operation of aerial lifts and scissor lifts, these certifications ensure that operators are skilled in using these elevated platforms." },
];

const riggerSchemes: Scheme[] = [
  { title: "Level III Rigger Certification", copy: "This certification focuses on basic rigging skills, including selecting and inspecting rigging equipment, understanding load dynamics, and ensuring load stability." },
  { title: "Level II Rigger Certification", copy: "Building upon Level III, this certification delves into more complex rigging scenarios, including load control, multiple crane lifts, and critical lifts." },
  { title: "Level I Rigger Certification", copy: "This advanced certification is for experienced riggers and focuses on complex rigging operations, including engineered lifts, planning, and risk assessment." },
];

const moreSchemes: Scheme[] = [
  { title: "Forklift Operator Certification", copy: "Vital Certification for individuals operating forklifts, which may include different types of forklifts, such as counterbalance, reach trucks, and pallet jacks." },
  { title: "Telehandler Operator Certification", copy: "Certification for telehandler operators, versatile machines used for lifting and material handling in construction." },
  { title: "Excavator Operator Certification", copy: "Focusing on safe and efficient excavation, these certifications are essential for operators using excavators in construction projects." },
  { title: "Trencher Operator Certification", copy: "For individuals operating trenching equipment in various construction applications, including utilities and landscaping." },
  { title: "Underground Construction Equipment Operator Certification", copy: "For professionals operating equipment in tunneling, mining, and underground construction projects." },
  { title: "Concrete Pump Operator Certification", copy: "For professionals operating concrete pumps, ensuring safe and efficient concrete placement in construction projects." },
  { title: "Backhoe Operator Certification", copy: "Covering the operation of backhoes, these certifications confirm expertise in excavation and digging tasks." },
  { title: "Grader Operator Certification", copy: "Grader operators responsible for road construction and maintenance can benefit from certifications verifying their skills." },
  { title: "Road Roller Operator Certification", copy: "Certification for operators of road rollers used for compaction in road construction and asphalt paving." },
  { title: "Asphalt Paver Operator Certification", copy: "Operators of asphalt paving machines can obtain certifications showcasing their proficiency in paving and roadwork." },
  { title: "Horizontal Directional Drilling (HDD) Operator Certification", copy: "For those operating HDD equipment used in underground construction and utility installations." },
  { title: "Industrial Maintenance Mechanic" },
  { title: "Pile Driver Operator Certification", copy: "Certification for pile driver operators responsible for driving piles into the ground, commonly used in foundation work and bridge construction." },
  { title: "Grapple Skidder Operator Certification", copy: "For operators of grapple skidders used in the forestry and logging industry." },
  { title: "Drill Rig Operator Certification", copy: "Certification for operators of drilling rigs used in geotechnical and exploration drilling." },
  { title: "Reach Stacker Operator Certification", copy: "For operators of reach stackers, which are used in container handling at ports and logistics centers." },
  {
    title: "Dumper Operator Certification",
    copy: "Dumper operators are responsible for operating dump trucks used in construction, mining, and material handling. Certification for dumper operators typically includes the following components:",
    points: ["Safe operation of dump trucks", "Load handling and weight distribution.", "Pre-operational checks and maintenance.", "Compliance with safety regulations."],
  },
  {
    title: "Service Truck Operator Certification",
    copy: "Service truck operators are responsible for operating service vehicles equipped with specialized tools and equipment, commonly used in fields such as utilities, maintenance, and emergency services. Certification for service truck operators may cover the following areas:",
    points: ["Safe operation of service trucks.", "Proper use of tools and equipment.", "Preventive maintenance and servicing tasks.", "Compliance with safety and environmental regulations."],
  },
  { title: "Dumper Operator Certification", copy: "Certification for dumper operators is essential to ensure that these individuals have the necessary skills and knowledge to operate their equipment safely and effectively. The specific requirements and content of these certification programs may vary depending on the certifying organization and the type of equipment being operated." },
  { title: "Logging Equipment Operator Certification", copy: "Certification for operators of logging equipment, including skidders, feller bunchers, and log loaders used in the forestry and logging industry." },
  { title: "Snowplow and Gritter Operator Certification", copy: "For operators of snowplows and gritters used in winter road maintenance and snow clearing operations." },
  { title: "Geotechnical Drilling Rig Operator Certification", copy: "Focuses on the operation of drilling rigs used in geotechnical and environmental drilling." },
  { title: "Agricultural Machinery Operator Certification", copy: "Focuses on the operation of farm equipment, including tractors, combines, and agricultural machinery." },
  { title: "Conveyor Operator Certification", copy: "Certification for individuals responsible for operating conveyor systems in material handling and manufacturing facilities." },
  { title: "Shear Operator Certification", copy: "For operators of shearing machines used in metalworking and metal fabrication." },
  { title: "Woodworking Machine Operator Certification", copy: "Certification for operators of woodworking machinery used in woodworking and furniture manufacturing." },
  { title: "Packaging Machine Operator Certification", copy: "Certification for machine operators in the packaging and labeling industry, ensuring the efficient and safe operation of packaging machinery." },
  { title: "CNC Machine Operator Certification", copy: "Focuses on the operation of computer numerical control (CNC) machines used in machining and manufacturing processes." },
  { title: "Injection Molding Machine Operator Certification", copy: "For operators of injection molding machines used in the plastics manufacturing industry." },
  { title: "Welding Certification" },
  { title: "HAZWOPER (Hazardous Waste Operations and Emergency Response) Certification", copy: "Required for workers involved in hazardous waste cleanup and emergency response." },
  { title: "Boiler Operator Certification", copy: "Issued for those who operate and maintain boilers." },
];

const scaffoldingSchemes: Scheme[] = [
  {
    title: "Scaffolding Erector Certification",
    copy: "Scaffolding erectors are responsible for the assembly and disassembly of scaffolding structures. Certification programs for scaffolding erectors typically include assessment on the following topics:",
    points: ["Proper assembly and disassembly of various types of scaffolding.", "Understanding scaffold components, including frames, braces, and platforms.", "Load capacity and weight distribution.", "Safety procedures and fall protection."],
  },
  {
    title: "Scaffolding Supervisor Certification",
    copy: "Scaffolding erectors are responsible for the assembly and disassembly of scaffolding structures. Certification programs for scaffolding erectors typically include assessment on the following topics:",
    points: ["Safety regulations and standards related to scaffolding.", "Inspection and maintenance of scaffolding.", "Risk assessment and hazard identification.", "Communication and leadership skills."],
  },
  {
    title: "Scaffolding Inspector Certification",
    copy: "Scaffolding inspectors are responsible for inspecting scaffolding structures to ensure they are safe and compliant with regulations. Certification programs for scaffolding inspectors typically cover the following areas:",
    points: ["Inspection procedures and criteria for various types of scaffolding.", "Identification of common scaffolding defects and issues.", "Documentation and reporting of inspection findings.", "Knowledge of safety regulations and standards."],
  },
];

function NumberedPoints({ items }: { items: { title: string; copy: string }[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {items.map((item, index) => (
        <div key={item.title} className="relative overflow-hidden rounded-2xl border border-navy/10 bg-white p-5 shadow-sm">
          <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-amber to-sky" aria-hidden="true" />
          <span className="text-xs font-bold tracking-[0.22em] text-amber uppercase">{String(index + 1).padStart(2, "0")}</span>
          <h4 className="mt-2 text-lg font-bold text-navy">{item.title}</h4>
          <p className="mt-2 text-sm leading-7 font-medium text-muted">{item.copy}</p>
        </div>
      ))}
    </div>
  );
}

function SchemeList({ items }: { items: Scheme[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item.title} className="rounded-xl border border-navy/10 bg-white px-5 py-4 shadow-sm">
          <p className="text-sm leading-7 font-bold text-navy">{item.title}</p>
          {item.copy ? <p className="mt-1 text-sm leading-7 font-medium text-muted">{item.copy}</p> : null}
          {item.points ? (
            <ul className="mt-2 space-y-1.5">
              {item.points.map((point) => (
                <li key={point} className="flex items-start gap-2 text-sm leading-6 font-medium text-navy/80">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          ) : null}
        </li>
      ))}
    </ul>
  );
}

export default function CertificationPage() {
  return (
    <>
      <PageHero title="Personal Certification" kicker="Services" image="/images/certification.jpg" imageAlt="An assessor watching a rigger work beside a crane hook" />
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-[280px_1fr]">
        <ServiceAside active="/services/certification" />
        <article className="min-w-0 space-y-10">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">Personal Certification</h2>
            <span className="mt-4 block h-1 w-16 rounded-full bg-gradient-to-r from-amber to-sky" aria-hidden="true" />
            <p className="mt-4 text-xl leading-9 font-bold text-navy">
              Elevate Your Career with ISO 17024 Personal Certification Services
            </p>
            <div className="mt-4 space-y-4 text-base leading-8 font-medium text-muted">
              <p>
                In an ever-evolving job market, staying competitive and relevant is vital for career growth. One way to demonstrate your expertise, knowledge, and skills is through personal certification services based on ISO 17024, a globally recognized standard for personnel certification.
              </p>
              <p>
                ISO 17024 certification provides an edge by validating your qualifications and ensuring that you meet international standards in your field. Let us explore the significance of ISO 17024 personal certification services and how they can benefit professionals across diverse industries.
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold tracking-tight text-navy">ISO 17024 Certification: What Is It?</h3>
            <p className="mt-3 text-base leading-8 font-medium text-muted">
              ISO 17024 is an internationally recognized standard that sets the requirements for bodies certifying personnel. It outlines the criteria that certification bodies must adhere to when certifying individuals, ensuring that the process is transparent, credible, and consistent across the globe. ISO 17024 certification validates that an individual possesses the knowledge and skills required to excel in their profession.
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-bold tracking-tight text-navy">Why ISO 17024 Certification Matters:</h3>
            <div className="mt-5">
              <NumberedPoints items={whyMatters} />
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold tracking-tight text-navy">The ISO 17024 Certification Process:</h3>
            <p className="mt-3 text-base leading-8 font-medium text-muted">
              Obtaining ISO 17024 certification involves several steps:
            </p>
            <div className="mt-5">
              <NumberedPoints items={processSteps} />
            </div>
            <p className="mt-5 text-base leading-8 font-medium text-muted">
              ISO 17024 personal certification services offer a pathway to career success and professional recognition. By achieving certification based on this globally recognized standard, you can demonstrate your commitment to excellence and your dedication to your field. ISO 17024 certification is more than just a credential; it&rsquo;s a symbol of your expertise and a testament to your ongoing commitment to professional growth. So, whether you&rsquo;re a seasoned professional or just starting your career, consider the benefits of ISO 17024 personal certification to take your professional journey to the next level.
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-bold tracking-tight text-navy">Industries We Serve:</h3>
            <p className="mt-3 text-base leading-8 font-medium text-muted">
              Our ISO 17024 personal certification services cater to a diverse range of industries, including:
            </p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {industries.map((industry, index) => (
                <li key={industry} className="flex gap-3 rounded-xl border border-navy/10 bg-white px-4 py-3 text-sm font-medium text-navy shadow-sm">
                  <span className="font-bold text-sky">{index + 1}.</span>
                  {industry}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-2xl font-bold tracking-tight text-navy">Why Choose Gulf Technical Inspection for ISO 17024 Certification:</h3>
            <div className="mt-5">
              <NumberedPoints items={whyChoose} />
            </div>
            <p className="mt-5 text-base leading-8 font-medium text-muted">
              Gulf Technical Inspection is your trusted partner in achieving ISO 17024 personal certification. Whether you&rsquo;re a seasoned professional looking to enhance your career or an emerging talent aiming for recognition, our ISO 17024 certification services will help you stand out and excel in your field. Your professional journey starts here.
            </p>
            <p className="mt-4 text-base leading-8 font-medium text-muted">
              Contact {company.email} or Call {company.phones[0]}
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-bold tracking-tight text-navy sm:text-3xl">Certification Schemes by Gulf Technical Inspection</h3>
            <p className="mt-3 text-base leading-8 font-medium text-muted">
              Operator certifications are specific to the type of equipment, machinery, or industry in which they are required. We offer various operator certifications to ensure that individuals have the necessary skills and knowledge to operate specific equipment safely and efficiently. Here is a list of operator certifications we are providing,
            </p>
            <div className="mt-5">
              <SchemeList items={operatorSchemes} />
            </div>
            <p className="mt-5 text-base leading-8 font-medium text-muted">
              Rigger certifications typically include different levels to represent varying degrees of expertise and responsibility. Here is a list of rigger certifications at different levels, including Level I, Level II, and Level III:
            </p>
            <div className="mt-5">
              <SchemeList items={riggerSchemes} />
            </div>
            <p className="mt-5 text-base leading-8 font-medium text-muted">
              Please note that the availability of specific levels of rigger certifications may vary by certification providers, and the nomenclature might differ slightly from one organization to another.
            </p>
            <div className="mt-5">
              <SchemeList items={moreSchemes} />
            </div>
            <p className="mt-5 text-base leading-8 font-medium text-muted">
              Certification schemes for scaffolding erectors, supervisors, and inspectors are designed to ensure that individuals in the scaffolding industry have the necessary skills, knowledge, and competencies to perform their roles safely and effectively. Here are details of certification schemes for each of these roles:
            </p>
            <div className="mt-5">
              <SchemeList items={scaffoldingSchemes} />
            </div>
            <p className="mt-5 text-base leading-8 font-medium text-muted">
              These certification schemes play a crucial role in maintaining the safety and quality of scaffolding operations in the construction industry. The specific certification requirements and training content may vary depending on the certifying organization and regional regulations. It&rsquo;s essential for individuals to choose a certification program that aligns with their role and the applicable safety standards in their region.
            </p>
            <p className="mt-4 text-base leading-8 font-medium text-muted">
              These operator certifications are integral to ensuring the safety and efficiency of construction projects. Operators who obtain these certifications demonstrate their ability to handle heavy machinery and specialized equipment effectively, reducing the risk of accidents and ensuring the successful completion of construction tasks.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex rounded-lg bg-navy px-6 py-3 text-sm font-bold text-white shadow-md shadow-navy/20 transition hover:bg-amber hover:text-navy-deep"
          >
            Get a quote
          </Link>
        </article>
      </section>
    </>
  );
}
