/* ==========================================================
   THISTLE & THREAD
   PRODUCT DETAIL PAGE
========================================================== */

const WHATSAPP_LINK = "https://wa.me/919811987106";
const INSTAGRAM_LINK = "https://www.instagram.com/thistle_nd_thread?igsh=ODRyOG8xc2U2cXo2";

const PRODUCTS = {
    "throw-christmas-tree": {
        category: "Luxe Throws",
        categoryLink: "throws.html",
        name: "Christmas Tree Print Throw",
        price: "\u20b93,500",
        priceNote: "",
        description: "A festive knitted throw with green Christmas trees and red stars, perfect for cosy winter evenings.",
        longDescription: "Rows of green Christmas trees and small red stars on a warm natural ground. It is the throw that comes out with the decorations and stays on the sofa until the new year.",
        highlights: ["Green trees and red stars knitted into the throw, not printed", "Natural cream ground that sits easily with red and green cushions", "A favourite for Christmas gifting"],
        sizes: ["120 x 150 cm", "120 x 180 cm"],
        priceBySize: {"120 x 150 cm": "\u20b93,500", "120 x 180 cm": "\u20b93,800"},
        personalizable: false,
        colors: [
            { name: "Natural", image: "throw-christmas-tree.jpg" }
        ]
    },

    "throw-maze-red": {
        category: "Luxe Throws",
        categoryLink: "throws.html",
        name: "Red Maze Print Throw",
        price: "\u20b93,500",
        priceNote: "",
        description: "A bold geometric maze pattern knitted in red and cream for a graphic, modern look.",
        longDescription: "A bold interlocking maze in bright red and cream. The pattern is graphic enough to carry a plain sofa on its own, and it reads just as well folded as it does draped.",
        highlights: ["Geometric maze pattern in red and cream", "Pattern is knitted in, so the colours stay crisp", "Works year round, and doubles as a festive red in winter"],
        sizes: ["120 x 150 cm", "120 x 180 cm"],
        priceBySize: {"120 x 150 cm": "\u20b93,500", "120 x 180 cm": "\u20b93,800"},
        personalizable: false,
        colors: [
            { name: "Red", image: "throw-maze-red.jpg" }
        ]
    },

    "throw-maze-brown": {
        category: "Luxe Throws",
        categoryLink: "throws.html",
        name: "Brown Maze Print Throw",
        price: "\u20b93,500",
        priceNote: "",
        description: "A bold geometric maze pattern knitted in warm brown and cream for a graphic, modern look.",
        longDescription: "The same interlocking maze as our red throw, knitted in a warm chocolate brown and cream. A calmer colourway that suits wood, leather and neutral rooms.",
        highlights: ["Geometric maze pattern in brown and cream", "Pattern is knitted in, not printed", "An easy match for neutral and earthy interiors"],
        sizes: ["120 x 150 cm", "120 x 180 cm"],
        priceBySize: {"120 x 150 cm": "\u20b93,500", "120 x 180 cm": "\u20b93,800"},
        personalizable: false,
        colors: [
            { name: "Brown", image: "throw-maze-brown.jpg" }
        ]
    },

    "throw-checkerboard-green": {
        category: "Luxe Throws",
        categoryLink: "throws.html",
        name: "Green Checkerboard Throw",
        price: "\u20b93,500",
        priceNote: "",
        description: "A classic diamond checkerboard knit in soft green and cream tones.",
        longDescription: "A classic checkerboard in deep green and cream, with a soft, slightly brushed surface. Simple, graphic and very easy to live with.",
        highlights: ["Green and cream checkerboard knit", "Soft surface with a gentle texture", "Pairs well with the Red Diamond Check Throw at Christmas"],
        sizes: ["120 x 150 cm", "120 x 180 cm"],
        priceBySize: {"120 x 150 cm": "\u20b93,500", "120 x 180 cm": "\u20b93,800"},
        personalizable: false,
        colors: [
            { name: "Green", image: "throw-checkerboard-green.jpg" }
        ]
    },

    "throw-diamond-red": {
        category: "Luxe Throws",
        categoryLink: "throws.html",
        name: "Red Diamond Check Throw",
        price: "\u20b93,500",
        priceNote: "",
        description: "A warm red and cream diamond check, knitted for everyday elegance.",
        longDescription: "A cheerful red and cream check with a soft, slightly brushed surface. It brings colour to a pale sofa and looks at home on a picnic as much as indoors.",
        highlights: ["Red and cream check knit", "Soft surface with a gentle texture", "A warm red that works beyond the festive season"],
        sizes: ["120 x 150 cm", "120 x 180 cm"],
        priceBySize: {"120 x 150 cm": "\u20b93,500", "120 x 180 cm": "\u20b93,800"},
        personalizable: false,
        colors: [
            { name: "Red", image: "throw-diamond-red.jpg" }
        ]
    },

    "throw-stripe-christmas": {
        category: "Luxe Throws",
        categoryLink: "throws.html",
        name: "Christmas Stripe Throw",
        price: "\u20b93,500",
        priceNote: "",
        description: "Bold red, white and green vertical stripes knitted into a festive statement throw.",
        longDescription: "Wide vertical stripes in red, deep green and cream. A bold, simple way to dress a chair or the foot of a bed for the season.",
        highlights: ["Broad stripes in red, green and cream", "Colours are knitted in for a clean edge between stripes", "Strong enough to be the one festive piece in a room"],
        sizes: ["120 x 150 cm", "120 x 180 cm"],
        priceBySize: {"120 x 150 cm": "\u20b93,500", "120 x 180 cm": "\u20b93,800"},
        personalizable: false,
        colors: [
            { name: "Multicolour", image: "throw-stripe-christmas.jpg" }
        ]
    },

    "throw-chevron-border-cream": {
        category: "Luxe Throws",
        categoryLink: "throws.html",
        name: "Chevron Border Throw",
        price: "\u20b93,500",
        priceNote: "",
        description: "A textured cream knit finished with a bold chevron border in deep green.",
        longDescription: "A plush, textured cream throw framed by a wide chevron border in deep green. The quietest of our festive pieces, and one that stays out all winter.",
        highlights: ["Textured cream centre with a deep green chevron border", "Soft, looped surface", "Festive without being themed"],
        sizes: ["120 x 150 cm", "120 x 180 cm"],
        priceBySize: {"120 x 150 cm": "\u20b93,500", "120 x 180 cm": "\u20b93,800"},
        personalizable: false,
        colors: [
            { name: "Cream", image: "throw-chevron-border-cream.jpg" }
        ]
    },

    "throw-reindeer": {
        category: "Luxe Throws",
        categoryLink: "throws.html",
        name: "Reindeer Fair Isle Throw",
        price: "\u20b93,500",
        priceNote: "",
        description: "A classic fair isle reindeer motif bordered with a traditional snowflake pattern.",
        longDescription: "A proud stag in charcoal on a soft natural ground, finished with a red fair isle border of snowflakes and trees. The centrepiece of our winter collection.",
        highlights: ["Large reindeer motif with a red fair isle border", "Design is knitted into the throw", "A statement piece for an armchair by the tree"],
        sizes: ["120 x 150 cm", "120 x 180 cm"],
        priceBySize: {"120 x 150 cm": "\u20b93,500", "120 x 180 cm": "\u20b93,800"},
        personalizable: false,
        colors: [
            { name: "Natural", image: "throw-reindeer.jpg" }
        ]
    },

    "throw-solid-classic": {
        category: "Luxe Throws",
        categoryLink: "throws.html",
        name: "Classic Solid Throw",
        price: "\u20b93,500",
        priceNote: "",
        description: "A timeless solid knit throw in a soft, everyday palette, available in five colours.",
        longDescription: "Our everyday throw: one colour, a pebbled moss stitch texture and a soft fringe at each end. Light enough for most of the year and simple enough for any room.",
        highlights: ["Textured moss stitch knit in a single colour", "Hand-knotted fringe on both ends", "In mint, green, orange or lilac. Also made in pink and navy: ask us on WhatsApp"],
        sizes: ["120 x 150 cm", "120 x 180 cm"],
        priceBySize: {"120 x 150 cm": "\u20b93,500", "120 x 180 cm": "\u20b93,800"},
        personalizable: false,
        colors: [
            { name: "Mint", image: "throw-solid-mint.jpg" },
            { name: "Green", image: "throw-solid-green.jpg" },
            { name: "Orange", image: "throw-solid-orange.jpg" },
            { name: "Pink", image: "throw-solid-pink.jpg" },
            { name: "Navy", image: "throw-solid-navy.jpg" }
        ]
    },

    "throw-stripe-multicolor": {
        category: "Luxe Throws",
        categoryLink: "throws.html",
        name: "Multicolour Stripe Throw",
        price: "\u20b93,500",
        priceNote: "",
        description: "A cream base knitted with playful pink, grey and mustard stripes.",
        longDescription: "A cream throw with an open, textured knit and fine zigzag stripes in pink, mustard, blue and grey. Playful, light and a good way to bring a little colour into a neutral room.",
        highlights: ["Cream ground with fine multicolour zigzag stripes", "Open, textured knit that drapes easily", "A cheerful choice for a child's room or a reading corner"],
        sizes: ["120 x 150 cm", "120 x 180 cm"],
        priceBySize: {"120 x 150 cm": "\u20b93,500", "120 x 180 cm": "\u20b93,800"},
        personalizable: false,
        colors: [
            { name: "Cream Multi", image: "throw-stripe-multicolor.jpg" }
        ]
    },

    "throw-colorblock": {
        category: "Luxe Throws",
        categoryLink: "throws.html",
        name: "Colour Block Throw",
        price: "\u20b93,500",
        priceNote: "",
        description: "Rich maroon, pink and sage colour-blocking knitted into one elegant throw.",
        longDescription: "Large blocks of pink, soft green, blush and deep plum, edged with narrow stripes. A modern, colourful throw that looks different every time it is folded.",
        highlights: ["Colour block design in pink, green and plum", "Smooth knit with ribbed stripe edges", "Bright without being loud"],
        sizes: ["120 x 150 cm", "120 x 180 cm"],
        priceBySize: {"120 x 150 cm": "\u20b93,500", "120 x 180 cm": "\u20b93,800"},
        personalizable: false,
        colors: [
            { name: "Multicolour", image: "throw-colorblock.jpg" }
        ]
    },

    "throw-speckle": {
        category: "Luxe Throws",
        categoryLink: "throws.html",
        name: "Speckle Print Throw",
        price: "\u20b93,500",
        priceNote: "",
        description: "A marled speckle knit with a graphic, textural finish, available in two colourways.",
        longDescription: "A fine black and cream speckle that reads almost like tweed from a distance. Offered with a black ground or a cream ground, each neatly bound at the edge.",
        highlights: ["Fine two-tone speckle knit", "Two versions: black ground or cream ground", "Clean bound edge"],
        sizes: ["120 x 150 cm", "120 x 180 cm"],
        priceBySize: {"120 x 150 cm": "\u20b93,500", "120 x 180 cm": "\u20b93,800"},
        personalizable: false,
        colors: [
            { name: "Black", image: "throw-speckle-black.jpg" },
            { name: "Cream", image: "throw-speckle-cream.jpg" }
        ]
    },

    "throw-marble": {
        category: "Luxe Throws",
        categoryLink: "throws.html",
        name: "Marble Print Throw",
        price: "\u20b93,500",
        priceNote: "",
        description: "An abstract marbled knit in black and white for a bold, modern edge.",
        longDescription: "Sweeping bands of black and white, softened with a speckled blend where they meet, like veined marble. A striking throw for a monochrome room.",
        highlights: ["Black and white marbled design", "Pattern is knitted in", "Makes a strong accent on a plain sofa or bed"],
        sizes: ["120 x 150 cm", "120 x 180 cm"],
        priceBySize: {"120 x 150 cm": "\u20b93,500", "120 x 180 cm": "\u20b93,800"},
        personalizable: false,
        colors: [
            { name: "Black/White", image: "throw-marble.jpg" }
        ]
    },

    "throw-houndstooth-black": {
        category: "Luxe Throws",
        categoryLink: "throws.html",
        name: "Houndstooth Throw",
        price: "\u20b93,500",
        priceNote: "",
        description: "A timeless houndstooth check knitted in black and cream.",
        longDescription: "Classic houndstooth in black and cream, a pattern that has never gone out of style. It brings a tailored note to a sofa or the end of a bed.",
        highlights: ["Black and cream houndstooth knit", "Pattern is knitted in, not printed", "Timeless in a living room or study"],
        sizes: ["120 x 150 cm", "120 x 180 cm"],
        priceBySize: {"120 x 150 cm": "\u20b93,500", "120 x 180 cm": "\u20b93,800"},
        personalizable: false,
        colors: [
            { name: "Black", image: "throw-houndstooth-black.jpg" }
        ]
    },

    "throw-petal-black": {
        category: "Luxe Throws",
        categoryLink: "throws.html",
        name: "Petal Print Throw",
        price: "\u20b93,500",
        priceNote: "",
        description: "Soft cream petal motifs knitted onto a deep black ground.",
        longDescription: "Soft white petal shapes scattered across a black ground, finished with a fine white line near the edge. Minimal, graphic and a little unexpected.",
        highlights: ["White petal motifs on black", "Smooth, fine knit", "Suits modern, monochrome interiors"],
        sizes: ["120 x 150 cm", "120 x 180 cm"],
        priceBySize: {"120 x 150 cm": "\u20b93,500", "120 x 180 cm": "\u20b93,800"},
        personalizable: false,
        colors: [
            { name: "Black", image: "throw-petal-black.jpg" }
        ]
    },

    "throw-chevron-zigzag": {
        category: "Luxe Throws",
        categoryLink: "throws.html",
        name: "Chevron Zigzag Throw",
        price: "\u20b93,500",
        priceNote: "",
        description: "A sharp zigzag chevron knit, available in a warm tan or bold black colourway.",
        longDescription: "Sharp, fine zigzags running the length of the throw, in tan, cream and black. Offered in a warm tan version and a deeper black version.",
        highlights: ["Fine chevron zigzag pattern", "Two colourways: tan or black", "Pattern is knitted in for a crisp line"],
        sizes: ["120 x 150 cm", "120 x 180 cm"],
        priceBySize: {"120 x 150 cm": "\u20b93,500", "120 x 180 cm": "\u20b93,800"},
        personalizable: false,
        colors: [
            { name: "Tan", image: "throw-chevron-zigzag-tan.jpg" },
            { name: "Black", image: "throw-chevron-zigzag-black.jpg" }
        ]
    },

    "throw-star-houndstooth": {
        category: "Luxe Throws",
        categoryLink: "throws.html",
        name: "Star Houndstooth Throw",
        price: "\u20b93,500",
        priceNote: "",
        description: "A playful star-shaped houndstooth knit in navy and cream.",
        longDescription: "An oversized houndstooth in deep navy and cream. The scale turns a traditional pattern into something bold and modern.",
        highlights: ["Large scale houndstooth in navy and cream", "Smooth knit with a clear, graphic pattern", "A smart choice for a study or a navy sofa"],
        sizes: ["120 x 150 cm", "120 x 180 cm"],
        priceBySize: {"120 x 150 cm": "\u20b93,500", "120 x 180 cm": "\u20b93,800"},
        personalizable: false,
        colors: [
            { name: "Navy", image: "throw-star-houndstooth.jpg" }
        ]
    },

    "throw-tartan-plaid": {
        category: "Luxe Throws",
        categoryLink: "throws.html",
        name: "Tartan Plaid Sherpa Throw",
        price: "\u20b95,500",
        priceNote: "",
        description: "A classic red and green tartan knit backed with soft sherpa fleece.",
        longDescription: "A traditional tartan in red, green and cream, backed with a soft sherpa-style lining. Our warmest throw, made for the coldest evenings.",
        highlights: ["Tartan check on the front", "Soft sherpa-style lining on the back for extra warmth", "The one to choose for real winter cold"],
        sizes: ["120 x 150 cm", "120 x 180 cm"],
        priceBySize: {"120 x 150 cm": "\u20b95,500", "120 x 180 cm": "\u20b95,800"},
        personalizable: false,
        colors: [
            { name: "Multicolour", image: "throw-tartan-plaid.jpg" }
        ]
    },

    "throw-fringed-cream": {
        category: "Luxe Throws",
        categoryLink: "throws.html",
        name: "Fringed Knit Throw",
        price: "\u20b93,500",
        priceNote: "",
        description: "A simple, textured cream knit finished with a soft tasselled fringe.",
        longDescription: "A chunky cream knit with long, hand-knotted tassels at each end. It has the look of something made slowly, and it softens any chair it is laid over.",
        highlights: ["Chunky textured knit in cream", "Long hand-knotted tassels on both ends", "A neutral that works in every room"],
        sizes: ["120 x 150 cm", "120 x 180 cm"],
        priceBySize: {"120 x 150 cm": "\u20b93,500", "120 x 180 cm": "\u20b93,800"},
        personalizable: false,
        colors: [
            { name: "Cream", image: "throw-fringed-cream.jpg" }
        ]
    },

    "throw-houndstooth-fold": {
        category: "Luxe Throws",
        categoryLink: "throws.html",
        name: "Houndstooth Check Throw",
        price: "\u20b93,500",
        priceNote: "",
        description: "A classic black and cream houndstooth check, knitted into a soft, foldable throw.",
        longDescription: "A bold windowpane check in black and cream. Clean lines, strong contrast and an easy fit with modern furniture.",
        highlights: ["Black and cream windowpane check", "Smooth knit with a crisp pattern", "Looks sharp folded over the arm of a sofa"],
        sizes: ["120 x 150 cm", "120 x 180 cm"],
        priceBySize: {"120 x 150 cm": "\u20b93,500", "120 x 180 cm": "\u20b93,800"},
        personalizable: false,
        colors: [
            { name: "Black", image: "throw-houndstooth-fold.jpg" }
        ]
    },

    "throw-mosaic-circle": {
        category: "Luxe Throws",
        categoryLink: "throws.html",
        name: "Mosaic Circle Throw",
        price: "\u20b93,500",
        priceNote: "",
        description: "A bold geometric mosaic of interlocking circles, knitted in rust, olive, black and cream.",
        longDescription: "Overlapping circles in rust, deep brown, black and cream, like a mid-century mosaic. A warm, retro pattern for a living room.",
        highlights: ["Mosaic circle design in rust, brown and cream", "Pattern is knitted in", "A good partner for wood and leather furniture"],
        sizes: ["120 x 150 cm", "120 x 180 cm"],
        priceBySize: {"120 x 150 cm": "\u20b93,500", "120 x 180 cm": "\u20b93,800"},
        personalizable: false,
        colors: [
            { name: "Multicolour", image: "throw-mosaic-circle.jpg" }
        ]
    },

    "throw-diamond-lattice": {
        category: "Luxe Throws",
        categoryLink: "throws.html",
        name: "Diamond Lattice Knit Throw",
        price: "\u20b93,500",
        priceNote: "",
        description: "A cream knitted throw with a textured diamond lattice and delicate floral motif.",
        longDescription: "A tone on tone throw in soft cream, with a raised diamond lattice across the surface. All the interest is in the texture.",
        highlights: ["Raised diamond lattice texture", "Single soft cream colour", "Quiet and elegant, an easy gift for any home"],
        sizes: ["120 x 150 cm", "120 x 180 cm"],
        priceBySize: {"120 x 150 cm": "\u20b93,500", "120 x 180 cm": "\u20b93,800"},
        personalizable: false,
        colors: [
            { name: "Cream", image: "throw-diamond-lattice.jpg" }
        ]
    },

    "throw-alpine-chevron": {
        category: "Luxe Throws",
        categoryLink: "throws.html",
        name: "Alpine Chevron Throw",
        price: "\u20b93,500",
        priceNote: "",
        description: "A festive zigzag chevron knit in red, forest green, sage and cream.",
        longDescription: "Deep chevrons in red, forest green and soft sage, with fine pointelle detail along each band. Festive, but closer to an alpine lodge than a Christmas jumper.",
        highlights: ["Chevron bands in red, green and sage", "Fine pointelle detail between colours", "A grown-up take on festive colour"],
        sizes: ["120 x 150 cm", "120 x 180 cm"],
        priceBySize: {"120 x 150 cm": "\u20b93,500", "120 x 180 cm": "\u20b93,800"},
        personalizable: false,
        colors: [
            { name: "Multicolour", image: "throw-alpine-chevron.jpg" }
        ]
    },

    "throw-textured-knit": {
        category: "Luxe Throws",
        categoryLink: "throws.html",
        name: "Textured Knit Throw",
        price: "\u20b93,500",
        priceNote: "",
        description: "A finely textured seed-stitch knit throw, available in three earthy colourways.",
        longDescription: "A fine, even textured knit in one calm colour. Lighter than our chunky throws, it drapes cleanly over a chair and folds away neatly.",
        highlights: ["Fine textured knit in a single colour", "Light and easy to drape", "Offered in sage, navy and olive"],
        sizes: ["120 x 150 cm", "120 x 180 cm"],
        priceBySize: {"120 x 150 cm": "\u20b93,500", "120 x 180 cm": "\u20b93,800"},
        personalizable: false,
        colors: [
            { name: "Sage", image: "throw-textured-knit-sage.jpg" },
            { name: "Navy", image: "throw-textured-knit-navy.jpg" },
            { name: "Olive", image: "throw-textured-knit-olive.jpg" }
        ]
    },

    "throw-diagonal-lace": {
        category: "Luxe Throws",
        categoryLink: "throws.html",
        name: "Diagonal Lace Stripe Throw",
        price: "\u20b93,500",
        priceNote: "",
        description: "A lacy diagonal stripe knit in red, green and cream, perfect for festive styling.",
        longDescription: "Diagonal bands of red, green and cream, traced with a fine lace-like diamond line. A festive throw with a lighter, prettier feel.",
        highlights: ["Diagonal stripes in red, green and cream", "Fine diamond line detail across the stripes", "A softer alternative to bold Christmas stripes"],
        sizes: ["120 x 150 cm", "120 x 180 cm"],
        priceBySize: {"120 x 150 cm": "\u20b93,500", "120 x 180 cm": "\u20b93,800"},
        personalizable: false,
        colors: [
            { name: "Multicolour", image: "throw-diagonal-lace.jpg" }
        ]
    },

    "throw-gnome": {
        category: "Luxe Throws",
        categoryLink: "throws.html",
        name: "Christmas Gnome Throw",
        price: "\u20b93,500",
        priceNote: "",
        description: "A charming grey knitted throw scattered with red and white Christmas gnomes and stars.",
        longDescription: "Little red-hatted gnomes and stars scattered over a soft grey ground. The one children ask for every December.",
        highlights: ["Christmas gnomes and stars on grey", "Design is knitted into the throw", "A favourite with children"],
        sizes: ["120 x 150 cm", "120 x 180 cm"],
        priceBySize: {"120 x 150 cm": "\u20b93,500", "120 x 180 cm": "\u20b93,800"},
        personalizable: false,
        colors: [
            { name: "Grey", image: "throw-gnome.jpg" }
        ]
    },

    "throw-scattered-pine": {
        category: "Luxe Throws",
        categoryLink: "throws.html",
        name: "Scattered Pine Throw",
        price: "\u20b93,500",
        priceNote: "",
        description: "A cream knitted throw scattered with a red pine tree print.",
        longDescription: "Striped pine trees in deep red scattered across a cream ground. Simple, Scandinavian in feel and easy to mix with other reds.",
        highlights: ["Red pine trees on cream", "Design is knitted in", "A light, bright festive throw"],
        sizes: ["120 x 150 cm", "120 x 180 cm"],
        priceBySize: {"120 x 150 cm": "\u20b93,500", "120 x 180 cm": "\u20b93,800"},
        personalizable: false,
        colors: [
            { name: "Cream", image: "throw-scattered-pine.jpg" }
        ]
    },

    "throw-nordic-sampler": {
        category: "Luxe Throws",
        categoryLink: "throws.html",
        name: "Nordic Sampler Throw",
        price: "\u20b93,500",
        priceNote: "",
        description: "A festive red and white knitted throw with a Nordic-inspired sampler of snowflakes, stars and stockings.",
        longDescription: "Bands of snowflakes, dots and stripes in red and white, with festive motifs along the lower edge. Every band is a different pattern, like a traditional sampler.",
        highlights: ["Nordic bands in red and white", "A different pattern in every band", "Looks its best draped over a chair by the fire"],
        sizes: ["120 x 150 cm", "120 x 180 cm"],
        priceBySize: {"120 x 150 cm": "\u20b93,500", "120 x 180 cm": "\u20b93,800"},
        personalizable: false,
        colors: [
            { name: "Red", image: "throw-nordic-sampler.jpg" }
        ]
    },

    "throw-nordic-snowflake": {
        category: "Luxe Throws",
        categoryLink: "throws.html",
        name: "Nordic Snowflake Throw",
        price: "\u20b93,500",
        priceNote: "",
        description: "A soft white knitted throw bordered in red, finished with a scattering of snowflakes.",
        longDescription: "Large snowflakes and classic Nordic bands in red and white. Brighter and more open than our Nordic Sampler, with more white in the design.",
        highlights: ["Snowflakes and Nordic bands in red and white", "Design is knitted in", "Pairs well with the Nordic Sampler Throw"],
        sizes: ["120 x 150 cm", "120 x 180 cm"],
        priceBySize: {"120 x 150 cm": "\u20b93,500", "120 x 180 cm": "\u20b93,800"},
        personalizable: false,
        colors: [
            { name: "White", image: "throw-nordic-snowflake.jpg" }
        ]
    },

    "throw-pine-grid": {
        category: "Luxe Throws",
        categoryLink: "throws.html",
        name: "Pine Grid Throw",
        price: "\u20b95,500",
        priceNote: "",
        description: "An all-over grid of knitted pine trees, available in red or forest green.",
        longDescription: "Rows of small pine trees in a neat repeating grid. Offered in a deep red and a forest green, each with cream trees.",
        highlights: ["Repeating pine tree pattern", "Two colourways: red or green", "A heavier, more substantial knit"],
        sizes: ["120 x 150 cm", "120 x 180 cm"],
        priceBySize: {"120 x 150 cm": "\u20b95,500", "120 x 180 cm": "\u20b95,800"},
        personalizable: false,
        colors: [
            { name: "Red", image: "throw-pine-grid-red.jpg" },
            { name: "Green", image: "throw-pine-grid-green.jpg" }
        ]
    },

    "throw-peppermint": {
        category: "Luxe Throws",
        categoryLink: "throws.html",
        name: "Peppermint Candy Cane Throw",
        price: "\u20b95,500",
        priceNote: "",
        description: "A festive cream knitted throw scattered with peppermint swirls and candy canes, reversible to a solid red back.",
        longDescription: "Candy canes and peppermint swirls on a cream ground, with a deep red reverse that shows when the throw is folded back.",
        highlights: ["Candy canes and peppermints on cream", "Deep red on the reverse", "A heavier, more substantial knit"],
        sizes: ["120 x 150 cm", "120 x 180 cm"],
        priceBySize: {"120 x 150 cm": "\u20b95,500", "120 x 180 cm": "\u20b95,800"},
        personalizable: false,
        colors: [
            { name: "Cream", image: "throw-peppermint.jpg" }
        ]
    },

    "throw-ornament-garland": {
        category: "Luxe Throws",
        categoryLink: "throws.html",
        name: "Ornament Garland Throw",
        price: "\u20b95,500",
        priceNote: "",
        description: "A cream knitted throw featuring a whimsical garland of mittens, ornaments and candy canes, reversible to a solid red back.",
        longDescription: "Strings of baubles, stars and hearts looping across a cream ground, with a deep red reverse. As festive as a decorated tree.",
        highlights: ["Garlands of Christmas ornaments on cream", "Deep red on the reverse", "A heavier, more substantial knit"],
        sizes: ["120 x 150 cm", "120 x 180 cm"],
        priceBySize: {"120 x 150 cm": "\u20b95,500", "120 x 180 cm": "\u20b95,800"},
        personalizable: false,
        colors: [
            { name: "Cream", image: "throw-ornament-garland.jpg" }
        ]
    },

    "weighted-blanket-classic": {
        category: "Weighted Blankets",
        categoryLink: "weighted-blankets.html",
        name: "Classic Weighted Blanket",
        price: "\u20b95,500",
        priceNote: "",
        description: "A gently weighted knitted blanket with a soft bobble texture, designed to bring calm and comfort.",
        longDescription: "A knitted blanket with a little more weight to it, in a raised bobble texture with a neat contrast edge. The gentle, even weight is what many people find settling at the end of the day.",
        highlights: ["Raised bobble texture with a bound edge", "Offered in soft pink or green", "Sized for one person"],
        sizes: ["100 x 150 cm"],
        priceBySize: {},
        personalizable: false,
        colors: [
            { name: "Pink", image: "weighted-blanket-pink.jpg" },
            { name: "Green", image: "weighted-blanket-green.jpg" }
        ]
    },

    "cushion-polka-dot": {
        category: "Designer Cushions",
        categoryLink: "cushions.html",
        name: "Polka Dot Cushion",
        price: "\u20b9900",
        priceNote: "",
        description: "A soft pink knitted cushion scattered with cream polka dots.",
        longDescription: "A soft pink cushion with plush cream polka dots that stand a little proud of the surface. A sweet, simple piece for a nursery chair or a child's bed.",
        highlights: ["Raised cream dots on soft pink", "Plush, touchable texture", "Pairs with our Rainbow and Heart Print cushions"],
        sizes: ["45 x 45 cm"],
        priceBySize: {},
        personalizable: false,
        colors: [
            { name: "Pink", image: "cushion-polka-dot.jpg" }
        ]
    },

    "cushion-plaid": {
        category: "Designer Cushions",
        categoryLink: "cushions.html",
        name: "Plaid Cushion",
        price: "\u20b9900",
        priceNote: "",
        description: "A boucle plaid cushion with a bold graphic check, available in two colourways.",
        longDescription: "A graphic check with a plush boucle-style texture. Offered in a soft blue and cream, or a rich red and cream.",
        highlights: ["Bold check with a plush texture", "Two colourways: blue or red", "The red works well with our Christmas throws"],
        sizes: ["45 x 45 cm"],
        priceBySize: {},
        personalizable: false,
        colors: [
            { name: "Blue", image: "cushion-plaid-blue.jpg" },
            { name: "Red", image: "cushion-plaid-red.jpg" }
        ]
    },

    "cushion-rainbow": {
        category: "Designer Cushions",
        categoryLink: "cushions.html",
        name: "Rainbow Cushion",
        price: "\u20b9900",
        priceNote: "",
        description: "A cheerful boucle cushion with a knitted rainbow and cloud motif.",
        longDescription: "Two little rainbows in green, mustard and pink on a plush cream ground. The cushion that makes a nursery corner feel finished.",
        highlights: ["Rainbow motif knitted into the cushion", "Plush cream ground", "A lovely gift for a new baby's room"],
        sizes: ["45 x 45 cm"],
        priceBySize: {},
        personalizable: false,
        colors: [
            { name: "Cream", image: "cushion-rainbow.jpg" }
        ]
    },

    "cushion-heart": {
        category: "Designer Cushions",
        categoryLink: "cushions.html",
        name: "Heart Print Cushion",
        price: "\u20b9900",
        priceNote: "",
        description: "A soft boucle cushion scattered with a gentle heart print.",
        longDescription: "Small blush hearts scattered across a plush cream ground. Gentle, pretty and easy to mix with brighter cushions.",
        highlights: ["Blush heart pattern on cream", "Plush, touchable texture", "Sweet in a nursery or on a child's bed"],
        sizes: ["45 x 45 cm"],
        priceBySize: {},
        personalizable: false,
        colors: [
            { name: "Cream", image: "cushion-heart.jpg" }
        ]
    },

    "cushion-cat-face": {
        category: "Designer Cushions",
        categoryLink: "cushions.html",
        name: "Cat Face Cushion",
        price: "\u20b9900",
        priceNote: "",
        description: "A friendly knitted cat-face cushion in a warm orange knit.",
        longDescription: "A big smiling ginger cat on a soft cream ground. Children tend to claim this one as their own.",
        highlights: ["Cheerful cat face knitted into the cushion", "Bright orange on cream", "A favourite with toddlers"],
        sizes: ["45 x 45 cm"],
        priceBySize: {},
        personalizable: false,
        colors: [
            { name: "Orange", image: "cushion-cat-face.jpg" }
        ]
    },

    "cushion-candy-cane": {
        category: "Designer Cushions",
        categoryLink: "cushions.html",
        name: "Candy Cane Cushion",
        price: "\u20b9900",
        priceNote: "",
        description: "A festive red and cream cushion knitted with a candy cane motif.",
        longDescription: "Candy canes and peppermint swirls on a bright Christmas red. Made to sit beside our festive throws.",
        highlights: ["Candy cane and peppermint design on red", "Design is knitted in", "Matches the Peppermint Candy Cane Throw"],
        sizes: ["45 x 45 cm"],
        priceBySize: {},
        personalizable: false,
        colors: [
            { name: "Red", image: "cushion-candy-cane.jpg" }
        ]
    },

    "baby-blanket-zebra": {
        category: "Baby Throws & Blankets",
        categoryLink: "baby-blankets.html",
        name: "Zebra Baby Blanket",
        price: "\u20b93,000",
        priceNote: "",
        description: "A beautifully soft knitted blanket with a playful zebra motif, designed to keep little ones warm and cosy.",
        longDescription: "A smiling baby zebra knitted in cream on a soft warm grey. A calm, gender-neutral blanket for the cot, the pram or the play mat.",
        highlights: ["Zebra motif knitted into the blanket", "Soft grey and cream, suits any nursery", "A generous size for babies and toddlers"],
        sizes: ["100 x 100 cm"],
        priceBySize: {},
        personalizable: false,
        colors: [
            { name: "Grey", image: "baby-blanket-zebra.jpg" }
        ]
    },

    "baby-blanket-fox": {
        category: "Baby Throws & Blankets",
        categoryLink: "baby-blankets.html",
        name: "Fox Print Baby Blanket",
        price: "\u20b93,000",
        priceNote: "",
        description: "A gentle knitted blanket featuring a sweet fox face on a soft blue ground.",
        longDescription: "A little fox with a gentle face, knitted in coral and cream on pale blue. Soft colours that sit quietly in a nursery.",
        highlights: ["Fox motif knitted into the blanket", "Pale blue with coral and cream", "A generous size for babies and toddlers"],
        sizes: ["100 x 100 cm"],
        priceBySize: {},
        personalizable: false,
        colors: [
            { name: "Blue", image: "baby-blanket-fox.jpg" }
        ]
    },

    "baby-blanket-fruit": {
        category: "Baby Throws & Blankets",
        categoryLink: "baby-blankets.html",
        name: "Fruit Print Baby Blanket",
        price: "\u20b93,000",
        priceNote: "",
        description: "A cheerful geometric fruit print knitted in warm orange, mint and olive tones.",
        longDescription: "Big, bold fruit in orange, plum and green on a fresh mint ground. Our brightest baby blanket, and a happy one to lay out for play.",
        highlights: ["Colourful fruit design knitted in", "Bright, cheerful colours", "A generous size for babies and toddlers"],
        sizes: ["100 x 100 cm"],
        priceBySize: {},
        personalizable: false,
        colors: [
            { name: "Multicolour", image: "baby-blanket-fruit.jpg" }
        ]
    },

    "baby-blanket-dinosaur": {
        category: "Baby Throws & Blankets",
        categoryLink: "baby-blankets.html",
        name: "Dinosaur Baby Blanket",
        price: "\u20b93,000",
        priceNote: "",
        description: "An adventurous knitted blanket featuring playful dinosaur motifs on a soft cream ground.",
        longDescription: "Dinosaurs, snails and leaves wandering across a cream ground, in rust, mustard and black. For the little one who already has a favourite dinosaur.",
        highlights: ["Dinosaur design knitted into the blanket", "Cream ground with warm earthy colours", "A generous size for babies and toddlers"],
        sizes: ["100 x 100 cm"],
        priceBySize: {},
        personalizable: false,
        colors: [
            { name: "Cream", image: "baby-blanket-dinosaur.jpg" }
        ]
    },

    "baby-blanket-bunny": {
        category: "Baby Throws & Blankets",
        categoryLink: "baby-blankets.html",
        name: "Bunny Silhouette Baby Blanket",
        price: "\u20b93,000",
        priceNote: "",
        description: "A dreamy knitted blanket with a soft bunny silhouette print.",
        longDescription: "A single bunny silhouette in soft pink on cream. Delicate and simple, with a fine, light knit.",
        highlights: ["Bunny motif in soft pink", "Fine, light knit", "A generous size for babies and toddlers"],
        sizes: ["100 x 100 cm"],
        priceBySize: {},
        personalizable: false,
        colors: [
            { name: "Pink", image: "baby-blanket-bunny.jpg" }
        ]
    },

    "baby-blanket-scallop": {
        category: "Baby Throws & Blankets",
        categoryLink: "baby-blankets.html",
        name: "Scallop Print Baby Blanket",
        price: "\u20b93,000",
        priceNote: "",
        description: "A bright scallop print knitted in orange, blue and white for playful nursery styling.",
        longDescription: "Rows of scallops in orange, navy, sky blue and cream. A modern, graphic blanket that looks wonderful on a play mat.",
        highlights: ["Scallop pattern knitted in four colours", "Bright and graphic", "A generous size for babies and toddlers"],
        sizes: ["100 x 100 cm"],
        priceBySize: {},
        personalizable: false,
        colors: [
            { name: "Multicolour", image: "baby-blanket-scallop.jpg" }
        ]
    },

    "baby-blanket-giraffe": {
        category: "Baby Throws & Blankets",
        categoryLink: "baby-blankets.html",
        name: "Giraffe Baby Blanket",
        price: "\u20b93,000",
        priceNote: "",
        description: "A cherished knitted blanket featuring a friendly giraffe motif on a rich blue ground.",
        longDescription: "A friendly giraffe drawn in cream on a deep blue ground. A strong, simple design that babies love to look at.",
        highlights: ["Giraffe motif knitted into the blanket", "Deep blue and cream for strong contrast", "A generous size for babies and toddlers"],
        sizes: ["100 x 100 cm"],
        priceBySize: {},
        personalizable: false,
        colors: [
            { name: "Blue", image: "baby-blanket-giraffe.jpg" }
        ]
    },

    "baby-blanket-pink-solid": {
        category: "Baby Throws & Blankets",
        categoryLink: "baby-blankets.html",
        name: "Solid Pink Baby Blanket",
        price: "\u20b93,000",
        priceNote: "",
        description: "A simple, soft knitted blanket in a gentle solid pink.",
        longDescription: "A plain, soft pink blanket in a fine ribbed knit. Nothing to distract from how gentle it feels.",
        highlights: ["Single soft pink colour", "Fine ribbed knit", "A generous size for babies and toddlers"],
        sizes: ["100 x 100 cm"],
        priceBySize: {},
        personalizable: false,
        colors: [
            { name: "Pink", image: "baby-blanket-pink-solid.jpg" }
        ]
    },

    "baby-blanket-sailboat": {
        category: "Baby Throws & Blankets",
        categoryLink: "baby-blankets.html",
        name: "Sailboat Baby Blanket",
        price: "\u20b93,000",
        priceNote: "",
        description: "A knitted blanket in soft teal, patterned with sailboats and anchors.",
        longDescription: "Little sailboats and anchors on a bright aqua sea, framed with a cream border. Fresh, cheerful and a favourite for baby boys and girls alike.",
        highlights: ["Sailboats and anchors knitted into the blanket", "Aqua ground with a cream border", "A generous size for babies and toddlers"],
        sizes: ["100 x 100 cm"],
        priceBySize: {},
        personalizable: false,
        colors: [
            { name: "Teal", image: "baby-blanket-sailboat.jpg" }
        ]
    },

    "baby-blanket-personalized-bunny": {
        category: "Baby Throws & Blankets",
        categoryLink: "baby-blankets.html",
        name: "Personalized Bunny Baby Blanket",
        price: "\u20b93,000",
        priceNote: "",
        description: "A soft pink knitted blanket with a bunny motif, personalised with your little one's name.",
        longDescription: "Pink bunnies hopping across the blanket, with your little one's name knitted along it. Made to order, so it is theirs alone.",
        highlights: ["Your child's name knitted into the blanket", "Bunny pattern in pink and cream", "Made to order once you confirm the spelling"],
        sizes: ["100 x 100 cm"],
        priceBySize: {},
        personalizable: true,
        colors: [
            { name: "Pink", image: "baby-blanket-personalized-bunny.jpg" }
        ]
    },

    "baby-blanket-personalized-name": {
        category: "Baby Throws & Blankets",
        categoryLink: "baby-blankets.html",
        name: "Personalized Name Baby Blanket",
        price: "\u20b93,000",
        priceNote: "",
        description: "A soft knitted blanket personalised with your little one's name, available in two colourways.",
        longDescription: "A soft blanket with your little one's name knitted in large letters. Choose blue with smiling clouds or a gentle pink.",
        highlights: ["Your child's name knitted into the blanket", "Two colourways: Blue Clouds or Pink", "Made to order once you confirm the spelling"],
        sizes: ["100 x 100 cm"],
        priceBySize: {},
        personalizable: true,
        colors: [
            { name: "Blue Clouds", image: "baby-blanket-personalized-clouds.jpg" },
            { name: "Pink", image: "baby-blanket-personalized-pink.jpg" }
        ]
    },

    "laptop-sleeve-woven-stripe": {
        category: "Laptop Sleeves",
        categoryLink: "laptop-sleeves.html",
        name: "Woven Stripe Laptop Sleeve",
        price: "\u20b91,200",
        priceNote: "",
        description: "A structured laptop sleeve knitted in a graphic black, grey and cream stripe.",
        longDescription: "A soft sleeve in a black and cream textured stripe. Smart enough for a meeting, soft enough to carry bare in a tote.",
        highlights: ["Black and cream textured stripe", "Zip closure", "Fits laptops up to 14 inches"],
        sizes: ["Fits up to 14\u2033 laptops"],
        priceBySize: {},
        personalizable: false,
        colors: [
            { name: "Black/Cream", image: "laptop-sleeve-woven-stripe.jpg" }
        ]
    },

    "laptop-sleeve-grey-tweed": {
        category: "Laptop Sleeves",
        categoryLink: "laptop-sleeves.html",
        name: "Grey Tweed Laptop Sleeve",
        price: "\u20b91,200",
        priceNote: "",
        description: "A softly textured tweed-knit laptop sleeve in classic grey.",
        longDescription: "A soft sleeve in a grey and cream tweed-style knit. Understated, and it hides the marks of daily use.",
        highlights: ["Grey tweed-style knit", "Zip closure", "Fits laptops up to 14 inches"],
        sizes: ["Fits up to 14\u2033 laptops"],
        priceBySize: {},
        personalizable: false,
        colors: [
            { name: "Grey", image: "laptop-sleeve-grey-tweed.jpg" }
        ]
    },

    "laptop-sleeve-orange-tweed": {
        category: "Laptop Sleeves",
        categoryLink: "laptop-sleeves.html",
        name: "Orange Tweed Laptop Sleeve",
        price: "\u20b91,200",
        priceNote: "",
        description: "A softly textured tweed-knit laptop sleeve in a warm burnt orange.",
        longDescription: "A sleeve in a warm orange tweed-style knit. A cheerful thing to pull out of a work bag.",
        highlights: ["Orange tweed-style knit", "Zip closure", "Fits laptops up to 14 inches"],
        sizes: ["Fits up to 14\u2033 laptops"],
        priceBySize: {},
        personalizable: false,
        colors: [
            { name: "Orange", image: "laptop-sleeve-orange-tweed.jpg" }
        ]
    },

    "laptop-sleeve-cream-ribbed": {
        category: "Laptop Sleeves",
        categoryLink: "laptop-sleeves.html",
        name: "Cream Ribbed Laptop Sleeve",
        price: "\u20b91,200",
        priceNote: "",
        description: "A simple ribbed-knit laptop sleeve in a versatile cream.",
        longDescription: "A sleeve in cream with soft vertical ribs. Clean, pale and quietly smart.",
        highlights: ["Cream ribbed knit", "Zip closure", "Fits laptops up to 14 inches"],
        sizes: ["Fits up to 14\u2033 laptops"],
        priceBySize: {},
        personalizable: false,
        colors: [
            { name: "Cream", image: "laptop-sleeve-cream-ribbed.jpg" }
        ]
    },

    "laptop-sleeve-quilted": {
        category: "Laptop Sleeves",
        categoryLink: "laptop-sleeves.html",
        name: "Quilted Laptop Sleeve",
        price: "\u20b91,200",
        priceNote: "",
        description: "A softly quilted laptop sleeve, available in five colours.",
        longDescription: "A diamond-quilted sleeve with a soft, cushioned feel. Offered in a bright yellow and in calmer everyday colours.",
        highlights: ["Diamond quilted surface", "Zip closure", "Several colours, shown in the photos"],
        sizes: ["Fits up to 14\u2033 laptops"],
        priceBySize: {},
        personalizable: false,
        colors: [
            { name: "Yellow", image: "laptop-sleeve-quilted-yellow.jpg" },
            { name: "Charcoal", image: "laptop-sleeve-quilted-charcoal.jpg" },
            { name: "Grey", image: "laptop-sleeve-quilted-grey.jpg" },
            { name: "Brown", image: "laptop-sleeve-quilted-brown.jpg" },
            { name: "Beige", image: "laptop-sleeve-quilted-beige.jpg" }
        ]
    },

    "laptop-sleeve-hexagon-stripe": {
        category: "Laptop Sleeves",
        categoryLink: "laptop-sleeves.html",
        name: "Hexagon Stripe Laptop Sleeve",
        price: "\u20b91,200",
        priceNote: "",
        description: "A vibrant laptop sleeve knitted in a colourful hexagon and stripe print.",
        longDescription: "Candy-striped hexagons in pink, green, orange and blue. A sleeve that is hard to lose in a bag, with a matching pouch shown in the photo.",
        highlights: ["Multicolour hexagon stripe design", "Zip closure", "Fits laptops up to 14 inches"],
        sizes: ["Fits up to 14\u2033 laptops"],
        priceBySize: {},
        personalizable: false,
        colors: [
            { name: "Multicolour", image: "laptop-sleeve-hexagon-stripe.jpg" }
        ]
    },

    "pouch-fern": {
        category: "Knit Pouches",
        categoryLink: "pouches.html",
        name: "Fern Print Pouch",
        price: "\u20b91,200",
        priceNote: "",
        description: "A soft knitted pouch featuring a fern leaf print on a sage ground.",
        longDescription: "A zip pouch in a green and cream fern pattern. The right size for chargers, make-up or the small things that go missing in a bag.",
        highlights: ["Fern pattern in green and cream", "Zip closure", "A neat, useful size"],
        sizes: ["24 x 17 cm"],
        priceBySize: {},
        personalizable: false,
        colors: [
            { name: "Green", image: "pouch-fern.jpg" }
        ]
    },

    "pouch-christmas-tree": {
        category: "Knit Pouches",
        categoryLink: "pouches.html",
        name: "Christmas Tree Pouch",
        price: "\u20b91,200",
        priceNote: "",
        description: "A festive boucle pouch knitted with a repeating Christmas tree print.",
        longDescription: "A plush zip pouch with white Christmas trees on red. A neat little gift, or a festive home for cards and cables.",
        highlights: ["White Christmas trees on red", "Zip closure", "A neat, useful size"],
        sizes: ["24 x 17 cm"],
        priceBySize: {},
        personalizable: false,
        colors: [
            { name: "Red", image: "pouch-christmas-tree.jpg" }
        ]
    },

    "pouch-cream-textured": {
        category: "Knit Pouches",
        categoryLink: "pouches.html",
        name: "Textured Cream Pouch",
        price: "\u20b91,200",
        priceNote: "",
        description: "A simple, versatile knitted pouch in a soft textured cream.",
        longDescription: "A plain zip pouch in a soft textured cream. Simple, useful and easy to give.",
        highlights: ["Textured cream knit", "Zip closure", "A neat, useful size"],
        sizes: ["24 x 17 cm"],
        priceBySize: {},
        personalizable: false,
        colors: [
            { name: "Cream", image: "pouch-cream-textured.jpg" }
        ]
    },

    "toy-cloud": {
        category: "Designer Cushions",
        categoryLink: "cushions.html",
        name: "Cloud Shaped Cushion",
        price: "\u20b9900",
        priceNote: "",
        description: "A smiling cloud-shaped knitted cushion in soft cream.",
        longDescription: "A soft cloud with rosy cheeks and a sleepy smile, knitted in cream. Part cushion, part cuddle, and very much at home on a child's bed.",
        highlights: ["Cloud shaped and softly filled", "Textured knit with a stitched face", "A cuddly cushion for a nursery"],
        sizes: [],
        priceBySize: {},
        personalizable: false,
        colors: [
            { name: "Cream", image: "toy-cloud.jpg" }
        ]
    },

    "toy-cat-face": {
        category: "Designer Cushions",
        categoryLink: "cushions.html",
        name: "Cat Face Shaped Cushion",
        price: "\u20b9900",
        priceNote: "",
        description: "A round, friendly cat-face knitted cushion in soft grey.",
        longDescription: "A round grey cat with pointed ears, a pink nose and stitched whiskers. Big enough to hug properly.",
        highlights: ["Cat shaped and softly filled", "Stitched face with a pink nose", "Made for cuddles and bedtime stories"],
        sizes: [],
        priceBySize: {},
        personalizable: false,
        colors: [
            { name: "Grey", image: "toy-cat-face.jpg" }
        ]
    },

    "toy-ball": {
        category: "Designer Cushions",
        categoryLink: "cushions.html",
        name: "Ball Shaped Cushion",
        price: "\u20b9800",
        priceNote: "",
        description: "A playful round knitted cushion, available in a bold polka dot or soft checkerboard pattern.",
        longDescription: "A soft knitted ball in two patterns: playful polka dots or a gentle patchwork check. Light, squashy and easy for small hands to hold.",
        highlights: ["Ball shaped and softly filled", "Two designs: polka dot or checker", "A soft first toy for a nursery"],
        sizes: [],
        priceBySize: {},
        personalizable: false,
        colors: [
            { name: "Polka Dot", image: "toy-ball-polka-dot.jpg" },
            { name: "Checker", image: "toy-ball-checker.jpg" }
        ]
    },

    "toy-heart": {
        category: "Designer Cushions",
        categoryLink: "cushions.html",
        name: "Heart Shaped Cushion",
        price: "\u20b9900",
        priceNote: "",
        description: "A soft heart-shaped knitted cushion in a gentle cream tone.",
        longDescription: "A plump heart in textured cream knit. A simple, loving shape that suits a nursery as well as a grown-up's bed.",
        highlights: ["Heart shaped and softly filled", "Textured cream knit", "A thoughtful gift for a new baby or a wedding"],
        sizes: [],
        priceBySize: {},
        personalizable: false,
        colors: [
            { name: "Cream", image: "toy-heart.jpg" }
        ]
    },

    "toy-star": {
        category: "Designer Cushions",
        categoryLink: "cushions.html",
        name: "Star Shaped Cushion",
        price: "\u20b9900",
        priceNote: "",
        description: "A star-shaped knitted cushion finished with a soft chevron texture.",
        longDescription: "A five-pointed star in dusty pink with a fine knitted pattern. A gentle accent for a bed or a reading nook.",
        highlights: ["Star shaped and softly filled", "Dusty pink with a fine pattern", "Lovely grouped with the cloud and heart"],
        sizes: [],
        priceBySize: {},
        personalizable: false,
        colors: [
            { name: "Pink", image: "toy-star.jpg" }
        ]
    },

    "toy-fish": {
        category: "Designer Cushions",
        categoryLink: "cushions.html",
        name: "Fish Shaped Cushion",
        price: "\u20b9900",
        priceNote: "",
        description: "A charming fish-shaped knitted cushion finished with a soft fringed tail.",
        longDescription: "A friendly round fish in cream knit, with a flapping fin and a stitched eye. One for the child who loves the sea.",
        highlights: ["Fish shaped and softly filled", "Textured cream knit with a fin and tail", "A playful cushion for a child's room"],
        sizes: [],
        priceBySize: {},
        personalizable: false,
        colors: [
            { name: "Cream", image: "toy-fish.jpg" }
        ]
    },

};

