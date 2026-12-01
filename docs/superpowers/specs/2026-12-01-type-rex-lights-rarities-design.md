# Type Rex: dynamic lighting, more rarities, harder drops

Jay (1 Dec 2026): "Add a dynamic lighting system. Add more rarities and visual effects. Make them harder to achieve."

## Intent
Make races look like a night drive through the neon city, and make the rare finds feel genuinely rare, with a show to match when one lands. LP should feel the jump from Legendary to the new tiers.

## Approaches
1. Real light pass on the race canvas (chosen): darkness layer with lights cut out of it, then coloured light added on top. Cars sit in the dark unless something lights them.
2. Glow sprites only (shadowBlur halos on cars): cheap, but nothing is lit, so it does not read as lighting.
3. WebGL shader lighting: best looking, but a rewrite of the renderer and risky on school Chromebooks.

## Lighting (new lp/type-rex/light.js, TypeRexLight)
- ambient(prog): dusk to night across the race (0.28 to 0.62 darkness), so the finish is the darkest, most dramatic stretch.
- lamps(W, scroll): pink and cyan streetlamps scroll past and light pools on the road.
- build(scene): lights for every car (headlight cone, underglow pool), LP's own key light so he is always visible, the boss's gold pulse, a nitro flash, a streak glow, the finish line pulse in the final 10%, and his trail's colour.
- render(ctx, W, H, lights, dark): darkness layer with lights cut out (destination-out), then a coloured additive pass.
- Emissive bits are drawn after the light pass: trails, sparks, track neon edges.
- LP's underglow takes the colour of the rarest item he has equipped.
- Safety: no strobing. The finish pulse is under 1.5 Hz and the nitro flash is a single fade.
- The sky darkens with the race: the sun sinks, more windows light up.

## Rarities (loot.js)
Nine tiers. Odds: Common 60, Rare 27, Epic 9.5, Legendary 2.8, Mythic 0.6, Exotic 0.08, Cosmic 0.015, Meteor 0.004, Extinct 0.001 (1 in 100,000).
Harder:
- Drops need 92% (was 90%).
- Accuracy caps the best possible drop: 92% up to Legendary, 96% up to Exotic, 99% unlocks Cosmic and Meteor; Extinct also needs a race win.
- A roll above his cap comes down to the cap, and the result says what it nearly was ("That was nearly Cosmic").
- Pity: the 61st drop without a Legendary (was 41st).
- Garage hints show odds as "1 in N" for anything under 1%.
New items: Cosmic (Nebula wrap, Black Hole trail, Astro Helmet drip), Meteor (Fireball car, Lava Flow wrap, Meteor Shower trail), Extinct (Amber wrap, Extinction Event trail, Fossil Crown drip).

## Visual effects
- A.rarityFx(c, w, h, rarity): a background per tier for reveals and garage cards: Legendary god rays, Mythic shockwave rings, Exotic spectrum rays, Cosmic warp starfield and nebula, Meteor falling fireballs and embers, Extinct ash, amber glow and cracks.
- Reveal: the crate glow climbs tier by tier up to the rolled one, then bursts. Cosmic and above take over the screen briefly with the tier name stamped huge (one word, little reading).
- Garage: owned Legendary and above animate.
- Race: Cosmic and above give LP's car an aura (stars, embers or ash).

## Left to the builder
Exact art for the new items, particle counts, timings.
