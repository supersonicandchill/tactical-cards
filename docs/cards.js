// ADD NEW CARDS HERE. Never change or reuse an id: saved progress is tied to it.
// c(id, section, question, answer, page)
const CARDS = [];
function c(id, s, q, a, p) { CARDS.push({ id, s, q, a, p }); }

c("sys-1","Size-up","Spell out SAW CSS","Size-up\nApparatus placement\nWater supply\nCommand\nStrategy\nSafety","p.176");
c("sys-2","Size-up","Spell out RECEO VSS","Rescue\nExposures\nConfinement\nExtinguishment\nOverhaul\nVentilation\nSalvage\nSupport","p.176");
c("size-1","Size-up","What are the size-up items to say out loud?","FPODP\nSeven sides\nConstruction type\n360 lap\nContact the RP\nVP (after the lap)\nIOCAN arrival report","Ch.11");
c("size-2","Size-up","What does FPODP stand for?","Facts\nProbabilities\nOwn situation\nDecision\nPlan of action","Ch.11");
c("size-3","Size-up","One-story home, garage fire at the A/B corner, you are first engine. Run FPODP.","F: one story, fire in A/B corner garage\nP: spread to living space and attic, possibly occupied\nO: first engine, residential assignment\nD: offensive\nP: lap, line to A side door, hit garage, secure hydrant, pass command to E2 (backup line, search), truck to vertical vent","Ch.11");
c("size-4","Size-up","What are the seven sides?","A, B, C, D, roof, basement, interior","Not on your pages: outside study source");
c("size-5","Size-up","What does IOCAN stand for?","Identify\nObject\nConditions\nActions\nNeeds","Not on your pages: outside study source");

c("app-1","Apparatus","How many sides should you see before leaving the cab, and how?","Three. Drive past the structure if it is safe to.","p.180");
c("app-2","Apparatus","What hot zone dangers do you stay out of?","Collapse\nHeat\nHazmat\nDownwind or downhill\nPower lines","p.180");
c("app-3","Apparatus","Besides your engine, what do you leave room for?","Truck placement (ladders are limited, hose can be extended)\nAmbulance access and egress\nSupply lines","p.180");

c("wat-1","Water","What do you verbalize for water supply?","Who has it\nWhat type (hydrant, tender, transfer, relay)\nWhere the source is\nFDC if present","p.180");
c("wat-2","Water","Iowa fire flow formula?","Length x Width x Height / 100 = GPM","p.180");
c("wat-3","Water","Three water supply states for the first-in officer?","Got it\nGetting it (laying in or out)\nNeed it","p.180");

c("cmd-1","Command","What three things do you verbalize for command?","Who: taking or passing it\nWhat: incident name\nWhere: ICP location","p.181");
c("cmd-2","Command","You pass command and go to fire attack. Who is in command?","You, until the second officer arrives and assumes it. Say that you are in mobile (working) command.","p.180");

c("str-1","Strategy","What do you verbalize for strategy?","Offensive, defensive or combination\nVP: low, moderate, high or confirmed","p.181");
c("str-2","Strategy","When is a combination strategy warranted, and what must everyone know?","Part of the structure is tenable and part is not. Everyone must know the offensive and defensive spaces and the demarcation line.","p.181");
c("str-3","Strategy","A chief arrives and assumes command. What does the chief do with VP?","Checks it and restates it.","p.181");

c("saf-1","Safety","What are the safety items to say out loud?","RIC / RIT\nTwo-out or backup lines\nPARs\nUtility control","p.182");
c("saf-2","Safety","Safety considerations for a defensive strategy?","Stay out of the hot zone\nUpwind and uphill\nSCBA if downwind in smoke","p.181");

