import type { Metadata } from "next";
import { ServiceDetail } from "@/components/ServiceDetail";
import { CalibrationCapabilities } from "@/components/CalibrationCapabilities";

export const metadata: Metadata = {
  title: "Calibration Services in Saudi Arabia",
  description:
    "Calibration of dimensional, pressure, temperature, torque, flow, force, mass, vacuum, electrical and humidity instruments in Saudi Arabia.",
  alternates: { canonical: "/services/calibration" },
  openGraph: { url: "https://www.gulftechnicalinspection.com/services/calibration" },
};

/*
 * Calibration page — content word by word from Times United
 * (tuvinsp.com/calibration/), swapping only the company name to
 * Gulf Technical Inspection. GTI layout only; no TU layout or design.
 * All 11 calibration capabilities, in TU's order.
 */
const capabilities = [
  "Dimensional Calibration",
  "Pressure Calibration",
  "Temperature Calibration",
  "Torque Calibration",
  "Flow Calibration",
  "Force Calibration",
  "Mass Calibration",
  "Vacuum Calibration",
  "Electrical Calibration",
  "Humidity Calibration",
  "On-site Calibration",
];

export default function CalibrationPage() {
  return (
    <ServiceDetail
      title="Calibration"
      active="/services/calibration"
      image="/images/calibration.jpg"
      imageAlt="Gloved hands calibrating a torque tool beside a pressure gauge"
      lede="Gulf Technical Inspection is the calibration lab you can count on for fast, reliable and affordable Instrument Calibration Services and calibration certificates. Instrument calibration verifies that measuring instruments and test equipment are providing readings within an acceptable range and is a necessary service when accurate measurement is crucial for production of quality products."
      panel={
        <div className="space-y-4">
          <h3 className="text-2xl font-bold tracking-tight text-navy">Instrument Calibration</h3>
          <p className="text-base leading-8 font-medium text-muted">
            The calibration lab has everything you need for reliable verification and certification of your measuring tools and equipment. The highly capable technicians have vast calibration experience and work with top of the line equipment. They are qualified to make adjustments and to repair instruments as needed.
          </p>
          <p className="text-base leading-8 font-medium text-muted">
            Prior to calibration, &ldquo;As Received&rdquo; data is recorded for all instruments based on predetermined test points. Any adjustments made during calibration are documented as &ldquo;As Left&rdquo; data. Both are reported on the Calibration Certificate, along with the calibration results and all additional information required to comply with 17025 calibration.
          </p>
          <p className="text-base leading-8 font-medium text-muted">
            Our turnaround time is quick; often within five business days. Expedited service is available when you need your calibration results and certificate quicker than our standard turnaround.
          </p>
          <p className="text-base leading-8 font-medium text-muted">
            Tell us your instrument&rsquo;s calibration frequency, based on the environment and amount of usage, manufacturer&rsquo;s recommendations or other guidelines you choose to use. We will record the frequency in our calibration system, so an automated reminder notice will be sent to you prior to the due date for re-calibration.
          </p>
          <h3 className="text-2xl font-bold tracking-tight text-navy">Instrument Calibration Capabilities</h3>
          <p className="text-base leading-8 font-medium text-muted">
            Our team of highly skilled field technicians meticulously calibrates a diverse range of equipment, including surface plates, ovens, testing machines, and hardness testers, ensuring precision and accuracy in the field.
          </p>
          <p className="font-semibold text-navy">Our calibration capabilities cover a wide range of disciplines, including:</p>
          <CalibrationCapabilities items={capabilities} />
        </div>
      }
    />
  );
}
