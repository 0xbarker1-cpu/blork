export const company = {
  founded: "12 March 2020",
  foundedShort: "2020",
  headquarters: "Wilmington, Delaware",
  ownership:
    "Privately held. The founders retain control. In February 2024, Calder & Wren Capital, a Wilmington family office, took a minority growth stake.",
};

export const stats = [
  {
    value: 14.8,
    decimals: 1,
    unit: "million barrels",
    label: "Crude and refined products supplied in 2025",
  },
  {
    value: 92,
    decimals: 0,
    unit: "Bcf",
    label: "Natural gas scheduled in 2025",
  },
  {
    value: 2910,
    decimals: 0,
    unit: "units",
    label: "Chassis, tank chassis, and tank trailers under management",
  },
  {
    value: 14,
    decimals: 0,
    unit: "countries",
    label: "Markets where Blork arranged supply or equipment in 2025",
  },
] as const;

export const proofLine = [
  { k: "186", v: "employees" },
  { k: "310", v: "active counterparties" },
  { k: "5", v: "offices" },
  { k: "2020", v: "founded in Delaware" },
] as const;

export const ticker = [
  "ULSD",
  "Heating oil",
  "CBOB",
  "RBOB",
  "Jet A",
  "Natural gas",
  "WTI Midland",
  "LLS",
  "Mars",
  "Bitumen",
  "Base oils",
  "Container chassis",
  "Tank chassis",
  "Tank trailers",
] as const;

export const services = [
  {
    index: "01",
    href: "/products#crude",
    title: "Crude oil",
    text: "Selective physical grades on the US Gulf — WTI Midland, LLS, Mars, HLS — in parcels a refiner or blender can actually receive.",
  },
  {
    index: "02",
    href: "/products#gas",
    title: "Natural gas",
    text: "Physical US gas with a scheduler on the path. Firm and interruptible transport on Transco, Texas Eastern, and Tennessee.",
  },
  {
    index: "03",
    href: "/products#refined",
    title: "Refined products",
    text: "Diesel, gasoline, jet fuel, lubricants, and seasonal asphalt and bitumen. The book the company was built to run.",
  },
  {
    index: "04",
    href: "/products#chassis",
    title: "Chassis and equipment",
    text: "Intermodal container chassis, tank chassis, and tank trailers. Leased, pooled, or sold after a written inspection.",
  },
] as const;

export const cargoSteps = [
  {
    index: "01",
    title: "Credit before cargo",
    text: "The counterparty is identified, screened, and given a limit. Sanctions, ownership, and insurance sit in the file before a barrel, a molecule, or a chassis is promised. Sofia Alvarez’s group in Stamford writes the limit. The desk does not invent one on a Friday.",
  },
  {
    index: "02",
    title: "One nomination sheet",
    text: "Grade or unit type, window, inspector, terminal or yard, and the person who owns the exception. The buyer sees the same sheet the scheduler sees. If the window moves, the sheet moves the same hour, not the next morning.",
  },
  {
    index: "03",
    title: "Movement, with a clock on it",
    text: "Barge, pipeline, rack, rail, or a chassis out of a pool. Laytime is counted in daylight. Independent inspection at load and discharge on cargoes. A unit with an open out-of-service defect does not leave the yard, including when someone important is waiting.",
  },
  {
    index: "04",
    title: "The file closes in the open",
    text: "Certificate of quality or inspection, title document or pipeline ticket, and an invoice that matches those figures. If something slipped, the call comes from our desk before it comes from the gate. Then credit can find the file without a search party.",
  },
] as const;

export const values = [
  {
    title: "A name on the cargo",
    text: "Every deal has a trader and a scheduler. Not a queue, and not a shared inbox that nobody owns after 5.",
  },
  {
    title: "Paper you can finish",
    text: "Contracts a credit analyst can read in one sitting. If a clause only works because it is obscure, it does not belong on our form.",
  },
  {
    title: "Safety is a commercial term",
    text: "A lift that is not safe is not a lift. Stop-work authority sits with every employee and contractor, and using it is not a career event.",
  },
  {
    title: "Bad news travels first from us",
    text: "If the barrel, the molecule, or the chassis is not where we said it would be, the desk calls before the receiver does. That rule is older than the logo.",
  },
  {
    title: "Risk we can explain before lunch",
    text: "We do not warehouse price length, freight, or credit we cannot describe to our lenders in plain sentences. The mandate is written. The morning meeting uses it.",
  },
] as const;

