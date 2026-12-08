import type { IconName } from "@/components/Icons";

export type InspectionSection = {
  title: string;
  paragraphs?: string[];
  items?: string[];
};

export type InspectionTopic = {
  slug: string;
  title: string;
  icon: IconName;
  image: string;
  alt: string;
  intro: string;
  sections: InspectionSection[];
  equipmentTitle?: string;
  equipmentLede?: string;
  equipment?: { title: string; image: string }[];
};

export const inspectionTopics: InspectionTopic[] = [
  {
    slug: "lifting",
    title: "LOLER and PUWER Thorough Examinations",
    icon: "forklift",
    image: "/images/lifting-exam.jpg",
    alt: "A surveyor checking a crane hook and chain",
    intro:
      "Having a valid report of Thorough Examination is a statutory legal requirement. All your lifting equipment needs to be inspected at least every 12 months depending on the type and use ensuring your equipment is in safe working order. Regular LOLER and PUWER inspections can reduce downtime of your equipment keeping your operations running safely and efficiently.",
    sections: [
      {
        title: "What is LOLER?",
        paragraphs: [
          "LOLER brought together several pre-existing sets of legal requirements relating to lifting gear, combining them into a single, co-ordinated statutory inspection regime. LOLER effectively incorporates the Construction (Lifting Operations) Regulations 1961, the Lifting Plant and Equipment (Records of Test and Examination) Regulations 1992 and aspects of the Docks Regulations 1988. Those with an understanding of the legal requirements of the above mandatory regimes may therefore already be familiar with some aspects of the LOLER regulations.",
        ],
      },
      {
        title: "What is the purpose of LOLER?",
        paragraphs: [
          "LOLER\u2019s principal purpose is to safeguard those operating or being in the proximity of any lifting equipment used in a working environment. In today\u2019s increasingly litigious society, employers must safeguard themselves from potential legal action resulting from the use of faulty, unsuitable or poorly maintained equipment. If they do not, any resulting penalties may be severe. We can advise further on examination and inspection criteria and the methods used to carry out the mandatory LOLER inspections.",
          "It should be noted that although LOLER is the principal safeguarding mechanism relating to lifting equipment, such equipment may also be subject to the Provision and Use of Work Equipment Regulations 1998 (PUWER).",
        ],
      },
      {
        title: "How does LOLER work?",
        paragraphs: [
          "LOLER requires that any lifting equipment used or provided in a working environment must be:",
        ],
        items: [
          "Sufficiently robust and well-designed and fit for purpose to lift its specified load.",
          "Installed and located in such a way as to minimise potential risks to health and safety. This would include, for example, any danger from falling objects or the accidental contact of lifting equipment with workers.",
          "Subjected to regular and ongoing inspection and thorough examination by suitably trained and qualified personnel.",
          "Adequately and clearly marked with sufficient information to ensure the safe and correct use of the equipment.",
        ],
      },
      {
        title: "Are there additional requirements?",
        paragraphs: [
          "Yes: LOLER lays down mandatory thorough examination periods for different equipment. These may, for example, mean compulsory examination of accessories every 6 months and other equipment covered by LOLER, every twelve months. Employers should also be able to demonstrate that they are actively complying with LOLER\u2019s mandatory examinations.",
        ],
      },
      {
        title: "Contact Us",
        paragraphs: [
          "All testing and inspection services, either under LOLER or for individual requirements, can be completed on-site or at one of our testing facilities. To make the process as simple as possible for you, all results can be accessed on our online portal after tests or inspections have taken place.",
          "At Gulf Technical Inspection, we take pride in being your trusted partner for PUWER inspections. Elevate your safety standards and regulatory compliance by choosing our experienced team for all your inspection needs. Your safety and compliance with PUWER laws are our top priorities.",
          "Contact info@gulftechnicalinspection.com or Call +966 50 962 4697",
        ],
      },
    ],
    equipmentTitle: "Under LOLER and PUWER, We Offer LOLER Inspections For...",
    equipmentLede: "All types of lifting equipment and lifting accessories, including:",
    equipment: [
      { title: "Tower lights", image: "/images/gear/tower-light.gif" },
      { title: "Rough terrain cranes", image: "/images/gear/rough-crane.gif" },
      { title: "Hoists", image: "/images/gear/hoist.gif" },
      { title: "Elevators", image: "/images/gear/elevator-car.gif" },
      { title: "Ratchet straps", image: "/images/gear/ratchet.gif" },
      { title: "Rebar bending machines", image: "/images/gear/rebar-bend.gif" },
      { title: "Rebar cutting machines", image: "/images/gear/rebar-cut.gif" },
      { title: "Sandblasting pots", image: "/images/gear/blaster.gif" },
      { title: "Skid loaders", image: "/images/gear/skid.gif" },
      { title: "Spreader bars", image: "/images/gear/spreader.gif" },
      { title: "Suspended platforms", image: "/images/gear/cradle.gif" },
      { title: "Table saws", image: "/images/gear/table-saw.gif" },
      { title: "Telescopic forklifts", image: "/images/gear/telehandler.gif" },
      { title: "Tandem rollers", image: "/images/gear/roller.gif" },
      { title: "Tower cranes", image: "/images/gear/tower-crane.gif" },
      { title: "Tower scaffolds", image: "/images/gear/tower-scaffold.gif" },
      { title: "Trenchers", image: "/images/gear/trencher.gif" },
      { title: "Webbing slings", image: "/images/gear/webbing.gif" },
      { title: "Truck-mounted platforms", image: "/images/gear/truck-platform.gif" },
      { title: "Monorail hoists", image: "/images/gear/monorail.gif" },
      { title: "Walk-behind rollers", image: "/images/gear/walk-roller.gif" },
      { title: "Water tankers", image: "/images/gear/tanker.gif" },
      { title: "Welding machines", image: "/images/gear/welder.gif" },
      { title: "Wire rope slings", image: "/images/gear/wire-sling.gif" },
      { title: "Wheel loaders", image: "/images/gear/wheel-loader.gif" },
    ],
  },
  {
    slug: "scaffolding",
    title: "Scaffolding Inspections",
    icon: "scaffold",
    image: "/images/scaffolding.jpg",
    alt: "A worker on a scaffold beside a building",
    intro:
      "Welcome to Gulf Technical Inspection, your trusted partner for comprehensive scaffolding inspections in Saudi Arabia. Our mission is to assist construction and industrial sectors in Saudi Arabia in complying with relevant regulations and ensuring the safety of scaffolding structures. With our expertise and unwavering commitment to safety, we are the ideal choice for scaffolding inspections.",
    sections: [
      {
        title: "Understanding OSHA Regulations:",
        paragraphs: [
          "OSHA regulations play a pivotal role in ensuring workplace safety and health in the United States and beyond. Although Saudi Arabia has its own safety regulations, understanding and adhering to OSHA standards is often considered best practice for businesses and organizations committed to safety excellence.",
        ],
      },
      {
        title: "The Importance of Scaffolding Inspections:",
        paragraphs: [
          "Scaffolding structures are a common sight at construction sites, providing temporary work platforms for laborers and equipment. Ensuring the safety of these structures is paramount, as falls from scaffolding can result in severe injuries or fatalities. Comprehensive scaffolding inspections are a crucial component of maintaining a safe working environment.",
        ],
      },
      {
        title: "Importance of Scaffolding Inspections:",
        items: [
          "Worker Safety: OSHA standards are designed to protect workers from accidents and hazards, including those associated with scaffolding.",
          "Operational Efficiency: Safe scaffolding systems lead to increased operational efficiency, reduced accidents, and minimized downtime.",
          "Public Reputation: Demonstrating compliance with scaffolding standards enhances your organization's reputation and trustworthiness.",
        ],
      },
      {
        title: "Why Choose Gulf Technical Inspection for Scaffolding Inspections:",
        items: [
          "Expertise and Experience: Our team of professionals and inspectors has extensive experience in scaffolding inspections and regulations. We are well-versed in both Saudi Arabian safety standards and OSHA guidelines.",
          "Customized Inspection Solutions: We tailor our inspection services to meet the specific needs of your business or construction project. Our inspections are precise and efficient, ensuring compliance with both Saudi regulations and OSHA laws.",
          "Safety and Compliance Focus: Safety and compliance are at the core of our services. We help you create a secure working environment and meet all relevant regulatory requirements.",
          "Comprehensive Scaffolding Inspections: Our inspections cover a wide range of scaffolding structures, ensuring they meet required safety standards.",
          "Detailed Reports and Documentation: We provide comprehensive inspection reports complete with photographic evidence and documentation to support compliance and decision-making.",
        ],
      },
      {
        title: "Contact Us",
        paragraphs: [
          "Don't compromise on scaffolding safety. Contact Gulf Technical Inspection today to schedule your scaffolding inspection in Saudi Arabia. Our expert team is ready to assist you in maintaining a safe and compliant workplace, following the relevant regulations.",
          "At Gulf Technical Inspection, we take pride in being your trusted partner for PUWER inspections. Elevate your safety standards and regulatory compliance by choosing our experienced team for all your inspection needs. Your safety and compliance with PUWER laws are our top priorities.",
          "Contact info@gulftechnicalinspection.com or Call +966 50 962 4697",
        ],
      },
    ],
    equipmentTitle: "Scaffolds we look at",
    equipmentLede: "The common types on a Saudi site:",
    equipment: [
      { title: "Site scaffold", image: "/images/gear/site-scaffold.gif" },
      { title: "Tower scaffold", image: "/images/gear/tower-scaffold.gif" },
      { title: "Suspended platform", image: "/images/gear/cradle.gif" },
    ],
  },
  {
    slug: "height-safety",
    title: "Height Safety Testing & Inspection",
    icon: "harness",
    image: "/images/height-safety.jpg",
    alt: "A technician clipping a harness line to a roof anchor",
    intro:
      "Gulf Technical Inspection is your all-in-one shop for your fall protection needs. We are a expert in Fall Arrest, providing the services and solutions to keep your workers safe. When you\u2019re using a travel restraint or fall arrest system, your life depends on your equipment. If it is not certified by a recognized authority or is not properly inspected and maintained, you risk injury and death.",
    sections: [
      {
        title: "1. Fall Protection System Inspections",
        paragraphs: [
          "Working at heights presents inherent risks that demand meticulous safety measures. Fall protection systems are a lifeline for workers who routinely operate in elevated environments, ensuring their well-being and preventing life-threatening accidents. However, to maintain the reliability of these systems, regular inspections are paramount. In this article, we delve into the significance of fall protection system inspections and how they play a pivotal role in safeguarding the lives of those who work at heights.",
        ],
      },
      {
        title: "Understanding Fall Protection Systems",
        paragraphs: [
          "Fall protection systems encompass a range of equipment and safety measures designed to prevent falls and mitigate the severity of falls when they occur. These systems include guardrails, safety nets, personal fall arrest systems (PFAS), and more. They are deployed across various industries, including construction, maintenance, and manufacturing, where employees are exposed to the risks of working at elevated levels.",
        ],
      },
      {
        title: "The Imperative of Inspections",
        items: [
          "1. Compliance and Regulation: First and foremost, fall protection system inspections are essential for compliance with safety regulations and standards. Regulatory bodies have stringent requirements for fall protection equipment. Regular inspections ensure that the equipment meets these standards, reducing the risk of non-compliance and potential legal ramifications.",
          "2. Equipment Integrity: Over time, fall protection systems can suffer wear and tear from exposure to environmental factors and daily usage. Regular inspections help identify signs of degradation, damage, or wear on equipment components like harnesses, lifelines, anchor points, and connectors. Ensuring that these components are in optimal condition is vital to prevent catastrophic failures during a fall.",
          "3. Preventive Maintenance: Fall protection system inspections serve as preventive maintenance. Identifying issues before they escalate into critical problems is a cost-effective approach that reduces downtime and minimizes the need for costly repairs or replacements. By detecting minor defects early, inspections play a crucial role in extending the lifespan of safety equipment.",
          "4. Worker Safety: The most significant reason for conducting fall protection system inspections is to safeguard the lives of workers. Falls from heights are among the leading causes of workplace fatalities. Regular inspections ensure that the equipment functions as intended, reducing the risk of falls and providing peace of mind to those working at elevated levels.",
        ],
      },
      {
        title: "The Inspection Process",
        paragraphs: [
          "Fall protection system inspections must be conducted by competent individuals with a deep understanding of the equipment and its proper usage. These inspections can be divided into several key aspects:",
        ],
        items: [
          "1. Visual Inspections: A cursory examination to identify obvious defects, such as damaged harnesses or corroded anchor points.",
          "2. Functional Testing: Assessing the equipment's functionality, which may include deploying lifelines, testing lanyards, and examining connectors for secure attachment.",
          "3. Documentation: Thorough records of inspections, repairs, and maintenance activities are crucial for compliance and accountability.",
          "4. Training: Workers should be trained to recognize the signs of equipment wear and damage, and they should be encouraged to report any issues promptly.",
        ],
      },
      {
        title: "Fall protection systems are a lifeline",
        paragraphs: [
          "Fall protection systems are a lifeline for individuals working at heights, and their efficacy hinges on regular inspections. These inspections ensure equipment compliance, maintain integrity, and, most importantly, protect the lives of workers. By investing in preventive maintenance and adhering to safety regulations, businesses can create a safer work environment and demonstrate their commitment to employee well-being. Fall protection system inspections are not just a legal requirement; they are a moral imperative that cannot be ignored.",
        ],
      },
      {
        title: "2. Fall Protection Harness and Lanyard inspections",
        paragraphs: [
          "Fall protection harnesses should be inspected prior to every use. In addition to this user performed inspection, it\u2019s important to monitor and maintain the integrity of the harness through periodic fall protection harness inspection service.",
          "According to law, fall protection harnesses must be inspected and certified every year.",
          "Fall protection harness service includes checking for damage, distortion, and discoloration. The technician also checks that all the labels are present and legible, and checks to see if the impact indicator has been activated.",
          "According to law, fall protection lanyards must pass certification inspections every year.",
          "More frequent service may be required, depending on the demands on the equipment. Our fall protection lanyard service includes checking for damage, distortion, and discoloration, checking that all the labels are present and legible, and determining if the energy absorber has been activated. Energy absorbers that have been activated must be removed from service and destroyed.",
          "Nothing is more important that going home safe at the end of the day, so make sure your fall protection lanyard safety certification is up-to-date.",
        ],
      },
      {
        title: "3. Self-Retracting Lifeline Inspections",
        paragraphs: [
          "According to Law, self-retracting devices must be inspected and certified every year.",
          "Self retracting lifeline inspection includes checking for damage and distortion, and checking the functionality of the safety locking mechanism. The technician also checks that all the labels are present and legible, and checks to see if the energy absorber has been activated. Energy absorbers that have been activated must be removed from service and destroyed.",
          "Nothing is more important that going home safe at the end of the day, so make sure your self retracting device maintenance is up to date.",
        ],
      },
      {
        title: "Contact Us",
        paragraphs: [
          "At Gulf Technical Inspection, we take pride in being your trusted partner for PUWER inspections. Elevate your safety standards and regulatory compliance by choosing our experienced team for all your inspection needs. Your safety and compliance with PUWER laws are our top priorities.",
          "Contact info@gulftechnicalinspection.com or Call +966 50 962 4697",
        ],
      },
    ],
    equipmentTitle: "What gets checked",
    equipment: [
      { title: "Harness and anchor", image: "/images/gear/harness.gif" },
      { title: "Webbing sling", image: "/images/gear/webbing.gif" },
      { title: "Wire rope", image: "/images/gear/wire-sling.gif" },
    ],
  },
  {
    slug: "elevators",
    title: "Elevator & Escalator Inspection",
    icon: "elevator",
    image: "/images/elevator.jpg",
    alt: "An inspector at an open elevator",
    intro:
      "Saudi Arabia, a land of rapid urban development and towering skyscrapers, relies heavily on vertical transportation systems like elevators and escalators. With safety being paramount in these architectural marvels, it is crucial to ensure that these systems function efficiently and, more importantly, safely. This is where elevator and escalator inspection services in Saudi Arabia play a pivotal role.",
    sections: [
      {
        title: "The Growth of Vertical Transportation in Saudi Arabia",
        paragraphs: [
          "The Kingdom of Saudi Arabia has witnessed remarkable growth in the construction of high-rise buildings and expansive infrastructure projects in recent years. From commercial skyscrapers to massive shopping centers, the demand for efficient vertical transportation systems has surged. Elevators and escalators are the lifeblood of these modern structures, providing the means for thousands of people to access their destinations daily.",
        ],
      },
      {
        title: "The Role of Gulf Technical Inspection",
        paragraphs: [
          "Our Elevator and escalator inspection service serve a dual purpose: they ensure the safety of passengers and protect the substantial investments made in these systems. Let's delve into the core functions of these inspection services:",
          "It should be noted that although LOLER is the principal safeguarding mechanism relating to lifting equipment, such equipment may also be subject to the Provision and Use of Work Equipment Regulations 1998 (PUWER).",
        ],
        items: [
          "1. Safety Compliance: Saudi Arabia, like many countries, has stringent safety regulations and codes governing elevator and escalator installations. Inspection services are responsible for ensuring that these systems comply with local and international safety standards. This helps prevent accidents and ensures that these transportation systems are secure for passengers.",
          "2. Preventive Maintenance: Regular inspections are an integral part of preventive maintenance. They help identify potential issues before they become critical problems, reducing the risk of costly breakdowns and downtimes. This proactive approach enhances the reliability and longevity of these systems.",
          "3. Regulatory Compliance: Elevator and escalator inspection services ensure that all legal requirements and regulations are met. This not only helps protect the building owners and operators from legal consequences but also fosters public trust in the safety of these transportation systems.",
          "4. Efficient Operation: Efficiency is a key factor in the proper functioning of elevators and escalators. Inspection services evaluate the performance of these systems, checking for smooth operation, minimal downtime, and energy efficiency. This contributes to cost savings for building owners and a more comfortable experience for users.",
        ],
      },
      {
        title: "The Inspection Process",
        paragraphs: [
          "Elevator and escalator inspections follow a meticulous process:",
        ],
        items: [
          "1. Visual Inspection: A visual examination of various components, including the doors, buttons, cables, and machinery, to identify visible wear and damage.",
          "2. Functional Testing: Testing the performance of the systems to ensure they operate smoothly, without jolts, noises, or irregularities.",
          "3. Safety sting: Ensuring that safety features such as emergency brakes and sensors are in working order.",
          "4. Documentation: Comprehensive records of inspection findings, repairs, and maintenance activities are maintained for accountability and regulatory compliance.",
        ],
      },
      {
        title: "Elevator and escalator inspection in Saudi Arabia",
        paragraphs: [
          "In Saudi Arabia, where urban landscapes continue to evolve with towering structures, the role of elevator and escalator inspection services cannot be overstated. These services are instrumental in ensuring the safety and efficiency of vertical transportation systems, ultimately contributing to the overall safety of the people who rely on them daily. By investing in regular inspections, building owners and operators not only adhere to legal requirements but also demonstrate their commitment to passenger safety and the seamless operation of their facilities. In the fast-paced, ever-changing landscape of Saudi Arabia, elevator and escalator inspection services serve as the guardians of vertical transportation, elevating safety and reliability to new heights.",
        ],
      },
      {
        title: "Contact Us",
        paragraphs: [
          "Don't compromise on safety and compliance. Contact info@gulftechnicalinspection.com today to schedule your elevator and escalator inspection in Saudi Arabia. Our expert team is ready to assist you in maintaining the safety and efficiency of your operations.",
          "At Gulf Technical Inspection we take pride in being the trusted partner for elevator and escalator inspections in Saudi Arabia. Elevate your safety standards and compliance by choosing our experienced team for all your inspection needs. Your safety is our priority.",
          "Contact info@gulftechnicalinspection.com or Call +966 50 962 4697",
        ],
      },
    ],
    equipmentTitle: "Machines on this visit",
    equipment: [
      { title: "Passenger lift", image: "/images/gear/elevator-car.gif" },
      { title: "Escalator", image: "/images/gear/escalator.gif" },
    ],
  },
  {
    slug: "pressure-vessels",
    title: "Pressure Vessel Inspections",
    icon: "vessel",
    image: "/images/pressure-vessel.jpg",
    alt: "A surveyor checking a fitting on a pressure vessel",
    intro:
      "Welcome to Gulf Technical Inspection your trusted partner for comprehensive and reliable pressure vessel inspections in Saudi Arabia. As a leading provider of inspection and compliance services, we understand the critical role pressure vessels play in various industries, from petrochemical to manufacturing. Ensuring the safety, integrity, and compliance of these vessels is our top priority.",
    sections: [
      {
        title: "Why Choose Gulf Technical Inspection for Pressure Vessel Inspections:",
        items: [
          "1. Expertise and Experience: With a team of seasoned professionals and inspectors, we bring vast experience and expertise in pressure vessel inspections. Our comprehensive knowledge of Saudi Arabia's industrial landscape and regulations positions us as a reliable partner.",
          "2. Compliance Assurance: We are well-versed in Saudi Arabian regulatory requirements, including those set forth by the Royal Commission, ARAMCO, and the Saudi Standards, Metrology, and Quality Organization (SASO). Our inspections are designed to help you maintain full compliance.",
          "3. Customized Inspection Solutions: We recognize that each industry and facility is unique. Our inspection services are tailored to your specific needs, ensuring a precise and efficient assessment of your pressure vessels.",
          "4. Safety First: Safety is our core value. Our inspections prioritize the safety of your operations and personnel, helping you mitigate risks and ensure a secure working environment.",
          "5. Quality Reports and Documentation: We provide detailed and comprehensive inspection reports, complete with photographic evidence, to aid in compliance documentation and facilitate decision-making.",
        ],
      },
      {
        title: "Our Pressure Vessel Inspection Services:",
        items: [
          "1. A thorough visual assessment to identify visible signs of wear, corrosion, or defects in your pressure vessels.",
          "2. Utilizing advanced technology to evaluate the thickness of vessel walls and identify potential issues that may not be visible to the naked eye.",
          "3. A non-destructive method to detect surface and near-surface defects in ferrous materials.",
          "4. Ensuring the functionality and reliability of safety valves.",
          "5. Assistance with compiling necessary documentation for regulatory compliance.",
        ],
      },
      {
        title: "Why Regular Pressure Vessel Inspections Are Essential:",
        paragraphs: [
          "Pressure vessels are integral components in various industrial processes, and their failure can have catastrophic consequences. Regular inspections not only help prevent accidents and downtime but also extend the operational lifespan of these critical assets.",
        ],
      },
      {
        title: "Contact Us",
        paragraphs: [
          "Don't compromise on safety and compliance. Contact info@gulftechnicalinspection.com today to schedule your pressure vessel inspection in Saudi Arabia. Our expert team is ready to assist you in maintaining the safety and efficiency of your operations.",
          "At Gulf Technical Inspection we take pride in being the trusted partner for pressure vessel inspections in Saudi Arabia. Elevate your safety standards and compliance by choosing our experienced team for all your inspection needs. Your safety is our priority.",
          "Contact info@gulftechnicalinspection.com or Call +966 50 962 4697",
        ],
      },
    ],
    equipmentTitle: "Vessels we examine",
    equipment: [
      { title: "Horizontal vessel", image: "/images/gear/vessel-horizontal.gif" },
      { title: "Vertical vessel", image: "/images/gear/vessel-tall.gif" },
    ],
  },
  {
    slug: "containers",
    title: "Shipping Container Inspections",
    icon: "container",
    image: "/images/container.jpg",
    alt: "A surveyor at the open door of a shipping container",
    intro:
      "In today's interconnected world, the shipping industry plays a vital role in global trade, with shipping containers serving as the lifeblood of commerce. Ensuring the safety, integrity, and compliance of these containers is essential to safeguard both businesses and the environment. In Saudi Arabia, Gulf Technical Inspection stands as a trusted partner in this endeavor, providing comprehensive shipping container inspection services to meet the highest international standards.",
    sections: [
      {
        title: "The Importance of Container Inspections:",
        paragraphs: [
          "Shipping containers endure harsh conditions during their journey across seas and continents. From extreme weather to rough handling, these containers are exposed to numerous factors that can lead to wear and damage. Ensuring their structural integrity and safety is paramount to prevent accidents, protect cargo, and maintain the efficiency of global logistics.",
        ],
      },
      {
        title: "Gulf Technical Inspection in Saudi Arabia:",
        paragraphs: [
          "Gulf Technical Inspection, a renowned inspection and verification company, understands the significance of thorough container inspections. With a presence in Saudi Arabia, Gulf Technical Inspection offers a comprehensive range of services designed to meet the unique needs of the region's shipping and logistics industry.",
          "Here's why Gulf Technical Inspection is the preferred choice for shipping container inspections in the Kingdom:",
        ],
        items: [
          "1. Expertise and Experience: Gulf Technical Inspection boasts a team of highly skilled and certified inspectors with extensive experience in container inspections. They are well-versed in the latest industry regulations and standards.",
          "2. Cutting-Edge Technology: Gulf Technical Inspection employs state-of-the-art technology to ensure the accuracy and reliability of inspections. This includes advanced imaging, ultrasonic, and structural integrity assessment tools.",
          "3. Rigorous Inspections: Gulf Technical Inspection conducts a meticulous examination of shipping containers, assessing their structural integrity, cleanliness, and compliance with international regulations. This includes inspections for seaworthiness, safety, and cargo suitability.",
          "4. Compliance and Certification: Gulf Technical Inspection provides inspection reports that meet international standards and compliance requirements. These reports are accepted by shipping companies, customs authorities, and insurance companies worldwide.",
          "5. Efficient Turnaround: Gulf Technical Inspection understands the importance of prompt container inspections in the fast-paced world of shipping. The company is known for its efficient service delivery and quick turnaround times.",
        ],
      },
      {
        title: "Benefits of Container Inspections by Gulf Technical Inspection:",
        items: [
          "Safety: Ensure that containers are fit for transport, reducing the risk of accidents and cargo damage.",
          "Compliance: Meet international regulations and standards, ensuring smooth cross-border shipments.",
          "Quality Assurance: Guarantee that cargo remains in pristine condition throughout the supply chain.",
          "Cost Savings: Prevent unexpected repair costs and delays due to container issues.",
          "Environmental Responsibility: Contribute to reducing the environmental impact of shipping by promoting container reusability.",
        ],
        paragraphs: [
          "Gulf Technical Inspection in Saudi Arabia is a trusted partner for shipping container inspections, offering expertise, cutting-edge technology, and a commitment to safety and quality. By choosing Gulf Technical Inspection, businesses in Saudi Arabia can navigate the challenges of global trade with confidence, knowing that their shipping containers are in the best hands, ensuring smooth and secure transportation of goods across the world.",
        ],
      },
      {
        title: "Contact Us",
        paragraphs: [
          "Don't compromise on safety and compliance. Contact info@gulftechnicalinspection.com today to schedule your shipping containers inspection in Saudi Arabia. Our expert team is ready to assist you in maintaining the safety and efficiency of your operations.",
          "At Gulf Technical Inspection we take pride in being the trusted partner for shipping container inspections in Saudi Arabia. Elevate your safety standards and compliance by choosing our experienced team for all your inspection needs. Your safety is our priority.",
          "Contact info@gulftechnicalinspection.com or Call +966 50 962 4697",
        ],
      },
    ],
    equipmentTitle: "The box we check",
    equipment: [{ title: "Container doors and frame", image: "/images/gear/container-door.gif" }],
  },
];

export function findInspectionTopic(slug: string) {
  return inspectionTopics.find((topic) => topic.slug === slug);
}
