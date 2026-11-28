# E01 environments: Midjourney reference prompts

One prompt library for the 13 E01 sets, written so the images you bring back can be modelled from.
Each set has: what the texts say, what is a film choice, and the prompts.

## How to use

1. Run the prompts for one set. Pick the best 1-2 images per prompt.
2. Save them to `FILM/E01/env/EN-xx/reference/` named with the prompt id, e.g. `EN-01_P03_v1.png`.
3. Once one key image per set is approved, add it as a style reference (`--sref <image url>`) to every
   other prompt of that set, so all pieces share one look.
4. Hand me the folder. Type **B** images (callouts) are what I model from; **A** sets mood and light;
   **C** feeds surfacing.

Parameters used: `--ar` (aspect), `--style raw` (less house style, more literal), `--s` (stylize; low
for callouts), `--no` (negatives). They work in current Midjourney versions; check the current docs
if one is refused.

## Why the prompts are built this way

- **Text before style.** Midjourney weights early words most. Each prompt opens with the subject,
  then the concrete facts the source text gives (a four-tusked white elephant, trees inside the hall,
  reddish-pink leaves), then the design tradition, materials, light, camera, and parameters last.
- **Nouns, not praise.** "Divine" and "majestic" give generic fantasy. The texts give concrete
  things (crystal pillars, gold furniture, lotus pools, celestial trees); the prompts use those.
- **Name the building tradition, not the myth.** Midjourney does not know what Sudharma looks like,
  so naming the text does little. Naming real traditions (Vijayanagara mandapa, Hoysala pillars,
  Ajanta murals, Pahari miniatures, Kerala teak palaces) steers it into the right architecture.
  Only historical traditions and public-domain painters are named, never living artists.
- **The brief's "avoid" list goes in `--no`.** Greek and Roman orders, Mughal domes, Gothic arches,
  neon glow, palm resorts: the same exclusions as each set's spec.
- **Three image types per asset.**
  - **A, key view:** mood, scale and light, with figures for scale.
  - **B, callout:** orthographic front/side, neutral grey ground, even light, no figures. This is the
    modelling reference.
  - **C, detail:** a material close-up for surfacing.
- **States swap one block only.** Radiant/drained, churning/poisoned and so on reuse the same prompt
  with the state words changed, so the images differ only where the story changes.
- **Story law.** No prompt asks for Krishna or Vishnu as a figure. Where he is present, the prompt
  asks for light, a garland, a chariot or an empty space, and `--no` carries "deity figure, blue-skinned
  figure".
- **Honesty about sources.** Each set separates *text says* from *film choice*, so you know which
  parts you can change without breaking the mythology.

---

## EN-01 Amaravati court: Indra's assembly hall (Sudharma)

**Text says.**
- Mahabharata, Sabha Parva 7: the hall is "full of lustre", "possessed of the splendour of the sun",
  built by Indra himself, 150 x 100 yojanas and 5 high, "furnished with rooms and seats and adorned with
  celestial trees". Indra sits there with Sachi, in white with many-coloured garlands. This text calls
  it Pushkaramalini.
- Puranic accounts: Amaravati built by Vishvakarma, diamond pillars, gold furniture; Nandana garden
  and the Kalpavriksha nearby.
- Mahabharata, Vana Parva 42: white four-tusked Airavata at the gates.
- Vishnu Purana 1.9: Durvasa throws the garland to Indra on Airavata; it is set on the elephant's brow
  and cast down; Indra's dominion is cursed to fall the same way.

**Film choice.** The double colonnade, temple-hall style, lotus pools, the 64 x 90 m plan, and setting
the garland scene inside the court. In the Vishnu Purana it happens on Indra's way, in the Padma
Purana on the way to Nandana; the court comes from later retellings. Prompt 1c gives the road version
if you pick that.

