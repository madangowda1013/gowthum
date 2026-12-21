export const SCHEME_CATEGORIES = [
  "Rooftop solar",
  "Agriculture",
  "State electricity relief",
  "State agency",
  "National mission",
  "State policy",
  "Distribution company",
];

export const SCHEMES = [
  {
    id: "pm-surya-ghar",
    name: "PM Surya Ghar: Muft Bijli Yojana",
    category: "Rooftop solar",
    level: "National",
    verified: true,
    edited: false,
    summary:
      "The national residential rooftop solar programme. Households apply on the central portal; the ESCOM handles interconnection.",
    description:
      "PM Surya Ghar supports eligible grid-connected residential rooftop solar. The scheme targets one crore household installations by 31 March 2027. As of 18 December 2026, MNRE said new non-ULA applications were paused because the active application pipeline had reached the target; the ministry may reopen slots as stagnant applications are archived. Check the live national portal for current availability. Generation and bill savings depend on consumption, shade, system size, and the DISCOM arrangement; 300 units is not a guaranteed monthly benefit.",
    eligibility: [
      "The applicant is a residential electricity consumer in India.",
      "The system is grid-connected rooftop solar, applied through the national portal.",
      "A suitable, safe roof is available. Apartments usually need the association’s consent for a common-area system.",
      "Special-category states and Union Territories follow a higher central-assistance schedule. Karnataka uses the general-category schedule.",
    ],
    subsidy: [
      "Published general-category central financial assistance: ₹30,000 per kW for the first 2 kW.",
      "₹18,000 per kW for additional capacity above 2 kW and up to 3 kW.",
      "Assistance is capped at ₹78,000. Capacity above 3 kW does not increase that central cap under this schedule.",
      "Release depends on eligibility, commissioning, bank details, and funds. An estimate on UrjaSetu is not a sanction.",
    ],
    documents: [
      "Electricity connection or consumer number, as the portal asks for it.",
      "Identity of the applicant.",
      "A bank account for the assistance, matching the portal’s name rules.",
      "Roof photographs and any association consent the portal or ESCOM requests.",
      "The live checklist on pmsuryaghar.gov.in overrides this list.",
    ],
    procedure: [
      "Check the national portal for an available application slot before starting. As of 18 December 2026, new non-ULA applications were paused while stagnant applications were reviewed; availability can change.",
      "Complete the application and follow the portal’s vendor or DISCOM flow.",
      "The ESCOM checks technical feasibility and interconnection.",
      "Install, inspect, and commission the system through that same process.",
      "Central assistance, if eligible, is released to the bank account recorded on the portal.",
    ],
    officialUrl: "https://pmsuryaghar.gov.in",
    source: "MNRE national rooftop portal, PM Surya Ghar: Muft Bijli Yojana",
    updated: "2026-12-18",
    reviewed: "2026-12-21",
    applicationStatus: "As of 18 Dec 2026: MNRE paused new non-ULA applications while the active pipeline was at the target; check the portal for available slots.",
    faqs: [
      {
        q: "Will my bill become zero?",
        a: "Only if the system’s generation, export rules, and your consumption line up. A small array on a high-use home will not clear the bill. Night use still draws from the grid unless you have storage, which this subsidy schedule is not promising.",
      },
      {
        q: "Does UrjaSetu submit the application?",
        a: "No. Applications are made on the national portal. This site only explains the published rules and points you there.",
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
    summary:
      "The national scheme for farmer solar plants, standalone solar pumps, and solarisation of agriculture pumps.",
    description:
      "Pradhan Mantri Kisan Urja Suraksha evam Utthaan Mahabhiyan has three components. Component A supports decentralised solar plants, Component B standalone solar agriculture pumps, and Component C solarisation of grid-connected pumps, including feeder-level solarisation. MNRE lists the original scheme period through 31 March 2026, with later notices allowing limited financial-closure and completion extensions for eligible projects already advanced under the scheme. These extensions do not establish that a new Karnataka application window is open. Check MNRE and KREDL for the current component-specific status.",
    eligibility: [
      "Component A is aimed at farmers, cooperatives, panchayats, and farmer organisations with suitable land, and at developers working with them under the scheme rules.",
      "Component B is for farmers who need a standalone solar pump where the scheme is open in the state.",
      "Component C is for existing grid-connected agriculture pumps or agricultural feeders, as notified.",
      "A household rooftop that is not an agriculture pump does not become a KUSUM project just by being in a village.",
    ],
    subsidy: [
      "For standalone pumps in general states, the published national pattern has been 30% central financial assistance of the benchmark cost, with a higher central share in North Eastern, hill, and island areas.",
      "A state share is part of the pattern, but it exists only if that state notifies and releases it. Confirm Karnataka’s current share with KREDL or the agriculture department.",
      "Benchmark costs change by pump size and year. This portal does not print a rupee quotation for a pump.",
    ],
    documents: [
      "Land and identity papers the state nodal agency lists for the component.",
      "Agriculture-connection or pump details for Components B and C.",
      "Bank details for any assistance paid to the farmer.",
      "Use the checklist in the state notification, not a vendor’s pamphlet.",
    ],
    procedure: [
      "Read the current component guidelines on the MNRE KUSUM portal.",
      "Check MNRE and Karnataka's state nodal agency for a current component notice or application window before applying.",
      "Do not pay a full ‘booking amount’ to an agent who claims to bypass that portal.",
      "Keep the feasibility and work-order papers with the panchayat file.",
    ],
    officialUrl: "https://pmkusum.mnre.gov.in",
    source: "MNRE PM-KUSUM portal and scheme guidelines",
    updated: "2026-12-18",
    reviewed: "2026-12-21",
    applicationStatus: "Component and state status varies. Limited extensions apply to some already-advanced projects; a new application window is not confirmed here.",
    faqs: [
      {
        q: "Is KUSUM the same as PM Surya Ghar?",
        a: "No. PM Surya Ghar is the residential rooftop programme. KUSUM is the agriculture solar programme. A home and a pump can both be solar, but they use different portals and rules.",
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
    summary:
      "How a rooftop system actually connects to the grid in Karnataka, after or alongside the national portal application.",
    description:
      "BESCOM, MESCOM, HESCOM, GESCOM, and CESCOM interconnect rooftop solar under KERC regulations. Net metering and gross metering are regulatory arrangements, not extra cash subsidies. Which one is open for a new connection is decided by the current KERC order and the ESCOM process.",
    eligibility: [
      "You need an electricity connection in the relevant ESCOM area, or a new connection path the ESCOM accepts.",
      "The roof and the electrical installation must pass the ESCOM’s technical check.",
      "Common-area systems need the legal occupier, usually the association, to apply.",
    ],
    subsidy: [
      "This entry is the interconnection path, not a separate state rupee subsidy.",
      "Central assistance, if any, comes through PM Surya Ghar for eligible residential systems.",
      "Karnataka may notify an additional state incentive from time to time. Nothing on this card adds a state top-up unless a government notification is linked.",
    ],
    documents: [
      "Latest electricity bill and consumer number.",
      "Identity and ownership or occupancy proof requested by the ESCOM.",
      "Association resolution where the roof is shared.",
      "Vendor single-line diagram when the ESCOM asks for it.",
    ],
    procedure: [
      "Identify your ESCOM from the bill (BESCOM, MESCOM, HESCOM, GESCOM, or CESCOM).",
      "Start the national rooftop application if you are a residential consumer seeking central assistance.",
      "Complete the ESCOM feasibility and interconnection steps. Do not energise a grid-tied inverter informally.",
      "Keep the commissioning report. It is what later bill adjustments refer to.",
    ],
    officialUrl: "https://bescom.karnataka.gov.in",
    source: "Karnataka ESCOMs. BESCOM is linked as the largest urban example; use the ESCOM named on your bill.",
    updated: "2025-06-01",
    reviewed: "2026-12-21",
    faqs: [
      {
        q: "I am in Mangaluru. Is this still the right scheme?",
        a: "The national residential assistance is the same portal. Interconnection is with MESCOM, not BESCOM. Follow the ESCOM printed on your bill.",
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
    summary:
      "Karnataka’s domestic electricity bill relief. It is not a solar installation scheme.",
    description:
      "Gruha Jyothi is the Government of Karnataka scheme that waives domestic electricity charges up to 200 units a month for eligible households, applied through the ESCOM billing system. It does not buy panels, inverters, or batteries. Households planning solar should understand both: bill relief changes today’s payable amount, and a solar system changes how many units you draw.",
    eligibility: [
      "It applies to domestic electricity consumers the state has included in the scheme.",
      "The published relief is up to 200 units a month. Crossing that threshold can change what you pay, under the current government order.",
      "Exact inclusion rules should be read on Seva Sindhu or the ESCOM notice, because they are amended by order.",
    ],
    subsidy: [
      "The benefit is a waiver on the electricity bill up to the scheme limit, not a capital subsidy for equipment.",
      "This portal intentionally does not restate slab arithmetic that the ESCOM bill already applies.",
    ],
    documents: [
      "Usually the existing consumer account is enough, because the ESCOM applies the scheme in billing.",
      "If your household is missing from the benefit, use the grievance path on Seva Sindhu or the ESCOM, with the consumer number.",
    ],
    procedure: [
      "Check a recent bill to see whether Gruha Jyothi is already applied.",
      "If it is missing, raise it with the ESCOM or through Seva Sindhu rather than through a solar vendor.",
      "When you later install solar, ask the ESCOM how exported and imported units will appear alongside this waiver.",
    ],
    officialUrl: "https://sevasindhu.karnataka.gov.in",
    source: "Government of Karnataka, Gruha Jyothi, via Seva Sindhu and ESCOM billing",
    updated: "2023-08-01",
    reviewed: "2026-12-21",
    faqs: [
      {
        q: "Should I skip solar because 200 units are free?",
        a: "Not automatically. If you already stay under 200 units, solar may save less on the bill and the payback gets longer. If you use more, or you want to cut grid units for environmental reasons, run the calculator and compare. The calculator does not model Gruha Jyothi slab rules.",
      },
    ],
  },
  {
    id: "karnataka-renewable-energy-policy-2022-2027",
    name: "Karnataka Renewable Energy Policy 2022–2027",
    category: "State policy",
    level: "Karnataka",
    verified: false,
    edited: false,
    applicationStatus: "Policy reference period 2022–2027; check the official Energy Department page for amendments and current notifications.",
    summary: "State policy framework for renewable energy development in Karnataka.",
    description: "The Karnataka government’s Renewable Energy Policy 2022–2027 sets a state framework for renewable energy development. Policy priorities and project eligibility depend on the published policy text and later government orders. UrjaSetu does not treat this policy page as a household subsidy or an open application notice.",
    eligibility: ["This is a policy framework, not a single household application scheme.","Project-specific eligibility must be checked in the applicable policy clauses, government orders, and agency notices."],
    subsidy: ["No general household subsidy amount is stated in this card.","Use a specific current government notification for any financial assistance or project incentive."],
    documents: ["Read the official policy and current amendments applicable to the proposed project."],
    procedure: ["Review the government policy page and associated official documents.","Confirm current project requirements with the Energy Department, KREDL, or relevant electricity distribution company."],
    officialUrl: "https://energy.karnataka.gov.in/22/Government%20Policy/en",
    source: "Government of Karnataka, Energy Department policy page",
    updated: "2026-12-21",
    reviewed: "2026-12-21",
    faqs: [],
  },
  {
    id: "mescom-rooftop-solar",
    name: "MESCOM rooftop solar and distribution guidance",
    category: "Distribution company",
    level: "Karnataka · MESCOM service area",
    verified: false,
    edited: false,
    applicationStatus: "Follow the current MESCOM and KERC instructions for the consumer’s connection and tariff category.",
    summary: "Local distribution-company reference for rooftop solar consumers in MESCOM’s service area.",
    description: "Rooftop solar interconnection, metering, and billing are handled under applicable electricity regulations and the distribution company process. This information card points MESCOM consumers to the utility’s rooftop-solar page. It does not establish a subsidy, tariff, or technical approval.",
    eligibility: ["For electricity consumers served by MESCOM; confirm the distribution company printed on the bill.","Technical feasibility and metering requirements are connection-specific."],
    subsidy: ["No subsidy amount is stated by this utility information card.","Central assistance, when available, is subject to PM Surya Ghar eligibility and application status."],
    documents: ["Use MESCOM’s current consumer checklist and the latest electricity bill; additional documents depend on the connection."],
    procedure: ["Review the MESCOM rooftop-solar information page.","Confirm current interconnection and meter requirements with MESCOM.","Check current KERC orders and tariff terms before selecting net or gross metering."],
    officialUrl: "https://mescom.karnataka.gov.in/43/solar-roof-top-%28srptv%29-system/en",
    source: "Mangalore Electricity Supply Company Limited (MESCOM)",
    updated: "2026-12-21",
    reviewed: "2026-12-21",
    faqs: [],
  },
  {
    id: "national-green-hydrogen-mission",
    name: "National Green Hydrogen Mission",
    category: "National mission",
    level: "National",
    verified: true,
    edited: false,
    summary:
      "A national mission to develop green hydrogen production, use, and enabling infrastructure; it is not a household rooftop-solar subsidy.",
    description:
      "The mission aims to establish a green hydrogen ecosystem and support production and use across sectors such as refining, fertiliser, steel, and transport. Its SIGHT incentives target eligible electrolyser manufacturing and green hydrogen production. This is industrial and infrastructure policy, not direct assistance for a household solar system or the projects listed in this community demo.",
    eligibility: [
      "Eligibility depends on a specific MNRE programme, tender, or incentive window under the mission.",
      "Household rooftop solar consumers do not qualify for a household subsidy through this mission.",
      "Read the active tender or programme document for eligible applicants and requirements.",
    ],
    subsidy: [
      "Mission-level SIGHT incentives include support for domestic electrolyser manufacturing and green hydrogen production, through programme-specific selection and terms.",
      "No household rebate or general community-project grant is stated on this card.",
      "Amounts, applicants, and windows depend on current MNRE documents and tenders.",
    ],
    documents: [
      "Documents vary by the specific SIGHT tender or mission programme.",
      "Use the live MNRE mission portal and tender documents for the authoritative checklist.",
    ],
    procedure: [
      "Review the National Green Hydrogen Mission portal and its current scheme pages.",
      "Identify an active tender or programme that matches the organisation and project.",
      "Apply through the process named in that official notice; this portal does not submit mission applications.",
    ],
    officialUrl: "https://nghm.mnre.gov.in/overviews?language=en",
    source: "MNRE National Green Hydrogen Mission portal",
    updated: "2026-12-21",
    reviewed: "2026-12-21",
    faqs: [
      {
        q: "Does this mission pay for household rooftop solar?",
        a: "No. Mission incentives are aimed at eligible green hydrogen production and electrolyser manufacturing programmes, not ordinary household rooftop systems.",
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
    summary:
      "Karnataka Renewable Energy Development Limited is the state nodal agency for renewable projects.",
    description:
      "KREDL allots and facilitates renewable energy projects in Karnataka and is the usual state nodal agency for central renewable schemes that need a state channel. Community groups with a project bigger than a single roof — a ward array, a wind share, a pump programme — should read KREDL’s current notices before collecting money.",
    eligibility: [
      "Depends on the specific allotment or scheme notice. There is no single ‘KREDL subsidy’ that every household can claim.",
      "Developers, panchayats, and cooperatives use different windows. A household rooftop generally uses PM Surya Ghar and the ESCOM, not a KREDL land allotment.",
    ],
    subsidy: [
      "KREDL publishes fees, allotments, and scheme windows. This card does not invent a household rupee amount.",
      "If a notice offers assistance, the notice itself is the source to file with the project.",
    ],
    documents: [
      "Whatever the live KREDL notice asks for: land papers, organisation registration, or a panchayat resolution.",
    ],
    procedure: [
      "Open the KREDL site and read the current notice, not a forwarded PDF of unknown date.",
      "Match the notice to the project type. A 2 kW home system and a 2 MW plant are different desks.",
      "File the community proposal in this portal only as local coordination. It does not create a KREDL application.",
    ],
    officialUrl: "https://kredl.karnataka.gov.in",
    source: "Karnataka Renewable Energy Development Limited",
    updated: "2025-04-01",
    reviewed: "2026-12-21",
    faqs: [
      {
        q: "Can a residents’ group apply here for rooftop subsidy?",
        a: "Residential rooftop assistance is on the national PM Surya Ghar portal. Use KREDL when the project is the kind the state nodal agency actually processes.",
      },
    ],
  },
];

export const SCHEME_FAQS = [
  {
    q: "Why are some subsidy amounts missing?",
    a: "If the government publishes a fixed residential schedule, it is shown and sourced. If the amount depends on a year’s benchmark or a state notification, inventing a number would be worse than leaving it out.",
  },
  {
    q: "Who updates these cards?",
    a: "Administrators can correct a card in this demonstration. Edited cards are marked. The official website remains the application channel.",
  },
];
