import type { VehicleType } from '@/types/models';

// Editorial mapping and corrections: docs/ROAD_RULES_CONTENT.md.
export const roadRuleSources = {
  rules: { title: 'NaTIS · Rules of the Road', url: 'https://www.natis.gov.za/index.php/downloads/learner-driver-manual?download=4%3Arules-of-the-road-draft1' },
  signs: { title: 'NaTIS · Road Traffic Signs', url: 'https://www.natis.gov.za/index.php/downloads/learner-driver-manual/road-traffic-signs' },
  childSeats: { title: 'Government · Child restraint requirements', url: 'https://www.gov.za/news/media-statements/free-state-police-roads-and-transport-child-restraint-regulations-14-may-2015' },
  goodsSpeed: { title: 'Government · Vehicle speed limits amendment', url: 'https://www.gov.za/documents/national-road-traffic-act-regulations-amendment-11-nov-2016-0000' },
  crashes: { title: 'SAPS · Reporting a collision', url: 'https://www.saps.gov.za/_blocks/faq/faq303.htm' },
  alcohol: { title: 'SAnews · Alcohol limits and proposed changes', url: 'https://www.sanews.gov.za/south-africa/government-plans-amend-legislation-driving-and-drinking-policy' },
  alcoholUpdate: { title: 'Government · October 2026 alcohol policy update', url: 'https://www.gov.za/news/speeches/deputy-minister-mkhuleko-hlengwa-sab-sharp-responsible-partnerships-event-08-oct-2026' },
} as const;

export type RoadRuleSourceId = keyof typeof roadRuleSources;
export type RoadRuleLesson = {
  id: string;
  title: string;
  summary: string;
  takeaway: string;
  points: { title: string; body: string }[];
  watchOut: string;
  scenario: { question: string; answer: string };
  facts?: { value: string; label: string }[];
  factNote?: string;
  signIds?: string[];
  routeNotes?: Partial<Record<VehicleType, string>>;
  sources: { id: RoadRuleSourceId; reference: string }[];
};
export type RoadRuleChapter = {
  id: string;
  title: string;
  description: string;
  lessons: RoadRuleLesson[];
};

