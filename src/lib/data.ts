export interface Service {
  id: string;
  title: string;
  slug: string;
  image: string;
  overview: string;
  benefits: string[];
  process: string[];
  faqs: { question: string; answer: string }[];
}

export interface TeamMember {
  name: string;
  role: string;
  image: string;
  description: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export const COMPANY_INFO = {
  name: "Butterfly Pest Control Services Pvt Ltd",
  tagline: "Serving Hyderabad with Silent Wings, Powerful Results.",
  phone: "+91 9642180800",
  phoneSecondary: "+91 7671080105",
  phoneDisplay: "+91 9642180800 / +91 7671080105",
  whatsapp: "+91 9642180800",
  whatsappLink: "https://wa.me/919642180800?text=Hello%20Butterfly%20Pest%20Control,%20I%20need%20a%20pest%20control%20service.",
  email: "butterflypcs.hyd@gmail.com",
  website: "www.butterflypestcontrol.com",
  instagram: "https://www.instagram.com/butterfly_pest_control?igsh=MWxqeTc2OWkyZ2Nrdw==",
  address: {
    line1: "Flat No. 301",
    line2: "MIG-214, Phase-II, HUDA Colony",
    line3: "Serilingampally, Hyderabad",
    line4: "Telangana - 500019",
    full: "Flat No. 301, MIG-214, Phase-II, HUDA Colony, Serilingampally, Hyderabad, Telangana - 500019"
  },
  workingHours: "Monday - Sunday: 8:00 AM - 8:00 PM"
};

export const SERVICES: Service[] = [
  {
    id: "termite-treatment",
    title: "Termite Treatment",
    slug: "termite-treatment",
    image: "/termite_treatment.png",
    overview: "Termites are silent destroyers that can eat through wood, flooring, and wallpapers, causing massive structural damage. Butterfly Pest Control offers highly effective termite detection and treatment protocols that eliminate colonies at their source and prevent future infestations.",
    benefits: [
      "Protects structural integrity of your property",
      "Saves thousands in costly structural repairs",
      "Advanced liquid barrier treatments",
      "Long-term warranty and protection plans"
    ],
    process: [
      "Detailed thermal imaging and moisture inspection of wooden fixtures.",
      "Drilling and chemical injection into walls, joints, and wood structures.",
      "Application of eco-friendly termiticides to create an invisible protective barrier.",
      "Sealing of treatment points and schedule-based follow-up monitoring."
    ],
    faqs: [
      {
        question: "How long does a termite treatment last?",
        answer: "Our professional liquid barrier treatments typically protect your home for 5 years, backed by our service warranty."
      },
      {
        question: "Do I need to empty my house during termite treatment?",
        answer: "No. You do not need to vacate the entire house. We only require clear access to wall margins and wooden fixtures."
      }
    ]
  },
  {
    id: "cockroach-control",
    title: "Cockroach Control",
    slug: "cockroach-control",
    image: "/cockroach_control.png",
    overview: "Cockroaches carry disease-causing bacteria, contaminate food items, and multiply rapidly in kitchens and drainage lines. Our cockroach management program uses advanced gel baiting technology and target spraying to eliminate them safely.",
    benefits: [
      "Odourless and hassle-free gel treatments",
      "Safe around food preparation areas, pets, and children",
      "Eliminates the entire colony through secondary killing effects",
      "Targeted treatment of drains, pipes, and hidden crevices"
    ],
    process: [
      "Locate harboring areas in kitchens, pantries, electrical fittings, and drains.",
      "Apply specialized gel spots in kitchen cabinets, shelves, and electronic appliances.",
      "Spray chemical barriers in wet areas, sinks, and toilet corners.",
      "Provide maintenance guidelines to prevent future infestations."
    ],
    faqs: [
      {
        question: "Is the cockroach gel treatment safe for kitchens?",
        answer: "Yes, our gel baits are completely odourless, non-toxic to humans and pets, and applied in hidden corners away from direct food contact."
      },
      {
        question: "How quickly does cockroach control work?",
        answer: "You will notice a significant drop in cockroach activity within 3 to 5 days as the gel baits work systematically."
      }
    ]
  },
  {
    id: "rats-rodent-control",
    title: "Rats & Rodent Control",
    slug: "rats-rodent-control",
    image: "/rodent_control.png",
    overview: "Rodents chew through electrical wires, contaminate food supplies, and carry serious pathogens. Our comprehensive rodent control uses bait stations, traps, and proofing techniques to keep rats out of your commercial and residential premises.",
    benefits: [
      "Prevents electrical fires caused by gnawing wires",
      "Protects stored food products from contamination",
      "Tamper-resistant bait stations safe for kids and pets",
      "Saves property structures from entry holes and burrows"
    ],
    process: [
      "Identify rodent paths, runways, droppings, and potential entry points.",
      "Install tamper-resistant bait stations and glue traps in strategic locations.",
      "Seal entry cracks, holes, and pipe openings with mesh and sealants.",
      "Perform periodic monitoring and carcass disposal if necessary."
    ],
    faqs: [
      {
        question: "Will the rats die inside my walls and create a bad smell?",
        answer: "We use advanced multi-catch traps and slow-acting baits that cause rodents to seek water and air outdoors, minimizing the chance of them dying in inaccessible indoor spaces."
      },
      {
        question: "How do we prevent rats from coming back?",
        answer: "Our team seals entry holes and provides professional proofing recommendations to deny rats access to food, water, and shelter."
      }
    ]
  },
  {
    id: "insect-control",
    title: "Insect Control",
    slug: "insect-control",
    image: "/insect_control.png",
    overview: "Crawling and flying insects can disrupt your daily life, cause allergies, and compromise hygiene standards. We target spiders, beetles, silverfish, and other common bugs with custom-formulated residual sprays.",
    benefits: [
      "Complete coverage for all crawling and household insects",
      "Eco-friendly, low-toxicity misting and sprays",
      "Restores hygiene and clean look to walls and ceilings",
      "Long-lasting residual effects"
    ],
    process: [
      "Identify target insect species and their nesting zones.",
      "Apply target sprays to baseboards, window sills, and dark corners.",
      "Perform eco-friendly misting in outdoor and semi-outdoor areas.",
      "Provide sanitization recommendations to disrupt the insect breeding cycles."
    ],
    faqs: [
      {
        question: "How long should I stay out of the room after insect spraying?",
        answer: "We advise staying out of the treated rooms for about 1 to 2 hours until the spray dries completely and the room is well-ventilated."
      }
    ]
  },
  {
    id: "bed-bug-treatment",
    title: "Bed Bug Treatment",
    slug: "bed-bug-treatment",
    image: "/bed_bug_treatment.png",
    overview: "Bed bugs live on blood, causing painful bites, skin rashes, and sleepless nights. Our high-temperature steaming and double-spray chemical treatment ensure the eradication of bed bugs and their eggs.",
    benefits: [
      "Instant relief from painful, itchy bites",
      "Kills bed bugs in all stages of development, including eggs",
      "Thorough treatment of mattresses, curtains, beds, and sofa seams",
      "Restores restful sleep and mental peace"
    ],
    process: [
      "Perform a detailed inspection of seams, folds, tufts, and bed frames.",
      "Apply heavy-duty contact sprays to mattress folds, furniture joints, and wall cracks.",
      "Perform a follow-up second treatment in 12-15 days to eliminate newly hatched eggs.",
      "Instruct clients on hot-washing clothes and bed linen for full control."
    ],
    faqs: [
      {
        question: "Why does bed bug treatment require two visits?",
        answer: "Most chemical treatments do not kill bed bug eggs. The second visit is scheduled after 12-15 days to target newly hatched nymphs before they mature and lay new eggs."
      },
      {
        question: "Do I have to throw away my mattress if it has bed bugs?",
        answer: "Absolutely not. Our specialized heat and chemical treatment processes sanitize your mattress, saving you from expensive replacements."
      }
    ]
  },
  {
    id: "lizard-treatment",
    title: "Lizard Treatment",
    slug: "lizard-treatment",
    image: "/lizard_treatment.png",
    overview: "Lizards can be a nuisance, leaving behind unhygienic droppings and creating fear. We use custom lizard-repellent sprays and mechanical traps to safely deter and remove lizards from your house.",
    benefits: [
      "Odourless repellent sprays that do not stain walls",
      "Keeps kitchen shelves and dining areas hygienic",
      "Eco-friendly formulations that act as natural deterrents",
      "Long-term exclusion and proofing advices"
    ],
    process: [
      "Inspect tube lights, AC units, photo frames, and ventilators.",
      "Apply contact sprays and gel formulations to target crawling areas.",
      "Place glue cards near crawl tracks for immediate capture.",
      "Provide proofing recommendations for mesh installations."
    ],
    faqs: [
      {
        question: "Is the lizard treatment toxic to pets?",
        answer: "Our lizard repellents are formulated with non-lethal, organic compounds that act as sensory repellents, making them safe for pets and humans."
      }
    ]
  },
  {
    id: "mosquito-control",
    title: "Mosquito Control",
    slug: "mosquito-control",
    image: "/mosquito_control.png",
    overview: "Mosquitoes transmit dangerous illnesses like Dengue, Malaria, and Chikungunya. We provide effective anti-larval treatments, fogging, and wall spraying to keep mosquitoes out of your homes and commercial properties.",
    benefits: [
      "Prevents dangerous mosquito-borne diseases",
      "Destroys mosquito larvae at the source",
      "Enables comfortable use of outdoor lawns and gardens",
      "Safe, eco-friendly misting systems"
    ],
    process: [
      "Inspect standing water, garden pots, drains, and dense foliage.",
      "Apply anti-larval chemicals to stagnant water pools to kill larvae.",
      "Perform thermal fogging or cold misting in outdoor zones and parking lots.",
      "Apply indoor residual spray on dark corners and walls."
    ],
    faqs: [
      {
        question: "How often should mosquito control be done?",
        answer: "For residential complexes and gardens, we recommend a bi-weekly or monthly service during high mosquito breeding seasons (monsoon/post-monsoon)."
      }
    ]
  },
  {
    id: "fly-control",
    title: "Fly Control",
    slug: "fly-control",
    image: "/fly_control.png",
    overview: "House flies carry over 100 pathogens, contaminating food and surfaces instantly. Our fly management services include misting, sanitation reviews, and the installation of light traps for commercial spaces.",
    benefits: [
      "Ensures compliance with commercial food safety regulations",
      "Reduces food contamination risk",
      "Maintains a professional and hygienic business image",
      "Safe biological and chemical control elements"
    ],
    process: [
      "Audit garbage dumps, entry points, and moist organic breeding zones.",
      "Apply residual insecticides on fly landing surfaces.",
      "Install UV-based fly-catcher units in commercial kitchens and pantries.",
      "Provide sanitation advice to control garbage odour attraction."
    ],
    faqs: [
      {
        question: "Do you supply and install UV fly catchers?",
        answer: "Yes, we recommend and install high-quality UV glue-board fly traps for restaurant kitchens, hotels, and food packaging units."
      }
    ]
  },
  {
    id: "ant-treatment",
    title: "Ant Treatment",
    slug: "ant-treatment",
    image: "/ant_treatment.png",
    overview: "Ants crawl through waste dumps and then onto your kitchen platforms, contaminating food. We use high-performing ant baits and spot sprays to eliminate entire colonies, including the queen.",
    benefits: [
      "Targets the source of the colony (the queen)",
      "Safe and non-messy baiting methods",
      "Prevents damage to wooden frames and masonry",
      "Provides long-lasting protection"
    ],
    process: [
      "Trace ant trails back to their nesting source inside walls or soil.",
      "Place specialized food-laced ant gel baits along their trails.",
      "Spray chemical barriers around structural perimeters and entry doors.",
      "Seal cracks along flooring and skirting boards."
    ],
    faqs: [
      {
        question: "Why is spraying ants with home sprays ineffective?",
        answer: "Home sprays only kill the foraging ants you see. Our professional baits are carried back to the nest, eliminating the queen and destroying the entire colony."
      }
    ]
  },
  {
    id: "snake-control",
    title: "Snake Control",
    slug: "snake-control",
    image: "/snake_control.png",
    overview: "Snakes can pose a severe threat in green areas and outer city properties. Butterfly Pest Control offers snake relocation, repellent spray application, and site proofing to secure your lawns and basements.",
    benefits: [
      "Protects family and workers from venomous bites",
      "Safe, humane, and professional handling",
      "Sulphur-based organic snake deterrent barriers",
      "Reduces rodent populations that attract snakes"
    ],
    process: [
      "Perform a risk assessment of garden perimeters, compost piles, and basements.",
      "Apply specialized non-toxic snake repellent chemicals and granules.",
      "Provide advice on lawn clipping and filling rodent holes to eliminate food sources.",
      "Coordinate humane snake removal services if a snake is spotted."
    ],
    faqs: [
      {
        question: "Do snake repellents actually work?",
        answer: "Yes, our high-grade sulphur-based chemical barriers interfere with a snake's olfactory system (Jacobson's organ), discouraging them from crossing the treated perimeter."
      }
    ]
  },
  {
    id: "residential-pest-control",
    title: "Residential Pest Control",
    slug: "residential-pest-control",
    image: "/residential_pest.png",
    overview: "Keep your home, family, and pets safe from pests. We offer standard and customizable annual maintenance contracts (AMC) for apartments, independent houses, and villas across Hyderabad.",
    benefits: [
      "Provides year-round protection from all common pests",
      "Scheduled check-ups and emergency call-outs included",
      "Use of government-approved eco-safe chemicals",
      "Customized plans suited to your home size"
    ],
    process: [
      "Full home inspection including kitchen, toilets, balcony, and utility areas.",
      "Integrated Pest Management (IPM) execution (sprays, gels, and baits).",
      "Identify drainage leakages and suggest netting options.",
      "Follow-up scheduling for continuous safety."
    ],
    faqs: [
      {
        question: "What is an Annual Maintenance Contract (AMC)?",
        answer: "An AMC is a service package that includes 3 to 4 scheduled treatments per year and free service visits in case of pest recurrences during the contract period."
      }
    ]
  },
  {
    id: "commercial-pest-control",
    title: "Commercial Pest Control",
    slug: "commercial-pest-control",
    image: "/commercial_pest.png",
    overview: "Pests in offices, warehouses, restaurants, and retail spaces can ruin stock, damage equipment, and destroy reputation. We provide audit-compliant commercial pest management services with proper documentation.",
    benefits: [
      "Protects business reputation and customer trust",
      "Ensures regulatory compliance with health inspections",
      "Flexible treatment hours (after-office / night shifts) to avoid downtime",
      "Dedicated account manager and service reports"
    ],
    process: [
      "Comprehensive site audit to analyze risk levels and entry paths.",
      "Deployment of heavy-duty traps, bait systems, and residual misting.",
      "Detailed service reports with recommendations for building maintenance.",
      "Monthly monitoring and digital service logs for audits."
    ],
    faqs: [
      {
        question: "Do you offer services after business hours?",
        answer: "Yes, we schedule treatments during nights or weekends to ensure no disruption to your employees or customers."
      }
    ]
  },
  {
    id: "pre-construction-anti-termite",
    title: "Pre-Construction Anti-Termite Treatment",
    slug: "pre-construction-anti-termite",
    image: "/pre_construction.png",
    overview: "Prevent termites before laying the foundation of your building. Pre-construction treatment creates a continuous chemical barrier in the soil, preventing termites from ever entering the building structure from beneath.",
    benefits: [
      "Most cost-effective time to protect a building from termites",
      "Creates a lifelong chemical barrier under the foundation slabs",
      "Backed by a 10-year written service warranty",
      "Increases the long-term asset value of the property"
    ],
    process: [
      "Treat the bottom and sides of the foundation trenches with chemical emulsions.",
      "Spray the soil surface before laying the concrete slab.",
      "Treat the perimeter earth around the completed building structure.",
      "Provide official certification for building clearance."
    ],
    faqs: [
      {
        question: "What is the warranty period for pre-construction treatment?",
        answer: "We provide a 10-year warranty for our pre-construction anti-termite treatment, documented in a written service certificate."
      }
    ]
  },
  {
    id: "post-construction-anti-termite",
    title: "Post-Construction Anti-Termite Treatment",
    slug: "post-construction-anti-termite",
    image: "/post_construction.png",
    overview: "If termites have already invaded your built property, our post-construction treatment uses a Drill-Fill-Seal method to eliminate subterranean termite colonies and insulate your structures.",
    benefits: [
      "Stops existing termite damage immediately",
      "Protects built walls, wooden wardrobes, and doors",
      "Odourless termiticides that do not disrupt household members",
      "Long-term protection backed by a multi-year warranty"
    ],
    process: [
      "Drill 12mm holes at 1-foot intervals along structural wall junctions.",
      "Inject high-potency chemical termiticide emulsion under pressure into the holes.",
      "Seal the drilled holes carefully with matching white cement or sealants.",
      "Apply protective chemical coating inside wood wardrobes and electrical boards."
    ],
    faqs: [
      {
        question: "Will drilling cause damage to my tiles?",
        answer: "No, our technicians drill carefully at junction lines and seams. After filling the holes, we patch them with matching color pigments, making the treatment points virtually invisible."
      }
    ]
  }
];

export const SERVICE_AREAS = [
  "Serilingampally",
  "Gachibowli",
  "Hitech City",
  "Madhapur",
  "Kondapur",
  "Miyapur",
  "Chandanagar",
  "Lingampally",
  "Hafeezpet",
  "Kukatpally",
  "KPHB",
  "Moosapet",
  "Ameerpet",
  "SR Nagar",
  "Yousufguda",
  "Jubilee Hills",
  "Banjara Hills",
  "Film Nagar",
  "Manikonda",
  "Narsingi",
  "Kokapet",
  "Financial District",
  "Nanakramguda",
  "Tellapur",
  "Nallagandla",
  "Begumpet",
  "Secunderabad",
  "Himayat Nagar",
  "Abids",
  "Dilsukhnagar",
  "LB Nagar",
  "Uppal",
  "Tarnaka",
  "Malkajgiri",
  "ECIL",
  "Kompally",
  "Alwal",
  "Bowenpally",
  "Shamshabad",
  "Attapur",
  "Mehdipatnam",
  "Tolichowki",
  "Shaikpet",
  "Bachupally",
  "Pragathi Nagar",
  "Beeramguda",
  "Patancheru",
  "BHEL",
  "Hyderabad and surrounding areas"
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Sai Krishna",
    role: "Homeowner, Gachibowli",
    rating: 5,
    text: "Butterfly Pest Control solved our termite issue in the wooden cupboards. Their Drill-Fill-Seal method was very professional, and the team cleaned up after themselves. Highly recommended!"
  },
  {
    id: 2,
    name: "Vikram Reddy",
    role: "Restaurant Manager, Madhapur",
    rating: 5,
    text: "We hired Butterfly Pest Control for commercial cockroach control in our restaurant kitchen. Their odourless gel treatment was amazing. We haven't seen a single roach since then, and their service reports are audit-ready."
  },
  {
    id: 3,
    name: "Anjali Sharma",
    role: "Villa Owner, Jubilee Hills",
    rating: 5,
    text: "Mosquitoes were a big problem in our garden area. The team did larval control and misting, which has reduced the mosquito menace by 90%. Very happy with their eco-friendly approach."
  }
];

