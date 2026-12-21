export const SCHEME_CATEGORIES = [
  "Rooftop solar",
  "Agriculture",
  "State electricity relief",
  "State agency",
  "National mission",
];

export const SCHEMES = [
  {
    id: "pm-surya-ghar",
    name: "PM Surya Ghar: Muft Bijli Yojana",
    category: "Rooftop solar",
    level: "National",
    verified: true,
    edited: false,
    photo: "/images/schemes/pm-surya-ghar.jpg",
    photoAlt: "Indian residential house in Karnataka with neatly installed rooftop solar photovoltaic panels",
    nodalAgency: "MNRE (Central) & Karnataka ESCOMs",
    targetBeneficiaries: "Residential electricity consumers with suitable roof space",
    maxBenefit: "Up to ₹78,000 central subsidy",
    summary:
      "The national residential rooftop solar programme. Households apply on the central portal; the local ESCOM handles feasibility, net metering, and interconnection.",
    description:
      "PM Surya Ghar: Muft Bijli Yojana supports grid-connected rooftop solar for residential electricity consumers across India. The public aim is that a rightly sized system can offset up to about 300 units of electricity a month for an eligible household. Actual savings depend on monthly usage, roof shade, orientation, and system size. In Karnataka, the scheme is implemented through BESCOM, MESCOM, HESCOM, GESCOM, and CESC using Domestic Content Requirement (DCR) compliant modules from MNRE-empanelled vendors.",
    subsidyTable: [
      { capacity: "1 kW", benefit: "₹30,000", note: "Suitable for ~120 units/month" },
      { capacity: "2 kW", benefit: "₹60,000", note: "Suitable for ~240 units/month" },
      { capacity: "3 kW to 10 kW", benefit: "₹78,000 (capped)", note: "Maximum central residential subsidy" },
      { capacity: "Above 10 kW", benefit: "No additional subsidy", note: "Capacity above 3 kW does not raise the cap" },
    ],
    eligibility: [
      "The applicant must be an Indian residential electricity consumer with an active domestic connection.",
      "The system must be grid-connected rooftop solar, applied through the national portal (pmsuryaghar.gov.in).",
      "A suitable, shadow-free roof is needed (roughly 80–100 sq ft per kW). Apartments generally need the association’s consent for a common-area system.",
      "Panels must use domestically manufactured cells/modules meeting MNRE DCR and ALMM requirements, installed by an empanelled vendor.",
      "Karnataka uses the general-category central subsidy schedule; there is currently no separate state top-up subsidy.",
    ],
    subsidy: [
      "Published general-category central financial assistance (DBT): ₹30,000 per kW for the first 2 kW.",
      "₹18,000 per kW for additional capacity above 2 kW and up to 3 kW.",
      "Total residential central assistance is capped at ₹78,000 for systems of 3 kW and above.",
      "Release depends on eligibility, commissioning report, bank details, and MNRE funds. An estimate on UrjaSetu is not a sanction.",
    ],
    documents: [
      "Latest electricity bill with consumer/RR number matching your ESCOM.",
      "Identity proof (Aadhaar/PAN) of the electricity account holder.",
      "Bank account details / cancelled cheque matching the applicant’s name for DBT.",
      "Roof photographs and society/association consent resolution if installing on a shared terrace.",
      "The live checklist on pmsuryaghar.gov.in always overrides this summary.",
    ],
    procedure: [
      "Register on pmsuryaghar.gov.in using your state, local ESCOM, consumer number, and mobile number.",
      "Submit the rooftop solar application and wait for technical feasibility approval from your ESCOM.",
      "Install the DCR-compliant system using an MNRE-empanelled vendor registered on the portal.",
      "Upload plant details and apply for net metering; the ESCOM inspects the site and issues a commissioning certificate.",
      "Submit bank details on the portal; central financial assistance is credited directly via DBT.",
    ],
    officialUrl: "https://pmsuryaghar.gov.in",
    source: "MNRE national rooftop portal, PM Surya Ghar: Muft Bijli Yojana",
    updated: "2025-02-01",
    reviewed: "2026-12-21",
    faqs: [
      {
        q: "Will my bill become zero?",
        a: "Only if the system’s generation, net-metering export rules, and your consumption line up. A small array on a high-use home will not clear the bill. Night use still draws from the grid unless you have battery storage.",
      },
      {
        q: "Does Karnataka add a state subsidy on top of ₹78,000?",
        a: "No. Karnataka residential consumers receive the standardized central MNRE subsidy under the general-category schedule.",
      },
      {
        q: "Does UrjaSetu submit the application?",
        a: "No. Applications must be submitted directly on pmsuryaghar.gov.in. This site explains the published rules and points you to the official portal.",
      },
    ],
  },
  {
    id: "pm-kusum",
    name: "PM-KUSUM",
    category: "Agriculture",
    level: "National",
    verified: true,
    edited: false,
    photo: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=1200&q=80",
    photoAlt: "Farmer standing beside a solar-powered water pump array irrigating farmland in Karnataka",
    nodalAgency: "MNRE (Central) & KREDL / ESCOMs (Karnataka)",
    targetBeneficiaries: "Farmers, cooperatives, FPOs, and gram panchayats",
    maxBenefit: "30% central share (+ state share where notified)",
    summary:
      "The national scheme for decentralized farmer solar plants, standalone solar irrigation pumps, and solarisation of grid-connected agriculture pumps.",
    description:
      "Pradhan Mantri Kisan Urja Suraksha evam Utthaan Mahabhiyan (PM-KUSUM) has three distinct components. Component A supports decentralized ground-mounted solar plants (500 kW to 2 MW) on barren, fallow, or agricultural land, selling power to the local ESCOM under a 25-year PPA. Component B supports standalone off-grid solar water pumps (typically up to 7.5 HP) for areas without grid connections. Component C supports solarisation of existing grid-connected agriculture pumps, either individually or at the feeder level.",
    subsidyTable: [
      { capacity: "Component A (500 kW – 2 MW)", benefit: "25-year PPA tariff", note: "No capital subsidy; power sold to ESCOM at KERC rate" },
      { capacity: "Component B (Standalone up to 7.5 HP)", benefit: "30% Central + State share", note: "State share varies by active KREDL round" },
      { capacity: "Component C (Grid-connected pumps)", benefit: "30% Central + 30% State", note: "Balance ~40% farmer share; bank loans often available" },
    ],
    eligibility: [
      "Component A is open to farmers, FPOs, cooperatives, and panchayats with suitable land (roughly 2 acres per MW). Agricultural land requires raised structures.",
      "Component B is for farmers without an existing grid-connected electric pump set where the scheme window is open in Karnataka.",
      "Component C is for farmers or feeders with existing grid-connected agricultural pumps as notified by KREDL/ESCOMs.",
      "A residential household rooftop without an agricultural pump does not qualify under PM-KUSUM.",
    ],
    subsidy: [
      "For Component B & C in general states like Karnataka, the central financial assistance is 30% of the MNRE benchmark cost.",
      "Karnataka frequently notifies a state share (historically 30%–50% in selected Component B rounds), confirmed per KREDL notification.",
      "Benchmark costs and district quotas change by year and pump rating. Always verify the current round before paying any farmer contribution.",
    ],
    documents: [
      "Aadhaar card matching the name on land records.",
      "RTC (Pahani) land ownership documents.",
      "Aadhaar-linked bank account details for subsidy/benefit transfers.",
      "Existing RR number / electricity bill for Component C (proof of no existing connection for Component B).",
      "Passport-size photographs and any panchayat/sub-division verification slip requested by KREDL.",
    ],
    procedure: [
      "Review active guidelines on pmkusum.mnre.gov.in and KREDL’s official Karnataka portal (kredl.karnataka.gov.in).",
      "Apply online through the designated state portal (such as KREDL/Souramitra) only when your district window is open.",
      "Submit required copies and DD/payment through the official ESCOM sub-division office—never pay unofficial agents.",
      "After technical feasibility inspection, installation is carried out strictly by KREDL-empanelled vendors.",
    ],
    officialUrl: "https://pmkusum.mnre.gov.in",
    source: "MNRE PM-KUSUM portal and KREDL Karnataka guidelines",
    updated: "2025-03-10",
    reviewed: "2026-12-21",
    faqs: [
      {
        q: "Is KUSUM the same as PM Surya Ghar?",
        a: "No. PM Surya Ghar is for residential rooftop solar on homes. PM-KUSUM is specifically for agricultural solar plants and irrigation pumps.",
      },
      {
        q: "Can a farmer sell extra electricity under Component C?",
        a: "Yes. Under individual pump solarisation or feeder frameworks, surplus daytime energy fed back into the grid can earn income as per the notified KERC tariff.",
      },
    ],
  },
  {
    id: "karnataka-escom-rooftop",
    name: "Karnataka ESCOM rooftop interconnection",
    category: "Rooftop solar",
    level: "Karnataka",
    verified: true,
    edited: false,
    photo: "/images/schemes/escom-rooftop.jpg",
    photoAlt: "Clean residential rooftop solar wiring, grid-tie inverter, and net metering box in Bengaluru",
    nodalAgency: "BESCOM, MESCOM, HESCOM, GESCOM & CESC",
    targetBeneficiaries: "All grid-connected domestic, institutional & commercial consumers",
    maxBenefit: "Net / gross metering under KERC orders",
    summary:
      "How a rooftop solar system connects to the distribution grid in Karnataka through your local ESCOM under KERC regulations.",
    description:
      "Karnataka’s five electricity supply companies — BESCOM, MESCOM, HESCOM, GESCOM, and CESC (Chamundeshwari) — manage rooftop solar feasibility, bi-directional net metering, and gross metering under Karnataka Electricity Regulatory Commission (KERC) orders. Net metering lets exported daytime solar units offset grid units drawn at night. Interconnection is a regulatory approval pathway, separate from any central subsidy.",
    subsidyTable: [
      { capacity: "Residential (via PM Surya Ghar)", benefit: "Central subsidy applies", note: "Apply on national portal first" },
      { capacity: "Apartment common area / RWA", benefit: "Net / gross metering", note: "Association resolution required" },
      { capacity: "Commercial / institutional", benefit: "No central subsidy", note: "Grid interconnection & tariff order apply" },
    ],
    eligibility: [
      "An active electricity connection in the respective ESCOM service area (check the name printed on your monthly bill).",
      "The roof structure, earthing, AC/DC protection, and anti-islanding inverter must pass ESCOM technical inspection.",
      "Common-area terrace systems require formal legal occupier or apartment association authorisation.",
    ],
    subsidy: [
      "This entry explains the state grid-interconnection process, not a separate state rupee subsidy.",
      "Eligible residential consumers claim central financial assistance through PM Surya Ghar.",
      "Bi-directional meter and inspection fees follow the prevailing ESCOM schedule of charges.",
    ],
    documents: [
      "Latest electricity bill showing RR/consumer number and sanctioned load.",
      "Identity and property ownership or occupancy proof requested by the ESCOM.",
      "Apartment association resolution where the roof is shared.",
      "Single-line diagram (SLD), inverter datasheet, and DCR certificate (if claiming subsidy).",
    ],
    procedure: [
      "Confirm your ESCOM (BESCOM, MESCOM, HESCOM, GESCOM, or CESC) from your electricity bill.",
      "Residential subsidy applicants initiate the process via pmsuryaghar.gov.in; others use the ESCOM SRTPV portal.",
      "Obtain technical feasibility approval before installing or energising any grid-tied inverter.",
      "Complete installation, safety inspection, bi-directional net meter installation, and keep your commissioning report.",
    ],
    officialUrl: "https://bescom.karnataka.gov.in",
    source: "Karnataka ESCOMs & KERC rooftop solar interconnection regulations",
    updated: "2025-06-01",
    reviewed: "2026-12-21",
    faqs: [
      {
        q: "I live in Mangaluru or Mysuru. Do I apply to BESCOM?",
        a: "No. Mangaluru is served by MESCOM, Mysuru by CESC, Hubballi/Dharwad by HESCOM, and Kalaburagi by GESCOM. Always apply under the ESCOM printed on your bill.",
      },
      {
        q: "Can I run a grid-tied inverter during a power cut?",
        a: "Standard grid-tied inverters shut down automatically during grid outages for line-worker safety (anti-islanding). Backup power requires a hybrid inverter with batteries.",
      },
    ],
  },
  {
    id: "gruha-jyothi",
    name: "Gruha Jyothi",
    category: "State electricity relief",
    level: "Karnataka",
    verified: true,
    edited: false,
    photo: "/images/schemes/gruha-jyothi.jpg",
    photoAlt: "Welcoming middle-class South Indian home in Karnataka softly lit at twilight",
    nodalAgency: "Government of Karnataka / Seva Sindhu / ESCOMs",
    targetBeneficiaries: "Eligible domestic electricity consumers in Karnataka",
    maxBenefit: "Electricity bill waiver up to 200 units/month",
    summary:
      "Karnataka’s domestic electricity bill relief scheme providing up to 200 units per month free for eligible households. It is not a solar installation scheme.",
    description:
      "Gruha Jyothi is a Government of Karnataka welfare scheme that waives domestic electricity charges up to 200 units a month based on eligible household consumption rules, applied directly through the ESCOM billing system. It does not fund solar panels, inverters, or batteries. Understanding both matters: bill relief lowers what you pay today, while rooftop solar lowers how many grid units your household draws over the next 20–25 years.",
    subsidyTable: [
      { capacity: "Up to 200 units / month", benefit: "Eligible bill waiver", note: "Applied automatically on ESCOM bill once enrolled" },
      { capacity: "Solar hardware / panels", benefit: "Not covered", note: "Use PM Surya Ghar for rooftop solar subsidies" },
    ],
    eligibility: [
      "Domestic electricity consumers in Karnataka enrolled through Seva Sindhu.",
      "The published scheme ceiling is up to 200 units per month as governed by current state government orders.",
      "Exact entitlement, rental/tenant linking, and annual average rules should be confirmed on Seva Sindhu or your ESCOM notice.",
    ],
    subsidy: [
      "The benefit is a recurring waiver on monthly domestic electricity charges up to the scheme threshold.",
      "There is no capital subsidy for solar equipment under Gruha Jyothi.",
    ],
    documents: [
      "Existing ESCOM consumer / RR number.",
      "Aadhaar card of the enrolled beneficiary.",
      "For tenants, valid rental agreement or address proof as specified on Seva Sindhu.",
    ],
    procedure: [
      "Check a recent electricity bill to verify whether the Gruha Jyothi adjustment is already applied.",
      "If not enrolled or missing, apply or raise a grievance on Seva Sindhu (sevasindhu.karnataka.gov.in) or with your local ESCOM office.",
      "If you plan to install rooftop solar, ask your ESCOM how net-metered imports and exports interact with the waiver on your tariff category.",
    ],
    officialUrl: "https://sevasindhu.karnataka.gov.in",
    source: "Government of Karnataka, Gruha Jyothi via Seva Sindhu and ESCOM billing",
    updated: "2024-08-01",
    reviewed: "2026-12-21",
    faqs: [
      {
        q: "Should I skip solar because 200 units are free?",
        a: "Not automatically. If your home consistently stays under 200 units, the financial payback of solar is longer. If you exceed 200 units regularly (AC, EV charging, water heaters) or want long-term energy resilience, compare using the UrjaSetu calculator.",
      },
    ],
  },
  {
    id: "kredl",
    name: "KREDL renewable energy facilitation",
    category: "State agency",
    level: "Karnataka",
    verified: true,
    edited: false,
    photo: "/images/schemes/kredl.jpg",
    photoAlt: "Utility-scale solar array and distant wind turbines across rolling green hills in Karnataka",
    nodalAgency: "Karnataka Renewable Energy Development Limited (KREDL)",
    targetBeneficiaries: "Community groups, panchayats, FPOs, cooperatives & developers",
    maxBenefit: "Project allotment, facilitation & state scheme windows",
    summary:
      "Karnataka Renewable Energy Development Limited (KREDL) is the state nodal agency responsible for renewable energy allotments, wind/solar parks, and state implementation of central schemes.",
    description:
      "KREDL coordinates utility and decentralized renewable energy development in Karnataka under the State Renewable Energy Policy. It acts as the nodal agency for PM-KUSUM, wind and hybrid allotments, solar parks, and public-sector clean energy programmes. Community groups planning projects larger than a single household roof — such as ward arrays, producer-cooperative wind shares, or feeder solarisation — should review live KREDL notifications before collecting member contributions.",
    subsidyTable: [
      { capacity: "Single household rooftop", benefit: "Use PM Surya Ghar", note: "Handled via national portal & ESCOM" },
      { capacity: "Agri pumps & feeders", benefit: "PM-KUSUM channel", note: "Managed via KREDL / Souramitra notices" },
      { capacity: "MW-scale / community parks", benefit: "Allotment & facilitation", note: "Subject to live KREDL tenders & policy orders" },
    ],
    eligibility: [
      "Eligibility depends on the specific live tender, allotment, or scheme notification published by KREDL.",
      "Developers, panchayats, FPOs, and cooperatives use separate windows from individual residential consumers.",
    ],
    subsidy: [
      "KREDL publishes applicable fees, land-use guidelines, and scheme windows; there is no single flat household rupee subsidy.",
      "Always attach the exact dated KREDL notification PDF to any community project file.",
    ],
    documents: [
      "Organisation registration, panchayat resolution, or cooperative bylaws (where applicable).",
      "Land records / RTC and evacuation feasibility papers listed in the specific notice.",
      "Financial and technical documents required by the active KREDL tender or scheme round.",
    ],
    procedure: [
      "Visit kredl.karnataka.gov.in and read the current dated notification directly.",
      "Match your project category (rooftop vs agri pump vs ground-mounted plant) to the correct desk.",
      "Use UrjaSetu only for local neighbourhood coordination and awareness—it does not submit official KREDL applications.",
    ],
    officialUrl: "https://kredl.karnataka.gov.in",
    source: "Karnataka Renewable Energy Development Limited (KREDL)",
    updated: "2025-04-01",
    reviewed: "2026-12-21",
    faqs: [
      {
        q: "Can a residents’ group apply to KREDL for home rooftop subsidy?",
        a: "Residential rooftop assistance is processed on pmsuryaghar.gov.in. KREDL handles state nodal facilitation for larger, agricultural, and policy-level renewable projects.",
      },
    ],
  },
  {
    id: "surya-raitha",
    name: "Karnataka Surya Raitha (Transition to PM-KUSUM)",
    category: "Agriculture",
    level: "Karnataka",
    verified: true,
    edited: false,
    photo: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=1200&q=80",
    photoAlt: "Raised solar photovoltaic panels shading irrigated vegetable crops on a Karnataka farm",
    nodalAgency: "Government of Karnataka, BESCOM & KREDL",
    targetBeneficiaries: "Karnataka farmers & agricultural feeder committees",
    maxBenefit: "Pilot model integrated into PM-KUSUM Component C",
    summary:
      "Karnataka’s pioneering grid-interactive solar irrigation pilot (notably in Kanakapura), whose core idea now guides statewide feeder solarisation under PM-KUSUM.",
    description:
      "Originally launched by the Government of Karnataka and BESCOM, the Surya Raitha scheme demonstrated how farmers with grid-connected irrigation pumps can generate daytime solar power and sell surplus electricity back to the utility to encourage water and energy conservation. Today, broad new farmer subsidies and pump solarisation across Karnataka are channeled through PM-KUSUM Components B and C via KREDL and ESCOMs. This card keeps the context clear so farmers do not confuse older Surya Raitha pamphlets with active intake portals.",
    subsidyTable: [
      { capacity: "Historic pilot model", benefit: "Grid-interactive irrigation", note: "Demonstrated surplus feed-in & daytime pumping" },
      { capacity: "Current active route", benefit: "PM-KUSUM (B & C)", note: "Check kredl.karnataka.gov.in / Souramitra" },
    ],
    eligibility: [
      "Farmers currently seeking new solar pump subsidies should check active PM-KUSUM eligibility criteria rather than legacy Surya Raitha brochures.",
      "Existing pilot participants continue under their respective signed ESCOM agreements.",
    ],
    subsidy: [
      "New agricultural solar subsidies follow the prevailing MNRE PM-KUSUM and KREDL state notification terms.",
      "Do not rely on outdated per-HP price sheets circulating on messaging apps.",
    ],
    documents: [
      "Updated RTC (Pahani) and Aadhaar card.",
      "Existing irrigation RR number / electricity bill for feeder-level or Component C enquiries.",
    ],
    procedure: [
      "Check whether your taluk or feeder is included in the latest KREDL PM-KUSUM feeder solarisation round.",
      "Verify active applications on kredl.karnataka.gov.in or souramitra.com.",
      "Ask your local ESCOM sub-division office before signing any agreement with a third-party pump vendor.",
    ],
    officialUrl: "https://kredl.karnataka.gov.in",
    source: "Government of Karnataka / BESCOM Surya Raitha context & KREDL PM-KUSUM transition",
    updated: "2025-01-20",
    reviewed: "2026-12-21",
    faqs: [
      {
        q: "Is Surya Raitha still open for new standalone applications?",
        a: "New widespread solar pump subsidies and feeder solarisation in Karnataka are now largely routed through the national PM-KUSUM scheme coordinated by KREDL.",
      },
    ],
  },
  {
    id: "national-green-hydrogen",
    name: "National Green Hydrogen Mission",
    category: "National mission",
    level: "National",
    verified: true,
    edited: false,
    photo: "/images/schemes/green-hydrogen.jpg",
    photoAlt: "Modern green hydrogen electrolyzer facility powered by solar arrays under clear sky",
    nodalAgency: "Ministry of New and Renewable Energy (MNRE)",
    targetBeneficiaries: "Industrial hubs, research institutions, mobility & green fuel producers",
    maxBenefit: "SIGHT incentives & green hydrogen hub support",
    summary:
      "India’s flagship national mission to build domestic electrolyzer manufacturing, green hydrogen hubs, and renewable-powered industrial decarbonisation.",
    description:
      "Overseen by MNRE, the National Green Hydrogen Mission aims to make India a leading producer and exporter of green hydrogen generated via electrolysis using renewable electricity such as solar and wind. While not a household subsidy scheme, it matters to Karnataka’s community energy conversation because large renewable parks, industrial clusters, and skilled green-energy jobs increasingly align with hydrogen hubs and grid-scale storage.",
    subsidyTable: [
      { capacity: "Household rooftop solar", benefit: "Not covered", note: "Use PM Surya Ghar instead" },
      { capacity: "Electrolyzer & H₂ production", benefit: "SIGHT incentives", note: "Competitive tenders via MNRE / SECI" },
    ],
    eligibility: [
      "Open to eligible industrial developers, consortiums, research institutions, and state hydrogen hubs responding to official MNRE/SECI tenders.",
      "Individual households and small apartments are not direct applicants under this mission.",
    ],
    subsidy: [
      "Strategic Interventions for Green Hydrogen Transition (SIGHT) provides targeted incentives for domestic electrolyzer manufacturing and green hydrogen production through competitive bidding.",
    ],
    documents: [
      "Project proposals, technical certifications, and tender submissions strictly as specified by MNRE/SECI Requests for Selection (RfS).",
    ],
    procedure: [
      "Read mission guidelines and published tenders directly on mnre.gov.in.",
      "Track Karnataka renewable policy updates on KREDL for state-level industrial corridor integration.",
    ],
    officialUrl: "https://mnre.gov.in",
    source: "Ministry of New and Renewable Energy (MNRE), National Green Hydrogen Mission",
    updated: "2025-05-01",
    reviewed: "2026-12-21",
    faqs: [
      {
        q: "Can a home or ward install a green hydrogen system under this scheme?",
        a: "No. This mission focuses on industrial-scale manufacturing, heavy transport pilots, refineries, fertilisers, and export hubs.",
      },
    ],
  },
];

export const SCHEME_FAQS = [
  {
    q: "Why are some subsidy amounts listed as ranges or linked to notices?",
    a: "Where the government publishes a fixed residential schedule (such as PM Surya Ghar up to ₹78,000), the exact figures are shown. Where support depends on annual benchmark costs or active KREDL rounds (such as PM-KUSUM state shares), confirming on the live portal avoids misleading numbers.",
  },
  {
    q: "Can I combine Gruha Jyothi and PM Surya Ghar?",
    a: "Gruha Jyothi waives domestic charges up to 200 units/month, while PM Surya Ghar subsidises rooftop solar hardware. Confirm directly with your ESCOM how net-metered imports and exports are billed alongside your domestic tariff.",
  },
  {
    q: "Who updates these cards?",
    a: "Administrators can correct a card in this demonstration portal. Edited cards are marked. The official government portal always remains the binding application channel.",
  },
];
