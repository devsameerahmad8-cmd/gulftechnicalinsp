import type { Metadata } from "next";
import { ServiceDetail } from "@/components/ServiceDetail";
import { ServiceList } from "@/components/ServiceList";

export const metadata: Metadata = {
  title: "ISO Certification",
};

/*
 * ISO Certification page — content word by word from Times United
 * (tuvinsp.com/certification/), swapping only the company name to
 * Gulf Technical Inspection. GTI layout only; no TU layout or design.
 * Standards are in TU's order, including "ISO/IEC 27001:2013".
 */
const points = [
  {
    title: "Industry Expertise",
    copy: "Our experienced professionals bring industry-specific knowledge to every testing project.",
  },
  {
    title: "Expert Guidance",
    copy: "Our seasoned consultants bring a wealth of expertise in ISO standards, providing you with the knowledge and insight needed to navigate the certification process seamlessly.",
  },
  {
    title: "Tailored Solutions",
    copy: "Recognizing the uniqueness of each business, our services are customized to meet your specific needs. We believe in delivering solutions that align perfectly with your organizational goals.",
  },
  {
    title: "End-to-End Support",
    copy: "From the initial consultation to the final certification audit, Gulf Technical Inspection is committed to being with you every step of the way. Our comprehensive support ensures a smooth and successful certification journey.",
  },
  {
    title: "Global Recognition",
    copy: "Achieving ISO certification not only signifies your commitment to excellence but also grants your organization global recognition. With Gulf Technical Inspection, your path to international acclaim begins here.",
  },
];

const standards = [
  "ISO 9001:2015 Certification",
  "ISO 14001:2015 Certification",
  "ISO 45001:2018 Certification",
  "ISO/IEC 27001:2013 Certification",
  "ISO 50001:2018 Certification",
  "ISO 22000:2018 Certification",
];

export default function IsoPage() {
  return (
    <ServiceDetail
      title="ISO Certification"
      active="/services/iso"
      image="/images/iso.jpg"
      imageAlt="Three people reviewing a quality manual at a table"
      lede="Gulf Technical Inspection is not just a service provider; we are your dedicated partner in achieving and maintaining ISO certifications that propel your organization towards excellence. Join us on this transformative journey, and let's build a future where your business thrives on the global stage. Contact us today to embark on your path to ISO certification success."
      points={points}
      pointsHeading="Why Choose Gulf Technical Inspection for ISO Certification?"
      panel={<ServiceList items={standards} links={{
        "ISO 9001:2015 Certification": "/services/iso/iso-9001-2015",
        "ISO 14001:2015 Certification": "/services/iso/iso-14001-2015",
        "ISO 45001:2018 Certification": "/services/iso/iso-45001-2018",
        "ISO/IEC 27001:2013 Certification": "/services/iso/iso-iec-27001-2013",
        "ISO 50001:2018 Certification": "/services/iso/iso-50001-2018",
        "ISO 22000:2018 Certification": "/services/iso/iso-22000-2018",
      }} />}
    />
  );
}
