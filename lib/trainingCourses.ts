import type { SubTopic } from "@/lib/subTopic";

/*
 * Training course pages — content word by word from Times United
 * (tuvinsp.com/training/<slug>/), swapping only the company name to
 * Gulf Technical Inspection and contacts to GTI's own. GTI layout only.
 *
 * NOTE: TU's train-the-trainer URL returns the operator-training
 * course list (the live TU page is headed "Operator Training Courses").
 * That list is reproduced here exactly as TU serves it.
 */
export const trainingCourses: SubTopic[] = [
  {
    slug: "operator-training-courses",
    title: "Operator Training Courses",
    sections: [
      {
        title: "Operator Training Courses",
        items: [
          "Mobile Crane Operator Training",
          "Mobile Elevated Work Platform (MEWP) Operator Training",
          "Tower Crane Operator Training",
          "Boom Truck Crane Operator Training",
          "Electric Overhead Travelling Crane Operator Training",
          "Forklift Truck Operator Training",
          "Power and Manual Hoist Safe Operation",
          "Suspended Access Platform Operator Training",
          "Building Maintenance Unit Operator Training",
          "Mast Climber Operator Training",
          "Concrete Pump Operator",
          "Earthmoving Equipment Operator Training",
          "Machine Operator",
          "Steel Cutting/Bending Machine Operator",
          "Concrete Mixer Truck Driver",
        ],
      },
    ],
  },
  {
    slug: "food-safety-courses",
    title: "Food Safety Courses",
    sections: [
      {
        title: "Food Safety Courses",
        items: [
          "Level 2 International Award in Food Safety in Catering",
          "Level 2 International Award in Food Safety in Manufacturing",
          "Level 2 International Award in Food Safety in Retail",
          "Level 2 International Award in Food Allergen Awareness for Catering",
          "Level 3 International Award in Food Safety Supervision for Catering",
          "Level 3 International Award in Food Safety Supervision for Manufacturing",
          "Level 3 International Award in Food Safety Supervision for Retail",
          "Level 3 International Award in HACCP for Food Manufacturing",
        ],
      },
    ],
  },
  {
    slug: "train-the-trainer-courses",
    title: "Operator Training Courses",
    sections: [
      {
        title: "Operator Training Courses",
        items: [
          "Mobile Crane Operator Training",
          "Mobile Elevated Work Platform (MEWP) Operator Training",
          "Tower Crane Operator Training",
          "Boom Truck Crane Operator Training",
          "Electric Overhead Travelling Crane Operator Training",
          "Forklift Truck Operator Training",
          "Power and Manual Hoist Safe Operation",
          "Suspended Access Platform Operator Training",
          "Building Maintenance Unit Operator Training",
          "Mast Climber Operator Training",
          "Concrete Pump Operator",
          "Earthmoving Equipment Operator Training",
          "Machine Operator",
          "Steel Cutting/Bending Machine Operator",
          "Concrete Mixer Truck Driver",
        ],
      },
    ],
  },
  {
    slug: "health-and-safety-courses",
    title: "Health & Safety Courses",
    sections: [
      {
        title: "Health & Safety Courses",
        items: [
          "OSH Qualifications Board Uk Level 2 International Award in Occupational Health and Safety at Workplace",
          "OSH Qualifications Board Uk Level 3 International Award in Occupational Health and Safety at Workplace",
          "OSH Qualifications Board Uk Level 3 International Award in Health and Safety for Construction Supervisors",
          "OSH Qualifications Board Uk Level 4 International Award in Health and Safety in the Workplace",
          "OSH Qualifications Board Uk Level 2 Award in The Safe Use of Ladders and Stepladders",
          "OSH Qualifications Board Uk Level 2 Award in Health and Safety in a Construction Environment",
          "IOSH managing Safely.",
          "IOSH Working Safely",
          "OSHA 30 Hrs",
          "OSHA 10 Hrs",
          "Defensive Driving Course",
        ],
      },
      {
        title: "How training is delivered",
        items: ["Virtual Live Classrooms", "Online Classes", "Face to Face Classes", "In-Company Trainings"],
      },
    ],
  },
  {
    slug: "first-aid-courses",
    title: "First Aid Courses",
    sections: [
      {
        title: "First Aid Courses",
        items: [
          "Level 2 International Award in Basic Life Support and Use of an AED",
          "Level 2 Award in Emergency First Aid at Work",
          "Level 3 International Award in Emergency First Aid at Work",
          "Level 3 International Award in First Aid and Use of AED with CPR for All Ages",
          "Level 3 Award In Emergency First Aid for Sport",
        ],
      },
    ],
  },
  {
    slug: "fire-safety-courses",
    title: "Fire Safety Courses",
    sections: [
      {
        title: "Fire Safety Courses",
        items: [
          "Level 2 International Award in Fire Safety for Fire Marshals",
          "Level 3 International Award in Fire Safety for Fire Marshals",
          "Level 2 International Award in Fire Safety Principles",
          "Level 3 International Award in Fire Risk Assessment",
          "Level 3 International Award in Fire Safety and Risk Management",
        ],
      },
    ],
  },
  {
    slug: "risk-assessment-courses",
    title: "Risk Assessment Courses",
    sections: [
      {
        title: "Risk Assessment Courses",
        items: [
          "Level 2 International Award in Principles of Workplace Risk Assessment",
          "Level 3 International Award in Principle of Risk Assessment and Control",
        ],
      },
    ],
  },
  {
    slug: "height-and-rescue-courses",
    title: "Height & Rescue Courses",
    sections: [
      {
        title: "Height & Rescue Courses",
        paragraphs: [
          "Gulf Technical Inspection has the experience, knowledge and technical expertise to improve your productivity and performance through training; helping you to reduce your risks and build a responsible, safe and sustainable business. Covering quality, health & safety & environmental and social accountability, our extensive training portfolio includes solutions that give your people the insight, knowledge and practical learnings they need to progress.",
          "For course details and booking for Height & Rescue, contact Gulf Technical Inspection — email info@gulftechnicalinspection.com or call +966 50 962 4697.",
        ],
      },
    ],
  },
  {
    slug: "manual-handling-courses",
    title: "Manual Handling Courses",
    sections: [
      {
        title: "Manual Handling Courses",
        items: ["Level 2 International Award in Manual Handling"],
      },
    ],
  },
  {
    slug: "lead-auditor-courses",
    title: "Lead Auditor Courses",
    sections: [
      {
        title: "Lead Auditor Courses",
        items: [
          "OHSMS ISO 45001:2018 Lead Auditor",
          "QMS ISO 9001:2015 Lead Auditor",
          "OHSMS ISO 45001:2018 Internal Auditor",
          "QMS ISO 9001:2015 Internal Auditor",
        ],
      },
    ],
  },
  {
    slug: "accident-investigation-courses",
    title: "Accident Investigation Courses",
    sections: [
      {
        title: "Accident Investigation Courses",
        items: [
          "Level 3 International Award in Accident and Incident Investigation",
          "Level 2 International Award in Accident and Incident Investigation",
        ],
      },
    ],
  },
  {
    slug: "working-in-confined-spaces-courses",
    title: "Working in Confined Spaces",
    sections: [
      {
        title: "Working in Confined Spaces",
        items: [
          "Level 2 Award in Principles of Working in Confined Spaces",
          "Level 3 Award in Emergency Rescue & Recovery of Casualties from Confined Spaces",
        ],
      },
    ],
  },
  {
    slug: "teaching-and-training-courses",
    title: "Teaching and Training",
    sections: [
      {
        title: "Teaching and Training",
        items: [
          "Level 3 International Award in Delivering Training",
          "Level 3 or 4 Award in Education and Training",
          'Train the Trainer "First Aid"',
        ],
      },
    ],
  },
  {
    slug: "environmental-protection-courses",
    title: "Environmental Protection Courses",
    sections: [
      {
        title: "Environmental Protection Courses",
        paragraphs: [
          "Gulf Technical Inspection has the experience, knowledge and technical expertise to improve your productivity and performance through training; helping you to reduce your risks and build a responsible, safe and sustainable business. Covering quality, health & safety & environmental and social accountability, our extensive training portfolio includes solutions that give your people the insight, knowledge and practical learnings they need to progress.",
          "For course details and booking for Environmental Protection, contact Gulf Technical Inspection — email info@gulftechnicalinspection.com or call +966 50 962 4697.",
        ],
      },
    ],
  },
  {
    slug: "rigging-and-slinging-courses",
    title: "Rigging and Slinging Courses",
    sections: [
      {
        title: "Rigging and Slinging Courses",
        items: [
          "Rigger Level III",
          "Rigger Level II",
          "Rigger Level I",
          "Lifting Supervisor",
          "Appointed Person for Lifting",
          "Advance Rigging Course",
        ],
      },
    ],
  },
  {
    slug: "scaffolding-safety-courses",
    title: "Scaffolding Safety Courses",
    sections: [
      {
        title: "Scaffolding Safety Courses",
        items: [
          "Scaffolding Erector",
          "Scaffolding Supervisor",
          "Scaffolding Inspector",
          "Scaffold Erection Supervision and Inspection",
        ],
      },
    ],
  },
  {
    slug: "auditing-and-inspection-courses",
    title: "Auditing & Inspection Courses",
    sections: [
      {
        title: "Auditing & Inspection Courses",
        paragraphs: [
          "Gulf Technical Inspection has the experience, knowledge and technical expertise to improve your productivity and performance through training; helping you to reduce your risks and build a responsible, safe and sustainable business. Covering quality, health & safety & environmental and social accountability, our extensive training portfolio includes solutions that give your people the insight, knowledge and practical learnings they need to progress.",
          "For course details and booking for Auditing & Inspection, contact Gulf Technical Inspection — email info@gulftechnicalinspection.com or call +966 50 962 4697.",
        ],
      },
    ],
  },
];

export function findTrainingCourse(slug: string) {
  return trainingCourses.find((course) => course.slug === slug);
}