export const leadership = [
  {
    name: "Elena M. Voss",
    initials: "EV",
    role: "Co-Founder and Chief Executive Officer",
    location: "Wilmington",
    bio: "Elena grew up between Oslo and Bergen County, New Jersey, and took an MSc in industrial economics at the Norwegian University of Science and Technology. She spent eleven years in Atlantic Basin distillates, the last four running a book from a Geneva house’s Stamford office. She incorporated Blork on 12 March 2020 and still marks the distillates book. The risk committee meets in her office at 7:40 on trading mornings.",
  },
  {
    name: "Marcus J. Chen",
    initials: "MC",
    role: "Co-Founder and Chief Operating Officer",
    location: "Wilmington",
    bio: "Marcus started as a diesel mechanic in New Castle, then a dispatcher, then owner of Chen Chassis & Tank. At formation he contributed 410 chassis and 62 tank trailers and the yard that maintained them. He sets the equipment standard: if a unit has an open out-of-service defect, it does not leave, including when a customer is waiting. He studied diesel technology at Delaware Technical Community College.",
  },
  {
    name: "Priya Nair",
    initials: "PN",
    role: "Chief Commercial Officer, Oil and Products",
    location: "Houston",
    bio: "Priya joined in April 2021 from a Singapore products desk. She opened the Houston office with two schedulers and a borrowed conference room on Main Street. Her book is US Gulf gasoline, jet, and the Atlantic clean-products arbitrage run with the Rotterdam liaison. She trained as a chemical engineer at the National University of Singapore. She will pass on a cargo that only works if the inspection is optimistic.",
  },
  {
    name: "James Okonkwo",
    initials: "JO",
    role: "Head of Natural Gas",
    location: "Houston",
    bio: "James joined in February 2022 after years as a pipeline scheduler and then a physical gas trader on the Gulf Coast and in the Northeast. He holds a petroleum engineering degree from the University of Port Harcourt and an MBA from Rice. The gas desk schedules firm and interruptible transport and does not take speculative storage length beyond the third-party capacity named in the risk mandate.",
  },
  {
    name: "Sofia Alvarez",
    initials: "SA",
    role: "Chief Financial Officer",
    location: "Stamford",
    bio: "Sofia joined in September 2021 from a New York bank’s commodity trade-finance group, where she covered middle-market energy borrowers. She writes counterparty limits, the borrowing-base reports, and the rule that an invoice which does not match the inspector does not go out. She studied economics at Universidad de los Andes and finance at Boston College. Credit sits in Stamford so it is not on the trading floor. That is deliberate.",
  },
  {
    name: "David Lang",
    initials: "DL",
    role: "Vice President, Health, Safety and Environment",
    location: "Houston",
    bio: "David joined in June 2022 after twenty years in marine terminal operations on the Delaware River and the Houston Ship Channel. Stop-work reports come to him and to the chief executive, not to the commercial desk that owns the cargo. He holds a NEBOSH certificate. He would rather lose a laytime claim than explain a spill, and he has said so in the Monday meeting more than once.",
  },
  {
    name: "Hannah Berg",
    initials: "HB",
    role: "General Counsel and Chief Compliance Officer",
    location: "Wilmington",
    bio: "Hannah joined in January 2023 from a mid-Atlantic products terminal group. She owns sanctions screening, know-your-counterparty files, and the contract templates. She took her law degree at the University of Pennsylvania. A true sanctions match is a decline, written down, and she has declined cargoes the desk liked. Gifts over one hundred dollars need her approval.",
  },
] as const;

