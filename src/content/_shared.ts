import type { ConceptEntry, ContentQuizQuestion } from "./types";

function quizQuestion(id: string, prompt: string, options: [string,string,string], optionRationales: [string,string,string]): ContentQuizQuestion {
  return { id, prompt, options, correctIndex: 0, optionRationales };
}

function makeEntry(data: Omit<ConceptEntry, "quiz"> & { quizData: [ReturnType<typeof questionData>, ReturnType<typeof questionData>, ReturnType<typeof questionData>] }): ConceptEntry {
  const { quizData, ...entry } = data;
  return { ...entry, quiz: quizData.map((item, index) => quizQuestion(`${entry.id}-q${index+1}`, item.prompt, item.options, item.rationales)) as ConceptEntry["quiz"] };
}
type QuestionData = { prompt: string; options: [string,string,string]; rationales: [string,string,string] };
function questionData(prompt: string, correct: string, distractor: string, misconception: string): QuestionData {
 return { prompt, options: [correct, distractor, misconception], rationales: [`Correct: ${correct}`, `This is related, but it does not answer the question. The accurate point is: ${correct}`, `This claim overstates or changes the idea. The accurate point is: ${correct}`] };
}

const raw = [
  {
    id: 'superposition', slug: 'superposition', title: 'Quantum superposition', domain: 'physics',
    aliases: ['quantum superposition', 'superposition in physics'], keywords: ['quantum', 'state', 'measurement'],
    coreFacts: ['Before a measurement, a quantum system can be described by a combination of possible states.', 'The combination predicts probabilities for different measurement results.', 'A measurement produces one recorded result, while the setup affects which results are possible.'], oneBreath: 'A tiny quantum system can have a blend of possible states until a measurement gives one result.',
    levels: { kid: 'Imagine a special spinning toy whose direction is not settled in the usual way until you check it; the science uses a precise rule for the possible outcomes.', teen: 'A superposition is a mathematical combination of quantum states, not simply a hidden ordinary answer we have not looked up. Measurement outcomes follow probabilities set by that combination.', adult: 'A quantum state can be represented as a weighted combination of alternatives; measuring an observable yields a definite outcome sampled according to the state’s probabilities, with the measurement arrangement defining the observable.' },
    analogies: [
      { id: 'superposition-analogy-1', title: 'Unmixed paint', story: 'Two paint colors mixed in a cup make a new blend; the blend is real even before you inspect each drop.', everydayObject: 'paint cup' },
      { id: 'superposition-analogy-2', title: 'Music chord', story: 'Several notes played together form one sound with parts that can be separated by listening.', everydayObject: 'chord' },
      { id: 'superposition-analogy-3', title: 'Choose-a-path map', story: 'A route planner can keep several candidate routes active until you select a destination rule.', everydayObject: 'route map' },
    ],
    keyTakeaway: 'Superposition describes real quantum alternatives and their probabilities before a measurement.', whyItMatters: 'It helps explain interference patterns and why quantum experiments can differ from everyday intuition.',
    quizData: [
      questionData('Which statement captures a central fact about Quantum superposition?', 'Before a measurement, a quantum system can be described by a combination of possible states.', 'The combination predicts probabilities for different measurement results.', 'This idea says the outcome is fixed in advance and observation or context never matters.'),
      questionData('Which detail about Quantum superposition is accurate?', 'A measurement produces one recorded result, while the setup affects which results are possible.', 'This idea applies identically in every situation, with no limits or exceptions.', 'The combination predicts probabilities for different measurement results.'),
      questionData('Which statement best preserves an important limit or condition for Quantum superposition?', 'This idea means a single example is enough to prove the rule in all cases.', 'A measurement produces one recorded result, while the setup affects which results are possible.', 'Before a measurement, a quantum system can be described by a combination of possible states.'),
    ],
  },
  {
    id: 'schrodingers-cat', slug: 'schrodingers-cat', title: "Schrödinger's cat", domain: 'physics',
    aliases: ['schrodinger cat', 'Schrodinger’s cat thought experiment', 'quantum cat'], keywords: ['quantum measurement', 'thought experiment', 'superposition', 'entanglement'],
    coreFacts: ['The cat story is a thought experiment, not a practical recipe for testing quantum theory on pets.', 'It links a microscopic quantum event to a large visible outcome through a detector and a sealed setup.', 'The point is to question how and when quantum possibilities become definite measurement outcomes.'], oneBreath: "Schrödinger's cat is a made-up story that asks how quantum uncertainty could connect to a visible event like a cat being alive or dead.",
    levels: { kid: 'A scientist imagines a closed box with a cat and a device linked to a tiny uncertain event. The story asks what it means to say the event has not been checked yet; nobody should try this.', teen: 'The thought experiment exposes tension between quantum descriptions of tiny systems and definite outcomes we see at large scales. It is a question about measurement and interpretation, not a claim that ordinary cats are routinely in a magical state.', adult: 'Schrödinger’s setup couples a microscopic event to a macroscopic detector and outcome. It highlights the measurement problem: how a quantum state description relates to the single outcomes experienced in observation; interpretations differ on the account.' },
    analogies: [
      { id: 'schrodingers-cat-analogy-1', title: 'Sealed surprise box', story: 'A closed box with a mystery object makes you ask whether uncertainty is in the object, your knowledge, or the rules for checking.', everydayObject: 'mystery box' },
      { id: 'schrodingers-cat-analogy-2', title: 'Domino chain', story: 'A tiny trigger at the start of a chain can connect an unseen event to a large visible result.', everydayObject: 'dominoes' },
      { id: 'schrodingers-cat-analogy-3', title: 'Stage curtain', story: 'The story asks what a hidden scene means before the curtain opens and an observer sees the outcome.', everydayObject: 'curtain' },
    ],
    keyTakeaway: 'The cat is a thought experiment about measurement, not an experiment to perform on an animal.', whyItMatters: 'It gives people a vivid way to ask why quantum probability and everyday definite outcomes seem so different.',
    quizData: [
      questionData("Which statement captures a central fact about Schrödinger's cat?", 'The cat story is a thought experiment, not a practical recipe for testing quantum theory on pets.', 'It links a microscopic quantum event to a large visible outcome through a detector and a sealed setup.', 'This idea says the outcome is fixed in advance and observation or context never matters.'),
      questionData("Which detail about Schrödinger's cat is accurate?", 'The point is to question how and when quantum possibilities become definite measurement outcomes.', 'This idea applies identically in every situation, with no limits or exceptions.', 'It links a microscopic quantum event to a large visible outcome through a detector and a sealed setup.'),
      questionData("Which statement best preserves an important limit or condition for Schrödinger's cat?", 'This idea means a single example is enough to prove the rule in all cases.', 'The point is to question how and when quantum possibilities become definite measurement outcomes.', 'The cat story is a thought experiment, not a practical recipe for testing quantum theory on pets.'),
    ],
  },
  {
    id: 'relativity', slug: 'relativity', title: 'Relativity', domain: 'physics',
    aliases: ['Einstein relativity', 'special and general relativity'], keywords: ['spacetime', 'gravity', 'motion', 'light'],
    coreFacts: ['Measurements of time and distance depend on motion and gravity.', 'The speed of light in vacuum is the same for observers in inertial motion.', 'General relativity describes gravity as related to the geometry of spacetime.'], oneBreath: 'Relativity explains how motion and gravity affect measurements of time, space, and paths.',
    levels: { kid: 'Two people moving differently can measure time and distance differently, yet both can use the same dependable rules—like a fair game with rules that account for how players move.', teen: 'Special relativity connects space and time for observers moving steadily relative to one another; general relativity describes gravity through spacetime geometry.', adult: 'Special relativity’s Lorentz transformations relate inertial frames and preserve the vacuum light speed. General relativity models gravitation through spacetime curvature sourced by matter and energy.' },
    analogies: [
      { id: 'relativity-analogy-1', title: 'Moving walkway', story: 'People on moving walkways can report different travel times while following the same building layout.', everydayObject: 'walkway' },
      { id: 'relativity-analogy-2', title: 'Stretchy grid', story: 'A drawn grid can bend around a heavy object, helping picture how paths are affected by gravity.', everydayObject: 'grid' },
      { id: 'relativity-analogy-3', title: 'Train platform', story: 'A flash at two ends of a moving train can be timed differently by riders and platform observers.', everydayObject: 'train' },
    ],
    keyTakeaway: 'Time and distance measurements can differ between observers without making the underlying physics inconsistent.', whyItMatters: 'Relativity is essential for understanding gravity, fast particles, astronomy, and precise satellite timing.',
    quizData: [
      questionData('Which statement captures a central fact about Relativity?', 'Measurements of time and distance depend on motion and gravity.', 'The speed of light in vacuum is the same for observers in inertial motion.', 'This idea says the outcome is fixed in advance and observation or context never matters.'),
      questionData('Which detail about Relativity is accurate?', 'General relativity describes gravity as related to the geometry of spacetime.', 'This idea applies identically in every situation, with no limits or exceptions.', 'The speed of light in vacuum is the same for observers in inertial motion.'),
      questionData('Which statement best preserves an important limit or condition for Relativity?', 'This idea means a single example is enough to prove the rule in all cases.', 'General relativity describes gravity as related to the geometry of spacetime.', 'Measurements of time and distance depend on motion and gravity.'),
    ],
  },
  {
    id: 'energy-conservation', slug: 'energy-conservation', title: 'Conservation of energy', domain: 'physics',
    aliases: ['energy conservation', 'first law of thermodynamics'], keywords: ['energy', 'transfer', 'system', 'work'],
    coreFacts: ['In a closed system, total energy is conserved.', 'Energy can move between objects or change form, such as chemical energy becoming motion and heat.', 'A real accounting must define the system and include transfers across its boundary.'], oneBreath: 'Energy changes form and moves around, but the total in a properly closed system stays constant.',
    levels: { kid: 'A toy car can use stored spring energy to roll and make a little sound. The energy changed jobs; it did not vanish.', teen: 'Energy conservation is a bookkeeping rule: within a closed system, the total remains constant while energy is transferred or transformed.', adult: 'The first law states conservation of energy for a system, with internal-energy change determined by heat and work transfers under the chosen sign convention. System boundaries matter; apparent losses usually leave as transfers or dispersed thermal energy.' },
    analogies: [
      { id: 'energy-conservation-analogy-1', title: 'Piggy bank', story: 'Coins move from one pocket to another; counting all pockets shows the total did not disappear.', everydayObject: 'coin jar' },
      { id: 'energy-conservation-analogy-2', title: 'Water slides', story: 'Water can move downhill or turn a wheel, but a full system account tracks where it went.', everydayObject: 'water wheel' },
      { id: 'energy-conservation-analogy-3', title: 'Lunch energy', story: 'Food energy can support movement and warmth, changing form as your body uses it.', everydayObject: 'lunch' },
    ],
    keyTakeaway: 'Track where energy goes and define the system before calling it lost.', whyItMatters: 'This principle helps engineers check designs and scientists explain heating, motion, and chemical change.',
    quizData: [
      questionData('Which statement captures a central fact about Conservation of energy?', 'In a closed system, total energy is conserved.', 'Energy can move between objects or change form, such as chemical energy becoming motion and heat.', 'This idea says the outcome is fixed in advance and observation or context never matters.'),
      questionData('Which detail about Conservation of energy is accurate?', 'A real accounting must define the system and include transfers across its boundary.', 'This idea applies identically in every situation, with no limits or exceptions.', 'Energy can move between objects or change form, such as chemical energy becoming motion and heat.'),
      questionData('Which statement best preserves an important limit or condition for Conservation of energy?', 'This idea means a single example is enough to prove the rule in all cases.', 'A real accounting must define the system and include transfers across its boundary.', 'In a closed system, total energy is conserved.'),
    ],
  },
  {
    id: 'electric-current', slug: 'electric-current', title: 'Electric current', domain: 'physics',
    aliases: ['current electricity', 'electric current flow'], keywords: ['charge', 'circuit', 'amps', 'voltage'],
    coreFacts: ['Electric current is the rate at which electric charge passes a chosen point.', 'A sustained current needs a complete conducting path and an energy source in ordinary circuits.', 'Current is measured in amperes; current direction is defined by convention as positive-charge flow.'], oneBreath: 'Current tells how much electric charge passes a point each second.',
    levels: { kid: 'Think of beads moving around a complete loop. Counting how many pass a mark each second is like measuring current, though wires carry electric charge, not beads.', teen: 'Current is charge flow per unit time. In a simple circuit, a closed path and a voltage source can drive charge motion; current is measured in amperes.', adult: 'Electric current is I = dQ/dt through a surface. Conventional current direction follows positive charge, opposite electron drift in common metal wires; circuit behavior depends on voltage, resistance, and components.' },
    analogies: [
      { id: 'electric-current-analogy-1', title: 'Crowded doorway', story: 'Count how many people cross a doorway each second to picture a flow rate.', everydayObject: 'doorway' },
      { id: 'electric-current-analogy-2', title: 'Looping track', story: 'A complete loop lets runners keep moving around; a broken track interrupts the route.', everydayObject: 'track' },
      { id: 'electric-current-analogy-3', title: 'Water meter', story: 'A meter counts water passing a pipe section, much as current tracks charge passing a point.', everydayObject: 'water pipe' },
    ],
    keyTakeaway: 'Current measures charge passing a point over time, not the speed of one electron.', whyItMatters: 'It helps us understand circuit safety, device operation, and how electrical systems are designed.',
    quizData: [
      questionData('Which statement captures a central fact about Electric current?', 'Electric current is the rate at which electric charge passes a chosen point.', 'A sustained current needs a complete conducting path and an energy source in ordinary circuits.', 'This idea says the outcome is fixed in advance and observation or context never matters.'),
      questionData('Which detail about Electric current is accurate?', 'Current is measured in amperes; current direction is defined by convention as positive-charge flow.', 'This idea applies identically in every situation, with no limits or exceptions.', 'A sustained current needs a complete conducting path and an energy source in ordinary circuits.'),
      questionData('Which statement best preserves an important limit or condition for Electric current?', 'This idea means a single example is enough to prove the rule in all cases.', 'Current is measured in amperes; current direction is defined by convention as positive-charge flow.', 'Electric current is the rate at which electric charge passes a chosen point.'),
    ],
  },
  {
    id: 'sound-waves', slug: 'sound-waves', title: 'Sound waves', domain: 'physics',
    aliases: ['sound wave', 'how sound travels'], keywords: ['vibration', 'frequency', 'medium', 'hearing'],
    coreFacts: ['Sound in air travels as pressure variations caused by vibrating sources.', 'Sound needs a material medium and does not travel through a perfect vacuum.', 'Frequency relates to perceived pitch, while amplitude is related to loudness under ordinary listening conditions.'], oneBreath: 'Sound carries vibrations through matter, and our ears detect those vibrations.',
    levels: { kid: 'Tap a drum and its skin wiggles. The wiggle travels through air to your ear, like a line of people passing a gentle push.', teen: 'Sound is a mechanical wave: vibrating matter creates pressure changes that travel through a medium. Frequency influences pitch and amplitude is related to loudness.', adult: 'In gases, sound propagates through longitudinal pressure and density variations. Its speed depends on the medium’s properties; frequency and amplitude characterize distinct aspects of the wave.' },
    analogies: [
      { id: 'sound-waves-analogy-1', title: 'Crowd ripple', story: 'A small push passed along a crowd resembles a disturbance traveling while people mostly stay in place.', everydayObject: 'crowd' },
      { id: 'sound-waves-analogy-2', title: 'Pond ripple', story: 'A splash sends ripples outward across water; the disturbance travels through the material.', everydayObject: 'pond' },
      { id: 'sound-waves-analogy-3', title: 'Slinky pulse', story: 'A squeeze sent down a slinky shows a wave moving through a connected medium.', everydayObject: 'slinky' },
    ],
    keyTakeaway: 'Sound is a traveling vibration in a material, not a thing moving through empty space.', whyItMatters: 'Knowing how sound waves work helps with hearing, music, communication, and noise control.',
    quizData: [
      questionData('Which statement captures a central fact about Sound waves?', 'Sound in air travels as pressure variations caused by vibrating sources.', 'Sound needs a material medium and does not travel through a perfect vacuum.', 'This idea says the outcome is fixed in advance and observation or context never matters.'),
      questionData('Which detail about Sound waves is accurate?', 'Frequency relates to perceived pitch, while amplitude is related to loudness under ordinary listening conditions.', 'This idea applies identically in every situation, with no limits or exceptions.', 'Sound needs a material medium and does not travel through a perfect vacuum.'),
      questionData('Which statement best preserves an important limit or condition for Sound waves?', 'This idea means a single example is enough to prove the rule in all cases.', 'Frequency relates to perceived pitch, while amplitude is related to loudness under ordinary listening conditions.', 'Sound in air travels as pressure variations caused by vibrating sources.'),
    ],
  },
  {
    id: 'interest-rates', slug: 'interest-rates', title: 'Interest rates', domain: 'economics',
    aliases: ['interest rate', 'rates of interest', 'borrowing rate'], keywords: ['borrowing', 'saving', 'loan', 'percentage'],
    coreFacts: ['An interest rate is a price or return expressed relative to an amount of money over a period.', 'Borrowers commonly pay interest to lenders; savers may earn interest from an institution.', 'The total cost or return also depends on fees, compounding, timing, and contract terms.'], oneBreath: 'An interest rate tells what percentage is paid or earned for using money over time.',
    levels: { kid: 'If you borrow a library of tokens from a friend and return extra tokens later, the extra is like interest. A rate says how the extra compares with what you borrowed over time.', teen: 'A quoted rate expresses interest relative to principal for a stated time. To compare loans or savings, check compounding, fees, and whether the rate can change.', adult: 'Rates can be nominal or effective and may be fixed or variable. The amount accrued depends on principal, time, compounding convention, fees, and contract; an annual percentage alone does not capture every cost.' },
    analogies: [
      { id: 'interest-rates-analogy-1', title: 'Borrowed board game', story: 'A friend lends a game token and asks for a small extra token later; the rate describes the extra relative to the loan.', everydayObject: 'game tokens' },
      { id: 'interest-rates-analogy-2', title: 'Renting a bike', story: 'A rental price per hour is a time-based cost; interest is a money-use cost measured against an amount borrowed.', everydayObject: 'bike rental' },
      { id: 'interest-rates-analogy-3', title: 'Growing seeds', story: 'A savings balance can grow by a stated fraction over time, though real accounts have their own rules.', everydayObject: 'seedling' },
    ],
    keyTakeaway: 'Read the time period and fees along with the percentage.', whyItMatters: 'Rates influence borrowing, saving, business investment, and household budgets.',
    quizData: [
      questionData('Which statement captures a central fact about Interest rates?', 'An interest rate is a price or return expressed relative to an amount of money over a period.', 'Borrowers commonly pay interest to lenders; savers may earn interest from an institution.', 'This idea says the outcome is fixed in advance and observation or context never matters.'),
      questionData('Which detail about Interest rates is accurate?', 'The total cost or return also depends on fees, compounding, timing, and contract terms.', 'This idea applies identically in every situation, with no limits or exceptions.', 'Borrowers commonly pay interest to lenders; savers may earn interest from an institution.'),
      questionData('Which statement best preserves an important limit or condition for Interest rates?', 'This idea means a single example is enough to prove the rule in all cases.', 'The total cost or return also depends on fees, compounding, timing, and contract terms.', 'An interest rate is a price or return expressed relative to an amount of money over a period.'),
    ],
  },
  {
    id: 'inflation', slug: 'inflation', title: 'Inflation', domain: 'economics',
    aliases: ['price inflation', 'rising prices'], keywords: ['prices', 'purchasing power', 'basket', 'index'],
    coreFacts: ['Inflation is a sustained increase in the general level of prices over time.', 'When prices rise, a unit of money buys less on average, though individual prices can move differently.', 'Inflation is measured using price indexes built from selected goods and services.'], oneBreath: 'Inflation means prices overall are rising, so the same money usually buys less.',
    levels: { kid: 'If your usual snack basket costs more coins this year, each coin buys a bit less of that basket. One snack can still get cheaper while prices overall rise.', teen: 'Inflation tracks broad price changes over time rather than every item changing identically. A price index summarizes a selected basket, and purchasing power generally falls when the index rises.', adult: 'Inflation is a rate of change in an aggregate price index. Measurement depends on basket and methodology; relative prices may fall even during positive overall inflation.' },
    analogies: [
      { id: 'inflation-analogy-1', title: 'Grocery basket', story: 'Compare the cost of a regular basket over time to notice a broad price trend.', everydayObject: 'shopping basket' },
      { id: 'inflation-analogy-2', title: 'Ruler marks', story: 'A ruler’s marks stay fixed while the prices attached to items may creep upward together.', everydayObject: 'ruler' },
      { id: 'inflation-analogy-3', title: 'Pocket coins', story: 'The same coins may buy fewer items later if the overall price level rises.', everydayObject: 'coins' },
    ],
    keyTakeaway: 'Inflation concerns the overall price level, not one price tag.', whyItMatters: 'It affects pay, savings, budgets, contracts, and how people compare money across years.',
    quizData: [
      questionData('Which statement captures a central fact about Inflation?', 'Inflation is a sustained increase in the general level of prices over time.', 'When prices rise, a unit of money buys less on average, though individual prices can move differently.', 'This idea says the outcome is fixed in advance and observation or context never matters.'),
      questionData('Which detail about Inflation is accurate?', 'Inflation is measured using price indexes built from selected goods and services.', 'This idea applies identically in every situation, with no limits or exceptions.', 'When prices rise, a unit of money buys less on average, though individual prices can move differently.'),
      questionData('Which statement best preserves an important limit or condition for Inflation?', 'This idea means a single example is enough to prove the rule in all cases.', 'Inflation is measured using price indexes built from selected goods and services.', 'Inflation is a sustained increase in the general level of prices over time.'),
    ],
  },
  {
    id: 'supply-demand', slug: 'supply-demand', title: 'Supply and demand', domain: 'economics',
    aliases: ['supply and demand', 'market price'], keywords: ['buyers', 'sellers', 'quantity', 'price'],
    coreFacts: ['Demand describes how much buyers are willing and able to purchase at different prices.', 'Supply describes how much sellers are willing and able to offer at different prices.', 'Prices and quantities can adjust as buyers and sellers respond, alongside other influences.'], oneBreath: 'Supply and demand describe how buyers and sellers interact over prices and quantities.',
    levels: { kid: 'If many kids want a limited number of bright stickers, sellers may raise the price; if there are lots of stickers and few buyers, they may lower it.', teen: 'Demand and supply are relationships between price and quantities, all else equal. Their interaction can influence a market outcome, but costs, rules, expectations, and market power also matter.', adult: 'A demand curve and supply curve summarize planned quantities at prices under specified conditions. A competitive equilibrium is where plans coincide, though actual markets can depart from that model.' },
    analogies: [
      { id: 'supply-demand-analogy-1', title: 'Bake sale', story: 'More people wanting brownies than the tray holds can change what buyers offer.', everydayObject: 'brownies' },
      { id: 'supply-demand-analogy-2', title: 'Umbrella stand', story: 'Rain can raise demand for umbrellas while limited stock constrains supply.', everydayObject: 'umbrellas' },
      { id: 'supply-demand-analogy-3', title: 'Concert seats', story: 'A fixed number of seats and changing interest illustrate quantity limits and buyer demand.', everydayObject: 'seats' },
    ],
    keyTakeaway: 'Market prices reflect both buyers’ willingness to buy and sellers’ ability to offer.', whyItMatters: 'The model helps explain shortages, surpluses, and how changes in costs or preferences can shift markets.',
    quizData: [
      questionData('Which statement captures a central fact about Supply and demand?', 'Demand describes how much buyers are willing and able to purchase at different prices.', 'Supply describes how much sellers are willing and able to offer at different prices.', 'This idea says the outcome is fixed in advance and observation or context never matters.'),
      questionData('Which detail about Supply and demand is accurate?', 'Prices and quantities can adjust as buyers and sellers respond, alongside other influences.', 'This idea applies identically in every situation, with no limits or exceptions.', 'Supply describes how much sellers are willing and able to offer at different prices.'),
      questionData('Which statement best preserves an important limit or condition for Supply and demand?', 'This idea means a single example is enough to prove the rule in all cases.', 'Prices and quantities can adjust as buyers and sellers respond, alongside other influences.', 'Demand describes how much buyers are willing and able to purchase at different prices.'),
    ],
  },
  {
    id: 'opportunity-cost', slug: 'opportunity-cost', title: 'Opportunity cost', domain: 'economics',
    aliases: ['opportunity cost', 'next-best alternative'], keywords: ['choice', 'tradeoff', 'scarcity', 'alternative'],
    coreFacts: ['Opportunity cost is the value of the best alternative given up when making a choice.', 'It depends on the options actually available to the decision-maker.', 'It is broader than money spent and does not mean adding every forgone option together.'], oneBreath: 'The opportunity cost of a choice is the best other thing you give up.',
    levels: { kid: 'If you spend your free hour drawing instead of playing soccer, the soccer time is the opportunity you gave up.', teen: 'Because time and resources are limited, choosing one option means forgoing another. The relevant cost is the next-best available alternative, not every possible alternative.', adult: 'Opportunity cost is the value of the highest-valued feasible alternative forgone. It can include time, benefits, or resources and is not necessarily a cash expense.' },
    analogies: [
      { id: 'opportunity-cost-analogy-1', title: 'Last cookie', story: 'Taking the last cookie means giving up the best other use someone had for it.', everydayObject: 'cookie' },
      { id: 'opportunity-cost-analogy-2', title: 'Saturday hour', story: 'An hour spent on one activity cannot also be spent on the strongest alternative.', everydayObject: 'clock' },
      { id: 'opportunity-cost-analogy-3', title: 'One seat', story: 'Choosing one passenger for a limited seat means another feasible use of that seat is missed.', everydayObject: 'chair' },
    ],
    keyTakeaway: 'Ask what your best available alternative was.', whyItMatters: 'It makes tradeoffs visible in personal plans, business decisions, and public policy.',
    quizData: [
      questionData('Which statement captures a central fact about Opportunity cost?', 'Opportunity cost is the value of the best alternative given up when making a choice.', 'It depends on the options actually available to the decision-maker.', 'This idea says the outcome is fixed in advance and observation or context never matters.'),
      questionData('Which detail about Opportunity cost is accurate?', 'It is broader than money spent and does not mean adding every forgone option together.', 'This idea applies identically in every situation, with no limits or exceptions.', 'It depends on the options actually available to the decision-maker.'),
      questionData('Which statement best preserves an important limit or condition for Opportunity cost?', 'This idea means a single example is enough to prove the rule in all cases.', 'It is broader than money spent and does not mean adding every forgone option together.', 'Opportunity cost is the value of the best alternative given up when making a choice.'),
    ],
  },
  {
    id: 'compound-interest', slug: 'compound-interest', title: 'Compound interest', domain: 'economics',
    aliases: ['compounding', 'interest on interest'], keywords: ['principal', 'growth', 'period', 'balance'],
    coreFacts: ['Compound interest is interest calculated on principal and accumulated interest.', 'The balance can grow faster over time than with simple interest at the same positive rate.', 'Actual growth depends on rate, compounding schedule, deposits, withdrawals, and fees.'], oneBreath: 'Compound interest lets earlier interest become part of the amount that can earn later interest.',
    levels: { kid: 'A snowball can gather more snow as it rolls. In a savings account, earlier interest can join the balance and earn more interest later.', teen: 'With compounding, accrued interest is added to the balance used for later calculations. The schedule and any extra deposits or withdrawals affect the result.', adult: 'For a fixed periodic rate with no cash flows, compounding applies the rate to the evolving balance; frequency and effective rate determine growth. Real products may include variable rates, fees, and taxes.' },
    analogies: [
      { id: 'compound-interest-analogy-1', title: 'Snowball', story: 'A bigger rolling snowball can collect more snow each turn, like a balance including prior growth.', everydayObject: 'snowball' },
      { id: 'compound-interest-analogy-2', title: 'Stacking blocks', story: 'Each new layer rests on the growing stack, just as later interest can build on a larger balance.', everydayObject: 'blocks' },
      { id: 'compound-interest-analogy-3', title: 'Garden seeds', story: 'Seeds from earlier plants can add to what grows next season; compounding similarly builds on prior gains.', everydayObject: 'garden' },
    ],
    keyTakeaway: 'With compounding, the base can include previously earned interest.', whyItMatters: 'It helps people compare savings plans and understand how debt balances can grow.',
    quizData: [
      questionData('Which statement captures a central fact about Compound interest?', 'Compound interest is interest calculated on principal and accumulated interest.', 'The balance can grow faster over time than with simple interest at the same positive rate.', 'This idea says the outcome is fixed in advance and observation or context never matters.'),
      questionData('Which detail about Compound interest is accurate?', 'Actual growth depends on rate, compounding schedule, deposits, withdrawals, and fees.', 'This idea applies identically in every situation, with no limits or exceptions.', 'The balance can grow faster over time than with simple interest at the same positive rate.'),
      questionData('Which statement best preserves an important limit or condition for Compound interest?', 'This idea means a single example is enough to prove the rule in all cases.', 'Actual growth depends on rate, compounding schedule, deposits, withdrawals, and fees.', 'Compound interest is interest calculated on principal and accumulated interest.'),
    ],
  },
  {
    id: 'scarcity', slug: 'scarcity', title: 'Scarcity', domain: 'economics',
    aliases: ['economic scarcity', 'limited resources'], keywords: ['resources', 'wants', 'choices', 'allocation'],
    coreFacts: ['Scarcity means available resources are limited relative to wants and possible uses.', 'Scarcity requires choices about how resources are used.', 'Scarcity does not necessarily mean a resource is rare in absolute terms or that a person is poor.'], oneBreath: 'Scarcity means there is not enough of every resource for every possible use, so choices matter.',
    levels: { kid: 'There may be enough paint for one poster or a small sign, but not both. You must decide where the limited paint goes.', teen: 'Economists use scarcity to describe limits on time, materials, skills, and other resources relative to competing uses.', adult: 'Scarcity is a condition of constrained resources against competing ends. It creates allocation choices and opportunity costs, independent of whether an item is objectively rare.' },
    analogies: [
      { id: 'scarcity-analogy-1', title: 'One picnic blanket', story: 'A single blanket cannot host two separate picnics at once, so someone must choose its use.', everydayObject: 'blanket' },
      { id: 'scarcity-analogy-2', title: 'Battery charge', story: 'Limited charge must be divided among a flashlight, radio, or toy.', everydayObject: 'battery' },
      { id: 'scarcity-analogy-3', title: 'Garden patch', story: 'A small plot cannot grow every crop at once; space has competing uses.', everydayObject: 'garden plot' },
    ],
    keyTakeaway: 'Limited resources make allocation choices unavoidable.', whyItMatters: 'It explains why households, firms, and governments must set priorities.',
    quizData: [
      questionData('Which statement captures a central fact about Scarcity?', 'Scarcity means available resources are limited relative to wants and possible uses.', 'Scarcity requires choices about how resources are used.', 'This idea says the outcome is fixed in advance and observation or context never matters.'),
      questionData('Which detail about Scarcity is accurate?', 'Scarcity does not necessarily mean a resource is rare in absolute terms or that a person is poor.', 'This idea applies identically in every situation, with no limits or exceptions.', 'Scarcity requires choices about how resources are used.'),
      questionData('Which statement best preserves an important limit or condition for Scarcity?', 'This idea means a single example is enough to prove the rule in all cases.', 'Scarcity does not necessarily mean a resource is rare in absolute terms or that a person is poor.', 'Scarcity means available resources are limited relative to wants and possible uses.'),
    ],
  },
  {
    id: 'public-goods', slug: 'public-goods', title: 'Public goods', domain: 'economics',
    aliases: ['public good', 'non-rival and non-excludable goods'], keywords: ['non-rival', 'non-excludable', 'shared', 'free rider'],
    coreFacts: ['A pure public good is non-rival: one person’s use does not reduce another’s use.', 'A pure public good is non-excludable: preventing people from using it is difficult.', 'Many real services are mixed or congestible rather than perfectly public goods.'], oneBreath: 'A public good is hard to keep people from using and one person using it does not use it up for others.',
    levels: { kid: 'A lighthouse warning can help many boats at once, and it is hard to give the warning only to boats that paid.', teen: 'Public goods have non-rival and non-excludable features in the pure model. Some real examples only partly fit, especially when crowding occurs.', adult: 'The standard economic definition combines non-rivalry in consumption with non-excludability. These properties can create free-rider incentives and make private provision difficult, though institutions vary.' },
    analogies: [
      { id: 'public-goods-analogy-1', title: 'Streetlight', story: 'Many walkers benefit from the same lit sidewalk at once, and excluding a passerby is difficult.', everydayObject: 'streetlight' },
      { id: 'public-goods-analogy-2', title: 'Weather alert', story: 'A warning can reach many listeners without being used up by the first person.', everydayObject: 'alert' },
      { id: 'public-goods-analogy-3', title: 'Park fireworks view', story: 'A distant display may be seen by many, though a crowded viewing spot can become congested.', everydayObject: 'fireworks' },
    ],
    keyTakeaway: 'Check whether use crowds others out and whether access can be blocked.', whyItMatters: 'The idea helps communities decide how to fund shared benefits such as alerts, knowledge, and public safety.',
    quizData: [
      questionData('Which statement captures a central fact about Public goods?', 'A pure public good is non-rival: one person’s use does not reduce another’s use.', 'A pure public good is non-excludable: preventing people from using it is difficult.', 'This idea says the outcome is fixed in advance and observation or context never matters.'),
      questionData('Which detail about Public goods is accurate?', 'Many real services are mixed or congestible rather than perfectly public goods.', 'This idea applies identically in every situation, with no limits or exceptions.', 'A pure public good is non-excludable: preventing people from using it is difficult.'),
      questionData('Which statement best preserves an important limit or condition for Public goods?', 'This idea means a single example is enough to prove the rule in all cases.', 'Many real services are mixed or congestible rather than perfectly public goods.', 'A pure public good is non-rival: one person’s use does not reduce another’s use.'),
    ],
  },
  {
    id: 'presumption-innocence', slug: 'presumption-innocence', title: 'Presumption of innocence', domain: 'law',
    aliases: ['innocent until proven guilty', 'presumption of innocence'], keywords: ['criminal process', 'burden of proof', 'fair trial', 'evidence'],
    coreFacts: ['In criminal proceedings, the prosecution generally must prove the charge under the applicable standard.', 'The accused is treated as not guilty unless and until guilt is established through the process.', 'Exact procedures and standards can vary by jurisdiction and type of proceeding.'], oneBreath: 'In a criminal case, the government must prove its claim; a person is not treated as guilty just because accused.',
    levels: { kid: 'If someone says your classmate broke a rule, the teacher should check evidence before deciding. A claim alone is not proof.', teen: 'The presumption places the burden on the prosecution in criminal trials and supports fair process. It does not mean every accusation is false or that all legal systems use identical procedures.', adult: 'The principle constrains adjudication by requiring the prosecution to establish guilt to the governing criminal standard. Its implementation and related rights depend on jurisdiction.' },
    analogies: [
      { id: 'presumption-innocence-analogy-1', title: 'Unopened notebook', story: 'A claim that a notebook was copied needs checking before a student is blamed.', everydayObject: 'notebook' },
      { id: 'presumption-innocence-analogy-2', title: 'Mystery footprints', story: 'Footprints may prompt questions, but investigators still need evidence linking someone to an act.', everydayObject: 'footprints' },
      { id: 'presumption-innocence-analogy-3', title: 'Scoreboard review', story: 'A disputed score should be checked against the record before declaring a player lost.', everydayObject: 'scoreboard' },
    ],
    keyTakeaway: 'An accusation is not the same as a proven criminal charge.', whyItMatters: 'It protects people from punishment based only on suspicion and helps make trials fair.',
    quizData: [
      questionData('Which statement captures a central fact about Presumption of innocence?', 'In criminal proceedings, the prosecution generally must prove the charge under the applicable standard.', 'The accused is treated as not guilty unless and until guilt is established through the process.', 'This idea says the outcome is fixed in advance and observation or context never matters.'),
      questionData('Which detail about Presumption of innocence is accurate?', 'Exact procedures and standards can vary by jurisdiction and type of proceeding.', 'This idea applies identically in every situation, with no limits or exceptions.', 'The accused is treated as not guilty unless and until guilt is established through the process.'),
      questionData('Which statement best preserves an important limit or condition for Presumption of innocence?', 'This idea means a single example is enough to prove the rule in all cases.', 'Exact procedures and standards can vary by jurisdiction and type of proceeding.', 'In criminal proceedings, the prosecution generally must prove the charge under the applicable standard.'),
    ],
  },
  {
    id: 'burden-of-proof', slug: 'burden-of-proof', title: 'Burden of proof', domain: 'law',
    aliases: ['legal burden', 'who must prove a case'], keywords: ['evidence', 'claim', 'standard', 'court'],
    coreFacts: ['The burden of proof identifies which party must establish a claim or issue.', 'The required standard of proof depends on the type of case and jurisdiction.', 'A burden is not the same as the evidence itself or a guarantee about the result.'], oneBreath: 'The burden of proof tells who has to show enough evidence for a legal claim.',
    levels: { kid: 'In a game, if one player challenges a score, the rules say who must show the score sheet and how convincing it must be.', teen: 'The burden allocates responsibility for proving issues, while a standard describes how convincing the proof must be. Both can vary across legal contexts.', adult: 'Legal analysis distinguishes the burden of production from the burden of persuasion. Applicable allocations and standards depend on substantive rules and procedural context.' },
    analogies: [
      { id: 'burden-of-proof-analogy-1', title: 'Receipt check', story: 'A shop may ask the person requesting a refund to show the receipt under its process.', everydayObject: 'receipt' },
      { id: 'burden-of-proof-analogy-2', title: 'Science fair claim', story: 'A student making a claim may need results that meet the contest’s evidence rules.', everydayObject: 'chart' },
      { id: 'burden-of-proof-analogy-3', title: 'Lost ball', story: 'A team’s rules decide who must establish where the ball went and how the call is reviewed.', everydayObject: 'ball' },
    ],
    keyTakeaway: 'Find out who must prove which point and how strongly.', whyItMatters: 'It helps people understand why evidence and procedure matter in resolving disputes.',
    quizData: [
      questionData('Which statement captures a central fact about Burden of proof?', 'The burden of proof identifies which party must establish a claim or issue.', 'The required standard of proof depends on the type of case and jurisdiction.', 'This idea says the outcome is fixed in advance and observation or context never matters.'),
      questionData('Which detail about Burden of proof is accurate?', 'A burden is not the same as the evidence itself or a guarantee about the result.', 'This idea applies identically in every situation, with no limits or exceptions.', 'The required standard of proof depends on the type of case and jurisdiction.'),
      questionData('Which statement best preserves an important limit or condition for Burden of proof?', 'This idea means a single example is enough to prove the rule in all cases.', 'A burden is not the same as the evidence itself or a guarantee about the result.', 'The burden of proof identifies which party must establish a claim or issue.'),
    ],
  },
  {
    id: 'contract', slug: 'contract', title: 'Contracts', domain: 'law',
    aliases: ['contract law', 'agreement'], keywords: ['offer', 'acceptance', 'obligation', 'terms'],
    coreFacts: ['A contract is an agreement that the law may recognize and enforce when relevant requirements are met.', 'Requirements such as agreement, capacity, and consideration vary across legal systems and contract types.', 'Not every promise is legally enforceable, and a written document is not always the only relevant evidence.'], oneBreath: 'A contract is an agreement that can create promises the law may enforce.',
    levels: { kid: 'Two neighbors agree that one will fix a fence and the other will pay. Whether the law treats it as an enforceable contract depends on the rules and details.', teen: 'Contracts help people set terms and expectations. Legal requirements and remedies differ by jurisdiction, so a promise is not automatically a contract.', adult: 'Contract formation and enforceability depend on jurisdiction-specific rules, including agreement and other required elements. Interpretation, defenses, and remedies depend on facts and applicable law.' },
    analogies: [
      { id: 'contract-analogy-1', title: 'Borrowed costume', story: 'Clear terms about borrowing and returning a costume help everyone know the deal.', everydayObject: 'costume' },
      { id: 'contract-analogy-2', title: 'Team job chart', story: 'A shared plan assigning tasks and deadlines resembles agreed responsibilities.', everydayObject: 'job chart' },
      { id: 'contract-analogy-3', title: 'Lunch swap', story: 'A clear swap—what each person gives and receives—makes the agreement easier to understand.', everydayObject: 'lunch' },
    ],
    keyTakeaway: 'A promise and an enforceable contract are not always the same thing.', whyItMatters: 'Contracts let people and organizations plan exchanges and seek remedies when agreed duties are not met.',
    quizData: [
      questionData('Which statement captures a central fact about Contracts?', 'A contract is an agreement that the law may recognize and enforce when relevant requirements are met.', 'Requirements such as agreement, capacity, and consideration vary across legal systems and contract types.', 'This idea says the outcome is fixed in advance and observation or context never matters.'),
      questionData('Which detail about Contracts is accurate?', 'Not every promise is legally enforceable, and a written document is not always the only relevant evidence.', 'This idea applies identically in every situation, with no limits or exceptions.', 'Requirements such as agreement, capacity, and consideration vary across legal systems and contract types.'),
      questionData('Which statement best preserves an important limit or condition for Contracts?', 'This idea means a single example is enough to prove the rule in all cases.', 'Not every promise is legally enforceable, and a written document is not always the only relevant evidence.', 'A contract is an agreement that the law may recognize and enforce when relevant requirements are met.'),
    ],
  },
  {
    id: 'precedent', slug: 'precedent', title: 'Legal precedent', domain: 'law',
    aliases: ['precedent in law', 'case precedent'], keywords: ['prior decision', 'court', 'similar facts', 'reasoning'],
    coreFacts: ['A precedent is an earlier legal decision used to guide later cases.', 'Whether a decision binds a later court depends on court hierarchy, jurisdiction, and the issue.', 'Judges distinguish cases when legally relevant facts or rules differ.'], oneBreath: 'Precedent means courts may use earlier decisions to guide similar later cases.',
    levels: { kid: 'A school may follow an earlier solution to a similar problem, but a different rule or important difference can change the answer.', teen: 'Precedent supports consistency, but not every old case controls every new one. Courts consider authority, jurisdiction, legal issue, and relevant differences.', adult: 'Stare decisis gives prior holdings varying persuasive or binding force according to hierarchy and jurisdiction. A court may distinguish a case based on material differences.' },
    analogies: [
      { id: 'precedent-analogy-1', title: 'Recipe notes', story: 'A cook can reuse a previous fix for a similar dish, while noticing when ingredients differ.', everydayObject: 'recipe' },
      { id: 'precedent-analogy-2', title: 'Classroom rulebook', story: 'A past ruling on a similar classroom dispute can guide the next one if the rules match.', everydayObject: 'rulebook' },
      { id: 'precedent-analogy-3', title: 'Trail markers', story: 'Earlier hikers’ markers can guide a route, but a changed path may call for a different turn.', everydayObject: 'trail' },
    ],
    keyTakeaway: 'An earlier decision matters only if its authority and issue fit the new case.', whyItMatters: 'Precedent helps make legal decisions more predictable while allowing careful distinctions.',
    quizData: [
      questionData('Which statement captures a central fact about Legal precedent?', 'A precedent is an earlier legal decision used to guide later cases.', 'Whether a decision binds a later court depends on court hierarchy, jurisdiction, and the issue.', 'This idea says the outcome is fixed in advance and observation or context never matters.'),
      questionData('Which detail about Legal precedent is accurate?', 'Judges distinguish cases when legally relevant facts or rules differ.', 'This idea applies identically in every situation, with no limits or exceptions.', 'Whether a decision binds a later court depends on court hierarchy, jurisdiction, and the issue.'),
      questionData('Which statement best preserves an important limit or condition for Legal precedent?', 'This idea means a single example is enough to prove the rule in all cases.', 'Judges distinguish cases when legally relevant facts or rules differ.', 'A precedent is an earlier legal decision used to guide later cases.'),
    ],
  },
  {
    id: 'civil-criminal', slug: 'civil-criminal', title: 'Civil and criminal law', domain: 'law',
    aliases: ['civil versus criminal law', 'criminal case vs civil case'], keywords: ['lawsuit', 'prosecution', 'remedy', 'punishment'],
    coreFacts: ['Criminal cases address alleged offenses prosecuted by the state and can lead to criminal penalties.', 'Civil cases usually resolve disputes between parties and may award remedies such as money or orders.', 'The same event can sometimes lead to both kinds of cases, with different parties and standards.'], oneBreath: 'Criminal law deals with offenses prosecuted by the state; civil law usually resolves disputes and remedies.',
    levels: { kid: 'If a shop is robbed, the state may bring a criminal case, while the shop may separately seek money for losses in a civil case.', teen: 'Civil and criminal cases differ in who brings them, what they seek, and their proof standards. One event can raise both kinds of legal questions.', adult: 'Criminal proceedings are state prosecutions for offenses; civil proceedings adjudicate private or public claims for relief. Parties, burdens, and consequences differ by jurisdiction.' },
    analogies: [
      { id: 'civil-criminal-analogy-1', title: 'Broken window', story: 'A school may discipline a rule-breaker while a family separately asks for repair costs.', everydayObject: 'window' },
      { id: 'civil-criminal-analogy-2', title: 'Library book', story: 'A library can seek return or replacement while a separate authority investigates alleged theft.', everydayObject: 'book' },
      { id: 'civil-criminal-analogy-3', title: 'Road collision', story: 'A state may address a traffic offense and drivers may separately resolve injury or damage claims.', everydayObject: 'road' },
    ],
    keyTakeaway: 'Ask who brought the case and what outcome the case seeks.', whyItMatters: 'The distinction helps people understand court roles and why one event can produce separate legal processes.',
    quizData: [
      questionData('Which statement captures a central fact about Civil and criminal law?', 'Criminal cases address alleged offenses prosecuted by the state and can lead to criminal penalties.', 'Civil cases usually resolve disputes between parties and may award remedies such as money or orders.', 'This idea says the outcome is fixed in advance and observation or context never matters.'),
      questionData('Which detail about Civil and criminal law is accurate?', 'The same event can sometimes lead to both kinds of cases, with different parties and standards.', 'This idea applies identically in every situation, with no limits or exceptions.', 'Civil cases usually resolve disputes between parties and may award remedies such as money or orders.'),
      questionData('Which statement best preserves an important limit or condition for Civil and criminal law?', 'This idea means a single example is enough to prove the rule in all cases.', 'The same event can sometimes lead to both kinds of cases, with different parties and standards.', 'Criminal cases address alleged offenses prosecuted by the state and can lead to criminal penalties.'),
    ],
  },
  {
    id: 'due-process', slug: 'due-process', title: 'Due process', domain: 'law',
    aliases: ['procedural fairness', 'due process of law'], keywords: ['notice', 'hearing', 'fair procedure', 'rights'],
    coreFacts: ['Due process requires fair procedures before government deprives a person of protected interests.', 'The procedures required depend on the context, stakes, and applicable law.', 'Notice and a meaningful chance to respond are common parts of procedural fairness.'], oneBreath: 'Due process means government must use fair steps before taking away certain rights or interests.',
    levels: { kid: 'Before a school takes away a student’s important privilege, a fair process might explain the concern and let the student respond.', teen: 'Due process is not one identical checklist for every situation. Required protections vary with the type of action and the law that applies.', adult: 'Constitutional and statutory due-process requirements are context-sensitive and may balance the private interest, risk of error, and governmental interests.' },
    analogies: [
      { id: 'due-process-analogy-1', title: 'Contest appeal', story: 'A contestant should hear the judging reason and get a chance to point out a scoring error.', everydayObject: 'score sheet' },
      { id: 'due-process-analogy-2', title: 'Club membership', story: 'A club process can give a member notice and a chance to reply before removal.', everydayObject: 'club card' },
      { id: 'due-process-analogy-3', title: 'Package dispute', story: 'A delivery service can review both records and the customer’s account before closing a claim.', everydayObject: 'parcel' },
    ],
    keyTakeaway: 'Fair process gives people a chance to know and answer a case that affects them.', whyItMatters: 'It reduces mistaken decisions and supports trust when authorities make serious choices.',
    quizData: [
      questionData('Which statement captures a central fact about Due process?', 'Due process requires fair procedures before government deprives a person of protected interests.', 'The procedures required depend on the context, stakes, and applicable law.', 'This idea says the outcome is fixed in advance and observation or context never matters.'),
      questionData('Which detail about Due process is accurate?', 'Notice and a meaningful chance to respond are common parts of procedural fairness.', 'This idea applies identically in every situation, with no limits or exceptions.', 'The procedures required depend on the context, stakes, and applicable law.'),
      questionData('Which statement best preserves an important limit or condition for Due process?', 'This idea means a single example is enough to prove the rule in all cases.', 'Notice and a meaningful chance to respond are common parts of procedural fairness.', 'Due process requires fair procedures before government deprives a person of protected interests.'),
    ],
  },
  {
    id: 'privacy', slug: 'privacy', title: 'Privacy rights', domain: 'law',
    aliases: ['right to privacy', 'personal privacy'], keywords: ['personal information', 'consent', 'data', 'jurisdiction'],
    coreFacts: ['Privacy protections govern how personal spaces, information, and choices may be accessed or used.', 'The source and scope of privacy rights vary across laws and jurisdictions.', 'Privacy is not absolute; lawful limits and competing interests may apply.'], oneBreath: 'Privacy rules protect parts of people’s lives and information, with limits set by law.',
    levels: { kid: 'A diary has a lock because its owner wants control over who reads it. Laws also set rules about personal information and when access may be allowed.', teen: 'Privacy can concern homes, communications, personal data, and decisions. Specific protections and exceptions depend on the jurisdiction and situation.', adult: 'Privacy interests arise from multiple legal sources and contexts, including constitutional, statutory, and common-law rules. Their scope and exceptions require jurisdiction-specific analysis.' },
    analogies: [
      { id: 'privacy-analogy-1', title: 'Locked diary', story: 'A lock signals that access to personal thoughts should have a reason and boundary.', everydayObject: 'diary' },
      { id: 'privacy-analogy-2', title: 'Borrowed photo', story: 'Sharing a photo with one friend does not automatically mean everyone may reuse it.', everydayObject: 'photo' },
      { id: 'privacy-analogy-3', title: 'Home doorway', story: 'A doorway marks a private space where entry generally needs a lawful basis or permission.', everydayObject: 'doorway' },
    ],
    keyTakeaway: 'Privacy protection depends on what information or space is involved and which rules apply.', whyItMatters: 'It matters when people share data, use devices, or face searches and surveillance.',
    quizData: [
      questionData('Which statement captures a central fact about Privacy rights?', 'Privacy protections govern how personal spaces, information, and choices may be accessed or used.', 'The source and scope of privacy rights vary across laws and jurisdictions.', 'This idea says the outcome is fixed in advance and observation or context never matters.'),
      questionData('Which detail about Privacy rights is accurate?', 'Privacy is not absolute; lawful limits and competing interests may apply.', 'This idea applies identically in every situation, with no limits or exceptions.', 'The source and scope of privacy rights vary across laws and jurisdictions.'),
      questionData('Which statement best preserves an important limit or condition for Privacy rights?', 'This idea means a single example is enough to prove the rule in all cases.', 'Privacy is not absolute; lawful limits and competing interests may apply.', 'Privacy protections govern how personal spaces, information, and choices may be accessed or used.'),
    ],
  },
  {
    id: 'natural-selection', slug: 'natural-selection', title: 'Natural selection', domain: 'biology',
    aliases: ['selection by nature', 'evolution by natural selection'], keywords: ['variation', 'inheritance', 'reproduction', 'adaptation'],
    coreFacts: ['Individuals in a population vary in traits, and some variation can be inherited.', 'When inherited traits affect reproductive success in an environment, their frequencies can change across generations.', 'Natural selection acts on existing variation and does not give organisms traits because they need them.'], oneBreath: 'Natural selection is a process where inherited differences affect who leaves more offspring over generations.',
    levels: { kid: 'If some beetles’ colors help them avoid birds, those beetles may leave more young. Over many generations, that color can become more common.', teen: 'Natural selection is differential reproductive success tied to heritable variation. It acts across generations, not because an individual decides to adapt.', adult: 'Selection changes trait and allele frequencies when heritable variation is associated with differences in reproductive success in a particular environment.' },
    analogies: [
      { id: 'natural-selection-analogy-1', title: 'Bean sorting', story: 'If a sorter repeatedly picks certain inherited bean colors to plant, those colors can become more common.', everydayObject: 'beans' },
      { id: 'natural-selection-analogy-2', title: 'Bird feeder', story: 'Birds eating some seed types more often can change which plants leave seeds next season.', everydayObject: 'seeds' },
      { id: 'natural-selection-analogy-3', title: 'Snowy field', story: 'A coat color that hides an animal in one setting may affect survival and reproduction there.', everydayObject: 'snowfield' },
    ],
    keyTakeaway: 'Populations evolve across generations; individuals do not evolve a useful trait on demand.', whyItMatters: 'It helps explain adaptation and the diversity of life without assuming organisms plan changes.',
    quizData: [
      questionData('Which statement captures a central fact about Natural selection?', 'Individuals in a population vary in traits, and some variation can be inherited.', 'When inherited traits affect reproductive success in an environment, their frequencies can change across generations.', 'This idea says the outcome is fixed in advance and observation or context never matters.'),
      questionData('Which detail about Natural selection is accurate?', 'Natural selection acts on existing variation and does not give organisms traits because they need them.', 'This idea applies identically in every situation, with no limits or exceptions.', 'When inherited traits affect reproductive success in an environment, their frequencies can change across generations.'),
      questionData('Which statement best preserves an important limit or condition for Natural selection?', 'This idea means a single example is enough to prove the rule in all cases.', 'Natural selection acts on existing variation and does not give organisms traits because they need them.', 'Individuals in a population vary in traits, and some variation can be inherited.'),
    ],
  },
  {
    id: 'cells', slug: 'cells', title: 'Cells', domain: 'biology',
    aliases: ['cell biology', 'living cells'], keywords: ['membrane', 'organelles', 'tissue', 'life'],
    coreFacts: ['Cells are the basic structural and functional units of living organisms.', 'A cell is bounded by a membrane and carries out processes needed for life.', 'Cells vary widely; not every cell has a nucleus or the same internal structures.'], oneBreath: 'Cells are tiny living building blocks that carry out the jobs organisms need.',
    levels: { kid: 'Your body is built from tiny rooms with boundaries and tools inside. Each cell has its own jobs, and many work together.', teen: 'Cells are the smallest units generally considered living. Their structures differ across organisms and cell types; bacteria, for example, lack a nucleus.', adult: 'Cell theory describes cells as fundamental units of structure and function, with cells arising from pre-existing cells. Prokaryotic and eukaryotic cells differ in organization.' },
    analogies: [
      { id: 'cells-analogy-1', title: 'Workshop', story: 'A cell resembles a small workshop with a boundary and tools assigned to different tasks.', everydayObject: 'workshop' },
      { id: 'cells-analogy-2', title: 'Apartment block', story: 'Many different rooms and workers can coordinate inside a larger building, like cells in an organism.', everydayObject: 'building' },
      { id: 'cells-analogy-3', title: 'Kitchen', story: 'A kitchen takes in materials and carries out organized work, though a cell is a living system.', everydayObject: 'kitchen' },
    ],
    keyTakeaway: 'Cells share core life functions but are not all built alike.', whyItMatters: 'Understanding cells explains growth, healing, infection, and how living bodies are organized.',
    quizData: [
      questionData('Which statement captures a central fact about Cells?', 'Cells are the basic structural and functional units of living organisms.', 'A cell is bounded by a membrane and carries out processes needed for life.', 'This idea says the outcome is fixed in advance and observation or context never matters.'),
      questionData('Which detail about Cells is accurate?', 'Cells vary widely; not every cell has a nucleus or the same internal structures.', 'This idea applies identically in every situation, with no limits or exceptions.', 'A cell is bounded by a membrane and carries out processes needed for life.'),
      questionData('Which statement best preserves an important limit or condition for Cells?', 'This idea means a single example is enough to prove the rule in all cases.', 'Cells vary widely; not every cell has a nucleus or the same internal structures.', 'Cells are the basic structural and functional units of living organisms.'),
    ],
  },
  {
    id: 'dna', slug: 'dna', title: 'DNA', domain: 'biology',
    aliases: ['deoxyribonucleic acid', 'genetic material'], keywords: ['genes', 'sequence', 'inheritance', 'instructions'],
    coreFacts: ['DNA is a molecule that stores hereditary information in many organisms.', 'Genes are DNA regions whose information contributes to functional products, often through RNA and proteins.', 'DNA is not a complete blueprint that alone determines every trait; environment and development also matter.'], oneBreath: 'DNA is a molecule that stores inherited information cells use in building and running an organism.',
    levels: { kid: 'Think of DNA as a long set of recipe notes in a cell. Cells read parts at different times, and surroundings also affect how the organism grows.', teen: 'DNA sequences carry genetic information. Cells use selected regions to make functional products, while development and environment influence traits too.', adult: 'DNA’s nucleotide sequence encodes hereditary information; gene expression involves regulatory processes and often RNA and protein products. Phenotypes arise through interactions among genotype, development, and environment.' },
    analogies: [
      { id: 'dna-analogy-1', title: 'Recipe collection', story: 'DNA has recipe-like sections, but cells decide which to use and conditions affect the result.', everydayObject: 'recipe book' },
      { id: 'dna-analogy-2', title: 'Library shelf', story: 'A cell can consult selected pages from a large information collection when needed.', everydayObject: 'library' },
      { id: 'dna-analogy-3', title: 'Bead sequence', story: 'The order of colored beads can store a message, like the ordered units in a DNA strand.', everydayObject: 'beads' },
    ],
    keyTakeaway: 'DNA contributes inherited instructions, but traits are shaped by more than DNA alone.', whyItMatters: 'It helps explain inheritance, biological differences, and how cells make needed molecules.',
    quizData: [
      questionData('Which statement captures a central fact about DNA?', 'DNA is a molecule that stores hereditary information in many organisms.', 'Genes are DNA regions whose information contributes to functional products, often through RNA and proteins.', 'This idea says the outcome is fixed in advance and observation or context never matters.'),
      questionData('Which detail about DNA is accurate?', 'DNA is not a complete blueprint that alone determines every trait; environment and development also matter.', 'This idea applies identically in every situation, with no limits or exceptions.', 'Genes are DNA regions whose information contributes to functional products, often through RNA and proteins.'),
      questionData('Which statement best preserves an important limit or condition for DNA?', 'This idea means a single example is enough to prove the rule in all cases.', 'DNA is not a complete blueprint that alone determines every trait; environment and development also matter.', 'DNA is a molecule that stores hereditary information in many organisms.'),
    ],
  },
  {
    id: 'ecosystem', slug: 'ecosystem', title: 'Ecosystems', domain: 'biology',
    aliases: ['ecology system', 'ecosystem interactions'], keywords: ['organisms', 'environment', 'energy', 'nutrients'],
    coreFacts: ['An ecosystem includes living organisms and the nonliving environment they interact with.', 'Energy flows through ecosystems while matter such as nutrients cycles.', 'Ecosystems change over time and their boundaries can be defined at different scales.'], oneBreath: 'An ecosystem is a community of living things interacting with each other and their surroundings.',
    levels: { kid: 'A pond includes fish, plants, water, sunlight, and mud. Changes to one part can affect others in the pond.', teen: 'Ecosystems combine organisms with physical conditions and interactions. Energy moves through food webs, while materials cycle in different ways.', adult: 'Ecology studies interacting biotic communities and abiotic environments across chosen spatial and temporal scales. Energy transfer and biogeochemical cycles link components.' },
    analogies: [
      { id: 'ecosystem-analogy-1', title: 'School garden', story: 'Plants, insects, soil, water, and sunlight interact in one small place.', everydayObject: 'garden' },
      { id: 'ecosystem-analogy-2', title: 'Kitchen web', story: 'Ingredients, cooks, heat, and timing affect the whole meal system.', everydayObject: 'kitchen' },
      { id: 'ecosystem-analogy-3', title: 'Pond neighborhood', story: 'Different pond residents depend on water conditions and one another in different ways.', everydayObject: 'pond' },
    ],
    keyTakeaway: 'Living things and their surroundings form connected systems.', whyItMatters: 'The ecosystem view helps people understand habitat changes and predict effects of environmental decisions.',
    quizData: [
      questionData('Which statement captures a central fact about Ecosystems?', 'An ecosystem includes living organisms and the nonliving environment they interact with.', 'Energy flows through ecosystems while matter such as nutrients cycles.', 'This idea says the outcome is fixed in advance and observation or context never matters.'),
      questionData('Which detail about Ecosystems is accurate?', 'Ecosystems change over time and their boundaries can be defined at different scales.', 'This idea applies identically in every situation, with no limits or exceptions.', 'Energy flows through ecosystems while matter such as nutrients cycles.'),
      questionData('Which statement best preserves an important limit or condition for Ecosystems?', 'This idea means a single example is enough to prove the rule in all cases.', 'Ecosystems change over time and their boundaries can be defined at different scales.', 'An ecosystem includes living organisms and the nonliving environment they interact with.'),
    ],
  },
  {
    id: 'vaccines', slug: 'vaccines', title: 'Vaccines', domain: 'biology',
    aliases: ['vaccination', 'immunization'], keywords: ['immune system', 'antigen', 'memory', 'protection'],
    coreFacts: ['Vaccines train parts of the immune system to recognize a target without requiring the disease itself.', 'Different vaccines use different technologies and produce different kinds of immune responses.', 'Protection varies by vaccine, disease, person, and time; vaccination does not guarantee infection is impossible.'], oneBreath: 'Vaccines help the immune system prepare to recognize a germ and respond more effectively later.',
    levels: { kid: 'A vaccine is like a practice drill: the body learns to recognize a target so it can respond faster if it meets the real germ.', teen: 'Vaccines expose the immune system to a safe form or component of a target, depending on the vaccine type. They reduce risk or severity but do not make every infection impossible.', adult: 'Vaccination induces adaptive immune responses, often including memory cells or antibodies. Mechanism, effectiveness, duration, and recommendations vary by product, pathogen, and individual.' },
    analogies: [
      { id: 'vaccines-analogy-1', title: 'Practice alarm', story: 'A drill lets responders rehearse before a real emergency without causing the emergency.', everydayObject: 'alarm drill' },
      { id: 'vaccines-analogy-2', title: 'Wanted poster', story: 'The immune system can learn a recognizable feature to watch for.', everydayObject: 'poster' },
      { id: 'vaccines-analogy-3', title: 'Firefighter exercise', story: 'Practice helps a team respond faster when a real call arrives.', everydayObject: 'training' },
    ],
    keyTakeaway: 'Vaccines train immune defenses; their protection is substantial but not absolute.', whyItMatters: 'They help prevent illness and reduce disease spread and severity in communities.',
    quizData: [
      questionData('Which statement captures a central fact about Vaccines?', 'Vaccines train parts of the immune system to recognize a target without requiring the disease itself.', 'Different vaccines use different technologies and produce different kinds of immune responses.', 'This idea says the outcome is fixed in advance and observation or context never matters.'),
      questionData('Which detail about Vaccines is accurate?', 'Protection varies by vaccine, disease, person, and time; vaccination does not guarantee infection is impossible.', 'This idea applies identically in every situation, with no limits or exceptions.', 'Different vaccines use different technologies and produce different kinds of immune responses.'),
      questionData('Which statement best preserves an important limit or condition for Vaccines?', 'This idea means a single example is enough to prove the rule in all cases.', 'Protection varies by vaccine, disease, person, and time; vaccination does not guarantee infection is impossible.', 'Vaccines train parts of the immune system to recognize a target without requiring the disease itself.'),
    ],
  },
  {
    id: 'photosynthesis', slug: 'photosynthesis', title: 'Photosynthesis', domain: 'biology',
    aliases: ['plant photosynthesis', 'photosynthesis in plants'], keywords: ['light', 'carbon dioxide', 'sugar', 'chloroplast'],
    coreFacts: ['Photosynthesis uses light energy to build energy-rich molecules from carbon dioxide and water.', 'In oxygenic photosynthesis, oxygen is released as a by-product.', 'Photosynthesis occurs in plants, algae, and some bacteria, with varying biological machinery.'], oneBreath: 'Photosynthesis uses light to help make energy-rich sugar from simpler materials.',
    levels: { kid: 'A leaf uses sunlight like a power source to help turn air and water ingredients into sugar the plant can use.', teen: 'In plants, chloroplasts capture light energy to drive reactions that store energy in sugars; oxygen is released in the familiar oxygenic process.', adult: 'Photosynthetic organisms convert light energy into chemical energy. The Calvin cycle fixes carbon dioxide, while light-dependent reactions provide energy carriers; details differ among organisms.' },
    analogies: [
      { id: 'photosynthesis-analogy-1', title: 'Solar kitchen', story: 'Sunlight powers a leaf’s chemical kitchen, which turns simple ingredients into stored food energy.', everydayObject: 'kitchen' },
      { id: 'photosynthesis-analogy-2', title: 'Charging pantry', story: 'A plant stores captured energy in molecules much as a pantry stores supplies for later use.', everydayObject: 'pantry' },
      { id: 'photosynthesis-analogy-3', title: 'Bakery', story: 'Light supplies energy for building sugar molecules from carbon dioxide and water.', everydayObject: 'bakery' },
    ],
    keyTakeaway: 'Plants store some captured light energy in chemical form.', whyItMatters: 'Photosynthesis supports food webs and contributes oxygen to the atmosphere.',
    quizData: [
      questionData('Which statement captures a central fact about Photosynthesis?', 'Photosynthesis uses light energy to build energy-rich molecules from carbon dioxide and water.', 'In oxygenic photosynthesis, oxygen is released as a by-product.', 'This idea says the outcome is fixed in advance and observation or context never matters.'),
      questionData('Which detail about Photosynthesis is accurate?', 'Photosynthesis occurs in plants, algae, and some bacteria, with varying biological machinery.', 'This idea applies identically in every situation, with no limits or exceptions.', 'In oxygenic photosynthesis, oxygen is released as a by-product.'),
      questionData('Which statement best preserves an important limit or condition for Photosynthesis?', 'This idea means a single example is enough to prove the rule in all cases.', 'Photosynthesis occurs in plants, algae, and some bacteria, with varying biological machinery.', 'Photosynthesis uses light energy to build energy-rich molecules from carbon dioxide and water.'),
    ],
  },
  {
    id: 'microbiome', slug: 'microbiome', title: 'Microbiome', domain: 'biology',
    aliases: ['human microbiome', 'gut microbiome'], keywords: ['microbes', 'community', 'body', 'environment'],
    coreFacts: ['A microbiome is a community of microorganisms associated with a particular environment, often considered with their genes or functions.', 'Microbial communities vary among body sites, people, and over time.', 'Microbes can have helpful, neutral, or harmful effects depending on context and interactions.'], oneBreath: 'A microbiome is a community of tiny organisms living in a place, such as part of the body.',
    levels: { kid: 'Your gut is like a neighborhood where many tiny microbes live. Different residents can affect what happens there, and the community can change.', teen: 'Microbiome can refer to microbial communities and sometimes their collective genes or functions. Effects depend on species, location, and interactions with the host.', adult: 'Definitions vary, but microbiome commonly encompasses microorganisms in a defined habitat and may include their collective genetic material and activity. Composition and function are context-dependent.' },
    analogies: [
      { id: 'microbiome-analogy-1', title: 'Community garden', story: 'Different tiny residents share a habitat and influence its conditions.', everydayObject: 'garden' },
      { id: 'microbiome-analogy-2', title: 'Busy apartment', story: 'Many neighbors occupy one building, each with different interactions and roles.', everydayObject: 'apartment' },
      { id: 'microbiome-analogy-3', title: 'Coral reef', story: 'A host habitat supports many interacting organisms whose effects depend on the relationship.', everydayObject: 'reef' },
    ],
    keyTakeaway: 'A microbiome is a changing community, not one kind of germ.', whyItMatters: 'It helps researchers study digestion, immunity, ecosystems, and how microbes interact with hosts.',
    quizData: [
      questionData('Which statement captures a central fact about Microbiome?', 'A microbiome is a community of microorganisms associated with a particular environment, often considered with their genes or functions.', 'Microbial communities vary among body sites, people, and over time.', 'This idea says the outcome is fixed in advance and observation or context never matters.'),
      questionData('Which detail about Microbiome is accurate?', 'Microbes can have helpful, neutral, or harmful effects depending on context and interactions.', 'This idea applies identically in every situation, with no limits or exceptions.', 'Microbial communities vary among body sites, people, and over time.'),
      questionData('Which statement best preserves an important limit or condition for Microbiome?', 'This idea means a single example is enough to prove the rule in all cases.', 'Microbes can have helpful, neutral, or harmful effects depending on context and interactions.', 'A microbiome is a community of microorganisms associated with a particular environment, often considered with their genes or functions.'),
    ],
  },
];

export const conceptCards: ConceptEntry[] = raw.filter((item) => item.id !== "scarcity" && item.id !== "privacy" && item.id !== "microbiome").map((item) => makeEntry(item as Parameters<typeof makeEntry>[0]));
