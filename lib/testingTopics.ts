import type { SubTopic } from "@/lib/subTopic";

/*
 * Testing discipline pages — content word by word from Times United
 * (tuvinsp.com/testing/<slug>/), swapping only the company name to
 * Gulf Technical Inspection and contacts to GTI's own. GTI layout
 * only; no TU layout or design.
 *
 * Note: TU's Contact Us boilerplate on every testing page names
 * pressure-vessel inspections (a TU copy-paste). The service name
 * is corrected to the testing discipline on that page, and the
 * contact line is GTI's own.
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

export const testingTopics: SubTopic[] = [
  {
    slug: "construction-material-testing",
    title: "Construction Material Testing",
    intro:
      "From the initial planning of your project to the end, Gulf Technical Inspection works with you to ensure the safety and quality of your construction materials throughout your entire process. Our accredited facility and experienced professionals offer a multitude of services at your disposal.",
    sections: [
      {
        title: "Materials that we provide include:",
        items: ["Soil", "Asphalt", "Aggregates", "Base materials", "Concrete", "Fireproofing"],
      },
      {
        title: "A SMALL PRICE FOR PEACE OF MIND",
        paragraphs: [
          "Testing and inspection services usually only take up about 1% of an overall construction budget. This cost is a small price to pay to know that the construction procedures and materials used are in accordance with building codes and project specifications.",
          "We offer owners, architects, and general contractors the confidence that construction was completed as intended, and we decrease the likelihood of expensive post-construction repairs or unexpected maintenance.",
        ],
      },
      { title: "Contact Us", paragraphs: contact("construction material testing") },
    ],
  },
  {
    slug: "non-destructive-testing",
    title: "Non-Destructive Testing",
    intro:
      "(NDT) is a varied group of test and inspection processes used to detect surface and sub-surface defects or inconsistencies in test samples, without affecting the future operating performance of the inspected parts. This category of test methods is also known as NDT Testing, Non Destructive Examination and Non Destructive Evaluation. Gulf Technical Inspection specializes in testing raw materials and finished parts made of metals and alloys. Nondestructive weld testing methods are also offered to inspect the quality of welds for Welder and Procedure Qualification and to detect corrosion.",
    sections: [
      {
        title: "Non destructive testing services",
        paragraphs: [
          "Gulf Technical Inspection non destructive testing services help customers evaluate materials, products and processes with proven methods that meet industry requirements and quality needs.",
          "Our NDT inspectors are certified to meet industry requirements. The results of all NDT testing are evaluated by highly experienced NDT Level 2 or 3 certified personnel.",
          "Gulf Technical Inspection offers a range of capabilities for customers requiring non destructive examination and evaluation of metal materials and parts. The layout of our Nondestructive Testing lab and capacities of our equipment enable us to process orders of almost any quantity, as well as materials and parts in all shapes and sizes. Our highly skilled and certified NDT technicians routinely inspect tubing, pipes, bars, plates, castings, fasteners and more.",
        ],
      },
      {
        title: "ARRAY OF NON DESTRUCTIVE TESTING SERVICES",
        paragraphs: [
          "ULTRASONIC TESTING: Both immersion and contact Ultrasonic Testing (UT) services are performed to locate discontinuities in products and welds, and inconsistencies in tubing and pipe wall thickness. With our extensive in-house collection of reference standards for tubing, pipe, bar and plate, we are able to turn orders around quickly.",
          "HYDROSTATIC PRESSURE TESTING: Hydrostatic Pressure Testing is used to verify the performance capability of fluid-filled tubing, pipe and coils, and can identify leaks.",
          "MAGNETIC PARTICLE INSPECTION: Surface and near surface discontinuities can be identified in products that can be magnetized using Magnetic Particle Inspection services. Wet fluorescent Magnetic Particle Testing is performed on products up to 12 ft. long using equipment with a maximum output of 6,500 amps.",
          "LIQUID PENETRANT TESTING: Liquid Penetrant Testing services are reliable for detecting surface-breaking flaws in materials with a non-porous surface. The NDT inspectors perform dye penetrant testing using both fluorescent and visible dye.",
          "VISUAL INSPECTION: NDT inspectors are Level 2 certified in accordance with ASNT SNT-TC-1A. Gulf Technical Inspection processes each NDT testing order with our customer\u2019s needs for turnaround and convenience in mind.",
        ],
      },
      { title: "Contact Us", paragraphs: contact("non destructive testing") },
    ],
  },
  {
    slug: "facade-aama-testing",
    title: "Fa\u00e7ade / AAMA Testing",
    intro:
      "Gulf Technical Inspection can perform most commonly specified field tests for architectural products. Performance testing on windows, walls, doors, and roofing systems is quickly becoming a standard practice in the construction industry. Our knowledgeable staff and expertly trained technical team will help determine a testing scope, even if construction specifications are unclear.",
    sections: [
      {
        title: "Field testing for architectural products",
        paragraphs: [
          "A properly executed field test provides relatively inexpensive assurance that the exterior window, wall, or door being tested will perform as intended. Testing products during construction helps to determine early weaknesses in either the wall or window installation, helping to avoid systemic problems and callbacks during or after construction. We typically recommend a sampling strategy that involves testing a mockup prior to installation and a predetermined percentage of windows and doors throughout the construction phase.",
        ],
      },
      {
        title: "AAMA 501.2",
        paragraphs: [
          "Quality Assurance and Diagnostic Water Leakage Field Check of Installed Storefronts, Curtain Walls, and Sloped Glazing Systems. The AAMA 501.2 water test procedure is intended to evaluate the joints, sealant details, and gaskets in the glazing that are designed to remain permanently closed and water tight. This test is not intended for doors, windows, or other operable components. Commonly tested components are storefronts, curtain walls, and sloped glazing systems. A complete sampling strategy would include testing a mock-up assembly and then testing a percentage of additional locations throughout the construction phase. The AAMA 501.2 test is performed to ensure non-operable assemblies are installed correctly, sealants are not degrading or shrinking over time, and to locate active leaks on balconies or pool decks found during construction. If leaks are found, we generally recommend remediation efforts which can include additional sealing, replacement of gaskets, re-glazing or replacement of units, re-flashing, or instruct the client to contact the manufacturer who will assist in further remediation efforts.",
        ],
      },
      {
        title: "AAMA 502",
        paragraphs: [
          "Field Testing of Newly Installed Fenestration Products. This test is used to verify the installation of operable windows and doors and minimize potential air and water leakage during the construction phase, when repairs can be made easily. It also provides the owner confidence that all assemblies are being consistently installed according to manufacturers specifications. AAMA 502 specifically excludes the testing of curtain walls, sloped glazing, and storefront systems and can only occur during the construction phase, or up to six months after installation, prior to issuing the building occupancy permit. Once six months has past, an accredited firm will perform AAMA 511, a diagnostic test for architectural products.",
          "AAMA 502 is a pressurized chamber field test that includes a calibrated spray rack on the exterior and a custom fitted temporary air chamber surrounding the unit on the interior of the building. An air vacuum is attached to the chamber to draw air and water through the unit to simulate varying pressures typical buildings experience.",
          "This test can be more time intensive due to custom chambers built for each window type. Because of this, we typically recommend that windows and door be tested on mock-up assemblies, at the beginning of installation, and at 70% completion. This testing strategy ensures that installation techniques applied during the mock-up phase are being consistently administered throughout the duration of the project.",
        ],
      },
      {
        title: "AAMA 503",
        paragraphs: [
          "Field Testing of Newly Installed Storefronts, Curtain Walls, and Sloped Glazing Systems. The purpose of the AAMA 503 test is to provide a method to evaluate the installed performance of non-operable building components such as storefronts, curtain walls, and sloped glazing systems. The test is intended to simulate wind driven rain events and is more appropriate for commercial buildings, as opposed to AAMA 502, which is geared towards residential multifamily complexes.",
          "This air and water infiltration test is intended to be performed early during construction, no later than six months after installation, in order to identify failures or potential problems with the system installation. The AAMA 503 test is similar to AAMA 502 in that air and water leakage is tested using a custom built chamber on the interior and a spray rack is attached to the exterior supplying consistent water pressure. AAMA 503 specifies that this test should be administered as soon as possible after installation, and prior to the installation of drywall and interior finishes. If interior finishes have been installed, they will need to be removed before testing.",
        ],
      },
      { title: "Contact Us", paragraphs: contact("facade / AAMA testing") },
    ],
  },
  {
    slug: "pull-out-load-testing",
    title: "Pull Out Load Testing",
    sections: [
      {
        title: "Why have pull out testing?",
        paragraphs: [
          "The purpose of pull out testing is to ensure the correct installation of fixings, confirm they adhere to specific design calculations and requirements, and guarantee safety on site.",
        ],
      },
      {
        title: "Types of pull out testing",
        paragraphs: [
          "Proof load testing is used to confirm the fixing is fit for purpose, which involves applying the maximum design service load required with an additional factor of safety.",
          "Ultimate load (destructive) testing is used to determine the maximum load the anchor bolt can withstand, which involves loading the fixing until failure.",
        ],
      },
      {
        title: "Pull out testing we offer:",
        items: [
          "Anchor bolt testing",
          "Expansion anchor testing",
          "Eye bolt testing",
          "Hilti bolt testing",
          "Mechanical anchor testing",
          "Rawl bolt testing",
          "Rebar testing",
          "Resin anchor testing",
          "Scaffold ties testing",
          "Threaded bar",
          "Wall tie testing",
        ],
      },
      { title: "Contact Us", paragraphs: contact("pull out load testing") },
    ],
  },
  {
    slug: "torque-testing",
    title: "Torque Testing",
    intro:
      "Occasionally referred to as torsion testing, torque testing is used to determine performance characteristics of a sample component for either material qualification or failure analysis purposes.",
    sections: [
      {
        title: "Torque and tension",
        paragraphs: [
          "The association between tension and torque should be considered carefully, since it is quite hard to specify the variation of conditions of a fastener. The amount of the twisting force necessary to rotate the nut along the bolt threads is known as torque, however tension is the elongation or elasticity of a fastener that provides the holding force of a joint.",
          "Fasteners are intended to stretch or give slightly, and the clamping load that develops during this elastic elongation is what makes the joints lock together. Torque is an incidental indication of tension, as many factors can disturb this association, such as texture of the mating surfaces, oils, rubbish, thread series, rust and material type, for instance. Almost all tables about the torque/tension relationship that have been established, including ours, are based on the following formula: T = (K D P)/12",
          "Standard Test Methods and Definitions for Mechanical Testing of Steel Products \u2014 ASTM A370",
        ],
      },
      { title: "Contact Us", paragraphs: contact("torque testing") },
    ],
  },
  {
    slug: "electrical-safety-testing",
    title: "Electrical Safety Testing",
    intro:
      "PAT testing (Portable Appliance Testing) is a crucial aspect of safety maintenance, whether in a business, residence, educational institution, or workshop.",
    sections: [
      {
        title: "PAT testing",
        paragraphs: [
          "Devices, tools, and equipment that suffer from poor maintenance, improper use, or inadequacy for their intended purpose can lead to accidents and create hazardous work environments, affecting not only the well-being of workers but also those in the vicinity of the workspace.",
          "The optimal approach to mitigate these risks is to enlist the services of a skilled technician with the expertise and knowledge to ensure the safety of your portable appliances. Rest assured, we have the expertise to handle this responsibility.",
          "In our technologically advanced world, where each of us relies on various devices and equipment to navigate daily tasks, maintaining efficiency and delivering the services we promise is especially critical for those who depend on electrical equipment in their work.",
          "Regular PAT Testing is essential to proactively identify issues before they escalate, thereby safeguarding not only your safety but also that of those around you.",
        ],
      },
      {
        title: "What does PAT Testing involve?",
        paragraphs: [
          "A PAT test serves the purpose of assessing the safety of your electrical devices and appliances, ensuring the well-being of those who use these devices. Decoding PAT Assessment: The abbreviation PAT Assessment stands for \"portable appliance test,\" and these assessments are instrumental in maintaining the safety of your electrical appliances by identifying potential safety concerns before they manifest.",
        ],
      },
      {
        title: "A Real-Life Example of PAT Testing:",
        paragraphs: [
          "Consider a scenario where an office microwave begins exhibiting unusual noises and overheating. This situation warrants a PAT test to determine its safety for continued use. Following the PAT test, the PAT tester can assess whether the microwave should be replaced.",
        ],
      },
      {
        title: "Frequency of PAT Testing:",
        paragraphs: [
          "The frequency of PAT Testing largely hinges on how frequently your appliances are utilized. For professionals, such as those working in the construction industry, a PAT test should be conducted every three months. On the other hand, devices and appliances used for routine tasks, such as stationary and IT equipment, should undergo a PAT test annually.",
        ],
      },
      {
        title: "Confidence in the Safety of Your Electrical Equipment",
        paragraphs: [
          "Rest assured, the team at Gulf Technical Inspection is dedicated to minimizing your risk and ensuring compliance through thorough assessments of your equipment, appliances, and electrical outlets on your premises. Our commitment to safety is reinforced by our credible Occupational Health and Safety (OHS) records, comprehensive reports for all tested items, a complimentary reminder service, and a testing program designed to help you plan for future assessments that fully meet your compliance requirements. Portable Appliance Testing (PAT) is of utmost importance for everyone's safety.",
          "Therefore, we encourage you to reach out today for a no-obligation quote for portable appliance testing. You need not worry about the suitability of your electrical tools for your tasks while working, as our team is here to support you. With us by your side, you can focus on your work, confident in the knowledge that your equipment is secure and dependable.",
          "We collaborate with you to ensure that all your appliances are safe, preventing disruptions or other issues that might necessitate the replacement of equipment. Our paramount concern is providing PAT testing to safeguard your well-being and that of those around you.",
          "At Gulf Technical Inspection, we have the expertise to test a wide range of appliances at your workplace, including:",
        ],
        items: [
          "1. Handheld power tools, such as drills, belt sanders, angle grinders, and nail guns.",
          "2. Home and office kitchen appliances, including kettles, toasters, coffee makers, and more.",
          "3. Commercial cleaning equipment, including vacuum cleaners and steam mops.",
        ],
      },
      { title: "Contact Us", paragraphs: contact("electrical safety testing") },
    ],
  },
  {
    slug: "painting-thickness-testing",
    title: "Painting/Coating Thickness Testing",
    intro:
      "Painting and coating applications play a pivotal role in protecting surfaces and structures, enhancing their aesthetics, and increasing their lifespan. To ensure that these coatings serve their intended purpose, it's essential to monitor their thickness meticulously. Painting and coating thickness testing is a crucial quality control measure that not only enhances the durability and performance of coatings but also ensures that they comply with industry standards.",
    sections: [
      {
        title: "The Significance of Painting/Coating Thickness Testing:",
        items: [
          "1. Corrosion Prevention: One of the primary purposes of coatings is to shield surfaces from corrosion and deterioration. Painting and coating thickness testing help ascertain that the right amount of protective material is applied. An inadequate thickness may leave surfaces vulnerable to rust and other forms of degradation.",
          "2. Aesthetics and Finish Quality: In various industries, including automotive and construction, the appearance and finish quality of coatings are of utmost importance. Thickness testing ensures that coatings meet the desired aesthetic standards and provide a uniform finish.",
          "3. Performance Enhancement: Coating thickness directly affects performance attributes such as resistance to wear, impact, and environmental factors. Proper thickness ensures that coatings can perform optimally in challenging conditions.",
          "4. Cost-Efficiency: Applying coatings with the correct thickness not only ensures performance but also avoids over-application, saving on material costs and minimizing environmental impact.",
        ],
      },
      {
        title: "The Painting/Coating Thickness Testing Process:",
        paragraphs: [
          "Coating thickness testing can be performed through various methods, depending on the type of coating and the substrate. Two common techniques are:",
        ],
        items: [
          "1. Dry Film Thickness (DFT) Measurement: DFT measurement is used for non-destructive testing and is suitable for dry coatings. It involves using specialized instruments, such as magnetic or eddy current gauges, to measure the thickness of the coating.",
          "2. Wet Film Thickness (WFT) Measurement: WFT measurement is conducted during the application process while the coating is still wet. It helps ensure that the coating is applied evenly and at the desired thickness.",
        ],
      },
      {
        title: "Benefits of Professional Coating Thickness Testing:",
        items: [
          "1. Quality Assurance: Professional testing guarantees that the coating adheres to industry standards and specific project requirements.",
          "2. Extended Lifespan: Coatings of the correct thickness are more likely to provide long-lasting protection and durability.",
          "3. Cost Savings: Avoiding over-application or under-application of coatings helps in efficient material usage and reduces costs.",
          "4. Regulatory Compliance: Meeting industry and environmental regulations is crucial, and thickness testing can demonstrate compliance.",
        ],
        paragraphs: [
          "Painting and coating thickness testing is a critical aspect of maintaining the quality and longevity of coatings across various industries. It not only safeguards surfaces against corrosion and damage but also enhances the visual appeal of finished products. By entrusting this task to professionals and using appropriate measurement techniques, businesses can ensure the optimal performance of their coatings and compliance with industry standards.",
          "In a world where durability, performance, and aesthetics are paramount, coating thickness testing stands as a crucial quality control measure. It ensures that coatings fulfill their protective and aesthetic functions, contributing to the longevity and efficiency of structures and products. Whether in construction, automotive, or manufacturing, the benefits of coating thickness testing are far-reaching, emphasizing its central role in modern industry. At Gulf Technical Inspection, we take pride in being your trusted partner for coating thickness testing in Saudi Arabia.",
        ],
      },
      { title: "Contact Us", paragraphs: contact("painting/coating thickness testing") },
    ],
  },
];

export function findTestingTopic(slug: string) {
  return testingTopics.find((topic) => topic.slug === slug);
}
