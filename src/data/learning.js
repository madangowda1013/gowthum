export const CATEGORIES = [
  { id: "Solar Energy", icon: "Sun", blurb: "Rooftop panels and shared arrays." },
  { id: "Wind Energy", icon: "Wind", blurb: "Turbines where the wind is actually strong." },
  { id: "Hydropower", icon: "Droplets", blurb: "Power from falling water, including small drops." },
  { id: "Biomass Energy", icon: "Flame", blurb: "Gas and heat from waste that is truly spare." },
  { id: "Geothermal Energy", icon: "Mountain", blurb: "Earth heat, and why it is rarely the local answer." },
  { id: "Energy Conservation", icon: "Lightbulb", blurb: "The units you never have to generate." },
];

export const LESSONS = [
  {
    slug: "renewable-energy-introduction",
    category: "Energy Conservation",
    level: "Beginner",
    minutes: 7,
    title: "Introduction to renewable energy",
    summary: "What renewable energy means, why it matters, and where each technology fits.",
    references: [{ label: "MNRE renewable energy information", url: "https://mnre.gov.in/ministry/our-division/details/solar-QjM4ETMtQWa" }],
    sections: {
      introduction: "Renewable energy comes from sources that are naturally replenished on human timescales, such as sunlight, wind, flowing water, and sustainably available organic material. Renewable does not mean impact-free: every project needs a site, equipment, grid connection, and a plan for maintenance and end of life.",
      how: "Solar photovoltaics turn light into electricity. Wind turbines convert moving air into electricity. Hydropower uses a height difference and water flow. Biomass can produce heat, biogas, or electricity from suitable organic feedstock. These technologies have different timing, siting, and storage needs.",
      advantages: ["Renewable sources can reduce use of fossil fuels when they displace fossil electricity.","Solar and wind require no fuel during operation.","Distributed projects can supply local daytime loads and diversify energy sources."],
      limitations: ["Solar and wind vary with weather and time; storage and grid planning may be needed.","Land, water, materials, wildlife, waste, and community consent need careful consideration.","The best technology depends on local resource, cost, demand, and the grid."],
      applications: ["Rooftop and ground-mounted solar electricity.","Wind farms in suitable resource areas.","Small hydropower where flow, head, ecology, and permissions support it.","Biogas from suitable sorted organic waste."],
      environment: "A project’s environmental value depends on what energy it replaces and its full life cycle. Renewable projects still need responsible siting, safety, community consultation, and end-of-life management.",
    },
  },
  {
    slug: "solar-energy",
    category: "Solar Energy",
    level: "Beginner",
    minutes: 8,
    title: "Solar energy for a household",
    summary: "How a rooftop system makes electricity, what it can and cannot run, and what has to be true of the roof.",
    references: [{ label: "MNRE solar information", url: "https://mnre.gov.in/ministry/our-division/details/solar-QjM4ETMtQWa" }, { label: "PM Surya Ghar official portal", url: "https://pmsuryaghar.gov.in/" }],
    sections: {
      introduction:
        "A solar panel turns daylight into direct current. An inverter turns that into the alternating current your fans, lights, and pump already use. In Karnataka the useful sun is strong for much of the year, but June to August is often cloudier, and a shady neem over the terrace can matter more than the brand of the panel.",
      how: "Cells in the panel release electrons when light hits them. Strings of panels feed an inverter, which synchronises with the grid if the system is grid-tied. A net or gross meter records what you import and export. Batteries are a separate decision: they add cost and let you keep a few evening hours, and the usual residential subsidy is about the grid-tied panels, not a promise of storage.",
      advantages: [
        "No fuel bill for the units the panels produce.",
        "You can start with the roof you have and, on a suitable terrace, add panels later.",
        "Daytime loads such as pumps, washing, and school computers line up well with the sun.",
        "Rooftops do not take farmland.",
      ],
      limitations: [
        "There is no generation at night, and cloudy hours produce less.",
        "Heat, dust, and shade reduce output. A panel in full sun beside a shaded panel is held back by the shaded one if they share a string.",
        "The roof must carry the weight and stay watertight.",
        "Grid-tied systems switch off in a power cut, unless they are designed with backup. That surprises people.",
      ],
      applications: [
        "Individual houses and apartment common areas.",
        "Schools, clinics, and panchayat offices.",
        "Irrigation pumps, through the agriculture schemes where those apply.",
        "Ward-level shared arrays for families with no roof of their own.",
      ],
      environment:
        "Every solar unit that replaces grid electricity avoids the fuel burned at power stations, which in India is still mostly coal. Making panels does take energy and materials. On a roof, the land question is already settled. A large ground plant needs a land answer, not a slogan.",
    },
  },
  {
    slug: "solar-installation-guide",
    category: "Solar Energy",
    level: "Beginner",
    minutes: 10,
    title: "Household solar installation guide",
    summary: "A practical sequence from checking your bill and roof to commissioning and maintenance.",
    references: [{ label: "MNRE solar information", url: "https://mnre.gov.in/ministry/our-division/details/solar-QjM4ETMtQWa" }, { label: "PM Surya Ghar official portal", url: "https://pmsuryaghar.gov.in/" }],
    sections: {
      introduction: "Start with your own electricity bill and a clear idea of what you want solar to supply. A home system is a site-specific electrical installation and an estimate does not establish technical feasibility or subsidy eligibility.",
      how: "First review several bills and identify monthly units and daytime loads. Ask a qualified professional to inspect roof condition, usable area, shade, orientation, structure, wiring, and inverter placement. Compare a written system design with your consumption. Confirm the applicable national scheme and your distribution company’s process on their official sites. After installation, complete required inspection, meter, and commissioning steps before treating the system as grid connected.",
      advantages: ["A bill-based design can make expected generation easier to compare with household use.","Written quotations and commissioning records make responsibilities clearer.","A maintenance plan can help identify soiling, damage, and inverter issues."],
      limitations: ["Roof strength, shade, weather, and daytime use affect output.","Grid-connected systems need utility approvals and may not provide backup during an outage unless designed and approved for that function.","Application slots, scheme rules, and interconnection requirements can change."],
      applications: ["Read bills and note monthly kWh, consumer number, and electricity provider.","Request an on-site roof and electrical assessment from qualified installers.","Compare system capacity, equipment, warranties, exclusions, and service terms.","Apply through the official portal if eligible and confirm the current DISCOM process.","Keep inspection, meter, commissioning, and warranty records; follow the installer’s maintenance manual."],
      environment: "A well-sized rooftop system can provide renewable electricity without using new ground land. Keep panels and wiring safe, and arrange end-of-life handling through appropriate channels.",
    },
  },
  {
    slug: "solar-energy-advanced",
    category: "Solar Energy",
    level: "Advanced",
    minutes: 9,
    title: "Yield, meters, and reading a quotation",
    summary: "Peak sun hours, performance ratio, and the lines on a vendor quote that actually change the result.",
    sections: {
      introduction:
        "A kilowatt on the nameplate is not a kilowatt all afternoon. Designers use peak sun hours: the number of hours at full strength that match the day’s actual light. Much of Karnataka sits near 4.7 to 5.5 peak sun hours a day as an annual average. Your terrace can be lower.",
      how: "A practical monthly estimate is capacity (kW) × peak sun hours × 30 × performance ratio. A performance ratio around 0.75 to 0.80 folds in heat, inverter loss, dust, and wiring. The calculator on this portal uses 0.78 and shows the other assumptions beside the result.",
      advantages: [
        "You can compare two quotations on the same sun hours instead of on the discount printed largest.",
        "You can see whether the roof or the bill is the limit.",
        "You can ask for module wattage, inverter size, and meter type as separate lines.",
      ],
      limitations: [
        "A production guarantee in a pamphlet is only as good as the contract and the shade study.",
        "Tariff slabs, including any state bill waiver, change the rupee savings even when the units do not.",
        "Degradation of about half a percent to one percent a year is normal and missing from cheerful payback charts.",
      ],
      applications: [
        "Checking a PM Surya Ghar vendor quote before you pay.",
        "Deciding if a shared ward array beats forcing panels onto a shaded roof.",
      ],
      environment:
        "A higher-efficiency module uses less roof for the same annual units. That is the environmental question on a small terrace: units per year of safe roof, not the wattage printed largest on the brochure.",
    },
  },
  {
    slug: "wind-energy",
    category: "Wind Energy",
    level: "Beginner",
    minutes: 7,
    title: "Wind energy, without a turbine on the roof",
    references: [{ label: "MNRE Wind overview", url: "https://mnre.gov.in/ministry/our-division/details/wind-QzM4ETMtQWa" }],
    summary: "Why wind farms belong in windy districts, and how a town household might still take part.",
    sections: {
      introduction:
        "A wind turbine is a generator on a tower. Wind turns the blades, the blades turn the generator, and the wires carry electricity to the grid. Karnataka has real wind districts — the belts around Chitradurga, Davanagere, Belagavi, Koppal, and Ballari are the kind of landscape this technology is built for. A Bengaluru terrace is not.",
      how: "Power rises very fast as wind speed rises, so a site that ‘feels breezy’ can still be a poor plant. Developers measure the wind for seasons before they commit. Turbines are spaced so they do not steal each other’s wind. The electricity is exported on a transmission line, not on a household service cable.",
      advantages: [
        "Once built, the fuel is the wind.",
        "Wind often blows when the sun is down, so the two resources complement each other on the grid.",
        "Land between turbines can sometimes stay in grazing or farming, if the project was sited with that in mind.",
      ],
      limitations: [
        "Output swings with the weather. A calm week is a calm week.",
        "Poor siting brings noise, shadow flicker, and bird risk.",
        "Household-scale rooftop turbines are usually a disappointment in Indian towns. The wind is turbulent and weak that close to buildings.",
      ],
      applications: [
        "Utility wind farms and hybrid solar-wind plants.",
        "Community subscriptions into a real wind project, as in the Ballari example on this portal.",
        "Occasionally, a village mini-grid where a measured wind resource and a maintenance plan both exist.",
      ],
      environment:
        "There is no chimney. The impacts that need care are land, roads, birds, and what happens to the blades at the end of life. A community does not help the climate by mounting a toy turbine that barely charges a phone.",
    },
  },
  {
    slug: "wind-energy-advanced",
    category: "Wind Energy",
    level: "Advanced",
    minutes: 6,
    title: "Capacity factor, in plain words",
    summary: "Why a 2 MW wind share does not produce 2 MW all year.",
    sections: {
      introduction:
        "Nameplate capacity is the ceiling in a good wind. The capacity factor is the share of that ceiling you actually get across a year. A decent inland Indian wind site might land somewhere near 25 to 35 percent, and the contract should say what the developers measured, not what a poster hopes.",
      how: "Annual energy is roughly capacity × 8,760 hours × capacity factor. A 2 MW share at 30 percent is about 5.3 million units a year. Divide that by the households only after transmission and the contract’s share are applied. This portal’s project pages do that kind of arithmetic and label it as an estimate.",
      advantages: [
        "You can spot a claim that treats 2 MW as if it runs flat out.",
        "You can ask which year’s wind data the number uses.",
      ],
      limitations: [
        "One good monsoon of wind does not make the next year identical.",
        "A community ‘share’ is only as solid as the contract and the grid evacuation.",
      ],
      applications: ["Reading a cooperative wind offer before collecting deposits."],
      environment:
        "A higher capacity factor means more units from the same steel and concrete. That is the right comparison between two sites.",
    },
  },
  {
    slug: "hydropower",
    category: "Hydropower",
    level: "Beginner",
    minutes: 7,
    title: "Hydropower, from dams to canal drops",
    references: [{ label: "MNRE Small Hydro Power portal", url: "https://nrep.mnre.gov.in/shp-home" }],
    summary: "Moving water can turn a turbine. The size of the structure decides the impact.",
    sections: {
      introduction:
        "Hydropower uses falling water. Karnataka already lives with large hydropower in the Western Ghats, including the Sharavathi system. Those plants are a different decision from a small machine on an existing canal drop. This portal treats them as different things.",
      how: "Water falls through a penstock or a short canal drop, spins a turbine, and the generator feeds the wire. Large dams store water so operators can choose the hour. Micro-hydro on a canal usually runs when the canal runs, and stops in the dry weeks.",
      advantages: [
        "Where water is reliable, generation can be steadier than solar.",
        "Stored hydro can fill in the evening peak.",
        "A canal drop that already exists does not need a new dam.",
      ],
      limitations: [
        "Large reservoirs have flooded forests and villages. That history is part of the technology, not a footnote.",
        "Fish movement, downstream flow, and silt are real design constraints.",
        "A stream that is lively in July may be a trickle in April. The dry-season measurement matters more than the photograph.",
      ],
      applications: [
        "Existing state hydropower on the grid.",
        "Micro-hydro on irrigation drops, only after the irrigation department agrees.",
        "Very small village schemes in the Ghats where flow, clearance, and a mechanic all exist.",
      ],
      environment:
        "A turbine does not burn fuel. A new dam can still do serious ecological harm. ‘Small’ is not automatically gentle: a badly placed weir can dry a stretch of stream. Ask what the flow will be downstream in April.",
    },
  },
  {
    slug: "hydropower-advanced",
    category: "Hydropower",
    level: "Advanced",
    minutes: 6,
    title: "A fair test for a micro-hydro idea",
    summary: "The questions to answer before a canal-drop proposal collects money.",
    sections: {
      introduction:
        "Power available is roughly the flow, the height of the drop, gravity, and the efficiency of the machine. Double the drop or double the flow and you roughly double the power. Wishful flow numbers are the usual failure.",
      how: "Measure flow in the dry month, not only after rain. Confirm the drop is legally available and that turbines will not steal water meant for the tail-end fields. Then compare the annual units with a solar plant of the same budget on a public roof. Sometimes solar wins honestly.",
      advantages: [
        "The comparison stops a romantic project from crowding out a duller, better one.",
        "Dry-season data protects tail-end farmers.",
      ],
      limitations: [
        "Clearances can take longer than the hardware.",
        "Silt and floating waste demand maintenance people, not just an inauguration.",
      ],
      applications: ["Panchayat proposals like the Shivamogga stream-drop example."],
      environment:
        "The environmental benefit is the grid fuel avoided, minus the damage to the watercourse. If the second term is unknown, the project is not ready.",
    },
  },
  {
    slug: "biomass-energy",
    category: "Biomass Energy",
    level: "Beginner",
    minutes: 8,
    title: "Biomass, biogas, and the waste you actually have",
    references: [{ label: "MNRE BioUrja portal", url: "https://biourja.mnre.gov.in/" }, { label: "MNRE Biogas programme", url: "https://biogas.mnre.gov.in/about-the-programmes" }],
    summary: "Plant and animal waste can make heat, gas, or electricity. It is clean only when the fuel is spare and the burning is controlled.",
    sections: {
      introduction:
        "Biomass is stored sunshine in plants and in the waste animals leave behind. A biogas plant feeds dung and wet kitchen waste to microbes in a tank with no air. They produce methane, which a stove can burn. Sugar mills in Karnataka already burn bagasse, the fibre left after crushing cane, to run their own plants. That is a different scale from a household drum.",
      how: "In a digester, microbes break down wet organic matter and release biogas. The gas is piped to a stove or, in larger plants, to an engine. What remains is slurry, useful on fields if it is handled cleanly. Dry residues can instead be burned in a boiler. Open burning of the same residue in a field is not a biomass plant. It is smoke.",
      advantages: [
        "It uses a fuel that is already nearby.",
        "Biogas can cook when the sun is down.",
        "A well-run plant reduces dumped wet waste and the methane that dump would have released.",
        "Bagasse plants run through the crushing season, when the fuel is literally at the mill.",
      ],
      limitations: [
        "If you strip too much residue from a field, the soil loses cover and carbon.",
        "A digester that is starved, or fed with plastic-laced waste, fails.",
        "Poor combustion of solid biomass pollutes kitchens and neighbourhoods.",
        "Fuel has to arrive all year. A plant sized for festival waste will sit idle in ordinary weeks.",
      ],
      applications: [
        "Household and community biogas for cooking.",
        "Market-waste digesters for community kitchens.",
        "Bagasse cogeneration at sugar mills.",
        "Carefully sourced agricultural-residue plants, not residue the soil still needs.",
      ],
      environment:
        "The benefit is real when the waste would have rotted or been burned badly, and when the gas replaces LPG, diesel, or grid electricity. Cutting a growing tree to feed a boiler is not renewable in any sense a community should accept.",
    },
  },
  {
    slug: "biomass-energy-advanced",
    category: "Biomass Energy",
    level: "Advanced",
    minutes: 6,
    title: "Sizing a community digester",
    summary: "Start from the waste you can collect on a dull Wednesday, not from a festival.",
    sections: {
      introduction:
        "A kitchen biogas plant is sized from daily wet waste and from how many stoves must light at 6 a.m. Market waste looks huge on Saturday and small on Monday. Design for the ordinary day, and decide what happens to the Saturday surplus.",
      how: "Sort plastic out before the tank. Keep the mix wet enough. Plan the slurry pit so monsoon rain does not wash it into a drain. If the goal is electricity rather than cooking gas, the engine, the gas holder, and a steady fuel contract all have to exist. Many community sites should stay with gas.",
      advantages: [
        "Cooking gas is easier to use locally than a small, fussy generator.",
        "Slurry replaces some purchased fertiliser when fields are close.",
      ],
      limitations: [
        "Operators need a person. An abandoned digester is just a tank.",
        "Electrical capacity numbers for gas projects are easy to exaggerate. This portal’s Udupi example says it is a gas project first.",
      ],
      applications: ["Market and community-kitchen projects."],
      environment:
        "Methane captured and burned becomes carbon dioxide, which is a weaker greenhouse gas than methane released from a dump. That is the climate case, and it depends on the gas actually being burned, not vented.",
    },
  },
  {
    slug: "geothermal-energy",
    category: "Geothermal Energy",
    level: "Beginner",
    minutes: 6,
    title: "Geothermal energy, and Karnataka’s actual options",
    summary: "Earth heat is real. It is not a household technology in this state today.",
    sections: {
      introduction:
        "Geothermal energy uses heat from the ground. In a few places that heat appears as hot springs and can, with a lot of drilling and risk, run a power plant. India’s geothermal electricity is still a small national story compared with solar and wind. Parts of the Himalaya and some western sites are the ones geologists discuss. Karnataka’s community energy decisions are about sun, wind in the windy districts, biomass, and careful hydro.",
      how: "Hot water or steam from underground turns a turbine, or warms buildings through a heat exchanger. A ground-source heat pump is another idea: it uses the steady temperature a few metres down to heat or cool a building. Those pumps are uncommon in Indian homes and need cheap, clean electricity plus a drilling budget to make sense.",
      advantages: [
        "Where the resource is proven, output can run day and night.",
        "The land footprint of a plant can be modest for the energy produced.",
      ],
      limitations: [
        "Exploration wells are expensive and sometimes dry.",
        "Minerals in the water corrode equipment.",
        "You cannot choose geothermal because the village prefers it. The geology chooses.",
        "It will not lower a Bengaluru electricity bill next year.",
      ],
      applications: [
        "Power plants and hot-spring uses in regions with a mapped resource.",
        "Research and district-heating pilots, not a panchayat rooftop programme.",
      ],
      environment:
        "A good geothermal plant emits far less than a coal plant. Drilling still disturbs land and can affect groundwater if it is careless. For this portal’s readers, the useful environmental step is almost always solar, conservation, or a real wind or biomass project.",
    },
  },
  {
    slug: "geothermal-energy-advanced",
    category: "Geothermal Energy",
    level: "Advanced",
    minutes: 5,
    title: "How to read a geothermal claim",
    summary: "Questions that separate a mapped resource from a brochure.",
    sections: {
      introduction:
        "A serious geothermal proposal names the field, the temperature, the flow, and the agency that measured them. A sentence that only says ‘the earth is warm’ is not a project.",
      how: "Power plants need a reservoir hot enough, and a plan for the water after the heat is taken, often by putting it back underground. Without reinjection, some fields decline and some water chemistry becomes someone else’s problem.",
      advantages: ["The test is simple enough for a non-engineer to ask."],
      limitations: ["Even a real resource can fail commercially if the well costs swallow the tariff."],
      applications: ["Reviewing unsolicited proposals that reach a panchayat."],
      environment: "Ask where the spent water goes before you discuss the carbon saving.",
    },
  },
  {
    slug: "energy-conservation",
    category: "Energy Conservation",
    level: "Beginner",
    minutes: 8,
    title: "Using fewer units for the same day",
    summary: "Conservation is the first renewable: light, air, and cooling that do not need a new plant.",
    sections: {
      introduction:
        "Energy conservation means keeping the service and dropping the waste. A bright room, a cool bedroom, and a full water tank are the services. An old tubelight, a hot tin roof, and a leaking pump are the waste. For many homes this is cheaper than any panel.",
      how: "LED lamps replace tubelights and bulbs at a fraction of the power. A fan with a decent motor moves the same air on fewer watts. Shade, a white roof, and cross-ventilation cut the hours an air conditioner needs to run. A pump that leaks or a motor that is the wrong size runs long for little water. Switching off is the part no device can do for you: televisions, set-top boxes, and courtyard lights left on through the night.",
      advantages: [
        "Savings start the same week, not after a subsidy file.",
        "No roof, no interconnection, no land.",
        "Every unit saved avoids a unit of generation, solar or coal.",
        "It makes a later solar system smaller and cheaper.",
      ],
      limitations: [
        "A star-rated appliance costs more on the day you buy it.",
        "Habits slip. A poster in June is not a habit in October.",
        "You cannot conserve your way out of a connection that is already too small for a new productive load. A welding shop needs supply, not only advice.",
      ],
      applications: [
        "Homes, hostels, and apartments.",
        "Schools replacing lamps and teaching students to read the meter.",
        "Farms fixing pump and foot-valve losses before solarising the pump.",
      ],
      environment:
        "The cleanest unit is the one nobody generates. Conservation also avoids the metal and transport of extra panels. It is not a reason to delay a good solar roof; it is the reason to size that roof after the waste is gone.",
    },
  },
  {
    slug: "energy-conservation-advanced",
    category: "Energy Conservation",
    level: "Advanced",
    minutes: 6,
    title: "A one-evening home audit",
    summary: "A practical order of work before anyone talks about kilowatts of solar.",
    sections: {
      introduction:
        "Write down the meter reading tonight and tomorrow night. The difference is your real day, which is more useful than the bill’s monthly average. Then list the appliances that ran. The large ones are usually water heating, cooling, pumping, and an old refrigerator.",
      how: "Attack the largest hours first. An hour of a 2,000 W water heater is 2 units. An hour of a 9 W LED is almost nothing. Move water heating to a solar water heater or to the midday solar window if you already have panels. Set the air conditioner near 24°C and stop the leaks around the door. Clean fan blades. Replace the refrigerator only when the seal is gone or the compressor runs without rest.",
      advantages: [
        "You walk into a solar quotation knowing your units.",
        "You can check a contractor’s claim against your own meter.",
      ],
      limitations: [
        "One day is not a year. Repeat the reading in a hot month and a mild month.",
        "Shared apartment meters hide the flat that is wasting power. Temporary sub-meters tell the truth.",
      ],
      applications: ["Households preparing for the solar calculator or a vendor visit."],
      environment:
        "An audit keeps the solar system honest. Oversizing ‘just in case’ spends materials the community could have used on a school roof.",
    },
  },
];