export const timeline = [
  {
    date: "12 Mar 2020",
    title: "Incorporated in Delaware",
    text: "Elena Voss and Marcus Chen form Blork Trading Company LLC. The following week, the first ULSD delivery moves into a third-party terminal on the Delaware River. The company is two people and a phone that they answer.",
  },
  {
    date: "Aug 2020",
    title: "The fleet comes inside",
    text: "Chen Chassis & Tank is contributed. The opening fleet is 410 chassis and 62 tank trailers, maintained at the New Castle yard. Equipment is not a side business. It is half the reason the company exists.",
  },
  {
    date: "Jan 2021",
    title: "Gasoline book opens",
    text: "First CBOB sale to a Pennsylvania distributor. The products desk is no longer only distillates, and the contract form gets a gasoline schedule that credit can read.",
  },
  {
    date: "Apr 2021",
    title: "Houston office",
    text: "Priya Nair joins as the commercial lead for oil and products and opens the Houston office at 609 Main Street. Two schedulers. One conference room. A gasoline and jet book with Gulf Coast hours.",
  },
  {
    date: "Jun 2021",
    title: "Jet fuel, with a named buyer",
    text: "Supply agreement with Harborline Aviation Services covering three regional fixed-base operators. Into-plane coordination is written into the nomination, not promised from the apron.",
  },
  {
    date: "Sep 2021",
    title: "Credit gets its own room",
    text: "Sofia Alvarez joins and writes the credit policy down: no open credit without a file, and no invoice that disagrees with the inspector. The group sits in Stamford.",
  },
  {
    date: "Nov 2021",
    title: "Renewable components, labeled as themselves",
    text: "A small desk begins supplying renewable diesel and biodiesel components only when the producer’s sustainability documentation travels with the product. Conventional diesel is never relabeled.",
  },
  {
    date: "Feb 2022",
    title: "Natural gas desk",
    text: "James Okonkwo joins. First firm transport is retained on Transcontinental Gas Pipe Line and Texas Eastern. Tennessee is added as the book’s Northeast coverage requires it.",
  },
  {
    date: "Jun 2022",
    title: "HSE is not a footnote",
    text: "David Lang joins. Stop-work authority is written, and an oil-spill response organization is placed under contract for marine nominations Blork controls. Drills go on the calendar.",
  },
  {
    date: "Sep 2022",
    title: "Rotterdam liaison",
    text: "Two people and a modest clean-products storage position. The Atlantic diesel arbitrage gets a local pair of eyes. There is no trading floor and no appetite for one.",
  },
  {
    date: "Jan 2023",
    title: "Compliance leaves the spreadsheet",
    text: "Hannah Berg joins as general counsel and chief compliance officer. Sanctions screening and know-your-counterparty move to a logged workflow with an annual refresh, sooner if ownership changes.",
  },
  {
    date: "Mar 2023",
    title: "Bitumen season",
    text: "A seasonal asphalt and bitumen program starts with paving contractors in Pennsylvania, New Jersey, Virginia, and North Carolina. The book runs roughly March through November and then stops, on purpose.",
  },
  {
    date: "Oct 2023",
    title: "Fleet passes 1,500 units",
    text: "A pool agreement with Palisade Intermodal covers two New Jersey ramps. Chassis interchange gets a written standard instead of a handshake at the gate.",
  },
  {
    date: "Feb 2024",
    title: "Minority growth capital",
    text: "Calder & Wren Capital, a Wilmington family office, takes a minority stake. The founders keep control. The compliance manual is reissued in the same quarter, because the capital is not an excuse to skip the file.",
  },
  {
    date: "Jul 2024",
    title: "Singapore representative",
    text: "A one-person office at Raffles Place for East-of-Suez gasoil and base-oil sourcing, with counsel on retainer. No book is run from Singapore. Sourcing is not the same thing as a second headquarters.",
  },
  {
    date: "Jan 2025",
    title: "Management systems certified",
    text: "Quality, environmental, and occupational health and safety management systems are certified to ISO 9001:2015, ISO 14001:2015, and ISO 45001:2018. The certificates are part of this fictional house, and the site says so.",
  },
  {
    date: "Jun 2025",
    title: "A full paving season",
    text: "420,000 short tons of bitumen supplied across the Mid-Atlantic and Southeast program. The constraint, as usual, was terminal timing and trucking, not a slogan about scale.",
  },
  {
    date: "Nov 2025",
    title: "The last full year, counted",
    text: "14.8 million barrels of crude and refined products supplied. 92 billion cubic feet of natural gas scheduled. The equipment fleet stands at 2,840 units at year end.",
  },
  {
    date: "Mar 2026",
    title: "Terminal access, named",
    text: "Reserved third-party tankage on the Houston Ship Channel, the Delaware River, and the small Rotterdam position is offered to counterparties as a named slot. Blork still does not own a terminal.",
  },
  {
    date: "Nov 2026",
    title: "Where the house stands",
    text: "186 people. About 2,910 units under management. Through October, 12.4 million barrels supplied and 78 Bcf of gas scheduled. A renewable-diesel pilot is running in the yard tractors at New Castle. The Monday meeting has not become a town hall.",
  },
] as const;

