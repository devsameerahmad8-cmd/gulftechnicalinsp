import type { Metadata } from "next";
import { ServiceDetail } from "@/components/ServiceDetail";
import { ServiceList } from "@/components/ServiceList";
import { company } from "@/lib/site";

export const metadata: Metadata = {
  title: "Testing",
};

/*
 * Testing page — content word by word from Times United
 * (tuvinsp.com/testing/), swapping only the company name to
 * Gulf Technical Inspection and contacts to GTI's own.
 * GTI layout only; no TU layout or design. All 7 testing
 * disciplines, in TU's order.
 */
const points = [
  {
    title: "Industry Expertise",
    copy: "Our experienced professionals bring industry-specific knowledge to every testing project.",
  },
  {
    title: "Cutting-edge Technology",
    copy: "We leverage advanced testing equipment and methodologies for accurate and reliable results.",
  },
  {
    title: "Compliance Assurance",
    copy: "Ensure adherence to international standards and regulations with our meticulous testing processes.",
  },
  {
    title: "Tailored Solutions",
    copy: "Our testing services are customizable to suit the unique requirements of your industry and assets.",
  },
  {
    title: "Timely and Efficient",
    copy: "We prioritize swift turnaround times without compromising the quality of our testing services.",
  },
];

const disciplines = [
  "Construction Material Testing",
  "Non-Destructive Testing",
  "Façade / AAMA Testing",
  "Pull Out Load Testing",
  "Torque Testing",
  "Electrical Safety Testing",
  "Painting/Coating Thickness Testing",
];

export default function TestingPage() {
  return (
    <ServiceDetail
      title="Testing"
      active="/services/testing"
      image="/images/testing.jpg"
      imageAlt="A surveyor checking a weld with dye penetrant"
      lede="We offer a large range of material testing services to many sectors of industry. We are proud of our comprehensive product knowledge and the ability to provide technical support to all our customers."
      points={points}
      pointsHeading="Why Choose Gulf Technical Inspection for Testing Services?"
      panel={
        <div className="space-y-4">
          <p className="text-base leading-8 font-medium text-muted">
            At Gulf Technical Inspection, we offer a comprehensive suite of testing services designed to ensure the integrity, quality, and compliance of your assets across various industries. Our commitment to excellence and accuracy positions us as a trusted partner for organizations and individuals seeking reliable testing solutions. Explore our range of testing services tailored to meet your unique needs:
          </p>
          <ServiceList items={disciplines} links={{
            "Construction Material Testing": "/services/testing/construction-material-testing",
            "Non-Destructive Testing": "/services/testing/non-destructive-testing",
            "Façade / AAMA Testing": "/services/testing/facade-aama-testing",
            "Pull Out Load Testing": "/services/testing/pull-out-load-testing",
            "Torque Testing": "/services/testing/torque-testing",
            "Electrical Safety Testing": "/services/testing/electrical-safety-testing",
            "Painting/Coating Thickness Testing": "/services/testing/painting-thickness-testing",
          }} />
          <p className="text-base leading-8 font-medium text-muted">
            Choose Gulf Technical Inspection for testing services that deliver confidence, reliability, and peace of mind. Contact us today to discuss your testing needs and let us ensure the quality and integrity of your assets. At Gulf Technical Inspection, we take pride in being your trusted partner for testing services in Saudi Arabia.
          </p>
          <p className="text-base leading-8 font-medium text-muted">
            Contact {company.email} or Call {company.phones[0]}
          </p>
        </div>
      }
    />
  );
}
