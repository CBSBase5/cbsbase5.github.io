# Shape, space and measure (maths-shape), steps 1 to 6. ASCII only.
SUBJECT = "Maths"
SERIES = "Shape, space and measure"
LEVELS = ["Pebble", "Boulder", "Mountain"]

HELPERS = r'''
/* an L shaped room on squared paper, split into two rectangles (u px per metre) */
function lroom(split){
  var u = 60, g = E.grid(900, 560, u);
  var d = "M120 60H480V300H720V480H120Z";
  g += '<path d="' + d + '" fill="#cdeefa" stroke="' + INK + '" stroke-width="6"/>';
  if(split) g += '<path d="M120 300H480" stroke="' + ORANGE + '" stroke-width="6" stroke-dasharray="14 10"/>' + T(300, 190, "A", 50, { a: "middle", f: 1, c: ORANGE }) + T(420, 400, "B", 50, { a: "middle", f: 1, c: ORANGE });
  g += T(300, 45, "6 m", 30, { a: "middle", b: 1 }) + T(80, 280, "7 m", 30, { a: "middle", b: 1 }) + T(420, 520, "10 m", 30, { a: "middle", b: 1 }) + T(760, 395, "3 m", 30, { b: 1 }) + T(500, 285, "4 m", 26, { b: 1 }) + T(600, 285, "", 26, {});
  return S("0 0 900 560", g);
}
/* a measuring jug filled to a level */
function jug(ml){
  var g = '<rect width="500" height="520" rx="24" fill="#e0ecf8"/><path d="M120 60H360V460Q360 480 340 480H140Q120 480 120 460Z" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="5"/>';
  var y = 460 - ml / 1000 * 380;
  g += '<path d="M124 ' + y + 'H356V460Q356 476 340 476H140Q124 476 124 460Z" fill="#7fc8e0" opacity=".8"/>';
  for(var v = 0; v <= 1000; v += 100){ var yy = 460 - v / 1000 * 380; g += '<path d="M360 ' + yy + 'h' + (v % 500 === 0 ? 40 : 24) + '" stroke="' + INK + '" stroke-width="3"/>' + (v % 200 === 0 ? T(410, yy + 9, v + " ml", 24, { b: 1 }) : ""); }
  return S("0 0 500 520", g);
}
/* a simple map with a scale bar */
function scalemap(){
  var g = '<rect width="1100" height="520" fill="#f3ecd6"/>' + E.grid(1100, 520, 100).replace('fill="#f4f8fd"', 'fill="none"');
  g += '<circle cx="200" cy="380" r="26" fill="' + TEAL + '" stroke="' + INK + '" stroke-width="4"/>' + T(200, 390, "A", 28, { a: "middle", f: 1, c: CREAM });
  g += '<circle cx="800" cy="380" r="26" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="4"/>' + T(800, 390, "B", 28, { a: "middle", f: 1, c: CREAM });
  g += '<path class="dash" d="M226 380H774" stroke="' + PINK + '" stroke-width="8"/>';
  g += '<rect x="760" y="440" width="320" height="60" rx="10" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="3"/><path d="M780 470h100" stroke="' + INK + '" stroke-width="8"/>' + T(900, 480, "1 cm : 2 km", 26, { b: 1 });
  return S("0 0 1100 520", g);
}
/* a speed, distance, time triangle */
function sdt(){
  var g = '<rect width="600" height="520" rx="24" fill="#e0ecf8"/><path d="M300 60L540 460H60Z" fill="' + CREAM + '" stroke="' + INK + '" stroke-width="6"/><path d="M160 290H440M300 290V460" stroke="' + INK + '" stroke-width="5"/>';
  g += T(300, 230, "D", 80, { a: "middle", f: 1, c: BLUE }) + T(200, 410, "S", 70, { a: "middle", f: 1, c: ORANGE }) + T(400, 410, "T", 70, { a: "middle", f: 1, c: GREEN });
  return S("0 0 600 520", g);
}
'''

COMMON_RW = J('S("0 0 560 420", \'<rect width="560" height="420" fill="#e0ecf8"/>\' + I("map", 280, 330, 2.6))')