c("res-1","Rescue","What does SIGNAL stand for, and when do you use it?","Species\nIncapacity\nGender\nNumber\nAge\nLocation\nUse with a high or confirmed VP.","p.182");
c("res-2","Rescue","What do you verbalize for rescue?","Primary search complete\nSecondary search complete\nAll clear\nMedical treatment and transport","p.182");
c("res-3","Rescue","Who should do the secondary search?","A different crew from the primary.","p.182");
c("res-4","Rescue","Ambulance rule of thumb?","One per known victim, plus one.","p.182");

c("exp-1","Exposures","Which comes first, internal or external exposures?","Internal.","p.182");
c("exp-2","Exposures","Examples of internal exposures?","Attic, cockloft, floor above, other rooms, egress, stairwells, hallways, places victims can take refuge","p.183");
c("exp-3","Exposures","What are the external exposures?","All four sides, downwind, adjacent occupancies, common attics","p.183");
c("exp-4","Exposures","House 75% involved and impinging on a neighbor, VP moderate or higher. Where might line one go?","The involved house, to protect the tenable 25%. It depends on VP, so do your lap.","p.182-183");

c("con-1","Confinement","What do you verbalize for confinement?","Location of hoselines\nFlow path control","p.183");
c("con-2","Confinement","What is SLICE-RS?","Size-up\nLocation of fire\nIsolate flow path\nCool from a safe distance\nExtinguish\nRescue\nSalvage","p.183");
c("con-3","Confinement","RECEO-VS vs SLICE-RS: who uses each?","RECEO-VS: tactical priorities for the IC\nSLICE-RS: initial attack considerations for the first officer","p.183");

c("ext-1","Extinguishment","What do you verbalize for extinguishment?","Size of lines\nNumber of lines\nTotal flow required","p.184");

c("ovh-1","Overhaul","What do you verbalize for overhaul?","Who is doing it\nKey areas and priorities","p.184");
c("ovh-2","Overhaul","Is a TIC enough? What else?","No. Open walls and ceilings, remove cellulose insulation, consider Class A foam, protect the area of origin.","p.184");

c("ven-1","Ventilation","What do you verbalize for ventilation?","Purpose\nType\nCoordination with fire attack","p.184");
c("ven-2","Ventilation","Three purposes of venting?","For life\nFor extinguishment (cooling)\nFor confinement","p.184");
c("ven-3","Ventilation","What is the common candidate mistake with ventilation?","Forgetting it or saying it too late.","p.184");

c("sal-1","Salvage","What do you verbalize for salvage?","Contact the RP\nWhere and what is the priority\nWho is doing it","p.185");
c("sal-2","Salvage","What belongings do you ask the RP about?","Pictures, pills, pets and other valuables","p.185");

c("sup-1","Support","Four groups of resources to call ahead?","Alarms\nPersonnel\nSpecial equipment\nOther agencies","p.185");
c("sup-2","Support","Working fire: when do you call the ambulance?","Right away, before anyone is found or a firefighter is down.","p.185");

c("tst-1","Test day","How do you build your own worksheet, and how fast?","Write SAW CSS RECEO VSS down the left side, then fill in. Aim for 90 seconds or less.","p.186-187");

