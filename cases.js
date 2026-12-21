// Public project material only. Screens are [control label, file, description, optional live destination].
const categories = {
  all: "All", websites: "Websites", commerce: "E-commerce",
  portals: "CRM & portals", design: "Design", data: "Data & analytics"
};

const projects = [
  {
    id: "spatz-theatre", category: "websites", client: true, title: "Spatz Theatre",
    service: "WordPress · Events & visitor map", cover: "spatz-theatre-stage.webp",
    question: "How do I plan a night at the theatre?",
    story: "The theatre supplied the design and map artwork. I built the WordPress site, connected showtimes to ticket links and made the map interactive. I also wrote a publishing guide for the team.",
    url: "https://spatztheatre.ca/", caseId: "spatz-theatre",
    label: "Choose a visitor task",
    screens: [
      ["Find a show", "spatz-theatre-events-box-office.jpg", "Each performance has its own time and ticket link. Visitors can pick a show before going to the ticket seller.", "https://spatztheatre.ca/events-and-box-office/"],
      ["Find parking", "spatz-theatre-map-accessible-parking.jpg", "On the venue map, choose Accessibility. Marker 3 shows where to find accessible parking.", "https://spatztheatre.ca/your-visit/#venue-site-map"],
      ["Start at home", "spatz-theatre-homepage.jpg", "The main navigation separates the events calendar from practical information for visitors.", "https://spatztheatre.ca/"]
    ]
  },
  {
    id: "pressplum", category: "commerce", title: "Pressplum", service: "WooCommerce · Print editor",
    cover: "pressplum-print.webp", question: "Will the poster still work sideways?",
    story: "I designed a print shop and built a browser editor that moves the illustration and type when a customer changes the format. Compare the A3 layouts here or try the editor on the concept site. Checkout is simulated.",
    url: "https://pressplum.julul.com/#studio", caseId: "pressplum", cta:"Try the editor",
    label: "Change the poster layout",
    screens: [
      ["Portrait", "pressplum-poster-editor-portrait.jpg", "In portrait, the title sits above the tomato. The event details sit below the illustration."],
      ["Landscape", "pressplum-poster-editor-landscape.jpg", "In landscape, the illustration moves to the left. The title and event details share the right side."]
    ],
    mobile:[
      ["Store", "pressplum-storefront.jpg", "Shoppers can browse products or open the editor straight from the store."],
      ["Editor", "pressplum-mobile-editor.jpg", "The size controls sit below the poster so you can see the artwork as you make a choice."]
    ]
  },
  {
    id: "canal-akros", category: "websites", client: true, title: "Canal Akros",
    service: "WordPress · Learning portal & payments", cover:"canal-akros-shore.webp",
    question: "Where do I go after I enroll?",
    story:"I designed and built this Spanish-language website from scratch. The calendar, enrollment, payments and learning portal work together. First-time visitors can explore upcoming classes while returning students can sign in directly.",
    url:"https://canalakros.com/",caseId:"canal-akros",label:"Choose a path",
    screens:[
      ["Browse events","canal-akros-upcoming-events.jpg","New students can browse the calendar to find a session and review its details before enrolling.","https://canalakros.com/eventos/"],
      ["Return to class","canal-akros-agenda-student-access.jpg","Returning students follow the portal link on the public homepage to access their classes and available recordings.","https://canalakros.com/"]
    ]
  },
  {
    id:"ridgehour",category:"commerce",title:"Ridgehour",service:"WooCommerce · Streetwear store",
    cover:"ridgehour-off-hours-campaign.webp",question:"Can I pick a size without losing my place?",
    story:"I designed the Off Hours collection and built a WooCommerce storefront. Shoppers can browse the collection, check sizes and review the bag without starting their search again. Checkout is simulated.",
    url:"https://ridgehour.julul.com/",caseId:"ridgehour",label:"Explore the collection",
    screens:[
      ["Campaign","ridgehour-off-hours-homepage.jpg","The campaign leads straight to the collection.","https://ridgehour.julul.com/"],
      ["Pick a size","ridgehour-collection-sizes.jpg","Shoppers can choose a size from the collection grid and keep browsing.","https://ridgehour.julul.com/shop/"]
    ],
    mobile:[
      ["Product","ridgehour-product-mobile.jpg","The product photo, price and shopping controls share one mobile view."],
      ["Bag","ridgehour-cart-mobile.jpg","The bag slides over the product so shoppers can review an item and return to it."]
    ]
  },
  {
    id:"alderwick", category:"websites",title:"Alderwick School",service:"WordPress · Campus tour & admissions",
    cover:"alderwick-school-campus.webp",question:"What would a visit look like for my child?",
    story:"I built a self-guided campus tour and a visit planner for a fictional school. Families can explore the spaces first, then put together a sample itinerary based on school level and time of day.",
    url:"https://alderwick.julul.com/",caseId:"alderwick",label:"Explore admissions",
    screens:[
      ["School","alderwick-school-homepage.jpg","The homepage gives families a starting point for exploring the school."],
      ["Take a tour","alderwick-campus-tour.jpg","Families can move through the campus one stop at a time.","https://alderwick.julul.com/#tour"],
      ["Plan a visit","alderwick-visit-planner.jpg","The planner adjusts a sample itinerary to the selected school level and time.","https://alderwick.julul.com/#visit"]
    ]
  },
  {
    id:"wrenvale",category:"websites",title:"Wrenvale",service:"WordPress · Residential design & build",
    cover:"wrenvale-kitchen.webp",question:"How do I take a room I like into a design brief?",
    story:"I built a remodeling portfolio where homeowners can compare finishes and use a room as the starting point for a project. The planner carries that choice into the next step.",
    url:"https://wrenvale.julul.com/",caseId:"wrenvale",label:"Explore the project",
    screens:[
      ["Rooms","wrenvale-room-gallery.jpg","The gallery groups rooms by project so homeowners can compare similar spaces.","https://wrenvale.julul.com/portfolio/"],
      ["Compare","wrenvale-finishes-comparison.jpg","A sliding divider on the project page reveals how the vanity changes storage and floor space.","https://wrenvale.julul.com/laurel-bend/"],
      ["Plan","wrenvale-project-planner-palette.jpg","The planner asks about finishes, budget and timing before a consultation.","https://wrenvale.julul.com/laurel-bend/"],
      ["Home","wrenvale-homepage.jpg","The opening photograph leads into the studio’s residential work."]
    ]
  },
  {
    id:"routing",category:"portals",title:"Inquiry routing",service:"CRM · Interactive workflow",
    question:"Who follows up on a new request?",
    story:"Two people call the same customer because neither knows who owns the inquiry. I designed this example to give each request one owner and one next action. Change the request to see which team receives it.",
    url:"https://julul.com/crm-portals/",cta:"Explore CRM & portals",label:"Choose a request",
    routes:[
      ["Get a quote","Sales","Prepare an estimate","Review the project details and ask for any missing specifications."],
      ["Request a repair","Service","Schedule a visit","Check the equipment details and confirm an available time."],
      ["Ask about a bill","Billing","Review the invoice","Match the invoice to the account and clarify the charge."]
    ]
  },
  {
    id:"ferryfold",category:"design",title:"Ferryfold Dispatch",service:"PowerPoint · Supervisor training",
    cover:"lesson-1.webp",question:"How do I give feedback without assigning blame?",
    story:"I wrote and designed an editable PowerPoint workshop for supervisors. A missed pickup time becomes a four-step conversation, a comparison of two responses and a paired exercise. Compare the drafts with the teaching slides.",
    label:"Choose a lesson",
    lessons:[
      ["Process","A dense paragraph becomes four illustrated steps the supervisor can follow."],
      ["Dialogue","The courier’s reply stays the same so participants can compare the supervisor’s words."],
      ["Practice","A block of instructions becomes a timed activity with space to record the agreement."]
    ]
  }
];
