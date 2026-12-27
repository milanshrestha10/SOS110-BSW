# Lecture map and conversion recipe

One row per class session in `course/course.json`. Since 2026-12-21 the module structure follows the SOS110 Course Vocabulary Glossary: seven modules (M1 to M7) plus the M0 welcome. The old Module 8 sessions (`m8-s1`, `m8-s2`) now sit in Module 7; their ids and deck folders did not change. Use it to track which of the instructor's original PowerPoint/PDF lectures have been converted into the current deck design (Lecture 11, `m4-l1-geosphere-soil-land-use`).

**Status**
- **Converted**: rebuilt from the original lecture file in the current design.
- **Current design**: already in the current design, built from notes rather than the original file.
- **Older design**: a deck exists but predates the current design; convert it from the original file.
- **Not built**: no deck yet.

| Module | Session | Topic | Deck folder | Source file | Status |
|---|---|---|---|---|---|
| M0 | m0-s1 | Welcome and course introduction | | | Not built |
| M1 | m1-s1 | Lecture 1 · Sustainability and sustainable development | `m1-l1-triple-bottom-line` | `Lecture01_IntroductionToSustainability.pdf` | **Converted** |
| M1 | m1-s2 | Socio-ecological-technological systems in sustainability | `m1-l2-environmental-science` (folder name kept) | `Lecture02_SocioEcologicalTechnologicalSystemsInSustainability.pdf` | **Converted** |
| M1 | m1-s3 | Social sustainability | `m1-l3-social-sustainability` | | Older design |
| M1 | m1-s4 | Review · Socio-ecological-technological systems | `m1-review-sets` | | Older design |
| M2 | m2-s1 | Thermodynamics, energy, and matter | | | Not built |
| M2 | m2-s2 | Biodiversity and other ecosystem services | | | Not built |
| M2 | m2-s3 | Biomimicry and nature-inspired designs | | | Not built |
| M2 | m2-s4 | Review · Planetary boundaries (Grand Canyon) | `m2-review-grand-canyon` | | Older design |
| M3 | m3-s1 | Population and consumption | `m3-l1-demographic-transition` | | Older design |
| M3 | m3-s2 | Water cycle and human impacts | | | Not built |
| M3 | m3-s3 | Atmosphere, weather, and climate | `m3-l3-atmosphere` | `Lecture09_AtmosphereWeatherAndPollution.md` | Older design |
| M3 | m3-s4 | Review · Conservation of life-supporting systems | | | Not built |
| M4 | m4-s1 | Geosphere, soil, and land use | `m4-l1-geosphere-soil-land-use` | | Current design |
| M4 | m4-s2 | Lecture 12 · Stocks-and-flows (systems dynamics) | `m4-l2-stocks-and-flows` | `Lecture10_SystemsCyclesAndHumanImpacts.pdf` | **Converted** |
| M4 | m4-s3 | Carbon cycle and climate change | | | Not built |
| M5 | m5-s1 | Sustainable food systems | | | Not built |
| M5 | m5-s2 | Lecture 15 · The FEWs nexus and energy systems | `m5-l2-fews-nexus-energy` | `Lecture14_EnergySystemsAndAlternatives.pdf` | **Converted**. Exercises deck: `m5-l2-exercises` (coal and gas weigh-in is slide 3) |
| M5 | m5-s3 | Lecture 16 · Green energy and energy equity | `m5-l3-alternative-energy-equity` | US EPA (2018) reading (no instructor file) | **Current design**, built from the EPA reading. Exercises deck: `m5-l3-exercises`. Slide 7 is the fracking video, slides 12 and 13 are video slides (ABC News Australia, second clip), slide 19 is the low- and middle-income energy video, slide 20 the energy poverty infographic, slide 21 the SOLshare Bangladesh case. The Nepal cascade slide moved to the m5-l4-exercises deck (slide 7) |
| M5 | m5-s4 | Review · Complexity and cascading risks | `m5-l4-exercises` | | Exercises deck only, about hydraulic fracturing as a cascade of risks: fracking video (same clip as Lecture 15), a Nepal (Bhotekoshi-Trishuli) cascading hazards explainer with the toll, then a build-the-flow exercise where students drag seven scrambled boxes into order (fracking, wastewater, leaks, water contamination, drinking water, public health, cleanup and rules), then a group exercise for teams of 3 to 5 (natural gas as a wicked problem, then a causal loop diagram built in Canva, Slides, InsightMaker or Zoom Mindmap). Saves `gas-wicked-cld` under m5-s4. The Phoenix food supply, Nepal and Chesapeake/Juneau exercises were removed |
| M6 | m6-s1 | Lecture 17 · Waste and the circular economy | `m6-l1-waste-circular-economy` | Lecture17waste.md (instructor slides), Bocken et al. (2016), nine lecture pictures | **Rebuilt** (26 slides) around six parts: nature, our waste, life cycle, circular economy, world examples, three exercises. Exercises deck: `m6-l1-exercises` (ASU Zero Waste check; iPhone life cycle; circular residence hall) |
| M6 | m6-s2 | Lecture 18 · Urban ecosystems and resilience | `m6-l2-urban-ecology` | `Lecture15_UrbanEcosystemsAndResilience.pdf` (his file number is 15) | **Converted**, built from the slide text plus 13 pictures. Exercises deck: `m6-l2-exercises`. Slides 10 (circularity) and 11 (urban ecology and sustainability) are drawn diagrams because no pictures were supplied |
| M6 | m6-s3 | Lecture 19 · Environmental health and justice | `m6-l3-environmental-health` | `Lecture16_EnvironmentalHealthAndJusticeIssues.md` (instructor markdown, his file number is 16) | **Built** from the markdown slide text. Hero photo reuses the Phoenix edge picture from Lecture 11; the Warren County EJ milestones photo and the voting rights timeline image were added from the instructor's uploads (2026-11-08); Flint photos were not available. Five slides added 2026-11-09 (hazard/risk/uncertainty/disaster, match quick check, risk perceptions, Hurricane Katrina, value of preparedness), 29 slides total. Exercises deck: `m6-l3-exercises` (the shade budget). |
| M6 | m6-s4 | Review · Equity and community resilience | | | Not built |
| M7 | m7-s1 | Lecture 20 · Indigenous sustainability | `m7-l1-indigenous-sustainability` | `Lecture20_IndigenousSustainability.pdf`, Washington Post article (Gilbert, 2024) | **Built** (22 slides; slides 7 to 9 on biodiversity, Eighth Fire and a Nelson (2018) multiple choice poll follow the check-in; slide 2 lists module topics and what is due) from the PDF text plus its pictures. Slide 13 is a wheel of the nine practices in the article; slide 17 is a browser-only field game (teaching numbers). Exercises deck: `m7-l1-exercises` (Exercise 1: self-check tap-to-explore on nine practices with a 3 to 4 sentence answer; Exercise 2: Patagonia Eighth Fire stress test in pairs, 4 steps plus a class poll) |
| M7 | m7-s2 | Lecture 21 · Human Behavior and Decision Making (deck title; collective action, human behavior and decision-making) | `m7-l2-collective-action` | `Lecture17-18_DecisionMakingAndGovernance.pdf` | **Built** (28 slides; slides 21 and 22 are mini-lessons on automatic thinking and confirmation bias, and the halo effect with the protein fad). Removed from the PDF: Decision making in your field, the home-ownership SET slides, and the LA River restoration slide (that goes to the Module 7 module exercise). Added: NBA draft think-and-pair (Suns finish last in 2028, slide 15, saved as `suns-think-pair`) and a browser-only sorting game. Exercises deck: `m7-l2-exercises` (slide 3: bat and ball puzzle copied from Ryan Cornell's Chapter 18 deck (drawing, text, lock-in and reveal; answers stay in the browser, no class chart; Show the answer is pace-locked as `bat`); Rent in Downtown Tempe or own in Queen Creek: read both places, tap Scenario, Data and facts and Systems linkages, then submit a choice with reasons as `housing-decision`) |
| M7 | m7-s4 | Review Exercise 3 · Systems analysis for sustainability | `m7-review-systems-analysis` | | Class exercise deck (9 slides): why it matters for the final video (Part 2 systems thinking), check-in, PBS "Reimagining the Los Angeles River" (24:40) and ArcGIS StoryMap links, three systems plus four systems ideas, the five poster shapes, six questions across socio-economic, ecological and technical systems, poster steps with a share form saved as `la-river-poster`, and a takeaway. Groups of up to 5 build a poster (Zoom Whiteboard preferred), present in under 2 minutes, and each student submits a screenshot through the instructor link. Unverified: hints on green gentrification and ecological resilience are generic definitions, not checked against the video |
| M7 | m8-s1 | Lecture 22 · Policy and governance in sustainability | `m8-l1-policy-governance` | `Lecture22_PolicyAndGovernanceInSustainability.pdf` (Milan, 26 pages, 2026-12-01) | **Built** (28 slides) to match his PDF: Module 7 assignments, six key terms with his definitions, theme slide, stakeholders, institutional big ideas, five-step logic chain, anchor story (a delivery on a 115°F day), then logic steps 1 to 5 (structural ceiling, who decides, organizations multiply, social capital, four sectors, you do not need to be the CEO, triple bottom line, greenwashing, ASU, stakeholders push, adaptive governance), Phoenix heat, what can I do. His two exercises live in Class Exercise 22 (`m8-l1-exercises`, sims `institution-audit` and `inside-outside`); the lecture links to them on slides 20 and 23. Images are from his PDF; title photo Mark Wilson / Getty Images. Dropped per content rules: his name, dates, grade-center note. Unverified: $1.5 trillion institutional spending, ASU 2019 carbon neutrality and charter wording, Phoenix heat office (2021). |
| M7 | m8-s2 | Sustainable futures and course recap | | | Not built |

The instructor's file numbers don't always match the deck numbers: the file `Lecture09_…` is the atmosphere lecture, whose deck says Lecture 10. Fill in the source file name as each lecture is converted.

## Conversion recipe

The steps used for Lecture 1. They keep the work to scripts plus two or three image checks, so a lecture converts in one pass.

1. **Get the source.** A PDF of the slides is enough. A `.pptx` gives sharper pictures and the speaker notes, so send it when you have it. Note: "Microsoft Print to PDF" splits pictures into strips, so crop from page renders (step 3), not from embedded images.
2. **Match the session.** Find the lecture's session in `course/course.json` by topic and terms, and its row in the table above. Check whether a deck folder already exists; if so, rebuild that folder in place and keep its activities.
3. **Extract text and pictures with scripts** (needs `poppler-utils` and Pillow):
   - `pdftotext -layout lecture.pdf -` for all slide text.
   - `pdftoppm -r 300 -png lecture.pdf p`, then crop each page to the slide box (Lecture 1: x 238–3062, y 483–2064 at 300 dpi).
   - Make one contact sheet of the slides with a 10% grid drawn on it, look at it once, and write crop fractions for each picture.
   - Crop to `lectures/<folder>/img/<name>.jpg`, at most 1300 px wide (1920×1080 for the hero), JPEG quality 82. Check the crops on one more contact sheet and trim stray text.
   - For the hero photo, place the picture on the right of a 1920×1080 canvas and fill the left with a blurred mirror of it, so the light scrim covers the fill.
4. **Build the deck** by copying Lecture 11's structure and `deck.css`/`deck.js` links, then:
   - Slide order: title (hero), key terms and module slide (first lecture of a module only), warm-up poll, big ideas, check-in, review quiz, then the lecture in the original slide order, an exit ticket and the takeaway (hero).
   - Key terms: the terms on the original recap slide plus the session's glossary terms. Glossary terms use the `course.json` definitions.
   - Module slide: at most four objectives from the module objectives, and what's due from `course.json`.
   - Each original slide becomes one slide with its picture in `.fig` (photo) or `.fig.plain` (diagram), and its text rewritten in short, plain sentences. Keep printed credits. Fix typos.
   - Turn the original's activities (think-pair-share, recap questions) into numbered, one-ask exercises. Add one tap-to-reveal quick question after a big idea.
   - Reuse games and simulations already in the folder; add a new one only when asked.
   - Remove names, school names, dates, times and rooms.
5. **Check it.** Serve the repo (`python3 -m http.server`), screenshot every slide with Playwright (`window.Deck.go(i)`), and review one contact sheet. Firebase and fonts won't load in the sandbox; that's expected.
6. **Admin page.** In `SOS110-admin/public/lectures/<folder>.html`, update the title, the check-in slide number, the poll labels and answers, the quiz answer keys, and a table for each new saved activity.
7. **Ship.** Open a draft PR in each repo and update this table.

## Glossary by session

The key terms each deck shows (`terms`, plus `extra_terms` in brackets, in `course/course.json`). A topic can appear in more than one session when the deck uses it again.

**M0 · Welcome and Course Introduction**

- `m0-s1` Welcome and Course Introduction: no glossary topics

**M1 · Our Planet and Sustainability Thinking** (What does it mean to sustain something, and how does the social-ecological-technological systems (SETs) framework guide us?)

- `m1-s1` The Triple Bottom Line of Sustainability: Definitions and Dimensions of Sustainability; Triple Bottom Line; SDGs (Sustainable Development Goals); Wicked Problems
- `m1-s2` Socio-ecological-technological systems in sustainability: Earth as a System; SETs (Socio-Ecological-Technological Systems); Feedback Loop (introduced); Resilience
- `m1-s3` Social sustainability: Economic Decisions; Externality; Trade-off; Tragedy of the Commons; Collective Action; Environmental Justice (introduced); Intrinsic Value; Utilitarian Value
- `m1-s4` Review · Systems thinking and SETs: SETs (Socio-Ecological-Technological Systems); Feedback Loop (introduced)

**M2 · Human Impacts on Ecosystems and Ecosystem Services** (How do human activities change ecosystems, and what do we lose when ecosystem services decline?)

- `m2-s1` Thermodynamics, energy, and matter: Ecosystems and Biomes; Thermodynamics Laws; Energy Flow and Productivity; Net Primary Production; Food Web; Trophic Cascade
- `m2-s2` Biodiversity and other ecosystem services: Biodiversity and Its Drivers; Ecosystem Services; Restoring and Protecting Ecosystems
- `m2-s3` Biomimicry and nature-inspired designs: Biomimicry
- `m2-s4` Planetary boundaries and disruptions: Ecosystem Services; Planetary Boundaries; Anthropogenic Impact; Conservation

**M3 · Healthy Life-Supporting Systems** (What keeps air, water, soil, and land healthy enough to support life, and how close are we to their limits?)

- `m3-s1` Population and consumption: Population Theories; Carrying Capacity; Demographic Transition; Ecological Footprint [Overshoot; I = PAT]
- `m3-s2` Water cycle and human impacts: Water Budget; Eutrophication; Watershed; Groundwater
- `m3-s3` Atmosphere, weather, and climate: Pollution Types; Ozone Types; Acid Rain [Urban Heat Island]
- `m3-s4` Conservation of life-supporting systems: Air, Water, and Soil as Life-Support Systems; Soil Erosion

**M4 · Earth Systems Dynamics and Biogeochemical Cycles** (How do energy and materials move through natural and human systems?)

- `m4-s1` Geosphere, soil, and land use: Threshold; Tipping Point; Soil Erosion; Watershed; Eutrophication [Lithosphere; Land Use Change; Regeneration]
- `m4-s2` Stocks-and-flows (systems dynamics): Systems Thinking; Stocks and Flows; Feedback Loops; Leverage Point; Causal Loop Diagram; Systems Mapping; Nitrogen Cycle; Phosphorus Cycle
- `m4-s3` Carbon cycle and climate change: Carbon Cycle; Carbon Emissions; Greenhouse Gases; Greenhouse Effect; Climate Drivers and Impacts; Mitigation; Adaptation; Adaptive Capacity
- `m4-s4` Review Exercise 2: Mapping a biogeochemical cycle: Biogeochemical Cycle; Reservoir; Flux; Source; Sink; Residence Time

**M5 · Complex Sustainability Challenges - 1** (How do food, energy, water, and climate interconnect, and what trade-offs shape the solutions?)

- `m5-s1` Sustainable food systems: Food Systems; Food Security and Sovereignty; Agricultural Intensification; Regenerative Agriculture
- `m5-s2` The FEWs nexus and energy systems: Food-Energy-Water Nexus; Coupled Systems; Fossil Fuel; Carbon Emissions; Energy Transition [Energy Return on Investment (EROI)]
- `m5-s3` Green energy and energy equity: Renewable Energy; Energy Transition; Energy Efficiency; Decarbonization; Environmental Equity; Environmental Justice (expanded)
- `m5-s4` Complexity and cascading risks: Coupled Systems; Cascading Risk; Wicked Problems; Externality; Causal Loop Diagram; Mitigation; Adaptation; Adaptive Capacity

**M6 · Complex Sustainability Challenges - 2** (How do risk, health, and equity play out in communities, cities, and the economy, and how do we build resilience?)

- `m6-s1` Waste management and circular economy: Linear Economy; Circular Economy; Zero Waste; Sustainable Consumption
- `m6-s2` Urban ecology and cities: Urban Ecology; Sustainable Cities; Resilience; Ecosystem Services
- `m6-s3` Environmental health and vulnerability: Environmental Health; Epidemiology; Toxicology; Hazard; Vulnerability; Risk; Cascading Risk; Environmental Justice (expanded); Environmental Equity; Distributive and Substantive Justice; Community Resilience
- `m6-s4` Equity and community resilience: Environmental Equity; Distributive and Substantive Justice; Environmental Justice (expanded); Community Resilience

**M7 · Institutional Change and Leadership for Sustainability** (How do societies decide and act, and what values and leadership make solutions work?)

- `m7-s1` Indigenous sustainability: Indigenous Knowledge; Traditional Ecological Knowledge; Biodiversity and Its Drivers [Biocultural Diversity; Genetic Diversity]
- `m7-s2` Human behavior and decision-making: Collective Action; Tragedy of the Commons; Behavioral Economics; Incentive; Ecosystem Valuation
- `m7-s4` Review Exercise 3: Systems analysis for sustainability: Systems Thinking; SETs (Socio-Ecological-Technological Systems); Feedback Loops; Leverage Point; Trade-off; Resilience
- `m8-s1` Policy and governance in sustainability: Institution; Governance; Property Rights; Regulation; Public Policy; Stakeholder; Adaptive Governance; Sustainable Transition
- `m8-s2` Sustainable futures and course recap: Sustainable Transition; Sustainability Leadership