// Worksheet cards, one per letter, in test order
c("ws-1","Worksheet","S\nLetter 1 of SAW (row 1 of 14)\nName it and every checkbox.","Size-up\nFPODP\n7 sides\nConst. / 360\nRP\nVP\nIOCAN","p.186");
c("ws-2","Worksheet","A\nLetter 2 of SAW (row 2 of 14)\nName it and every checkbox.","Apparatus\n3 sides\nHot zone","p.186");
c("ws-3","Worksheet","W\nLetter 3 of SAW (row 3 of 14)\nName it and every checkbox.","Water supply\nWho\nWhere\nWhat\nFDC","p.186");
c("ws-4","Worksheet","C\nLetter 1 of CSS (row 4 of 14)\nName it and every checkbox.","Command\nName\nICP","p.186");
c("ws-5","Worksheet","S\nLetter 2 of CSS (row 5 of 14)\nName it and every checkbox.","Strategy\nO\nC\nD\nConfirm VP","p.186");
c("ws-6","Worksheet","S\nLetter 3 of CSS (row 6 of 14)\nName it and every checkbox.","Safety\nRIC\n2-out / PAR\nUtilities","p.186");
c("ws-7","Worksheet","R\nLetter 1 of RECEO (row 7 of 14)\nName it and every checkbox.","Rescue\n1st\n2nd\n\"All clear\"\nMedical T&T","p.186");
c("ws-8","Worksheet","E\nLetter 2 of RECEO (row 8 of 14)\nName it and every checkbox.","Exposures\nInterior\nExterior","p.186");
c("ws-9","Worksheet","C\nLetter 3 of RECEO (row 9 of 14)\nName it and every checkbox.","Confinement\nLocation of lines\nFlow path","p.186");
c("ws-10","Worksheet","E\nLetter 4 of RECEO (row 10 of 14)\nName it and every checkbox.","Extinguishment\nSize\n# of lines\nFlow required","p.186");
c("ws-11","Worksheet","O\nLetter 5 of RECEO (row 11 of 14)\nName it and every checkbox.","Overhaul\nWho\nWhere","p.186");
c("ws-12","Worksheet","V\nLetter 1 of VSS (row 12 of 14)\nName it and every checkbox.","Ventilation\nPurpose\nType\nCoordination","p.186");
c("ws-13","Worksheet","S\nLetter 2 of VSS (row 13 of 14)\nName it and every checkbox.","Salvage\nWho\nWhere\nRP","p.186");
c("ws-14","Worksheet","S\nLetter 3 of VSS (row 14 of 14)\nName it and every checkbox.","Support\nLaw\nInvest\nPIO\nSafety\nRed Cross\nUtility\nBoard up\nRehab\nAir\nHazmat","p.186");

