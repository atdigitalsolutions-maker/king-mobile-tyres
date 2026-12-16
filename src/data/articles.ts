export interface ContentArticle {
  slug: string;
  category: "Core Service" | "Tyre Advice & Law";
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
    metaDescription: "Stranded with a blowout or flat tyre in Edinburgh, Leith, Livingston, Dalkeith, Musselburgh, Bathgate, Penicuik and Haddington? Our mobile vans reach you in 45-60 mins day or night. Call 0131 322 1736.",
    readTime: "4 min read",
    summary: "When a tyre blows out along the A720 City Bypass, M8, M9 and A1 or outside your home in Edinburgh, towing your vehicle to a fixed garage wastes hours. Our 24/7 rapid-response vans bring the tyre workshop straight to your vehicle.",
    sections: [
      {
        heading: "Rapid 45 to 60 Minute Roadside Dispatch",
        body: "Our mobile tyre technicians operate round the clock across Edinburgh, Leith, Livingston, Dalkeith, Musselburgh, Bathgate, Penicuik and Haddington. Each van carries hydraulic jacks, digital wheel balancers, air compressors, and a wide stock of budget, mid-range, and premium tyres."
      },
      {
        heading: "What Is Included in Every Mobile Fitting",
        body: "Every emergency call-out includes removing your damaged tyre, fitting your new tyre, installing a new rubber or TPMS-compatible valve, computerised wheel balancing, torque-wrench tightening to manufacturer specifications, and eco-friendly disposal of your old casing."
      },
      {
        heading: "All Vehicle Types Covered",
        body: "We supply and fit standard passenger car tyres, XL reinforced SUV tyres, run-flat tyres for BMW and Mercedes vehicles, EV-rated acoustic tyres, and heavy-duty commercial van tyres across EH postcodes."
      }
    ],
    faqs: [
      {
        question: "How fast can you reach me in Edinburgh or surrounding towns?",
        answer: "Our average arrival time is 45 to 60 minutes depending on traffic along the A720 City Bypass, M8, M9 and A1."
      },
      {
        question: "Do I need to know my tyre size before calling?",
        answer: "No. If you cannot read the sidewall numbers (such as 205/55 R16), simply give our team your vehicle registration number on 0131 322 1736 and we will look up the exact specification."
      }
    ]
  },
  {
    slug: "mobile-puncture-repair",
    category: "Core Service",
    title: "Mobile Puncture Repairs to British Standard BSAU159",
    metaTitle: "Mobile Puncture Repair Edinburgh | BSAU159 Certified",
    metaDescription: "Safe, permanent mobile puncture repairs carried out at your home or workplace in Edinburgh & The Lothians to British Standard BSAU159. Call 0131 322 1736.",
    readTime: "5 min read",
    summary: "Not every nail or screw in your tread requires a brand-new tyre. If the puncture meets strict UK safety rules, our mobile technicians can carry out a permanent internal repair on your driveway.",
    sections: [
      {
        heading: "When Can a Tyre Be Safely Repaired?",
        body: "Under British Standard BSAU159, a puncture can only be repaired if the damage is within the central three-quarters of the tread width (the minor repair area), the hole is no larger than 6mm in diameter, and the tyre has not been driven while flat or under-inflated."
      },
      {
        heading: "Why Plug-and-Patch Repairs Beat Temporary Foam",
        body: "Emergency sealant foam can ruin internal TPMS pressure sensors and makes a permanent repair impossible. Our vans remove the tyre from the rim, inspect the inner liner for secondary sidewall heat damage, and bond a mushroom combi-plug from the inside out."
      },
      {
        heading: "Transparent Pricing If a Replacement Is Needed",
        body: "If a nail has pierced the shoulder or sidewall, or if the tread is below the 1.6mm legal limit, we carry replacement tyres on board so you are never left stranded."
      }
    ],
    faqs: [
      {
        question: "Can run-flat tyres be repaired after a puncture?",
        answer: "Most tyre manufacturers advise against repairing run-flat tyres because driving on zero pressure stresses the reinforced sidewall structure invisibly."
      },
      {
        question: "How long does a mobile puncture repair take?",
        answer: "A full wheel removal, internal inspection, BSAU159 repair, and wheel rebalance typically takes 25 to 35 minutes on-site."
      }
    ]
  },
  {
    slug: "locking-wheel-nut-removal",
    category: "Core Service",
    title: "Specialist Locking Wheel Nut Removal Without Alloy Damage",
    metaTitle: "Locking Wheel Nut Removal Edinburgh | Alloy-Safe Mobile Service",
    metaDescription: "Lost your locking wheel nut key or have a rounded security bolt in Edinburgh & The Lothians? Specialist mobile removal without damaging your alloys.",
    readTime: "4 min read",
    summary: "Discovering your locking wheel nut adapter is missing or snapped when you have a flat tyre is frustrating. Our mobile vans carry specialist extraction tooling to remove all security bolts cleanly.",
    sections: [
      {
        heading: "All Factory and Aftermarket Security Bolts Removed",
        body: "Whether you drive a BMW, Audi, Volkswagen, Mercedes, Ford, Vauxhall, or Land Rover, over-tightened air-gun bolts and spinning collars are common problems. We extract keyed, splined, and rotating-collar nuts safely."
      },
      {
        heading: "Zero Damage to Your Alloy Wheels",
        body: "Improvised DIY methods using chisels or hammered sockets frequently gouge expensive diamond-cut alloys. Our technicians use precision-machined extraction sockets designed to grip the bolt head cleanly without touching the surrounding wheel."
      }
    ],
    faqs: [
      {
        question: "Can you fit a new tyre immediately after removing the locking nut?",
        answer: "Yes. Once the security nut is removed, we can immediately repair your puncture or fit a brand-new tyre during the same visit."
      },
      {
        question: "Do you cover workplaces and multi-storey car parks?",
        answer: "Yes, our mobile vans operate in office car parks, residential driveways, and safe roadside bays across Edinburgh & The Lothians."
      }
    ]
  },
  {
    slug: "tyre-tread-depth-uk-law",
    category: "Tyre Advice & Law",
    title: "UK Tyre Tread Depth Law: Penalty Points, Fines & MOT Rules",
    metaTitle: "UK Tyre Tread Depth Law & Fines Guide | King Mobile Tyres",
    metaDescription: "Learn the UK legal minimum tyre tread depth (1.6mm), how to check your tyres with a 20p coin, and how to avoid GBP 2,500 fines and 3 penalty points per tyre.",
    readTime: "5 min read",
    summary: "Driving on bald or illegal tyres puts you at risk in wet UK weather and carries severe penalties under UK road traffic law.",
    sections: [
      {
        heading: "The 1.6mm Legal Minimum Explained",
        body: "In the UK, car and light van tyres must have at least 1.6mm of tread depth across the central three-quarters of the breadth of the tread and around the entire outer circumference of the tyre."
      },
      {
        heading: "Fines and Penalty Points Per Tyre",
        body: "Driving with a tyre below 1.6mm carries a fine of up to GBP 2,500 and 3 penalty points per illegal tyre. Having four worn tyres can result in 12 penalty points and an immediate driving disqualification."
      },
      {
        heading: "How to Perform the 20p Coin Test",
        body: "Insert a 20p coin into the main tread grooves of your tyre. If the outer rim of the coin is obscured by the rubber, your tread is above the 1.6mm limit. If the outer band is visible, book a mobile tyre replacement immediately."
      }
    ],
    faqs: [
      {
        question: "Will 2mm tread pass a UK MOT test?",
        answer: "Yes, 2mm is above the 1.6mm legal minimum and will pass, though most MOT testers will issue an advisory notice because wet braking distances increase sharply below 3mm."
      },
      {
        question: "Are bulges or cuts on the tyre sidewall illegal?",
        answer: "Yes. Any lump, bulge, tear, or exposed cord on the sidewall is an immediate MOT failure and an offence to drive on."
      }
    ]
  },
  {
    slug: "run-flat-tyres-explained",
    category: "Tyre Advice & Law",
    title: "Run-Flat Tyres Explained: How Far Can You Drive on a Puncture?",
    metaTitle: "Run-Flat Tyres Guide: Speed, Distance & Mobile Replacement",
    metaDescription: "Got a puncture warning on your run-flat tyres? Find out the maximum safe speed and distance you can drive, plus mobile replacement options in Edinburgh.",
    readTime: "4 min read",
    summary: "Run-flat tyres feature reinforced sidewalls designed to support your vehicle's weight temporarily after a complete loss of air pressure, eliminating the need for a spare wheel.",
    sections: [
      {
        heading: "The 50 Miles at 50 MPH Rule",
        body: "Once your dashboard Tyre Pressure Monitoring System (TPMS) alerts you to zero pressure, most manufacturers specify driving no faster than 50 mph for a maximum distance of 50 miles to reach a safe location."
      },
      {
        heading: "Why Mobile Fitting Is Ideal for Run-Flats",
        body: "Run-flat tyres require heavy-duty bead-breaking machinery to mount and dismount without cracking the stiff sidewall. Our mobile vans are equipped with specialist run-flat mounting arms so we can replace them on your driveway."
      }
    ],
    faqs: [
      {
        question: "Can I mix run-flat and standard tyres on the same car?",
        answer: "No. Mixing run-flat and non-run-flat tyres alters suspension handling and stability control response and is strongly discouraged by vehicle manufacturers."
      }
    ]
  },
  {
    slug: "reading-tyre-sidewall-sizes",
    category: "Tyre Advice & Law",
    title: "How to Read Tyre Sidewall Markings, Load & Speed Ratings",
    metaTitle: "How to Read Tyre Sidewall Sizes & Speed Ratings | UK Guide",
    metaDescription: "Not sure what 225/45 R17 91W means on your tyre sidewall? Use our quick visual breakdown to find your exact tyre size, load index, and speed rating.",
    readTime: "4 min read",
    summary: "Understanding the sequence of numbers and letters moulded into your tyre sidewall ensures you order the exact legal specification for your vehicle.",
    sections: [
      {
        heading: "Breaking Down 225/45 R17 91W",
        body: "225 is the tyre width in millimetres from sidewall to sidewall. 45 is the aspect ratio (sidewall height as a percentage of width). R stands for Radial construction. 17 is the wheel rim diameter in inches. 91 is the load index, and W is the maximum speed rating."
      },
      {
        heading: "Why Load Index Matters for SUVs and EVs",
        body: "Fitting a tyre with a lower load index than your vehicle manufacturer specifies is dangerous and can invalidate your motor insurance. Heavy SUVs, vans, and electric vehicles require XL (Extra Load) rated tyres."
      }
    ],
    faqs: [
      {
        question: "Where else can I find my tyre size if the sidewall is scuffed?",
        answer: "Check the sticker inside your driver's door frame, inside your fuel filler flap, or in your vehicle handbook."
      }
    ]
  }
];