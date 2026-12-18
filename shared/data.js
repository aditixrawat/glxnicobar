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
  /* Gully Labs stores from gullylabs.com/pages/find-a-store (read 18 Dec 2026; that page lists no opening hours).
     TODO: confirm with the Gully Labs retail team that every store below carries the collection, and add hours.
     TODO: Nicobar stores still to come from the Nicobar retail team.
     type must be "Nicobar" or "Gully Labs". */
  stores: [
    { type: "Gully Labs", name: "Gully Labs Flagship, Panchsheel", city: "New Delhi", address: "Local Shopping Center, 14, Panchsheel Park, New Delhi, Delhi 110017", hours: "", phone: "+91 99102 77889", map: "https://maps.app.goo.gl/Dd1G9cFU6N2XnAo38" },
    { type: "Gully Labs", name: "Broadway, Ambience Mall", city: "New Delhi", address: "Ground Floor, Ambience Mall, Vasant Kunj II, Vasant Kunj, New Delhi, Delhi 110070", hours: "", phone: "079493 31969", map: "https://maps.app.goo.gl/w6JPRBadpkqVKkLZ8" },
    { type: "Gully Labs", name: "Gully Labs Flagship, Indiranagar", city: "Bengaluru", address: "502, Chinmaya Mission Hospital Rd, Indira Nagar 1st Stage, Bengaluru, Karnataka 560038", hours: "", phone: "+91 81233 22627", map: "https://maps.app.goo.gl/iNXeLPs6ntzAiDnAA" },
    { type: "Gully Labs", name: "Broadway, Bandra", city: "Mumbai", address: "CTS No. F/1080, Corner of Hill Rd, Bandra West, Mumbai, Maharashtra 400050", hours: "", phone: "079493 31969", map: "https://maps.app.goo.gl/NnuyoFUFcybsKRk26" },
    { type: "Gully Labs", name: "Broadway, Banjara Hills", city: "Hyderabad", address: "Road No. 2, next to Park Hyatt, Sri Nagar Colony, Kamalapuri Colony, Banjara Hills, Hyderabad, Telangana 500034", hours: "", phone: "079493 31969", map: "https://maps.app.goo.gl/i1sFVqiVoq9spkJA8" },
    { type: "Gully Labs", name: "Broadway, Koregaon Park", city: "Pune", address: "Kopa Mall, Koregaon Park Annexe, Koregaon Park, Pune, Maharashtra 411001", hours: "", phone: "079493 31969", map: "https://maps.app.goo.gl/1brNP6y4MKeecewN6" },
    { type: "Gully Labs", name: "Unconventional, Alipore", city: "Kolkata", address: "1st Floor, Legend Landmark : Eastern Diagnostics, 5C, Alipore Park Rd, Alipore, Kolkata, West Bengal 700027", hours: "", phone: "070445 95966", map: "https://maps.app.goo.gl/oCthLTuASWBWnaWa9" },
    { type: "Gully Labs", name: "Superkicks, Malviya Nagar", city: "Jaipur", address: "WTP, LG-09, Jawahar Lal Nehru Marg, D-Block, Malviya Nagar, Jaipur, Rajasthan 302017", hours: "", phone: "093513 17281", map: "https://maps.app.goo.gl/zPC7PWD7J1ARJrYEA" }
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
  /* Size runs are NOT in the brief. TODO: confirm against the store before launch. */
  sizes: { MEN: [6, 7, 8, 9, 10, 11], WOMEN: [3, 4, 5, 6, 7, 8] },
  shop: {
    collectionUrl: "https://gullylabs.com/collections/gully-labs-x-nicobar", /* TODO: confirm handle */
    checkoutUrl: "https://gullylabs.com/cart",
    handles: null /* TODO: { "indian-ocean": { MEN: "handle", WOMEN: "handle" }, ... } to add to the real Shopify cart */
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