LESSONS = [
 {
  "id": "ma-shape-1", "step": 1, "title": "Measure it",
  "cover": {"line": "Rulers, tape measures and room plans: measure from zero, read the right unit, and write it down.", "art": J('E.ruler(10, { obj: 7.5, label: "7.5 cm" })')},
  "words": [{"w": "Unit", "d": "what you measure in: mm, cm, m"}, {"w": "Length", "d": "how long something is"}, {"w": "Area", "d": "how much flat space something covers"}],
  "warm": {"wordle": {"word": "METRE", "hint": "100 centimetres.", "say": "Five letters."},
           "wyr": {"a": "Measure everything with a ruler", "b": "Measure everything in footsteps", "twist": "Footsteps were a real unit: the foot! But everyone's feet are different, which is why we have rulers.", "say": "Hands up."}},
  "opener": [{"take": "You measure from the end of the ruler.", "flip": "Lots of rulers have a gap before the 0. Line up the 0 mark, not the end, or every measurement is wrong by a few millimetres."}],
  "objective": {"formal": "measure lengths accurately in suitable units and find the area of a rectangle.", "mission": "Measure like a builder: start at zero, pick the unit, and work out how much floor a room has.", "success": ["Measure from zero", "Choose mm, cm or m", "Find the area of a rectangle"], "say": "Three levels on the working slides."},
  "hook": {"title": "Read the ruler.", "slides": [
    {"title": "How long?", "art": J('E.ruler(10, { obj: 7.5, label: "?" })'), "stack": True, "artWidth": 1100,
     "do": {"how": "shout", "ask": "How long is the orange bar?", "a": "7.5 cm, or 75 mm. It starts at zero."}},
    {"type": "sort", "title": "Which unit?", "q": "Best unit to measure each one?", "bins": ["mm", "cm", "m"],
     "cards": [{"t": "A grain of rice", "b": 0}, {"t": "A phone screen", "b": 1}, {"t": "A pencil", "b": 1}, {"t": "A football pitch", "b": 2}, {"t": "The classroom", "b": 2}],
     "why": "Small things in mm, hand sized in cm, rooms and pitches in m."}],
    "check": {"q": "A ruler starts measuring at...", "opts": ["The 0 mark", "The very end", "1"], "a": 0, "why": "The 0 mark."}},
  "explore": {"title": "Lengths and floors.", "slides": [
    {"type": "tiers", "title": "Measure and convert", "tiers": [
      {"q": "A pencil is 15 cm. How many mm?", "a": "150 mm."},
      {"q": "A room is 4 m by 3 m. What is the perimeter?", "a": "4 + 3 + 4 + 3 = 14 m."},
      {"q": "A room is 4 m by 3 m. Carpet costs 12 pounds a square metre. Cost?", "a": "Area 12 square metres, x 12 = 144 pounds."}]},
    {"type": "tiers", "title": "Area", "tiers": [
      {"q": "Count the squares: a rectangle 5 squares long and 2 squares wide. Area?", "a": "10 squares."},
      {"q": "A bedroom is 3.5 m by 3 m. Area?", "a": "10.5 square metres."},
      {"q": "A room is 6 m by 4 m with a 2 m by 1 m cupboard you do not carpet. How much carpet?", "a": "24 - 2 = 22 square metres."}]},
    {"type": "hot", "take": "Perimeter and area are the same thing.", "flip": "Perimeter is the distance around the edge (a fence); area is the space inside (a carpet). A 4 by 3 room: perimeter 14 m, area 12 square metres."}],
    "check": {"q": "Area of a 5 m by 2 m room?", "opts": ["10 square metres", "7 m", "14 m"], "a": 0, "why": "5 x 2."}},
  "explain": {"title": "Measure like a builder.", "slides": [
    {"title": "Three rules", "pts": ["Start at zero", "Pick the unit, and write it", "Measure twice"], "build": True, "ptsFrom": 1,
     "art": J('S("0 0 600 460", \'<rect width="600" height="460" rx="30" fill="#e0ecf8"/>\' + P(300, 420, 1.8, { pose: "point", top: ORANGE, hat: "helmet" }))'),
     "do": {"how": "think", "ask": "Why do builders say measure twice, cut once?", "a": "A wrong cut wastes wood and money; a second measure is free."}}]},
  "make": {"title": "Measurement card", "intro": "Everyone picks something in the room, a unit, and a guess. Measure for real if there is a ruler handy.",
    "fields": [{"id": "thing", "label": "What I would measure", "ph": "The table", "opts": ["The table", "A pencil", "The board", "The door", "My hand"]},
               {"id": "unit", "label": "Unit", "ph": "cm", "opts": ["mm", "cm", "m"]},
               {"id": "guess", "label": "My guess", "ph": "120 cm", "opts": ["About 15 cm", "About 1 m", "About 2 m", "About 20 cm"]}]},
  "realworld": {"title": "Where you'd use this", "text": "Buying a TV that fits, carpet for a room, a sofa through a door: measuring saves money and arguments.", "art": COMMON_RW, "do": {"how": "think", "ask": "What would you measure before buying?", "a": "Anything that has to fit."}},
  "exit": [{"q": "1 m = ___ cm", "opts": ["100", "10", "1,000"], "a": 0, "why": "100 cm."}, {"q": "Area of a 3 by 4 rectangle?", "opts": ["12", "7", "14"], "a": 0, "why": "3 x 4."}],
  "driving": {"angle": "Old units were based on bodies: feet, hands, thumbs. If we could time travel, should we tell them about centimetres?", "opts": ["Yes", "No", "It depends"], "say": "Horses are still measured in hands."},
 },
 {
  "id": "ma-shape-2", "step": 2, "title": "Hot or not",
  "cover": {"line": "Reading thermometers, comparing temperatures, and what minus numbers really mean.", "art": J("E.thermo(18)")},
  "words": [{"w": "Temperature", "d": "how hot or cold something is"}, {"w": "Degrees Celsius", "d": "the unit: C"}, {"w": "Below zero", "d": "colder than freezing: minus numbers"}],
  "warm": {"wordle": {"word": "FROST", "hint": "White and crunchy on a winter morning.", "say": "Five letters."},
           "wyr": {"a": "Live where it is always 35 C", "b": "Live where it is always -5 C", "twist": "People live in both: Dubai often tops 40 C; parts of Russia drop below -40 C in winter.", "say": "Hands up."}},
  "opener": [{"take": "-10 C is warmer than -2 C, because 10 is bigger.", "flip": "Below zero it flips: -10 is further below freezing, so it is colder. Think of a thermometer: further down means colder."}],
  "objective": {"formal": "read temperatures from a thermometer, including below zero, and compare them.", "mission": "Read any thermometer, and say which is warmer, colder and by how much.", "success": ["Read a thermometer", "Compare two temperatures", "Work out the difference"], "say": "Three levels on the working slides."},
  "hook": {"title": "Read it.", "slides": [
    {"title": "What does it say?", "art": J("E.thermo(18)"), "artWidth": 360, "text": "Find the top of the red line, then the nearest number.",
     "do": {"how": "shout", "ask": "What temperature?", "a": "About 18 C: between 15 and 20, nearer 20."}},
    {"type": "sort", "title": "Hot or not?", "q": "Sort the temperatures.", "bins": ["Freezing (0 or below)", "Cool", "Hot"],
     "cards": [{"t": "-5 C", "b": 0}, {"t": "0 C", "b": 0}, {"t": "10 C", "b": 1}, {"t": "15 C", "b": 1}, {"t": "30 C", "b": 2}, {"t": "38 C", "b": 2}],
     "why": "Water freezes at 0 C. Body temperature is about 37 C."}],
    "check": {"q": "Water freezes at...", "opts": ["0 C", "10 C", "100 C"], "a": 0, "why": "0 C."}},
  "explore": {"title": "Compare.", "slides": [
    {"type": "tiers", "title": "Which is colder?", "tiers": [
      {"q": "5 C or 12 C?", "a": "5 C."},
      {"q": "-3 C or 2 C? By how much?", "a": "-3 C is colder by 5 degrees."},
      {"q": "Oslo is -8 C, London is 6 C. Difference?", "a": "14 degrees (8 below zero plus 6 above)."}]},
    {"type": "tiers", "title": "Changes", "tiers": [
      {"q": "It is 4 C and gets 3 degrees warmer. New temperature?", "a": "7 C."},
      {"q": "It is 2 C and drops 5 degrees overnight. New temperature?", "a": "-3 C."},
      {"q": "At dawn it is -6 C. By noon it is 9 C. How much did it rise?", "a": "15 degrees."}]},
    {"type": "hot", "take": "A temperature can never be colder than -100 C.", "flip": "Antarctica has hit about -89 C. Space gets near -270 C. There is a limit, absolute zero, at -273 C."}],
    "check": {"q": "Which is warmest?", "opts": ["3 C", "-1 C", "-7 C"], "a": 0, "why": "3 C is above zero."}},
  "explain": {"title": "Count across zero.", "slides": [
    {"title": "The zero trick", "pts": ["Count from the cold one up to zero", "Then from zero up to the warm one", "Add the two"], "build": True, "ptsFrom": 1,
     "art": J('E.line(-10, 10, { step: 2, marks: [[-4, "-4", BLUE], [6, "6", ORANGE]] })'),
     "do": {"how": "shout", "ask": "Difference between -4 C and 6 C?", "a": "4 up to zero, 6 more: 10 degrees."}}]},
  "make": {"title": "Weather card", "intro": "Everyone picks a place, its temperature today, and whether they would want to be there.",
    "fields": [{"id": "place", "label": "Place", "ph": "Iceland", "opts": ["Iceland", "Spain", "Here", "Antarctica", "Egypt"]},
               {"id": "temp", "label": "Temperature", "ph": "-2 C", "opts": ["-10 C", "-2 C", "8 C", "18 C", "32 C"]},
               {"id": "go", "label": "Would I go?", "ph": "Yes", "opts": ["Yes", "No", "Only with a coat", "Only with sun cream"]}]},
  "realworld": {"title": "Where you'd use this", "text": "Weather forecasts, cooking, fridges and freezers, and knowing when it is icy outside.", "art": J('S("0 0 560 420", \'<rect width="560" height="420" fill="#e0ecf8"/>\' + I("cloud", 280, 300, 2.6))'), "do": {"how": "think", "ask": "What temperature is a fridge?", "a": "About 4 C. A freezer is about -18 C."}},
  "exit": [{"q": "Colder: -9 C or -2 C?", "opts": ["-9 C", "-2 C"], "a": 0, "why": "Further below zero.", "fixed": True}, {"q": "From -3 C to 5 C is a rise of...", "opts": ["8 degrees", "2 degrees", "5 degrees"], "a": 0, "why": "3 + 5."}],
  "driving": {"angle": "If we could time travel to the Ice Age, about -10 C on average, should we?", "opts": ["Yes, with a coat", "No chance", "It depends"], "say": "What would you pack?"},
 },
 {
  "id": "ma-shape-3", "step": 2, "title": "Floors and kit",
  "cover": {"line": "Areas of L shaped rooms, and working out how much kit you need and what it costs.", "art": J("lroom(false)")},
  "words": [{"w": "Compound shape", "d": "a shape made of simpler shapes"}, {"w": "Area", "d": "flat space inside, in square units"}, {"w": "Round up", "d": "buy whole packs, even if you need part of one"}],
  "warm": {"wordle": {"word": "CARPET", "hint": "Sold by the square metre.", "say": "Six letters."},
           "wyr": {"a": "Carpet a whole house", "b": "Paint a whole house", "twist": "Both need area: carpet for floors, paint for walls. Painters subtract windows and doors.", "say": "Hands up."}},
  "opener": [{"take": "If you need 2.1 tins of paint, buy 2.", "flip": "Then you run out on the last wall. You can only buy whole tins: always round up for kit."}],
  "objective": {"formal": "find the area of compound shapes and calculate quantities and costs.", "mission": "Split an L shaped room into rectangles, find the floor area, then work out the kit and the cost.", "success": ["Split an L shape into rectangles", "Add the areas", "Work out packs and cost"], "say": "Three levels on the working slides."},
  "hook": {"title": "Split it.", "slides": [
    {"title": "The L shaped room", "art": J("lroom(true)"), "artWidth": 820, "text": "Split it into two rectangles, find each area, add them.",
     "do": {"how": "shout", "ask": "Area of A? Area of B? Total?", "a": "A: 6 x 4 = 24. B: 10 x 3 = 30. Total 54 square metres."}}],
    "check": {"q": "To find the area of an L shape...", "opts": ["Split it into rectangles and add", "Multiply all the sides", "Measure the diagonal"], "a": 0, "why": "Split and add."}},
  "explore": {"title": "Area and kit.", "slides": [
    {"type": "tiers", "title": "Compound areas", "tiers": [
      {"q": "Two rectangles: 4 x 3 and 2 x 2. Total area?", "a": "12 + 4 = 16 square metres."},
      {"q": "An L shape: 8 m x 5 m with a 3 m x 2 m corner cut out. Area?", "a": "40 - 6 = 34 square metres."},
      {"q": "Show two different ways to split the L shaped room into rectangles, and check both give 54.", "a": "Across: 6 x 4 + 10 x 3 = 54. Down: 6 x 7 + 4 x 3 = 42 + 12 = 54."}]},
    {"type": "tiers", "title": "Packs and cost", "tiers": [
      {"q": "Flooring comes in packs that cover 2 square metres. A room is 12 square metres. How many packs?", "a": "6 packs."},
      {"q": "Packs cover 2.5 square metres. Room is 54 square metres. How many packs?", "a": "54 / 2.5 = 21.6, so 22 packs."},
      {"q": "22 packs at 18.50 each, plus 10% for waste rounded up to whole packs. Total cost?", "a": "22 + 2.2 = 24.2, round to 25 packs: 25 x 18.50 = 462.50 pounds."}]},
    {"type": "hot", "take": "Shops round up their packs to cheat you.", "flip": "Packs are fixed sizes; rounding up is just maths. Builders even add extra for cuts and mistakes on purpose."}],
    "check": {"q": "You need 3.2 packs. You buy...", "opts": ["4", "3", "3.2"], "a": 0, "why": "Whole packs: round up."}},
  "explain": {"title": "The kit routine.", "slides": [
    {"title": "Every job", "pts": ["Find the area", "Divide by what one pack covers", "Round up", "Times by the price"], "build": True, "ptsFrom": 1,
     "art": J('S("0 0 600 460", \'<rect width="600" height="460" rx="30" fill="#e0ecf8"/>\' + I("briefcase", 300, 380, 2.4))'),
     "do": {"how": "think", "ask": "Which step do people forget?", "a": "Rounding up."}}]},
  "make": {"title": "Room makeover card", "intro": "Everyone picks a room, a kit, and how many packs for 54 square metres.",
    "fields": [{"id": "room", "label": "Room", "ph": "Bedroom", "opts": ["Bedroom", "Games room", "Base 5", "A den"]},
               {"id": "kit", "label": "Kit", "ph": "Carpet", "opts": ["Carpet", "Laminate", "Tiles", "Paint"]},
               {"id": "packs", "label": "Packs at 2.5 square metres each", "ph": "22", "opts": ["21", "21.6", "22", "25"]}]},
  "realworld": {"title": "Where you'd use this", "text": "Decorating, flooring, turfing a garden, tiling a bathroom: every job starts with area and ends with a shopping list.", "art": COMMON_RW, "do": {"how": "think", "ask": "What would you redo in your room?", "a": "Anything goes."}},
  "exit": [{"q": "Area: 6 x 4 plus 10 x 3 =", "opts": ["54", "23", "240"], "a": 0, "why": "24 + 30."}, {"q": "21.6 packs means buy...", "opts": ["22", "21", "20"], "a": 0, "why": "Round up."}],
  "driving": {"angle": "If we could time travel, should we design rooms for 3026 now?", "opts": ["Yes", "No", "It depends"], "say": "What would a 3026 floor be made of?"},
 },
 {
  "id": "ma-shape-4", "step": 3, "title": "Read the scale",
  "cover": {"line": "Rulers, jugs, kitchen scales and maps: every scale has a secret step size. Find it, and you can read anything.", "art": J("jug(600)")},
  "words": [{"w": "Scale", "d": "the numbered marks on a measuring tool"}, {"w": "Interval", "d": "how much each small mark is worth"}, {"w": "Map scale", "d": "how far 1 cm on the map is for real"}],
  "warm": {"wordle": {"word": "SCALE", "hint": "Marks on a jug, or the size of a map.", "say": "Five letters."},
           "wyr": {"a": "Bake a cake with no measuring jug", "b": "Walk somewhere new with no map scale", "twist": "Both go wrong fast. Guessing 300 ml instead of 200 ml, or 2 km instead of 20.", "say": "Hands up."}},
  "opener": [{"take": "Every small mark on a scale is worth 1.", "flip": "On this jug each small mark is 100 ml. On kitchen scales it might be 20 g. Always work out the step size first."}],
  "objective": {"formal": "read scales with different intervals, and use a map scale to find real distances.", "mission": "Crack the step size on any scale, then use a map scale to find real distances.", "success": ["Find the interval", "Read between numbered marks", "Use a map scale"], "say": "Three levels on the working slides."},
  "hook": {"title": "Find the step.", "slides": [
    {"title": "How much water?", "art": J("jug(600)"), "artWidth": 460, "text": "The numbered marks go up in 200s. How many small steps between them?",
     "do": {"how": "shout", "ask": "How much water?", "a": "600 ml. Each small mark is 100 ml."}}],
    "check": {"q": "From 0 to 200 in 2 steps, each step is...", "opts": ["100", "2", "200"], "a": 0, "why": "200 / 2."}},
  "explore": {"title": "Scales and maps.", "slides": [
    {"type": "tiers", "title": "Read it", "tiers": [
      {"q": "A ruler: 0, 1, 2 cm with 10 marks between each. What is one small mark?", "a": "1 mm (0.1 cm)."},
      {"q": "Kitchen scales: 0 to 100 g has 5 steps. The arrow is 3 steps past 200 g. Reading?", "a": "Each step is 20 g: 200 + 60 = 260 g."},
      {"q": "A scale goes 0 to 1 kg in 4 steps. The arrow is halfway between the 2nd and 3rd step. Reading?", "a": "Steps are 250 g: between 500 and 750, so 625 g."}]},
    {"title": "The map scale", "art": J("scalemap()"), "artWidth": 1000, "stack": True,
     "do": {"how": "shout", "ask": "A to B is 6 cm on the map. Scale 1 cm : 2 km. Real distance?", "a": "6 x 2 = 12 km."}},
    {"type": "tiers", "title": "Map maths", "tiers": [
      {"q": "Scale 1 cm : 1 km. 4 cm on the map. Real?", "a": "4 km."},
      {"q": "Scale 1 cm : 500 m. 7 cm on the map. Real, in km?", "a": "3,500 m = 3.5 km."},
      {"q": "Scale 1 : 25,000. 8 cm on the map. Real distance in km?", "a": "8 x 25,000 = 200,000 cm = 2 km."}]}],
    "check": {"q": "1 cm : 2 km, 3 cm on the map is...", "opts": ["6 km", "5 km", "3 km"], "a": 0, "why": "3 x 2."}},
  "explain": {"title": "Step size first.", "slides": [
    {"title": "Any scale", "pts": ["Find two numbered marks", "Count the steps between", "Divide: that is one step", "Count on to the arrow"], "build": True, "ptsFrom": 1,
     "art": J("jug(300)"), "artWidth": 400,
     "do": {"how": "shout", "ask": "Read the jug now.", "a": "300 ml."}}]},
  "make": {"title": "Scale card", "intro": "Everyone picks a tool and reads a value off it.",
    "fields": [{"id": "tool", "label": "Tool", "ph": "Jug", "opts": ["Ruler", "Jug", "Kitchen scales", "Map"]},
               {"id": "step", "label": "One step is worth", "ph": "100 ml", "opts": ["1 mm", "100 ml", "20 g", "250 g", "2 km"]},
               {"id": "read", "label": "My reading", "ph": "600 ml", "opts": ["600 ml", "260 g", "12 km", "7.5 cm"]}]},
  "realworld": {"title": "Where you'd use this", "text": "Cooking, medicine spoons, petrol gauges, and walking routes: reading the scale right keeps things safe.", "art": COMMON_RW, "do": {"how": "think", "ask": "Where would a wrong reading be dangerous?", "a": "Medicine doses, petrol, speed."}},
  "exit": [{"q": "0 to 50 in 5 steps: one step is...", "opts": ["10", "5", "50"], "a": 0, "why": "50 / 5."}, {"q": "1 cm : 3 km, 4 cm is...", "opts": ["12 km", "7 km", "4 km"], "a": 0, "why": "4 x 3."}],
  "driving": {"angle": "If we could time travel, should we bring a map of today's roads to 1800?", "opts": ["Yes", "No", "It depends"], "say": "The scale would still work; the roads would not."},
 },
 {
  "id": "ma-shape-5", "step": 4, "title": "Draw it to scale",
  "cover": {"line": "Scale drawings: shrink every length by the same amount, then use the scale to find the real thing.", "art": J("lroom(false)")},
  "words": [{"w": "Scale drawing", "d": "a drawing where every length is shrunk by the same amount"}, {"w": "Ratio", "d": "1 : 50 means 1 on the drawing is 50 for real"}, {"w": "Scale factor", "d": "how many times bigger or smaller"}],
  "warm": {"wordle": {"word": "RATIO", "hint": "1 : 50.", "say": "Five letters."},
           "wyr": {"a": "Live in a 1 : 10 scale model house", "b": "Live in a 10 : 1 scale giant house", "twist": "The model house would make you 10 times too big for it. The giant one: a sofa 9 metres tall.", "say": "Hands up."}},
  "opener": [{"take": "In a scale drawing, only the long sides need shrinking.", "flip": "Every length shrinks by the same amount, or the shape goes wrong: a square room becomes a corridor."}],
  "objective": {"formal": "make and use scale drawings with scales written as ratios.", "mission": "Shrink a room onto paper at a set scale, then use a drawing to find real sizes.", "success": ["Use a scale like 1 : 50", "Draw lengths to scale", "Find real sizes from a drawing"], "say": "Three levels on the working slides."},
  "hook": {"title": "Shrink it.", "slides": [
    {"type": "predict", "title": "The bedroom", "q": "A bedroom is 4 m long. Scale 1 cm : 1 m. How long on the drawing?", "opts": ["4 cm", "40 cm", "1 cm", "400 cm"], "a": 0, "why": "Every metre becomes 1 cm. 400 cm is the real size."}],
    "check": {"q": "1 : 50 means...", "opts": ["1 cm on paper is 50 cm for real", "50 cm on paper is 1 cm for real", "Divide by 1"], "a": 0, "why": "Drawing first, real second."}},
  "explore": {"title": "Both ways.", "slides": [
    {"type": "tiers", "title": "Real to drawing", "tiers": [
      {"q": "Scale 1 cm : 1 m. A wall is 6 m. Drawing?", "a": "6 cm."},
      {"q": "Scale 1 : 50. A wall is 3 m (300 cm). Drawing?", "a": "300 / 50 = 6 cm."},
      {"q": "Scale 1 : 50. A room is 4.5 m by 3.2 m. Drawing size?", "a": "9 cm by 6.4 cm."}]},
    {"type": "tiers", "title": "Drawing to real", "tiers": [
      {"q": "Scale 1 cm : 2 m. A line is 5 cm. Real?", "a": "10 m."},
      {"q": "Scale 1 : 100. A door is 0.9 cm wide on the plan. Real width?", "a": "90 cm."},
      {"q": "On a 1 : 200 plan a garden is 7.5 cm by 4 cm. Real area in square metres?", "a": "15 m by 8 m = 120 square metres."}]},
    {"type": "hot", "take": "If the lengths are 50 times smaller, the area is 50 times smaller too.", "flip": "Area shrinks by 50 x 50 = 2,500 times. Lengths and areas do not scale the same way."}],
    "check": {"q": "1 : 100, 3 cm on the plan is...", "opts": ["3 m", "30 m", "300 m"], "a": 0, "why": "300 cm = 3 m."}},
  "explain": {"title": "Check it.", "slides": [
    {"title": "The checklist", "pts": ["Same units first (m to cm)", "Divide to shrink, multiply to grow", "Every length, same scale", "Label the scale"], "build": True, "ptsFrom": 1,
     "art": J("lroom(true)"), "artWidth": 700,
     "do": {"how": "shout", "ask": "Draw the 10 m wall of this room at 1 cm : 2 m. How long?", "a": "5 cm."}}]},
  "make": {"title": "Scale plan card", "intro": "Everyone picks a room, a scale, and the drawn length of its longest wall.",
    "fields": [{"id": "room", "label": "Room", "ph": "Bedroom (4 m)", "opts": ["Bedroom (4 m)", "Base 5 (8 m)", "A garden (15 m)", "The hall (10 m)"]},
               {"id": "scale", "label": "Scale", "ph": "1 cm : 1 m", "opts": ["1 cm : 1 m", "1 cm : 2 m", "1 : 50", "1 : 100"]},
               {"id": "drawn", "label": "Longest wall on paper", "ph": "4 cm", "opts": ["4 cm", "5 cm", "8 cm", "7.5 cm"]}]},
  "realworld": {"title": "Where you'd use this", "text": "Architects, kitchen fitters, game level designers and estate agents all use scale drawings.", "art": COMMON_RW, "do": {"how": "think", "ask": "Which job would you use this in?", "a": "Any answer."}},
  "exit": [{"q": "1 : 50, a 2 m wall drawn is...", "opts": ["4 cm", "100 cm", "25 cm"], "a": 0, "why": "200 / 50."}, {"q": "1 cm : 5 m, 3 cm is...", "opts": ["15 m", "8 m", "3 m"], "a": 0, "why": "3 x 5."}],
  "driving": {"angle": "If we could time travel, should we bring Roman engineers a scale drawing of a skyscraper?", "opts": ["Yes", "No", "It depends"], "say": "Could they build it?"},
 },
 {
  "id": "ma-shape-6", "step": 5, "title": "Convert it",
  "cover": {"line": "Change units without panic, and use speed, distance and time to plan a journey.", "art": J("sdt()")},
  "words": [{"w": "Convert", "d": "change from one unit to another"}, {"w": "Speed", "d": "distance divided by time"}, {"w": "km/h", "d": "kilometres per hour"}],
  "warm": {"wordle": {"word": "SPEED", "hint": "Distance over time.", "say": "Five letters."},
           "wyr": {"a": "Walk 5 km", "b": "Cycle 15 km", "twist": "At about 5 km/h walking and 15 km/h cycling, both take about an hour.", "say": "Hands up."}},
  "opener": [{"take": "1.5 hours is 1 hour 50 minutes.", "flip": "Time is in 60s, not 100s: 0.5 of an hour is 30 minutes, so 1.5 hours is 1 hour 30. This trips up loads of people in exams."}],
  "objective": {"formal": "convert between metric units and use speed = distance / time.", "mission": "Convert units like a pro and use the speed triangle to plan a journey.", "success": ["Convert metric units", "Convert hours and minutes", "Use speed, distance and time"], "say": "Three levels on the working slides."},
  "hook": {"title": "The triangle.", "slides": [
    {"title": "Speed, distance, time", "art": J("sdt()"), "artWidth": 520, "text": "Cover the one you want: D = S x T, S = D / T, T = D / S.",
     "do": {"how": "shout", "ask": "A bus goes 30 km in 1 hour. Speed?", "a": "30 km/h."}}],
    "check": {"q": "Speed =", "opts": ["Distance / time", "Distance x time", "Time / distance"], "a": 0, "why": "Cover S."}},
  "explore": {"title": "Convert and calculate.", "slides": [
    {"type": "tiers", "title": "Convert", "tiers": [
      {"q": "3 km in metres?", "a": "3,000 m."},
      {"q": "2.5 hours in hours and minutes?", "a": "2 hours 30 minutes."},
      {"q": "1,250 ml in litres, and 45 minutes as a decimal of an hour?", "a": "1.25 litres; 0.75 hours."}]},
    {"type": "tiers", "title": "Speed, distance, time", "tiers": [
      {"q": "A car drives at 60 km/h for 2 hours. Distance?", "a": "120 km."},
      {"q": "You walk 6 km in 1.5 hours. Speed?", "a": "4 km/h."},
      {"q": "A train goes 180 km at 120 km/h. How long, in hours and minutes?", "a": "1.5 hours = 1 hour 30 minutes."}]},
    {"type": "hot", "take": "Faster always means getting there sooner.", "flip": "Not if the fast route is longer, or has a 40 minute wait to change trains. Time = distance / speed, plus the waiting."}],
    "check": {"q": "45 minutes is ___ of an hour.", "opts": ["0.75", "0.45", "0.5"], "a": 0, "why": "45 / 60."}},
  "explain": {"title": "Watch the units.", "slides": [
    {"title": "Unit check", "pts": ["Same units before you start", "Minutes to hours: divide by 60", "Write the unit on the answer"], "build": True, "ptsFrom": 1,
     "art": J("sdt()"), "artWidth": 480,
     "do": {"how": "think", "ask": "A cyclist does 12 km in 40 minutes. Speed in km/h?", "a": "40 minutes = 2/3 hour. 12 / (2/3) = 18 km/h."}}]},
  "make": {"title": "Journey card", "intro": "Everyone picks a way to travel, a distance, and works out the time.",
    "fields": [{"id": "how", "label": "Travel by", "ph": "Bike at 15 km/h", "opts": ["Walk at 5 km/h", "Bike at 15 km/h", "Bus at 30 km/h", "Train at 120 km/h"]},
               {"id": "dist", "label": "Distance", "ph": "30 km", "opts": ["10 km", "30 km", "60 km", "120 km"]},
               {"id": "time", "label": "Time", "ph": "2 hours", "opts": ["20 minutes", "1 hour", "2 hours", "4 hours", "6 hours"]}]},
  "realworld": {"title": "Where you'd use this", "text": "Sat navs, running apps, delivery drivers and anyone catching a train use speed, distance and time.", "art": COMMON_RW, "do": {"how": "think", "ask": "How fast do you walk?", "a": "About 5 km/h for most people."}},
  "exit": [{"q": "2,000 m =", "opts": ["2 km", "20 km", "0.2 km"], "a": 0, "why": "1,000 m in a km."}, {"q": "30 km at 10 km/h takes...", "opts": ["3 hours", "300 hours", "20 hours"], "a": 0, "why": "30 / 10."}],
  "driving": {"angle": "A time machine covers 1,000 years in 10 seconds. If we could time travel, how fast is that in years per second?", "opts": ["100", "10", "1,000"], "say": "1,000 / 10 = 100 years a second."},
 },
 {
  "id": "ma-shape-7", "step": 6, "title": "Plan the trip",
  "cover": {"line": "Routes, timetables, waits and changes: put the maths together to get somewhere on time.", "art": J("scalemap()")},
  "words": [{"w": "Route", "d": "the way you go"}, {"w": "Change", "d": "swapping from one bus or train to another"}, {"w": "Arrival time", "d": "when you get there"}],
  "warm": {"wordle": {"word": "ROUTE", "hint": "The way you go.", "say": "Five letters."},
           "wyr": {"a": "A quick route with two changes", "b": "A slow route with no changes", "twist": "Every change is a chance to miss a connection. Lots of people pick the slower route for less stress.", "say": "Hands up."}},
  "opener": [{"take": "If the journey takes 50 minutes, leave 50 minutes before.", "flip": "Add the walk to the stop, the wait, and a buffer for delays. Real trips take longer than the timetable."}],
  "objective": {"formal": "plan a journey using distances, speeds, timetables, waits and changes.", "mission": "Plan a real trip end to end: route, travel time, waits, and when to leave.", "success": ["Add up journey times with waits", "Work backwards from an arrival time", "Compare two routes"], "say": "Three levels on the working slides."},
  "hook": {"title": "Work backwards.", "slides": [
    {"type": "predict", "title": "When to leave?", "q": "You must arrive at 2:00pm. Walk 10 minutes, bus 35 minutes, wait about 5 minutes. Leave by...", "opts": ["1:10pm", "1:25pm", "1:50pm"], "a": 0, "why": "10 + 35 + 5 = 50 minutes before 2:00 is 1:10pm. 1:25 forgets the walk and the wait."}],
    "check": {"q": "Planning backwards means starting from...", "opts": ["The arrival time", "The weather", "Your house"], "a": 0, "why": "When you need to be there."}},
  "explore": {"title": "Two routes.", "slides": [
    {"type": "tiers", "title": "Add it up", "tiers": [
      {"q": "Bus 25 minutes, walk 10 minutes. Total?", "a": "35 minutes."},
      {"q": "Train leaves 10:14, arrives 11:02. Change, wait 12 minutes, then a 20 minute bus. Arrival?", "a": "11:02 + 12 = 11:14, + 20 = 11:34."},
      {"q": "Route A: 60 km by train at 80 km/h plus a 15 minute change. Route B: 50 km by coach at 50 km/h, no change. Which is quicker?", "a": "A: 45 + 15 = 60 minutes. B: 60 minutes. A tie: pick on cost or comfort."}]},
    {"type": "tiers", "title": "Budget too", "tiers": [
      {"q": "Return ticket 6 pounds. You have 10. Left over?", "a": "4 pounds."},
      {"q": "Train 14.60 each way, or a return for 21.50. Saving?", "a": "29.20 - 21.50 = 7.70 pounds."},
      {"q": "Two people, a 3 day trip, day tickets 7.40 each per day, plus a 12 pound railcard that saves a third. Worth it?", "a": "Tickets 44.40; a third off saves 14.80, minus 12 for the card: saves 2.80. Just about."}]},
    {"type": "hot", "take": "A trip plan only needs times.", "flip": "Times, money, and a plan B. The best plan says what you will do if the bus does not come."}],
    "check": {"q": "11:50 plus 25 minutes is...", "opts": ["12:15", "11:75", "12:25"], "a": 0, "why": "Time works in 60s."}},
  "explain": {"title": "The full plan.", "slides": [
    {"title": "Plan the trip", "pts": ["Where, and arrive by when", "Route and travel times", "Add the walks, waits and changes", "Work back to a leaving time, plus a buffer", "Cost, and plan B"], "build": True, "ptsFrom": 1,
     "art": J("scalemap()"), "artWidth": 760,
     "do": {"how": "think", "ask": "What would your plan B be if the train was cancelled?", "a": "Next train, a bus, or let someone know."}}]},
  "make": {"title": "Trip plan card", "intro": "Everyone plans a real trip: where, leave by when, and plan B.",
    "fields": [{"id": "where", "label": "Where to", "ph": "London", "opts": ["London", "The coast", "A football ground", "A college open day", "A concert"]},
               {"id": "leave", "label": "Leave by", "ph": "8:30am", "opts": ["7:30am", "8:30am", "9:15am", "1:10pm"]},
               {"id": "planb", "label": "Plan B", "ph": "Next train", "opts": ["Next train", "A bus instead", "Tell someone and wait", "Taxi, if I can afford it"]}]},
  "realworld": {"title": "Where you'd use this", "text": "College, work, interviews and gigs: getting there on time is a skill employers notice.", "art": COMMON_RW, "do": {"how": "think", "ask": "Where would you most like to travel to on your own?", "a": "Any answer."}},
  "exit": [{"q": "Arrive 9:00, journey 40 minutes, 10 minute buffer. Leave by...", "opts": ["8:10", "8:20", "8:50"], "a": 0, "why": "50 minutes before."}, {"q": "A trip plan should include...", "opts": ["A plan B", "Only the bus number", "Nothing"], "a": 0, "why": "Plan B."}],
  "driving": {"angle": "If we could time travel, would you need a trip plan for 1066? What would be on it?", "opts": ["Yes, a full plan", "No, just go", "It depends"], "say": "No buses, no timetables, no plan B."},
 },
]