```
EN-01 P01 A radiant: a vast open-sided celestial assembly hall in heaven, long processional aisle of polished white marble with a gold inlay band, double rows of crystal pillars banded in gold under carved stone brackets, flowering celestial trees growing between the pillars, lotus pools beside the aisle, a stepped dais with a gold canopied throne for two at the far end, light seeming to come from the pillars themselves, tiny white four-tusked elephant walking the aisle for scale, Vijayanagara mandapa architecture, Hampi Vittala pillar rhythm, colour of Raja Ravi Varma, cinematic wide, volumetric haze --ar 21:9 --style raw --no greek columns, roman arches, domes, gothic, neon, sci-fi
```
```
EN-01 P02 A drained: the same vast celestial assembly hall after a curse, crystal pillars clouded milky and cracked, gold turned to dull lead grey, lotus pools low and dark with closed lotuses, celestial trees bare, garlands wilted, one crushed flower garland lying alone on the marble aisle, flat grey overcast light through the open sides, long shadows, abandoned and silent, Vijayanagara mandapa architecture --ar 21:9 --style raw --no greek columns, roman arches, domes, gothic, people, neon
```
```
EN-01 P03 A road version (Vishnu / Padma Purana): a white four-tusked elephant in procession on a celestial road toward a flowering garden of wish-fulfilling trees, a gold howdah, attendant gods with parasols and chamaras, a crushed marigold and lotus garland on the stone road in front of the elephant, golden heavenly city towers in haze behind, Pahari miniature composition, cinematic --ar 21:9 --style raw --no greek columns, domes, neon
```
```
EN-01 P04 B inner pillar callout: orthographic front and side elevation of an Indian temple pillar for a celestial hall, square moulded base, octagonal lower shaft, sixteen-sided upper shaft of clear crystal with three gold bands, cushion-shaped kumbha capital, square abacus, four-way flower bracket with hanging lotus buds, Hoysala and Vijayanagara detailing, model reference sheet, neutral grey background, even studio light, no perspective --ar 3:4 --style raw --s 50 --no people, greek, corinthian, ionic, doric
```
```
EN-01 P05 B outer pillar with yali callout: orthographic front and side elevation of a tall carved stone temple pillar with a rearing yali bracket, a mythical lion-elephant creature on its hind legs with curled tail and open jaws springing from the pillar, Vijayanagara Hampi style, clean silhouette, model reference sheet, neutral grey background, even light --ar 3:4 --style raw --s 50 --no people, greek, gargoyle, dragon
```
```
EN-01 P06 C yali detail: close-up of a carved stone yali bracket head, lion face with elephant trunk curl, rolling eyes, carved mane, weathered granite with traces of gold leaf, raking light, sculpture photography --ar 1:1 --style raw --no dragon, gargoyle
```
```
EN-01 P07 B ceiling bay callout: worm's-eye orthographic view of a corbelled Indian temple ceiling bay, square frames stepping inward rotated 45 degrees each tier, closed by a carved hanging lotus medallion with three rings of petals, Hoysala lathe-turned detail, model reference, neutral light --ar 1:1 --style raw --s 50 --no dome, vault, gothic, people
```
```
EN-01 P08 B beam and cornice callout: orthographic front and section of a temple lintel beam with a curved kapota cornice and a row of small horseshoe kudu arches, Dravidian mandapa detail, model reference sheet, neutral grey background --ar 16:9 --style raw --s 50 --no greek entablature, triglyph, dentil
```
```
EN-01 P09 B torana callout: orthographic front elevation of a monumental Indian torana gateway, two tall carved posts, a curved arched beam with makara (crocodile-elephant) terminals at both ends, opening 8 m wide and 6.5 m high for an elephant with rider, Sanchi and Vijayanagara references, model reference sheet --ar 4:3 --style raw --s 50 --no roman arch, triumphal arch, gothic, people
```
```
EN-01 P10 B throne and canopy callout: orthographic front and side of a gold throne for two under a four-pillared canopy with a stepped pyramidal roof and kalasha finial, lion-foot legs, silk cushions, Indian royal throne, model reference sheet, neutral background --ar 3:4 --style raw --s 50 --no european throne, dome, people
```
```
EN-01 P11 A/B relief back screen: a 60 m long carved gold and crystal relief wall behind a throne, framed panels of gods in procession, Hoysala relief density, frontal orthographic view, even light --ar 21:9 --style raw --no greek frieze, roman, people in front
```
```
EN-01 P12 B lotus pool and fountain: orthographic plan and section of an Indian stepped lotus pool (pushkarini) with carved stone coping, a round lotus-basin fountain, lotus pads and buds, Hampi stepped tank reference --ar 1:1 --style raw --s 50 --no greek fountain, statue, people
```
```
EN-01 P13 C floor inlay: top-down view of polished white marble floor with a gold inlay band of repeating lotus lozenges and chevrons, pietra dura technique, even light, texture reference --ar 1:1 --style raw --no people, perspective
```
```
EN-01 P14 C garland fresh and fallen: two studies side by side, a fresh garland of marigold, lotus and jasmine strung on thread, and the same garland crushed and broken lying on white marble, macro photography, soft light --ar 16:9 --style raw --no people, plastic
```
```
EN-01 P15 B kalpavriksha tree: orthographic studies of a wish-fulfilling celestial tree in a carved stone planter, broad dome canopy, hanging garland-like streamers and jewel fruits, Indian miniature painting form translated to a 3D tree reference, neutral background --ar 3:4 --style raw --s 75 --no christmas tree, bonsai
```
```
EN-01 P16 B deepa stambha: orthographic front of a South Indian brass lamp pillar, tiers of oil-lamp rings tapering upward, carved base, model reference sheet --ar 2:3 --style raw --s 50 --no candles, electric light
```

