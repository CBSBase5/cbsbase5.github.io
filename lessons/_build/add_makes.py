#!/usr/bin/env python3
"""Adds a Make it together ending (lesson.make) to the existing pillar
lessons, taken from the HQ activity each one leads into (2 Dec 2026),
and takes its time out of the explain section so slots keep their
length. Safe to rerun: a lesson that already has make is skipped.
    python3 lessons/_build/add_makes.py    ASCII only."""
import json, os, re
HERE = os.path.dirname(os.path.abspath(__file__))
L = os.path.join(HERE, "..", "l")

def F(i, label, ph, opts):
    return {"id": i, "label": label, "ph": ph, "opts": opts}

M = {
 "ac-arch-1": ("Strong shape spotter", "Everyone picks something nearby that stays up, and the trick that keeps it standing.",
   [F("thing", "Something that stays up", "A pylon", ["A pylon", "A bridge", "A crane", "A roof", "A bike frame", "A table"]),
    F("trick", "What keeps it standing", "Triangles", ["Triangles", "A wide base", "Strong joints", "Heavy at the bottom", "An arch"]),
    F("build", "I would build mine from", "Spaghetti", ["Spaghetti and marshmallows", "Rolled paper", "Lolly sticks", "Lego", "Junk boxes"])]),
 "ac-arch-2": ("Built to last card", "Everyone picks a material and a building it would be right for, then and now.",
   [F("mat", "Material", "Stone", ["Mud and straw", "Stone", "Wood", "Iron", "Glass", "Concrete"]),
    F("build", "Right for", "A castle", ["A castle", "A house", "A bridge", "A skyscraper", "A shed", "A greenhouse"]),
    F("why", "Because it is", "Strong when squashed", ["Strong when squashed", "Light", "Cheap", "See through", "Lasts for ages", "Easy to shape"])]),
 "ac-arch-3": ("Title block", "Everyone sets up the corner box for a drawing of their own.",
   [F("title", "Drawing title", "Plan of my bedroom", ["Plan of my bedroom", "Plan of Base 5", "Elevation of my house", "Plan of a den"]),
    F("view", "Plan or elevation?", "Plan", ["Plan (from above)", "Elevation (from the front)"]),
    F("scale", "Scale", "1 square = 1 m", ["1 square = 1 m", "1 square = 50 cm", "1:50", "1:100"])]),
 "ac-arch-4": ("Building of 3026", "Everyone designs one building for a thousand years from now.",
   [F("what", "My building", "A flood proof house", ["A flood proof house", "A floating school", "A tower farm", "A space station", "A games arena"]),
    F("feature", "Its big feature", "A green roof", ["A green roof", "Solar walls", "It moves", "It floats", "It grows itself"]),
    F("mat", "Made from", "Recycled plastic", ["Recycled plastic", "Glass", "Mushroom bricks", "Steel", "Something not invented yet"])]),
 "hs-myths-1": ("Story sorter card", "Everyone picks a story and says which kind it is.",
   [F("story", "The story", "Thor and the thunder", ["Thor and the thunder", "Robin Hood", "Gum stays in you 7 years", "King Arthur", "A school ghost story"]),
    F("kind", "Myth, legend or urban myth?", "Myth", ["Myth", "Legend", "Urban myth", "Folk tale"]),
    F("why", "How I can tell", "It has a god in it", ["It has a god in it", "It has a hero", "A friend of a friend saw it", "It explains nature"])]),
 "hs-myths-2": ("Legend file", "Everyone picks a British legend and the grain of truth in it.",
   [F("legend", "The legend", "Robin Hood", ["Robin Hood", "King Arthur", "The Lambton Worm", "The Loch Ness Monster", "Boudicca"]),
    F("truth", "The grain of truth", "Sherwood Forest is real", ["The place is real", "There was a real person like them", "The problem was real", "Not sure"]),
    F("message", "What it warns or teaches", "Help people who need it", ["Help people who need it", "Small problems grow", "Be brave", "Do not trust strangers"])]),
 "hs-myths-3": ("Myth buster card", "Everyone picks a modern myth and how they would check it.",
   [F("myth", "The modern myth", "Gum stays in you 7 years", ["Gum stays in you 7 years", "Dogs see in black and white", "Alligators in the drains", "A TikTok rumour"]),
    F("sign", "The giveaway sign", "Friend of a friend", ["Friend of a friend", "It keeps changing", "Share before it is deleted", "No name or date"]),
    F("check", "How I would check it", "A trusted website", ["A trusted website", "Ask an expert", "Look for the source", "Test it"])]),
 "se-earth-2": ("Air card", "Everyone picks something in the air and why it matters.",
   [F("gas", "In the air", "Oxygen", ["Nitrogen", "Oxygen", "Carbon dioxide", "Water vapour", "Argon"]),
    F("job", "What it does", "We breathe it", ["We breathe it", "Plants use it", "Makes clouds", "Traps heat", "Mostly nothing"]),
    F("layer", "Favourite layer", "Troposphere", ["Troposphere (weather)", "Stratosphere (ozone)", "Mesosphere (meteors)", "Thermosphere (auroras)"])]),
 "se-earth-3": ("Weather or climate card", "Everyone picks a change and whether it is weather or climate.",
   [F("change", "A change", "Rain this afternoon", ["Rain this afternoon", "Warmer winters", "A storm tonight", "Less sea ice", "A sunny week"]),
    F("kind", "Weather or climate?", "Weather", ["Weather (days)", "Climate (years)"]),
    F("do", "One thing that helps", "Walk not drive", ["Walk or cycle", "Turn things off", "Eat less meat", "Plant something", "Not sure yet"])]),
 "pfa-transport-1": ("Journey ticket", "Everyone picks a trip and the best way to make it.",
   [F("to", "To", "The seaside", ["The seaside", "The cinema", "A big city", "College", "A friend's house"]),
    F("how", "How", "Train", ["Bus", "Train", "Coach", "Walk or cycle", "Tram", "Ferry"]),
    F("why", "Why that one", "Quickest", ["Quickest", "Cheapest", "Easiest", "Greenest"])]),
 "pfa-transport-2": ("Timetable card", "Everyone plans one trip off a timetable.",
   [F("to", "To", "The museum", ["The museum", "The station", "The library", "Town"]),
    F("leave", "Leaves at", "9:30", ["9:00", "9:30", "10:00", "Before dark"]),
    F("ticket", "Ticket", "A return", ["A single", "A return", "A day ticket", "A bus pass"])]),
 "pfa-transport-3": ("Plan B card", "Everyone picks a thing that could go wrong and their plan B.",
   [F("wrong", "If this happens", "The bus does not come", ["The bus does not come", "I miss my stop", "My phone dies", "The train is cancelled"]),
    F("planb", "My plan B", "Check for the next one", ["Check for the next one", "Ask staff or the i", "Get off at the next stop", "Tell someone"]),
    F("tell", "Who I would tell", "A parent or carer", ["A parent or carer", "Jay", "Holly", "A friend", "Staff at the station"])]),
 "pfa-careers-1": ("Career path card", "Everyone picks a job and a path into it.",
   [F("job", "A job", "Chef", ["Chef", "Electrician", "Vet nurse", "Game designer", "Mechanic", "Zookeeper"]),
    F("path", "A way in", "An apprenticeship", ["An apprenticeship", "A college course", "Start at the bottom", "University", "Not sure yet"]),
    F("next", "Could lead to", "Head chef", ["Running a team", "My own business", "A related job", "Teaching it", "Not sure yet"])]),
 "pfa-careers-3": ("What suits me card", "Everyone links something they enjoy to a job that uses it.",
   [F("like", "I enjoy", "Gaming", ["Gaming", "Animals", "Making things", "Helping people", "Being outdoors", "Music"]),
    F("strength", "I am good at", "Fixing things", ["Fixing things", "Talking to people", "Ideas", "Staying calm", "Working hard"]),
    F("job", "A job that uses it", "Game tester", ["Game tester", "Vet nurse", "Builder", "Carer", "Ranger", "Sound engineer"])]),
 "pw-adventure-1": ("Adventure card", "Everyone picks an adventure and what makes it one.",
   [F("act", "An adventure I would try", "Climbing wall", ["Climbing wall", "Kayaking", "Hill walk", "Zip wire", "Camping"]),
    F("challenge", "The challenge in it", "Height", ["Height", "Water", "Distance", "The dark", "The unknown"]),
    F("safe", "What keeps it safe", "An instructor", ["An instructor", "The right kit", "A plan", "A buddy", "Training"])]),
 "pw-adventure-2": ("Route card", "Everyone plans a real local walk.",
   [F("where", "Where to", "The park", ["The park", "The woods", "The beach", "A hill nearby", "Round the town"]),
    F("back", "Back by", "Before dark", ["Before dark", "2pm", "3pm", "Lunchtime"]),
    F("told", "Who knows", "A parent or carer", ["A parent or carer", "Jay", "Someone at home", "A friend's parent"])]),
 "pw-adventure-3": ("Adventure badge", "Everyone picks an activity and a stretch goal that suits them.",
   [F("act", "What I would try", "Climbing wall", ["Climbing wall", "High ropes", "Zip wire", "Kayaking", "Hill walk"]),
    F("goal", "My stretch goal", "Halfway", ["Kit on only", "First two holds", "Halfway", "All the way", "Watch first, then decide"]),
    F("help", "What helps me", "Box breathing", ["Box breathing", "A friend cheering", "Going first", "Going last", "Knowing I can come down"])]),
 "pw-balance-1": ("Personal best card", "Everyone picks a balance move and the trick that helps.",
   [F("move", "My move", "One leg balance", ["One leg balance", "Walking a line", "Standing on a bus", "Tiptoes", "Heel to toe"]),
    F("trick", "The trick", "Eyes on one spot", ["Eyes on one spot", "Arms out", "Feet apart", "Bend my knees", "Slow down"]),
    F("pb", "Today's best", "10 seconds", ["Under 5 seconds", "5 to 10 seconds", "10 to 20 seconds", "20 seconds plus", "Did not try today"])]),
 "pw-balance-2": ("Move kit card", "Everyone picks a skill, a helper and a warm up.",
   [F("skill", "A skill I am working on", "Tying laces", ["Tying laces", "Doing up zips", "Neat writing", "Catching", "Balance"]),
    F("helper", "Something that helps", "Little and often", ["Little and often", "A pen grip", "Watching it slowly", "One step at a time"]),
    F("warm", "My warm up", "Finger wiggles", ["Finger wiggles", "Shoulder rolls", "Arm circles", "Marching"])]),
 "pw-balance-3": ("Climber card", "Everyone picks a climbing trick and where else it would help.",
   [F("trick", "The climbing trick", "Three points of contact", ["Three points of contact", "Legs do the work", "Look before you move", "Rest on straight arms"]),
    F("where", "Where else it helps", "Ladders", ["Ladders", "Climbing frames", "Stairs", "Getting on a bus", "Trees"]),
    F("feel", "How I feel about heights", "A bit nervous", ["Fine", "A bit nervous", "Not for me", "Rather not say"])]),
 "rel-assert-1": ("Owl card", "Everyone picks an owl reply for a tricky moment. All the moments are made up.",
   [F("moment", "The moment", "Someone pushes in", ["Someone pushes in", "A mate borrows without asking", "Someone talks over me", "I get the wrong order"]),
    F("owl", "An owl reply", "Excuse me, I was here", ["Excuse me, I was here first", "Can you ask first next time?", "Can I finish?", "This is not what I ordered"]),
    F("tone", "How I would say it", "Calm and clear", ["Calm and clear", "Quietly", "With a smile", "Rather not say"])]),
 "rel-assert-2": ("Yes and no card", "Everyone picks how they like to say no. Passing is completely fine.",
   [F("signal", "My body tells me by", "A tight tummy", ["A tight tummy", "Hot cheeks", "A thumping heart", "Not sure yet", "Rather not say"]),
    F("say", "How I like to say no", "No thanks", ["No thanks", "Not right now", "A shake of the head", "No, but we could...", "Rather not say"]),
    F("hear", "When someone says no, I", "Say no worries", ["Say no worries", "Leave it", "Ask someone else", "Rather not say"])]),
 "rel-assert-3": ("I statement card", "Everyone builds an I statement for a made up moment.",
   [F("feel", "I feel", "Annoyed", ["Annoyed", "Worried", "Left out", "Rushed", "Stressed"]),
    F("when", "When", "People talk over me", ["People talk over me", "Plans change last minute", "My things get moved", "It is too loud"]),
    F("need", "I need", "A turn to speak", ["A turn to speak", "A heads up", "Some space", "A quieter spot", "A bit more time"])]),
 "rel-assert-4": ("Backup card", "Everyone picks a pressure line and a way to handle it. All made up.",
   [F("line", "The pressure line", "Everyone else is", ["Everyone else is", "Don't be boring", "It's only once", "I thought you were my mate"]),
    F("reply", "My reply", "No thanks", ["No thanks", "Not for me", "I'm good", "Walk away", "Change the subject"]),
    F("back", "How I would back someone up", "Stand next to them", ["Stand next to them", "Say 'leave it'", "Get an adult", "Check they're OK after"])]),
 "rel-week-2": ("Got your back card", "Everyone picks what a supportive friend does.",
   [F("does", "A supportive friend", "Listens", ["Listens", "Sticks up for you", "Checks in", "Is honest", "Keeps things private"]),
    F("me", "One I do already", "Check in", ["Listen", "Stick up for people", "Check in", "Make people laugh", "Rather not say"]),
    F("try", "One I could try", "Check in more", ["Check in more", "Listen more", "Say well done", "Ask for help", "Rather not say"])]),
 "rel-week-3": ("Sort it card", "Everyone picks a move that turns a row into sorting it.",
   [F("moment", "The disagreement", "Which game to play", ["Which game to play", "Whose turn it is", "What to watch", "Who said what"]),
    F("move", "A sort it move", "Take turns", ["Take turns", "Find a middle", "Take a break first", "Ask an adult", "Flip a coin"]),
    F("say", "Something to say", "Let's both choose one", ["Let's both choose one", "Can we take a break?", "I hear you, but...", "Fair enough"])]),
 "rel-week-4": ("Proud of me card", "Everyone picks a strength and some kinder self talk. Passing is fine.",
   [F("strength", "A strength of mine", "Funny", ["Funny", "Kind", "Creative", "Good with animals", "Determined", "Rather not say"]),
    F("talk", "Kinder self talk", "I can't do it YET", ["I can't do it YET", "Mistakes help me learn", "I tried, that counts", "I'm getting better", "Rather not say"]),
    F("proud", "Something I'm proud of", "Trying something new", ["Trying something new", "Helping someone", "Finishing something", "Rather not say"])]),
 "rel-week-5": ("Whose choice card", "Everyone picks a choice that is theirs, and one that belongs to someone else.",
   [F("mine", "My choice", "What I wear", ["What I wear", "What music I like", "Who I hang out with", "My hobbies", "Rather not say"]),
    F("theirs", "Their choice", "Their haircut", ["Their haircut", "What they eat", "Their friends", "Their opinions"]),
    F("respect", "Respecting it sounds like", "Fair enough", ["Fair enough", "Your call", "No worries", "Not for me, but cool"])]),
 "rel-week-6": ("Safe move card", "Everyone picks a risky moment and the safe move. All made up.",
   [F("risk", "The moment", "A stranger messages", ["A stranger messages online", "Out late, phone at 5%", "Asked to keep a secret that feels wrong", "Lost in town"]),
    F("move", "The safe move", "Tell a trusted adult", ["Tell a trusted adult", "Block and report", "Call or text home", "Find staff or the i"]),
    F("who", "Someone I could tell", "Jay", ["Jay", "Holly", "A parent or carer", "Helen", "Rather not say"])]),
}

def js(o):
    return json.dumps(o, ensure_ascii=True)

n = 0
for lid, (title, intro, fields) in M.items():
    p = os.path.join(L, lid + ".js")
    s = open(p).read()
    if re.search(r"^  make: \{", s, re.M):
        continue
    fl = ",\n".join("      " + js(f) for f in fields)
    block = ('  /* 2 Dec 2026: the HQ activity\'s task, made together (see the lesson bank design) */\n'
             '  make: {\n    title: %s,\n    intro: %s,\n    fields: [\n%s\n    ],\n    say: "Go round. Passing is fine."\n  },\n' % (js(title), js(intro), fl))
    k = "\n  realworld: {"
    assert s.count(k) == 1, lid
    s = s.replace(k, "\n" + block + k[1:], 1)
    # take the time from the explain section
    def cut(m):
        v = int(m.group(2)); nv = max(4, v - (4 if v >= 9 else 2))
        return m.group(1) + str(nv)
    s = re.sub(r'(kind: "explain",[^\n]*?mins: )(\d+)', cut, s, count=1)
    open(p, "w").write(s)
    n += 1
print("added", n)