export const offices = [
  {
    city: "Wilmington",
    role: "Headquarters",
    lines: ["1201 N Market Street, Suite 1840", "Wilmington, Delaware 19801", "United States"],
    note: "Management, distillates, credit policy, and compliance. The risk committee meets here.",
  },
  {
    city: "New Castle",
    role: "Equipment yard",
    lines: ["800 Churchmans Road", "New Castle, Delaware 19720", "United States"],
    note: "Chassis and tank-trailer maintenance. Dispatch from 06:00 Eastern. The bay can stop a unit the desk has promised.",
  },
  {
    city: "Houston",
    role: "Gulf Coast desk",
    lines: ["609 Main Street, Suite 2450", "Houston, Texas 77002", "United States"],
    note: "Crude, gasoline, jet, natural gas scheduling, and HSE field coverage.",
  },
  {
    city: "Stamford",
    role: "Northeast commercial and credit",
    lines: ["1 Landmark Square, Suite 720", "Stamford, Connecticut 06901", "United States"],
    note: "Northeast buyers and the credit group. Far enough from the trading floor to say no.",
  },
  {
    city: "Rotterdam",
    role: "Atlantic liaison",
    lines: ["Weena 290", "3012 NJ Rotterdam", "The Netherlands"],
    note: "Two people, a clean-products storage position, and the diesel arbitrage. Not a second trading floor.",
  },
  {
    city: "Singapore",
    role: "Sourcing representative",
    lines: ["9 Raffles Place, #24-01", "Singapore 048619"],
    note: "East-of-Suez gasoil and base-oil sourcing. One employee. No local book.",
  },
] as const;

export const markets = [
  {
    region: "United States",
    text: "The core book. Gulf Coast, Mid-Atlantic, Northeast, Southeast, and a selective Midwest via pipeline and rail. Chassis pools on the East Coast, the Gulf, Savannah, and Joliet.",
  },
  {
    region: "Canada",
    text: "Clean products into Ontario through counterparties. We do not run a Canadian chassis fleet and do not imply that we do.",
  },
  {
    region: "Mexico",
    text: "Spot gasoline components and diesel. Screened, limited, and not a storage story.",
  },
  {
    region: "The Bahamas, Jamaica, Trinidad and Tobago",
    text: "Bunker and inland diesel with local receivers. We do not operate a Caribbean retail brand.",
  },
  {
    region: "Brazil and Colombia",
    text: "Occasional clean-product parcels, and only when the freight and the credit file both survive a second reading.",
  },
  {
    region: "The Netherlands",
    text: "Rotterdam storage and the Atlantic diesel arbitrage. The liaison is sized to the position, not to a map of Europe.",
  },
  {
    region: "United Kingdom and Norway",
    text: "North Sea gasoil when the structure pays. Not a standing book, and not a London office.",
  },
  {
    region: "Nigeria",
    text: "Limited clean-product offtake. Sanctions screening is a condition, not a step we skip because a window is short.",
  },
  {
    region: "Singapore",
    text: "Sourcing for East-of-Suez gasoil and base oils. The representative does not run risk.",
  },
  {
    region: "United Arab Emirates",
    text: "Coordination of third-party storage. A logistics point, not a demand center we claim to own.",
  },
] as const;