const CATEGORY_DETAILS = {
    "Luxe Throws": { material: "100% cotton knit", feel: "Soft, light and breathable", bestFor: "Sofas, beds and cosy evenings" },
    "Baby Throws & Blankets": { material: "100% cotton knit", feel: "Soft, light and breathable", bestFor: "Cots, prams, play mats and cuddles" },
    "Weighted Blankets": { material: "Cotton knit", feel: "Soft, with a gentle, even weight", bestFor: "Settling down at the end of the day" },
    "Designer Cushions": { material: "Knitted, softly filled", feel: "Soft and plush to the touch", bestFor: "Nurseries, sofas and beds" },
    "Laptop Sleeves": { material: "Knitted sleeve with zip closure", feel: "Soft and protective", bestFor: "Carrying your laptop in style" },
    "Knit Pouches": { material: "Knitted zip pouch", feel: "Soft and useful", bestFor: "Chargers, make-up and small essentials" }
};

function getDetailsRows(product) {
    const cat = CATEGORY_DETAILS[product.category] || {};
    const rows = [];
    if (cat.material) rows.push(["Material", cat.material]);
    if (cat.feel) rows.push(["Feel", cat.feel]);
    if (product.sizes.length) rows.push(["Size", product.sizes.join(" / ")]);
    if (cat.bestFor) rows.push(["Best for", cat.bestFor]);
    if (product.personalizable) rows.push(["Personalised", "Name knitted in, made to order"]);
    rows.push(["Colours", product.colors.map(c => c.name).join(", ")]);
    rows.push(["Made in", "Our own unit, Gurugram, India"]);
    rows.push(["Country of origin", "India"]);
    rows.push(["Net quantity", "1 piece"]);
    rows.push(["Price", "Inclusive of all taxes"]);
    return rows;
}