---

## EN-02 Heaven battlefield

**Text says.** Vishnu Purana 1.9 and later retellings: after the curse, Indra and the devas lose
strength and lustre and are defeated by the daityas.

**Film choice.** Dusk plains, colour draining out during the scene, the chariot crash, the retreat ridge.

```
EN-02 P01 A: a vast dusk plain in heaven, a thin line of armoured gods in pale gold losing colour to grey, facing a huge asura host in vivid deep red and black with tall banners, dust in low sun, a ridge behind the gods, Razmnama battle painting composition, cinematic wide --ar 21:9 --style raw --no green fields, modern weapons, guns, tanks
```
```
EN-02 P02 B asura war chariot callout: orthographic side and front of an ancient Indian war chariot for an asura lord, two large spoked wheels, high bronze-plated body with demon-face bosses, tall dhvaja standard, model reference sheet --ar 16:9 --style raw --s 50 --no roman chariot, greek, modern
```
```
EN-02 P03 B war standards: orthographic sheet of ancient Indian war banners (dhvaja), deva banners in faded gold with sun and thunderbolt emblems, asura banners in deep red with serpent and boar emblems, poles with tassels, model reference --ar 16:9 --style raw --s 50 --no medieval european flags, heraldry
```

---

## EN-03 Ridge path into the mist

**Text says.** The defeated gods leave and seek help (Vishnu Purana 1.9 sends them to Brahma).

**Film choice.** The grey ridge path, the mist, and dead Amaravati on the heights.

```
EN-03 P01 A: a long grey procession of defeated gods walking down a winding ridge path into layered valley mist, a dead colourless celestial city of pillared halls and stepped towers on the heights behind them, shan shui ink-painting mist layers, cinematic --ar 21:9 --style raw --no sunlight, bright colour, castle, cathedral
```
```
EN-03 P02 B distant Amaravati silhouette: frontal orthographic silhouette study of a celestial city on a mountain ridge, rows of pillared mandapas, gopuram-like stepped towers, long colonnades, grey on grey, matte painting reference --ar 21:9 --style raw --s 50 --no castle, cathedral, dome, skyscraper
```

---

## EN-04 Ocean of Milk shore

**Text says.** Mahabharata, Adi Parva 18:
- The gods come to the shore of the Ocean and ask to churn it.
- Mandara is the staff and Vasuki the cord; the Asuras hold the hood and the gods the tail.
- Black vapours with flames pour from Vasuki's mouth and turn into clouds with lightning.
- Flowers fall from the trees on the whirling Mandara.
- Sea creatures are crushed, and the milky water turns to clarified butter.
- Shiva swallows the poison.