export const testimonials = [
  {
    quote:
      "We moved our winter ULSD program to Blork in 2022 because a person picked up on a Sunday. Three seasons later the contracts are still short enough for our credit committee, and the invoice still matches the inspector.",
    name: "Helen Park",
    title: "Vice President, Supply",
    company: "Field & Mason Distributors",
    place: "Allentown, Pennsylvania",
  },
  {
    quote:
      "Jet fuel is unforgiving of a vague ETA. Blork gives us a nomination, an inspector, and a person to call when the weather moves the window. That is the whole requirement, and it is rarer than it should be.",
    name: "Andre Willems",
    title: "Director of Fuel",
    company: "Harborline Aviation Services",
    place: "Teterboro, New Jersey",
  },
  {
    quote:
      "Bitumen in July is a scheduling sport. They treated our paving calendar like a cargo book, which is exactly what it is. When a rack slipped, their scheduler called before our foreman did.",
    name: "Ruth Okada",
    title: "Chief Operating Officer",
    company: "Cinder & Line Paving",
    place: "Richmond, Virginia",
  },
  {
    quote:
      "The chassis show up inspected. When one does not, the New Castle bay tells us before our driver is standing at the gate with a bad light. We have ended relationships over less.",
    name: "Luis Romero",
    title: "Equipment Director",
    company: "Palisade Intermodal",
    place: "Newark, New Jersey",
  },
] as const;

export const declines = [
  "We do not relabel conventional diesel, gasoline, or jet as a renewable or low-carbon product.",
  "We do not extend open credit without a file, a limit, and a person in Stamford who signed it.",
  "We do not trip-lease a chassis or trailer we have not inspected.",
  "We do not load a trailer with a product it is not certified to carry.",
  "We do not warehouse flat-price length, freight, or credit outside the written risk mandate.",
  "We do not pay facilitation payments, and gifts over one hundred dollars need compliance approval.",
] as const;

export const logisticsModes = [
  {
    title: "Water",
    text: "Barge and vessel nominations on the US Gulf and the Delaware River. Laytime is counted. Independent inspection at load and discharge on cargoes. An oil-spill response organization is under contract for marine nominations we control.",
  },
  {
    title: "Pipeline",
    text: "Refined-product movements where Blork is the shipper, and physical gas on Transco, Texas Eastern, and Tennessee. If the path is not scheduled, it is not a sale. James Okonkwo’s desk will not describe it as one.",
  },
  {
    title: "Rack",
    text: "Truck-rack liftings at third-party terminals against a Blork nomination. We do not own racks. The terminal’s rules govern the lift, and our nomination has to respect them before the truck is called.",
  },
  {
    title: "Rail",
    text: "Manifest and unit-train coordination for bitumen and base oils into inland terminals. We are not a railroad. We are the shipper who has already argued with the calendar.",
  },
  {
    title: "Equipment",
    text: "Chassis and tank-trailer dispatch, interchange, and maintenance. Owned road tractors carry GPS. Pooled units are tracked by interchange records. The New Castle bay owns the exception list.",
  },
] as const;

export const locations = [
  { place: "Houston Ship Channel", kind: "Reserved tankage", detail: "Gasoline and distillates in third-party tanks. A named slot, not a favor." },
  { place: "St. James corridor, Louisiana", kind: "Occasional parcels", detail: "Crude and distillate stems when the book has a receiver." },
  { place: "Delaware River", kind: "Products and bitumen", detail: "Distillates, bunker coordination, and seasonal bitumen staging through third-party terminals." },
  { place: "Rotterdam", kind: "Clean products", detail: "A small storage position tied to the Atlantic diesel arbitrage." },
  { place: "New Castle, Delaware", kind: "Yard and bay", detail: "Headquarters of the fleet. Maintenance, dispatch, and the parts cage." },
  { place: "Newark corridor, New Jersey", kind: "Chassis pool", detail: "Interchange with Palisade Intermodal at two ramps." },
  { place: "Houston", kind: "Equipment depot", detail: "Gulf Coast chassis and tank-chassis pool, separate from the trading office." },
  { place: "Savannah", kind: "Chassis pool", detail: "Southeast interchange for container chassis." },
  { place: "Joliet, Illinois", kind: "Ramp pool", detail: "Inland intermodal chassis for a short list of ramp operators." },
] as const;