// MCI and hazmat
c("mci-1","MCI","MCI: S (Size-up)\nRow 1 of 14\nWhat do you verbalize?","FPODP\nMCI type: medical, trauma, hazmat\nNumber and type of patients: immediate, delayed, minor, deceased\nContact trauma center or DCF\nIOCAN arrival report","p.202");
c("mci-2","MCI","MCI: A (Apparatus)\nRow 2 of 14\nWhat do you verbalize?","Upwind and uphill\nPast three sides\nHot zone\nTravel plan for ambulances","p.203");
c("mci-3","MCI","MCI: W (Water supply)\nRow 3 of 14\nWhat do you verbalize?","Who\nWhat type\nWhere the source is","p.203");
c("mci-4","MCI","MCI: C (Command)\nRow 4 of 14\nWhat do you verbalize?","Who: taking or passing\nIncident name\nICP location\nUnified command and jurisdictions (law)","p.203");
c("mci-5","MCI","MCI: S (Strategy)\nRow 5 of 14\nWhat do you verbalize?","Offensive, defensive or combination\nMedical communications","p.204");
c("mci-6","MCI","MCI: S (Safety)\nRow 6 of 14\nWhat do you verbalize?","Scene secure\nSecondary devices\nHazardous materials","p.204");
c("mci-7","MCI","MCI: R (Rescue)\nRow 7 of 14\nWhat do you verbalize?","Triage\nTreatment\nTransport\nRTF if used","p.204");
c("mci-8","MCI","MCI: E (Exposures)\nRow 8 of 14\nWhat do you verbalize?","Interior\nExterior\nDownwind","p.204");
c("mci-9","MCI","MCI: C (Confinement)\nRow 9 of 14\nWhat do you verbalize?","Walking wounded\nTreatment areas","p.205");
c("mci-10","MCI","MCI: E (Extinguishment)\nRow 10 of 14\nWhat do you verbalize?","Size of lines\nNumber of lines","p.205");
c("mci-11","MCI","MCI: O (Overhaul)\nRow 11 of 14\nWhat do you verbalize?","Who\nWhere and what is the priority","p.205");
c("mci-12","MCI","MCI: V (Ventilation)\nRow 12 of 14\nWhat do you verbalize?","Weather\nShelter","p.205");
c("mci-13","MCI","MCI: S (Salvage)\nRow 13 of 14\nWhat do you verbalize?","Contact the RP\nWhere and what is the priority\nWho is doing it","p.205");
c("mci-14","MCI","MCI: S (Support)\nRow 14 of 14\nWhat do you verbalize?","Law, invest, PIO\nSafety, Red Cross, utility\nRehab, air, air ambulance\nBusses, gross decon","p.206");
c("hz-1","Hazmat","HAZMAT: S (Size-up)\nRow 1 of 14\nWhat do you verbalize?","FPODP\nWeather\nSeven sides\nIdentify the product\nERG\nLap\nIOCAN arrival report","p.208");
c("hz-2","Hazmat","HAZMAT: A (Apparatus)\nRow 2 of 14\nWhat do you verbalize?","Upwind and uphill\nPast three sides\nHot zone\nApproach","p.208");
c("hz-3","Hazmat","HAZMAT: W (Water supply)\nRow 3 of 14\nWhat do you verbalize?","Who\nWhat type\nWhere the source is","p.208");
c("hz-4","Hazmat","HAZMAT: C (Command)\nRow 4 of 14\nWhat do you verbalize?","Who: taking or passing\nIncident name\nICP location\nUnified command and jurisdictions","p.209");
c("hz-5","Hazmat","HAZMAT: S (Strategy)\nRow 5 of 14\nWhat do you verbalize?","Offensive, defensive or combination","p.209");
c("hz-6","Hazmat","HAZMAT: S (Safety)\nRow 6 of 14\nWhat do you verbalize?","Isolate and deny entry\nASO (assistant safety officer)","p.209");
c("hz-7","Hazmat","HAZMAT: R (Rescue)\nRow 7 of 14\nWhat do you verbalize?","Immediate victim removal\nGross decon\nEvacuation\nMedical","p.209");
c("hz-8","Hazmat","HAZMAT: E (Exposures)\nRow 8 of 14\nWhat do you verbalize?","Interior\nExterior\nDownwind","p.210");
c("hz-9","Hazmat","HAZMAT: C (Confinement)\nRow 9 of 14\nWhat do you verbalize?","Location\nEntry\nBackup\nTechnical reference\nTechnical decon","p.210");
c("hz-10","Hazmat","HAZMAT: E (Extinguishment)\nRow 10 of 14\nWhat do you verbalize?","Size of lines\nNumber of lines\nWater reactivity","p.210");
c("hz-11","Hazmat","HAZMAT: O (Overhaul)\nRow 11 of 14\nWhat do you verbalize?","Who\nWhere and what is the priority\nEquipment decon","p.210");
c("hz-12","Hazmat","HAZMAT: V (Ventilation)\nRow 12 of 14\nWhat do you verbalize?","Horizontal\nUpwind and uphill\n(In hazmat, this letter means watch the weather)","p.211");
c("hz-13","Hazmat","HAZMAT: S (Salvage)\nRow 13 of 14\nWhat do you verbalize?","Contact the RP\nWhere and what is the priority\nWho is doing it","p.211");
c("hz-14","Hazmat","HAZMAT: S (Support)\nRow 14 of 14\nWhat do you verbalize?","Alarms: hazmat teams, engines, trucks, ambulances\nPeople: safety, ASO, PIO, liaison, specialists\nEquipment: air, decon, rehab, lights, generators\nAgencies: law, Red Cross, utilities, hazmat","p.211");
c("mci-x1","MCI","Active shooter at a high school, you are first engine. Run FPODP.","F: active shooter, multiple shot\nP: shooter location unknown, up to 25 patients\nO: engine and ambulance, law on scene\nD: combination\nP: locate shooter with law, declare trauma MCI, call 5 engines, 10 ambulances, air; crew starts triage; call trauma center or DCF; set up treatment and transport","p.201");
c("hz-x1","Hazmat","Vapor leak on the C side of an industrial building, you are first engine. Run FPODP.","F: vapor/gas leak, C side\nP: hazmat leak, possibly occupied\nO: first engine, level 1 response\nD: combination\nP: engineer isolates and denies C side; you and firefighter enter A side to evacuate; declare level 2; call hazmat team","p.207");
c("fp-x1","Size-up","In the P of FPODP, what do candidates forget?","To say where their own crew is and what it is doing.","p.202, 208");

