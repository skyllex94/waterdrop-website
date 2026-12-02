import { GuideCard } from "./site";

export type GuideSection = { heading: string; body: string[] };
export type GuideFull = GuideCard & {
  intro: string[];
  steps: { title: string; detail: string }[];
  waterdrop: { title: string; detail: string }[];
  tips: string[];
  faqs: { q: string; a: string }[];
  sections: GuideSection[];
};

export const GUIDE_CONTENT: Record<string, GuideFull> = {
  "how-to-get-water-out-of-iphone-speaker": {
    slug: "how-to-get-water-out-of-iphone-speaker",
    title: "How to Get Water Out of iPhone Speaker (60-Second Fix)",
    shortTitle: "Water in iPhone speaker",
    description:
      "iPhone speaker muffled after water? Skip the rice. Do this 60-second water eject routine with max volume, speaker-down position, and WaterDrop frequencies to push droplets out.",
    keyword: "how to get water out of iphone speaker",
    readMinutes: 6,
    emoji: "💧",
    intro: [
      "If your iPhone speaker sounds muffled, underwater, or crackly after a splash, swim, rain, shower steam, or sink drop — water is almost certainly trapped in the speaker mesh. Don't panic, and definitely don't put it in rice.",
      "The fastest fix is sound: specific low-frequency tones vibrate the speaker diaphragm hard enough to shake droplets out of the grille. Apple Watch does this automatically with Water Lock. iPhone doesn't — so you do it with an app. Here's the exact 60-second routine that works.",
    ],
    steps: [
      { title: "Power check + wipe (30 seconds)", detail: "If the phone was submerged, unplug everything. Wipe the outside with a lint-free cloth. Tap the phone gently against your hand with the speaker facing DOWN to dump bulk water. Do NOT charge until the port is dry." },
      { title: "Set up for ejection", detail: "Disconnect Bluetooth headphones/AirPods so sound comes from the phone speakers. Turn volume to 100%. Remove a bulky waterproof case if it covers the speaker. Lay the phone speaker-down on a cloth, slightly tilted." },
      { title: "Run the water-eject tone 60 seconds", detail: "Play an alternating low-frequency sweep (around 100–300Hz with bursts). You should feel strong vibration. Watch the grille — tiny droplets will creep out. Stop, wipe, and repeat 2–3 times." },
      { title: "Test and dry", detail: "Play music or a voice memo. If highs are back, you're done — leave the phone in airflow for an hour. If still dull, repeat once more and let it air-dry. Persistent distortion after drying = possible hardware damage, see Apple support." },
    ],
    waterdrop: [
      { title: "Open WaterDrop → pick Speaker mode", detail: "WaterDrop has separate programs for main speaker, earpiece, and AirPods — pick the one that sounds bad. The free program is enough for most splashes." },
      { title: "Hit run at max volume, speaker down", detail: "The app plays tested alternating frequencies with vibration assist — stronger and more effective than a single YouTube tone. One run is ~60 seconds." },
      { title: "Verify with a sound test + dB meter", detail: "Go to Sound Tests, play the same tone before/after, and check the free decibel meter. Seeing the number come back up proves the fix instead of guessing." },
    ],
    tips: [
      "Max volume matters — half volume gives half the vibration.",
      "Never use a hair dryer (heat kills seals) or poke the mesh with a toothpick.",
      "Rice is a myth — starch dust gets INTO the speaker. Airflow + sound is faster.",
      "Repeat beats duration: three 60-second runs with wipes beat one 5-minute blast.",
    ],
    faqs: [
      { q: "How long does it take to get water out of an iPhone speaker?", a: "Light splashes clear in 1–2 sixty-second runs. A full dunk can take 3–5 runs plus an hour of air-drying. If it's still muffled after drying overnight, the mesh may be clogged with minerals — try a dust-cleaning cycle." },
      { q: "Will playing loud sounds damage my iPhone speaker?", a: "No. Ejection tones stay within the speaker's normal operating range. They're the same loudness as max-volume music, just tuned to vibrate more. Don't run them for 30 minutes straight — short bursts are the point." },
      { q: "Should I use rice to dry my iPhone?", a: "No — Apple explicitly says not to. Rice dust and starch get into ports and speakers. Use a lint-free cloth, airflow or a cool fan, and sound ejection." },
    ],
    sections: [
      { heading: "Why your iPhone sounds underwater", body: ["The speaker grille is a super-fine mesh. Water's surface tension makes it cling there and weigh down the diaphragm, killing treble and volume. That's why voices sound like they're in a tunnel. Vibration breaks that tension and flings droplets out — which is why you literally see water appear on the grille during ejection."] },
      { heading: "What NOT to do", body: ["Don't charge while the port is wet (you'll get the liquid-detection alert). Don't use compressed air — it drives water deeper. Don't seal it in a bag; airflow dries faster. And don't wait days hoping it fixes itself: mineral deposits from pool or tap water get harder to shake out over time."] },
    ],
  },

  "how-to-get-water-out-of-airpods": {
    slug: "how-to-get-water-out-of-airpods",
    title: "How to Get Water Out of AirPods: Water Eject Fix That Works (2026)",
    shortTitle: "Water in AirPods fix",
    description:
      "Water in your AirPods? Squeaky, muffled, or one side quiet after rain, sweat, or a full wash cycle? The exact water-eject routine owners used to save $250 replacements — Pro, 3rd/4th gen & Max.",
    keyword: "how to get water out of airpods",
    readMinutes: 9,
    emoji: "🎧",
    intro: [
      "That sinking feeling: your AirPods went for a swim — rain, sweat, the sink, or a full washing-machine cycle — and now they squeal, sound muffled, or one side went nearly silent. Take a breath: wet AirPods are the single most common 5-star story behind WaterDrop, and most of those buds lived.",
      "Here's why an app can fix what rice can't. AirPods drivers are tiny, so water clings to the acoustic mesh by surface tension and throws the whole acoustic chamber off — that's the squeak, the tinniness, the vanished bass. Fine-speaker ejection frequencies vibrate that mesh at just the right rate to walk droplets back out, without overdriving the little driver the way a blunt iPhone-speaker tone would.",
      "This guide covers every wet-AirPods scenario — washed, rained on, sweaty, or dropped in water — for AirPods Pro (1st & 2nd gen), AirPods 3rd/4th gen, and AirPods Max. Follow it in order. Most people hear improvement before they finish, and the full save usually lands by the next morning.",
    ],
    steps: [
      { title: "Stop, disconnect, shake (first 2 minutes)", detail: "Pause your audio and take the buds out. Don't crank the volume to 'test' them — a waterlogged driver pushed hard is the one thing that can turn a rescue into a replacement. Hold each bud driver-side down and shake gently, then pat dry." },
      { title: "Dry the mesh, vents, and charging contacts", detail: "With a lint-free cloth, wipe the speaker mesh, the little mic vents, and the silver charging contacts. If the case got wet too, leave it open and upside down — and keep the buds OUT of it for now. No heat, no hair dryer, ever." },
      { title: "Run the AirPods water-eject program", detail: "Connect the buds, set phone volume to max, and run a fine-speaker / AirPods ejection mode — NOT the main iPhone speaker tone. Do 3–5 short cycles, wiping the mesh between runs. Soaked AirPods Pro have needed up to an hour total across cycles in real reviews." },
      { title: "The overnight dry that actually saves them", detail: "This is the step everyone skips and the step that matters most. Leave the buds OUT of the case overnight in a dry, airy room. Silica gel packets beat rice (no starch dust in the mesh). Don't charge them overnight — wet pins corrode." },
      { title: "Morning check: the 3-song test", detail: "Play the same three tracks you know by heart — one bassy, one vocal, one bright — and compare left vs. right. Test a call and toggle ANC. Squeal gone and bass back? You won. Still dull on one side? Run one more eject session before concluding anything." },
    ],
    waterdrop: [
      { title: "Pick the AirPods program — this is the whole ballgame", detail: "WaterDrop has a dedicated fine-speaker frequency for AirPods, and reviewers say other eject apps failed where this mode worked. An iPhone main-speaker tone is too coarse for tiny AirPods drivers." },
      { title: "Run connected, at max phone volume, in short cycles", detail: "Wear or hold the buds connected, phone volume at 100%, and let each cycle play fully. Wipe the mesh between runs — you'll often see the moisture you're pulling out." },
      { title: "Prove each bud with left/right sound tests", detail: "Use the 15+ in-app sound tests to compare buds directly instead of guessing. If one bud clearly lags after drying overnight plus several runs, give it a focused session — our one-quiet-AirPod walkthrough covers exactly that." },
    ],
    tips: [
      "Squealing near your ear = water on the mesh plus feedback-mic resonance. Don't enable ANC to 'test it' — run ejection first.",
      "Never charge wet AirPods. Dry the contacts fully or you'll corrode the charging pins.",
      "Silica gel beats rice for overnight drying — rice dust settles straight into the mesh.",
      "Detergent, pool, and sweat residue need extra cycles. Minerals and salts stick even after the water's gone — a second session after full drying finishes the job.",
      "AirPods Max: same idea, moderate volume, longer air time. Pop the ear cushions off so the cups can breathe — they trap moisture.",
      "Gym sweat counts as water damage over time. Wipe buds down after workouts; a monthly 60-second maintenance eject keeps gym pairs clear.",
    ],
    faqs: [
      { q: "Can water-damaged AirPods be saved?", a: "Often yes — if they still power on and connect, the problem is usually water in the acoustic mesh, which ejection tones can clear. No power, no pairing, or a persistent red/amber case light after 24 hours of drying points to board damage instead." },
      { q: "How do I eject water from AirPods, exactly?", a: "Connect the buds, max out phone volume, and play a fine-speaker water-eject program for 3–5 short cycles, wiping the mesh between runs. Then dry them outside the case overnight. The Siri Water Eject shortcut can help in a pinch, but its single coarse tone isn't tuned for tiny AirPods drivers." },
      { q: "How long should I run water eject on AirPods?", a: "Start with 3 cycles and listen. Light rain or sweat often clears in one session. A full wash cycle has needed up to an hour total across cycles plus overnight drying in real user reviews. Short bursts with rests beat one endless blast." },
      { q: "Why is one AirPod louder than the other after water?", a: "Water rarely hits both buds evenly — one mesh stays wetter and sounds muffled. First check Settings > Accessibility > Audio Balance is centered, then run a focused eject session on the quiet bud." },
      { q: "Are AirPods waterproof?", a: "No. AirPods Pro and 3rd/4th gen are sweat- and water-RESISTANT (IPX4: splashes and sweat, not swims or washes), the case isn't rated at all, and resistance fades with age and wear. Treat every soaking as a rescue mission." },
      { q: "Why do my AirPods squeal after getting wet?", a: "Water on the driver mesh changes airflow and makes the driver plus feedback mic resonate — that high-pitched squeal. Ejecting the water restores normal acoustics, which is why the squeal usually vanishes mid-session." },
    ],
    sections: [
      { heading: "The $250 save: what actually worked", body: ["Reviewer Devikamohan put AirPods through the washer by mistake — afterward the sound was noisy and high-pitched. Silica gel: failed. A day in rice: failed. Two other water-eject apps: failed. Then WaterDrop's AirPods mode worked like a charm, she wrote, and saved a $250 replacement. NikiD81 had the same arc — washed AirPods squealing at her ears, one run of the AirPods program, back to normal. HANNNAHHH's AirPods Pro sat in water for hours: about an hour of the program plus drying outside the case overnight, good as new. The pattern across every save is identical: fine-speaker mode, several cycles, overnight dry."] },
      { heading: "AirPods Pro vs AirPods 3rd/4th gen vs AirPods Max", body: ["AirPods Pro (1st & 2nd gen): the most wash-survival stories, but also the most sensitive — the vent system and ANC feedback mics clog easily, so expect squealing and run extra cycles with ANC off. AirPods 3rd/4th gen: simpler acoustics, same routine, usually fewer cycles. AirPods Max: the cups hold water like bowls — remove the cushions, air them overnight, run ejection at moderate (not max) volume, and give them 48 hours before judging. Note: Max condensation issues are a separate known quirk; this routine handles accident water, not chronic condensation."] },
      { heading: "Your 24-hour rescue timeline", body: ["Hours 0–1: shake, wipe, and run 3–5 eject cycles with wipes between. Overnight: buds OUT of the case in a dry room (silica nearby if you have it). Morning: the 3-song test plus a call. Still dull? One more eject session, then a second full dry day. Past 48 hours with zero improvement — especially no charging or pairing — that's when you book Apple Support instead of running more tones."] },
      { heading: "When to give up and call Apple", body: ["A bud that won't charge, won't pair, or rattles and distorts at LOW volume even after 48 hours bone-dry plus ejection sessions is telling you the driver or board is hurt — sound can't fix hardware. Same for a case light stuck red/amber. Walk in with your timeline written down; Geniuses genuinely use it to distinguish accident damage from defects."] },
    ],
  },

  "can-airpods-survive-washing-machine": {
    slug: "can-airpods-survive-washing-machine",
    title: "Can AirPods Survive the Washing Machine? Honest Odds + Rescue Plan",
    shortTitle: "Washed AirPods survival",
    description:
      "Just washed your AirPods? Don't panic — many survive. Realistic survival odds by model, the dryer mistake that kills them, and the rescue plan that saved $250 AirPods Pro.",
    keyword: "can airpods survive washing machine",
    readMinutes: 6,
    emoji: "🌀",
    intro: [
      "You opened the washer and there they are, tumbling among the socks. Your stomach drops — but here's the honest truth before you spiral: washed AirPods survive far more often than the internet wants you to believe. Full wash cycles are behind a huge share of WaterDrop's 5-star reviews, including a $250 save.",
      "Why do they live? They're small with tight seams, they spend most of the cycle powered idle rather than actively driving current, and plain wash water is relatively clean. The thing that actually kills washed AirPods is almost always what happens NEXT — especially the dryer. Here's your triage, in order.",
    ],
    steps: [
      { title: "Triage in 60 seconds: no charge, no dryer", detail: "Fish out both buds AND the case. Do NOT drop them on the charger 'to see if they work' — wet pins plus current equals corrosion. And whatever you do, keep them out of the dryer: heat melts internal adhesives, cooks the tiny batteries, and bakes detergent minerals permanently into the mesh. Air-dry only." },
      { title: "Shake, wipe, and separate everything", detail: "Shake each bud driver-down, pat the mesh and contacts dry with a lint-free cloth, and leave the case open and upside down. Buds stay OUT of the case until everything is bone dry — a wet case will just re-soak them and corrode the pins." },
      { title: "Run AirPods water-eject cycles", detail: "Connect the buds, phone volume to max, and run a fine-speaker AirPods ejection program for 3–5 cycles, wiping the mesh between runs. Detergent water leaves residue that plain water doesn't, so expect to need more cycles than a rain soaking." },
      { title: "Overnight dry, morning verdict", detail: "Dry room, buds out of the case, overnight minimum. In the morning run the same test track as before the wash. Sound back? You joined the survivors' club. One side still off? That bud gets a focused session — then 48 hours decides it." },
    ],
    waterdrop: [
      { title: "Use the AirPods program, not the speaker blast", detail: "Tiny drivers need the fine-speaker frequency. Reviewers who survived washes credit this specific mode after generic eject tones did nothing." },
      { title: "Budget extra cycles for detergent", detail: "Wash water isn't just water — detergent and softener coat the mesh. Plan on two sessions: one now, one after the overnight dry." },
      { title: "Check each bud with left/right tests", detail: "Washes hit buds unevenly. The 15+ sound tests let you score left vs. right separately so the quiet one gets the attention." },
    ],
    tips: [
      "The dryer is the #1 killer of washed AirPods — heat damage is permanent, water damage usually isn't.",
      "Check the case separately: rinse-free, dried open for 48 hours. A dead case with live buds is still a win (cases are cheaper than buds).",
      "AirPods Pro survive washes most often in user reports — better seals — but their ANC mics need the longest drying.",
      "Take a photo of the case light status now. If you end up at Apple, that timeline helps.",
    ],
    faqs: [
      { q: "What are the odds my AirPods survive the washing machine?", a: "No official numbers exist, but user reports skew surprisingly positive when the buds skip the dryer: many come back fully with ejection plus overnight drying. Odds drop hard with dryer heat, a hot wash, or days of delay before drying. See the model breakdown below — Pro and 3rd/4th gen survive most often in reviews." },
      { q: "Will AirPods survive the washing machine?", a: "Often yes — if you skip the dryer and act fast. Will = same answer as can: shake them out, don't charge, run 3–5 AirPods eject cycles, then dry buds outside the case overnight. Most survivors sound muffled tonight and normal tomorrow. Dryer heat is what flips will to won't." },
      { q: "Do AirPods survive the washing machine?", a: "Many do. Dozens of WaterDrop reviews are full wash cycles — squealing or muffled at first, then back to normal after eject cycles plus overnight drying outside the case. Doubles as proof: if they still power on and pair, the mesh is usually just wet, not dead." },
      { q: "Will my AirPods still work after the washing machine?", a: "Test in order: do they pair? Do they charge (after fully drying)? Do they play, even muffled? Pair + charge + muffled sound = very fixable — run the rescue on this page. No pairing or no light after 48 dry hours = likely hardware, check our AppleCare washed-AirPods costs before buying a new pair." },
      { q: "Will AirPods 5 survive the washing machine?", a: "There is no AirPods 5 yet — you probably mean AirPods Pro 2 or AirPods 4, the current models people wash most. Both use the same IPX4 splash resistance (not wash-proof) and both show up in wash-survival reviews. Follow the same rescue: no charge, no dryer, AirPods eject, overnight dry. Pro models need extra ANC-mic drying time." },
      { q: "Can AirPods survive the washing machine and dryer?", a: "Washer alone: often. Washer plus dryer: much worse — heat melts adhesives, stresses batteries, and bakes detergent into the mesh. Cool everything fully, then try one eject session plus 48 hours dry. Full triage is on our dryer-vs-washer page — be honest after two dry days if there's rattling or no charging." },
      { q: "How do AirPods survive the washing machine?", a: "Three reasons: tiny tight seams limit ingress, buds spend most of the cycle powered idle (no current to short), and wash water is relatively clean. They die afterward from charging wet pins or dryer heat — not the wash itself. That's why no-charge plus air-dry saves so many." },
      { q: "My AirPods went through the dryer too — is there any hope?", a: "Less, but not zero. Let them cool fully, then run the same rescue: dry, eject cycles, 48 hours of air. Heat-plus-water is the worst combo, so be honest with yourself if there's rattling or no charging after two dry days." },
      { q: "The case went through the wash as well. Now what?", a: "Dry it open and upside down for at least 48 hours and don't charge it until then. Corroded pins are the usual case-killer. Test it with the buds only after everything is fully dry." },
    ],
    sections: [
      { heading: "Will vs can vs do — same answer, different wording", body: ["Google shows this page for can, will, will my, do, and even singular will an airpod survive phrasings — the intent is identical: did I just lose $250? Short answer for all of them: if they pair and the case light responds after drying, you're in the fixable camp. Muffled, squeaky, or one-side-quiet after a wash is mesh water plus detergent film, and that clears with the eject-plus-dry routine above. Still muffled on day two? That's residue, not death — our still-muffled-after-wash guide covers the second-day session."] },
      { heading: "Survival odds by model: Pro 2, AirPods 4, Max", body: ["AirPods Pro 1st & 2nd gen: most wash-survival stories in reviews — better seals, but ANC mics clog easily so expect squealing and give them the longest dry. AirPods 3rd/4th gen (what many mean by AirPods 5): simpler acoustics, same routine, usually fewer cycles. AirPods Max: cups hold water like bowls — pop cushions off, air 48 hours, eject at moderate volume. No model is wash-proof (IPX4 is splash-only, case not rated), but no model is auto-dead from one cold wash either."] },
      { heading: "Why the dryer is the real killer", body: ["Water alone rarely destroys electronics that are powered off — it's water PLUS energy. A dryer adds sustained heat that softens adhesives, stresses the coin-cell batteries, and fuses detergent minerals into the acoustic mesh while driving moisture deeper into seams. Every 'my AirPods died in the wash' story that ends badly seems to involve heat. Cold wash plus fast air-drying is a rescue; hot dryer is a funeral. Full comparison: our dryer-vs-washer rescue."] },
      { heading: "What to realistically expect tomorrow", body: ["Best case (most common): muffled or squeaky tonight, clearly better after eject cycles, fully normal by tomorrow. Middle case: one bud lags — focused sessions plus a second dry day usually close the gap. Worst case: silent bud, no charging light, no pairing after 48 dry hours — that's hardware, and no tone will fix it. You'll know which camp you're in by day two."] },
    ],
  },

  "washed-airpods-still-muffled": {
    slug: "washed-airpods-still-muffled",
    title: "Washed AirPods Still Muffled? Second-Day Fix That Clears Residue (2026)",
    shortTitle: "Still muffled after wash",
    description:
      "Washed your AirPods, dried them, but still muffled or tinny? Detergent residue needs a second-day routine — de-wax, focused eject, 24-hr dry, stereo test. Most clear here.",
    keyword: "washed airpods still muffled",
    readMinutes: 5,
    emoji: "🧼",
    intro: [
      "You did everything right — shook them out, ran eject, dried overnight — but day two still sounds muffled, tinny, or distant. Don't buy replacements yet: post-wash muffle that survives day one is almost always detergent + softener residue coating the mesh, not a dead driver.",
      "Water evaporates. Detergent doesn't. That film keeps the mesh stiff until you break it loose with a second focused session plus a full dry. This is the exact second-day routine behind most 'saved my $250' reviews — including buds that failed rice, silica, and generic eject apps first.",
    ],
    steps: [
      { title: "De-wax and de-gunk first (2 minutes)", detail: "Wax plus detergent is what seals mesh shut. With a dry soft brush, gently clear the speaker mesh and mic vents. Pop Pro tips off and dry under the silicone cup — that hidden puddle re-wets buds overnight. No pins, no alcohol drips." },
      { title: "Run a focused residue session", detail: "Connect buds, phone volume to max, run an AirPods-tuned eject program for 3–5 short cycles, wiping the mesh between every run. Expect to see slightly cloudy moisture on the cloth — that's residue leaving, and it's a good sign." },
      { title: "Second full dry day, buds OUT of case", detail: "Park buds mesh-down in airflow, out of the case, case open and upside down. Silica nearby if you have it. Don't charge to 'test' — wet pins corrode. This day does more than the first, because now the bulk water is gone and residue can flake off." },
      { title: "Stereo verdict test", detail: "Play the same bassy / vocal / bright tracks at identical volume. Run a left/right balance test and a quick call. Even and clear? You're back. One bud still lags? Give that bud solo cycles — our one-quiet-AirPod guide covers the per-bud routine." },
    ],
    waterdrop: [
      { title: "AirPods mode, not speaker blast", detail: "Tiny drivers need the fine-speaker frequency. Washed-bud saves in reviews credit this specific mode after generic tones did nothing." },
      { title: "Score each bud separately", detail: "Washes hit buds unevenly. Use the 15+ sound tests to score left vs. right — the quiet one gets extra solo cycles." },
      { title: "Start from the hub if you skipped day one", detail: "If you haven't done the full wash triage (no charge, no dryer, shake + wipe), read our washed-AirPods survival guide first — this page is day two." },
    ],
    tips: [
      "Cloudy wipe residue = progress. Keep going until wipes come back clean and dry.",
      "Don't use ANC to test on day two — wet mics exaggerate muffle. Test in Off mode.",
      "Detergent smell that lingers means residue remains — another dry day beats more volume.",
      "Gym sweat causes the same film over months. Monthly 60-second maintenance prevents repeats.",
    ],
    faqs: [
      { q: "Why are my AirPods still quiet after washing and drying?", a: "Bulk water is gone but detergent and softener film remains on the mesh, stiffening it. A second de-wax plus focused eject session plus another 24-hour dry clears most of these — residue needs time, not just volume." },
      { q: "How many eject cycles do washed AirPods need?", a: "Plan on two sessions: 3–5 cycles on day one, then 3–5 more on day two after drying. Reviews of full wash cycles report up to an hour total across cycles plus overnight drying. Short bursts with wipes beat one long blast." },
      { q: "When should I give up on washed AirPods?", a: "Zero sound, no charging light, or no pairing after 48 dry hours plus proper eject sessions means hardware, not moisture. Rattling at low volume when bone dry is also hardware. Take your timeline to Apple and ask about single-bud replacement." },
    ],
    sections: [
      { heading: "Why day two is different from day one", body: ["Day one removes water. Day two removes what water left behind: surfactants, softener oils, and mineral film. Those dry into a stiff coating that damps the mesh exactly like water does — which is why buds sound 'still wet' when they're actually dry but dirty. Mechanical clearing (gentle brushing) plus vibration plus time is the only combo that breaks that film without tearing the mesh."] },
      { heading: "The full wash rescue order", body: ["No charge, no dryer on discovery. Shake, wipe, separate buds from case. AirPods eject cycles with wipes. Overnight dry outside the case. Second-day residue session (this page). Stereo verdict. If you jumped straight to day two, loop back to our can-AirPods-survive-the-washing-machine hub for the day-one triage — order matters more than intensity."] },
    ],
  },

  "does-applecare-cover-washed-airpods": {
    slug: "does-applecare-cover-washed-airpods",
    title: "Does AppleCare Cover Washed AirPods? Cost + What to Say (2026)",
    shortTitle: "AppleCare washed AirPods",
    description:
      "Washed AirPods and wondering about AppleCare+? Water damage rules, single-bud replacement vs full pair cost, what Geniuses actually ask, and what to try before you pay.",
    keyword: "does applecare cover washed airpods",
    readMinutes: 5,
    emoji: "🧾",
    intro: [
      "Short answer: AppleCare+ for Headphones covers accidental damage including a wash — minus a service fee per incident — while the standard 1-year warranty does not cover water at all. Out-of-warranty single-bud replacement is far cheaper than a new pair, and it's what most washed-bud owners actually need.",
      "But don't book the Genius Bar on day one. Most washed AirPods that still power on and pair come back with ejection plus 48 hours of drying — and Apple's own triage starts with 'did you dry them fully?' Do the rescue first, document your timeline, then go in knowing exactly which replacement to ask for.",
    ],
    steps: [
      { title: "Check what you actually have", detail: "Settings > Bluetooth > ⓘ next to your AirPods > AppleCare status, or check coverage.apple.com with the serial (on the case lid). AppleCare+ for Headphones = accidental damage covered with fee. No AppleCare = out-of-warranty battery/service pricing per bud or case." },
      { title: "Finish the free rescue before paying", detail: "No charge, no dryer. Shake, wipe, AirPods eject cycles, 48 hours dry outside the case. Test pairing, charging light, and left/right sound. If they come back, you saved the fee entirely — the majority of wash reports end here." },
      { title: "Isolate bud vs. case vs. both", detail: "One bud dead but case charges? Ask for single-bud replacement. Case dead but buds live? Case-only service is cheapest. Nothing pairs or charges? Full replacement. Knowing which piece failed saves you from paying for a whole set." },
      { title: "What to say at Apple", detail: "Bring the timeline: wash temp, dryer yes/no, drying hours, eject attempts, current symptoms per bud. Say 'accidental water exposure, dried 48 hours, left bud [symptom], right bud [symptom]'. Techs triage accident damage differently from defects — honesty gets faster service, not denial." },
    ],
    waterdrop: [
      { title: "Prove which bud is hurt before you go", detail: "Run left/right stereo tests and note the gap. 'Left 50% quieter after wash, right normal' gets you a single-bud quote instead of a full-pair quote." },
      { title: "Document the rescue", detail: "Screenshot before/after dB readings. A log of 'eject + 48h dry, still silent left bud' is exactly what support asks for — and it proves you didn't fry wet pins by charging early." },
      { title: "Try the hub rescue first", detail: "Our washing-machine survival guide has the full day-one triage reviewers used for $250 saves. Do that before paying any fee." },
    ],
    tips: [
      "Never mention the dryer as an afterthought — heat damage changes the diagnosis. Lead with it.",
      "Don't attempt home disassembly. Prying buds kills any service eligibility instantly.",
      "Keep the case even if buds die — a live case plus one replacement bud beats a full set.",
      "Salt/chlorine washes corrode faster than fresh. Say 'detergent wash' vs 'pool' upfront.",
    ],
    faqs: [
      { q: "Does Apple warranty cover water-damaged AirPods?", a: "No — the standard 1-year warranty excludes accidental water damage. AppleCare+ for Headphones covers accidents including washes, subject to a per-incident service fee and incident limits." },
      { q: "How much is a single AirPod replacement?", a: "Apple prices single buds and cases individually — typically well under a new pair. Check Apple's repair pricing page for your model (Pro vs 3rd/4th gen vs Max differ). AppleCare+ lowers it to the service fee if you have incidents left." },
      { q: "Will Apple know my AirPods went through the wash?", a: "They'll ask what happened, and residue plus corrosion tells its own story. Be honest with the timeline — accident coverage under AppleCare+ expects accidents. Misleading them risks denial." },
      { q: "Should I try water eject before Apple?", a: "Yes if buds power on and pair — ejection plus 48 hours drying resolves most wash muffle. No if there's zero power, no pairing, or rattling when dry — that's hardware, go straight to service." },
    ],
    sections: [
      { heading: "AppleCare+ vs warranty vs no coverage", body: ["Standard warranty: manufacturing defects only, water excluded. AppleCare+ for Headphones: accidental damage including drops and water, per-incident fee, limited incidents. No coverage: out-of-warranty per-piece pricing — single bud or case alone is dramatically cheaper than a full retail pair, so always ask for per-piece quotes first."] },
      { heading: "Dryer changes everything", body: ["Cold wash plus fast drying is a rescue. Dryer heat plus water melts adhesives, stresses batteries, and bakes minerals in — Apple's triage treats heat damage as more severe. If the dryer was involved, say so immediately and expect replacement rather than repair. Our dryer-vs-washer breakdown explains why."] },
    ],
  },

  "airpods-through-dryer-vs-washer": {
    slug: "airpods-through-dryer-vs-washer",
    title: "AirPods Through the Dryer (Not Just Washer)? Odds + Rescue (2026)",
    shortTitle: "Dryer vs washer",
    description:
      "Washer is survivable — dryer heat is the real killer. Why heat + water destroys batteries and glue, how to triage after a dryer cycle, and when to stop and call Apple.",
    keyword: "airpods through dryer",
    readMinutes: 5,
    emoji: "🔥",
    intro: [
      "Washer? Surprisingly survivable. Dryer? That's the one that kills AirPods. Cold water rarely destroys powered-off electronics — sustained dryer heat melts internal adhesives, cooks the coin-cell batteries, and bakes detergent minerals permanently into the acoustic mesh while driving moisture deeper into seams.",
      "If your buds did a full dryer cycle, be honest with yourself: odds are worse, but not zero. Cool them fully, then run this triage once. Two dry days decides it — and what you do in the first hour matters more than anything.",
    ],
    steps: [
      { title: "Cool down, do NOT charge (first hour)", detail: "Pull buds and case out, separate everything. No charger, no 'test pairing' while hot — heat plus current is what fries boards. Let everything reach room temperature, then shake mesh-down and wipe contacts." },
      { title: "Inspect for heat tells", detail: "Warped tips, loose mesh, rattling when shaken gently, swollen case fit, or a chemical smell = heat damage, not just water. Note which bud shows what — Apple will ask, and uneven damage means one bud may still be savable." },
      { title: "One careful eject + dry attempt", detail: "Once cool and wiped, connect (if they pair), phone volume to max, run 2–3 AirPods eject cycles max, wiping between runs. Then buds OUT of the case, case open upside down, 48 hours airflow. No more blasting — heat-weakened drivers don't need punishment." },
      { title: "48-hour verdict", detail: "Pairs and plays, even if dull? Keep drying — some dryer survivors come back slowly. No power, no pairing, no charge light, or rattling at low volume when bone dry after 48 hours? That's hardware. Stop running tones and price a single-bud replacement." },
    ],
    waterdrop: [
      { title: "Test, don't punish", detail: "Use the 15+ sound tests at moderate volume to assess — a smooth sweep with dropouts is drying; rattling at 20% volume is damage. The free dB meter logs whether anything is actually improving." },
      { title: "Start from the washer hub if no dryer", detail: "If it was washer-only, your odds are far better — follow our can-AirPods-survive-the-washing-machine rescue instead. This page is specifically for heat exposure." },
      { title: "Document for AppleCare", detail: "Wash temp, dryer heat setting, cycle length, cooling time, symptoms per bud. 'High heat, 60 min, cooled 2 hrs, left silent / right muffled' gets you an accurate quote fast." },
    ],
    tips: [
      "The dryer kills more AirPods than the wash itself. Never put wet buds 'in the dryer to dry them' — air only.",
      "Swollen buds or cases are battery damage. Stop, don't charge, recycle via Apple.",
      "Keep a dead case if buds live — cases are cheaper to replace than buds.",
      "Future-proof: a $5 mesh laundry bag in every wash load prevents the next rescue.",
    ],
    faqs: [
      { q: "Can AirPods survive the dryer?", a: "Rarely fully, sometimes partially. Light/low-heat short cycles have survivors; high-heat full cycles usually kill at least one bud or the case battery. Cool fully, try one eject plus 48-hour dry — if nothing pairs or charges after that, it's replacement time." },
      { q: "Why is the dryer worse than the washer?", a: "Water alone on powered-off electronics often dries clean. Dryer heat adds energy: softening glue, stressing lithium cells, and fusing detergent minerals into the mesh while pushing moisture deeper. Cold wash plus air-dry is a rescue; hot dryer is Damage." },
      { q: "My AirPods went through washer AND dryer — any hope?", a: "Less, but triage once: cool, wipe, 2–3 eject cycles if they pair, 48 hours dry, then judge. One live bud plus a replacement single is still a win over a full pair — check AppleCare accidental pricing." },
    ],
    sections: [
      { heading: "Washer vs dryer damage compared", body: ["Washer: cold water, tumbling, detergent film — mesh blockage and temporary shorts, usually reversible with ejection and drying. Dryer: sustained 50–70°C heat plus tumbling — adhesive softening, battery stress and swelling risk, mineral baking, seam moisture driving. That's why wash-only stories skew positive and dryer stories skew toward single or full replacement."] },
      { heading: "When to stop trying", body: ["Stop and call Apple if: swelling anywhere, no power/pairing after 48 dry hours, rattling distortion at low volume when bone dry, or case light stuck red/amber across cables. More tones won't fix heat hardware — they just waste the 14-day incident window if you have AppleCare+."] },
    ],
  },

  "airpods-one-side-quiet-after-water": {
    slug: "airpods-one-side-quiet-after-water",
    title: "One AirPod Quieter After Water? Per-Bud Fix That Evens Them Out (2026)",
    shortTitle: "One AirPod quiet",
    description:
      "Left AirPod whisper-quiet after water but right is fine? Rule out balance in 60 secs, then run the focused per-bud eject routine — wipe, solo cycles, stereo test. Evens out most pairs.",
    keyword: "one airpod quieter than the other after water",
    readMinutes: 5,
    emoji: "🔉",
    intro: [
      "Classic post-soak symptom: the right bud sounds fine, the left sounds like it's playing from inside a pillow. Don't assume it's dead — water almost never hits both buds evenly. Whichever mesh was facing down (or took the splash) stays wetter, and a wetter mesh is a quieter bud.",
      "Before touching any fix, spend 60 seconds ruling out settings, because iOS balance quirks fake this exact symptom. Then we'll even the buds out with a focused per-bud routine.",
    ],
    steps: [
      { title: "Rule out settings first (60 seconds)", detail: "Go to Settings > Accessibility > Audio/Visual: Balance must be centered, Mono Audio OFF. Then forget and re-pair the AirPods in Bluetooth settings — a glitched pairing after water exposure is weirdly common. Still uneven? It's the bud, not the phone." },
      { title: "Confirm which bud is actually wet", detail: "Play the same familiar track, then physically swap the buds ear-to-ear. If the quietness follows the bud, that mesh is waterlogged. If it follows the ear, check that ear (wax happens) — and clean wax off the mesh first, since wax locks water in." },
      { title: "Run a focused session on the quiet bud", detail: "Connect both buds, max phone volume, and run the AirPods water-eject program — then run extra cycles wearing only the quiet bud so all the acoustic energy goes where it's needed. Wipe its mesh between every run." },
      { title: "Even-out check with a left/right test", detail: "Use a stereo left/right test track at identical volume. Buds within a hair of each other? Done. Quiet bud still lagging after drying overnight plus focused runs? Give it one more full dry day before calling it." },
    ],
    waterdrop: [
      { title: "AirPods mode, with the quiet bud solo", detail: "Run the general rescue with both buds first, then extra cycles with only the quiet bud connected — focused vibration on the mesh that needs it." },
      { title: "Score them with stereo tests", detail: "The in-app sound tests include balance checks, so you're measuring the gap instead of vibes-guessing whether it's 'better'." },
      { title: "Loop back to the full routine if needed", detail: "An uneven pair usually means an uneven drying job. Our main get-water-out-of-AirPods guide has the full 24-hour timeline — this page is the specialist visit." },
    ],
    tips: [
      "Earwax plus water is the combo that fakes a dead bud. Gently clean wax off the mesh BEFORE ejecting — wax seals water in.",
      "Don't just crank the volume to compensate. You'll retrain your ears and risk the healthy bud — fix the quiet one instead.",
      "Check forMono Audio and balance after every iOS update. Updates have been known to flip them.",
      "Sweat-soaked gym pairs go uneven first. Mark which side fades and rotate your maintenance sessions toward it.",
    ],
    faqs: [
      { q: "Why is it always the left AirPod that's quiet?", a: "It isn't, really — it's whichever bud was mesh-down in the water, took the splash, or sits in the sweatier ear. Left gets blamed because people notice asymmetry, not sides." },
      { q: "Balance is centered but one side is still quiet. Now what?", a: "That's confirmation it's physical blockage, not settings. Focused eject cycles on the quiet bud plus a full overnight dry close most of these gaps." },
      { q: "How long until both buds sound even again?", a: "Most even out within the first session plus overnight drying. If the gap hasn't budged after two dry days and repeated focused runs, that bud likely has driver damage." },
    ],
    sections: [
      { heading: "Wax + water: the combo that fakes a dead bud", body: ["On its own, a little wax just dulls sound slightly. Add water and the wax becomes a waterproof seal over the mesh — ejection tones can't push through it, so the bud stays silent no matter how many cycles you run. A gentle wax cleaning first, then ejection, has 'revived' countless supposedly dead buds. Always de-wax before diagnosing."] },
      { heading: "When the quiet bud is actually dead", body: ["Zero sound (not quiet — zero) after 48 hours fully dry plus focused eject sessions, or a bud that won't charge or pair at all, means electronics, not moisture. No tone fixes that. Apple battery/damage service for a single bud is far cheaper than a new pair — ask specifically about single-bud replacement."] },
    ],
  },

  "airpods-crackling-static-after-water": {
    slug: "airpods-crackling-static-after-water",
    title: "AirPods Crackling or Static After Getting Wet? Causes + Fix",
    shortTitle: "AirPods crackling",
    description:
      "AirPods crackling, popping, or static after water exposure? What that distortion means for the driver and ANC mics, settings to calm it down, and the drying + eject fix.",
    keyword: "airpods crackling after water",
    readMinutes: 6,
    emoji: "⚡",
    intro: [
      "Your AirPods survived the splash — but now there's crackling, popping, or a bed of static under everything. Annoying, but genuinely good news: moisture crackle is one of the most fixable wet-AirPods symptoms, because it means the driver is alive and moving. Dead drivers don't crackle; they stay silent.",
      "The distortion comes from two places: the main driver fighting water tension on the mesh, and the ANC microphones hearing moisture turbulence and feeding it back into your ears. We'll calm both down, dry them out, and re-enable features one by one.",
    ],
    steps: [
      { title: "Calm it down: tame the settings first", detail: "Turn OFF Noise Cancellation and Transparency (use plain Off mode), disable Spatial Audio, and drop volume a couple of notches. ANC on wet mics amplifies moisture noise into a roar — this alone often cuts the crackle in half and tells you the mics are the main culprit." },
      { title: "Dry thoroughly, then eject", detail: "Wipe the mesh and mic vents, keep buds out of the case, and give them real air time — ANC mics dry slower than drivers. Then run the AirPods water-eject program for several cycles at max phone volume, wiping between runs." },
      { title: "Re-enable features one by one", detail: "Test plain stereo first. Clean? Turn on Transparency and listen. Still clean? Try ANC, then Spatial Audio last. Whichever feature reintroduces the crackle tells you which mic array is still damp — give it another dry day." },
      { title: "Update firmware once dry", detail: "With buds charged, in the case, near your iPhone on Wi-Fi for 30 minutes — firmware updates install automatically and have historically patched ANC crackle behavior. Never update mid-rescue on wet buds; dry first." },
    ],
    waterdrop: [
      { title: "AirPods-mode cycles for driver crackle", detail: "The fine-speaker sweep shakes mesh water loose — the most common crackle source. Several short cycles with wipes beat one long blast." },
      { title: "Voice-range tests for mic-side static", detail: "If calls and Transparency hiss but music is clean, the mic vents are the wet part. Run voice-range sound tests to track that specific path improving." },
      { title: "Full sweeps to confirm the driver", detail: "A smooth bass-to-treble sweep with no dropouts or rattles is your all-clear that the driver itself is healthy." },
    ],
    tips: [
      "Static only on calls = mic vent moisture. Music uses the driver; calls lean on the mics — different wet parts, different dry times.",
      "Crackle that worsens with ANC but vanishes in Off mode = damp feedback mics. Patience (48h) fixes more of these than anything.",
      "Keep firmware current — Apple has tuned ANC behavior via updates before.",
      "Chronic sweat exposure corrodes mic meshes over months. Gym pairs deserve post-workout wipes, not just post-soak rescues.",
    ],
    faqs: [
      { q: "Is crackling a blown driver or just water?", a: "The low-volume test decides: moisture crackle fades as buds dry and often disappears at low volume; a blown driver rattles and distorts even quietly, even bone dry. If it's improving day over day, it's water." },
      { q: "Why does Noise Cancellation make wet AirPods sound worse?", a: "ANC listens through external and internal mics and inverts what it hears. Wet mics hear turbulence, so ANC diligently amplifies moisture noise into your ears. It resolves as the mics dry — Off mode in the meantime." },
      { q: "How long do AirPods take to stop crackling?", a: "Driver crackle often clears in one eject-plus-dry cycle. Mic-related ANC crackle is slower — plan on 24–48 hours of real air drying. Still crackling identically after three dry days? That's hardware." },
    ],
    sections: [
      { heading: "Why ANC turns moisture into noise", body: ["Transparency and Noise Cancellation pipe the outside world through the mics in real time. Dry mics hear the world; damp mics hear water turbulence against the vent mesh — gurgles, pops, rushing. The system can't tell turbulence from traffic, so it serves it up faithfully. This is why wet AirPods can sound dramatically worse in ANC than in Off mode, and why isolating features one by one is diagnostic, not just comfort."] },
      { heading: "The low-volume test: wet vs. blown", body: ["Play a clean vocal track at 20% volume in a quiet room. Moisture issues mostly vanish down here — there's too little energy to excite the water. A damaged driver still buzzes, rattles, or cuts out even whisper-quiet. Pass the low-volume test and your job is drying, not shopping."] },
    ],
  },

  "dropped-iphone-in-water-speaker-muffled": {
    slug: "dropped-iphone-in-water-speaker-muffled",
    title: "Dropped iPhone in Water? Fix Muffled Speaker Fast",
    shortTitle: "Dropped iPhone in water",
    description:
      "Dropped your iPhone in the pool, sink, or toilet and the speaker sounds underwater? Emergency checklist: what to do in the first 5 minutes plus the water-eject cycle that restores clarity.",
    keyword: "dropped iphone in water speaker muffled",
    readMinutes: 6,
    emoji: "🆘",
    intro: [
      "Pool, toilet, sink, bath, ocean — doesn't matter. Your iPhone survived, but now calls sound like you're in a fish tank. That's water in the speaker and possibly the earpiece and mic.",
      "You have a golden 5-minute window before minerals start sticking. Do this emergency routine in order — it takes longer to read than to do.",
    ],
    steps: [
      { title: "Rescue: out, off-ish, out of case", detail: "Fish it out. If it was a long dunk, power it off. Remove the case immediately — cases trap water against speakers and ports. Hold speaker-side down and shake gently." },
      { title: "Dry the outside in 60 seconds", detail: "Lint-free cloth everywhere, especially speaker slots, Lightning/USB-C port, and earpiece slit. Tap gently against your hand, port down. If toilet/ocean: rinse briefly with clean tap water FIRST (yes, really — sewage/salt corrodes worse than fresh water), then wipe." },
      { title: "No charge, no heat, get airflow", detail: "Do NOT plug in until the liquid alert clears and the port is bone dry (can take hours). No hair dryer. Point a cool fan at it or leave in a breezy room." },
      { title: "Eject + test", detail: "Once stable, run 2–3 water-eject cycles at max volume, speaker down, wiping between runs. Test with music + a voice memo (checks speaker AND mic). Leave to air-dry." },
    ],
    waterdrop: [
      { title: "Run Speaker mode first, then Earpiece", detail: "A dunk hits every opening. Run the main-speaker program 2×, then the earpiece-speaker program 1–2× — calls use the earpiece, music uses the bottom speaker." },
      { title: "Use the dB meter as your proof", detail: "Muffled = measurably quieter. Check the free decibel meter from the same distance before/after. Numbers back up = fixed. Still 6dB+ down after drying = repeat tomorrow or check for damage." },
      { title: "Finish with sound tests", detail: "Run the 15+ sound tests to check bass, treble, and voice range. Pool chlorine and salt leave residue — a second cleaning session after full drying often finishes the job." },
    ],
    tips: [
      "IP68 means survived, not unaffected — water still sits in the mesh.",
      "Salt/chlorine water: always follow with ejection + drying, residue muffles for days.",
      "Liquid-detection alert? Wait. Forcing a charge fries ports.",
      "Toilet drop: clean the exterior with an alcohol wipe AFTER it dries, not before ejection.",
    ],
    faqs: [
      { q: "My iPhone speaker is muffled after dropping in water — will it fix itself?", a: "Sometimes, after hours of drying. But ejection is 10× faster and prevents mineral bonding. If it's still muffled after 24h dry + ejection cycles, the mesh may be clogged or the driver damaged." },
      { q: "Can I use a hair dryer to dry my iPhone?", a: "No. Heat damages water-resistant seals and pushes moisture deeper. Cool airflow + speaker-down draining + ejection tones is the safe combo." },
      { q: "What if the mic doesn't work after water?", a: "Record a voice memo and a video (different mics). If playback is faint/muffled, run ejection with mic-area down and let it dry longer. Mics clear slower than speakers." },
    ],
    sections: [
      { heading: "Pool vs toilet vs ocean: does liquid type matter?", body: ["Yes. Fresh tap water dries cleanest. Pool chlorine and ocean salt leave conductive residue that keeps sound dull and corrodes contacts — these need MORE ejection cycles and longer drying. Toilet/sink water adds soap and grime that coat the mesh; a second cleaning pass after full drying usually clears it."] },
      { heading: "When it's more than the speaker", body: ["Screen flicker, won't charge, Face ID fails, or no power = board-level water damage. Ejection only fixes acoustic mesh water. Back up immediately and see Apple. Don't keep running tones on a dying phone."] },
    ],
  },

  "water-eject-shortcut-vs-app": {
    slug: "water-eject-shortcut-vs-app",
    title: "Water Eject Shortcut vs. WaterDrop App: Which Actually Works?",
    shortTitle: "Shortcut vs app",
    description:
      "Siri Water Eject shortcut not working or sounds weak? Comparison of the free 165Hz shortcut vs. the WaterDrop app — AirPods mode, alternating frequencies, meter + tests.",
    keyword: "water eject shortcut vs app",
    readMinutes: 5,
    emoji: "⚡",
    intro: [
      "You searched for the Water Eject shortcut — the free iOS Shortcut that plays a ~165Hz tone and promises to shake water out. It works… sometimes. For light splashes on the main speaker, it's fine.",
      "But if Siri says 'I can't find that', the tone sounds weak, your AirPods are the problem, or the muffle keeps coming back — here's the honest comparison and when to upgrade to a dedicated app.",
    ],
    steps: [
      { title: "Try the shortcut correctly first", detail: "Install from a trusted iCloud link, set volume to 100%, disconnect Bluetooth, run Begin (15 sec) or Touch (manual). Speaker down. If you see droplets, great — wipe and repeat." },
      { title: "Know its limits", detail: "One fixed frequency, one speaker, no measurement, no AirPods/earpiece tuning. Many copies floating online ask for website access or fail on newer iOS. No before/after test." },
      { title: "Upgrade when: AirPods, earpiece, dust, or repeat muffle", detail: "That's exactly what apps are for: alternating sweeps that hit more resonances, dedicated fine-speaker and earpiece programs, vibration assist, and tests that prove improvement." },
    ],
    waterdrop: [
      { title: "Alternating frequencies, not one tone", detail: "WaterDrop cycles low + high patterns so water stuck at different mesh depths gets shaken loose — users report fixing cases where the single-tone shortcut did nothing." },
      { title: "AirPods + earpiece modes included", detail: "The shortcut can't target tiny AirPods drivers or the call earpiece. WaterDrop has programs for each — the #1 reason its reviews mention AirPods saves." },
      { title: "Meter + 15 tests = proof", detail: "Run a sound test before/after and watch the dB meter. No more 'does it sound better or am I imagining it?'" },
    ],
    tips: [
      "Shortcut asking to 'connect to a website'? Deny it — that's analytics, not ejection.",
      "'Hey Siri, water eject' only works if the shortcut is actually installed.",
      "If the shortcut plays through AirPods instead of the phone, disconnect Bluetooth and retry.",
      "Keep the shortcut for emergencies; keep the app for real fixes + maintenance.",
    ],
    faqs: [
      { q: "Is the Water Eject shortcut safe?", a: "The original community shortcut is just a sound — safe. But copycat links exist. Only install from links you trust, deny website-access prompts, and never pay for a 'shortcut' — real apps live on the App Store." },
      { q: "Why is my Water Eject shortcut so quiet?", a: "Volume capped, Bluetooth routing sound to earbuds, or Low Power / Silent mode interfering. Max the volume, disconnect Bluetooth, turn off Silent, and re-run. If still weak, the app's boosted sweep is louder and more consistent." },
      { q: "Do I need both?", a: "No. If the shortcut fixed you in one run, you're done. If not — AirPods involved, earpiece quiet, dust, or muffle returns — get the app. It's free to try." },
    ],
    sections: [
      { heading: "Head-to-head: shortcut vs WaterDrop", body: ["Shortcut: free, instant, one 165Hz tone, main speaker only, no tests, no AirPods mode, setup fiddly, copycats risky. WaterDrop: free program included, alternating sweep + vibration, Speaker + Earpiece + AirPods modes, dust cleaning, free dB meter, 15+ tests, one-tap, App Store vetted, no data collected. For a quick splash, either works. For anything stubborn, the app wins."] },
      { heading: "What about fixmyspeakers.com and YouTube tones?", body: ["Browser tools play a fixed tone through the webpage — same single-frequency limit, plus you must keep the tab open with screen on. YouTube 'water removal' videos are uncalibrated and often compressed. A native app holds the tone steady at max output with vibration — measurably stronger."] },
    ],
  },

  "how-to-clean-iphone-speaker-dust": {
    slug: "how-to-clean-iphone-speaker-dust",
    title: "How to Clean iPhone Speaker Dust & Lint (Fix Low Volume)",
    shortTitle: "Clean speaker dust",
    description:
      "iPhone volume low but no water? It's usually dust and pocket lint. Safe dust-cleaning routine with sound vibration — no toothpicks, no compressed air damage.",
    keyword: "how to clean iphone speaker dust",
    readMinutes: 5,
    emoji: "🧹",
    intro: [
      "No water accident, but your iPhone keeps getting quieter? At max volume music sounds thin, calls are hard to hear, and the speaker looks… fuzzy? That's pocket lint, dust, makeup, and skin oil packed into the grille.",
      "The internet will tell you to jam in a toothpick or blast compressed air. Both can kill the mesh. Sound-vibration cleaning does it safely from the inside out. Here's how.",
    ],
    steps: [
      { title: "Inspect + dry brush", detail: "In bright light, check the bottom speaker slots and earpiece slit. Use a clean, dry soft-bristle brush (or new soft toothbrush) with light outward strokes. No liquids, no sharp tools." },
      { title: "Vibration cleaning cycle", detail: "Max volume, speaker down. Run a dust/vibration cleaning sweep 1–2 minutes — the rapid air pulses loosen packed lint that brushes can't reach. Wipe the grille after." },
      { title: "Test the difference", detail: "Play the same song snippet at the same volume before/after. Check voice clarity on a call. Low-end back + treble crisp = done. Still dull on one side? One slot may be fully impacted — repeat tomorrow." },
    ],
    waterdrop: [
      { title: "Run the dust program", detail: "WaterDrop's frequencies aren't just for water — the vibration modes shake loose lint and grit from the inside, where brushes can't reach." },
      { title: "Confirm with speaker tests", detail: "The 15+ sound tests sweep bass through treble so you hear exactly which range was blocked. Re-test monthly as maintenance." },
      { title: "Make it a habit", detail: "Pocket-carriers: one 60-second maintenance run a month keeps volume from slowly dying. Way cheaper than a speaker replacement." },
    ],
    tips: [
      "Never use needles, SIM pins, or toothpicks — one poke tears the mesh permanently.",
      "Compressed air drives dust DEEPER and can rupture seals. Avoid it.",
      "Sticky tack / putty works for surface lint but not impacted grime — pair it with vibration.",
      "A 'volume low after screen protector install' is usually a covered earpiece — check alignment first.",
    ],
    faqs: [
      { q: "Why is my iPhone speaker suddenly quiet with no water damage?", a: "99% of the time: clogged grille. Lint + oil builds invisibly for months until one day highs vanish. Cleaning restores it instantly — no repair needed." },
      { q: "Can I clean my iPhone speaker with alcohol?", a: "A barely-damp lint-free cloth on the OUTSIDE only. Never drip liquid into the slots — you'll trade dust for water damage." },
      { q: "How often should I clean my iPhone speaker?", a: "Pocket/bag carriers: quick brush monthly + 60-second vibration clean. Construction, beach, gym-goers: bi-weekly. Takes a minute." },
    ],
    sections: [
      { heading: "Signs it's dust, not damage", body: ["Gradual volume loss over weeks, muffled highs but bass okay, visible lint in slots, one side quieter, better after brushing. Sudden total silence, rattling, or distortion at LOW volume = possible blown driver — cleaning won't fix that."] },
      { heading: "The maintenance minute", body: ["Brush 20 seconds, vibration run 60 seconds, sound test 20 seconds. Done. Put a monthly reminder on. Speakers are like teeth — a minute of prevention beats a painful repair."] },
    ],
  },

  "iphone-earpiece-low-volume": {
    slug: "iphone-earpiece-low-volume",
    title: "iPhone Earpiece Low Volume During Calls? Fix It",
    shortTitle: "Earpiece low volume",
    description:
      "Can't hear calls unless on speaker? The earpiece mesh clogs fast. Diagnose in 30 seconds and run the WaterDrop earpiece program + sound tests to restore call clarity.",
    keyword: "iphone earpiece low volume during calls",
    readMinutes: 5,
    emoji: "📞",
    intro: [
      "Speakerphone is loud, but holding the phone to your ear you can barely hear? That's the classic clogged-earpiece pattern. The earpiece slit is tiny, right where skin oil, makeup, and pocket lint collect.",
      "Before you book a repair, run this 30-second diagnosis + earpiece cleaning. Most 'quiet earpiece' cases are a 2-minute fix.",
    ],
    steps: [
      { title: "30-second diagnosis", detail: "Call voicemail. Toggle speakerphone: loud on speaker + quiet on earpiece = clogged earpiece mesh (good news). Quiet on BOTH = volume limit, Bluetooth routing, or iOS issue — check Settings > Sounds and disconnect Bluetooth first." },
      { title: "Clean the slit safely", detail: "Dry soft brush outward across the earpiece slit. Check for screen-protector overlap covering it — misaligned protectors mute calls constantly." },
      { title: "Run earpiece frequencies", detail: "Max call volume, run an earpiece-specific sweep (higher, focused pattern — NOT the big bottom-speaker blast). Retest the same voicemail at the same volume." },
    ],
    waterdrop: [
      { title: "Use Earpiece mode — added in v1.1.3", detail: "WaterDrop added a dedicated earpiece program because the main-speaker tone is wrong for the tiny call speaker. Pick Earpiece, run 1–2 cycles." },
      { title: "Voice-range sound tests", detail: "Run the voice/midrange tests to check call clarity specifically — music bass tests won't tell you about call audio." },
      { title: "dB check for proof", detail: "Hold the meter the same distance during the same test tone before/after. A 3–6dB jump = clearly audible fix." },
    ],
    tips: [
      "Check Settings > Accessibility > Audio/Visual > Phone Noise Cancellation — try toggling it.",
      "Makeup wearers: the earpiece clogs 3× faster. Weekly brush.",
      "After swimming with the phone, run BOTH speaker and earpiece programs — water hits both.",
      "Still quiet after cleaning + no blockage visible? Try Settings > General > Reset > Reset All Settings (keeps data) — rare audio-routing bugs live there.",
    ],
    faqs: [
      { q: "Why can I hear on speaker but not earpiece?", a: "Different speakers. Speakerphone uses the loud bottom speaker; calls to your ear use the tiny earpiece. The earpiece mesh clogs first because it's small and pressed to your skin." },
      { q: "Will water eject fix my earpiece?", a: "If the cause is water or dust in the mesh — yes, with an earpiece-specific frequency. If the earpiece is dead silent (zero sound), that's hardware — see Apple." },
      { q: "Is my earpiece broken or just dirty?", a: "Dirty: gradual fade, muffled but present, visible grime, better after cleaning. Broken: sudden silence, crackling at all volumes, no change after cleaning." },
    ],
    sections: [
      { heading: "The screen-protector trap", body: ["A huge share of 'earpiece low volume' reports trace to a slightly shifted tempered-glass protector covering half the slit. Look closely — if the cutout doesn't perfectly clear the earpiece, reseat or replace the protector before anything else."] },
      { heading: "Call settings that fake a hardware fault", body: ["Bluetooth still connected to car/AirPods routes call audio away. Silent unknown callers, Hearing-aid compatibility toggles, and volume limits also mimic earpiece failure. Disconnect Bluetooth and max the IN-CALL volume (buttons only adjust call volume DURING a call) before concluding it's clogged."] },
    ],
  },

  "decibel-meter-speaker-test": {
    slug: "decibel-meter-speaker-test",
    title: "Decibel Meter & Speaker Test: Prove Your Speaker Is Fixed",
    shortTitle: "Test your speaker",
    description:
      "How to use a decibel meter and 15+ sound tests to check before/after speaker cleaning — verify the water eject worked instead of guessing.",
    keyword: "decibel meter speaker test",
    readMinutes: 5,
    emoji: "📊",
    intro: [
      "You ran water eject. It 'sounds better'… or does it? Ears lie — especially when you WANT the fix to work. That's why WaterDrop bundles a free decibel meter and 15+ sound tests.",
      "This guide shows the 3-minute before/after protocol that proves improvement with numbers, not vibes.",
    ],
    steps: [
      { title: "Baseline: same tone, same distance", detail: "Quiet room. Phone on a table, meter device 30cm away. Play test tone #1 at 80% volume, note the dB reading + how it sounds (tinny? rattly? dull?). Screenshot it." },
      { title: "Clean", detail: "Run the appropriate water-eject or dust program (speaker / earpiece / AirPods). Wipe, rest 1 minute." },
      { title: "Re-test identically", detail: "Same tone, same volume, same 30cm distance. Compare numbers. +3dB = noticeably louder (double the acoustic power). Clearer highs on the sweep = mesh unblocked. Repeat across bass/mid/treble tests." },
    ],
    waterdrop: [
      { title: "Free dB meter included (v1.3.1+)", detail: "Apple's App Store notes confirm: decibel metering is now a free feature — no paywall to verify your fix. Great visual design, per the listing." },
      { title: "15+ sound tests built in", detail: "Sine sweeps, bass, treble, voice range, left/right balance — run the full battery after any water or dust event instead of hunting YouTube test videos." },
      { title: "Troubleshoot like a tech", detail: "Rattle only on bass = loose debris/case. Dead treble = clogged mesh. One side quiet = single-slot blockage. The tests isolate it in seconds." },
    ],
    tips: [
      "Test in the SAME room position — moving 10cm changes dB readings a lot.",
      "Use identical volume both times or the numbers mean nothing.",
      "Normal chat ~60dB, max-volume phone speaker ~85–95dB at 30cm. Way below that = still blocked.",
      "dB meters measure loudness, not clarity — pair numbers with a treble sweep listen.",
    ],
    faqs: [
      { q: "What dB should my iPhone speaker hit?", a: "Roughly 85–95dB at 30cm on max volume for a clean modern iPhone (varies by model and tone). What matters is YOUR before/after delta, not the absolute number — same setup, same tone." },
      { q: "Are phone decibel meters accurate?", a: "Good enough for before/after comparisons (±2–3dB). They're not calibrated lab gear, but they reliably show whether cleaning made you louder. Keep distance and environment identical." },
      { q: "Which test tone finds water damage?", a: "A slow sine sweep from low to high. Water-blocked mesh kills highs first — you'll hear dropouts or dullness in the upper third. After ejection, the sweep should sound smooth throughout." },
    ],
    sections: [
      { heading: "The 3-minute proof protocol", body: ["Pick one voice-range tone + one full sweep. Record dB for each before cleaning. Run ejection. Re-record. Log: dB before → after, plus one-line notes ('treble back', 'left slot still dull'). Two cycles of this beats ten random blasts — you stop when numbers plateau."] },
      { heading: "Beyond water: use tests as early warning", body: ["Run the battery monthly. Slowly falling treble dB = dust building up — clean before it becomes 'suddenly quiet'. Catching it early is a 60-second job; late-stage impaction takes multiple sessions."] },
    ],
  },

  "water-eject-not-working": {
    slug: "water-eject-not-working",
    title: "Water Eject Not Working? 9 Fixes That Actually Work (2026)",
    shortTitle: "Water eject not working",
    description:
      "Water eject shortcut, Siri, or app doing nothing? The 9 real reasons it fails — Bluetooth hijack, volume, silent mode — and how to fix each in order.",
    keyword: "water eject not working",
    readMinutes: 7,
    emoji: "🔧",
    intro: [
      "You ran a water eject — shortcut, Siri, website, or app — and nothing happened. No vibration, no improvement, or no sound at all. Before you conclude water eject is a myth: in almost every case the tone never actually reached the speaker correctly. The method is proven (Apple Watch uses the same physics, and independent teardowns show water visibly leaving the grille) — the setup is what fails.",
      "Work through these 9 fixes in order. Each takes under a minute, and most people find their problem by step 3. Test after every step: play the same song at the same volume and listen for change, or run a quick left/right speaker test to check objectively.",
    ],
    steps: [
      { title: "Fix 1: Bluetooth stole the sound (most common)", detail: "If AirPods, a car, a watch, or a Bluetooth speaker is connected, the tone plays THERE — not from the phone speaker. Go to Settings > Bluetooth and disconnect everything, or toggle Bluetooth off entirely. Re-run the eject. This alone fixes the majority of 'not working' reports." },
      { title: "Fix 2: Volume isn't actually at max", detail: "Ejection needs full diaphragm movement, which needs full volume. Press volume-up until the on-screen slider is maxed — some shortcuts set 100% themselves, but websites can't. If you use the side buttons, confirm in Control Center that media volume (not ringer) is maxed." },
      { title: "Fix 3: Silent switch is on (browser tools)", detail: "On iPhone, the silent switch can mute web audio. If you're using a website tone and hear nothing, flip the silent switch OFF and try again. Apps and shortcuts are usually unaffected, which is one reason they fail less often." },
      { title: "Fix 4: You're ejecting the wrong speaker", detail: "iPhones have two speakers: bottom grille + earpiece. If music sounds fine but calls are muffled, the bottom-speaker tone won't help — you need the earpiece program. Conversely, a tone playing only through the earpiece won't fix a muffled loudspeaker. Match the mode to the symptom." },
      { title: "Fix 5: The shortcut itself is broken", detail: "Shared Water Eject shortcuts break across iOS updates and vary wildly in quality. Open the Shortcuts app, tap the shortcut's ••• and read its actions: it should set volume to 100% and play a low tone — anything asking for contacts, location, or URLs is a red flag. Re-download from a known source (RoutineHub, ShortcutsGallery), or skip shortcuts entirely and use a browser tool or app." },
      { title: "Fix 6: Siri won't run it", detail: "'Hey Siri, water eject' fails when Siri mishears the shortcut name, the shortcut isn't synced, or Siri can't run it from a locked phone. Rename the shortcut to something unmistakable ('Eject Water Now'), run it once manually from the Shortcuts app, and allow 'Allow When Locked' in the shortcut's settings." },
      { title: "Fix 7: The case is eating the vibration", detail: "Thick, waterproof, or loose cases dampen the exact vibration that does the work — and a rattling case fakes 'distortion' that isn't the speaker. Pop the case off, re-run, and compare. If the 'damage' disappears, it was the case all along." },
      { title: "Fix 8: It's dust or residue, not water", detail: "Ejection moves loose water brilliantly and packed lint barely at all. If sound faded gradually over months (no splash), or pool/salt water dried in the mesh, run a dust-cleaning cycle instead: alternating high-frequency sweeps with the grille down, plus a soft dry brush. Mineral crust sometimes needs 2–3 sessions across days." },
      { title: "Fix 9: Accept it might be hardware", detail: "Stop and get service if: no sound at all (check mute + Bluetooth + balance first), distortion at LOW volume that never changes, rattling after a drop, or zero improvement after proper ejection plus full drying. Sound can't fix a torn driver, corroded pins, or a dead amp — more cycles just waste your time." },
    ],
    waterdrop: [
      { title: "The app sidesteps most of these failures", detail: "WaterDrop's guided routine checks output routing, uses per-speaker programs (main, earpiece, AirPods), and runs alternating frequencies with vibration — no shortcut maintenance, no silent-switch surprises." },
      { title: "Prove each fix with tests, not hope", detail: "After every fix above, run the same 1kHz tone and a left/right check. The free dB meter shows whether anything actually changed — the number doesn't lie about a Bluetooth hijack." },
      { title: "When to stop troubleshooting", detail: "If proper ejection at max volume, correct speaker, no case, plus overnight drying changes nothing, the app will tell you it's likely hardware. That's a useful answer too — it saves you days of retrying." },
    ],
    tips: [
      "Always test with the SAME song at the SAME volume — memory lies about 'slightly better'.",
      "Disconnect Bluetooth before every session, not just the first — phones reconnect silently.",
      "One quiet side? Check Settings > Accessibility > Audio Balance before blaming water.",
      "Re-download shared shortcuts after major iOS updates — they rot.",
      "Film the grille in slow-mo during ejection: seeing droplets (or not) tells you instantly whether sound is reaching the mesh.",
    ],
    faqs: [
      { q: "Why is my water eject not working?", a: "Almost always a routing problem: Bluetooth sent the tone to earbuds/car instead of the phone speaker, volume wasn't maxed, or silent mode muted a browser tool. Disconnect Bluetooth, max the volume, flip silent off, and re-run — that resolves most cases." },
      { q: "Why is Siri water eject not working?", a: "Siri fails on shortcut names it mishears or shortcuts not synced to the device. Rename it to something distinct, run it once manually from Shortcuts, and enable 'Allow When Locked'. If Siri still refuses, run the tone directly — the sound is what matters, not the voice trigger." },
      { q: "Why is the water eject shortcut not showing up?", a: "Either it didn't install (tap Get Shortcut in Safari, then Add Shortcut), it's in a Shortcuts folder, or an iOS update disabled untrusted shortcuts — check Settings > Shortcuts > Allow Untrusted Shortcuts. Re-adding from the source page usually restores it." },
      { q: "No sound plays at all during water eject — what's wrong?", a: "No sound = no output path, not a tone problem. Check silent switch (browser tools), Bluetooth connections, volume slider, and that the app/shortcut has no mute toggle of its own. If music apps also produce nothing, it's a system audio issue — restart the phone." },
      { q: "Water eject works on my earpiece but not the speaker?", a: "Those are separate drivers needing separate programs. A shortcut that only targets the main speaker won't fix call muffling and vice versa. Use an earpiece-specific mode for calls, main-speaker mode for music — or an app with both." },
    ],
    sections: [
      { heading: "The 60-second diagnosis that saves an hour", body: ["Play any song. Loudspeaker muffled but earpiece calls fine? Bottom speaker problem. Calls muffled but music fine? Earpiece problem. Both fine but a shortcut 'does nothing'? Output routing problem — the tone went somewhere else. Both bad after a dunk plus drying? Run proper ejection (this guide's steps 1–4) before concluding anything. This two-minute split tells you which of the 9 fixes to start with."] },
      { heading: "Shortcut vs. website vs. app: failure modes compared", body: ["Shortcuts fail from link rot, iOS updates, and permission confusion — powerful when maintained, fragile when not. Websites fail from silent-switch muting and tab throttling, but need no install and never ask for your contacts. Apps fail least (guided routing, no silent-switch issue) but live behind a download. Pick the one you'll actually maintain: for most people that's a bookmarked browser tool plus the app for real emergencies."] },
    ],
  },

  "liquid-detected-iphone": {
    slug: "liquid-detected-iphone",
    title: "Liquid Detected in Lightning / USB-C? Don't Charge — Do This First (2026)",
    shortTitle: "Liquid detected alert",
    description:
      "Seeing 'Liquid Detected'? Unplug now. 30-min to 24-hr drying timetable, when Emergency Override is safe, how to charge with MagSafe tonight, + the dry-but-still-alerting fix.",
    keyword: "liquid detected iphone",
    readMinutes: 7,
    emoji: "🔌",
    intro: [
      "TL;DR: Unplug both ends now. Light splash = 30–60 min airflow, real dunk = 5 hrs minimum, worst case = 24 hrs connector-down with a fan. Charge wirelessly meanwhile — never force Emergency Override overnight. Details below.",
      "Here's the exact protocol: what the different alerts mean, the drying timetable Apple actually specifies (30 minutes vs. 5 hours vs. 24 hours), how to charge in the meantime, when Emergency Override is and isn't safe — and what to do when the port looks bone dry but the warning won't go away.",
    ],
    steps: [
      { title: "Unplug everything, read the exact alert (now)", detail: "Disconnect the cable from BOTH ends — phone and adapter — because liquid on either end triggers it. Note the exact wording: 'Liquid Detected in Lightning Connector' vs 'USB-C', vs the emergency-override screen. Different alerts, slightly different rules. Do not keep retrying the cable every few minutes." },
      { title: "Tap and position (2 minutes)", detail: "Hold the iPhone with the connector facing DOWN and tap it gently against your hand to shake bulk liquid out. Never insert anything — no cotton swabs, toothpicks, or compressed air. Apple explicitly warns all three drive liquid deeper or damage pins." },
      { title: "Dry with airflow: the real timetable", detail: "Set the phone connector-down in a dry room with airflow (a cool fan nearby helps; never heat). Apple says retry after at least 30 minutes — if the alert returns, keep drying up to 24 hours. Apple's separate water-exposure guidance says allow at least 5 hours before charging a phone that was actually submerged. Use the longer clock if it went swimming." },
      { title: "Charge wirelessly while you wait", detail: "A dry-backed iPhone can charge on a Qi/MagSafe pad during the whole drying period — the port stays untouched. Wipe the back dry, skip thick cases, and confirm the charging indicator. This is the correct answer to 'but I need my phone tonight', not Emergency Override." },
      { title: "Isolate cable vs. port (after drying)", detail: "Once everything is dry, test with a different known-good cable. Alert gone? The old cable was the wet/damaged one — retire it. Alert persists across cables? The port has residue or corrosion. Try one more full 24-hour dry; if it still triggers, that's a service visit, not a settings problem." },
      { title: "Emergency Override: the last resort", detail: "Holding the override (dismissing the alert to force charging) is for genuine emergencies — a call you must make — not for overnight charging. Charging through moisture corrodes pins within hours, and the damage shows up days later as intermittent charging. If you override, unplug the moment you can and give the port the full dry period after." },
    ],
    waterdrop: [
      { title: "What the app can and can't do here", detail: "Honest scope: no sound dries a charging port — ejection tones clear speaker meshes, not connectors. While the port dries, use WaterDrop's speaker eject + sound tests to verify the REST of the phone survived the dunk." },
      { title: "Verify the speakers survived the same splash", detail: "The water that hit your port likely hit the speaker mesh too. Run the main-speaker program, then a before/after dB check. If speakers are clear and only the port complains, you know exactly which problem remains." },
      { title: "Mic check matters after submersion", detail: "Mics drink water too. Run the free browser mic test — if callers can't hear you after drying, that's a separate rescue (or service) from the port issue." },
    ],
    tips: [
      "Rice is banned by Apple for this — starch dust in the port causes its own failures. Airflow only.",
      "Never heat: hair dryers warp seals and bake minerals onto pins.",
      "Salt/pool water is worse than fresh — rinse isn't possible in a port, so give it the full 24 hours.",
      "A case that traps moisture around the port turns 30 minutes into all day — dry caseless.",
      "Write down when the alert started and what the phone touched — Genius Bar staff use the timeline.",
    ],
    faqs: [
      { q: "My iPhone says liquid detected but it's not wet — why?", a: "Four usual causes: condensation (cold-to-warm transitions, bathrooms, sweat), residue from an older splash, a wet or damaged CABLE rather than the phone, or corrosion already formed on the pins. Dry everything 24 hours, then test with a different known-good cable to isolate phone vs. cable." },
      { q: "How long does it take for liquid detection to go away?", a: "Light splashes: often 30–60 minutes of airflow. Real submersion: up to 24 hours per Apple's guidance, and at least 5 hours before even attempting a cable charge. If the alert persists past 24 dry hours across multiple cables, the port likely needs service." },
      { q: "Is it safe to use Emergency Override to charge?", a: "Only for genuine emergencies, never as routine charging. Forcing current through wet pins corrodes them — damage that appears days later as flaky charging. Use a wireless charger instead whenever possible; it bypasses the port entirely." },
      { q: "Can I use a wireless charger when liquid is detected?", a: "Yes — that's Apple's own recommended workaround. Make sure the back of the phone is dry, remove thick or metal cases, and place it correctly on the pad. The port stays electrically disconnected while wireless charging." },
      { q: "Can I use a hair dryer to dry the charging port?", a: "No. Apple explicitly forbids external heat and compressed air: heat warps water seals and bakes minerals onto pins, air drives liquid deeper. A room-temperature fan blowing past the connector-down phone is the fastest safe method." },
      { q: "Will liquid detected go away on its own?", a: "Yes, once the connector, cable ends, and accessory are genuinely dry — the sensor re-checks every time you plug in. It won't clear on a timer while moisture remains. Persistent alerts after full drying mean residue, a bad cable, or port damage." },
    ],
    sections: [
      { heading: "Which alert you have and what it means", body: ["'Liquid Detected in Lightning Connector' (iPhone XS–14): liquid in the port or on the cable end; charging blocked until dry. 'Liquid Detected in USB-C Connector' (iPhone 15+): same logic, USB-C port. A second screen offering Emergency Override appears on repeat attempts — that's the force-charge path, not a fix. If the alert appears with a specific accessory but not others, the accessory is the wet one."] },
      { heading: "What NOT to do (all from Apple's own guidance)", body: ["No rice — starch particles damage the connector. No external heat or compressed air — drives liquid deeper and warps seals. No cotton swabs, toothpicks, or paper towels inside the port — bent pins are permanent. No repeated plug-in testing every five minutes — each attempt risks arcing across wet pins. And no assuming 'it looks dry': the sensor reads under the pins where eyes can't see."] },
      { heading: "Salt water, pool, and sweat: the residue problem", body: ["Fresh-water splashes evaporate clean. Salt, chlorine, sweat, and sugary drinks leave conductive, corrosive residue after the water itself is gone — which is why 'dry but still alerting' is so common after beach or gym exposure. These cases need the full 24-hour dry plus the cable-isolation test, and corrosion that has already formed won't wash out at home. If a beach-dunked port alerts for days, book service and say 'salt water' upfront — techs triage it differently."] },
    ],
  },

  "3-ways-to-get-water-out-of-airpods": {
    slug: "3-ways-to-get-water-out-of-airpods",
    title: "3 Ways to Get Water Out of AirPods (Safe Method That Saved $250 Pairs)",
    shortTitle: "3 ways to dry AirPods",
    description:
      "Washed, rained on, or sweaty AirPods? The 3 safe ways that actually work — dry-out, AirPods-tuned sound ejection, test-and-wait — with free tools for each step. No rice, no heat.",
    keyword: "ways to get water out of airpods",
    readMinutes: 6,
    emoji: "💦",
    intro: [
      "Rain, sweat, sink, or a full trip through the wash — wet AirPods usually sound muffled, squeaky, or lopsided for a while. The good news: if they still power on and pair, the problem is almost always water sitting on the acoustic mesh, not a dead driver.",
      "You only need three moves, in order: dry everything properly first, then shake the last moisture loose with sound, then test and give them time before you decide anything is broken. Do them in that order — sound on a soaking-wet bud and charging a wet bud are the two mistakes that turn a rescue into a replacement.",
    ],
    steps: [
      { title: "Way 1 — Dry them out properly (10 minutes + overnight)", detail: "Pull AirPods Pro tips off (water hides under the silicone), wipe buds, mesh, vents and charging contacts with a soft dry lint-free cloth, tap each bud mesh-down gently against your hand, then leave buds OUT of the open, upside-down case in airflow overnight. Silica gel nearby helps; rice, hair dryers, radiators and compressed air do not — they add dust, melt seals, or push water deeper." },
      { title: "Way 2 — Shake the rest loose with sound (5 minutes)", detail: "Once surface water is gone, connect the buds, set phone volume to max, and run a fine-speaker water-eject program in 2–3 short cycles, wiping the mesh between runs. Vibration walks droplets out of the tiny mesh that cloths can't reach. Use an AirPods-tuned tone, not a blunt iPhone-speaker blast." },
      { title: "Way 3 — Test, wait, then decide (3 minutes + 24 hours)", detail: "Play the same familiar track to compare left vs. right, run a stereo left/right check and a quick mic/voice check, and note the result. Clearly better but not perfect means dry another night and run one more eject session. Zero sound, no charging, or no pairing after 48 dry hours means book Apple Support instead of running more tones." },
    ],
    waterdrop: [
      { title: "Guided start: Remove Water tool", detail: "Answer device + what happened and get a tuned program picked for you — no guessing which frequency. Start here in your browser if you just want the right run." },
      { title: "Manual control: Water Eject Tones + Tone Generator", detail: "Play 165Hz, 300Hz, or an alternating sweep with a built-in timer, or dial any frequency 20Hz–20kHz yourself. Max volume, buds connected, short cycles, wipe between runs." },
      { title: "Proof it worked: Speaker Test + Mic Test + Decibel Meter", detail: "Score left vs. right separately with stereo and frequency sweeps, check calls with a private mic test, and log a before/after dB number from the same distance. Numbers beat vibes-guessing." },
    ],
    tips: [
      "Keep wet buds OUT of the case until bone dry — wet pins plus charging current corrodes the contacts.",
      "Never charge to test — a dead-feeling bud after a soak is often just a flat battery plus moisture, not a dead bud.",
      "Don't wear buds at max volume during ejection — hold them or set them mesh-down on a cloth.",
      "Sweat and wash detergent leave residue, so plan a second short session after the overnight dry.",
      "Gym pairs: wipe after workouts and run a monthly 60-second maintenance eject.",
    ],
    faqs: [
      { q: "What is the fastest safe way to get water out of AirPods?", a: "Wipe with a lint-free cloth, tap mesh-down, leave out of the case in airflow, then run 2–3 short AirPods-tuned eject cycles at max volume. Most rain or sweat cases clear in one session plus overnight drying." },
      { q: "Can I use rice to dry AirPods?", a: "Skip it. Rice dust settles into the mesh and charging wells. Airflow plus silica gel packets dries faster and cleaner." },
      { q: "Should I put wet AirPods in the charging case?", a: "No — not until fully dry. The case is not water-resistant, it traps moisture against the buds, and wet charging contacts corrode. Dry buds and case separately, case open and upside down." },
      { q: "Why is one AirPod quiet after water?", a: "Water rarely hits both buds evenly. Check balance is centered first, then run extra focused cycles on the quiet bud and compare with a left/right stereo test." },
    ],
    sections: [
      { heading: "Way 1 in detail: the dry-out that saves them", body: ["Pop Pro tips off and dry both halves — the cup under the tip is the most-missed puddle. Wipe the speaker mesh, mic vents, and silver charging contacts. If the case got wet too, dab the wells carefully without pressing the pins, then leave the case open and upside down. Park everything mesh-down in a dry, airy room, lid open. Two hours is the minimum before re-use; a full night is what actually saves washed buds. No heat, no compressed air, no sharp tools."] },
      { heading: "Way 2 in detail: sound ejection without hurting drivers", body: ["Sound works once bulk water is gone. Connect the buds, max the phone volume, disconnect other Bluetooth speakers so audio actually routes to the AirPods, and play an AirPods-tuned sweep — alternating low frequencies with pauses work better than one flat blast. Run a cycle, wipe, repeat 2–3 times. Squealing that fades mid-run is a great sign: that is the mesh clearing and the feedback mics settling. If the tone plays through the phone speaker instead, re-check Bluetooth routing and run it again."] },
      { heading: "Way 3 in detail: prove it and know when to stop", body: ["Test with the same songs at the same volume: one bassy, one vocal, one bright. Then run a left/right balance check to score each bud separately, plus a quick mic check if calls hiss — mic vents dry slower than drivers. Improving day over day means keep drying. Flat silence, rattling at low volume when bone dry, no charge light, or no pairing after 48 dry hours plus proper cycles means hardware, not moisture — take your timeline to Apple and ask about single-bud replacement before buying a whole new pair."] },
    ],
  },

  "how-to-create-water-eject-shortcut": {
    slug: "how-to-create-water-eject-shortcut",
    title: "How to Create a Water Eject Shortcut on iPhone (Step-by-Step)",
    shortTitle: "Create eject shortcut",
    description:
      "Want a Water Eject shortcut on your iPhone? Build it in the Shortcuts app step-by-step — volume, tone, Home Screen + Siri — plus when to skip it and use the app instead.",
    keyword: "how to create water eject shortcut",
    readMinutes: 6,
    emoji: "🛠️",
    intro: [
      "A Water Eject shortcut is just an iPhone Shortcut that sets your volume to max and plays a low ejection tone through the speaker. It costs nothing, lives in the Shortcuts app, and can run from Siri or a Home Screen button — handy for a light splash.",
      "Two honest caveats before you build: the Shortcuts app cannot synthesize a custom tone by itself, so a fully manual build is always a simple single-tone version. And shortcuts break more often than apps — iOS updates, Bluetooth routing, and copycat links are the usual culprits. This guide gives you both paths: the 2-minute trusted install and the manual build, then the setup that makes either one actually work.",
    ],
    steps: [
      { title: "Open Shortcuts and start fresh", detail: "Open Apple's Shortcuts app (install it from the App Store if you deleted it). Tap the + button to create a new shortcut and rename it something unmistakable like Water Eject Now — Siri mishears generic names constantly." },
      { title: "Add Set Volume to 100%", detail: "Tap Add Action, search Volume, and add Set Volume to 100%. This is the step most broken shortcuts skip — without it the tone plays quietly and moves no water. Keep Show Volume off so it runs cleanly." },
      { title: "Add the tone (pick your path)", detail: "Easy path: install a well-known Water Eject shortcut from a trusted gallery like RoutineHub or ShortcutsGallery in Safari, tap Add Shortcut, and skip to step 4. Manual path: download a 165Hz ejection tone audio file, then Add Action > Play Sound and pick that file, followed by Repeat 3 times. Manual builds only play one fixed tone — fine for light splashes, weaker on soaked speakers." },
      { title: "Put it where you can reach it", detail: "Tap the info button, choose Add to Home Screen for a one-tap button, and turn on Show in Share Sheet. Then say the exact name to Siri once (Hey Siri, Water Eject Now) and allow Run When Locked when prompted — otherwise Siri refuses from a locked phone." },
      { title: "Run it the right way", detail: "Disconnect Bluetooth so sound comes from the phone speaker, turn Silent off, lay the phone speaker-down on a cloth, run the shortcut, wipe the grille, and repeat 2–3 times. Test with the same song before and after — or run a left/right speaker test to check objectively." },
    ],
    waterdrop: [
      { title: "When the shortcut is enough", detail: "Light rain or a small splash on the main speaker, cleared in 1–2 runs — keep the shortcut and move on. That is exactly what single-tone shortcuts are good at." },
      { title: "When the app wins", detail: "AirPods, earpiece calls, dust, pool or wash residue, or muffle that keeps coming back need alternating frequencies with vibration, per-speaker programs, and before/after tests. The free WaterDrop program covers all three in one tap." },
      { title: "No setup option", detail: "Do not want to maintain a shortcut through every iOS update? The guided water-removal tool below picks the right program for your device with no install, and the free tone player gives you 165Hz, 300Hz, and alternating sweeps on demand." },
    ],
    tips: [
      "Only install shortcuts from links you trust — deny any shortcut that asks for website, contacts, or location access.",
      "If Siri says it can't find the shortcut, rename it to something distinct and run it once manually from the Shortcuts app first.",
      "After every major iOS update, re-check Settings > Shortcuts > Allow Untrusted Shortcuts and re-run the shortcut once.",
      "No sound at all usually means Bluetooth stole the audio — disconnect earbuds, cars, and watches, then retry.",
      "Film the grille in slow motion during ejection: visible droplets mean sound is reaching the mesh.",
    ],
    faqs: [
      { q: "How do I add the Water Eject shortcut to my Home Screen?", a: "Open the shortcut's details, tap Add to Home Screen, pick an icon, and tap Add. You get a one-tap button that runs the eject without opening the Shortcuts app." },
      { q: "Why is my Water Eject shortcut so quiet?", a: "Volume capped, Silent switch on, or Bluetooth routing the tone to earbuds instead of the phone speaker. Max the volume in the shortcut itself, disconnect Bluetooth, flip Silent off, and re-run." },
      { q: "Why won't Siri run my Water Eject shortcut?", a: "Siri fails on names it mishears or shortcuts not synced. Use a distinct name, run it once manually, and enable Allow When Locked plus Show in Share Sheet." },
      { q: "Is the Water Eject shortcut safe?", a: "A genuine shortcut only sets volume and plays a tone — safe. But copycat links exist. Install from known galleries only, deny website-access prompts, and never pay for a shortcut — real eject apps live on the App Store." },
    ],
    sections: [
      { heading: "Trusted install vs. manual build", body: ["Trusted install takes two minutes: open the gallery link in Safari, tap Get Shortcut, tap Add Shortcut, done. You get the community-maintained version with volume handling built in. Manual build takes longer and only produces a single fixed tone: Set Volume to 100%, Play Sound with a downloaded 165Hz file, Repeat. Pick trusted install unless you specifically want a shortcut you built yourself."] },
      { heading: "Siri + Home Screen setup that sticks", body: ["Name it distinctly (Water Eject Now beats Water Eject), run it once by tapping it inside Shortcuts, then add the Home Screen button and the Siri phrase. In the shortcut's settings enable Show in Share Sheet and Allow When Locked. If it vanishes after an update, re-add from the same source page rather than debugging the old copy."] },
      { heading: "When to skip the shortcut entirely", body: ["AirPods or earpiece muffle, dust-clogged mesh, pool or detergent residue, or a shortcut that changed nothing after proper runs — all point past single-tone shortcuts. Run the guided water-removal tool below (no setup, tailored program per device) or grab the free app for alternating frequencies with vibration plus a decibel meter and 15+ tests to prove the fix."] },
    ],
  },
};