function getPairs(productId, product) {
    const ids = Object.keys(PRODUCTS).filter((id) => id !== productId && PRODUCTS[id].category === product.category);
    return ids.slice(0, 3).map((id) => ({ id: id, product: PRODUCTS[id] }));
}

document.addEventListener("DOMContentLoaded", () => {

    const params = new URLSearchParams(window.location.search);
    const requestedId = params.get("id");
    const productId = PRODUCTS[requestedId] ? requestedId : "throw-christmas-tree";
    const product = PRODUCTS[productId];

    const mainImage = document.getElementById("main-image");
    const thumbnailRow = document.getElementById("thumbnail-row");
    const colorSwatches = document.getElementById("color-swatches");
    const selectedColourLabel = document.getElementById("selected-colour");
    const optionGroup = document.getElementById("option-group");
    const lightbox = document.getElementById("lightbox");
    const lightboxImage = document.getElementById("lightbox-image");
    const breadcrumbCategory = document.getElementById("breadcrumb-category");
    const personalizeField = document.getElementById("personalize-field");
    const whatsappLink = document.getElementById("whatsapp-link");
    const instagramLink = document.getElementById("instagram-link");
    const contactWhatsapp = document.getElementById("contact-whatsapp");
    const contactInstagram = document.getElementById("contact-instagram");

    document.title = product.name + " | Thistle & Thread";
    breadcrumbCategory.textContent = product.category;
    breadcrumbCategory.href = product.categoryLink;
    document.getElementById("breadcrumb-name").textContent = product.name;
    document.getElementById("product-name").textContent = product.name;
    const productPriceEl = document.getElementById("product-price");
    productPriceEl.textContent = product.price;
    document.getElementById("product-description").textContent = product.description;

    const longDescEl = document.getElementById("product-long-description");
    if (longDescEl) longDescEl.textContent = product.longDescription || product.description;

    const highlightsEl = document.getElementById("product-highlights");
    if (highlightsEl) {
        highlightsEl.innerHTML = "";
        (product.highlights || []).forEach((point) => {
            const li = document.createElement("li");
            li.textContent = point;
            highlightsEl.appendChild(li);
        });
    }

    const detailsTableEl = document.getElementById("details-table");
    if (detailsTableEl) {
        detailsTableEl.innerHTML = "";
        getDetailsRows(product).forEach(([label, value]) => {
            const row = document.createElement("div");
            row.className = "details-row";
            const labelEl = document.createElement("span");
            labelEl.className = "details-label";
            labelEl.textContent = label;
            const valueEl = document.createElement("span");
            valueEl.className = "details-value";
            valueEl.textContent = value;
            row.appendChild(labelEl);
            row.appendChild(valueEl);
            detailsTableEl.appendChild(row);
        });
    }

    const pairsSection = document.getElementById("pairs-with-section");
    const pairsGrid = document.getElementById("pairs-grid");
    if (pairsSection && pairsGrid) {
        const pairs = getPairs(productId, product);
        pairsGrid.innerHTML = "";
        if (pairs.length) {
            pairsSection.style.display = "";
            pairs.forEach(({ id, product: p }) => {
                const a = document.createElement("a");
                a.className = "pair-card";
                a.href = "product.html?id=" + id;
                const img = document.createElement("img");
                img.src = p.colors[0].image;
                img.alt = p.name;
                const name = document.createElement("span");
                name.textContent = p.name;
                a.appendChild(img);
                a.appendChild(name);
                pairsGrid.appendChild(a);
            });
        } else {
            pairsSection.style.display = "none";
        }
    }

    const priceNoteEl = document.getElementById("product-price-note");
    if (product.priceNote) {
        priceNoteEl.textContent = product.priceNote;
        priceNoteEl.style.display = "";
    } else {
        priceNoteEl.style.display = "none";
    }

    const sizeRow = document.getElementById("size-row");
    const sizeGroup = document.getElementById("size-group");
    const sizeSwatches = document.getElementById("size-swatches");
    const selectedSizeLabel = document.getElementById("selected-size");
    let currentSize = "";

    if (product.sizes.length > 1) {
        sizeRow.style.display = "none";
        sizeGroup.style.display = "";
        sizeSwatches.innerHTML = "";
        currentSize = product.sizes[0];
        selectedSizeLabel.textContent = currentSize;
        if (product.priceBySize[currentSize]) {
            productPriceEl.textContent = product.priceBySize[currentSize];
        }

        product.sizes.forEach((s, i) => {
            const sizeBtn = document.createElement("button");
            sizeBtn.type = "button";
            sizeBtn.className = "variant-pill";
            sizeBtn.textContent = s;
            sizeBtn.classList.toggle("active", i === 0);
            sizeBtn.setAttribute("aria-label", "Select size " + s);

            sizeBtn.addEventListener("click", () => {
                currentSize = s;
                selectedSizeLabel.textContent = s;
                [...sizeSwatches.children].forEach((el) => el.classList.remove("active"));
                sizeBtn.classList.add("active");
                if (product.priceBySize[currentSize]) {
                    productPriceEl.textContent = product.priceBySize[currentSize];
                }
            });

            sizeSwatches.appendChild(sizeBtn);
        });
    } else if (product.sizes.length === 1) {
        sizeGroup.style.display = "none";
        sizeRow.style.display = "";
        currentSize = product.sizes[0];
        document.getElementById("product-size").textContent = currentSize;
    } else {
        sizeGroup.style.display = "none";
        sizeRow.style.display = "none";
    }

    if (product.colors.length > 1) {
        optionGroup.style.display = "";
    } else {
        optionGroup.style.display = "none";
    }

    if (product.personalizable) {
        personalizeField.style.display = "";
    } else {
        personalizeField.style.display = "none";
    }

    whatsappLink.href = WHATSAPP_LINK;
    instagramLink.href = INSTAGRAM_LINK;
    contactWhatsapp.href = WHATSAPP_LINK;
    contactInstagram.href = INSTAGRAM_LINK;

    let currentColorIndex = 0;

    function renderColor(index){

        currentColorIndex = index;
        const color = product.colors[index];

        mainImage.src = color.image;
        mainImage.alt = product.name + " in " + color.name;
        lightboxImage.src = color.image;
        lightboxImage.alt = mainImage.alt;
        selectedColourLabel.textContent = color.name;

        [...colorSwatches.children].forEach((swatch, i) => {
            swatch.classList.toggle("active", i === index);
        });

        [...thumbnailRow.children].forEach((thumb, i) => {
            thumb.classList.toggle("active", i === index);
        });

    }

    colorSwatches.innerHTML = "";
    thumbnailRow.innerHTML = "";

    product.colors.forEach((color, index) => {

        const swatch = document.createElement("button");
        swatch.type = "button";
        swatch.className = "variant-pill";
        swatch.textContent = color.name;
        swatch.setAttribute("aria-label", "Select " + color.name);

        swatch.addEventListener("click", () => renderColor(index));
        colorSwatches.appendChild(swatch);

        const thumb = document.createElement("button");
        thumb.type = "button";
        thumb.className = "thumbnail";
        thumb.setAttribute("aria-label", "Preview " + color.name);

        const thumbImg = document.createElement("img");
        thumbImg.src = color.image;
        thumbImg.alt = product.name + " in " + color.name;
        thumb.appendChild(thumbImg);

        thumb.addEventListener("click", () => renderColor(index));
        thumbnailRow.appendChild(thumb);

    });

    renderColor(0);

    (function injectProductSchema(){
        const parsePrice = (s) => parseInt(String(s).replace(/[^\d]/g, ""), 10);
        const baseUrl = "https://thistleandthread.in/";
        const offer = {};
        const sizePrices = product.sizes.length > 1
            ? Object.values(product.priceBySize).map(parsePrice)
            : [parsePrice(product.price)];

        if (sizePrices.length > 1) {
            offer["@type"] = "AggregateOffer";
            offer.lowPrice = Math.min(...sizePrices);
            offer.highPrice = Math.max(...sizePrices);
            offer.priceCurrency = "INR";
            offer.offerCount = sizePrices.length;
        } else {
            offer["@type"] = "Offer";
            offer.price = sizePrices[0];
            offer.priceCurrency = "INR";
            offer.availability = "https://schema.org/InStock";
        }

        const schema = {
            "@context": "https://schema.org",
            "@type": "Product",
            name: product.name,
            description: product.longDescription || product.description,
            image: baseUrl + product.colors[0].image,
            sku: productId,
            brand: { "@type": "Brand", name: "Thistle & Thread" },
            offers: offer
        };

        const tag = document.createElement("script");
        tag.type = "application/ld+json";
        tag.textContent = JSON.stringify(schema);
        document.head.appendChild(tag);
    })();

    function openLightbox(){
        lightbox.classList.add("open");
    }

    function closeLightbox(){
        lightbox.classList.remove("open");
    }

    document.getElementById("preview-btn").addEventListener("click", (e) => {
        e.stopPropagation();
        openLightbox();
    });

    document.getElementById("main-image-wrap").addEventListener("click", openLightbox);
    document.getElementById("lightbox-close").addEventListener("click", closeLightbox);

    lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeLightbox();
    });

    const addToCartBtn = document.getElementById("add-to-cart-btn");

    addToCartBtn.addEventListener("click", () => {
        const color = product.colors[currentColorIndex];
        const personalizeInput = document.getElementById("personalize-input");
        const personalizeName = product.personalizable && personalizeInput
            ? personalizeInput.value.trim()
            : "";

        addToCart({
            productId: productId,
            name: product.name,
            variantName: color.name,
            variantImage: color.image,
            personalizeName: personalizeName,
            size: currentSize,
            quantity: 1
        });

        const original = addToCartBtn.textContent;
        addToCartBtn.textContent = "Added ✓";
        setTimeout(() => { addToCartBtn.textContent = original; }, 1500);
    });

});
