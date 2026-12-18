/* Hoang Tuan Minh · ePortfolio scripts: project data, modals, lightbox, flip cards, form, music */
const projects=[
{no:"01",ican:"I can plan capacity against demand.",
 code:"OMGT2199 Operations Management",title:"OnePack: new product manufacturing plan",
 meta:"Group of 5 · Hoang Tuan Minh with teammates · 24 August 2025 · 23.1/30 (DI)",
 summary:"Built the Excel models behind a new sports bag's plan, from a transportation LP and bill of materials down to weekly material orders.",
 m:[["VND 531.85M","six-month plan with a stable workforce"],["VND 196,240","material cost per bag across 14 BOM lines"]],
 chips:["Aggregate planning", "Master scheduling", "Material planning"],
 tools:["Transportation LP", "Bill of materials", "MPS", "MRP", "EOQ", "Excel"],
 challenge:"Plan production and materials for OnePack, a new multifunction sports bag forecast to sell 10,788 units in its first six months in Vietnam, with demand peaks at Christmas, Lunar New Year and the start of summer. The product was invented, so there was no sales history, no supplier list and no cost data: every number had to be researched and justified before any model could run.",
 why:"Manufacturing planning is the first of my three career doors. This project let me follow one plan all the way down, from a monthly output target to the day a roll of fabric has to be ordered, which is exactly the chain a planner works in.",
 role:"I built every Excel model behind the planning half of the report: the cost and capacity inputs, the transportation LP (cost matrix and capacity allocation matrix), the four trial plans, EOQ lot sizing, the bill of materials costing with suppliers, lead times and MOQs, the master schedule (with Do Thao Nguyen), the assembly time chart and the MRP. Dinh Hong Anh wrote up the BOM and assembly chart with me; other teammates covered product design, market research, the Kano model and House of Quality.",
 approach:["Costed every input first: regular time VND 38,783 and overtime VND 58,174 per bag from staff salaries, holding cost VND 4,863 per bag per month from warehouse rent, staff and utilities, plus backlog and subcontracting costs.","Ran a transportation linear programme across six months with a cost matrix and a capacity allocation matrix. The lowest-cost plan (VND 500.18M) swung sharply between regular time and overtime, which would mean hiring and laying off staff every month.","Tested four trial plans and chose a steady 2,100 units a month, with overtime to 2,400 in January and April and no subcontracting.","Set an EOQ lot size of 1,050 units and turned the monthly plan into a weekly master schedule with projected on-hand inventory and available-to-promise.","Costed a 14-line bill of materials with a local or imported supplier, lead time and MOQ for every component, then mapped a four-week assembly time chart with a 27-day cumulative lead time.","Ran MRP week by week, rounding each order up to the supplier's MOQ in whole rolls or boxes."],
 findings:["The chosen plan cost VND 531.85M, about 6% more than the LP optimum, but kept a stable team of ten and avoided monthly hiring and layoffs.","Materials came to VND 196,240 per bag, 43% of the selling price. The two imported items, PVC edge piping and mesh polyester, had nine-day lead times and had to be ordered two weeks ahead instead of one.","Supplier MOQs, not demand, decided many order sizes: Oxford fabric needed 1,134 m² but had to be bought as 3,040 m², four full MOQ lots.","Projected on-hand inventory stayed above 700 units, about two weeks of cover, and total MRP ordering cost was VND 57.85M."],
 rec:"Adopt the stable 2,100-unit plan with selective overtime, build stock in November, December and February ahead of the January and April peaks, and order long-lead imported materials one week earlier than local ones.",
 impact:"Delivered a complete, costed plan from aggregate output down to weekly material orders, with every planning table built in Excel.",
 hard:"We struggled to find credible input data, especially holding cost, for a product we invented, and mixed up warehouse types and labour costs. The lecturer called the forecast \"ok but not practical\". That comment changed how I work: I now test whether each input changes over time or depends on another indicator, and I run sensitivity before trusting a plan.", next: "Keep the habit this project forced on me: test every input before trusting a plan. On a real product, I would also ask suppliers for MOQ and lead-time quotes first, because those constraints shaped the orders more than demand did.",
 caps:[["Expert","Linked aggregate planning, MPS, BOM and MRP into one schedule."],["Digitally Adept","Built and linked the Excel transportation LP, BOM costing and MRP models."],["Adaptive","Turned critical feedback into a new habit of testing inputs."]],
 skills:["Transportation LP in Excel","Aggregate planning","Master scheduling","Bill of materials costing","Lot sizing with MOQs","Material requirements planning"],
 ev:[["assets/evidence/onepack-transport.jpg","Transportation model: cost matrix and capacity allocation (my Excel model) · Team 5 · 2025"],["assets/evidence/onepack-aggregate.jpg","Aggregate plan comparison and chosen plan (my section) · Team 5 · 2025"],["assets/evidence/onepack-mps.jpg","Weekly master production schedule with ATP (my model, with a teammate) · Team 5 · 2025"],["assets/evidence/onepack-tree.jpg","Product tree of the OnePack duffle bag · Team 5 · 2025"],["assets/evidence/onepack-bom.jpg","Bill of materials costing with suppliers, lead times and MOQs (my Excel model) · Team 5 · 2025"],["assets/evidence/onepack-assembly.jpg","Assembly time chart, 27-day cumulative lead time (my section) · Team 5 · 2025"],["assets/evidence/onepack-mrp.jpg","Material requirements planning tables (my section) · Team 5 · 2025"]]},
{no:"02",ican:"I can optimise under hard constraints.",
 code:"OMGT2277 Supply Chain Analytics",title:"Sourcing simulation (individual) and production optimisation (team)",
 meta:"A2 individual · Hoang Tuan Minh · 3 Sep 2026 · 83.5/100 (HD) · A3 group of 5 · 20 Sep 2026 · Dr Son Nguyen",
 summary:"Designed a 52-week sourcing simulation for an electronics manufacturer, then co-built an Excel Solver MILP for a burger chain's central kitchen.",
 m:[["5","sourcing policies compared over 12 months"],["VND 62.35M","optimal weekly kitchen plan, no emergency buys"]],
 chips:["Sourcing resilience", "Production optimisation", "Stress testing"],
 tools:["Excel Solver", "MILP", "Simulation", "Sensitivity analysis"],
 challenge:"A2: TEKNCO, a 120-person electronics manufacturer reliant on one US customer and China-based suppliers, had to decide how to secure a critical component. A3: GoodTime, a Hanoi burger chain, planned central-kitchen production by habit, causing waste, stockouts and emergency orders across four stores.",
 role:"A2: the whole proposal. A3: with one teammate, all data work: cleaning six months of POS data, formulating the MILP, setting constraints and scenarios, and running Solver and sensitivity analysis.",
 approach:["A2: designed a weekly simulation comparing five policies (keep the incumbent, qualified reserve, dual sourcing, triggered reserve, alternate as primary), with a 4-week buffer tested at 2 and 6 weeks, under MOQ, lead-time, inspection and test-capacity limits.","A3: built a mixed-integer model coordinating production, inventory, replenishment and deliveries for three perishable items."],
 findings:["A3: the optimal base plan cost VND 62.35M with no emergency purchases, but fixed batch sizes left 35.42 kg of waste.","Demand was the main risk: 75th-percentile demand raised cost by 28.46%, and beef hit its capacity at a 40% demand uplift."],
 rec:"A2: score every policy on feasibility, cost and ready-to-ship-in-full, then pilot the preferred one with monthly reviews. A3: adopt model-supported lean planning with demand and capacity triggers and a 10-week rollout.",
 impact:"Showed that the best plan is the one that survives stress, not the one with the lowest cost on paper.",
 hard:"A2: the hardest part was scoping, narrowing the question to one component and five policies so that a small manufacturer could actually run the model. A3: with hundreds of decision variables and dozens of constraints, one wrong constraint broke the model; we checked the file cell by cell and asked the lecturer before it solved correctly.", next: "Rebuild one of these models in Python so it can handle real datasets that are too large for Excel Solver.",
 fb:{"q": "The weekly state-transition simulation is explained in sufficient detail to implement … Stress scenarios, sensitivity testing and model verification form a coherent workflow.", "by": "Dr Son Nguyen · feedback on my individual proposal (A2), Supply Chain Analytics · 2026"},
 caps:[["Critically Engaged","Tested plans against stress scenarios instead of trusting one optimum."],["Digitally Adept","Built and debugged a large Solver model."]],
 skills:["MILP formulation","Simulation design","Sensitivity and scenario analysis"],
 ev:[["assets/evidence/sca-problem.jpg","TEKNCO sourcing decision problem · own figure · Hoang Tuan Minh · 2026"],["assets/evidence/sca-workflow.jpg","Analytical workflow for the sourcing policy comparison · own figure · Hoang Tuan Minh · 2026"],["assets/evidence/sca-milp.jpg","MILP daily schedule and cost objective (my modelling) · Group 04 · 2026"],["assets/evidence/sca-sensitivity.jpg","Weekly cost under demand uplift (my modelling) · Group 04 · 2026"],["assets/photos/sca-presentation.jpg","Presentation day with my team, Supply Chain Analytics · RMIT University Vietnam · 2026"]]},
{no:"03",ican:"I understand how cargo moves through ports, and what every leg costs.",
 code:"OMGT2279 Transportation & Freight Logistics",title:"The Ferntree Plan: landed cost and route redesign, Europe to Canada",
 meta:"Individual · Hoang Tuan Minh · 20 September 2024 · 83.5/100 (HD)",
 summary:"Compared DSV and ZIM for a Canadian machinery importer shipping LCL from Italy and Poland, then redesigned the weakest lane.",
 m:[["USD 2,104","landed cost, 25 days on the new Poland route (vs USD 2,361, 32 days)"],["≤ 7 days","DHL express option at USD 3.72–4.24/kg"]],
 chips:["Landed cost", "Route & carrier selection", "Incoterms risk"],
 tools:["Excel", "Landed-cost model", "Carrier benchmarking", "Risk mapping"],
 challenge:"Ferntree Equipment & Distribution, a forestry and farm machinery importer in Guelph, Canada, buys from Genoa and Naples (Italy) and Gdansk (Poland) under EXW terms, shipping CAD 84,000 LCL consignments through DSV and ZIM, with air freight as backup.",
 role:"Individual report: service comparison, risk analysis and a full logistics plan.",
 approach:["Built a leg-by-leg landed cost for every route: pre-carriage, origin and destination local charges (THC, B/L, VGM, AMS, CFS, D/O), ocean freight, rail to Toronto and 110% CIF insurance.","Compared transit time, transshipment points and carrier models (asset-based ZIM vs non-asset DSV).","Mapped national risks (Canadian rail strikes) and global risks (Red Sea diversions, conflict near Haifa, congestion at Hamburg and Genoa)."],
 findings:["From Italy, ZIM cost more (about USD 2,680–2,840 vs 2,190–2,250) but arrived 6–9 days sooner.","ZIM's Gdansk route ran through four transshipments via Koper and Haifa: about 14,000 km, USD 2,901 and up to 35 days.","EXW placed all export clearance, documentation and disruption risk on a small importer, and neither provider offered a contingency during the rail strike."],
 rec:"Use ZIM for Italian cargo; move from EXW to FCA; reroute Poland cargo Gdynia → Bremerhaven → Montreal → CN rail (USD 2,104, 25 days), booked through a forwarder on weekly MSC, Maersk or OOCL services; use DHL for urgent air shipments.",
 impact:"Turned a carrier comparison into a costed plan that is cheaper and a week faster on the weakest lane.",
 hard:"The hardest part was judging risk I could not see from Vietnam: road congestion, strike impacts, whether a line's ETA is reliable. I read operator forums and port updates to price those risks into the total cost. The lesson stayed with me: freight rate is only one line; landed cost is the real number.", next: "Compare real forwarder quotes on service and reliability as well as price, and add an implementation timeline, the two gaps my lecturer flagged.",
 fb:{"q": "The recommendations for selecting carriers and optimizing routes are logical and well-justified, especially the suggestion to shift to FCA terms to reduce risks and financial burdens.", "by": "Mr Vu Ngo · Lecturer, Transportation & Freight Logistics · feedback on the Ferntree report · 2024"},
 caps:[["Expert","Applied Incoterms, documentation and landed-cost methods to a real importer's lanes."],["Critically Engaged","Weighed cost against transit time, transshipment risk and geopolitical exposure instead of choosing the cheapest quote."]],
 skills:["Landed-cost modelling","Carrier and route benchmarking","Incoterms risk allocation"],
 ev:[["assets/evidence/ferntree-cost.jpg","Overall cost of ZIM's and DSV's routes · own analysis · Hoang Tuan Minh · 2024"],["assets/evidence/ferntree-leadtime.jpg","Lead time of ZIM's and DSV's services · own analysis · Hoang Tuan Minh · 2024"],["assets/evidence/ferntree-route.jpg","Proposed Gdynia–Bremerhaven–Montreal route and transit breakdown · Hoang Tuan Minh · 2024"]]},
{no:"04",ican:"I can design technology that keeps cargo visible, and under control.",
 code:"OMGT2267 Supply Chain Technologies",title:"IoT-enabled cold-chain containers for vaccine distribution",
 meta:"Individual · Hoang Tuan Minh · 1 December 2024 · 16.5/20 (HD) · plus team OMS plan, January 2025, 40.5/50 (HD)",
 summary:"Designed IoT reefer containers that technicians can adjust remotely, for the two riskiest legs of a vaccine cold chain.",
 m:[["USD 1.18M","capital plan for 100 smart containers"],["18 months","four-phase rollout, starting with a 10-container pilot"]],
 chips:["Cold chain", "IoT architecture", "Order management"],
 tools:["Sensor layout", "Phased roadmap", "CAPEX budget", "Cost–benefit · ROI"],
 challenge:"Biologics lose value fastest at two weak points: last-mile delivery to remote clinics and customs clearance, where a shipment can wait around 48 hours. Standard reefer containers run on preset temperature and humidity and cannot be adjusted in transit.",
 role:"Individual plan, including a self-designed one-page plan infographic, the sensor layout and the system framework.",
 approach:["Designed a four-layer IoT system: sensors (temperature, humidity, UV, GPS) → intelligent gateways (5G in cities, satellite in remote areas) → cloud dashboards → technician apps.","Gave technicians two-way control: alerts plus remote HVAC and humidity adjustment, not monitoring alone.","Limited deployment to the two riskiest flows (cross-border DC transfers and last mile to remote clinics) to keep costs proportionate."],
 findings:["Infrastructure-independent containers close the visibility gap exactly where trucks and warehouses lack cold-chain equipment.","Remote temperature adjustment during allowed periods can also cut container energy use by roughly a fifth to two fifths."],
 rec:"Roll out 50 large LD-3 and 50 small 30-litre IoT containers for a vaccine maker (Sanofi) in four phases over 18 months, starting with a 10-container pilot.",
 impact:"Moved the cold-chain problem from \"detect spoilage\" to \"prevent it in transit\", with a costed, phased plan (USD 1,177,250 capital expenditure).",
 hard:"The hardest part was the rationale: showing why this design differed from products already on the market. The answer was control, not data: containers that work without local infrastructure and that a technician can adjust remotely.", next: "Learn to read sensor and shipment data myself with SQL, so a design like this can be judged on evidence rather than on its architecture alone.",
 team:"Team extension: Thuyen Xua Foods digital transformation plan (OMGT2267 A3, group of 5, January 2025, 40.5/50, HD). I designed the order management system (OMS) architecture, features and deployment workflow, built the budget plan and contributed to the ROI. The plan targeted an 18% rise in fulfilment error rates and a supply chain only 60% integrated, with a cost–benefit ratio of 1.78 and ROI of 10.28% over an 18-month rollout.",
 caps:[["Digitally Adept","Designed an IoT architecture and an OMS integration plan."],["Ethical Citizens","Linked remote temperature control to lower energy use and less pharmaceutical waste."]],
 skills:["IoT and cloud architecture","Implementation roadmapping","Technology budgeting"],
 ev:[["assets/evidence/iot-infographic.jpg","One-page plan infographic · own design · Hoang Tuan Minh · 2024"],["assets/evidence/iot-sensor.jpg","Layout of sensors in an LD-3 reefer container · own diagram · Hoang Tuan Minh · 2024"],["assets/evidence/iot-framework.jpg","Four-layer IoT framework and workflow · Hoang Tuan Minh · 2024"],["assets/evidence/txf-oms-architecture.jpg","Multi-channel OMS architecture (my section) · Team 07, Thuyen Xua plan · 2025"],["assets/evidence/txf-cost-benefit.jpg","Cost–benefit analysis (budget plan, my section) · Team 07, Thuyen Xua plan · 2025"]]},
{no:"05",ican:"I can follow documents and money from order to payment.",
 code:"OMGT2197 Procurement Management & Global Sourcing",title:"Procurement strategy for Vietnamese micro-businesses",
 meta:"Group of 4 · Hoang Tuan Minh with teammates · April–May 2025 · Research article (A2): 24/30 (HD)",
 summary:"Mapped procure-to-pay in four micro-businesses from owner interviews, then built supplier evaluation frameworks each firm can afford to run.",
 m:[["4","businesses interviewed (boats, glass, stationery, tiles)"],["2","evaluation models matched to each firm's capacity"]],
 chips:["Procure-to-pay", "Supplier evaluation", "Sourcing strategy"],
 tools:["Kraljic matrix", "SAW", "BWM-TODIM", "Owner interviews", "Excel"],
 challenge:"Four micro-businesses (electric boats, aluminium and glass, stationery, tiles and sanitary ware) ran procurement on trust and owner judgement. None measured supplier performance after delivery, so quality decline and missed savings went unnoticed.",
 role:"Process comparison (A1, April 2025): purchase order approval, receiving and documents, settlement and performance measurement, barriers to circular economy, discussion and conclusion. Research article (A2, May 2025): abstract, Kraljic product categorisation, and the tailored framework for Hung-Vinh Aluminium and Glass.",
 approach:["Mapped each firm's procure-to-pay process from interviews, including three-way matching of invoice, PO and delivery note.","Classified each firm's key items on the Kraljic matrix to set the right sourcing strategy.","Built a Supplier Post-Purchase Performance Framework: a simple weighted-score model (SAW) for the smallest firm, and Best-Worst Method with TODIM for the others, in Excel templates."],
 findings:["Manufacturers ran more structured, partly digital processes; retailers relied on informal, owner-driven steps.","Three-way matching depended on one owner or accountant, a single point of failure.","No firm included circular-economy criteria in supplier selection."],
 rec:"Phase in modular cloud ERP; add supplier business-continuity criteria for single-sourced items; for Hung-Vinh, monitor suppliers from June to September, evaluate in October, then consolidate volume with top performers.",
 impact:"Replaced \"evaluate, negotiate, forget\" with a repeatable review protocol each firm can run in Excel.",
 hard:"I had to relearn some mathematics to build the scoring logic in Excel. The bigger lesson: a method only helps if the firm can afford to run it, so the framework had to fit each owner's time and skills.", next: "Test supplier-risk scoring in a purchasing or junior buyer role, starting with single-sourced items where one failure stops production.",
 caps:[["Critically Engaged","Compared four evaluation methods and matched each to a firm's capacity."],["Connected","Ran primary interviews with business owners."]],
 skills:["Procure-to-pay mapping","Supplier performance evaluation","Multi-criteria decision models"],
 ev:[["assets/evidence/proc-kraljic.jpg","Case company items on the Kraljic matrix (my section) · SGS-G9-T1 · 2025"],["assets/evidence/proc-template.jpg","Supplier rating scorecard template · SGS-G9-T1 · 2025"]]},
{no:"06",ican:"I can plan space and flow.",
 code:"OMGT2196 Warehouse & Distribution Channels",title:"Warehouse design: NomFurniture export warehouse",
 meta:"Group of 4 · Hoang Tuan Minh with teammates · 3 January 2026 · 83/100 (HD)",
 summary:"Designed an 11,000 m² export warehouse that serves both e-commerce cartons and B2B pallets, with AS/RS in reserve.",
 m:[["38,000","box capacity at 98.5% storage occupancy"],["75%","projected cut in travel time"]],
 chips:["Warehouse layout", "Rack & flow selection", "Capacity planning"],
 tools:["SketchUp", "ABC–XYZ", "AS/RS", "WMS put-away"],
 challenge:"NomFurniture, a craft-based oak furniture brand founded in 2023, needed an 11,000 m² export warehouse for its consoles and coffee tables, serving both small e-commerce orders and full B2B pallets.",
 role:"Warehouse design, flow selection, rack selection, 2D layout, 3D rendering, capacity calculation, inbound processes (pre-arrival, unloading and quality screening, sorting and put-away, storage) and part of the AI consultation.",
 approach:["Designed a U-shaped layout with separate inbound, outbound and cross-docking flows to cut cross-traffic.","Chose double-deep racking for dense, near-FIFO storage, cantilever racks for wooden panels in forward pick, and an AS/RS with e-shuttles in reserve for fewer errors and 24/7 operation.","Calculated capacity and aisle widths from equipment dimensions: 1.8 m shuttle aisles in reserve, 2.4 m forklift aisles in forward pick.","Wrote inbound procedures from advance shipping notice and driver check-in to quality screening, WMS-assigned put-away and storage."],
 findings:["The 5,850 m² building delivers a 38,000-box capacity at 98.5% storage occupancy.","The team projected a 75% reduction in travel time and 25% lower energy use and error rates, for VND 126.6 billion in capital expenditure over a 48-week implementation."],
 rec:"Use electric reach trucks in reserve aisles, enforce ABC–XYZ zoning to isolate slow movers, restrict forward-pick eligibility, and rely fully on the WMS for FIFO and slotting.",
 impact:"Gave the client a layout it could walk through in 3D, with every rack, aisle and flow sized to the stated volume.",
 hard:"The warehouse had two personalities: small e-commerce cartons and full B2B pallets. Fitting both flows into one floor plan, while keeping walking distance short and forklifts turning as little as possible, taught me that layout is a trade-off between density, speed and safety. We added an AS/RS in reserve once we saw it could deliver density and fast, flexible retrieval at the same time.", next: "Add the details my lecturer flagged, such as equipment turning radius, fire protection class and humidity control, to every warehouse layout I draw.",
 fb:{"q": "Your slides demonstrate a professional and systematic approach to warehouse planning. … Defining a 600 mm clearance based on SKU size plus padding demonstrates an understanding of the cube concept in warehousing.", "by": "Dr Nichapa Phraknoi · feedback to the team, Warehouse & Distribution Channels · 2026"},
 caps:[["Expert","Applied rack selection, slotting (ABC–XYZ, golden zone) and inventory logic to a real brand."],["Digitally Adept","Built the 2D and 3D layout in SketchUp and designed AS/RS and WMS-driven put-away."]],
 skills:["Warehouse layout design","Rack and automation selection","Capacity planning"],
 ev:[["assets/evidence/nom-3d.jpg","3D rendering of the NomFurniture warehouse · own work · Hoang Tuan Minh · 2026"],["assets/evidence/nom-2d-layout.jpg","Warehouse 2D layout and area table · own work · Hoang Tuan Minh · 2026"],["assets/evidence/nom-asrs.jpg","AS/RS dimensions and storage/retrieval paths · own work · Hoang Tuan Minh · 2026"]]},
{no:"07",ican:"I can test a business model against its own data.",
 code:"BAFI3250 Cryptofinance & Cryptocurrency",title:"Aave: DeFi lending business model and on-chain valuation",
 meta:"Individual · Hoang Tuan Minh · 23 April 2026 · 78/100 (DI) · Dr Huy Ho",
 summary:"Evaluated whether Aave's pooled-liquidity lending model fixes the problems of early DeFi lending, then tested its token valuation against real usage from Q1 2023 to Q4 2025.",
 m:[["+755%","Aave total value locked, USD 6.9B to 59B (Q1 2023–Q4 2025)"],["65 → 18","NVT ratio: valuation moving from speculation to earnings"]],
 why:"Aave lends against crypto and stablecoins with no bank in the middle. That made it a clean test of whether code can replace the credit intermediary, and whether the token's value comes from that usefulness.",
 chips:["DeFi lending", "Business model evaluation", "On-chain valuation"],
 tools:["TVL", "NVT", "MVRV", "TokenTerminal", "Dune", "TradingView"],
 challenge:"Early DeFi lending had three economic problems: lenders could not assess pseudonymous borrowers (information asymmetry), capital sat in separate pools (fragmented liquidity), and order-book matching was slow and expensive in gas fees. The question was whether Aave's design solves these, and whether the AAVE token's value is backed by real use of the protocol or by speculation.",
 role:"Individual report: economic problems, business model evaluation (logic, disruptive impact, viability, risks) and a financial evaluation built on three on-chain metrics.",
 approach:["Mapped each economic constraint to Aave's design response: pooled reserves for instant borrowing, overcollateralisation and liquidation thresholds instead of credit checks, a two-slope interest-rate model and a reserve factor.","Compared viability against centralised lenders and its closest peer, Compound: revenue, market share and non-performing loans.","Built quarterly datasets from TokenTerminal, TradingView and Dune and charted three metrics: TVL with market share (capital depth), NVT (market cap against protocol revenue, plus NVT per daily active user) and MVRV (price against holders' cost basis)."],
 findings:["TVL rose 755% while Aave kept about 51–60% of DeFi lending; Compound fell from 19.8% to about 3%.","NVT fell from about 65 in 2023 to about 18 by Q4 2025, and NVT per daily active user from 5.46 to 1.82: the valuation became increasingly backed by earnings and a broader user base.","MVRV averaged 0.73 in 2023 and 1.22 in 2025: an orderly repricing without entering the zone where holders sell heavily.","Risks remain: high-leverage eMode, oracle fragility, voting power concentrated in three wallets (58%), and lending limited to holders who already own crypto assets."],
 rec:"Aave is a conditionally bullish, utility-driven model. Its sustainability depends on managing leverage tail risk, stable governance and growing demand beyond crypto-native users.",
 impact:"Showed that a token's price can be checked against how much the business is actually used, not only against market sentiment.",
 hard:"Standard NVT divides market value by on-chain transaction volume, which does not describe a lending protocol, so I adapted it to protocol revenue and daily active users and explained why. The lecturer's feedback was to link the metrics more tightly to established theory and to combine the qualitative and quantitative evidence in the conclusion, a habit I now apply in my supply chain reports.", next: "Keep reading revenue and cash-flow metrics like these, so I can judge the financial side of any supply chain or sourcing decision.",
 caps:[["Critically Engaged","Adapted a valuation ratio when the standard version did not fit the business."],["Digitally Adept","Collected and charted on-chain data from TokenTerminal, TradingView and Dune."]],
 skills:["On-chain data analysis","Valuation ratios (TVL, NVT, MVRV)","Business model evaluation"],
 ev:[["assets/evidence/aave-tvl.jpg","Aave TVL and market share, Q1 2023–Q4 2025 · own chart built from TokenTerminal data · Hoang Tuan Minh · 2026"],["assets/evidence/aave-nvt.jpg","NVT ratio and annualised protocol revenue · own chart built from TokenTerminal data · Hoang Tuan Minh · 2026"],["assets/evidence/aave-mvrv.jpg","AAVE MVRV 2023–2025 · adapted from TradingView · Hoang Tuan Minh · 2026"],["assets/evidence/aave-metrics.jpg","What each metric says about the business model · own analysis · Hoang Tuan Minh · 2026"]]},
{no:"08",ican:"I can turn a trade-compliance problem into a business model.",
 code:"BAFI3250 Cryptofinance & Cryptocurrency",title:"VerdeGrid: blockchain green financing for Vietnamese manufacturers",
 meta:"Individual · Hoang Tuan Minh · 21 May 2026 · 76.5/100 (DI) · Dr Huy Ho",
 summary:"Proposed a blockchain model that uses sensor-verified emissions data to unlock green finance for Vietnamese exporters facing the EU carbon border tax (CBAM).",
 m:[["< 11%","Vietnamese firms with externally verified emissions data"],["US$2.16M","projected Year-3 revenue from about 175 facilities"]],
 why:"I thought along the value chain: a blockchain project should solve a practical problem for Vietnamese businesses, not just create another token to trade. Blockchain's core idea is replacing trust in middlemen, and green finance is exactly where lenders cannot yet trust a manufacturer's own emissions data.",
 chips:["EU CBAM", "Green finance", "Business model design"],
 tools:["DePIN · IoT", "Polygon PoS", "Token design", "Hofstede"],
 challenge:"From January 2026, EU importers pay CBAM charges on carbon-heavy goods, and exporters without verified emissions data fall back on costly default values. Fewer than 11% of Vietnamese firms have externally verified emissions records; by 2030 Vietnamese steel on EU default values may carry about €336 per tonne in carbon costs against €274 for Thai competitors. Vietnam needs about US$184 billion in private decarbonisation finance by 2040, yet green capital does not reach steel, cement and aluminium makers because banks cannot price a cleaner producer without verified data.",
 role:"Individual business proposal: problem and root-cause analysis, solution benchmarking, blockchain selection, operating model, customer segments, revenue model, token design and regional adoption analysis.",
 approach:["Benchmarked existing solutions and their gaps: carbon registries with slow, costly audits; first-generation blockchain carbon tokens that tokenised claims rather than verified emissions; multilateral green lending; carbon-accounting software without physical verification.","Designed three linked layers: IoT sensors verify factory emissions; verified reductions become Green Performance Certificates used as collateral; a liquidity pool releases capital in tranches as decarbonisation milestones are met.","Chose Polygon PoS over Ethereum and Solana for 2,000+ facilities reporting every 15 minutes, comparing throughput, gas cost, tooling and green-data precedent.","Built the revenue model (US$6,000 and US$8,000 yearly plans, 1–1.5% origination fees, yield spreads, data licensing) and the $VEGD token cycle (verification rewards, staking for access, slashing on breached milestones, a revenue-funded buyback), then assessed SDGs, taxation and cultural risk.","Applied an industry talk on tokenisation and smart-contract risk to the collateral design and its safeguards."],
 findings:["The plans undercut traditional verification (US$15,000+ a year) and bank origination fees (4–5%).","By Year 3, lenders and capital providers would contribute about 37% of revenue and data licensing about 9%, so the model does not rely on manufacturers alone.","Key risks: sensor deployment cost, unclear legal status of green tokens, untested appetite for emerging-market industrial assets, and aligning CBAM and Vietnam ETS methodologies."],
 rec:"Start with CBAM-exposed steel, cement and aluminium exporters, then grow with the EU's planned extension to downstream products in 2028, the UK CBAM from 2027 and Vietnam's emissions trading scheme.",
 impact:"Connected export compliance, the side of trade I study, with finance: verified operating data becomes something a lender can price.",
 hard:"The lecturer's main feedback was that I needed a clearer case for why blockchain was necessary rather than a conventional database, and that the report ran over the 1,100-word limit. The lesson: argue why a technology is needed before describing how it works, and cut detail that does not support that argument.", next: "Start from the business problem and justify the technology afterwards, the clearer case my lecturer asked for.",
 caps:[["Digitally Adept","Designed an IoT-to-blockchain verification and financing architecture."],["Ethical Citizens","Linked climate compliance to fair access to finance for Vietnamese manufacturers."]],
 skills:["Business model design","Token economics","Trade regulation (CBAM, ETS)"],
 ev:[["assets/evidence/vg-model.jpg","VerdeGrid three-layer business model · own design · Hoang Tuan Minh · 2026"],["assets/evidence/vg-positioning.jpg","Market positioning against existing solutions · own design · Hoang Tuan Minh · 2026"],["assets/evidence/vg-ecosystem.jpg","Customer ecosystem and CBAM expansion path · own design · Hoang Tuan Minh · 2026"],["assets/evidence/vg-plans.jpg","Subscription plans · own design · Hoang Tuan Minh · 2026"],["assets/evidence/vg-revenue.jpg","Value creation and revenue flows · own design · Hoang Tuan Minh · 2026"],["assets/evidence/vg-token.jpg","$VEGD token economic cycle · own design · Hoang Tuan Minh · 2026"]]}
];const esc=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;");
const grid=document.getElementById("projectGrid"),miniGrid=document.getElementById("miniGrid");
function folder(p,i,small){return `<button class="evf${small?" evf-sm":""}" type="button" data-i="${i}" aria-label="View case study and ${p.ev.length} evidence files: ${esc(p.title)}">
    <span class="evf-back"></span>
    ${p.ev.slice(0,3).map((e,k)=>`<span class="evf-file" style="--k:${k};--n:${Math.min(p.ev.length,3)}"><img loading="lazy" src="${e[0]}" alt=""></span>`).join("")}
    <span class="evf-flap"><span class="evf-glint"></span><span class="evf-txt"><b>View case study →</b><span class="evf-n">${p.ev.length} evidence files inside</span></span><span class="evf-pips">${p.ev.map(()=>"<i></i>").join("")}</span></span>
  </button>`}
