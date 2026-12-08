import type { SubTopic } from "@/lib/subTopic";

/*
 * Complaint and Appeal procedure + policy pages — content word by
 * word from Times United (tuvinsp.com/complaint-and-appeal/ and
 * tuvinsp.com/policies/<slug>/), swapping only the company name to
 * Gulf Technical Inspection and contacts to GTI's own. GTI layout
 * only; no TU layout or design.
 *
 * Contact swap: TU's complaints@tuvinsp.com becomes GTI's
 * info@gulftechnicalinspection.com (GTI has no separate complaints
 * mailbox). "Chief Executive Officer / Date of Issue: 12 Jan 2026"
 * is kept as on TU's policy pages.
 */
export const policyPages: SubTopic[] = [
  {
    slug: "complaint-and-appeal",
    title: "Complaint and Appeal",
    sections: [
      {
        title: "1. Purpose",
        paragraphs: [
          "This procedure aims to outline the process for handling and validating complaints and appeals received from clients and other parties, including adverse findings during audits",
        ],
      },
      {
        title: "2. Scope",
        paragraphs: [
          "This procedure encompasses the handling of all complaints and appeals received by the Organization through various means, such as written, verbal, or email. It also includes addressing adverse findings identified during audits.",
        ],
      },
      {
        title: "3. Responsibility",
        items: [
          "3.1 The responsibility for receiving, handling, validating, and analysing complaints and appeals lies with the Management Representative/Technical Manager. They, in collaboration with the Sr. Inspection Engineer, ensure client and other party satisfaction.",
          "3.2 The Operation Manager/Technical Manager is responsible for closing complaints and appeals to the satisfaction of clients and other parties.",
          "3.3 The Management Representative/Technical Manager handles and analyses complaints and appeals with the support of backup records, with assistance from the Sr. Inspection Engineer.",
        ],
      },
      {
        title: "4. Description of Activity",
        paragraphs: ["4.1 Receipt and Validating Complaint and Appeal"],
        items: [
          "4.1.1 All received complaints and appeals are recorded in the Complaint and Appeal Register.",
          "4.1.2 A detailed complaint and appeal report is prepared, including information such as mode of receipt, client/other party details, description of the complaint, and references to inspection services.",
          "4.1.3 Sr. Inspection Engineer analyses the root cause of client/other party complaints.",
          "4.1.4 Complaints are validated by checking necessary backup records or conducting interviews with involved Inspection Engineers/Technicians.",
          "4.1.5 Classification of Client Feedback and Complaint and Appeal",
          "4.1.5.1 Client feedback and complaints are categorized based on causes, facilitating better tracking of trends and improvements.",
          "4.1.5.2 Possible causes include suspected results, late result reporting, communication problems, business practice complaints, and issues with inspection services.",
          "4.1.6 Handling of Client Complaint and Appeal",
          "4.1.6.1 The Management Representative/Technical Manager, along with the responsible function, decides on responses and corrective actions for clients.",
          "4.1.6.2 Every client complaint and appeal is reviewed, root causes are analysed, and corrective actions are taken, recorded in the complaint and appeal report.",
        ],
      },
      {
        title: "4.2 Analysis of Complaint and Appeal",
        items: [
          "4.2.1 Management Representative/Technical Manager reviews complaints and appeals for issues such as delayed reporting, incorrect reporting, failure to carry out inspections as per the contract, and other identified problems.",
          "4.2.2 Complaints are analysed for root causes, and necessary actions are initiated to resolve them.",
          "4.2.3 Replies and necessary actions are communicated to clients/other parties, with potential visits by Technical Manager or their nominee based on the complaint's seriousness.",
        ],
      },
      {
        title: "4.3 Closing of Complaint and Appeal",
        items: [
          "4.3.1 Depending on the non-conformity's nature, corrective and preventive actions may be requested.",
          "4.3.2 Records of investigations and related documents are maintained, organized into files identified by complaint and appeal numbers.",
          "4.3.3 All complaints and appeals received by the Organization are closed within seven working days, with authorization for closure given to the Operation Manager/Technical Manager.",
        ],
      },
      {
        title: "4.4 Client Feedback",
        items: [
          "4.4.1 Client feedback is collected at least once a year, reviewed by the Management Representative/Technical Manager.",
          "4.4.2 Unsatisfactory feedback is treated as a complaint and analyzed per the above procedure.",
        ],
      },
      {
        title: "4.5 Monitoring Effectiveness",
        paragraphs: [
          "4.5.1 Management Representative monitors the effectiveness of corrective and preventive actions through reviews over suitable timeframes on a case-by-case basis.",
        ],
      },
      {
        title: "4.6 Major Changes",
        paragraphs: [
          "If major changes in relevant documents are necessary due to corrective and preventive actions or complaints, they are carried out following the document control procedure.",
        ],
      },
      {
        title: "5. References",
        items: [
          "5.1 QP/07 Procedure for Control of Documents",
          "5.2 QP/11 Procedure for Corrective Actions",
          "5.3 QP/12 Procedure for Preventive Actions",
        ],
      },
      {
        title: "6. Enclosures",
        paragraphs: ["Nil."],
      },
      {
        title: "7. Formats/Exhibits",
        items: [
          "7.1 F/CSD/02 Client feedback form",
          "7.2 F/CSD/03 Complaint and appeal Report",
          "7.3 F/CSD/04 Complaint and appeal Register",
        ],
      },
      {
        title: "8. Form Submission",
        paragraphs: [
          "After carefully completing the form, please submit it via email to info@gulftechnicalinspection.com",
        ],
      },
    ],
  },
  {
    slug: "quality-policy",
    title: "Quality Policy",
    intro:
      "At Gulf Technical Inspection, we are committed to delivering exceptional quality and excellence in all our inspection services. Our Quality Policy reflects our dedication to meeting and exceeding the expectations of our clients while upholding the highest standards of integrity, impartiality, and professionalism. We strive to continually improve our processes, enhance customer satisfaction, and maintain compliance with relevant standards and regulations.",
    sections: [
      {
        title: "Our Commitments",
        items: [
          "1. Customer Satisfaction: We are dedicated to understanding and fulfilling the needs and expectations of our clients. We aim to provide timely, accurate, and reliable inspection services that meet or exceed customer requirements, leading to long-term partnerships and customer satisfaction.",
          "2. Quality Excellence: We adhere to rigorous quality standards and best practices in our inspection processes. Our team of highly skilled professionals is committed to delivering accurate and reliable inspection results, ensuring the highest level of quality and precision in every aspect of our services.",
          "3. Continuous Improvement: We are committed to continuous improvement and innovation in our operations. We regularly review and enhance our processes, technologies, and methodologies to optimize efficiency, effectiveness, and quality outcomes. We encourage feedback from our clients and stakeholders to identify areas for improvement and implement corrective actions promptly.",
          "4. Compliance and Integrity: We conduct all our operations with integrity, honesty, and transparency. We adhere to strict ethical standards and legal requirements, ensuring impartiality, confidentiality, and objectivity in our inspection activities. We maintain compliance with relevant industry standards, regulations, and accreditation requirements to uphold the highest level of professionalism and trustworthiness.",
          "5. Employee Development: We invest in our employees' development and well-being to empower them to deliver excellence. We provide comprehensive training, resources, and support to enhance their skills, knowledge, and competency in inspection practices. We foster a culture of collaboration, teamwork, and accountability, where employees are valued, motivated, and empowered to contribute to our success.",
          "6. Environmental and Social Responsibility: We are committed to environmental sustainability and social responsibility in all our operations. We strive to minimize our environmental footprint, promote sustainable practices, and contribute positively to the communities we serve. We prioritize safety, health, and well-being in the workplace, implementing measures to ensure a safe and healthy work environment for our employees and stakeholders.",
        ],
        paragraphs: [
          "Our Quality Policy is communicated, understood, and implemented at all levels of the organization. We regularly review and evaluate our Quality Management System to ensure its effectiveness and alignment with our strategic objectives. Through our unwavering commitment to quality excellence and continuous improvement, we aim to be recognized as a trusted leader in the inspection industry, delivering value-added solutions and superior service to our clients worldwide.",
          "Chief Executive Officer",
          "Date of Issue: 12 Jan 2026",
        ],
      },
    ],
  },
  {
    slug: "confidentiality-policy-statement",
    title: "Confidentiality Policy Statement",
    intro:
      "At Gulf Technical Inspection, Inspection Body, we recognize the importance of confidentiality in safeguarding sensitive information and maintaining the trust and confidence of our clients, employees and stakeholders. This confidentiality policy outlines our commitment to protecting the confidentiality of all information entrusted to us and establishes guidelines for its proper handling, storage and dissemination.",
    sections: [
      {
        title: "Key Principles",
        items: [
          "1. Protection of Information: We are committed to protecting the confidentiality of all information obtained or generated during the course of our inspection activities, including client data, inspection reports, proprietary information and any other sensitive or confidential information.",
          "2. Access Control: We implement strict access controls and security measures to limit access to confidential information only to authorized personnel who have a legitimate need to know. Access to confidential information is granted on a need-to-know basis and is strictly monitored and controlled.",
          "3. Confidentiality Agreements: We require all employees, contractors and third-party service providers to sign confidentiality agreements, acknowledging their responsibility to maintain the confidentiality of all information they may have access to during the course of their employment or engagement with Gulf Technical Inspection.",
          "4. Data Protection: We adhere to all applicable data protection laws and regulations governing the collection, processing and storage of personal and sensitive information. We take appropriate measures to ensure the security and integrity of confidential information and to prevent unauthorized access, disclosure, or misuse.",
          "5. Non-Disclosure: We prohibit the unauthorized disclosure or sharing of confidential information with third parties, except where required by law or with the explicit consent of the information owner. Confidential information is disclosed only to individuals or entities who have a legitimate need to know and are bound by confidentiality obligations.",
          "6. Training and Awareness: We provide regular training and awareness programs to our employees on the importance of confidentiality and the proper handling of confidential information. Employees are trained to recognize and report any breaches of confidentiality and to understand their obligations regarding the protection of confidential information.",
        ],
      },
      {
        title: "Implementation",
        items: [
          "1. Confidentiality Policies and Procedures: We have established comprehensive policies and procedures to govern the handling, storage and dissemination of confidential information within the organization. These policies and procedures are communicated to all employees and stakeholders and are regularly reviewed and updated as necessary.",
          "2. Security Measures: We employ a range of physical, technical and administrative security measures to safeguard confidential information from unauthorized access, disclosure, or alteration. These measures include access controls, encryption, firewalls, secure storage facilities and regular audits.",
          "3. Compliance Monitoring: We conduct regular audits and compliance checks to ensure that our confidentiality policies and procedures are being followed effectively. Any breaches of confidentiality are promptly investigated and appropriate corrective actions are taken to prevent recurrence.",
          "4. Continuous Improvement: We continuously review and improve our confidentiality practices and procedures to address emerging threats and vulnerabilities. We seek feedback from employees, clients and stakeholders to identify areas for improvement and implement best practices in confidentiality management.",
        ],
        paragraphs: [
          "Gulf Technical Inspection is committed to upholding the highest standards of confidentiality in the handling of sensitive information. Our confidentiality policy ensures that confidential information is protected from unauthorized access, disclosure, or misuse and that the trust and confidence of our clients and stakeholders are maintained at all times.",
          "Chief Executive Officer",
          "Date of Issue: 12 Jan 2026",
        ],
      },
    ],
  },
  {
    slug: "impartiality-policy",
    title: "Impartiality Policy",
    sections: [
      {
        title: "1. Purpose",
        paragraphs: [
          "Gulf Technical Inspection is committed to conducting all inspection activities with impartiality, integrity, independence, and objectivity, in accordance with the requirements of ISO/IEC 17020:2012.",
          "This policy establishes the principles and controls to ensure that inspection activities are free from bias, conflicts of interest, commercial pressures, bribery, corruption, or any other undue influence that could compromise the credibility of inspection results.",
        ],
      },
      {
        title: "2. Scope",
        paragraphs: ["This policy applies to:"],
        items: [
          "All inspection activities carried out by Gulf Technical Inspection",
          "All personnel involved in inspection activities, including management, inspectors, technical staff, and support staff",
          "All locations, projects, and clients served by the organization",
        ],
      },
      {
        title: "3. Policy Statement",
        paragraphs: [
          "Gulf Technical Inspection shall perform inspection activities impartially and independently. Decisions and judgments related to inspection outcomes shall be based solely on objective evidence and established inspection criteria.",
          "The organization strictly prohibits bribery, corruption, facilitation payments, gifts, hospitality, or any improper financial or non-financial inducements that may influence, or be perceived to influence, inspection activities or decisions.",
        ],
      },
      {
        title: "4. Key Principles",
        paragraphs: ["4.1 Independence"],
        items: [
          "We maintain independence in our inspection activities by ensuring that inspection decisions and judgments are free from any external pressures, influences, or conflicts of interest.",
          "Gulf Technical Inspection strictly prohibits bribery, corruption, facilitation payments, gifts, hospitality, or any other improper financial or non-financial inducements that may influence inspection activities or decisions.",
        ],
      },
      {
        title: "4.2 Objectivity",
        paragraphs: [
          "Inspections are conducted objectively, based on factual evidence, applicable standards, and defined acceptance criteria, without favoritism or prejudice toward any party.",
          "Inspection outcomes shall not be influenced by commercial considerations, personal benefits, or external inducements.",
        ],
      },
      {
        title: "4.3 Transparency",
        paragraphs: [
          "We maintain transparency in inspection processes and decision-making by providing clear and accurate information to clients and other interested parties.",
          "Any attempt to improperly influence inspection activities or personnel shall be reported and addressed in accordance with organizational procedures.",
        ],
      },
      {
        title: "4.4 Confidentiality",
        paragraphs: [
          "All information obtained during inspection activities, including client data, inspection results, and proprietary information, is treated as confidential and protected against unauthorized disclosure, except where disclosure is required by law or authorized by the client.",
        ],
      },
      {
        title: "4.5 Competence",
        paragraphs: [
          "Gulf Technical Inspection ensures that personnel involved in inspection activities are competent, qualified, and authorized to perform their duties. Competence is maintained through training, monitoring, and periodic evaluation.",
        ],
      },
      {
        title: "5. Implementation and Controls",
        paragraphs: [
          "5.1 Impartiality Oversight: An Impartiality Committee is established to oversee, monitor, and review impartiality-related risks and issues. The committee evaluates risks to impartiality and ensures appropriate controls are implemented.",
          "5.2 Conflict of Interest and Anti-Bribery Controls: Procedures are in place to identify, assess, and manage conflicts of interest that may arise during inspection activities. These controls include:",
        ],
        items: [
          "Mandatory disclosure of conflicts of interest by personnel",
          "Prohibition of bribery, corruption, and undue influence",
          "Requirements for personnel to declare any gifts, benefits, or inducements that could affect impartiality",
          "Appropriate mitigation actions where risks are identified",
        ],
      },
      {
        title: "5.3 Training and Awareness",
        paragraphs: [
          "Gulf Technical Inspection provides training and awareness programs to personnel on:",
        ],
        items: [
          "Impartiality and ethical conduct",
          "Conflict of interest management",
          "Prohibition of bribery, corruption, and improper influence",
        ],
      },
      {
        title: "5.4 Remuneration and Commercial Independence",
        paragraphs: [
          "Personnel involved in inspection activities are remunerated through fixed salary arrangements and are not incentivized based on the number of inspections performed, inspection outcomes, or commercial results.",
          "This ensures inspection decisions remain independent of financial or commercial pressures.",
        ],
      },
      {
        title: "6. Monitoring and Continuous Improvement",
        paragraphs: ["The effectiveness of this policy is monitored through:"],
        items: [
          "Internal audits",
          "Management reviews",
          "Impartiality risk assessments",
          "Feedback from stakeholders",
        ],
      },
      {
        title: "7. Non-Compliance",
        paragraphs: [
          "Any violation of this policy, including involvement in bribery, corruption, or undue influence, may result in disciplinary action and may lead to removal of authorization, termination of employment, or legal action where applicable.",
        ],
      },
      {
        title: "8. Conclusion",
        paragraphs: [
          "Gulf Technical Inspection is committed to upholding the highest standards of impartiality, integrity, and independence. This policy underpins the organization's commitment to delivering reliable, unbiased, and credible inspection services and maintaining the confidence of clients, regulators, and other interested parties.",
          "Chief Executive Officer",
          "Date of Issue: 12 Jan 2026",
        ],
      },
    ],
  },
];

export function findPolicyPage(slug: string) {
  return policyPages.find((page) => page.slug === slug);
}
