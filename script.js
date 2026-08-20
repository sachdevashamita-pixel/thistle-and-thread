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
        sizes: [],
        priceBySize: {},
        personalizable: false,
        colors: [
            { name: "Cream", image: "toy-fish.jpg" }
        ]
    },

};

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