// Assessor score sheet (pp.259-260). Plain-English wording is Claude's rewording of the book's boxes.
// [name, points per box, [[plain words, what to listen for]]]
const SCORE = [
["Strategy and tactics",2,[
["Gives a first radio report when he arrives","what he sees and what he's doing"],
["Says if crews attack inside, outside, or both","offensive, defensive, combination"],
["Lists the jobs that need done","put the fire out, search, let smoke out"],
["Calls for more help early","second alarm, more engines, utilities"],
["Puts people first, then property",""],
["Picks a hose size and gets water","hose size, hydrant"],
["Puts hose between the fire and people or unburned rooms",""],
["Covers all the safety pieces","backup team, headcounts, shut off utilities"],
["Lets heat and smoke out early","ventilation"],
["Gets \"all clear\" on both searches","primary and secondary"]]],
["Running the scene (first-in officer)",2,[
["Takes command and gives the fire a name","\"Wacky Way Command\""],
["Says where he is running it from","command post, usually at his truck at first"],
["Gives each arriving crew a clear job","Engine 2: water and backup line. Truck 5: search and let smoke out"],
["Keeps each crew's job simple enough to track","no vague \"go help\""],
["Asks early for the chief and extra help","battalion chief, more officers, more alarms"],
["Tells each crew the goal, not just the task","\"find and get the kids out\""],
["Picks a radio channel for the crews inside","tactical channel"],
["Says how crews will reach him","radio channel, or face to face"],
["Adds help as the fire gets bigger","scales up, not all at once"],
["Tells crews to report to him until the chief takes over",""]]],
["Safety",2,[
["Parks trucks where they are safe and useful","apparatus placement, staging"],
["Keeps track of who is where","accountability"],
["Names a person to watch for safety","safety officer"],
["Has a crew ready to rescue firefighters","RIT or RIC"],
["Takes roll call at regular times","PAR"],
["Says he will pull crews out if it gets too bad","go defensive"],
["Plans rest and water for crews","rehab"],
["Calls an ambulance before anyone needs it","medic"],
["Names special dangers","power lines down, collapse"],
["Makes sure everyone wears their protective gear","PPE"]]],
["Problem solving",2,[
["Finds the real problem, not just the signs","smoke is a sign; where is the fire?"],
["Looks at all seven sides","4 walls, roof, basement, inside"],
["Has a backup plan",""],
["Makes a plan that fixes the real problem",""],
["Tells everyone the plan",""],
["Catches trouble early and acts fast",""],
["Checks that the plan is working","monitoring"],
["Changes the plan when needed","adjust"],
["Thinks ahead to the next step",""],
["Says he will review the fire afterward","post-incident analysis"]]],
["How he sounds (judge at the end)",4,[
["Stayed calm","steady voice, not rushed"],
["Sounded sure of himself","not wavering"],
["Would make a crew want to move",""],
["Sounded comfortable being in charge",""],
["Kept control of who was doing what",""]]]];
SCORE.forEach(([name, pts, boxes], n) => c("sc-" + (n + 1), "Score Sheet",
  "Score sheet: " + name.split(" (")[0] + "\nName all " + boxes.length + " boxes (" + pts + " points each).",
  boxes.map(b => b[0]).join("\n"), "pp.259-260"));