export const hsePoints = [
  {
    title: "Stop-work, without a commercial penalty",
    text: "Every employee and contractor can stop a job. The report goes to David Lang and to Elena Voss, not only to the desk that owns the margin. Using the authority is recorded. Retaliation for using it is a firing offense.",
  },
  {
    title: "Contractors are part of the system",
    text: "Trucking, barges, inspection companies, and bay contractors are prequalified. A new carrier does not receive a nomination because someone met them at a conference.",
  },
  {
    title: "Spill response is contracted before the voyage",
    text: "Marine nominations we control sit under an oil-spill response organization agreement. Tabletop drills run twice a year. The latest was a Delaware River scenario in September 2026.",
  },
  {
    title: "The safety data sheet travels with the cargo",
    text: "Product stewardship is not a portal login we send after discharge. The document moves with the nomination. If we cannot identify the product properly, we do not ship it.",
  },
  {
    title: "Incidents, including the small ones",
    text: "Reporting is due within 24 hours, near misses included. In 2025 Blork recorded zero lost-time injuries and one recordable: a hand laceration in the New Castle bay in March, with a return to full duty in four days. No DOT-reportable vehicle accidents that year. Through October 2026: zero lost-time and zero recordable.",
  },
] as const;

export const compliancePoints = [
  {
    title: "Know your counterparty",
    text: "A file before the first deal: ownership, principals, banking, insurance where it is relevant, and the product they actually handle. Refresh at least annually, and sooner if control changes.",
  },
  {
    title: "Sanctions",
    text: "Screened against the OFAC, United Kingdom, and European Union consolidated lists before the first transaction and at renewal. A true match is a decline, written down. A short shipping window is not an exception.",
  },
  {
    title: "Anti-bribery",
    text: "No facilitation payments. Gifts, meals, and entertainment over one hundred dollars need Hannah Berg’s approval. Counterparties are not asked to do anything our own people are forbidden to do.",
  },
  {
    title: "Measurement and money",
    text: "Cargo measurement follows recognized industry practice, including the API Manual of Petroleum Measurement Standards where it applies. Invoices match the inspector or the pipeline ticket. Credit can see the dispute.",
  },
] as const;

export const certifications = [
  {
    name: "ISO 9001:2015",
    detail: "Quality management system, certified January 2025. Fictional certificate of this fictional company.",
  },
  {
    name: "ISO 14001:2015",
    detail: "Environmental management system, certified January 2025. The scope is offices, yards, and the work we control — not the world’s production.",
  },
  {
    name: "ISO 45001:2018",
    detail: "Occupational health and safety management system, certified January 2025, covering employees and the contractor interface.",
  },
  {
    name: "Atlantic Basin Products Circle",
    detail: "Member since 2021. A fictional commercial circle of Atlantic products merchants. Not a regulator.",
  },
  {
    name: "Delaware River Energy Users Forum",
    detail: "Participant since 2020. A fictional regional forum. Useful in this story as a place schedulers compare terminal reality.",
  },
  {
    name: "North American Chassis Maintenance Protocol",
    detail: "Fleet participant since 2023. A fictional maintenance protocol our bays align to, alongside real FMCSA inspection rules.",
  },
] as const;

