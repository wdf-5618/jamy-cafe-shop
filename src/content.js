export const cafe = {
  name: "Jamy Cafe Shop",
  tagline: "A little pause in the middle of everything.",
  introduction:
    "A welcoming cafe website should make it easy to explore the menu, ask a question and plan a visit.",
  story:
    "Good cafe experiences are made from thoughtful details: a warm welcome, a clear menu and a place where people can take their time. This space is ready for Jamy Cafe Shop's own story and photos.",
  // Keep empty until the cafe owner supplies the real menu, current prices and item descriptions.
  menuPublished: false,
  menuItems: [],
  menuCategories: ["All"],
  // All visit information below requires owner confirmation before public launch.
  visit: {
    address: "",
    phone: "",
    email: "",
    openingHours: [],
    socialLinks: [],
  },
  faqs: [
    {
      question: "Where is Jamy Cafe Shop located?",
      answer:
        "The official address has not yet been confirmed for this website. Please use a contact channel provided directly by the cafe before travelling.",
    },
    {
      question: "Can I see the current menu and prices?",
      answer:
        "The online menu will be published after the cafe confirms its current items, sizes, options, prices and availability.",
    },
    {
      question: "Can I request a table or place an order online?",
      answer:
        "You can prepare a visit or order enquiry below. It is not a confirmed reservation or order until the cafe responds through its official channel.",
    },
  ],
};
