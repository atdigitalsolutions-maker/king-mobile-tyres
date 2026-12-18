export interface ContentArticle {
  slug: string;
  category: "Core Service" | "Tyre Advice & Law" | "Specialist Guides" | "Local Road Guides";
  title: string;
  metaTitle: string;
  metaDescription: string;
  readTime: string;
  summary: string;
  sections: Array<{ heading: string; body: string }>;
  faqs: Array<{ question: string; answer: string }>;
}

export const siteArticles: ContentArticle[] = [
  {
    slug: "emergency-mobile-tyre-fitting",
    category: "Core Service",
    title: "24/7 Emergency Mobile Tyre Fitting in Edinburgh & The Lothians",
    metaTitle: "24/7 Emergency Mobile Tyre Fitting Edinburgh | King Mobile Tyres",
    metaDescription: "Stranded with a blowout or flat tyre in  Our mobile vans reach you in 45-60 mins day or night. Call 0131 322 1736.",
    readTime: "4 min read",
    summary: "When a tyre blows out along the A720 City Bypass, M8, M9 and A1 or outside your home in Edinburgh, towing your vehicle to a fixed garage wastes hours. Our 24/7 rapid-response vans bring the tyre workshop straight to your vehicle.",
    sections: [
      { heading: "Rapid 45 to 60 Minute Roadside Dispatch", body: "Our mobile tyre technicians operate round the clock across Edinburgh, Leith, Livingston, Dalkeith, Musselburgh, Bathgate, Penicuik and Haddington. Each van carries hydraulic jacks, digital wheel balancers, air compressors, and budget, mid-range, and premium tyres." },
      { heading: "What Is Included in Every Mobile Fitting", body: "Every call-out includes removing your damaged tyre, fitting your new tyre, installing a new valve, computerised wheel balancing, torque-wrench tightening, and eco-friendly disposal of your old casing." },
      { heading: "All Vehicle Types Covered", body: "We supply and fit passenger car tyres, XL reinforced SUV tyres, run-flat tyres, EV-rated acoustic tyres, and heavy-duty commercial van tyres across EH postcodes." }
    ],
    faqs: [
      { question: "How fast can you reach me in ", answer: "Our average arrival time is 45 to 60 minutes depending on traffic along the A720 City Bypass, M8, M9 and A1." },
      { question: "Do I need to know my tyre size before calling?", answer: "No. Simply give our team your vehicle details on 0131 322 1736 and we will confirm the exact tyre size." }
    ]
  },
  {
    slug: "mobile-puncture-repair",
    category: "Core Service",
    title: "Mobile Puncture Repairs Under UK MOT and British Standard BSAU159",
    metaTitle: "Mobile Puncture Repair Edinburgh | Safe On-Site Service",
    metaDescription: "Safe, permanent mobile puncture repairs carried out at your home or workplace in Edinburgh & The Lothians under UK MOT and British Standard BSAU159. Call 0131 322 1736.",
    readTime: "5 min read",
    summary: "Not every nail or screw in your tread requires a brand-new tyre. If the puncture meets strict safety rules, our mobile technicians carry out a permanent internal repair on-site.",
    sections: [
      { heading: "When Can a Tyre Be Safely Repaired?", body: "Under UK MOT and British Standard BSAU159, a puncture can only be repaired if the damage is within the central three-quarters of the tread width, the hole is no larger than 6mm, and the tyre has not been driven while flat." },
      { heading: "Why Plug-and-Patch Repairs Beat Temporary Foam", body: "Emergency sealant foam can ruin internal TPMS sensors. Our technicians remove the tyre from the rim, inspect the inner liner for heat damage, and bond a mushroom combi-plug from the inside out." }
    ],
    faqs: [
      { question: "Can run-flat tyres be repaired after a puncture?", answer: "Most manufacturers advise against repairing run-flat tyres because driving on zero pressure stresses the reinforced sidewall." },
      { question: "How long does a mobile puncture repair take?", answer: "A full wheel removal, inspection, combi-plug repair, and wheel rebalance takes 25 to 35 minutes on-site." }
    ]
  },
  {
    slug: "locking-wheel-nut-removal",
    category: "Core Service",
    title: "Specialist Locking Wheel Nut Removal Without Alloy Damage",
    metaTitle: "Locking Wheel Nut Removal Edinburgh | Alloy-Safe Mobile Service",
    metaDescription: "Lost your locking wheel nut key or have a rounded security bolt in  Specialist mobile removal without damaging your alloys.",
    readTime: "4 min read",
    summary: "Discovering your locking wheel nut adapter is missing or snapped when you have a flat tyre is frustrating. Our mobile vans carry specialist extraction tooling to remove all security bolts cleanly.",
    sections: [
      { heading: "All Factory and Aftermarket Security Bolts Removed", body: "Whether you drive a BMW, Audi, VW, Mercedes, Ford, Toyota, or Land Rover, we extract keyed, splined, and rotating-collar locking wheel nuts safely." },
      { heading: "Zero Damage to Your Alloy Wheels", body: "Our technicians use precision-machined extraction sockets designed to grip the bolt head cleanly without touching your alloy wheel." }
    ],
    faqs: [
      { question: "Can you fit a new tyre immediately after removing the locking nut?", answer: "Yes. Once removed, we can immediately repair your puncture or fit a new tyre during the same visit." }
    ]
  },
  {
    slug: "local-corridor-breakdown-guide",
    category: "Local Road Guides",
    title: "A720 Edinburgh City Bypass, M8 & A1 Roadside Tyre Guide",
    metaTitle: "A720 Edinburgh City Bypass, M8 & A1 Roadside Tyre Guide | King Mobile Tyres",
    metaDescription: "Rapid 24/7 mobile tyre fitting and roadside safety steps for breakdowns along the A720 City Bypass, M8 Livingston, and A1 East Lothian. Call King Mobile Tyres 24/7 on 0131 322 1736.",
    readTime: "4 min read",
    summary: "Rapid 24/7 mobile tyre fitting and roadside safety steps for breakdowns along the A720 City Bypass, M8 Livingston, and A1 East Lothian.",
    sections: [
      { heading: "Safe Stopping Procedure on Major Edinburgh Routes", body: "The A720 Edinburgh City Bypass - especially around Sheriffhall, Straiton, Dreghorn, and Gogarburn - carries heavy commuter traffic with limited hard-shoulder space. Exit at the nearest junction onto a safe local road before stopping." },
      { heading: "24/7 Mobile Van Dispatch Across Edinburgh & The Lothians", body: "Switch on your hazard lights, stay clear of live traffic lanes, and call King Mobile Tyres on 0131 322 1736. Our mobile vans reach Edinburgh, Leith, Livingston, Dalkeith, and Musselburgh in 45 to 60 minutes." }
    ],
    faqs: [
      { question: "Do you operate late at night and on holidays?", answer: "Yes. Our emergency mobile tyre technicians work 24/7 across Edinburgh, Leith, Livingston, Dalkeith, Musselburgh, Bathgate, Penicuik and Haddington." }
    ]
  },
  {
    slug: "mobile-tyre-fitting-cost-guide",
    category: "Core Service",
    title: "How Much Does Mobile Tyre Fitting Cost in ",
    metaTitle: "Mobile Tyre Fitting Prices & Cost Guide Edinburgh | King Mobile Tyres",
    metaDescription: "Transparent pricing breakdown for 24/7 mobile tyre fitting, puncture repairs, and locking wheel nut removal in Edinburgh & The Lothians.",
    readTime: "4 min read",
    summary: "Many drivers assume having a tyre technician come to their driveway or roadside costs far more than visiting a depot. Here is how all-inclusive mobile pricing works.",
    sections: [
      { heading: "All-Inclusive Fitting vs. Hidden Depot Extras", body: "King Mobile Tyres quotes an all-inclusive price upfront covering the tyre, mobile call-out to Edinburgh, Leith, Livingston, Dalkeith, Musselburgh, Bathgate, Penicuik and Haddington, new valve, digital wheel balancing, and old tyre disposal." },
      { heading: "Daytime Appointments vs. Late-Night Emergency Call-Outs", body: "Scheduled daytime slots offer our lowest fitting rates, while out-of-hours night emergency dispatches along the A720 City Bypass, M8, M9 and A1 carry a transparent emergency call-out rate agreed before dispatch." }
    ],
    faqs: [
      { question: "Can I pay by card or contactless at the roadside?", answer: "Yes. Every mobile fitting van carries a contactless card terminal accepting Visa, Mastercard, Apple Pay, and Google Pay." }
    ]
  },
  {
    slug: "ev-tyre-fitting-guide",
    category: "Specialist Guides",
    title: "Electric Vehicle (EV) Mobile Tyre Fitting in Edinburgh & The Lothians",
    metaTitle: "EV Mobile Tyre Fitting Edinburgh | Tesla, BYD, Polestar & EV Tyres",
    metaDescription: "Specialist mobile tyre fitting for Tesla, BYD, Polestar, Kia EV6 and all electric cars in Edinburgh & The Lothians. Heavy-load acoustic tyres fitted at home.",
    readTime: "5 min read",
    summary: "Electric vehicles weigh 20% to 30% more than petrol equivalents due to battery packs and deliver instant torque, demanding reinforced HL/XL acoustic EV tyres.",
    sections: [
      { heading: "Why EVs Require High-Load & Acoustic Foam Tyres", body: "EV-specific tyres from Michelin, Pirelli, Hankook, and Continental feature reinforced sidewalls and internal acoustic foam to keep cabin road noise low." },
      { heading: "Battery-Safe Jacking Pads & Pressure Calibration", body: "Every King Mobile Tyres mobile van carries rubber lifting pucks to protect your underfloor battery pack during fitting across Edinburgh, Leith, Livingston, Dalkeith, Musselburgh, Bathgate, Penicuik and Haddington." }
    ],
    faqs: [
      { question: "Can you fit standard tyres onto an electric car?", answer: "You must always match or exceed the factory XL or HL load index specified on your EV door placard." }
    ]
  },
  {
    slug: "winter-vs-all-season-tyres",
    category: "Specialist Guides",
    title: "All-Season vs. Summer & Winter Tyres: Best Choice for Edinburgh",
    metaTitle: "All-Season vs Winter & Summer Tyres Guide | King Mobile Tyres",
    metaDescription: "Compare all-season, summer, and winter tyres for Edinburgh & The Lothians. Learn how rubber compounds and temperature ratings affect braking.",
    readTime: "5 min read",
    summary: "Choosing the right tyre compound for Scottish winter ice, slush, freezing rain and sub-zero mornings dramatically shortens stopping distances and extends tread life.",
    sections: [
      { heading: "How Temperature & Compound Affect Stopping Distance", body: "Standard summer tyres stiffen in cold conditions, whereas high-silica all-season and winter compounds stay flexible for shorter wet and cold braking." },
      { heading: "Why All-Season Tyres Are Growing in Popularity", body: "Three-peak mountain snowflake (3PMSF) all-season tyres combine warm-weather stability with deep water-clearing channels - eliminating seasonal swaps." }
    ],
    faqs: [
      { question: "Can I drive on all-season tyres all year round?", answer: "Yes. All-season tyres are engineered to handle both warm summer roads and cold wet winter commutes." }
    ]
  },
  {
    slug: "commercial-van-fleet-tyres",
    category: "Specialist Guides",
    title: "Commercial Van & Fleet Mobile Tyre Fitting in Edinburgh & The Lothians",
    metaTitle: "Commercial Van & Fleet Mobile Tyre Fitting Edinburgh | King Mobile Tyres",
    metaDescription: "Keep your vans and business fleet moving in Edinburgh & The Lothians. Heavy-duty 8-ply C-rated commercial tyres fitted on-site. Call 0131 322 1736.",
    readTime: "4 min read",
    summary: "Every hour a delivery van or company vehicle sits waiting at a depot costs money. Our mobile service fits heavy-duty tyres at your yard, job site, or roadside.",
    sections: [
      { heading: "Heavy-Duty 8-Ply & C-Rated Commercial Van Tyres", body: "We stock reinforced C-rated commercial tyres for Ford Transit, Mercedes Sprinter, VW Transporter, and Vauxhall Vivaro vans with high load indices." },
      { heading: "Priority Dispatch Along the A720 City Bypass, M8, M9 and A1", body: "Our mobile vans cover Edinburgh, Leith, Livingston, Dalkeith, Musselburgh, Bathgate, Penicuik and Haddington with rapid response times and itemised invoices for fleet accounting." }
    ],
    faqs: [
      { question: "Do you provide itemised invoices for business accounts?", answer: "Yes. Full itemised receipts and fleet invoices are issued upon completion." }
    ]
  },
  {
    slug: "caravan-motorhome-tyre-fitting",
    category: "Specialist Guides",
    title: "Motorhome, Campervan & Caravan Mobile Tyre Fitting in Edinburgh & Lothians",
    metaTitle: "Motorhome, Campervan & Caravan Mobile Tyre Fitting in Edinburgh & Lothians | King Mobile Tyres",
    metaDescription: "Prepare for Highland touring with fresh CP-rated motorhome and caravan tyres fitted at your Edinburgh or Lothian address. Call King Mobile Tyres on 0131 322 1736 for on-site fitting.",
    readTime: "4 min read",
    summary: "Prepare for Highland touring with fresh CP-rated motorhome and caravan tyres fitted at your Edinburgh or Lothian address.",
    sections: [
      { heading: "Why Leisure & 4x4 Tyres Need Regular Inspection", body: "Stationary parking, UV exposure, and heavy axle loads stress sidewalls over time. We supply and fit fresh CP-rated camping tyres and heavy-duty 4x4 tyres across Edinburgh, Leith, Livingston, Dalkeith, Musselburgh, Bathgate, Penicuik and Haddington." }
    ],
    faqs: [
      { question: "How do I check the age of my tyres?", answer: "Check the 4-digit DOT stamp on the sidewall - for example, 1822 means week 18 of 2022." }
    ]
  },
  {
    slug: "budget-vs-mid-range-vs-premium-tyres",
    category: "Tyre Advice & Law",
    title: "Budget vs. Mid-Range vs. Premium Tyres: Which Should You Choose?",
    metaTitle: "Budget vs Mid-Range vs Premium Tyres Comparison | King Mobile Tyres",
    metaDescription: "Compare budget, mid-range, and premium tyre brands for braking distance, mileage, and fuel economy.",
    readTime: "5 min read",
    summary: "Choosing between economy, mid-range, and flagship premium tyres affects wet stopping distances, cabin noise, and tread longevity.",
    sections: [
      { heading: "Budget, Mid-Range & Premium Compared", body: "Budget tyres suit low-mileage town driving; mid-range brands like Hankook and Kumho offer the best value per mile; premium brands like Michelin and Continental stop shortest in heavy rain." }
    ],
    faqs: [
      { question: "Do you carry all three tiers on your vans?", answer: "Yes, we stock budget, mid-range, and premium tyres for immediate fitting." }
    ]
  },
  {
    slug: "tpms-warning-light-valve-guide",
    category: "Tyre Advice & Law",
    title: "TPMS Warning Light & Tyre Pressure Sensor Replacement Guide",
    metaTitle: "TPMS Warning Light & Sensor Replacement Guide | King Mobile Tyres",
    metaDescription: "TPMS light flashing or staying on? Learn what causes TPMS faults and how our mobile vans reset and replace sensors.",
    readTime: "4 min read",
    summary: "Modern vehicles fitted with a Tyre Pressure Monitoring System (TPMS) alert you whenever pressure drops or an internal wheel sensor battery fails.",
    sections: [
      { heading: "Solid TPMS Light vs. Flashing TPMS Light", body: "A solid warning icon indicates low tyre pressure, while a flashing light at startup indicates a sensor fault or dead internal battery. Our mobile vans program replacement TPMS sensors on-site." }
    ],
    faqs: [
      { question: "Will a faulty TPMS warning light fail an annual inspection?", answer: "Yes. Under UK MOT and British Standard BSAU159, an illuminated TPMS malfunction light is a test failure." }
    ]
  },
  {
    slug: "pothole-tyre-damage-wheel-balancing",
    category: "Tyre Advice & Law",
    title: "Pothole Tyre Damage, Sidewall Bulges & Wheel Balancing Guide",
    metaTitle: "Pothole Tyre Damage & Wheel Balancing Guide | King Mobile Tyres",
    metaDescription: "Hit a deep pothole in  Learn how to spot hidden sidewall bulges and wheel balance vibrations before a blowout occurs.",
    readTime: "4 min read",
    summary: "Striking a sharp pothole or kerb pinches the tyre sidewall against the alloy rim, snapping internal cords even when the tyre does not immediately deflate.",
    sections: [
      { heading: "Spotting Sidewall Bulges & Balance Weight Loss", body: "An egg-shaped bulge means internal cords have snapped and the tyre must be replaced immediately. Every King Mobile Tyres fitting includes digital wheel balancing." }
    ],
    faqs: [
      { question: "Can a tyre with a sidewall bulge be repaired?", answer: "No. Sidewall bulges cannot be repaired and require immediate replacement." }
    ]
  },
  {
    slug: "tyre-tread-depth-uk-law",
    category: "Tyre Advice & Law",
    title: "Tyre Tread Depth Law: Legal Minimums, Safety & Inspection Rules",
    metaTitle: "Tyre Tread Depth Law & Safety Guide | King Mobile Tyres",
    metaDescription: "Learn the legal minimum tyre tread depth (1.6mm) and how to stay compliant with UK MOT and British Standard BSAU159.",
    readTime: "5 min read",
    summary: "Driving on worn tyres increases wet braking distances dramatically and puts your vehicle at risk of failing UK MOT and British Standard BSAU159.",
    sections: [
      { heading: "The 1.6mm Legal Minimum Explained", body: "Tyres must have at least 1.6mm of tread depth across the central three-quarters of the tread width around the entire circumference." }
    ],
    faqs: [
      { question: "At what tread depth should I replace my tyres?", answer: "Safety organisations recommend replacing tyres at 3mm because wet stopping distances increase sharply below that point." }
    ]
  },
  {
    slug: "run-flat-tyres-explained",
    category: "Tyre Advice & Law",
    title: "Run-Flat Tyres Explained: How Far Can You Drive on a Puncture?",
    metaTitle: "Run-Flat Tyres Guide: Speed, Distance & Mobile Replacement",
    metaDescription: "Got a puncture warning on your run-flat tyres? Find out the maximum safe speed and distance you can drive in Edinburgh.",
    readTime: "4 min read",
    summary: "Run-flat tyres feature reinforced sidewalls designed to support your vehicle temporarily after a loss of air pressure.",
    sections: [
      { heading: "The 50 Miles at 50 MPH Rule", body: "Once alerted to zero pressure, drive no faster than 50 mph for a maximum of 50 miles. Our mobile vans carry specialist run-flat mounting equipment." }
    ],
    faqs: [
      { question: "Can I mix run-flat and standard tyres?", answer: "No. Always match tyre construction across your vehicle." }
    ]
  },
  {
    slug: "reading-tyre-sidewall-sizes",
    category: "Tyre Advice & Law",
    title: "How to Read Tyre Sidewall Markings, Load & Speed Ratings",
    metaTitle: "How to Read Tyre Sidewall Sizes & Speed Ratings | Guide",
    metaDescription: "Not sure what 225/45 R17 91W means on your tyre sidewall? Use our quick breakdown to find your exact tyre size.",
    readTime: "4 min read",
    summary: "Understanding the numbers and letters moulded into your tyre sidewall ensures you order the exact legal specification for your vehicle.",
    sections: [
      { heading: "Breaking Down 225/45 R17 91W", body: "225 is width in mm, 45 is aspect ratio, R is Radial, 17 is rim diameter in inches, 91 is load index, and W is speed rating." }
    ],
    faqs: [
      { question: "Where else can I find my tyre size?", answer: "Check the sticker inside your driver's door frame or inside your fuel filler flap." }
    ]
  }
];