export const roles = [
  {
    id: "distillates",
    title: "Distillates Trader",
    place: "Wilmington, Delaware",
    team: "Commercial",
    reports: "Elena Voss",
    summary:
      "ULSD, heating oil, and a defined slice of jet into the Mid-Atlantic and Northeast. You hold a book inside a written risk mandate. You also pick up the phone on Sunday when the rack is the story.",
  },
  {
    id: "gas-scheduler",
    title: "Natural Gas Scheduler",
    place: "Houston, Texas",
    team: "Scheduling",
    reports: "James Okonkwo",
    summary:
      "NAESB cycles, primarily Transco and Texas Eastern, with Tennessee as the book requires. Night coverage is shared. If the path is not confirmed, you do not tell the trader that it is.",
  },
  {
    id: "credit",
    title: "Trade Credit Analyst",
    place: "Stamford, Connecticut",
    team: "Finance",
    reports: "Sofia Alvarez",
    summary:
      "Middle-market files: financials, insurance, sanctions refresh, and a limit recommendation with the reason written in sentences. You sit off the trading floor. That is the job, not a slight.",
  },
  {
    id: "fleet",
    title: "Chassis Fleet Supervisor",
    place: "New Castle, Delaware",
    team: "Equipment",
    reports: "Marcus Chen",
    summary:
      "The yard, the bays, and the pool agreements. FMCSA annuals do not slip. You can ground a unit a commercial manager has already promised, and you will be backed when you do.",
  },
  {
    id: "hse",
    title: "HSE Field Advisor",
    place: "Houston, Texas",
    team: "Health, safety, and environment",
    reports: "David Lang",
    summary:
      "Terminal interface, barge nominations, and contractor audits on the Gulf Coast. You do not report to the commercial desk you are auditing. Bring practical terminal time, not a slide about culture.",
  },
] as const;

export const quoteInterests = [
  { value: "crude", label: "Crude oil" },
  { value: "gas", label: "Natural gas" },
  { value: "distillates", label: "Diesel and heating oil" },
  { value: "gasoline", label: "Gasoline" },
  { value: "jet", label: "Jet fuel" },
  { value: "lubes", label: "Lubricants and base oils" },
  { value: "bitumen", label: "Asphalt and bitumen" },
  { value: "chassis", label: "Chassis and tank equipment" },
  { value: "other", label: "Something more specific" },
] as const;

export const story = [
  "In the first weeks of March 2020, Elena Voss was trying to place an ULSD cargo into a Delaware River terminal while truck racks tightened and buyers stopped answering. She was a distillates trader in a Geneva house’s Stamford office, which meant she had a book, a phone, and very little patience for a process that required six desks to move one barge.",
  "Marcus Chen was forty minutes south, in New Castle. He ran Chen Chassis & Tank: 410 chassis, 62 tank trailers, and a maintenance bay that still picked up. A scheduler who had used both of them introduced them on a Sunday night. A receiver in South Jersey needed product and a chassis under a tank container by Tuesday.",
  "The cargo moved. The invoice was plain. The chassis had been inspected before it was promised, which Marcus considered the minimum and Elena had learned not to assume. Neither of them liked how many favors a mid-sized buyer had to call in to get that outcome from the firms that were supposed to do it for a living.",
  "They incorporated Blork Trading Company LLC in Delaware on 12 March 2020. The name is the name of Elena’s grandfather’s workboat on the Oslofjord. The Blork was a short, heavy hull, never pretty, and rarely late. Marcus contributed the fleet. Elena contributed a small set of counterparties willing to try a new name, and a rule they still print inside the offer: if the barrel, the molecule, or the chassis is not where we said it would be, the desk calls before the receiver does.",
  "The company is not a supermajor and does not draft sentences that suggest otherwise. It is a physical merchant and an equipment supplier for people who need a named person, a clean contract, and a lift that can survive an audit. Headquarters stayed in Wilmington, close to the river, the rail, and the Mid-Atlantic products corridor. Houston came in 2021 because gasoline and gas do not keep Delaware hours. Stamford came because credit should not sit on the trading floor.",
] as const;

export const mission =
  "Supply oil, natural gas, refined products, and the chassis and tank equipment that carry them — on terms a mid-market counterparty can use, with an operation that can explain every barrel and every unit.";
