import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { HeroBackground } from "@/components/HeroBackground";
import { Icon, IconBadge, type IconName } from "@/components/Icons";
import { ServiceCard } from "@/components/ServiceCard";
import { Reveal } from "@/components/Reveal";
import { company, serviceLinks, telHref, whatsAppHref } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const steps: { title: string; copy: string; icon: IconName }[] = [
  { title: "Call the desk", copy: "Tell us the site, the equipment, and the date you need someone there.", icon: "phone" },
  { title: "Survey on site", copy: "A surveyor works with your crew, photographs what matters, and notes the limits.", icon: "search" },
  { title: "Read a clear report", copy: "You receive findings, photos, and the next action without a pile of jargon.", icon: "file" },
];

const stats: { value: string; label: string; icon: IconName }[] = [
  { value: "480+", label: "Completed projects", icon: "check" },
  { value: "4", label: "Offices in the Kingdom", icon: "building" },
  { value: "18", label: "Years of experience", icon: "clock" },
];

type ClientReview = {
  quote: string;
  name: string;
  company?: string;
};

/*
 * Homepage reviews: the 6 reviews from Times United, word for word.
 * Sameer confirmed Times United is also their company group, so these
 * reviews may be used on the GTI site. ONE CHANGE ONLY was made to the
 * supplied wording: "Times United" was replaced with
 * "Gulf Technical Inspection" in each quote, so the reviews read as GTI
 * reviews on this site. No reviewer company was supplied, so none is shown.
 * Do not invent companies, roles, star ratings, or testimonial text.
 */
const clientReviews: ClientReview[] = [
  {
    quote:
      "Gulf Technical Inspection delivered top-notch inspection services that exceeded our expectations. Their attention to detail and thorough examination of our processes ensured that we meet industry standards. The insightful reports provided valuable insights, enabling us to enhance our operational efficiency. Highly recommended for their professionalism and expertise.",
    name: "Zafar Iqbal",
  },
  {
    quote:
      "We engaged Gulf Technical Inspection for training sessions, and the experience was exceptional. The trainers demonstrated a deep understanding of our industry, and the customized programs were both engaging and informative. Our team gained valuable skills and knowledge, contributing significantly to our overall performance. Kudos to Gulf Technical Inspection for their commitment to excellence in training.",
    name: "Yair Farooq",
  },
  {
    quote:
      "Gulf Technical Inspection's consulting services were instrumental in helping us navigate complex challenges. Their team of experts offered practical solutions tailored to our specific needs. The strategic advice provided not only addressed our immediate concerns but also positioned us for long-term success. We appreciate their collaborative approach and highly recommend their consulting services.",
    name: "Mosab Mohamed Mosbah",
  },
  {
    quote:
      "Gulf Technical Inspection conducted a comprehensive audit of our processes, and the results were invaluable. Their auditors were thorough, meticulous, and provided clear recommendations for improvement. The audit not only ensured compliance with regulations but also identified areas for optimization. We are impressed with the professionalism and competence displayed by Gulf Technical Inspection during the auditing process.",
    name: "Faheem Ahmad",
  },
  {
    quote:
      "Gulf Technical Inspection's commitment to training excellence is truly commendable. The trainers demonstrated a deep understanding of our industry's nuances, creating a program that resonated with our team. The interactive sessions, coupled with real-world examples, made the learning experience both enjoyable and insightful. Our team members left the training sessions equipped with practical skills and a renewed sense of enthusiasm. We look forward to engaging with Gulf Technical Inspection for future training needs.",
    name: "Arun Raveendra",
  },
  {
    quote:
      "We engaged Gulf Technical Inspection for a critical inspection project, and their performance exceeded our high expectations. The inspection team displayed a high level of professionalism, ensuring that every aspect of our processes was thoroughly examined. Their meticulous approach not only identified existing issues but also provided proactive recommendations for improvement. The detailed inspection report was presented in a clear and accessible manner, making it easy for our team to implement necessary changes. Gulf Technical Inspection's dedication to quality and precision in their inspection services sets them apart as a reliable partner in maintaining operational excellence.",
    name: "M Khan",
  },
];

/*
 * Homepage client logos: only the 8 logos Sameer supplied on 2026-12-01.
 * No other client names or logos. No review text is added here.
 */
