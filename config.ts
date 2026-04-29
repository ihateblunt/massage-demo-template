export const config = {
  name: "Eastern Massage",
  tagline: "Traditional massage therapy in Riverside",
  phone: "(951) 784-1606",
  address: "6709 Indiana Ave, Riverside CA 92506",
  hours: [
    { day: "Monday – Sunday", time: "10am – 9pm" },
  ],
  bookingUrl: "tel:9517841606",
  googleMapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1365.5!2d-117.390886!3d33.9442424!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80dcb11756e4957f%3A0x1f559873a2490816!2sEastern%20Massage!5e0!3m2!1sen!2sus!4v1",
  colors: {
    brand: "#1C2B1A",
    accent: "#7A9E6E",
    bg: "#F4F7F2",
  },
  services: [
    {
      number: "01",
      title: "Deep Tissue Massage",
      description: "Targeted deep pressure to release chronic muscle tension, stiffness and pain throughout the body.",
      prices: [
        { label: "60 min", price: "$60" },
        { label: "90 min", price: "$80" },
      ],
    },
    {
      number: "02",
      title: "Hot Stone Massage",
      description: "Warm smooth stones combined with traditional massage to melt tension and improve circulation.",
      prices: [
        { label: "60 min", price: "$70" },
        { label: "90 min", price: "$90" },
      ],
    },
    {
      number: "03",
      title: "Couples Massage",
      description: "Side by side massage experience in our private couples room. Perfect for any occasion.",
      prices: [
        { label: "60 min", price: "$120" },
        { label: "90 min", price: "$160" },
      ],
    },
    {
      number: "04",
      title: "Body Scrub",
      description: "Full body exfoliation treatment to remove dead skin, improve texture and leave skin glowing.",
      prices: [
        { label: "60 min", price: "$75" },
      ],
    },
    {
      number: "05",
      title: "Sauna Session",
      description: "Relaxing sauna therapy to detoxify, improve circulation and soothe tired muscles.",
      prices: [
        { label: "30 min", price: "$30" },
      ],
    },
    {
      number: "06",
      title: "Spa Package",
      description: "Combination package including massage, body scrub and sauna for the ultimate wellness experience.",
      prices: [
        { label: "Contact us", price: "→" },
      ],
    },
  ],
}