projects.forEach((p,i)=>{
  if(i<5){
  const w=document.createElement("div");w.className="warp-card";
  w.innerHTML=`<article class="glass pcard reveal"><div class="no">${p.no}</div><div class="ican">${esc(p.ican)}</div>
  <div class="meta">${esc(p.code)}</div><h3>${esc(p.title)}</h3><div class="meta" style="color:var(--muted)">${esc(p.meta)}</div>
  <p>${esc(p.summary)}</p>
  <div class="metrics">${p.m.map(x=>`<div><div class="v">${esc(x[0])}</div><div class="k">${esc(x[1])}</div></div>`).join("")}</div>
  <div class="kw"><span class="kw-l">Focus:</span> ${p.chips.map(esc).join(" · ")}</div>
  <div class="tools"><span class="kw-l">Methods &amp; tools</span>${p.tools.map(c=>`<span class="tool">${esc(c)}</span>`).join("")}</div>
  ${folder(p,i)}</article>`;
  grid.appendChild(w);
  }else{
  const el=document.createElement("article");el.className="glass pcard mini reveal";
  el.innerHTML=`<div class="no">${p.no} <span class="mini-code">${esc(p.code)}</span></div><h3>${esc(p.title)}</h3>
  <div class="mini-m"><span class="v">${esc(p.m[0][0])}</span> <span class="k">${esc(p.m[0][1])}</span></div>
  <div class="tools">${p.tools.slice(0,3).map(c=>`<span class="tool">${esc(c)}</span>`).join("")}</div>
  ${folder(p,i,true)}`;
  miniGrid.appendChild(el);
  }
});
const modal=document.getElementById("modal"),mBody=document.getElementById("mBody");let lastFocus=null,curP=0;
function list(a){return `<ul class="clean">${a.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`}
function openProject(i){
  const p=projects[i];if(!modal.classList.contains("open"))lastFocus=document.activeElement;
  const prev=(i+projects.length-1)%projects.length,next=(i+1)%projects.length;
  mBody.innerHTML=`<div class="mcover"><img src="${p.ev[0][0]}" data-full="${p.ev[0][0]}" data-cap="${esc(p.ev[0][1])}" alt="${esc(p.ev[0][1])}"></div>
  <div class="label">${p.no} / ${String(projects.length).padStart(2,"0")} · ${esc(p.code)}</div><h2 id="mTitle">${esc(p.title)}</h2><div class="meta">${esc(p.meta)}</div>
  <p class="ican-m">${esc(p.ican)}</p>
  <div class="kw"><span class="kw-l">Focus:</span> ${p.chips.map(esc).join(" · ")}</div>
  <div class="tools" style="margin-bottom:16px"><span class="kw-l">Methods &amp; tools</span>${p.tools.map(c=>`<span class="tool">${esc(c)}</span>`).join("")}</div>
  <div class="mstats">${p.m.map(x=>`<div><div class="v">${esc(x[0])}</div><div class="k">${esc(x[1])}</div></div>`).join("")}<div><div class="v">${p.ev.length}</div><div class="k">evidence images, click to enlarge</div></div></div>
  <div class="impact" style="margin-top:14px"><span class="label">Impact</span>${esc(p.impact)}</div>
  <h4>The challenge</h4><p>${esc(p.challenge)}</p>
  ${p.why?`<h4>Why I chose it</h4><p>${esc(p.why)}</p>`:""}
  <h4>My role</h4><p>${esc(p.role)}</p>
  <h4>Approach</h4>${list(p.approach)}
  <h4>Findings</h4>${list(p.findings)}
  <h4>Recommendation</h4><p>${esc(p.rec)}</p>
  ${p.team?`<h4>Team extension</h4><p>${esc(p.team.replace(/^Team extension: /,""))}</p>`:""}
  <h4>What was hard, and what I learned</h4><p>${esc(p.hard)}</p>
  ${p.next?`<h4>Next step</h4><p>${esc(p.next)}</p>`:""}
  ${p.fb?`<h4>Lecturer feedback</h4><blockquote class="lfb"><p>"${esc(p.fb.q)}"</p><span>${esc(p.fb.by)}</span></blockquote>`:""}
  <h4>Capabilities demonstrated</h4>${list(p.caps.map(c=>c[0]+": "+c[1]))}
  <h4>Skills acquired</h4><div>${p.skills.map(s=>`<span class="chip">${esc(s)}</span>`).join("")}</div>
  <h4>Evidence</h4><div class="gallery">${p.ev.map(e=>`<figure class="mat"><img loading="lazy" src="${e[0]}" data-full="${e[0]}" data-cap="${esc(e[1])}" alt="${esc(e[1])}"><figcaption>${esc(e[1])}</figcaption></figure>`).join("")}</div>
  <div class="mnav"><button class="pill ghost" data-go="${prev}">← ${esc(projects[prev].title.split(":")[0])}</button><button class="pill primary" data-go="${next}">${esc(projects[next].title.split(":")[0])} →</button></div>`;
  mBody.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>openProject(+b.dataset.go));
  curP=i;
  modal.classList.add("open");document.body.style.overflow="hidden";document.getElementById("mClose").focus();modal.scrollTop=0;
}
function closeModal(){modal.classList.remove("open");document.body.style.overflow="";if(lastFocus)lastFocus.focus()}
document.addEventListener("click",e=>{
  const b=e.target.closest(".more,.evf");if(b){openProject(+b.dataset.i);return}
  const img=e.target.closest("img[data-full]");if(img&&!img.closest(".lightbox")){openLB(img);return}
});
document.getElementById("mClose").onclick=closeModal;
modal.addEventListener("click",e=>{if(e.target===modal)closeModal()});
const lb=document.getElementById("lightbox"),lbImg=document.getElementById("lbImg"),lbCap=document.getElementById("lbCap");
let lbList=[],lbIdx=0;
function showLB(){const im=lbList[lbIdx];lbImg.src=im.dataset.full;lbImg.alt=im.alt;lbCap.textContent=im.dataset.cap||im.alt;document.getElementById("lbCount").textContent=lbList.length>1?(lbIdx+1)+" / "+lbList.length:"";["lbPrev","lbNext"].forEach(id=>document.getElementById(id).style.display=lbList.length>1?"":"none")}
function openLB(img){const g=img.closest(".gallery,.wall,.proof,.mcover,.ist-frame");lbList=g?[...g.querySelectorAll("img[data-full]")]:[img];if(img.closest(".mcover"))lbList=[img];lbIdx=Math.max(0,lbList.indexOf(img));showLB();lb.classList.add("open");document.getElementById("lbClose").focus()}
function stepLB(d){if(lbList.length<2)return;lbIdx=(lbIdx+d+lbList.length)%lbList.length;showLB()}
document.getElementById("lbPrev").onclick=e=>{e.stopPropagation();stepLB(-1)};
document.getElementById("lbNext").onclick=e=>{e.stopPropagation();stepLB(1)};
function closeLB(){lb.classList.remove("open");lbImg.src=""}
document.getElementById("lbClose").onclick=closeLB;
lb.addEventListener("click",e=>{if(e.target===lb)closeLB()});
document.addEventListener("keydown",e=>{
  if(lb.classList.contains("open")){if(e.key==="ArrowRight")stepLB(1);if(e.key==="ArrowLeft")stepLB(-1)}
  if(modal.classList.contains("open")&&!lb.classList.contains("open")){if(e.key==="ArrowRight")openProject((curP+1)%projects.length);if(e.key==="ArrowLeft")openProject((curP+projects.length-1)%projects.length)}
  if(e.key==="Escape"){if(lb.classList.contains("open"))closeLB();else if(modal.classList.contains("open"))closeModal()}});
