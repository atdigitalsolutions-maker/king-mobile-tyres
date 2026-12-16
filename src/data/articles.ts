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
        body: "We supply and fit standard passenger car tyres, XL reinforced SUV tyres, run-flat tyres, EV-rated acoustic tyres, and heavy-duty commercial van tyres across EH postcodes."
      }
    ],
    faqs: [
      {
        question: "How fast can you reach me in Edinburgh or surrounding areas?",
        answer: "Our average arrival time is 45 to 60 minutes depending on traffic along the A720 City Bypass, M8, M9 and A1."
      },
      {
        question: "Do I need to know my tyre size before calling?",
        answer: "No. If you cannot read the sidewall numbers (such as 205/55 R16), simply give our team your vehicle details on 0131 322 1736 and we will confirm the exact specification."
      }
    ]
  },
  {
    slug: "mobile-puncture-repair",
    category: "Core Service",
    title: "Mobile Puncture Repairs Under UK MOT and British Standard BSAU159",
    metaTitle: "Mobile Puncture Repair Edinburgh | Safe On-Site Service",
    metaDescription: "Safe, permanent mobile puncture repairs carried out at your home or workplace in Edinburgh & The Lothians under UK MOT and British Standard BSAU159. Call 0131 322 1736.",
    readTime: "5 min read",
    summary: "Not every nail or screw in your tread requires a brand-new tyre. If the puncture meets strict safety rules, our mobile technicians can carry out a permanent internal repair on-site.",
    sections: [
      {
        heading: "When Can a Tyre Be Safely Repaired?",
        body: "Under UK MOT and British Standard BSAU159, a puncture can only be repaired if the damage is within the central three-quarters of the tread width (the minor repair area), the hole is no larger than 6mm in diameter, and the tyre has not been driven while flat or under-inflated."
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
        answer: "A full wheel removal, internal inspection, combi-plug repair, and wheel rebalance typically takes 25 to 35 minutes on-site."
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
        body: "Whether you drive a BMW, Audi, Volkswagen, Mercedes, Ford, Toyota, or Land Rover, over-tightened air-gun bolts and spinning collars are common problems. We extract keyed, splined, and rotating-collar nuts safely."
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
    slug: "local-corridor-breakdown-guide",
    category: "Local Road Guides",
    title: "A720 Edinburgh City Bypass, M8 & A1 Roadside Tyre Guide",
    metaTitle: "A720 Edinburgh City Bypass, M8 & A1 Roadside Tyre Guide | King Mobile Tyres",
    metaDescription: "Rapid 24/7 mobile tyre fitting and roadside safety steps for breakdowns along the A720 City Bypass, M8 Livingston, and A1 East Lothian. Call King Mobile Tyres 24/7 on 0131 322 1736.",
    readTime: "4 min read",
    summary: "Rapid 24/7 mobile tyre fitting and roadside safety steps for breakdowns along the A720 City Bypass, M8 Livingston, and A1 East Lothian.",
    sections: [
      {
        heading: "Safe Stopping Procedure on Major Edinburgh Routes",
        body: "The A720 Edinburgh City Bypass—especially around Sheriffhall, Straiton, Dreghorn, and Gogarburn—carries heavy commuter traffic with limited hard-shoulder space. If you pick up a puncture, exit at the nearest junction onto a safe local road or retail park before stopping."
      },
      {
        heading: "24/7 Mobile Van Dispatch Across Edinburgh & The Lothians",
        body: "Switch on your hazard lights, stay clear of live traffic lanes, and call King Mobile Tyres on 0131 322 1736. Our mobile vans reach Edinburgh, Leith, Livingston, Dalkeith, and Musselburgh in 45 to 60 minutes."
      }
    ],
    faqs: [
      {
        question: "Can you replace tyres on a dual carriageway or motorway hard shoulder?",
        answer: "We assess roadside safety on arrival. Where a hard shoulder is narrow or unsafe, we coordinate safe relocation to the nearest exit slip road or service area before fitting."
      },
      {
        question: "Do you operate late at night and on bank holidays?",
        answer: "Yes. Our emergency mobile tyre technicians work 24 hours a day, 7 days a week across Edinburgh, Leith, Livingston, Dalkeith, Musselburgh, Bathgate, Penicuik and Haddington."
      }
    ]
  },
  {
    slug: "budget-vs-mid-range-vs-premium-tyres",
    category: "Tyre Advice & Law",
    title: "Budget vs. Mid-Range vs. Premium Tyres: Which Should You Choose?",
    metaTitle: "Budget vs Mid-Range vs Premium Tyres Comparison | King Mobile Tyres",
    metaDescription: "Compare budget, mid-range, and premium tyre brands (Michelin, Continental, Pirelli, Hankook, Kumho) for braking distance, mileage, and fuel economy.",
    readTime: "5 min read",
    summary: "Choosing between economy, mid-range, and flagship premium tyres affects wet stopping distances, cabin noise, fuel consumption, and how many miles you get before your next replacement.",
    sections: [
      {
        heading: "Budget Tyres: Best for Low-Mileage City Driving",
        body: "Budget tyres meet all legal safety certifications and offer the lowest upfront price, making them practical for low-mileage town runabouts or vehicles being prepared for sale. However, harder rubber compounds typically wear faster and have longer wet braking distances."
      },
      {
        heading: "Mid-Range Tyres: The Best Value All-Rounder",
        body: "Brands such as Hankook, Kumho, Falken, Toyo, and Avon deliver roughly 85% to 90% of premium wet-grip performance and tread longevity at a significantly lower price point—making them our most popular choice for daily commuters in Edinburgh & The Lothians."
      },
      {
        heading: "Premium Tyres: Maximum Wet Grip, Silence & Longevity",
        body: "Flagship tyres from Michelin, Continental, Pirelli, Bridgestone, and Goodyear feature advanced silica compounds and reinforced carcass designs that stop metres shorter in heavy rain and regularly last 25% to 35% longer than budget alternatives."
      }
    ],
    faqs: [
      {
        question: "Do you carry budget, mid-range, and premium tyres on your vans?",
        answer: "Yes. We stock all three price tiers so you can choose the exact brand and budget that suits your vehicle on 0131 322 1736."
      },
      {
        question: "Are premium tyres worth the extra cost for high-mileage drivers?",
        answer: "Yes. Because premium tyres last longer and offer lower rolling resistance for better fuel or battery economy, their cost per mile is often lower than replacing budget tyres twice."
      }
    ]
  },
  {
    slug: "tpms-warning-light-valve-guide",
    category: "Tyre Advice & Law",
    title: "TPMS Warning Light & Tyre Pressure Sensor Replacement Guide",
    metaTitle: "TPMS Warning Light & Sensor Replacement Guide | King Mobile Tyres",
    metaDescription: "Tyre Pressure Monitoring System (TPMS) light flashing or staying on? Learn what causes TPMS faults and how our mobile vans reset and replace sensors.",
    readTime: "4 min read",
    summary: "Modern vehicles fitted with a Tyre Pressure Monitoring System (TPMS) alert you whenever tyre pressure drops by 20% or more—or when an internal wheel sensor battery fails.",
    sections: [
      {
        heading: "Solid TPMS Light vs. Flashing TPMS Light",
        body: "A solid amber horseshoe warning icon means one or more tyres has lost air pressure due to a slow puncture or cold weather drop. A flashing TPMS light for 60 to 90 seconds at startup indicates a sensor fault, dead internal battery, or communication error."
      },
      {
        heading: "Mobile TPMS Sensor Programming & Service Kits",
        body: "TPMS valve stems corrode over time and internal lithium batteries typically last 5 to 7 years. Our mobile vans carry universal programmable TPMS sensors, replacement aluminium valve stems, and OBD diagnostic tools to pair new sensors to your vehicle on-site."
      }
    ],
    faqs: [
      {
        question: "Will a faulty TPMS warning light fail an annual inspection?",
        answer: "Yes. Under UK MOT and British Standard BSAU159, an illuminated TPMS malfunction warning light on vehicles registered from 2012 onwards is a test failure."
      },
      {
        question: "Can you replace a snapped TPMS valve stem without replacing the whole sensor?",
        answer: "In most cases yes—we carry TPMS service kits with new valve cores, seals, and collars to rebuild corroded stems quickly."
      }
    ]
  },
  {
    slug: "pothole-tyre-damage-wheel-balancing",
    category: "Tyre Advice & Law",
    title: "Pothole Tyre Damage, Sidewall Bulges & Wheel Balancing Guide",
    metaTitle: "Pothole Tyre Damage & Wheel Balancing Guide | King Mobile Tyres",
    metaDescription: "Hit a deep pothole in Edinburgh? Learn how to spot hidden sidewall bulges, rim dents, and wheel balance vibrations before a blowout occurs.",
    readTime: "4 min read",
    summary: "Striking a sharp pothole or kerb pinches the tyre sidewall against the alloy rim, frequently snapping internal polyester cords even when the outer rubber does not immediately deflate.",
    sections: [
      {
        heading: "How to Spot an Egg-Shaped Sidewall Bulge",
        body: "After hitting a pothole along the A720 City Bypass, M8, M9 and A1, inspect both the outer and inner sidewalls of your tyres. An egg-shaped lump or bubble means air pressure is pushing through broken internal cords—a high-risk blowout hazard that cannot be repaired."
      },
      {
        heading: "Steering Wheel Vibration & Knocked-Off Balance Weights",
        body: "Heavy impacts often knock adhesive balance weights off the inside of your alloy wheel, causing noticeable steering wheel shake between 50 mph and 70 mph. Every King Mobile Tyres mobile fitting includes precision digital wheel balancing."
      }
    ],
    faqs: [
      {
        question: "Can a tyre with a sidewall bulge be driven slowly?",
        answer: "No. Sidewall bulges can rupture suddenly at any speed. Book a mobile tyre replacement at your home or workplace immediately."
      },
      {
        question: "Can I claim pothole tyre damage from the local council?",
        answer: "Yes, in many cases. Take clear photos of the pothole with a ruler or shoe for scale, note the exact road location, and keep your itemised mobile tyre invoice as proof of repair cost."
      }
    ]
  },
  {
    slug: "ev-tyre-fitting-guide",
    category: "Specialist Guides",
    title: "Electric Vehicle (EV) Mobile Tyre Fitting in Edinburgh & The Lothians",
    metaTitle: "EV Mobile Tyre Fitting Edinburgh | Tesla, BYD, Polestar & EV Tyres",
    metaDescription: "Specialist mobile tyre fitting for Tesla, BYD, Polestar, Kia EV6, Hyundai Ioniq and all electric cars in Edinburgh & The Lothians. Heavy-load acoustic tyres fitted at home.",
    readTime: "5 min read",
    summary: "Electric vehicles weigh 20% to 30% more than petrol equivalents due to high-voltage battery packs and deliver instant torque, demanding reinforced HL/XL acoustic EV tyres and proper jacking procedures.",
    sections: [
      {
        heading: "Why EVs Require High-Load & Acoustic Foam Tyres",
        body: "Standard passenger tyres wear out prematurely under the instant acceleration and heavy battery weight of electric vehicles. EV-specific tyres from Michelin (Pilot Sport EV), Pirelli (Elect), Hankook (iON), and Continental feature reinforced sidewalls and internal polyurethane noise-cancelling foam to keep cabin road noise whisper-quiet."
      },
      {
        heading: "Battery-Safe Jacking Pads & Wheel Alignment Care",
        body: "Lifting an electric car without dedicated rubber jacking pucks can crack the underfloor battery casing. Every King Mobile Tyres mobile fitting van carries model-specific lifting pads for Tesla Model 3/Y/S/X, BYD, Polestar, VW ID, and Mercedes EQ models across Edinburgh, Leith, Livingston, Dalkeith, Musselburgh, Bathgate, Penicuik and Haddington."
      },
      {
        heading: "Maximising EV Battery Range with Correct Tyre Pressures",
        body: "Under-inflated EV tyres increase rolling resistance and cut real-world battery range by up to 10%. We calibrate your digital TPMS sensors and set exact manufacturer cold pressures during every visit."
      }
    ],
    faqs: [
      {
        question: "Can you fit standard tyres onto an electric car?",
        answer: "You must never fit a tyre with a lower load rating than specified on your EV door placard. We always match or exceed the factory XL or HL load index."
      },
      {
        question: "Do you carry Tesla and EV tyres in stock for same-day mobile fitting?",
        answer: "Yes, we stock popular 18-inch, 19-inch, 20-inch, and 21-inch EV sizes for rapid dispatch across Edinburgh & The Lothians."
      }
    ]
  },
  {
    slug: "winter-vs-all-season-tyres",
    category: "Specialist Guides",
    title: "All-Season vs. Summer & Winter Tyres: Best Choice for Edinburgh",
    metaTitle: "All-Season vs Winter & Summer Tyres Guide | King Mobile Tyres",
    metaDescription: "Compare all-season, summer, and winter tyres for Edinburgh & The Lothians. Learn how rubber compounds, tread sipes, and temperature ratings affect braking and grip.",
    readTime: "5 min read",
    summary: "Choosing the right tyre compound for Scottish winter ice, slush, freezing rain and sub-zero mornings dramatically shortens stopping distances and extends tyre tread life throughout the year.",
    sections: [
      {
        heading: "How Temperature & Compound Affect Stopping Distance",
        body: "Standard summer tyres use a firm rubber compound optimised for warm tarmac, which stiffens in cold conditions and reduces wet grip. Cold-weather and all-season tyres use high-silica compounds that stay flexible and bite into wet, slushy, or dusty surfaces."
      },
      {
        heading: "Why All-Season Tyres Are Growing in Popularity",
        body: "Modern three-peak mountain snowflake (3PMSF) all-season tyres such as the Michelin CrossClimate 2, Goodyear Vector 4Seasons Gen-3, and Bridgestone Turanza All Season 6 combine strong warm-weather stability with deep water-clearing channels and interlocking sipes—eliminating twice-yearly seasonal tyre swaps."
      },
      {
        heading: "Mobile Seasonal Changeovers at Your Home or Office",
        body: "If you run dedicated summer and winter wheel sets, our mobile technicians come directly to your driveway or workplace across Edinburgh, Leith, Livingston, Dalkeith, Musselburgh, Bathgate, Penicuik and Haddington to swap, balance, and pressure-check all four tyres."
      }
    ],
    faqs: [
      {
        question: "Can I drive on all-season tyres all year round?",
        answer: "Yes. All-season tyres are engineered to handle both warm summer highways and cold wet winter commutes without rapid tread wear."
      },
      {
        question: "Should I replace tyres in pairs across the same axle?",
        answer: "Yes. Fitting matching tread patterns and depths across the front or rear axle ensures balanced braking and predictable stability control."
      }
    ]
  },
  {
    slug: "commercial-van-fleet-tyres",
    category: "Specialist Guides",
    title: "Commercial Van & Fleet Mobile Tyre Fitting in Edinburgh & The Lothians",
    metaTitle: "Commercial Van & Fleet Mobile Tyre Fitting Edinburgh | King Mobile Tyres",
    metaDescription: "Keep your vans and business fleet moving in Edinburgh & The Lothians. Heavy-duty 8-ply C-rated commercial tyres fitted on-site at your depot or roadside. Call 0131 322 1736.",
    readTime: "4 min read",
    summary: "Every hour a delivery van, tradesperson vehicle, or company car sits waiting at a tyre depot costs your business money. Our mobile commercial service fits heavy-duty tyres at your depot, job site, or roadside.",
    sections: [
      {
        heading: "Heavy-Duty 8-Ply & C-Rated Commercial Van Tyres",
        body: "Vans such as the Ford Transit, Mercedes Sprinter, Volkswagen Transporter, Vauxhall Vivaro, and Citroen Relay carry heavy payloads that standard car tyres cannot support. We stock reinforced C-rated (Commercial) tyres with high load indices and kerbing-resistant sidewalls."
      },
      {
        heading: "Priority Roadside & Depot Dispatch Along the A720 City Bypass, M8, M9 and A1",
        body: "Whether a driver suffers a blowout during morning deliveries or needs worn tyres replaced between shifts, our mobile vans cover Edinburgh, Leith, Livingston, Dalkeith, Musselburgh, Bathgate, Penicuik and Haddington with rapid response times and digital invoices for straightforward fleet accounting."
      },
      {
        heading: "Preventative Fleet Tread & Pressure Checks",
        body: "Regularly inspecting fleet tyre pressures and tread depths prevents costly roadside breakdowns, improves fuel economy, and keeps your commercial vehicles compliant with UK MOT and British Standard BSAU159."
      }
    ],
    faqs: [
      {
        question: "Do you provide itemised invoices for business and fleet accounts?",
        answer: "Yes. Full itemised receipts and fleet invoices are issued immediately upon completion of every job."
      },
      {
        question: "Can you fit tyres at our commercial yard or warehouse early in the morning?",
        answer: "Yes, we offer flexible 24/7 scheduling so tyres can be fitted before your drivers start their morning routes across Edinburgh & The Lothians."
      }
    ]
  },
  {
    slug: "caravan-motorhome-tyre-fitting",
    category: "Specialist Guides",
    title: "Motorhome, Campervan & Caravan Mobile Tyre Fitting in Edinburgh & Lothians",
    metaTitle: "Motorhome, Campervan & Caravan Mobile Tyre Fitting in Edinburgh & Lothians | King Mobile Tyres",
    metaDescription: "Prepare for NC500 and Highland touring with fresh CP-rated motorhome and caravan tyres fitted at your Edinburgh or Lothian address. Call King Mobile Tyres on 0131 322 1736 for on-site fitting.",
    readTime: "4 min read",
    summary: "Prepare for NC500 and Highland touring with fresh CP-rated motorhome and caravan tyres fitted at your Edinburgh or Lothian address.",
    sections: [
      {
        heading: "Why Caravan & Motorhome Tyres Age Before Wearing Out",
        body: "Because leisure vehicles spend months parked stationary, UV exposure and static weight cause sidewall cracking long before the tread wears down to 1.6mm. Tyre safety clubs recommend replacing caravan and motorhome tyres at 5 years old and never exceeding 7 years."
      },
      {
        heading: "How to Check Your Tyre's 4-Digit DOT Manufacture Date",
        body: "Look for the oval DOT stamp on your tyre sidewall ending in four digits—for example, '1821' means the tyre was manufactured in week 18 of 2021. We supply and fit fresh CP-rated camping tyres and high-load trailer tyres at your home or storage site across Edinburgh, Leith, Livingston, Dalkeith, Musselburgh, Bathgate, Penicuik and Haddington."
      }
    ],
    faqs: [
      {
        question: "Do I need special CP-rated tyres for a motorhome?",
        answer: "Yes. Camping Pneu (CP) tyres are specifically engineered with stiffer sidewalls to handle higher rear-axle loads and prolonged stationary parking."
      },
      {
        question: "Can you fit tyres at a secure caravan storage compound?",
        answer: "Yes, as long as there is safe vehicle access around the caravan or motorhome, our mobile fitting van can complete the work on-site."
      }
    ]
  },
  {
    slug: "tyre-tread-depth-uk-law",
    category: "Tyre Advice & Law",
    title: "Tyre Tread Depth Law: Legal Minimums, Safety & Inspection Rules",
    metaTitle: "Tyre Tread Depth Law & Safety Guide | King Mobile Tyres",
    metaDescription: "Learn the legal minimum tyre tread depth (1.6mm), how to check your tyres with a coin gauge, and how to stay compliant with UK MOT and British Standard BSAU159.",
    readTime: "5 min read",
    summary: "Driving on worn or bald tyres increases wet braking distances dramatically and puts your vehicle at risk of failing UK MOT and British Standard BSAU159.",
    sections: [
      {
        heading: "The 1.6mm Legal Minimum Explained",
        body: "Car and light van tyres must have at least 1.6mm of tread depth across the central three-quarters of the breadth of the tread and around the entire outer circumference of the tyre."
      },
      {
        heading: "Penalties & Safety Risks of Worn Tyres",
        body: "Under UK law, driving with a tyre below 1.6mm carries a fine of up to GBP 2,500 and 3 penalty points per illegal tyre. Across all regions, worn grooves cannot disperse surface water, leading to dangerous aquaplaning."
      },
      {
        heading: "How to Check Your Tread Depth in 30 Seconds",
        body: "Check the built-in Tread Wear Indicator (TWI) bars inside the main grooves or insert a 20p coin into the tread. If the tread sits flush with the indicator bars or the outer band of the coin is visible, book a mobile tyre replacement immediately."
      }
    ],
    faqs: [
      {
        question: "At what tread depth should I replace my tyres?",
        answer: "While 1.6mm is the strict legal minimum, safety organisations recommend replacing tyres at 3mm because wet stopping distances increase sharply below that point."
      },
      {
        question: "Are bulges or cuts on the tyre sidewall dangerous?",
        answer: "Yes. Any lump, bulge, tear, or exposed cord indicates internal structural failure and requires immediate replacement before driving."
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
        heading: "The 50 Miles at 50 MPH (80 km/h) Rule",
        body: "Once your dashboard Tyre Pressure Monitoring System (TPMS) alerts you to zero pressure, most manufacturers specify driving no faster than 50 mph (80 km/h) for a maximum distance of 50 miles (80 km) to reach a safe location."
      },
      {
        heading: "Why Mobile Fitting Is Ideal for Run-Flats",
        body: "Run-flat tyres require heavy-duty bead-breaking machinery to mount and dismount without cracking the stiff sidewall. Our mobile vans are equipped with specialist run-flat mounting arms so we can replace them at your location."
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
    metaTitle: "How to Read Tyre Sidewall Sizes & Speed Ratings | Guide",
    metaDescription: "Not sure what 225/45 R17 91W means on your tyre sidewall? Use our quick breakdown to find your exact tyre size, load index, and speed rating.",
    readTime: "4 min read",
    summary: "Understanding the sequence of numbers and letters moulded into your tyre sidewall ensures you order the exact legal specification for your vehicle.",
    sections: [
      {
        heading: "Breaking Down 225/45 R17 91W",
        body: "225 is the tyre width in millimetres from sidewall to sidewall. 45 is the aspect ratio (sidewall height as a percentage of width). R stands for Radial construction. 17 is the wheel rim diameter in inches. 91 is the load index, and W is the maximum speed rating."
      },
      {
        heading: "Why Load Index Matters for SUVs, Vans and EVs",
        body: "Fitting a tyre with a lower load index than your vehicle manufacturer specifies is dangerous and can invalidate your motor insurance. Heavy SUVs, vans, and electric vehicles require XL (Extra Load) or C-rated tyres."
      }
    ],
    faqs: [
      {
        question: "Where else can I find my tyre size if the sidewall is scuffed?",
        answer: "Check the sticker inside your driver's door frame, inside your fuel filler flap, or in your vehicle handbook."
      }
    ]
  },
  {
    slug: "mobile-tyre-fitting-cost-guide",
    category: "Core Service",
    title: "How Much Does Mobile Tyre Fitting Cost in Edinburgh & The Lothians?",
    metaTitle: "Mobile Tyre Fitting Prices & Cost Guide Edinburgh | King Mobile Tyres",
    metaDescription: "Transparent pricing breakdown for 24/7 mobile tyre fitting, puncture repairs, and locking wheel nut removal in Edinburgh & The Lothians. No hidden call-out fees.",
    readTime: "4 min read",
    summary: "Many drivers assume having a tyre technician come to their driveway or roadside costs far more than visiting a high-street depot. Here is how all-inclusive mobile pricing works.",
    sections: [
      {
        heading: "All-Inclusive Fitting vs. Hidden Depot Extras",
        body: "Fixed tyre garages frequently advertise a low base tyre price and then add separate charges for new valves, wheel balancing, environmental casing disposal, and VAT at the counter. King Mobile Tyres quotes an all-inclusive price upfront covering the tyre, mobile call-out to Edinburgh, Leith, Livingston, Dalkeith, Musselburgh, Bathgate, Penicuik and Haddington, new valve, digital wheel balancing, and old tyre disposal."
      },
      {
        heading: "Daytime Appointments vs. Late-Night Emergency Call-Outs",
        body: "Booking a scheduled daytime slot at your home or office offers our lowest fitting rates, while out-of-hours night and bank-holiday emergency dispatches along the A720 City Bypass, M8, M9 and A1 carry a transparent emergency call-out rate agreed before we dispatch."
      }
    ],
    faqs: [
      {
        question: "Do I pay anything before the technician arrives?",
        answer: "For standard in-stock tyre sizes, you only pay once your new tyre is fitted, balanced, and pressure-checked on your vehicle."
      },
      {
        question: "Can I pay by card or contactless at the roadside?",
        answer: "Yes. Every mobile fitting van carries a contactless card terminal accepting Visa, Mastercard, Apple Pay, and Google Pay."
      }
    ]
  }
];