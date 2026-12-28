/**
 * Every fact and link on the site lives here.
 * Search the project for "TODO" to find what still needs a real value.
 */
export const site = {
  name: "RegalLogix",
  url: "https://regallogix.com",
  email: "ahmad@regallogix.com",
  whatsapp: "https://wa.me/923041614158",
  kitBuilder: "https://kits.regallogix.com",
  layali: "https://layali.regallogix.com",
  owner: "Ahmad Taimoor Suddle",
  // TODO: confirm the city, then delete " [CONFIRM CITY]".
  location: "Lahore, Pakistan [CONFIRM CITY]",
  // TODO: replace [PRICE] with the real price, e.g. "From $X,XXX".
  price: "[PRICE]",
  // TODO: put your photo in /public (e.g. public/ahmad.jpg, 4:5 portrait) and set "/ahmad.jpg".
  photo: null as string | null,
};

export const sections = [
  { to: "/#demos", label: "Demos" },
  { to: "/#how-it-works", label: "How it works" },
  { to: "/#included", label: "What's included" },
  { to: "/#about", label: "About" },
  { to: "/#contact", label: "Contact" },
];