// mobile menu
const mb=document.getElementById("menuBtn"),links=document.getElementById("links");
mb.onclick=()=>{const o=links.classList.toggle("open");mb.setAttribute("aria-expanded",o)};
links.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{links.classList.remove("open");mb.setAttribute("aria-expanded","false")}));
// reveal once
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>io.observe(el));
// active nav
const secs=[...document.querySelectorAll("main section[id]")];
const navA=[...links.querySelectorAll("a")];
addEventListener("scroll",()=>{let cur="";secs.forEach(s=>{if(scrollY+120>=s.offsetTop)cur=s.id});navA.forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+cur))},{passive:true});

// light / dark theme toggle (choice remembered on this browser)
const themeBtn=document.getElementById("themeBtn");
function setThemeBtn(){const light=document.documentElement.dataset.theme==="light";themeBtn.textContent=light?"☾":"☀";themeBtn.setAttribute("aria-label",light?"Switch to dark mode":"Switch to light mode");themeBtn.title=themeBtn.getAttribute("aria-label")}
themeBtn.onclick=()=>{const light=document.documentElement.dataset.theme!=="light";if(light)document.documentElement.dataset.theme="light";else delete document.documentElement.dataset.theme;try{localStorage.setItem("theme",light?"light":"dark")}catch(e){}setThemeBtn()};
setThemeBtn();
// solid nav bar once the page scrolls
const navEl=document.querySelector(".nav");const navBg=()=>navEl.classList.toggle("scrolled",scrollY>30);addEventListener("scroll",navBg,{passive:true});navBg();
// count-up
const counts=document.querySelectorAll(".count");
const reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
if(!reduce){const cio=new IntersectionObserver(es=>es.forEach(x=>{if(!x.isIntersecting)return;const el=x.target,to=+el.dataset.to,t0=performance.now(),d=1400;cio.unobserve(el);(function f(t){const p=Math.min(1,(t-t0)/d);el.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(t0)}),{threshold:.6});counts.forEach(c=>{c.textContent="0";cio.observe(c)})}
// flip cards
const rmq=matchMedia("(prefers-reduced-motion: reduce)").matches,hov=matchMedia("(hover: hover)").matches;
document.querySelectorAll(".cap-wrap").forEach(w=>{const f=w.querySelector(".front"),b=w.querySelector(".back");
  w.addEventListener("click",e=>{if(e.target.closest("a"))return;if(getSelection&&String(getSelection()).length>2&&!e.target.closest(".flip"))return;
    const on=w.classList.toggle("flipped");f.setAttribute("aria-hidden",on);b.setAttribute("aria-hidden",!on);
    w.classList.remove("tilt");if(e.target.closest(".flip")&&e.detail===0)(on?b:f).querySelector(".flip").focus()});
  if(hov&&!rmq){
    w.addEventListener("pointermove",e=>{const r=w.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
      w.classList.add("tilt");w.style.setProperty("--ry",(x*16).toFixed(2)+"deg");w.style.setProperty("--rx",(-y*10).toFixed(2)+"deg")});
    w.addEventListener("pointerleave",()=>{w.classList.remove("tilt");w.style.setProperty("--ry","0deg");w.style.setProperty("--rx","0deg")});
  }});
// one-time nudge: the capability cards half-turn in a wave when the section first appears, so it is obvious they flip
if(!rmq){const caps=document.querySelector(".caps");if(caps){const nio=new IntersectionObserver(en=>{if(en[0].isIntersecting){nio.disconnect();caps.querySelectorAll(".cap-wrap").forEach((w,k)=>setTimeout(()=>{w.classList.add("nudge");setTimeout(()=>w.classList.remove("nudge"),1300)},900+k*140))}},{threshold:.35});nio.observe(caps)}}
// open-to-work bar
const ob=document.getElementById("openbar");let obOff=false;try{obOff=sessionStorage.getItem("obOff")==="1"}catch(e){}
if(!obOff)setTimeout(()=>{ob.hidden=false},2500);
document.getElementById("openbarX").onclick=()=>{ob.hidden=true;try{sessionStorage.setItem("obOff","1")}catch(e){}};
// contact form -> email
const fm=document.getElementById("chatForm"),rs=document.getElementById("reason"),ow=document.getElementById("otherWrap"),fe=document.getElementById("formErr"),sm=document.getElementById("sentModal");
rs.onchange=()=>{ow.hidden=rs.value!=="Other"};
fm.addEventListener("submit",e=>{e.preventDefault();const d=Object.fromEntries(new FormData(fm));
 if(!d.name.trim()||!/^\S+@\S+\.\S+$/.test(d.email)||!d.msg.trim()){fe.textContent="Please add your name, a valid email and a short message.";return}fe.textContent="";
 const reason=d.reason==="Other"&&d.other?d.other:d.reason;
 const body=`Name: ${d.name}\nEmail: ${d.email}\nPhone: ${d.phone||"-"}\nReason: ${reason}\nPreferred slot: ${d.day}, ${d.time}\n\n${d.msg}`;
 location.href="mailto:minhvt2005@gmail.com?subject="+encodeURIComponent("Portfolio chat request: "+reason+" - "+d.name)+"&body="+encodeURIComponent(body);
 setTimeout(()=>{sm.classList.add("open");document.getElementById("sentClose").focus()},400)});
document.getElementById("sentClose").onclick=()=>{sm.classList.remove("open");fm.reset();ow.hidden=true};
// background music: try to start on load; if the browser blocks autoplay, start at the first click or key press
const bgm=document.getElementById("bgm"),sb=document.getElementById("soundBtn");
bgm.volume=.35;let userMuted=false;
function setBtn(){const on=!bgm.paused;sb.textContent=on?"♪ Sound on":"♪ Sound off";sb.setAttribute("aria-pressed",on)}
function tryPlay(e){if(userMuted||(e&&e.target&&e.target.closest&&e.target.closest("#soundBtn")))return;bgm.play().then(()=>{setBtn();unhook()}).catch(()=>{})}
const evs=["pointerdown","keydown","touchstart"];
function hook(){evs.forEach(e=>addEventListener(e,tryPlay,{capture:true}))}
function unhook(){evs.forEach(e=>removeEventListener(e,tryPlay,{capture:true}))}
function initBgm(){if(!sb.hidden)return;sb.hidden=false;hook();tryPlay()}
bgm.addEventListener("loadedmetadata",initBgm);if(bgm.readyState>=1)initBgm();
bgm.addEventListener("play",setBtn);bgm.addEventListener("pause",setBtn);
sb.onclick=e=>{e.stopPropagation();if(bgm.paused){userMuted=false;bgm.play().catch(()=>{})}else{userMuted=true;unhook();bgm.pause()}};

// warp carousels: cards inside the view stay flat; cards past the edges curl outward (concave), so readers see there is more to scroll
(function(){
  const rm=matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll(".warp").forEach(root=>{
    const track=root.querySelector(".warp-track"),cnt=root.querySelector(".warp-count"),bar=root.querySelector(".warp-prog i"),btns=root.querySelectorAll(".warp-nav");
    const strong=root.dataset.warp==="strong",flat=strong?.62:.66,maxD=strong?46:15,fade=strong?.4:.15;
    let raf=0;
    const cards=()=>[...track.children];
    function paint(){
      raf=0;const W=track.clientWidth,sl=track.scrollLeft,mid=W/2,cs=cards();let best=0,bd=1e9;
      cs.forEach((c,k)=>{
        const cx=c.offsetLeft-track.offsetLeft+c.offsetWidth/2-sl,d=(cx-mid)/mid,ad=Math.abs(d);
        const left=c.offsetLeft-track.offsetLeft-sl; if(left>-8&&Math.abs(left)<bd){bd=Math.abs(left);best=k}
        if(rm){c.style.transform="";c.style.opacity="";return}
        const e=Math.min(1.2,Math.max(0,(ad-flat)/(1-flat))),sg=Math.sign(d)||1;
        c.style.transformOrigin=sg>0?"0% 50%":"100% 50%";
        c.style.transform=e>0?`rotateY(${(-sg*e*maxD).toFixed(2)}deg) scale(${(1+e*(strong?.05:.015)).toFixed(3)})`:"";
        c.style.opacity=(1-Math.min(1,e)*fade).toFixed(3);
        c.style.filter=strong&&e>.08?`blur(${(e*1.4).toFixed(2)}px)`:"";
      });
      const max=track.scrollWidth-W;
      if(sl>=max-4)best=cs.length-1;
      if(cnt)cnt.textContent=String(best+1).padStart(2,"0")+" / "+String(cs.length).padStart(2,"0");
      if(bar){const vis=Math.min(100,W/track.scrollWidth*100);bar.style.width=vis+"%";bar.style.marginLeft=(max>0?sl/max*(100-vis):0)+"%"}
      if(btns.length){btns[0].disabled=sl<=4;btns[1].disabled=sl>=max-4}
    }
    const req=()=>{if(!raf)raf=requestAnimationFrame(paint)};
    track.addEventListener("scroll",req,{passive:true});addEventListener("resize",req);
    if("ResizeObserver"in window)new ResizeObserver(req).observe(track);
    btns.forEach(b=>b.addEventListener("click",()=>{const c=cards()[0],gap=parseFloat(getComputedStyle(track).columnGap)||22;track.scrollBy({left:+b.dataset.dir*(c.offsetWidth+gap),behavior:rm?"auto":"smooth"})}));
    // drag to scroll with a mouse (touch and trackpads scroll natively)
    let down=null,moved=false;
    track.addEventListener("pointerdown",e=>{if(e.pointerType!=="mouse"||e.button!==0)return;down={x:e.clientX,sl:track.scrollLeft};moved=false});
    addEventListener("pointermove",e=>{if(!down)return;const dx=e.clientX-down.x;if(Math.abs(dx)>6){moved=true;track.classList.add("drag")}if(moved)track.scrollLeft=down.sl-dx});
    addEventListener("pointerup",()=>{if(!down)return;down=null;if(moved){track.classList.remove("drag");const cs=cards(),sl=track.scrollLeft;let t=cs[0];cs.forEach(c=>{if(Math.abs(c.offsetLeft-track.offsetLeft-sl)<Math.abs(t.offsetLeft-track.offsetLeft-sl))t=c});track.scrollTo({left:t.offsetLeft-track.offsetLeft,behavior:"smooth"})}});
    track.addEventListener("click",e=>{if(moved){e.preventDefault();e.stopPropagation();moved=false}},true);
    paint();
  });
})();

// internship sticky story: the active step is the last one whose top has passed the reading line; the pinned frame shows its diagram
(function(){
  document.querySelectorAll("[data-ist]").forEach(root=>{
    const steps=[...root.querySelectorAll(".ist-step")],imgs=[...root.querySelectorAll(".ist-frame img")],cnt=root.querySelector(".ist-count"),frame=root.querySelector(".ist-frame"),track=root.querySelector(".ist-list");
    const mq=matchMedia("(max-width:900px)");let cur=0,raf=0;
    function line(){if(!mq.matches)return innerHeight*.5;const b=frame.getBoundingClientRect().bottom;return b+(innerHeight-b)*.4}
    function upd(){
      raf=0;const L=line();let a=0;
      steps.forEach((s,k)=>{if(s.getBoundingClientRect().top<L)a=k});
      if(a!==cur){cur=a;
        steps.forEach((s,k)=>{s.classList.toggle("on",k===a);s.classList.toggle("past",k<a)});
        imgs.forEach((m,k)=>m.classList.toggle("on",k===a));
        if(cnt)cnt.textContent=String(a+1).padStart(2,"0")+" / "+String(steps.length).padStart(2,"0");
      }
      const r=track.getBoundingClientRect(),p=Math.min(1,Math.max(0,(innerHeight*.5-r.top)/Math.max(1,r.height-steps[steps.length-1].offsetHeight*.5)));
      root.style.setProperty("--p",p.toFixed(3));
    }
    addEventListener("scroll",()=>{if(!raf)raf=requestAnimationFrame(upd)},{passive:true});
    addEventListener("resize",upd);upd();
  });
})();