const clientLogos = [
  { src: "/images/clients/roshn.png", alt: "Roshn", name: "Roshn" },
  { src: "/images/clients/saudi-binladin-group.png", alt: "Saudi Binladin Group", name: "Saudi Binladin Group", tone: "brightness-[0.8] contrast-[1.35]" },
  { src: "/images/clients/riyadh-metro-operator.png", alt: "Riyadh Metro Operator", name: "Riyadh Metro Operator" },
  { src: "/images/clients/pepsi-al-jomaih.png", alt: "Pepsi — Al Jomaih Bottling Plant", name: "Pepsi — Al Jomaih" },
  { src: "/images/clients/ge.png", alt: "GE", name: "GE" },
  { src: "/images/clients/coca-cola.png", alt: "The Coca-Cola Company", name: "Coca-Cola" },
  { src: "/images/clients/jotun.png", alt: "Jotun", name: "Jotun" },
  { src: "/images/clients/abb.png", alt: "ABB", name: "ABB" },
];

export default function HomePage() {
  return (
    <>
      <section className="relative isolate min-h-[78vh] overflow-hidden">
        <HeroBackground />
        <div className="relative mx-auto flex min-h-[78vh] max-w-7xl items-end px-4 py-16 sm:px-6 sm:py-20 lg:items-center">
          <div className="max-w-2xl pb-4 lg:pb-0">
            <h1 className="hero-copy-delay mt-4 text-4xl leading-[1.1] font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Elevate Confidence, Ensure Excellence: Your Trusted Partner in Third-Party Inspection, Testing, &amp;
              Certification in KSA.
            </h1>
            <div className="hero-copy-delay mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex min-h-11 items-center rounded-lg bg-amber px-5 py-3.5 text-sm font-bold text-navy-deep shadow-lg transition hover:bg-[#f0a048] sm:px-6"
              >
                Contact us
              </Link>
              <Link
                href="/services"
                className="inline-flex min-h-11 items-center rounded-lg border border-white/35 bg-white/10 px-5 py-3.5 text-sm font-bold text-white backdrop-blur transition hover:bg-white/20 sm:px-6"
              >
                View services
              </Link>
            </div>
            <a
              href={telHref(company.phones[0])}
              className="hero-copy-delay mt-8 hidden max-w-full flex-wrap items-center gap-x-2 gap-y-1 rounded-lg bg-navy px-4 py-3 text-sm font-bold text-white shadow-lg transition hover:bg-navy-deep sm:px-5 lg:inline-flex"
            >
              <Icon name="phone" className="h-4 w-4 shrink-0" />
              <span>Call</span>
              <span className="whitespace-nowrap">{company.phones[0]}</span>
            </a>
            <div className="hero-copy-delay mt-10 grid max-w-xl grid-cols-3 gap-3 sm:gap-5">
              {stats.map((stat) => (
                <div key={stat.label} className="min-w-0 rounded-xl border border-white/20 bg-white/10 px-2 py-3 backdrop-blur-sm sm:px-3 sm:py-4">
                  <p className="text-xl font-extrabold text-amber sm:text-2xl">{stat.value}</p>
                  <p className="mt-1 text-[10px] leading-4 font-medium text-white/85 sm:text-xs sm:leading-5">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-navy-deep">
        <div className="mx-auto max-w-4xl px-4 py-9 text-center sm:px-6 sm:py-11">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">We are available around the clock</h2>
          <p className="mt-3 text-sm leading-7 font-medium text-white/85 sm:text-base">
            Call{" "}
            <a
              href={whatsAppHref(company.phones[0])}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-amber"
            >
              {company.phones[0]}
            </a>{" "}
            now. The duty desk answers around the clock.
          </p>
        </div>
      </section>

      {/*
        Layout idea only (text left, arched photo right): Who We Are before Services.
        GTI wording and branding only — do not use third-party company names, copy, or photos.
      */}
      <section className="relative overflow-hidden border-y border-sky/20 bg-gradient-to-br from-sky-soft via-white to-amber-soft/40">
        <div
          className="pointer-events-none absolute -left-16 top-10 h-56 w-56 rounded-full bg-sky/15 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-10 bottom-0 h-48 w-48 rounded-full bg-amber/15 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div className="min-w-0">
              <p className="text-xs font-bold tracking-[0.28em] text-amber uppercase">Who we are</p>
              <h2 className="mt-3 text-[1.35rem] font-extrabold tracking-tight text-balance text-navy uppercase sm:text-3xl lg:text-[2.05rem] lg:leading-snug">
                Industry leader in inspection, testing, calibration, certification &amp; training services
              </h2>
              <div className="mt-4 h-1.5 w-20 rounded-full bg-gradient-to-r from-amber via-sky to-navy" aria-hidden="true" />
              <p className="mt-5 max-w-xl text-sm leading-7 font-medium text-navy/80 sm:text-base sm:leading-8">
                Gulf Technical Inspection has consistently maintained its position among the region&rsquo;s
                prominent quality service providers for Third Party Inspection, Testing, Calibration and
                Management Systems Auditing, Certifications and Trainings to Government, Semi-Government
                entities as well as the private sector along with individuals who seek top-notch Quality
                Control and Quality Assurance compliance according to international standards in different
                fields.
              </p>
              <Link
                href="/about"
                className="mt-8 inline-flex min-h-11 items-center rounded-lg bg-navy px-6 py-3.5 text-sm font-bold tracking-[0.14em] text-white uppercase shadow-md shadow-navy/20 transition hover:bg-sky sm:px-7"
              >
                Read more
              </Link>
            </div>
            <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden shadow-xl ring-4 ring-sky/25 sm:max-w-lg [border-radius:50%_50%_1.25rem_1.25rem/26%_26%_1.25rem_1.25rem]">
              <Image
                src="/images/inspection.jpg"
                alt="Gloved hands checking a crane hook"
                fill
                className="object-cover brightness-[1.06] contrast-[1.04] saturate-[1.1]"
                sizes="(min-width: 1024px) 28rem, 90vw"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
        <p className="text-xs font-bold tracking-[0.28em] text-sky uppercase">What we do</p>
        <h2 className="mt-3 max-w-xl text-3xl font-bold tracking-tight text-navy sm:text-4xl">Our Services</h2>
        <span className="mt-4 block h-1 w-16 rounded-full bg-gradient-to-r from-amber to-sky" aria-hidden="true" />
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {serviceLinks.map((service, index) => (
            <Reveal key={service.href} delay={(index % 3) * 90} className="h-full">
              <ServiceCard {...service} />
            </Reveal>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            href="/contact"
            className="inline-flex min-h-11 items-center rounded-lg bg-amber px-6 py-3.5 text-sm font-bold tracking-wide text-navy-deep shadow-md transition hover:bg-[#f0a048] sm:px-8"
          >
            Get a quote
          </Link>
        </div>
      </section>

      <section className="bg-sky-soft/60">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-2">
          <div className="relative h-72 overflow-hidden rounded-2xl shadow-xl sm:h-96">
            <Image
              src="/images/iso.jpg"
              alt="Inspectors reviewing technical documents together"
              fill
              className="object-cover brightness-[1.05] contrast-[1.04] saturate-[1.08]"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
          <div>
            <p className="text-xs font-bold tracking-[0.28em] text-amber uppercase">Why Choose Us ?</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              Benefits of choosing Gulf Technical Inspection for your lifting equipment inspections
            </h2>
            <Reveal>
              <ul className="mt-6 space-y-5">
              <li>
                <h3 className="text-base font-bold text-navy">Tailored Solutions</h3>
                <p className="mt-1 text-base leading-8 font-medium text-muted">
                  We understand that each individual and industry is unique. Our services are customizable to suit the unique requirements of your industry and assets.
                </p>
              </li>
              <li>
                <h3 className="text-base font-bold text-navy">Cutting-edge Technology</h3>
                <p className="mt-1 text-base leading-8 font-medium text-muted">
                  We employ state-of-the-art technology and advanced equipment and methodologies for accurate and reliable results.
                </p>
              </li>
              <li>
                <h3 className="text-base font-bold text-navy">Experience and Expertise</h3>
                <p className="mt-1 text-base leading-8 font-medium text-muted">
                  Experienced team with a comprehensive understanding of the latest regulations, operating nationwide, supported by a central planning team.
                </p>
              </li>
              <li>
                <h3 className="text-base font-bold text-navy">Compliance Assurance</h3>
                <p className="mt-1 text-base leading-8 font-medium text-muted">
                  Ensure adherence to international standards and local regulations with our meticulous inspection, testing and certification processes.
                </p>
              </li>
              <li>
                <h3 className="text-base font-bold text-navy">Timely and Efficient</h3>
                <p className="mt-1 text-base leading-8 font-medium text-muted">
                  We prioritize swift turnaround times without compromising the quality of our services. The company is known for its efficient service delivery.
                </p>
              </li>
              <li>
                <h3 className="text-base font-bold text-navy">Unique Approach</h3>
                <p className="mt-1 text-base leading-8 font-medium text-muted">
                  Innovative approach to inspections with online tools to add value including 24/7 access to inspection reports
                </p>
              </li>
            </ul>
            </Reveal>
            <Link
              href="/about"
              className="mt-7 inline-flex rounded-lg bg-navy px-6 py-3 text-sm font-bold text-white transition hover:bg-navy-deep"
            >
              Explore more
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="rounded-2xl border border-amber/30 bg-amber-soft px-5 py-6 text-center sm:px-8 sm:py-8">
          <p className="text-base leading-8 font-medium text-navy">
            For immediate help, call{" "}
            <a
              href={whatsAppHref(company.phones[0])}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-amber"
            >
              {company.phones[0]}
            </a>
            . Complaints, feedback, and ordinary questions all come to the same desk.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <p className="text-xs font-bold tracking-[0.28em] text-sky uppercase">How a visit works</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-navy sm:text-4xl">Quiet on site. Clear on paper.</h2>
            <p className="mt-4 text-base leading-8 font-medium text-muted">
              Surveyors arrive with the scope already agreed, stay out of the way of the lift, and leave a record your supervisors can file.
            </p>
            <div className="relative mt-8 h-56 overflow-hidden rounded-2xl sm:h-64">
              <Image
                src="/images/training.jpg"
                alt="Inspectors reviewing drawings in a briefing room"
                fill
                className="object-cover brightness-[1.05] contrast-[1.04] saturate-[1.08]"
                sizes="(min-width: 1024px) 40vw, 100vw"
              />
            </div>
          </div>
          <Reveal>
            <ol className="grid gap-4">
              {steps.map((step, index) => (
                <li key={step.title} className="lift flex gap-4 rounded-2xl border border-navy/10 bg-white p-5 shadow-sm">
                <IconBadge name={step.icon} />
                <div>
                  <p className="text-xs font-bold tracking-[0.22em] text-amber uppercase">0{index + 1}</p>
                  <h3 className="text-lg font-bold text-navy">{step.title}</h3>
                  <p className="mt-1 text-sm leading-6 font-medium text-muted">{step.copy}</p>
                </div>
              </li>
            ))}
          </ol>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-10 sm:px-6">
        <div className="grid gap-5 rounded-2xl bg-navy px-5 py-8 sm:grid-cols-3 sm:gap-6 sm:px-8 sm:py-10">
          {stats.map((stat) => (
            <div key={stat.label} className="flex min-w-0 items-start gap-3 sm:gap-4">
              <IconBadge name={stat.icon} className="h-11 w-11 shrink-0 border-sky/30 bg-white/10 text-sky" />
              <div className="min-w-0">
                <p className="text-3xl font-extrabold text-white sm:text-4xl">{stat.value}</p>
                <p className="mt-1 text-sm font-medium text-white/75">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            href="/contact"
            className="inline-flex min-h-11 items-center rounded-lg bg-amber px-6 py-3.5 text-sm font-bold tracking-wide text-navy-deep shadow-md transition hover:bg-[#f0a048] sm:px-8"
          >
            Get a quote
          </Link>
        </div>
      </section>

      {/*
        Clients — GTI's own design (deep navy band, white logo tiles with a
        named caption under each logo). Only the 8 logos Sameer supplied.
        The Binladin mark is light grey lines on a transparent file, so it
        gets a contrast boost to stay readable on a white tile.
      */}
      <section className="relative overflow-hidden bg-navy">
        <div
          className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[42rem] -translate-x-1/2 rounded-full bg-sky/20 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-32 -right-16 h-64 w-64 rounded-full bg-amber/15 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 py-14 text-center sm:px-6 sm:py-20">
          <p className="text-xs font-bold tracking-[0.28em] text-amber uppercase">Clients</p>
          <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-bold tracking-tight text-balance text-white sm:text-4xl">
            Our Clients
          </h2>
          <div className="mx-auto mt-5 h-1.5 w-20 rounded-full bg-gradient-to-r from-amber via-sky to-white/70" aria-hidden="true" />
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 font-medium text-white/80">
            As a trusted partner we offers innovative solutions that go beyond simple compliance to regulations
            and standards thereby reducing risk, improving performance and maintaining the integrity of assets.
          </p>
          <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {clientLogos.map((logo, index) => (
              <Reveal key={logo.src} delay={(index % 4) * 80} className="h-full">
                <div
                  className="group flex h-full flex-col items-center justify-between gap-3 overflow-hidden rounded-2xl bg-white px-3 pt-6 pb-4 shadow-lg shadow-navy-deep/40 ring-1 ring-white/10 transition duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:ring-amber/60"
                >
                <span className="block h-1 w-10 rounded-full bg-gradient-to-r from-amber to-sky opacity-0 transition duration-300 group-hover:opacity-100" aria-hidden="true" />
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={250}
                  height={250}
                  className={`max-h-16 w-auto max-w-full object-contain sm:max-h-20 ${"tone" in logo && logo.tone ? logo.tone : ""}`}
                />
                <p className="text-center text-xs leading-5 font-bold tracking-wide text-navy/80">{logo.name}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {clientReviews.length > 0 ? (
        <section className="relative overflow-hidden bg-gradient-to-b from-sky-soft via-white to-amber-soft/50">
          <div
            className="pointer-events-none absolute -left-20 top-0 h-56 w-56 rounded-full bg-sky/15 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
            <div className="text-center">
              <p className="text-xs font-bold tracking-[0.28em] text-amber uppercase">Reviews</p>
              <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-bold tracking-tight text-balance text-navy sm:text-4xl">
                What our clients say
              </h2>
              <div className="mx-auto mt-5 h-1.5 w-20 rounded-full bg-gradient-to-r from-navy via-sky to-amber" aria-hidden="true" />
              <p className="mx-auto mt-5 max-w-xl text-base leading-8 font-medium text-muted">
                Six teams, in their own words.
              </p>
            </div>
            <div className="mx-auto mt-10 grid max-w-5xl gap-5 sm:gap-6 lg:grid-cols-2">
              {clientReviews.map((review, index) => (
                <Reveal key={review.name} delay={(index % 2) * 90} className="h-full">
                  <article
                    className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-navy/10 bg-white p-7 shadow-md shadow-navy/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy/10 sm:p-8"
                  >
                  <span className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-navy via-sky to-amber" aria-hidden="true" />
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-navy text-2xl font-extrabold text-amber shadow-md" aria-hidden="true">
                    &ldquo;
                  </span>
                  <p className="mt-5 flex-1 text-[15px] leading-8 font-medium text-navy/80">{review.quote}</p>
                  <footer className="mt-7 flex items-center gap-3 border-t border-navy/10 pt-5">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-sky-soft text-base font-extrabold text-navy ring-2 ring-sky/40" aria-hidden="true">
                      {review.name.charAt(0)}
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-bold text-navy">{review.name}</span>
                      <span className="mt-0.5 block text-xs font-semibold tracking-wide text-sky uppercase">Client review</span>
                    </span>
                  </footer>
                  {review.company ? (
                    <p className="mt-1 text-xs font-semibold tracking-wide text-sky uppercase">{review.company}</p>
                  ) : null}
                </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
        <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">Get in touch</h2>
        <div className="mt-8 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="rounded-2xl border border-navy/10 bg-white p-6 shadow-sm sm:p-8">
            <ContactForm />
          </div>
          <div className="grid gap-4">
            <div className="relative h-48 overflow-hidden rounded-2xl">
              <Image
                src="/images/contact-desk.jpg"
                alt="Duty desk ready to take a call"
                fill
                className="object-cover brightness-[1.05] contrast-[1.04] saturate-[1.08]"
                sizes="(min-width: 1024px) 30vw, 100vw"
              />
            </div>
            <div className="rounded-2xl border border-navy/10 bg-white p-6 shadow-sm">
              <h3 className="flex items-center gap-2 text-lg font-bold text-navy">
                <Icon name="whatsapp" className="h-4 w-4 text-sky" />
                Contact
              </h3>
              <p className="mt-3 text-sm font-medium text-muted">
                Email:{" "}
                <a href={`mailto:${company.email}`} className="font-semibold text-sky">
                  {company.email}
                </a>
              </p>
              <ul className="mt-3 space-y-1">
                {company.phones.map((phone) => (
                  <li key={phone}>
                    <a
                      href={whatsAppHref(phone)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-navy hover:text-sky"
                    >
                      Mobile: {phone}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-navy/10 bg-white p-6 shadow-sm">
              <h3 className="flex items-center gap-2 text-lg font-bold text-navy">
                <Icon name="pin" className="h-4 w-4 text-sky" />
                Head office
              </h3>
              <p className="mt-3 text-sm leading-7 font-medium text-muted">{company.offices}</p>
              <p className="mt-1 text-sm font-medium text-muted">{company.country}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