export const roadRulesReviewedOn = '22 November 2026';
export const roadRuleChapters: RoadRuleChapter[] = [
  {
    id: 'sharing-the-road', title: 'Share the road', description: 'Enter safely, keep left and make your intentions clear.',
    lessons: [
      {
        id: 'entering-a-road', title: 'Entering and crossing a road', summary: 'A signal tells others what you intend. A safe gap lets you act.',
        takeaway: 'Enter or cross only when you can do so without obstructing or endangering traffic.',
        points: [
          { title: 'Look for a usable gap', body: 'Before leaving a driveway or crossing a public road, check both directions and allow enough time for your whole vehicle to clear. Include people walking or cycling in your checks.' },
          { title: 'Moving away is a manoeuvre', body: 'From a parked position, check mirrors and blind spots, signal when needed and give way to moving traffic. An indicator does not require another driver to let you in.' },
          { title: 'Keep control when reversing', body: 'Reverse only when it is safe. Check the area behind and around the vehicle and keep the movement short and controlled.' },
        ],
        watchOut: 'There is no blanket rule that you must always stop before entering every public road. Stop when a sign, officer or the traffic situation requires it.',
        scenario: { question: 'You have indicated out of a driveway, but a vehicle on the road would have to brake to let you in. Can you go?', answer: 'Wait. Your signal does not create priority. Choose a gap that lets you enter safely without obstructing the approaching vehicle.' },
        sources: [{ id: 'rules', reference: '§6.49 and §6.59 · pp. 32–33, 36' }],
      },
      {
        id: 'keeping-left', title: 'Keeping left and using lanes', summary: 'Position your vehicle where other road users expect it.',
        takeaway: 'Drive on the left and change lanes only when the move is safe.',
        points: [
          { title: 'Use the correct side', body: 'Keep to the left half of a two-way road. On a divided road, use the left-hand carriageway unless signs or a traffic officer direct you elsewhere.' },
          { title: 'Check before moving across', body: 'Check mirrors and the relevant blind spot, signal in good time, and move only if you will not obstruct or endanger other traffic. Follow lane arrows and road markings.' },
          { title: 'The shoulder is not an extra lane', body: 'Do not use the shoulder to pass. A limited daylight exception allows moving onto the shoulder while being overtaken on a road with one lane in each direction, only when safe and people and vehicles are visible for at least 150 m.' },
        ],
        watchOut: 'Being flashed from behind does not require you to move into an unsafe shoulder. Keep control and make space only where it is safe and permitted.',
        scenario: { question: 'A slow queue is ahead. May you drive along the shoulder to get past it?', answer: 'No. The exception for allowing another vehicle to overtake does not let you use the shoulder as an overtaking lane.' },
        sources: [{ id: 'rules', reference: '§6.37–6.40 and §6.45 · pp. 27–30' }],
      },
      {
        id: 'signals-and-priority', title: 'Signals and instructions', summary: 'Make your next move clear without assuming a right of way.',
        takeaway: 'Signal early enough to warn others, then check that the manoeuvre is safe.',
        points: [
          { title: 'Give enough warning', body: 'Use direction indicators before turning or changing lanes. A signal must be clear and last long enough for approaching road users to understand your intention; there is no universal three-minute signal rule.' },
          { title: 'Follow the officer', body: 'An authorised traffic officer’s direction takes precedence over a conflicting traffic sign or light. Stop when directed by an officer in uniform, and obey lawful temporary traffic controls.' },
          { title: 'Make room for emergencies', body: 'Give immediate right of way to an emergency vehicle using its siren and emergency warning lights. Make space safely and predictably. Use your own hooter only when needed for safety.' },
        ],
        watchOut: 'A turn signal, a hooter or flashing headlights does not give you permission to force a gap.',
        scenario: { question: 'The traffic light is green, but the traffic officer facing you signals STOP. What do you do?', answer: 'Stop. Follow the officer’s instruction even though the light would otherwise allow you to proceed.' },
        sources: [{ id: 'rules', reference: '§6.15–6.16, §6.41–6.42, §6.60 · pp. 20, 28, 36' }, { id: 'signs', reference: '§8.1 · p. 57' }],
      },
    ],
  },
  {
    id: 'space-and-speed', title: 'Manage speed and space', description: 'Choose a safe speed, leave a gap and pass with care.',
    lessons: [
      {
        id: 'speed-limits', title: 'Speed limits', summary: 'Know the road limit and the limit for your vehicle.',
        signIds: ['R201', 'R101'],
        takeaway: 'Use the lowest applicable limit, and slow down further when conditions require it.',
        facts: [{ value: '60', label: 'km/h · urban roads' }, { value: '100', label: 'km/h · outside urban areas, not freeways' }, { value: '120', label: 'km/h · freeways' }],
        factNote: 'General limits unless a sign sets a different limit. Lower vehicle-class limits still apply.',
        points: [
          { title: 'Remember 60 / 100 / 120', body: 'Unless a sign sets a different limit: 60 km/h applies on urban public roads, 100 km/h on public roads outside urban areas that are not freeways, and 120 km/h on freeways.' },
          { title: 'Vehicle limits still apply', body: 'Goods vehicles above 3 500 kg and up to 9 000 kg GVM have a 100 km/h class limit; those above 9 000 kg have an 80 km/h class limit. Specified goods-vehicle combinations also have class limits. Buses and minibuses or midibuses operating under an operating licence have a 100 km/h limit.' },
          { title: 'A limit is a ceiling', body: 'Rain, pedestrians, a bend or limited visibility can require a much lower speed. You may not exceed the limit to complete an overtake.' },
        ],
        routeNotes: { code10: 'GVM means the permitted maximum mass of the vehicle and its load. An empty truck does not automatically qualify for a higher speed limit. Check its class and the applicable combination limit.' },
        watchOut: 'A 120 km/h freeway sign does not cancel an 80 or 100 km/h limit that applies to your vehicle class.',
        scenario: { question: 'You are driving an ordinary light car on an unsigned public road in an urban area. What is the general maximum?', answer: '60 km/h. A lower posted limit or unsafe conditions can require you to drive more slowly.' },
        sources: [{ id: 'rules', reference: '§6.27–6.29 · p. 24' }, { id: 'goodsSpeed', reference: 'GN 1408 of 2016 · amendment to regulation 293' }],
      },
      {
        id: 'following-distance', title: 'Following distance', summary: 'Leave time to react, not just a few metres of road.',
        takeaway: 'Leave enough space to stop safely if the vehicle ahead slows or stops suddenly.',
        facts: [{ value: '2+ sec', label: 'Light vehicles and motorcycles · normal conditions' }, { value: '3+ sec', label: 'Heavy vehicles · normal conditions' }],
        points: [
          { title: 'Use a fixed reference', body: 'Choose a roadside object. When the rear of the vehicle ahead passes it, count a full time gap before the front of your vehicle reaches it.' },
          { title: 'Start with the manual’s minimum', body: 'In normal conditions the learner manual recommends at least 2 seconds for light motor vehicles and motorcycles, and at least 3 seconds for heavy motor vehicles. These are starting points, not a guarantee of a safe stopping distance.' },
          { title: 'Increase the gap', body: 'Allow more time in rain, on a slippery road, with poor visibility, with a heavier load or when someone follows you too closely. Avoid sudden braking to punish a tailgater.' },
        ],
        routeNotes: { code8: 'For your light-vehicle route, begin with at least 2 seconds in normal conditions and increase it whenever visibility or grip worsens.', code10: 'For your heavy-vehicle route, the manual starts at 3 seconds in normal conditions. Vehicle mass, load and braking performance may require considerably more space.', code1: 'The manual starts at 2 seconds in normal conditions for motorcycles. Increase the gap when grip or visibility is reduced.' },
        watchOut: '“Three car lengths” is not a reliable rule at every speed. A time gap grows into a longer distance as speed increases.',
        scenario: { question: 'Your gap is two seconds on a dry road. Heavy rain starts. Is the same gap still enough?', answer: 'Increase it. Reduced grip and visibility mean you need more time and distance to react and stop.' },
        sources: [{ id: 'rules', reference: '§6.49 · p. 32; light-vehicle K53 manual, volume 2, module 25' }],
      },
      {
        id: 'overtaking', title: 'Overtaking and passing', summary: 'A safe overtake needs a clear view and a safe return.',
        takeaway: 'Normally pass on the right, within the speed limit, and return only when safely clear.',
        points: [
          { title: 'Plan the whole move', body: 'Check behind, ahead and alongside. Make sure signs and markings allow the move and that you can pass and return without making others brake or swerve.' },
          { title: 'Know when to wait', body: 'Do not move into the oncoming side near a blind rise, bend or other restricted view. Never pass a vehicle that has stopped at a pedestrian crossing.' },
          { title: 'Passing on the left has conditions', body: 'It can be allowed safely when the vehicle ahead is turning right. Other permitted cases include urban roads wide enough for two lines of traffic in each direction, urban one-way roads wide enough for two lines, marked-lane one-way roadways, or an officer’s direction. Never pass on the shoulder or verge.' },
          { title: 'When you are being passed', body: 'Keep safely left and do not accelerate until the overtaking vehicle has passed. Take special care near a stationary bus because people may step into the road.' },
        ],
        watchOut: 'An indicator on the vehicle ahead is a clue, not proof that the road beside it is clear.',
        scenario: { question: 'The vehicle ahead signals right, but passing on its left would put your wheels on the shoulder. May you pass?', answer: 'No. Wait for a safe, lawful opportunity on the roadway. The right-turn exception does not permit passing on the shoulder.' },
        sources: [{ id: 'rules', reference: '§6.38, §6.45 and §6.53 · pp. 27–30, 34' }],
      },
    ],
  },
  {
    id: 'junctions-and-people', title: 'Junctions and people', description: 'Read the controls and protect people crossing your path.',
    lessons: [
      {
        id: 'stops-and-traffic-lights', title: 'Stops and traffic lights', summary: 'Stop fully, establish priority and check before proceeding.',
        signIds: ['R1', 'S2', 'S3'],
        takeaway: 'Permission to move still depends on it being safe to do so.',
        points: [
          { title: 'STOP means a complete stop', body: 'Stop behind the stop line. If there is no line, stop with the front of the vehicle in line with the STOP sign. At an all-way stop, vehicles that stopped before you proceed first, when safe.' },
          { title: 'Red, amber and green', body: 'Red means stop. Amber means stop unless you are too close to stop safely. Green allows you to proceed only if the way is safe; it does not remove your duty to yield when turning across another road user’s path.' },
          { title: 'Treat flashing signals correctly', body: 'A flashing red traffic signal requires a stop, then you may proceed when safe. At a railway crossing, flashing red warns of a train: stop and wait until the signal stops and it is safe. These are different situations.' },
        ],
        watchOut: 'Amber is not an instruction to accelerate. Do not enter a junction if you cannot clear it safely.',
        scenario: { question: 'You reach a four-way stop just after another vehicle stops. Do you move first because you are going straight?', answer: 'No. Stop completely and allow the vehicle that stopped first to proceed, provided it is safe. Going straight does not override the arrival order.' },
        sources: [{ id: 'signs', reference: '§3.1 and §8 · pp. 4–5, 56' }],
      },
      {
        id: 'traffic-circles', title: 'Traffic circles and mini-circles', summary: 'Look at the sign, not just the size of the circle.',
        signIds: ['R2.2', 'R137'],
        takeaway: 'Travel clockwise and obey the priority control at your entrance.',
        points: [
          { title: 'Ordinary traffic circle', body: 'Unless signs or an officer direct otherwise, give way to traffic approaching from your right within the junction. Approach slowly enough to assess the traffic already circulating.' },
          { title: 'R2.2 yield at traffic circle', body: 'This control, often used at mini-circles, requires you to yield to vehicles already in the circle and those that will cross their entrance yield line before you cross yours. The driver reaching the yield line first may proceed first, when safe.' },
          { title: 'Choose a lane before entry', body: 'Follow the arrows and markings, signal your intended turn and watch for pedestrians. Do not cut across another lane to reach an exit; change lanes only when safe.' },
        ],
        watchOut: '“Every circle is first come, first served” is wrong. The sign and traffic control determine the applicable priority.',
        scenario: { question: 'At an R2.2-controlled mini-circle, another driver will cross their yield line before you cross yours. Who goes first?', answer: 'Yield to that driver. Wait if necessary, then enter when clear. Always check vehicles already in the circle too.' },
        sources: [{ id: 'rules', reference: '§6.46 · pp. 30–31' }, { id: 'signs', reference: '§3.1 · R2.2, p. 5' }],
      },
      {
        id: 'pedestrians-and-animals', title: 'Pedestrians, crossings and animals', summary: 'Expect people and animals to move into your path.',
        signIds: ['R2.1', 'W306'],
        takeaway: 'Slow down or stop to yield at crossings, and never pass a vehicle stopped there.',
        points: [
          { title: 'Protect the crossing', body: 'Yield to a pedestrian crossing within a pedestrian crossing. At a yield-to-pedestrians sign, look for people crossing or waiting to cross and be ready to stop.' },
          { title: 'A stopped vehicle can hide a person', body: 'Do not pass another vehicle stopped at a pedestrian crossing. Near schools, buses and parked vehicles, reduce speed and scan for people who may be hidden.' },
          { title: 'Animals require patience', body: 'Stop when signalled by a person leading or driving the animals specified in the rules, and when animals are crossing. Move on only after they have crossed and the road is safe.' },
        ],
        watchOut: 'Do not assume someone sees you because you can see them. Children and people behind a bus may enter the road unexpectedly.',
        scenario: { question: 'A car has stopped at a crossing. You cannot see anyone crossing from your lane. Can you drive past?', answer: 'No. A pedestrian may be hidden by the stopped car. Do not pass it at the crossing.' },
        sources: [{ id: 'rules', reference: '§6.38, §6.53 and §6.60 · pp. 28, 34, 36' }, { id: 'signs', reference: '§3.1 · R2.1, p. 5' }],
      },
    ],
  },
  {
    id: 'stopping-and-freeways', title: 'Stopping and freeways', description: 'Know where to stop, where to park and how freeways differ.',
    lessons: [
      {
        id: 'stopping-and-parking', title: 'Stopping is not the same as parking', summary: 'A short stop can still be prohibited.',
        signIds: ['R216', 'R217'],
        takeaway: 'You cannot park where stopping is prohibited. Hazard lights do not create an exception.',
        points: [
          { title: 'Check the restriction', body: 'A no-stopping restriction is stricter than a no-parking restriction. Obey signs and do not stop where your vehicle would endanger or obstruct traffic.' },
          { title: 'Keep vulnerable places clear', body: 'Do not stop in a tunnel, subway, on a bridge, or within 6 m of one. Do not stop within a railway reserve at a level crossing, or alongside an obstruction where you would block or endanger traffic.' },
          { title: 'Secure a parked vehicle', body: 'Apply the parking brake or otherwise effectively prevent movement before leaving the vehicle. Do not block an entrance, encroach onto a sidewalk or hide a road sign.' },
        ],
        watchOut: 'Necessary stops to avoid a crash, obey an officer, or for a cause beyond your control are different from choosing a convenient place to wait.',
        scenario: { question: 'You want to wait in a no-stopping area for a passenger. Does switching on hazard lights make it lawful?', answer: 'No. A passenger pickup is not an exception to the no-stopping restriction. Find a permitted place.' },
        sources: [{ id: 'rules', reference: '§6.47–6.49 · pp. 31–33' }],
      },
      {
        id: 'parking-distances', title: 'Parking distances to remember', summary: 'Use the right distance for the hazard and the setting.',
        takeaway: 'Remember what each number measures, including which side of a crossing it applies to.',
        facts: [{ value: '9 m', label: 'Before a pedestrian crossing · urban parking' }, { value: '5 m', label: 'From an intersection · urban parking' }, { value: '1.5 m', label: 'Either side of a fire hydrant, on its side of the road' }],
        points: [
          { title: '9 m and 5 m in urban areas', body: 'Do not park within 9 m on the approach side of a pedestrian crossing, or within 5 m of an intersection, unless an appropriate sign permits it. Stopping within 9 m on the approach side of a marked pedestrian crossing is also prohibited.' },
          { title: '1.5 m beside a fire hydrant', body: 'On the same side of the road as the hydrant, keep at least 1.5 m clear on either side. Do not cover signs or obstruct access.' },
          { title: '450 mm and 1 m describe different settings', body: 'When parallel parking in an urban area, the outside of your left wheels must be no more than 450 mm into the roadway from its edge. Outside an urban area, do not park on the roadway itself or with any part of the vehicle within 1 m of its edge.' },
          { title: 'Road width matters', body: 'In an urban area, do not park on a roadway less than 5.5 m wide unless a sign permits it. A marked parking bay and its signs can impose additional requirements.' },
        ],
        watchOut: 'The 9 m crossing rule applies on the side from which you approach the crossing. Do not swap it with the 5 m intersection rule.',
        scenario: { question: 'You want to park 4 m before an intersection in an urban area with no sign permitting it. Is that enough clearance?', answer: 'No. The general urban parking rule requires at least 5 m from an intersection.' },
        sources: [{ id: 'rules', reference: '§6.47–6.48 · pp. 31–32' }],
      },
      {
        id: 'freeways', title: 'Freeway behaviour', summary: 'Plan entry, lane use and rest stops before they become urgent.',
        takeaway: 'Keep left, pass on the right and stop only where permitted or when circumstances require it.',
        points: [
          { title: 'Join predictably', body: 'Use the on-ramp to assess traffic, signal and merge into a safe gap. Help merging traffic where safe; do not force another vehicle to brake or swerve.' },
          { title: 'Use designated stopping areas', body: 'For a rest or routine stop, use a signed stopping or parking area. The shoulder and the shade under a bridge are not rest areas. An officer, sign, traffic condition or breakdown may require you to stop.' },
          { title: 'Recognise prohibited road users', body: 'Pedal cycles, animal-drawn vehicles, motor quadrucycles and motorcycles of 50 cc or less are among the vehicles excluded. Ordinary pedestrians may not use a freeway. The manual also lists restrictions for tractors and certain other vehicles.' },
        ],
        watchOut: 'A missed exit is not a reason to stop or reverse along a freeway. Continue safely to a suitable exit.',
        scenario: { question: 'You are tired. Can you stop on the freeway shoulder beneath a bridge to sleep?', answer: 'No. Take a suitable exit or use a signed stopping or parking area. Routine rest is not a reason to stop on the shoulder.' },
        sources: [{ id: 'rules', reference: '§6.45 and §6.56 · pp. 30, 35' }],
      },
    ],
  },
  {
    id: 'ready-to-drive', title: 'Be ready to drive', description: 'Visibility, a safe vehicle and protected passengers.',
    lessons: [
      {
        id: 'lights-and-visibility', title: 'Lights and visibility', summary: 'See clearly and make your vehicle visible without dazzling others.',
        takeaway: 'Use the right lights for the conditions, and keep your view clear.',
        points: [
          { title: 'When lights are required', body: 'For light and heavy vehicles, use headlamps, rear lamps and the number-plate lamp between sunset and sunrise, and when poor light or weather prevents people and vehicles being clearly seen at 150 m. Motorcycles must use a headlamp during both day and night.' },
          { title: 'Dip and use fog lamps correctly', body: 'Dip the main beam for oncoming traffic and when following another vehicle. Fog lamps may be used only in poor visibility caused by snow, fog, mist, dust or smoke. Do not drive using parking lamps alone.' },
          { title: 'Keep equipment effective', body: 'Lamps must be secure and usable. Keep mirrors and the windscreen clear, maintain working wipers, and do not let a load or passenger obstruct your view. Number plates must remain secure and legible.' },
        ],
        routeNotes: { code1: 'Your motorcycle headlamp must be on even during daylight. This is in addition to the common duties to avoid dazzling others and keep lamps working.' },
        watchOut: 'Parking lamps are not a substitute for headlights when driving at night or in poor visibility.',
        scenario: { question: 'It is daytime, but dust means you cannot clearly see a vehicle 150 m ahead. Do you wait until sunset to use your lights?', answer: 'No. Switch on the required lights now, slow down and increase your following gap.' },
        sources: [{ id: 'rules', reference: '§6.1–6.11 and §6.19–6.20 · pp. 16–19, 21–22' }],
      },
      {
        id: 'vehicle-condition', title: 'Brakes, tyres and roadworthiness', summary: 'A safe trip starts before the vehicle moves.',
        takeaway: 'Do not use a vehicle with a defect that makes it unsafe to control.',
        points: [
          { title: 'Braking and steering', body: 'Light and heavy vehicles need effective service, parking and emergency brakes; the parking and emergency functions may use the same brake. Steering must work safely and efficiently.' },
          { title: 'Tyres need usable tread', body: 'The manual specifies at least 1 mm tread for light motor vehicles. Inspect for damage and keep tyres correctly inflated. Treat a legal minimum as a limit to avoid reaching, rather than a target.' },
          { title: 'Leaks and fumes are hazards', body: 'An exhaust must work without leaking fumes into the cab or producing dense smoke that obstructs others. Fuel equipment, wiring and the battery must be safe. Do not use a vehicle that leaks fuel onto a hot exhaust.' },
        ],
        routeNotes: { code1: 'Motorcycles need two independent braking systems acting on the front and rear wheels. Above 50 cc, tyres need at least 1 mm tread; the manual gives a separate visible-pattern rule for 50 cc or less and prohibits retreaded motorcycle tyres.', code10: 'Heavy vehicles have additional equipment, reflector, load and dimension requirements. Check the vehicle-specific sections of the official manual as well as these shared foundations.' },
        watchOut: 'A parking brake is for holding a parked vehicle. It does not make a defective service brake acceptable.',
        scenario: { question: 'The service brake is faulty, but the handbrake can hold the car stationary. Is it ready for a public road?', answer: 'No. Holding the parked car does not provide a safe working service brake. Repair the defect before using the vehicle.' },
        sources: [{ id: 'rules', reference: '§6.12–6.14, §6.21–6.23 and §6.61 · pp. 19–22, 37' }],
      },
      {
        id: 'passengers-and-restraints', title: 'Seatbelts, children and helmets', summary: 'Protect everyone before you set off.',
        takeaway: 'Check restraints for every passenger, including those in the rear seats.',
        points: [
          { title: 'Buckle up', body: 'Drivers and passengers must use fitted seatbelts as required by the regulations. The driver must ensure passengers are restrained; rear-seat belts count too.' },
          { title: 'Infants need a child restraint', body: 'A child under 3 must travel in an appropriate approved child restraint. The regulation has an exception for a minibus, midibus or bus operating for reward. Do not apply that exception to a private car.' },
          { title: 'Older children need suitable protection', body: 'For children from 3 to 14, use an appropriate child restraint where available, otherwise the available seatbelt. The regulation treats a person taller than 1.5 m as an adult. Choose a restraint that fits the child and follow its fitting instructions.' },
          { title: 'Motorcycles need helmets', body: 'Ordinary motorcycle riders and passengers must wear a properly fitting protective motorcycle helmet with the chin strap fastened. A learner motorcycle rider may not carry a passenger.' },
        ],
        routeNotes: { code1: 'A Code 1 learner may ride without a supervising driver, but may not carry a passenger. Secure your helmet before riding.' },
        watchOut: 'The 2012 manual predates the infant-restraint amendment. It must not be read as permission to carry an unrestrained baby in a private car.',
        scenario: { question: 'Can an adult hold a two-year-old on their lap in a private car instead of using a child seat?', answer: 'No. A child under 3 must be seated in an appropriate child restraint. An adult’s arms do not replace it.' },
        sources: [{ id: 'rules', reference: '§5.1, §6.17–6.18 · pp. 12, 20–21' }, { id: 'childSeats', reference: 'Regulation 213(6A) · effective 1 May 2015' }],
      },
    ],
  },
  {
    id: 'driver-responsibilities', title: 'Take responsibility', description: 'Stay fit to drive and know what to do when things go wrong.',
    lessons: [
      {
        id: 'distraction-and-impairment', title: 'Phones, alcohol and driver fitness', summary: 'Give driving your full attention.',
        takeaway: 'Do not drive impaired, and do not hold a communication device while driving.',
        points: [
          { title: 'Keep the phone out of your hands', body: 'You may not drive while holding a mobile phone or communication device in your hands or with another part of your body. Hands-free use does not remove the duty to drive attentively. Stop in a permitted safe place to use the device.' },
          { title: 'Know the alcohol offence thresholds', body: 'The Act’s blood-alcohol thresholds are 0.05 g per 100 ml or more for an ordinary driver and 0.02 g per 100 ml or more for a professional driver. Breath thresholds are 0.24 mg per 1 000 ml and 0.10 mg per 1 000 ml respectively. These are not safe drinking allowances.' },
          { title: 'Fitness is more than a number', body: 'Driving while under the influence of alcohol or a narcotic drug is prohibited, including occupying the driver’s seat with the engine running while impaired. Do not drive tired or when medication affects your ability to control the vehicle.' },
        ],
        watchOut: 'A zero-alcohol legal limit was still described as a proposed amendment in the October 2026 government update. Do not confuse a proposal with a law already in force. The safe choice is no alcohol before driving.',
        scenario: { question: 'Can you hold a phone between your shoulder and ear because both hands are on the steering wheel?', answer: 'No. Holding a communication device with another part of your body is also prohibited.' },
        sources: [{ id: 'rules', reference: '§6.52 and §6.63–6.65 · pp. 34, 38' }, { id: 'alcohol', reference: 'Current thresholds reported 15 January 2026' }, { id: 'alcoholUpdate', reference: 'Proposed section 65 amendment · 8 October 2026' }],
      },
      {
        id: 'breakdowns-and-collisions', title: 'Breakdowns and collisions', summary: 'Protect people first, then meet your reporting duties.',
        takeaway: 'If involved in or contributing to a collision, stop, check for injuries and give the help you can.',
        points: [
          { title: 'Warn approaching traffic', body: 'If a breakdown leaves the vehicle stationary on the roadway, warn others and get help. Where an emergency triangle must be displayed, put it at least 45 m away towards approaching traffic, with the reflective face towards that traffic. Do not put yourself in traffic to place it.' },
          { title: 'Stop and assist after a collision', body: 'Check injuries and damage, give assistance within your ability and provide your details, the owner’s details and vehicle registration to someone with reasonable grounds to request them.' },
          { title: 'Report promptly', body: 'If you have not reported to a police or traffic officer at the scene, report as soon as reasonably practicable. Where someone is killed or injured, the deadline is within 24 hours; for other reportable collisions, it is the first working day afterwards. The Act makes allowance for incapacity due to injuries.' },
          { title: 'Preserve the scene', body: 'Where someone is injured or killed, do not move an involved vehicle without a traffic officer’s authority. If it completely blocks the road, first mark its position and move it only enough to let traffic pass.' },
        ],
        watchOut: '“Every collision must be reported within 24 hours” misses the Act’s distinction between injury or death and other reportable collisions. Report promptly rather than waiting for the deadline.',
        scenario: { question: 'A collision causes injuries. Can you leave because your own vehicle is still driveable?', answer: 'No. Stop, check the injuries, provide the assistance you can and meet your information and reporting duties.' },
        sources: [{ id: 'rules', reference: '§6.24 and §6.62 · pp. 23, 37' }, { id: 'crashes', reference: 'National Road Traffic Act · section 61(1)(f)' }],
      },
      {
        id: 'loads-and-towing', title: 'Loads and towing', summary: 'A load or towed vehicle changes the space and control you need.',
        takeaway: 'Secure the load, keep your view clear and use a lawful towing arrangement.',
        points: [
          { title: 'Secure what you carry', body: 'Loads must be contained or fastened so they cannot fall, spill or drag along the road. They must not block your view or control. Do not carry passengers in a caravan.' },
          { title: 'Recognise projecting loads', body: 'The manual’s general light/heavy vehicle load limits include 300 mm beyond the front and 1.8 m beyond the rear. Loads projecting over 150 mm to the side or over 300 mm to the rear need daytime red flags of at least 300 × 300 mm and the specified night-time reflectors. Vehicle dimensions and other limits still apply.' },
          { title: 'Towing has separate restrictions', body: 'The connection between vehicles must not exceed 3.5 m. With a rope or chain, do not exceed 30 km/h. The towed vehicle’s steering must be controlled by a driver licensed for that vehicle. A towbar does not make defective brakes or an unsuitable combination safe.' },
        ],
        routeNotes: { code10: 'Heavy-vehicle learners also need the manual’s detailed length, width, height, reflective-marking and combination requirements. The general load figures here do not replace those class-specific limits.', code1: 'Do not use a motorcycle to tow another vehicle. Motorcycle load projections have different limits from the general car/truck figures; use the motorcycle-specific section of the manual.' },
        watchOut: 'The 30 km/h rope-or-chain rule is not permission to tow any vehicle in any condition. Check brakes, steering, connection, licence and route restrictions together.',
        scenario: { question: 'You attach a tow-rope that is 5 m long and plan to drive slowly. Is the arrangement allowed?', answer: 'No. Driving slowly does not remove the maximum 3.5 m connection-length requirement.' },
        sources: [{ id: 'rules', reference: '§6.30–6.36 and §6.57–6.58 · pp. 24–27, 36' }],
      },
    ],
  },
];

export const roadRuleLessons = roadRuleChapters.flatMap((chapter) => chapter.lessons);

export function findRoadRuleLesson(id: string | undefined) {
  return roadRuleLessons.find((lesson) => lesson.id === id);
}

export function searchRoadRuleChapters(query: string) {
  const terms = query.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
  return roadRuleChapters.map((chapter) => ({
    ...chapter,
    lessons: chapter.lessons.filter((lesson) => {
      const text = [chapter.title, lesson.title, lesson.summary, lesson.takeaway, lesson.watchOut,
        ...lesson.points.flatMap((point) => [point.title, point.body]), ...Object.values(lesson.routeNotes ?? {})].join(' ').toLocaleLowerCase();
      return terms.every((term) => text.includes(term));
    }),
  })).filter((chapter) => chapter.lessons.length > 0);
}