**Film choice.**
- The white sand and the 400 m hero strip.
- Five looks: still glass, churning, poisoned black, clean white, sapphire dawn.
- The fisher child's tideline.

```
EN-04 P01 A still glass: an infinite flat white shore beside a perfectly still ocean of milk with no visible horizon, sky and sea one pale pearl, a distant dark mountain as the only mark, Salar de Uyuni mirror flat, Sugimoto seascape minimalism --ar 21:9 --style raw --no blue sea, green sea, palm trees, people
```
```
EN-04 P02 A churning: an ocean of milk churned into a vast white vortex around a mountain offshore, a colossal serpent coiled around the mountain, two armies of thousands hauling the serpent's body along a white shore, black vapour and flame from the serpent's mouth turning into lightning clouds, flowers falling from the whirling mountain's trees, Pahari miniature composition, epic cinematic --ar 21:9 --style raw --no blue sea, palm trees, modern
```
```
EN-04 P03 A poisoned: the same white shore as black poison spreads across the milk ocean like ink, a dark tideline creeping up the wet sand, panicked armies, sickly green-black sky --ar 21:9 --style raw --no blue sea, palm trees
```
```
EN-04 P04 A dawn: the milk ocean clean and calm at sapphire dawn after the churning, gods kneeling on the shore, footprints of light leading out of the water, first colour returning --ar 21:9 --style raw --no palm trees, tropical resort
```
```
EN-04 P05 B serpent body section callout: orthographic side and cross-section of a section of a colossal mythic serpent's body, jade-black scales with gold edge pattern, rope-wear marks where it is hauled, model reference sheet, neutral background --ar 16:9 --style raw --s 50 --no dragon, legs, wings
```
```
EN-04 P06 C shore detail: wet white sand at the tideline of a milk ocean, footprints, crushed shells, glistening clarified-butter sheen, macro photography --ar 1:1 --style raw --no plastic, litter, palm
```

---

## EN-05 Mount Mandara

**Text says.**
- Mahabharata, Adi Parva 18: Mandara is "adorned with cloud-like peaks", "covered all over with
  intertwining herbs", and full of birds and beasts of prey. It rises eleven thousand yojanas and
  descends as much.
- The Tortoise-king (Kurma) agrees, and the mountain is set on his back.

**Film choice.**
- The granite crags, the pine forest and hanging boulders.
- The stripped state after the churn.

```
EN-05 P01 A: a colossal granite mountain standing upright in a white sea as a churning rod, cloud-like crag peaks, forests and vines covering its flanks, birds wheeling, its base resting on the domed shell of a giant tortoise, a serpent coiled around its waist, Huangshan granite silhouettes, Pahari churning painting composition --ar 9:16 --style raw --no volcano, smooth hills, castle
```
```
EN-05 P02 A stripped: the same mountain after churning, forests torn and stripped of bark, scarred crags, falling boulders, spray at its base --ar 9:16 --style raw --no volcano, lava
```
```
EN-05 P03 B crag kit: orthographic studies of vertical granite crag pinnacles and hanging boulders, fractured faces, ledges with clinging pines, modular rock kit reference sheet, neutral background --ar 16:9 --style raw --s 50 --no volcano, sandstone arches
```
```
EN-05 P04 B tortoise shell callout: orthographic top and side of a colossal ancient tortoise shell bearing a mountain, plates like cracked continents, barnacles and sea growth, model reference --ar 16:9 --style raw --s 50 --no turtle cartoon, modern
```

---

## EN-06 Iron pavilion between the camps

**Text says.** In the Bhagavata, canto 8, chapter 6, the devas go to Bali, king of the asuras, to
propose the alliance for the churning.

**Film choice.** The iron pavilion on scorched ground, Bali's hammered-brass throne, the fire pit and
the two camps.

