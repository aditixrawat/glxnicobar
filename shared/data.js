/* Gully Labs x Nicobar: one source of truth for all three microsites.
   Sources: names, colours, styles and prices from "NICO Touchpoints _ INTERNAL.xlsx" (nomenclature tab);
   concept, packaging and teaser from "NicoGully_internal.pptx"; launch date from the page request (24/12/2026);
   photos from the E-COM SHOOT folders (PRODUCT 1-5, men and women).
   Anything marked TODO is not in the brief and must be confirmed before launch. */
window.NG = {
  launch: "2026-12-24T00:00:00+05:30",
  collab: { a: "Gully Labs", b: "Nicobar" },
  logoGully: "https://gullylabs.com/cdn/shop/files/image_25_9aaed497-40c5-4b63-87e3-c7e933171a81.png?v=1776683931&width=328",
  concept: {
    q: "What happens when a little play finds its way into the everyday?",
    name: "Gully at Work",
    body: "Gully at Work brings playfulness into the otherwise mundane, structured world of corporate life. It takes the familiar setting of an office and places it in an unexpected world of whimsy, a juxtaposition between the routine of work and the spontaneity of play.",
    body2: "That contrast is the Gully at Play philosophy: where the ordinary meets the extraordinary, and even the most mundane moments are made a little more fun. The NicoGully shoes are the catalyst for the shift."
  },
  packaging: ["Inner box", "Sleeve", "Scarf collectible", "Charms"],
  /* Stores carrying the collection, from the "Gully Labs x Nicobar Store Locations" sheet
     (docs.google.com/spreadsheets/d/1t1j9GSfERAtU0EKENjroIZ4WwPN1x-laMNdUr3WHC5U, read 18 Dec 2026).
     The sheet has no hours or phones; the two Gully Labs phone numbers are from gullylabs.com/pages/find-a-store.
     type must be "Nicobar" or "Gully Labs". */
  stores: [
    {"type": "Nicobar", "name": "Ahmedabad", "city": "Ahmedabad", "address": "G12, One 42, B/H Ashok Vatika, Bopal Road, Ambli, Ahmedabad 380058", "hours": "", "phone": "", "map": "https://www.google.com/maps/place/?q=place_id:ChIJfSgYZbWbXjkRe8Rq-JMIR28"},
    {"type": "Nicobar", "name": "Lavelle Road", "city": "Bangalore", "address": "4, Walton Rd, off Lavelle Road, above Good Earth, Bengaluru 560001", "hours": "", "phone": "", "map": "https://www.google.com/maps/place/?q=place_id:ChIJDaYxhXkWrjsRfxBcTNndueE"},
    {"type": "Nicobar", "name": "Mall of Asia", "city": "Bangalore", "address": "UG-50, Upper Ground Floor, Phoenix Mall of Asia, Bellary Road, Bengaluru", "hours": "", "phone": "", "map": "https://www.google.com/maps/place/?q=place_id:ChIJ4VsKvsAZrjsRf4MZnK9Pvjs"},
    {"type": "Nicobar", "name": "Indiranagar", "city": "Bangalore", "address": "961, Ground Floor, HAL 2nd Stage, Indiranagar, Bengaluru 560008", "hours": "", "phone": "", "map": "https://www.google.com/maps/place/?q=place_id:ChIJ9Rsck_AVrjsR0vP_4rwLNg0"},
    {"type": "Nicobar", "name": "Chandigarh", "city": "Chandigarh", "address": "Ground Floor, SCO No. 1, Madhya Marg, Sector 7-C, Chandigarh 160019", "hours": "", "phone": "", "map": "https://www.google.com/maps/place/?q=place_id:ChIJA2XE7m_tDzkRdmC8spl8Esc"},
    {"type": "Nicobar", "name": "Chennai", "city": "Chennai", "address": "7/4, Ground Floor, Rutland Gate 5th St, Thousand Lights, Chennai 600006", "hours": "", "phone": "", "map": "https://www.google.com/maps/place/?q=place_id:ChIJGVv2e2pmUjoRYeasu0MS7jU"},
    {"type": "Nicobar", "name": "Grand Ireo, Gurugram", "city": "Delhi NCR", "address": "Unit 19, Ground Floor, Grand View High Street, Sector 58, Gurugram 122098", "hours": "", "phone": "", "map": "https://www.google.com/maps/place/?q=place_id:ChIJh28YS7EhDTkRaeQqFnwAotg"},
    {"type": "Nicobar", "name": "Sultanpur, MG Road", "city": "Delhi NCR", "address": "Showroom No. 6, 145 Mehrauli-Gurgaon Rd, Sultanpur, New Delhi 110030", "hours": "", "phone": "", "map": "https://www.google.com/maps/place/?q=place_id:ChIJjfCmi_ofDTkRmX_ye9RiTV4"},
    {"type": "Nicobar", "name": "DLF Mall of India, Noida", "city": "Delhi NCR", "address": "Shop F272A, First Floor, DLF Mall of India, Sector 18, Noida 201301", "hours": "", "phone": "", "map": "https://www.google.com/maps/place/?q=place_id:ChIJL1ue4H7lDDkR6ZsUEIElsJI"},
    {"type": "Nicobar", "name": "DLF Avenue Mall, Saket", "city": "Delhi NCR", "address": "Shop 263-264, First Floor, DLF Avenue, Saket, New Delhi 110017", "hours": "", "phone": "", "map": "https://www.google.com/maps/place/?q=place_id:ChIJbXhCFEjhDDkRSRiMywXjj6M"},
    {"type": "Nicobar", "name": "Vasant Vihar, Delhi", "city": "Delhi NCR", "address": "Ground Floor, Building No. 3, Basant Lok Market, Vasant Vihar, New Delhi 110057", "hours": "", "phone": "", "map": "https://www.google.com/maps/place/?q=place_id:ChIJP1a0q78dDTkRLJVtUwCjYK8"},
    {"type": "Nicobar", "name": "Ambience Mall, Gurugram", "city": "Delhi NCR", "address": "Ambience Island, DLF Phase 3, Sector 24, Gurugram 122010", "hours": "", "phone": "", "map": "https://www.google.com/maps/place/?q=place_id:ChIJ9S_lYhIZDTkRIZkc7wmDYaQ"},
    {"type": "Nicobar", "name": "Khan Market, Delhi", "city": "Delhi NCR", "address": "31A-31B, Ground Floor, Khan Market, New Delhi 110003", "hours": "", "phone": "", "map": "https://www.google.com/maps/place/?q=place_id:ChIJv4UlnevjDDkRWJneA8P2fAo"},
    {"type": "Nicobar", "name": "GK2, M Block Market", "city": "Delhi NCR", "address": "M-1, Ground & Mezzanine, M Block Market, Greater Kailash II, New Delhi 110048", "hours": "", "phone": "", "map": "https://www.google.com/maps/place/?q=place_id:ChIJEwimP2njDDkRjz1XfxwTwpc"},
    {"type": "Nicobar", "name": "Banjara Hills", "city": "Hyderabad", "address": "8-2-686/D, Road No. 12, Banjara Hills, Hyderabad 500034", "hours": "", "phone": "", "map": "https://www.google.com/maps/place/?q=place_id:ChIJwzHp8SeXyzsRmrAuAOPK01o"},
    {"type": "Nicobar", "name": "Kolkata", "city": "Kolkata", "address": "13, Wood Burn Rd, Bhowanipore, Kolkata 700020", "hours": "", "phone": "", "map": "https://www.google.com/maps/place/?q=place_id:ChIJyei2l2x3AjoRR-wjiCstyL0"},
    {"type": "Nicobar", "name": "Ludhiana", "city": "Ludhiana", "address": "Unit 22, Ground Floor, Paragon Waterfront, Barewal Awana, Ludhiana 141001", "hours": "", "phone": "", "map": "https://www.google.com/maps/place/?q=place_id:ChIJefSVWguBGjkRXb_4J1goPkU"},
    {"type": "Nicobar", "name": "Palladium", "city": "Mumbai", "address": "S-26, 2nd Floor, Phoenix Palladium, High Street Phoenix, Lower Parel, Mumbai 400013", "hours": "", "phone": "", "map": "https://www.google.com/maps/place/?q=place_id:ChIJy90jBkTP5zsRg_-_yd8nm18"},
    {"type": "Nicobar", "name": "Kala Ghoda", "city": "Mumbai", "address": "Rope Walk Ln, Kala Ghoda, Fort, Mumbai 400001", "hours": "", "phone": "", "map": "https://www.google.com/maps/place/?q=place_id:ChIJMzEboMPR5zsRsf7onb-eYp0"},
    {"type": "Nicobar", "name": "Bandra", "city": "Mumbai", "address": "34, Gurunanak Rd, Bandra West, Mumbai 400050", "hours": "", "phone": "", "map": "https://www.google.com/maps/place/?q=place_id:ChIJPYwbRxbJ5zsRLbwvkZIu6Sg"},
    {"type": "Nicobar", "name": "Jio World", "city": "Mumbai", "address": "Unit F, 1st Floor, Jio World Drive, BKC, Bandra East, Mumbai 400052", "hours": "", "phone": "", "map": "https://www.google.com/maps/place/?q=place_id:ChIJ-THdzWbJ5zsRwuYSw0jilXc"},
    {"type": "Nicobar", "name": "Juhu", "city": "Mumbai", "address": "Balvir Bungalow, 27 Juhu Rd, Juhu, Mumbai 400049", "hours": "", "phone": "", "map": "https://www.google.com/maps/place/?q=place_id:ChIJcVys_cHJ5zsR08CwjCIPdDg"},
    {"type": "Gully Labs", "name": "Panchsheel Park (Flagship)", "city": "Delhi NCR", "address": "Local Shopping Center, 14, Panchsheel Park, New Delhi 110017", "hours": "", "phone": "+91 99102 77889", "map": "https://www.google.com/maps/place/?q=place_id:ChIJm_2zSsTjDDkR1q-xfzRur6c"},
    {"type": "Gully Labs", "name": "Indiranagar", "city": "Bangalore", "address": "502, Chinmaya Mission Hospital Rd, Indiranagar 1st Stage, Bengaluru 560038", "hours": "", "phone": "+91 81233 22627", "map": "https://www.google.com/maps/place/?q=place_id:ChIJEzsBtVoXrjsRhp7WYAVEgC4"}
  ],
  teaser: "Leopards and Ladders",
  /* Scenes from the campaign film plan (deck slide 14, marked tentative). Film and campaign stills are not in the brief yet. */
  scenes: [
    { who: "The actor", does: "shows a left and right profile", shot: "Shoes from every angle" },
    { who: "The editor", does: "edits on a laptop, one leg crossed", shot: "Feet crossing" },
    { who: "The office person", does: "takes a call, legs on the table", shot: "Walking, legs up" },
    { who: "The cameraperson", does: "gives a thumbs up behind the tripod", shot: "Shoes and tripod legs" },
    { who: "The make-up artist", does: "roams around the talent", shot: "Shoes roaming" },
    { who: "The painter", does: "moves around a large canvas", shot: "Shoes beside the canvas" },
    { who: "The listener", does: "vibes to music on wired earphones", shot: "Moving legs" },
    { who: "The reader", does: "reads in power glasses", shot: "Legs, close up" }
  ],
  /* Size runs as on the store (collection 509127786780, read 23 Dec 2026). */
  sizes: { MEN: [7, 8, 9, 10], WOMEN: [4, 5, 6, 7] },
  /* Size chart as printed on the gullylabs.com product page (Gully Number 001, read 23 Dec 2026): [UK, EU, US, length cm].
     TODO: confirm the Nicobar pairs follow the same fit. */
  sizeChart: {
    MEN: [[6, 40, 7, 26.1], [7, 41, 8, 26.7], [8, 42, 9, 27.5], [9, 43, 10, 28.1], [10, 44, 11, 28.8], [11, 45, 12, 29.5], [12, 46, 13, 30.1]],
    WOMEN: [[3, 36, 4, 23.7], [4, 37, 5, 24.3], [5, 38, 6, 25.0], [6, 39, 7, 25.7], [7, 40, 8, 26.3], [8, 41, 9, 27.0]]
  },
  shop: {
    collectionUrl: "https://gullylabs.com/collections/gully-labs-x-nicobar",
    checkoutUrl: "https://gullylabs.com/cart",
    handles: {
      "indian-ocean": { MEN: "gully-labs-x-nicobar-indian-ocean-navy", WOMEN: "gully-labs-x-nicobar-indian-ocean-navy-for-women" },
      "trail-grey": { MEN: "gully-labs-x-nicobar-leopards-trail-grey", WOMEN: "gully-labs-x-nicobar-leopards-trail-grey-for-women" },
      "trail-blue-mule": { MEN: "gully-labs-x-nicobar-leopards-trail-blue", WOMEN: "gully-labs-x-nicobar-leopards-trail-blue-for-women" },
      "rhodo-cream": { MEN: "gully-labs-x-nicobar-rhodo-bloom-cream", WOMEN: "gully-labs-x-nicobar-rhodo-bloom-cream-for-women" },
      "rhodo-mahogany": { MEN: "gully-labs-x-nicobar-rhodo-bloom-mahogany", WOMEN: "gully-labs-x-nicobar-rhodo-bloom-mahogany-for-women" }
    }
  },
  products: [
    { id: "indian-ocean", n: "01", name: "Indian Ocean", colour: "Navy", style: "Sneaker", price: 9990, hex: "#1F2A45", ink: "#fff",
      line: "Navy patchwork, a red star at the tongue and an elephant at the heel.",
      notes: ["Patchwork navy upper", "Red star tongue tag", "Elephant at the heel"] },
    { id: "trail-grey", n: "02", name: "Leopard's Trail", colour: "Grey", style: "Sneaker", price: 8990, hex: "#5D6066", ink: "#fff",
      line: "Slate grey with a chequered panel along the side and a gum-tone sole.",
      notes: ["Chequered side panel", "Red star tongue tag", "Gum-tone sole"] },
    { id: "trail-blue-mule", n: "03", name: "Leopard's Trail", colour: "Blue", style: "Mule", price: 8990, hex: "#A9BED3", ink: "#14213b",
      line: "The open-back one. Powder-blue check, striped trim and a red lining.",
      notes: ["Open back", "Powder-blue check", "Striped trim"] },
    { id: "rhodo-cream", n: "04", name: "Rhodo Bloom", colour: "Cream", style: "Sneaker", price: 9990, hex: "#EDE4D6", ink: "#14213b",
      line: "Red rhododendrons in full bloom across a cream upper, navy along the laces.",
      notes: ["Rhododendron print", "Navy lace panel", "Red star tongue tag"] },
    { id: "rhodo-mahogany", n: "05", name: "Rhodo Bloom", colour: "Mahogany", style: "Sneaker", price: 9990, hex: "#3B2724", ink: "#fff",
      line: "The darker bloom. Mahogany upper, contrast stitching, flowers at the heel.",
      notes: ["Mahogany upper", "Contrast stitching", "Rhododendrons at the heel"] }
  ],
  views: ["three-q", "profile", "top", "back", "sole", "detail", "laces", "angle", "pair", "box"],
  viewName: { "three-q": "Three-quarter", profile: "Profile", top: "Top", back: "Heel", sole: "Sole", detail: "Lace A", laces: "Lace B", angle: "Angle", pair: "Pair", box: "In the box" }
};
NG.img = function (id, view, g, base) {
  var w = (g === "WOMEN" && (view === "profile" || view === "three-q" || view === "top")) ? "W" : "M";
  return (base || "../assets/") + id + "-" + w + "-" + view + ".jpg";
};
NG.full = function (p) { return "Gully Labs X Nicobar - " + p.name + " (" + p.colour + ")"; };
NG.inr = function (n) { return "₹" + n.toLocaleString("en-IN"); };
NG.find = function (id) { return NG.products.filter(function (p) { return p.id === id; })[0]; };
