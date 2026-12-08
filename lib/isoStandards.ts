import type { SubTopic } from "@/lib/subTopic";

/*
 * ISO standard pages — content word by word from Times United
 * (tuvinsp.com/certification/<slug>/), swapping only the company name
 * to Gulf Technical Inspection and contacts to GTI's own. GTI layout
 * only; no TU layout or design.
 *
 * Notes: the live TU ISO 14001 and ISO 45001 pages return text that
 * starts mid-list (no intro paragraph or section headings in the
 * crawl), so their Benefits/Process headings follow the pattern of
 * the other ISO pages on the same site. TU puts NO colon after
 * benefit titles on any ISO page, and no colon after the process
 * step titles on the 14001 page, or after "Training and Awareness"
 * (45001), "Implementation of Security Controls" (27001) and
 * "Implementation of Energy Controls" (50001) — GTI matches that
 * exactly; colons stay only where TU has them. TU's Contact Us
 * boilerplate on every ISO page names pressure-vessel inspections
 * (a TU copy-paste); the service name is corrected to the ISO
 * standard on that page, and the contact line is GTI's own.
 */
const contact = (service: string): string[] => [
  "Don't compromise on safety and compliance. Contact info@gulftechnicalinspection.com today to schedule your " +
    service +
    " in Saudi Arabia. Our expert team is ready to assist you in maintaining the safety and efficiency of your operations.",
  "At Gulf Technical Inspection we take pride in being the trusted partner for " +
    service +
    " in Saudi Arabia. Elevate your safety standards and compliance by choosing our experienced team for all your inspection needs. Your safety is our priority.",
  "Contact info@gulftechnicalinspection.com or Call +966 50 962 4697",
];