```
EN-06 P01 A: a heavy iron war pavilion pitched on scorched black earth at dusk between two ancient Indian war camps of tents and banners, firelight leaking through the iron walls, Akbarnama campaign tent composition --ar 21:9 --style raw --no modern tent, clean metal, daylight
```
```
EN-06 P02 A interior: inside a hot cramped iron pavilion, a hammered-brass throne with an asura king's silhouette, a glowing fire pit, forge light, smoke, a visiting god standing ten paces away --ar 16:9 --style raw --no european throne, clean metal
```
```
EN-06 P03 B brass throne callout: orthographic front and side of a heavy hammered-brass throne for an asura king, demon-face armrests, spiked back, studded seat, model reference sheet --ar 3:4 --style raw --s 50 --no european throne, gothic
```

---

## EN-07 Ocean deep

**Text says.** Mahabharata, Adi Parva 18: sea creatures and the denizens of the lower regions are
crushed by the mountain, and the Tortoise bears it.

**Film choice.** The milky, turbid water and the scale of the volume.

```
EN-07 P01 A: deep inside a white milky ocean, pale diffuse light from above, a colossal mountain sinking past, a giant tortoise rising from the abyss beneath, silt clouds, Bill Viola underwater light, turbid deep-sea photography --ar 21:9 --style raw --no coral reef, tropical blue, fish schools
```

---

## EN-08 Fisher settlement

**Text says.** Nothing: this set is original to the film.

**Film choice.** Everything: driftwood huts, boats, nets, the seven-year-old's tideline. It is
grounded in real coastal villages, not in the texts.

```
EN-08 P01 A day: a humble ancient fishing settlement on a pale shore, driftwood and thatch huts, wooden net racks, drying nets, two hand-built wooden skiffs on the sand, Kerala and Odisha coastal village forms, Satyajit Ray framing, warm overcast --ar 21:9 --style raw --no plastic, modern boats, palm resort, concrete
```
```
EN-08 P02 A twilight: the same settlement at twilight, silver net haul, lamplight in huts --ar 21:9 --style raw --no plastic, modern
```
```
EN-08 P03 B hut and skiff callouts: orthographic front and side of a driftwood-and-thatch fisher hut and a hand-built wooden skiff with outrigger, model reference sheet --ar 16:9 --style raw --s 50 --no modern boat, plastic, concrete
```

---

## EN-09 Dunes and bluffs above the shore

