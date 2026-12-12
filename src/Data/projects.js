import customCakeImage from "../assets/custom-cake-intake.png";
import bakeryv2Image from "../assets/bakeryv2Image.png";
import requestImage from "../assets/request-Image.png";

const projects = [
  {
    slug: "custom-cake-intake",
    index: "01",
    name: "Custom-Cake Intake",
    type: "Concept",
    status: "Live",
    stack: ["React", "Tailwind"],
    constraint: "Rough phone photos, zero studio assets",
    image: customCakeImage,
    alt: "Warm neobrutalist custom-cake landing page preview",
    live: "https://soft-bakery-template.vercel.app/",
    github: "https://github.com/Maurice-Hill/soft-bakery-template",
    caseStudy: {
      problem:
        "Custom-order bakers lose dates and headcounts across DMs and texts. ",
      approach:
        "Framed every cake in a 1:1 bordered card polaroid style. And I added  warm grading to complete the homely feel. I then added a simple order ticket and contact card to make submissions as frictionless as possible.",
      hardPart:
        "Figuring out I had to airlock cards and images to fit the page better.",
      result:
        "Reusable one-page intake template ready to wire to a hosted form endpoint.",
    },
  },
  {
    slug: "bakery-catalog-redesign",
    index: "02",
    name: "Catalog Bakery Redesign",
    type: "Concept",
    status: "Live",
    stack: ["React", "Tailwind"],
    constraint: "Repeatable items instead of custom quotes",
    image: bakeryv2Image,
    alt: "Catalog-style bakery redesign preview",
    live: "https://bakery-redesignv2.vercel.app/",
    github: "https://github.com/Maurice-Hill/bakery-redesignv2",
    caseStudy: {
      problem:
        "My first multi-page bakery build had too many colors, bad typography and overall was very amateurish.",
      approach:
        "I rebuilt the project this time with a better understanding of what I wanted. I refined the color palette, typography pairing, implemented scroll reveal, and implemented an infinite carousel to fill out the one page lander.",
      hardPart:
        "Dealing with scope creep. The project was basically finished around the 3rd-4th day, but I spent an extra 3-5 trying to smoothe out and implement the infinite functionality of the card carousel. I am now traumatized by card carousels.",
      result:
        "A simple bakery landing page that has a Burgundian feeling.",
    },
  },
  {
    slug: "hvac-request-tracker",
    index: "03",
    name: "HVAC Request Tracker v2",
    type: "Personal",
    status: "In progress",
    stack: ["React", "Backend Planned"],
    constraint: "Client view shipped; persistence deferred",
    image: requestImage,
    alt: "Client-side service request tracker interface",
    live: "https://request-tracker-customer-side.vercel.app/",
    github: "https://github.com/Maurice-Hill/Request-Tracker",
    caseStudy: {
      problem:
        "Service requests from my dad's HVAC work kept getting scattered across texts.",
      approach:
        "Shipped request creation, detail inspection, and cancellation on the client first.",
      hardPart:
        "Cutting the business dashboard early so v1 actually finished. Without a database, state resets instead of surviving across devices.",
      result:
        "A functional client-side request workflow, with database persistence and administrative tools planned for the next iteration.",
    },
  },
];

export default projects;
