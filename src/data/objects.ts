/**
 * The attic inventory: each entry is one object as a 1900 household would
 * have described it, with the name kept out of the description on purpose
 * (the design rule from the series: the interface must not reveal the
 * answer). `room` is hint one, `replacedBy` is hint two and the closing line
 * of the reveal, `story` is what the player reads afterwards.
 */
export interface AtticObject {
  id: string;
  name: string;
  aliases: string[];
  room: string;
  description: string;
  replacedBy: string;
  story: string;
}

export const ATTIC_OBJECTS: AtticObject[] = [
  {
    id: "boot-jack",
    name: "boot jack",
    aliases: ["bootjack", "boot pull"],
    room: "the back hall, by the door",
    description:
      "A low board cut from a single piece of oak: a V-shaped notch at one end, two short legs at the other. You stand on the flat with one foot, push the heel of the other into the notch and pull that foot out backwards.",
    replacedBy:
      "elastic-sided boots and, later, shoes you can kick off by hand",
    story:
      "It held one boot still while you pulled the other foot out, so nobody had to bend down with muddy hands. Every farmhouse had one and most were home-made; the bought ones had a cast-iron heel grip and a bit of carving on the board.",
  },
  {
    id: "candle-douter",
    name: "candle douter",
    aliases: ["douter", "snuffer", "candle snuffer", "candle snuffers"],
    room: "the parlour mantelpiece, beside the candlesticks",
    description:
      "A pair of steel scissors with a small lidded box built onto one blade. You catch the black, mushroom-shaped tip in the jaws, squeeze, and the severed end drops into the box instead of onto the tablecloth.",
    replacedBy:
      "the plaited wick of the 1820s, which curls into the flame and burns away by itself",
    story:
      "A wick had to be trimmed every half hour or it smoked and guttered, and a freshly trimmed wick burns brighter. The box caught the glowing snips so they could not scorch the cloth. A cone on a long handle put a light out; this one kept it burning well, and both were called a snuffer at the time.",
  },
  {
    id: "sugar-nippers",
    name: "sugar nippers",
    aliases: ["sugar nips", "sugar nipper"],
    room: "the pantry shelf",
    description:
      "Two sturdy iron arms on a pivot, ending in blunt jaws. The hard white stuff came from the grocer in tall cone-shaped loaves as hard as chalk, and somebody had to break pieces off it for the tea tray.",
    replacedBy:
      "loose granulated sugar, sold by weight in paper bags from the 1870s",
    story:
      "A sugar loaf was cast in a cone mould with the point up and the nippers bit a lump off the side. Cheaper refining and the centrifuge made loaf sugar old-fashioned, and with it went the nippers, the sugar hammer and the loaf breaker.",
  },
  {
    id: "toddy-lifter",
    name: "toddy lifter",
    aliases: ["toddy lifter glass"],
    room: "the dining room sideboard",
    description:
      "A small tube with a bulb at the bottom and a narrow mouth at the top, in glass or silver. You stand it in a bowl of punch, let it fill, close the top with your thumb and lift; open your thumb over a glass and it runs out. It never dripped on the table.",
    replacedBy: "the ladle and the bottle",
    story:
      "It lifted one glassful at a time out of a shared bowl of punch or toddy, which is where the name comes from. Thumb over the hole and air cannot get in behind the liquid, so nothing spills; lift the thumb and the bubble lets it run.",
  },
  {
    id: "pounce-pot",
    name: "pounce pot",
    aliases: ["sander", "sand shaker", "pounce box"],
    room: "the writing desk",
    description:
      "A small turned pot of wood or pewter with a perforated top, like a giant pepper shaker, filled with a fine gritty powder. You shook it over a wet page, waited a moment, then tipped the page so the powder slid off into the box again.",
    replacedBy: "blotting paper, common from the 1830s",
    story:
      "The powder was cuttlefish bone or gum sandarac, ground fine: it soaked up the ink so the page could be closed without smearing, and it roughened the paper slightly so the next line did not feather. Sand was the cheap version, hence the older name sandbox.",
  },
  {
    id: "goffering-iron",
    name: "goffering iron",
    aliases: ["goffering irons", "tally iron", "Italian iron"],
    room: "the laundry room, next to the fire",
    description:
      "A hollow brass barrel standing on a heavy foot, with a pair of tongs to hold cloth against it. A red-hot iron was pushed inside the barrel; a strip of damp linen pressed against it came out in tight, even waves that survived a whole season of washing.",
    replacedBy:
      "the flat iron, machine pleating, and finally a fashion that stopped wearing ruffles",
    story:
      "Ruffles, collars and lace edging were goffered: shaped, not flattened, so they stood out from the neck and cuffs. The barrel set the wave and different barrels gave different patterns. It was hot, slow work and one of the reasons a fine shirt cost what it did.",
  },
  {
    id: "posser",
    name: "posser",
    aliases: ["washing dolly", "dolly", "poss stick"],
    room: "the wash-house",
    description:
      "A wooden stool with three or four short legs, stood in a tub of hot water and pushed up and down among the clothes. The legs forced the suds through the cloth, and the wash got done without a machine.",
    replacedBy: "the mangle for the water, the washing machine for the rest",
    story:
      "A wash was a whole day: soak, poss, wring, rinse, poss again, blue, starch, dry, iron. The legs kept the cloth off the bottom of the tub so the dirt could fall away, and the up-and-down motion did the work a drum does now.",
  },
  {
    id: "bed-warmer",
    name: "bed warmer",
    aliases: ["warming pan", "bed pan warmer", "bed warmer pan"],
    room: "the bedroom, on the coldest nights",
    description:
      "A shallow pan of brass with a hinged, perforated lid on a long wooden handle. It was filled with hot embers from the fire and worked back and forth between the sheets before anyone got in.",
    replacedBy: "the stoneware hot-water bottle, then central heating",
    story:
      "Damp sheets in an unheated room take the heat out of a body fast. The pan warmed and dried the bed in a couple of minutes and the lid kept the embers off the linen. It had to come out again before sleep, which is why so many were left in the wrong room.",
  },
  {
    id: "wafer-seal",
    name: "wafer seal",
    aliases: ["wafer stamp", "letter seal"],
    room: "the writing desk drawer",
    description:
      "Two flat brass plates on a sprung handle, with a pattern cut into the faces. Warmed over a lamp and pressed onto a small round of paste on a folded sheet, it closed the letter with an embossed disc that had to be broken to open.",
    replacedBy:
      "the gummed envelope, sold cheaply from the 1840s, and the postage stamp",
    story:
      "A wafer was a disc of dried flour paste: you moistened it, laid it over the folded edge and crushed it flat, and the seal embossed it with a crest or initials. Wax and a signet ring were the grander version; the wafer was the office one.",
  },
  {
    id: "spill-holder",
    name: "spill holder",
    aliases: ["spill vase", "spill jar", "spill cup"],
    room: "the parlour mantelpiece",
    description:
      "A small jar of pottery or brass on the mantelpiece holding twists of rolled paper. You lit one at the fire, carried the flame across the room and dropped the burnt end in the grate.",
    replacedBy: "the friction match, sold from the 1830s",
    story:
      "A candle carried to the fire to be lit drips wax across the floor and smells of tallow; a paper spill burns for a minute, long enough to cross a room. Splinters of dry wood did the same job in poorer houses, and the jar that held them was often the prettiest thing in the room.",
  },
  {
    id: "mote-spoon",
    name: "mote spoon",
    aliases: ["mote spoons", "tea mote spoon"],
    room: "the tea table",
    description:
      "A long-handled silver spoon with a pierced bowl and a pointed tip, kept beside the tea canister. The bowl fishes floating leaves out of a cup; the point clears the spout of the pot when it clogs.",
    replacedBy: "the tea strainer, the infuser and, from 1908, the tea bag",
    story:
      "Early tea went from the pot straight into cups and the leaves got everywhere: in the cup, in the spout, on the surface. A pierced bowl lifts the leaves out and lets the tea run back, and the point is exactly the size of a spout.",
  },
  {
    id: "marrow-scoop",
    name: "marrow scoop",
    aliases: ["marrow spoon", "marrow spoons"],
    room: "the dining table, with the joint",
    description:
      "A narrow silver channel with a spoon at one end and a thin hook at the other, laid on the table beside a roasted bone. The hook draws the soft inside out; the channel carries it onto toast.",
    replacedBy:
      "nothing, quite: the dish went out of fashion and the tool with it",
    story:
      "Marrow was a delicacy and a mark of a good table: the bone was split in the kitchen and the scoop got at what a knife could not. Victorian dinner services were sold with one, and it survives in old canteens of cutlery that nobody can identify.",
  },
  {
    id: "grape-scissors",
    name: "grape scissors",
    aliases: ["grape shears", "grape scissors silver"],
    room: "the dessert table",
    description:
      "Silver scissors with blunt, curved blades and a ring on one handle for a finger, which kept the tool from slipping out of a butler's hand. You cut a bunch into single grapes still on the stalk, so a guest could pick them up without touching the rest.",
    replacedBy: "loose table grapes, sold in punnets",
    story:
      "Fruit at a Victorian dinner was eaten with the fingers, but only from a bunch you had cut yourself. Blunt blades cut the stalk without nicking a grape, and the ring was a guard against greasy fingers.",
  },
  {
    id: "buttonhook",
    name: "buttonhook",
    aliases: ["button hook", "boot hook", "glove hook"],
    room: "the bedroom, on the dressing table",
    description:
      "A short handle with a small steel hook, kept by the mirror. Boots and gloves fastened with a line of tiny buttons set close together, and fingers could not do them up; this could, one at a time.",
    replacedBy: "the snap fastener, the zipper and elastic panels",
    story:
      "A lady's boot in 1900 might carry twenty small buttons up the side and a glove eight more. The hook caught the button's thread and pulled it through the buttonhole. It was still being sold in the 1920s, and then fashion and the zipper finished it.",
  },
  {
    id: "cherry-stoner",
    name: "cherry stoner",
    aliases: ["cherry pitter", "cherry stoner press", "stoner"],
    room: "the kitchen drawer",
    description:
      "A small brass press with a spiked plunger and a cradle for a single fruit. Drop one in, press, and the stone drops through a hole below while the fruit stays whole.",
    replacedBy:
      "the same idea in pressed steel and then plastic: it never really went away",
    story:
      "Stoning cherries for a pie by hand stains the fingers and takes an evening. The cradle holds the fruit, the spike pushes the stone out of the bottom and the hole lets it fall; the first patented ones date from the 1860s and the shape has hardly changed.",
  },
  {
    id: "pie-crimper",
    name: "pie crimper",
    aliases: ["jagging wheel", "pastry crimper", "jagger", "pie wheel"],
    room: "the kitchen drawer",
    description:
      "A turned wooden handle carrying a small brass wheel with a fluted edge, sometimes carved into a bird's head at the other end. Rolled along the rim of a pastry case it pinched the edge shut and left a row of scallops.",
    replacedBy: "the back of a fork",
    story:
      "The wheel seals two layers of pastry and decorates them in one movement, and the flutes mark where to cut a slice. Sailors carved them from whalebone and gave them to wives and sweethearts, which is why so many survive with a bird or a fist at the handle.",
  },
  {
    id: "butter-print",
    name: "butter print",
    aliases: ["butter stamp", "butter mould", "butter mold"],
    room: "the dairy",
    description:
      "A short wooden block with a design cut into the face and a handle on the back. Pressed into a lump of butter it stamped a thistle, a cow or a crown on top, so a farm's butter was recognisable at market.",
    replacedBy: "the paper wrapper and the printed label",
    story:
      "Butter went to market in pounds shaped in a mould and stamped with the farm's mark; the stamp was the brand, and a good dairy's was known by its pattern. Carved in sycamore, which does not taint the butter.",
  },
  {
    id: "carpet-beater",
    name: "carpet beater",
    aliases: ["rug beater", "carpet beater cane"],
    room: "the yard, on washing day",
    description:
      "A long cane handle with a flat head of plaited cane. Rugs were hung over the washing line and hit until the dust stopped coming out; the flat, springy head struck hard without tearing the pile.",
    replacedBy: "the vacuum cleaner",
    story:
      "Before vacuum cleaners, dust came out of a carpet with a stick. The plaited head spreads the blow over a wide area and springs back, so the force goes into the dust rather than into the fibres, and the long handle keeps your face out of the cloud.",
  },
  {
    id: "tinderbox",
    name: "tinderbox",
    aliases: ["tinder box", "flint and steel box"],
    room: "the kitchen hearth",
    description:
      "A small iron box with a lid, kept with a piece of flint and a steel striker. A spark fell onto charred linen inside; you blew on it until it glowed, then lit a splinter of wood from it.",
    replacedBy: "the friction match, from the 1830s",
    story:
      "Fire was kept, not made: a lidded box holds a glow for hours, and char cloth takes a spark easily. Lighting the fire in the morning was a five-minute job with steel and flint, and a wet box meant no fire at all.",
  },
  {
    id: "ink-eraser",
    name: "ink eraser",
    aliases: ["ink scraper", "erasing knife", "ink eraser knife"],
    room: "the writing desk",
    description:
      "A short blade with a rounded back, kept on the desk beside the pen. Writing was done in ink on hard-sized paper, so a mistake was not crossed out: it was shaved off the surface with this, and the sheet written over.",
    replacedBy: "the pencil rubber, the typewriter and correction fluid",
    story:
      "Paper was sized with gelatine so ink sat on top of it instead of soaking in, which made scraping possible: a sharp blade lifted the ink and a thin layer of paper and the surface could be written on again. Do it twice in one place and you had a hole.",
  },
  {
    id: "quill-cutter",
    name: "quill cutter",
    aliases: ["quill trimmer", "pen cutter"],
    room: "the writing desk",
    description:
      "A small brass gauge with a slot for a feather and a blade. The tip was trimmed square, the shaft hollowed and the nib shaped, a job that took a minute and was done several times a day.",
    replacedBy: "the steel pen nib, made in Birmingham from the 1820s",
    story:
      "A quill lasted a week at most before it went soft and split. The gauge got the cut square and the slit centred, which is what makes a nib draw ink evenly; without it a pen scratched and blotted. Steel nibs cost pennies and ended a whole trade.",
  },
  {
    id: "fly-cover",
    name: "fly cover",
    aliases: ["meat cover", "food cover", "fly cage", "gauze food cover"],
    room: "the dining room sideboard",
    description:
      "A dome of fine wire gauze on a foot, with a ring on top to lift it off, set over a joint of meat between meals. Air moved through it; the flies did not.",
    replacedBy: "the refrigerator and window screens",
    story:
      "Before cold storage a joint sat out between meals, and flies were not only unpleasant but the way typhoid and dysentery travelled. Gauze keeps them off without shutting out air, and the foot raises the mesh above the food.",
  },
  {
    id: "cheese-scoop",
    name: "cheese scoop",
    aliases: ["cheese iron", "cheese taster"],
    room: "the shop counter",
    description:
      "A short-handled iron scoop with a half-round blade, used at the counter. The cheesemonger bored it into the centre of a whole cheese and drew out a plug, so the buyer could taste before the truckle was cut.",
    replacedBy: "cheese cut into wedges and wrapped before it is sold",
    story:
      "Whole cheeses were bought on taste, and a scoop let a shop show the inside without ruining the shape; the plug went back in afterwards. The same tool bored samples out of casks of butter.",
  },
  {
    id: "plate-warmer",
    name: "plate warmer",
    aliases: ["dish warmer", "plate warmer box"],
    room: "the dining room, beside the fire",
    description:
      "A tin-lined box on legs, open at the front, with a small iron pan of hot coals inside. Plates stacked in it came to the table warm, and the food stayed hot a few minutes longer.",
    replacedBy: "the oven's warming drawer and, oddly, the dishwasher",
    story:
      "A Victorian dinner came in courses from a kitchen down the corridor, and a cold plate takes the heat out of the food at once. Warmers stood in the dining room and were filled from the fire between courses.",
  },
];