export const isoStandards: SubTopic[] = [
  {
    slug: "iso-9001-2015",
    title: "ISO 9001:2015 Certification",
    intro:
      "Elevate your organization's commitment to quality with our expert guidance. Our consultants will assist you in establishing and maintaining a robust QMS, fostering continuous improvement and customer satisfaction.",
    sections: [
      {
        title: "Benefits of ISO 9001:2015 - Quality Management System (QMS) Certification",
        items: [
          "1. Enhanced Customer Satisfaction By focusing on quality management, organizations can consistently meet customer expectations, leading to increased satisfaction.",
          "2. Operational Efficiency Streamlining processes and procedures improves efficiency and reduces errors, ultimately contributing to overall operational excellence.",
          "3. Competitive Advantage ISO 9001 certification signals a commitment to quality, providing a competitive edge in the marketplace.",
        ],
      },
      {
        title: "ISO 9001:2015 Certification Process",
        items: [
          "1. Gap Analysis: Our consultants conduct a thorough gap analysis to assess your current quality management practices against ISO 9001:2015 requirements, identifying areas for improvement.",
          "2. Documentation: We assist in developing and refining your QMS documentation, ensuring it aligns with ISO 9001 standards while reflecting the unique aspects of your organization.",
          "3. Implementation: Gulf Technical Inspection supports your team in implementing the necessary quality management processes and controls, fostering a culture of continuous improvement.",
          "4. Training and Awareness: We provide training sessions to ensure your staff is well-versed in the principles of ISO 9001, creating a knowledgeable workforce that actively contributes to the success of your QMS.",
          "5. Pre-Certification Audit: A comprehensive pre-certification audit is conducted to assess the readiness of your organization for the final certification audit.",
          "6. Certification Audit Support: Gulf Technical Inspection assists you during the official certification audit, providing guidance and support to ensure a smooth and successful certification process.",
        ],
      },
      {
        title: "ISO 9001:2015 certification with confidence",
        paragraphs: [
          "Embark on the journey to ISO 9001:2015 certification with confidence. Gulf Technical Inspection is here to empower your organization with a world-class Quality Management System. Contact us today to initiate your path towards quality excellence and customer satisfaction.",
        ],
      },
      { title: "Contact Us", paragraphs: contact("ISO 9001:2015 certification") },
    ],
  },
  {
    slug: "iso-14001-2015",
    title: "ISO 14001:2015 Certification",
    sections: [
      {
        title: "Benefits of ISO 14001:2015 Certification",
        items: [
          "1. Sustainability Demonstrates an organization's commitment to minimizing its environmental impact and promoting sustainable business practices.",
          "2. Legal and Regulatory Compliance Helps organizations stay compliant with environmental laws and regulations, reducing the risk of penalties and legal issues.",
          "3. Positive Brand Image ISO 14001 certification enhances an organization's reputation by showcasing its dedication to environmental responsibility.",
        ],
      },
      {
        title: "Our ISO 14001:2015 Certification Process",
        items: [
          "1. Environmental Aspects and Impacts Assessment Our consultants conduct a thorough assessment of your organization's environmental aspects and impacts, identifying key areas for improvement.",
          "2. Documentation and Policy Development We assist in developing and refining your EMS documentation and environmental policy, ensuring compliance with ISO 14001 standards.",
          "3. Implementation of Controls Gulf Technical Inspection supports your team in implementing controls and processes to manage and mitigate environmental impacts, fostering a culture of sustainability.",
          "4. Training and Awareness We provide training sessions to ensure your staff is well-versed in environmental management principles, creating a workforce actively engaged in environmental responsibility.",
          "5. Pre-Certification Audit A comprehensive pre-certification audit is conducted to assess the readiness of your organization for the final ISO 14001:2015 certification audit.",
          "6. Certification Audit Support Gulf Technical Inspection assists you during the official certification audit, providing guidance and support to ensure a smooth and successful certification process.",
        ],
      },
      {
        title: "ISO 14001:2015 certification with confidence",
        paragraphs: [
          "Embark on the journey to ISO 14001:2015 certification with Gulf Technical Inspection. Contact us today to initiate your organization's commitment to environmental excellence and sustainability.",
        ],
      },
      { title: "Contact Us", paragraphs: contact("ISO 14001:2015 certification") },
    ],
  },
  {
    slug: "iso-45001-2018",
    title: "ISO 45001:2018 Certification",
    sections: [
      {
        title: "Benefits of ISO 45001:2018 Certification",
        items: [
          "1. Improved Workplace Safety Enhances the safety culture within an organization, reducing the likelihood of accidents and ensuring the well-being of employees.",
          "2. Regulatory Compliance Helps organizations comply with health and safety regulations, minimizing the risk of legal issues and promoting a safe working environment.",
          "3. Employee Engagement Demonstrates a commitment to employee health and safety, fostering a positive work environment and improving overall morale.",
        ],
      },
      {
        title: "Our ISO 45001:2018 Certification Process",
        items: [
          "1. Hazard Identification and Risk Assessment: Our consultants conduct a thorough assessment of workplace hazards and risks, identifying key areas for improvement in your occupational health and safety practices.",
          "2. Documentation and Policy Development: We assist in developing and refining your OHSMS documentation and safety policy, ensuring compliance with ISO 45001:2018 standards.",
          "3. Implementation of Safety Controls: Gulf Technical Inspection supports your team in implementing controls and processes to manage and mitigate workplace risks, fostering a culture of safety.",
          "4. Training and Awareness We provide training sessions to ensure your staff is well-versed in occupational health and safety principles, creating a workforce actively engaged in safety practices.",
          "5. Pre-Certification Audit: A comprehensive pre-certification audit is conducted to assess the readiness of your organization for the final ISO 45001:2018 certification audit.",
          "6. Certification Audit Support: Gulf Technical Inspection assists you during the official certification audit, providing guidance and support to ensure a smooth and successful certification process.",
        ],
      },
      {
        title: "ISO 45001:2018 certification with confidence",
        paragraphs: [
          "Embark on the journey to ISO 45001:2018 certification with confidence. Gulf Technical Inspection is here to empower your organization with a world-class Occupational Health and Safety Management System. Contact us today to initiate your path towards creating a safe and healthy workplace environment.",
        ],
      },
      { title: "Contact Us", paragraphs: contact("ISO 45001:2018 certification") },
    ],
  },
  {
    slug: "iso-22000-2018",
    title: "ISO 22000:2018 Certification",
    intro:
      "Welcome to Gulf Technical Inspection, where we guide organizations towards achieving ISO 22000 certification\u2014an assurance of your commitment to food safety and quality management. Our ISO 22000 services are designed to help you establish and maintain an effective Food Safety Management System (FSMS), ensuring compliance with global standards and building trust with consumers and stakeholders.",
    sections: [
      {
        title: "Benefits of ISO 22000 Certification:",
        items: [
          "1. Enhanced Food Safety ISO 22000 certification focuses on identifying and controlling potential hazards in the food supply chain, ensuring the delivery of safe and hygienic products to consumers.",
          "2. Global Market Access ISO 22000 is recognized internationally, providing a passport to enter global markets. Certification demonstrates your dedication to meeting stringent food safety requirements worldwide.",
          "3. Consumer Confidencey Displaying the ISO 22000 certification mark on your products or services instills confidence in consumers. It serves as tangible proof that your organization prioritizes their health and safety.",
          "4. Regulatory Compliance ISO 22000 helps organizations comply with food safety regulations and requirements, reducing the risk of legal issues and regulatory penalties.",
          "5. Operational Efficiency Implementing ISO 22000 principles enhances the overall efficiency of your food safety management processes, minimizing the risk of contamination and ensuring a smooth production flow.",
        ],
      },
      {
        title: "Our ISO 22000 Certification Process:",
        items: [
          "1. Hazard Analysis: Our expert consultants conduct a thorough analysis of potential hazards in your food production processes, identifying critical control points for risk management.",
          "2. Documentation and Policy Development: We assist in developing and refining your FSMS documentation and food safety policy, ensuring alignment with ISO 22000 standards.",
          "3. Implementation of Controls: Gulf Technical Inspection supports your team in implementing controls and measures to ensure the safety and hygiene of your food products, fostering a culture of continuous improvement.",
          "4. Training and Awareness: Comprehensive training sessions are provided to ensure your staff is well-versed in food safety principles, creating a workforce actively engaged in maintaining the highest standards.",
          "5. Pre-Certification Audit: A detailed pre-certification audit is conducted to assess the readiness of your organization for the final ISO 22000 certification audit.",
          "6. Certification Audit Support: Gulf Technical Inspection assists you during the official certification audit, providing guidance and support to ensure a smooth and successful certification process.",
        ],
      },
      {
        title: "ISO 22000 certification with confidence",
        paragraphs: [
          "Embark on the journey to ISO 22000 certification with Gulf Technical Inspection. Contact us today to initiate your organization's commitment to food safety excellence and gain a competitive edge in the dynamic food industry.",
        ],
      },
      { title: "Contact Us", paragraphs: contact("ISO 22000 certification") },
    ],
  },
  {
    slug: "iso-50001-2018",
    title: "ISO 50001:2018 Certification",
    sections: [
      {
        title: "Benefits of ISO 50001:2018 Certification",
        items: [
          "1. Energy Efficiency Improvement ISO 50001:2018 certification focuses on optimizing energy performance. By implementing systematic energy management practices, your organization can identify areas for improvement, reduce energy consumption, and enhance overall efficiency.",
          "2. Cost Savings A more energy-efficient operation translates into cost savings. ISO 50001:2018 certification helps you identify opportunities to reduce energy-related costs, contributing to improved financial performance.",
          "3. Environmental Sustainability Achieving ISO 50001:2018 certification demonstrates your commitment to environmental responsibility. By reducing energy consumption and minimizing environmental impact, your organization plays a crucial role in building a sustainable future.",
          "4. Legal and Regulatory Compliance Legal and Regulatory Compliance.",
          "5. Legal and Regulatory Compliance Displaying the ISO 50001:2018 certification mark signals to stakeholders, customers, and the public that your organization is dedicated to environmental stewardship. This enhances your corporate image and reputation.",
        ],
      },
      {
        title: "Our ISO 50001:2018 Certification Process",
        items: [
          "1. Energy Review and Baseline Assessment: Our consultants conduct a comprehensive energy review and baseline assessment to identify your organization's energy consumption patterns and potential areas for improvement.",
          "2. Setting Objectives and Targets: We work closely with your team to establish energy performance objectives and targets aligned with your organizational goals and the requirements of ISO 50001:2018.",
          "3. Documentation and Policy Development: We assist in developing and refining your EnMS documentation and energy policy, ensuring compliance with ISO 50001:2018 standards.",
          "4. Implementation of Energy Controls Gulf Technical Inspection supports your team in implementing controls and measures to improve energy efficiency, creating a culture of sustainability within your organization.",
          "5. Training and Awareness: We provide comprehensive training sessions to ensure your staff is well-versed in energy management principles, fostering an organizational culture that values and prioritizes energy efficiency.",
          "6. Pre-Certification Audit: A detailed pre-certification audit is conducted to assess the readiness of your organization for the final ISO 50001:2018 certification audit.",
          "7. Certification Audit Support: Gulf Technical Inspection assists you during the official certification audit, providing guidance and support to ensure a smooth and successful certification process.",
        ],
      },
      {
        title: "ISO 50001:2018 certification with confidence",
        paragraphs: [
          "Embark on the journey to ISO 50001:2018 certification with confidence. Gulf Technical Inspection is here to empower your organization with a world-class Energy Management System. Contact us today to initiate your path towards energy efficiency and sustainable business practices.",
        ],
      },
      { title: "Contact Us", paragraphs: contact("ISO 50001:2018 certification") },
    ],
  },
  {
    slug: "iso-iec-27001-2013",
    title: "ISO/IEC 27001:2013 Certification",
    sections: [
      {
        title: "Benefits of ISO/IEC 27001:2013 Certification",
        items: [
          "1. Enhanced Information Security Achieving ISO/IEC 27001:2013 certification demonstrates your commitment to protecting sensitive information. This ensures the confidentiality, integrity, and availability of your data, fostering trust with clients, partners, and stakeholders.",
          "2. Risk Management The certification process involves thorough risk assessments and management, helping your organization identify, analyze, and address potential security risks. This proactive approach ensures that you are well-prepared to mitigate security threats effectively.",
          "3. Legal and Regulatory Compliance ISO/IEC 27001:2013 certification assists your organization in staying compliant with various legal and regulatory requirements related to information security. This is crucial in today's dynamic business landscape, where data protection laws are becoming more stringent.",
          "4. Competitive Advantage Displaying the ISO/IEC 27001:2013 certification mark on your portfolio sets you apart in the marketplace. It signals to clients and partners that you take information security seriously, giving you a competitive edge in winning new business opportunities.",
          "5. Improved Customer Trust Customers are increasingly concerned about the security of their data. ISO/IEC 27001:2013 certification provides a clear message to your customers that their information is handled with the highest level of security and confidentiality, enhancing trust and loyalty.",
        ],
      },
      {
        title: "Our ISO/IEC 27001:2013 Certification Process",
        items: [
          "1. Scope Definition: Our consultants work closely with your team to define the scope of your Information Security Management System, ensuring that it aligns with the unique needs and structure of your organization.",
          "2. Risk Assessment and Treatment: Thorough risk assessments are conducted to identify potential threats and vulnerabilities. Based on the findings, we help implement effective controls and measures to manage and mitigate these risks.",
          "3. Documentation and Policy Development: We assist in developing and refining your ISMS documentation and security policy, ensuring alignment with ISO/IEC 27001:2013 standards.",
          "4. Implementation of Security Controls Gulf Technical Inspection supports your team in implementing controls and measures to safeguard information assets, creating a robust defense against security breaches.",
          "5. Training and Awareness: We provide comprehensive training sessions to ensure your staff is well-versed in information security principles, creating a culture of security awareness within your organization.",
          "6. Certification Audit Support: Gulf Technical Inspection assists you during the official certification audit, providing guidance and support to ensure a smooth and successful certification process.",
        ],
      },
      {
        title: "ISO/IEC 27001:2013 certification with confidence",
        paragraphs: [
          "Embark on the journey to ISO/IEC 27001:2013 certification with confidence. Gulf Technical Inspection is here to empower your organization with a world-class Information Security Management System. Contact us today to initiate your path towards securing your information assets and gaining a competitive advantage in the digital landscape.",
        ],
      },
      { title: "Contact Us", paragraphs: contact("ISO/IEC 27001:2013 certification") },
    ],
  },
];

export function findIsoStandard(slug: string) {
  return isoStandards.find((standard) => standard.slug === slug);
}