export const FAQS: FAQ[] = [
  {
    question: "Are your pest control chemicals safe for children and pets?",
    answer: "Yes. We use advanced, government-approved (CIB-approved) eco-safe chemicals that have very low toxicity. Our cockroach gel treatments and rodent bait systems are placed in hard-to-reach locations to ensure maximum safety."
  },
  {
    question: "How long does a typical service take?",
    answer: "A standard apartment treatment takes about 45 to 90 minutes. Termite treatments and bed bug treatments take longer depending on the size of the area and severity of the infestation."
  },
  {
    question: "What is your service warranty policy?",
    answer: "We stand behind our work. Our standard services come with a 30 to 90-day warrant period. Termite services are backed by a 5 to 10-year written warranty depending on the plan chosen. If pests recur during the warranty, we retreat for free."
  },
  {
    question: "Do I need to leave the house during treatment?",
    answer: "In most cases (like cockroach gel baiting or rodent trapping), you do not need to leave the house. For extensive spray treatments (such as bed bugs or heavy insect control), we recommend staying out of the rooms for 1 to 2 hours."
  },
  {
    question: "How often should I get pest control done?",
    answer: "For residential properties, we recommend a general pest control treatment every 3 to 4 months to prevent new infestations. For commercial setups like food businesses, monthly audits and treatments are recommended."
  }
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Inspection",
    description: "Our certified technicians conduct a thorough inspection of your premises to identify pest types, entry pathways, and breeding nesting grounds."
  },
  {
    step: "02",
    title: "Treatment",
    description: "We deploy targeted, eco-friendly chemical or mechanical treatments (gels, sprays, baits, misting) specifically engineered to eliminate the identified pests safely."
  },
  {
    step: "03",
    title: "Monitoring",
    description: "We set up tracking baits or perform follow-up inspections to monitor the effectiveness of the treatment and ensure the colony is fully destroyed."
  },
  {
    step: "04",
    title: "Prevention",
    description: "Our technicians provide exclusion services (sealing cracks/holes) and actionable advice to eliminate food and water sources, keeping pests away for good."
  }
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Karthik Kumar Gandikota",
    role: "Co-Proprietor",
    image: "/team/karthik.jpg",
    description: "Co-Proprietor of Butterfly Pest Control, committed to delivering reliable, safe, and premium pest management solutions. Focuses on setting service excellence standards, building customer trust, and ensuring pest-free environments for residential and commercial clients."
  },
  {
    name: "Hemanth Kumar Gandikota",
    role: "Co-Proprietor",
    image: "/team/hemanth.jpg",
    description: "Co-Proprietor of Butterfly Pest Control, managing operational efficiency and service execution across Hyderabad. Dedicated to maintaining high-quality pest control standards, customer relations, and ensuring professional service delivery."
  }
];