export const QUIZZES = [
  {
    id: "quiz-solar",
    category: "Solar Energy",
    level: "Beginner",
    title: "Solar basics",
    questions: [
      {
        q: "What does the inverter do in a home solar system?",
        options: [
          "It turns the panels’ direct current into alternating current the house can use.",
          "It stores the day’s energy for the night.",
          "It increases the roof area.",
          "It removes the need for a meter.",
        ],
        answer: 0,
        explain: "Storage is a battery’s job. The inverter converts DC to AC and, on a grid-tied system, matches the grid.",
      },
      {
        q: "A grid-tied solar system without backup will usually do what in a power cut?",
        options: [
          "Keep the whole house running.",
          "Shut off, so it does not energise a dead line.",
          "Send power only to the water heater.",
          "Run the meter backwards faster.",
        ],
        answer: 1,
        explain: "It shuts off for the safety of line workers unless the system was designed with backup.",
      },
      {
        q: "Which roof problem hurts output the most on an otherwise good terrace?",
        options: ["A pale wall nearby", "Shade across the panels for several hours", "A south-facing slope", "A recent rain"],
        answer: 1,
        explain: "Shade on a string of panels pulls the whole string down. Rain often helps by washing dust.",
      },
      {
        q: "Peak sun hours are…",
        options: [
          "The clock hours between sunrise and sunset.",
          "A way to express the day’s light as hours of full-strength sun.",
          "The warranty period of the panel.",
          "The time the inverter is allowed to run.",
        ],
        answer: 1,
        explain: "Five peak sun hours does not mean the sun shines for only five clock hours.",
      },
    ],
  },
  {
    id: "quiz-wind",
    category: "Wind Energy",
    level: "Beginner",
    title: "Wind basics",
    questions: [
      {
        q: "Why is a rooftop wind turbine a poor idea in most Karnataka towns?",
        options: [
          "Town wind is usually weak and turbulent around buildings.",
          "Turbines are illegal in every municipality.",
          "Wind only blows on the coast.",
          "Inverters cannot accept wind power.",
        ],
        answer: 0,
        explain: "The resource and the turbulence are the problem. The windy districts are a different landscape.",
      },
      {
        q: "A capacity factor of 30% means…",
        options: [
          "The turbine runs only in March.",
          "Across the year, output averages about 30% of the nameplate.",
          "30% of the blades are spare.",
          "The tariff is 30% higher.",
        ],
        answer: 1,
        explain: "It is an annual average against the nameplate, not a promise about a particular day.",
      },
      {
        q: "Wind and solar are often planned together because…",
        options: [
          "They always peak in the same hour.",
          "Their output often falls at different times.",
          "Solar panels can replace blades.",
          "Wind removes the need for a grid study.",
        ],
        answer: 1,
        explain: "They complement each other. The grid study is still required.",
      },
      {
        q: "Before a community collects deposits for a wind share, what should be on paper?",
        options: [
          "A photograph of a turbine.",
          "A contract, the measured resource, and an evacuation path.",
          "A WhatsApp forward from another district.",
          "A promise that every day will be windy.",
        ],
        answer: 1,
        explain: "Interest is not an allotment. The contract and the grid path are the project.",
      },
    ],
  },
  {
    id: "quiz-hydro",
    category: "Hydropower",
    level: "Beginner",
    title: "Hydropower basics",
    questions: [
      {
        q: "What should be measured before trusting a micro-hydro idea?",
        options: [
          "Only the July flood.",
          "The drop and the flow in the dry season.",
          "The colour of the water.",
          "How many people attended the meeting.",
        ],
        answer: 1,
        explain: "Dry-season flow and the available drop decide the power. Monsoon photographs mislead.",
      },
      {
        q: "A large dam and a machine on an existing canal drop…",
        options: [
          "Have the same land and ecological impact.",
          "Are different decisions and need different scrutiny.",
          "Are both illegal in Karnataka.",
          "Do not need any permission if the village agrees.",
        ],
        answer: 1,
        explain: "Scale and whether you block a river change the impact completely.",
      },
      {
        q: "Who else has a claim on canal water?",
        options: [
          "Nobody, once a turbine is proposed.",
          "Tail-end fields and the irrigation department.",
          "Only the turbine supplier.",
          "Only the electricity board.",
        ],
        answer: 1,
        explain: "Irrigation water has existing users. Consent is part of the project.",
      },
      {
        q: "Hydropower avoids fuel burning. What can it still harm?",
        options: [
          "Nothing, because there is no chimney.",
          "Forests, villages, fish, and downstream flow, depending on the design.",
          "Only the inverter warranty.",
          "The solar resource.",
        ],
        answer: 1,
        explain: "No chimney is not the same as no impact.",
      },
    ],
  },
  {
    id: "quiz-biomass",
    category: "Biomass Energy",
    level: "Beginner",
    title: "Biomass basics",
    questions: [
      {
        q: "A household biogas plant is mainly for…",
        options: [
          "Replacing a power station.",
          "Turning wet waste into cooking gas and slurry.",
          "Burning plastic safely.",
          "Cooling the house.",
        ],
        answer: 1,
        explain: "Domestic and community digesters are cooking-gas plants first. Plastic does not belong in them.",
      },
      {
        q: "Why is burning crop residue in the field not a biomass project?",
        options: [
          "Because smoke without a boiler or a digester is just pollution.",
          "Because residue cannot burn.",
          "Because the government has banned all agricultural residue.",
          "Because it produces too much electricity.",
        ],
        answer: 0,
        explain: "A plant controls the fuel and the exhaust. A field fire does neither.",
      },
      {
        q: "Bagasse used by sugar mills is…",
        options: [
          "Coal dust.",
          "The fibrous residue after cane is crushed.",
          "A type of solar panel.",
          "Imported wood pellets only.",
        ],
        answer: 1,
        explain: "Mills already have this fuel on site during the crushing season.",
      },
      {
        q: "What happens if a digester is designed on festival waste volumes?",
        options: [
          "It runs perfectly all year.",
          "It is oversized and underfed on ordinary days.",
          "It produces petrol.",
          "It removes the need to sort plastic.",
        ],
        answer: 1,
        explain: "Size the plant for a normal day’s reliable waste.",
      },
    ],
  },
  {
    id: "quiz-geo",
    category: "Geothermal Energy",
    level: "Beginner",
    title: "Geothermal basics",
    questions: [
      {
        q: "For most communities in Karnataka, geothermal electricity is…",
        options: [
          "The fastest way to cut a house bill.",
          "Not a practical local option today.",
          "Required before you can install solar.",
          "Available under PM Surya Ghar.",
        ],
        answer: 1,
        explain: "The geology is not there as a household resource. Solar, conservation, wind in windy districts, and careful biomass are the practical list.",
      },
      {
        q: "A credible geothermal proposal should name…",
        options: [
          "Only a slogan about mother earth.",
          "The field, the measured temperature and flow, and who measured them.",
          "The colour of the company logo.",
          "A rooftop area in square feet.",
        ],
        answer: 1,
        explain: "Without measurements it is not a resource, it is a sentence.",
      },
      {
        q: "Ground-source heat pumps are uncommon in Indian homes because…",
        options: [
          "They are banned.",
          "Drilling cost and the way our buildings are cooled make them a poor fit today.",
          "They need a wind turbine each.",
          "They work only below freezing.",
        ],
        answer: 1,
        explain: "They are a real technology elsewhere and a rare, expensive one here.",
      },
      {
        q: "Spent geothermal water should be…",
        options: [
          "Ignored.",
          "Planned for, often by putting it back underground.",
          "Mixed into the drinking supply by default.",
          "Sold as diesel.",
        ],
        answer: 1,
        explain: "Water chemistry and reinjection are part of the environmental case.",
      },
    ],
  },
  {
    id: "quiz-save",
    category: "Energy Conservation",
    level: "Beginner",
    title: "Conservation basics",
    questions: [
      {
        q: "Which load is worth chasing first on a typical bill?",
        options: [
          "A 9 W LED left on for an hour.",
          "Water heating, cooling, pumping, and an old refrigerator.",
          "The doorbell.",
          "A phone charger.",
        ],
        answer: 1,
        explain: "Start with the large watts that run for many hours. The LED still matters, but it is not the bill.",
      },
      {
        q: "Why audit the meter before buying solar?",
        options: [
          "So the system is sized to real use, not to a sales script.",
          "Because panels do not work without a handwritten audit.",
          "Because ESCOMs refuse connections otherwise.",
          "So you can skip the inverter.",
        ],
        answer: 0,
        explain: "Conservation can shrink the system you need. The audit tells you your units.",
      },
      {
        q: "An hour of a 2,000 W heater uses about…",
        options: ["0.02 units", "2 units", "200 units", "2,000 units"],
        answer: 1,
        explain: "Units are kilowatt-hours. 2 kW for 1 hour is 2 units.",
      },
      {
        q: "Conservation and rooftop solar…",
        options: [
          "Cannot be done in the same house.",
          "Work together: waste less, then size the roof.",
          "Are both banned under Gruha Jyothi.",
          "Replace the need for an electricity connection.",
        ],
        answer: 1,
        explain: "The cheapest unit is the one you do not use. The next cheapest clean unit may be on the roof.",
      },
    ],
  },
];