**Text says.** The poison rises from the churning and the gods turn for help (Mahabharata, Adi Parva 18:
Shiva swallows it at Brahma's request).

**Film choice.** The pale dunes, Brahma on the bluff, Indra on the crest at dawn.

```
EN-09 P01 A panic: pale dunes and low bluffs above a white shore, armies stampeding over the crests, a lone robed figure on a bluff calling to a dark sky, Thar desert dune forms --ar 21:9 --style raw --no orange sahara, camels, modern
```
```
EN-09 P02 A dawn: a lone armoured god on a dune crest at sunrise holding a radiant thunderbolt weapon, colour returning to pale dunes, long shadows --ar 21:9 --style raw --no orange sahara, camels
```

---

## EN-10 Asura subterranean gates

**Text says.** In the Bhagavata, canto 8, chapter 11, the defeated asuras carry the fallen Bali away
to be revived by Shukra.

**Film choice.** The gate into Patala, seen mostly as darkness and red light.

```
EN-10 P01 A: a colossal gate cut into a black cliff face, rock-cut like the Ellora Kailasa entrances, two massive stone leaves half open, deep red glow inside, defeated asura warriors retreating in, rubble, darkness --ar 21:9 --style raw --no portcullis, castle gate, fantasy castle
```
```
EN-10 P02 B gate callout: orthographic front of a rock-cut Indian cave gateway with carved guardian figures and two stone door leaves, Ellora scale, model reference --ar 4:3 --style raw --s 50 --no castle, portcullis
```

---

## EN-11 Enchanted asoka glade

**Text says.** Bhagavata 8.12.18: Shiva sees Mohini in "a nice forest ... full of trees with
reddish-pink leaves and varieties of flowers", playing with a ball. That fits the asoka tree,
whose new leaves are red.

**Film choice.** The moss floor, the light shafts, and the red ball stopping at his foot.

```
EN-11 P01 A: an enchanted forest glade of flowering asoka trees with reddish-pink new leaves and orange-red flower clusters, soft moss floor, warm light shafts through the canopy, petals drifting, a small red ball resting on the moss, Ajanta mural palette --ar 21:9 --style raw --no cherry blossom, dark forest, pine
```
```
EN-11 P02 B asoka tree callout: orthographic studies of a mature asoka tree (Saraca asoca), dense drooping leaves with reddish new growth, flower clusters on the trunk and branches, 3D tree reference sheet, neutral background --ar 3:4 --style raw --s 50 --no cherry blossom, maple
```

---

## EN-12 Ambika temple cloister, Kundina

**Text says.**
- Bhagavata 10.53: Rukmini, protected by guards, leaves the inner palace to visit the temple of
  Ambika before her wedding.
- The Vishnu Purana notes give the temple as outside the city.
- Kundina is decorated with archways, banners and sprinkled streets.

**Film choice.** The cool veranda and the four-panel fresco of the churning. The fresco never shows a
painted face of the indigo figure.

```
EN-12 P01 A: a cool stone veranda around a small goddess temple, Hoysala and Chalukya pillars, a long fresco of the churning of the ocean on the inner wall in Ajanta and Lepakshi mural style, champaka petals on the floor, morning light, quiet and sacred --ar 21:9 --style raw --no gold-heavy interior, signage, modern
```
```
EN-12 P02 B fresco panel: flat frontal view of an Indian temple mural panel of the churning of the ocean, Lepakshi palette of ochre, indigo and black, a garland resting on an indigo figure seen from behind with no face shown --ar 16:9 --style raw --no face of deity, blue-skinned face, modern art
```
```
EN-12 P03 B veranda pillar callout: orthographic front and side of a Chalukya lathe-turned stone pillar for a temple veranda, model reference sheet --ar 3:4 --style raw --s 50 --no greek, corinthian
```

---

## EN-13 Kundina banquet hall and women's gallery

**Text says.** Bhagavata 10.53: King Bhishmaka honours the kings gathered for the wedding (Jarasandha,
Shishupala and their allies) and gives them residences. Those kings come with their whole armies.

**Film choice.** The torchlit hall, the high table, and the women's gallery behind a teak jali.

```
EN-13 P01 A: a long torchlit ancient Indian banquet hall, teak pillars and carved teak ceiling, a high table of drunken kings on a dais, long low tables, a dark women's gallery above one side behind a pierced wooden jali screen, Padmanabhapuram palace woodwork --ar 21:9 --style raw --no chandelier, european table, bright light
```
```
EN-13 P02 B jali callout: orthographic front of a carved teak jali screen with geometric and floral pierced patterns, frame and rail, model reference sheet --ar 4:3 --style raw --s 50 --no metal grille, gothic tracery
```
```
EN-13 P03 B teak pillar and ceiling: orthographic studies of a Kerala palace teak pillar with brackets and a coffered teak ceiling bay, model reference sheet --ar 16:9 --style raw --s 50 --no european, gothic
```

---

## Sources

- Mahabharata, Sabha Parva 7 (Ganguli): https://mahabharataonline.com/translation/mahabharata_02007.php
- Mahabharata, Vana Parva 42 (Ganguli): https://www.wisdomlib.org/hinduism/book/the-mahabharata-third-book/d/doc7319.html
- Mahabharata, Adi Parva 18, the churning (Ganguli): https://sacred-texts.com/hin/m01/m01019.htm
- Vishnu Purana 1.9, Durvasa's curse (Wilson): https://www.wisdomlib.org/hinduism/book/vishnu-purana-wilson/d/doc115945.html
- Padma Purana, prelude to the churning: https://vishvasa.github.io/purANam_vaiShNavam/padma-purANam/deshpANDe/4/008
- Bhagavata Purana 8.12.18, Mohini's forest: https://vedabase.io/en/library/sb/8/12/18/
- Bhagavata Purana 10.53, Kundina and the temple of Ambika: https://vedabase.io/en/library/sb/10/53/
- Vishnu Purana 5.26, Rukmini (Wilson): https://sacred-texts.com/hin/vp/vp143.htm
- Amaravati (summary of Puranic accounts): https://en.wikipedia.org/wiki/Amaravati_(mythology)