/**
 * Names that sit in the same attic but are not answers: they keep the
 * suggestion list from doubling as a menu of the eight solutions.
 */
export const DECOY_NAMES: string[] = [
  "apple corer",
  "asparagus tongs",
  "boot scraper",
  "bread plane",
  "butter churn",
  "butter curler",
  "button stick",
  "caddy spoon",
  "candle box",
  "cheese press",
  "clothes sprinkler",
  "coffee grinder",
  "corkscrew",
  "crimping iron",
  "curling tongs",
  "dish cover",
  "dough trough",
  "egg coddler",
  "egg timer",
  "feather duster",
  "fire bellows",
  "flat iron",
  "fly whisk",
  "foot warmer",
  "gravy boat",
  "honey dipper",
  "jelly mould",
  "kettle stand",
  "lantern",
  "lemon squeezer",
  "letter scale",
  "mangle",
  "match striker",
  "milk pail",
  "mincing knife",
  "mustard pot",
  "nutmeg grater",
  "nutcracker",
  "paper knife",
  "pen wiper",
  "pepper mill",
  "potato masher",
  "rushlight holder",
  "salt cellar",
  "sauce ladle",
  "sausage stuffer",
  "scythe stone",
  "sealing wax",
  "sheep shears",
  "skimmer",
  "snuff box",
  "soup ladle",
  "spice box",
  "sugar hammer",
  "table bell",
  "tea caddy",
  "tea strainer",
  "toast fork",
  "toast rack",
  "trivet",
  "watch key",
  "wine cooler",
  "wool winder",
  "yarn reel",
];

export const SUGGESTIONS: string[] = [
  ...new Set([...ATTIC_OBJECTS.map((item) => item.name), ...DECOY_NAMES]),
].sort((a, b) => a.localeCompare(b));