export const LEARNING_FAQS = [
  {
    q: "Do I need an engineering degree to use this section?",
    a: "No. Beginner lessons are written for households and panchayat members. Advanced lessons go one step further into the numbers, still without specialist maths.",
  },
  {
    q: "Are the video sessions real recordings?",
    a: "No media host is connected. Each session is a guided reading you can mark as complete. Official scheme pages are linked where a government site explains the topic.",
  },
  {
    q: "Do quiz scores affect a subsidy?",
    a: "No. Scores stay in this browser so you can see what to reread. They have no standing with an ESCOM or a ministry.",
  },
];

export const SESSIONS = [
  {
    id: "session-read-a-bill",
    category: "Energy Conservation",
    title: "Read an electricity bill before you buy anything",
    minutes: 12,
    steps: [
      "Find units consumed, not only the rupee total.",
      "Note the ESCOM and the consumer number. That number is what scheme portals ask for.",
      "See whether a state waiver such as Gruha Jyothi is already printed.",
      "Compare two months. A wedding, a guest month, or a stuck pump will show up.",
    ],
  },
  {
    id: "session-roof",
    category: "Solar Energy",
    title: "Walk the roof with a critical eye",
    minutes: 15,
    steps: [
      "Look for shade at 9 a.m., noon, and 3 p.m., not only at the time of the vendor’s visit.",
      "Find the water tanks, vents, and the path a person needs for cleaning.",
      "Note cracks and the last time the terrace was waterproofed. Panels should not seal a leaking roof in place.",
      "If the roof is shared, stop and talk to the association before measuring.",
    ],
  },
  {
    id: "session-scheme",
    category: "Solar Energy",
    title: "Which government desk is yours?",
    minutes: 10,
    steps: [
      "A house bill points to PM Surya Ghar and your ESCOM.",
      "An irrigation pump points to PM-KUSUM, if that component is open.",
      "A multi-megawatt idea points to KREDL and a grid study, not to a household portal.",
      "When someone offers a ‘special quota’, ask for the notice on the official site.",
    ],
  },
];
