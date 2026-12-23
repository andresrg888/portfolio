// Public project material only. Screens are [control label, file, description, optional live destination].
const categories = {
  all: "All", websites: "Websites", commerce: "E-commerce",
  portals: "CRM & portals", data: "Data & analytics"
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
    id:"mvr",category:"websites",title:"Marlowe, Vale & Reed",service:"WordPress · Visit planner",
    cover:"mvr-practice.jpg",question:"What should I ask at my first visit?",
    story:"I built a planner for a fictional dental practice. A visitor can save a question while reading a story, add a topic and bring the list to a first appointment. The list stays on the visitor’s device.",
    url:"https://mvrsmiles.julul.com/",label:"Plan a first visit",
    screens:[
      ["Practice","mvr-practice.jpg","The homepage introduces the practice and leads visitors to the stories.","https://mvrsmiles.julul.com/"],
      ["Visit planner","mvr-planner.jpg","Readers can collect questions about timing, treatment options and maintenance.","https://mvrsmiles.julul.com/stories/"]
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
    label:"Choose a lesson",url:"assets/decks/Julul-Ferryfold-Dispatch-EN.pdf",cta:"View workshop (PDF)",
    lessons:[
      ["Process","A dense paragraph becomes four illustrated steps the supervisor can follow."],
      ["Dialogue","The courier’s reply stays the same so participants can compare the supervisor’s words."],
      ["Practice","A block of instructions becomes a timed activity with space to record the agreement."]
    ]
  },
  {
    id:"orlune-home",category:"design",title:"Orlune Home",service:"PowerPoint · Retail report",
    cover:"julul-orlune-1.webp",deck:true,marginStep:4,
    question:"Sales beat the budget. Why did gross profit fall short?",
    story:"I built an editable PowerPoint report using simulated retail data. The team can trace a $24,000 shortfall to its largest source and test how a change in tableware margin would affect the quarter.",
    url:"assets/decks/Orlune-Q3-2026-EN.pdf",cta:"View report (PDF)",label:"Explore the report",
    screens:[
      ["Cover","julul-orlune-1.webp","Orlune Home is a fictional home goods retailer. The decision for Q3 is whether to repeat a dinnerware promotion."],
      ["Results","julul-orlune-2.webp","Sales beat budget by $96,000. Costs exceeded budget by $120,000, leaving gross profit $24,000 short."],
      ["Sales","julul-orlune-3.webp","September accounted for $60,000 of the extra sales, more than July and August combined."],
      ["Categories","julul-orlune-4.webp","Tableware earned a 35% gross margin against a 45% target. It accounts for $18,000 of the shortfall."],
      ["Try a margin","julul-orlune-5.webp","Keep tableware sales at $720,000 and hold the other categories steady. Choose a margin to test the effect on gross profit."],
      ["Test plan","julul-orlune-6.webp","The proposed test pairs similar stores to compare discounts. It tracks gross profit per store and units sold over four weeks."]
    ]
  },
  {
    id:"ternwick-house",category:"design",title:"Ternwick House",service:"Canva · Hotel proposal",
    cover:"julul-ternwick-1.webp",deck:true,
    question:"Would you redesign all 18 rooms at once?",
    story:"I wrote and designed a Canva proposal for a fictional interiors studio. The owners can see how a window seat would work in Room 6, review the fee and decide whether to commission one design before changing the other 17 rooms.",
    url:"assets/decks/Ternwick-House-EN.pdf",cta:"View proposal (PDF)",label:"Explore the proposal",
    screens:[
      ["Cover","julul-ternwick-1.webp","Rill & Sedge and the hotel are fictional. The images illustrate the proposed design."],
      ["Brief","julul-ternwick-2.webp","A window alcove goes unused. The pitch starts with one room where the owners could try a different layout."],
      ["Window seat","julul-ternwick-3.webp","A built-in oak bench seats two guests. The drawers below keep luggage out of the walkway."],
      ["Lighting","julul-ternwick-4.webp","An adjustable reading light lets one guest read while the other sleeps."],
      ["Materials","julul-ternwick-5.webp","I paired each material with a practical reason for choosing it, including removable wool covers for housekeeping."],
      ["Schedule","julul-ternwick-6.webp","The three-week proposal gives the owners a choice of two layouts before the studio prepares drawings for pricing."],
      ["Fee","julul-ternwick-7.webp","The illustrative $6,800 fee covers design only. The owners would pay half at kickoff and half at handoff."],
      ["Next step","julul-ternwick-8.webp","The last slide asks the owners to approve the fee and choose a date for a site visit with housekeeping."]
    ]
  },
  {
    "id": "daypatch",
    "category": "design",
    "title": "Daypatch",
    "service": "PowerPoint · Investor pitch",
    "cover": "julul-daypatch-1.webp",
    "deck": true,
    "question": "A repair visit falls through at 2 PM. What would an investor need to know before funding a scheduling tool?",
    "story": "I wrote the pitch and built an editable calendar and pilot budget. Investors can follow one canceled visit and see what a 12-week trial with three teams would test.",
    url:"assets/decks/Julul-Daypatch-EN.pdf",
    "cta": "View presentation (PDF)",
    "label": "Explore the slides",
    "screens": [
      [
        "The pitch",
        "julul-daypatch-1.webp",
        "A dispatcher has an hour to fill on a repair route. The pitch follows one proposed use of the waitlist."
      ],
      [
        "Cancellation",
        "julul-daypatch-2.webp",
        "At 11:40 AM a customer asks to reschedule. The technician still has two nearby appointments."
      ],
      [
        "Schedule",
        "julul-daypatch-3.webp",
        "Maya is home from 1 to 4 PM. Eli is only free after 3 PM. The calendar shows what changes if Maya accepts."
      ],
      [
        "Confirmation",
        "julul-daypatch-4.webp",
        "Maya keeps her original Friday appointment until she agrees to the new time."
      ],
      [
        "First teams",
        "julul-daypatch-5.webp",
        "The proposed pilot starts with three local repair teams that already use waitlists and have permission to text customers."
      ],
      [
        "Pricing",
        "julul-daypatch-6.webp",
        "At a hypothetical $150 per team, three subscriptions bring in $450 a month. Direct support would cost $120 before other expenses."
      ],
      [
        "Trial measures",
        "julul-daypatch-7.webp",
        "The pilot counts each opening once and tracks offers, acceptances and completed visits."
      ],
      [
        "Budget",
        "julul-daypatch-8.webp",
        "The proposed $120,000 budget covers software, field support and evaluation over 12 weeks."
      ]
    ]
  },
  {
    "id": "ridgehour-wholesale",
    "category": "design",
    "title": "Ridgehour Off Hours",
    "service": "Canva · Wholesale collection",
    "cover": "julul-ridgehour-1.webp",
    "deck": true,
    "question": "A buyer has space for six styles. Which sizes and quantities belong in the opening order?",
    "story": "I adapted the concept store’s product catalog for a buyer meeting and built two editable tables in Canva. The copper shell keeps its name and color from the first look to the size breakdown. A sample order separates retail prices from the $1,220 wholesale subtotal.",
    url:"assets/decks/Julul-Ridgehour-EN.pdf",
    "cta": "View presentation (PDF)",
    "label": "Explore the slides",
    "screens": [
      [
        "Off Hours",
        "julul-ridgehour-1.webp",
        "Off Hours introduces six styles for an independent store."
      ],
      [
        "Opening look",
        "julul-ridgehour-2.webp",
        "The shell, tee and pants appear together with their size ranges and retail prices."
      ],
      [
        "Sizes",
        "julul-ridgehour-3.webp",
        "The sample order includes six shells, twelve tees and six pairs of pants in five sizes."
      ],
      [
        "Accessories",
        "julul-ridgehour-4.webp",
        "The cap, tote and bottle complete the range. Each accessory has its own color and retail price."
      ],
      [
        "Displays",
        "julul-ridgehour-5.webp",
        "Compare a single clothing rail with a small table beside the register."
      ],
      [
        "Order sheet",
        "julul-ridgehour-6.webp",
        "The wholesale sheet lists the quantities and unit costs. Six shells at $74 each add $444 to the order."
      ],
      [
        "Subtotal",
        "julul-ridgehour-7.webp",
        "The illustrative order comes to $1,220 before shipping and tax. Stock and delivery still need confirmation."
      ]
    ]
  },
  {
    "id": "seatbeam",
    "category": "design",
    "title": "Seatbeam",
    "service": "PowerPoint · Technical sales pitch",
    "cover": "julul-seatbeam-1.webp",
    "deck": true,
    "question": "Can someone joining remotely see the last speaker at a table for fourteen?",
    "story": "I drew both room plans to scale and designed a comparison for a sales engineer to use on site. Two illustrative views show what a second camera might change. The buyer can compare cabling, controls and the tests to run before asking for a quote.",
    url:"assets/decks/Julul-Seatbeam-EN.pdf",
    "cta": "View presentation (PDF)",
    "label": "Explore the slides",
    "screens": [
      [
        "Camera trial",
        "julul-seatbeam-1.webp",
        "A proposed camera trial compares two meeting rooms. All views are illustrative."
      ],
      [
        "Room plans",
        "julul-seatbeam-2.webp",
        "The last seats sit 10 and 22 feet from the front camera in these sample plans. Both rooms use the same scale."
      ],
      [
        "Six seats",
        "julul-seatbeam-3.webp",
        "Fill all six seats. Can a remote viewer see the nearest faces and identify the speaker at the far end?"
      ],
      [
        "Fourteen seats",
        "julul-seatbeam-4.webp",
        "The front camera shows the group. A second camera could show the last pair more closely."
      ],
      [
        "Installation",
        "julul-seatbeam-5.webp",
        "The second setup needs a cable route and a host who can switch views during a call."
      ],
      [
        "Trial checklist",
        "julul-seatbeam-6.webp",
        "Facilities, the remote reviewer and the host each have a test to complete before buying."
      ]
    ]
  },
  {
    "id": "needle-yard-sessions",
    "category": "design",
    "title": "Needle Yard Sessions",
    "service": "Canva · Sponsorship proposal",
    "cover": "julul-needle-1.webp",
    "deck": true,
    "question": "What does a local record shop get for sponsoring one concert or all three?",
    "story": "I wrote and designed a sponsorship pitch for a fictional concert series. A record shop can see where its name would appear and compare the cost of sponsoring one Sunday or all three.",
    url:"assets/decks/Julul-Needle-Yard-Sessions-EN.pdf",
    "cta": "View presentation (PDF)",
    "label": "Explore the slides",
    "screens": [
      [
        "The series",
        "julul-needle-1.webp",
        "A proposal for three Sunday sessions in October at a local record shop."
      ],
      [
        "Audience",
        "julul-needle-2.webp",
        "The program pairs a courtyard concert with a listening session inside the shop."
      ],
      [
        "Guest experience",
        "julul-needle-3.webp",
        "The guest sees the shop’s name in the booking email, at check-in and during the listening session."
      ],
      [
        "Placements",
        "julul-needle-4.webp",
        "One sponsor credit appears on the poster, ticket and listening table."
      ],
      [
        "Fees",
        "julul-needle-5.webp",
        "At the proposed rates, one date costs $900 and the series costs $2,400. Neither option includes paid media or category exclusivity."
      ],
      [
        "Dates",
        "julul-needle-6.webp",
        "A September approval schedule gives the shop time to review artwork before the three proposed October dates."
      ]
    ]
  },
  {
    "id": "stillport-studio",
    "category": "design",
    "title": "Stillport Studio",
    "service": "PowerPoint · Client onboarding",
    "cover": "julul-stillport-1.webp",
    "deck": true,
    "question": "When the store says a photo feels off, how does the photographer know what to change?",
    "story": "I wrote a client guide and designed a shot list, a proof comparison and a first-week checklist. The same lilac pitcher appears throughout. The reviewer can pick a crop and ask for the whole handle to stay visible, with space under the base.",
    url:"assets/decks/Julul-Stillport-Studio-EN.pdf",
    "cta": "View presentation (PDF)",
    "label": "Explore the slides",
    "screens": [
      [
        "Client guide",
        "julul-stillport-1.webp",
        "The client guide follows one ceramic pitcher from shipment to approval."
      ],
      [
        "Approvals",
        "julul-stillport-2.webp",
        "One store reviewer collects comments and makes the final choice."
      ],
      [
        "Shot list",
        "julul-stillport-3.webp",
        "Three views show the handle, the finish on the rim and the size of the pitcher beside a cup."
      ],
      [
        "References",
        "julul-stillport-4.webp",
        "The example project folder pairs a daylight reference with a note about the required crop."
      ],
      [
        "Crop review",
        "julul-stillport-5.webp",
        "“Keep the whole handle and leave a little room under the base” tells the photographer exactly what to adjust."
      ],
      [
        "Week one",
        "julul-stillport-6.webp",
        "The checklist gives the coordinator, producer, photographer and reviewer a task for each day."
      ]
    ]
  },
  {
    "id": "parcelgrove",
    "category": "design",
    "title": "Parcelgrove",
    "service": "PowerPoint · Operations planning",
    "cover": "julul-parcelgrove-1.webp",
    "deck": true,
    "question": "Friday’s forecast exceeds packing capacity by 60 orders. Can the team move them or should it add hours?",
    "story": "I built an editable chart and a comparison of two staffing options. Try a second forecast of 560 orders. All figures are simulated.",
    url:"assets/decks/Julul-Parcelgrove-EN.pdf",
    "cta": "View presentation (PDF)",
    "label": "Explore the slides",
    "screens": [
      [
        "Shift plan",
        "julul-parcelgrove-1.webp",
        "The packing lead needs a staffing plan before Friday pickup. All volumes and costs are simulated."
      ],
      [
        "Forecast",
        "julul-parcelgrove-2.webp",
        "Thursday has space for 60 orders. Friday has 60 more orders than the team can pack."
      ],
      [
        "Early packing",
        "julul-parcelgrove-3.webp",
        "Move 60 confirmed orders to Thursday and both shifts would pack 480 orders. Friday pickup stays in place."
      ],
      [
        "Extra hours",
        "julul-parcelgrove-4.webp",
        "Three extra hours at 20 orders per hour would cover the same gap at an estimated cost of $90."
      ],
      [
        "560 orders",
        "julul-parcelgrove-5.webp",
        "If Friday reaches 560 orders, either plan leaves 20 orders open. At the assumed rate, that means one more hour."
      ],
      [
        "Decision",
        "julul-parcelgrove-6.webp",
        "The manager checks which orders can move on Wednesday and checks the forecast again on Friday."
      ]
    ]
  },
  {
    "id": "peelweather",
    "category": "design",
    "title": "Peelweather",
    "service": "Canva · Brand launch",
    "cover": "julul-peelweather-1.webp",
    "deck": true,
    "question": "Can a shopper recognize the same sparkling tea through a cooler door and in a small product photo?",
    "story": "I developed two campaign ideas and designed the comparison, shelf example and mobile product view. Each flavor has a name, a shape and a fruit. The team can compare the lemon can in both settings before it tests a full-size printed label.",
    url:"assets/decks/Julul-Peelweather-EN.pdf",
    "cta": "View presentation (PDF)",
    "label": "Explore the slides",
    "screens": [
      [
        "Tea range",
        "julul-peelweather-1.webp",
        "Three cans introduce lemon, grapefruit and pear sparkling teas."
      ],
      [
        "Lunch break",
        "julul-peelweather-2.webp",
        "A shopper picking up lunch needs to recognize a flavor through a cooler door and on a small screen."
      ],
      [
        "Two concepts",
        "julul-peelweather-3.webp",
        "One direction leads with fruit. The other shows the drink alongside lunch."
      ],
      [
        "Flavor cues",
        "julul-peelweather-4.webp",
        "The proposal pairs a written flavor name with a gold circle, coral half circle or green leaf."
      ],
      [
        "At the shelf",
        "julul-peelweather-5.webp",
        "The flavor name sits above the shelf edge. A matching gold circle connects the can to its shelf label."
      ],
      [
        "On a phone",
        "julul-peelweather-6.webp",
        "The listing shows the whole can. The campaign image brings the lemon closer while keeping the identifying shape visible."
      ],
      [
        "Print test",
        "julul-peelweather-7.webp",
        "The launch plan calls for a full-size label check and a thumbnail recognition test before printing."
      ]
    ]
  },
  {
    "id": "brand-kerfstead",
    "category": "branding",
    "brand": true,
    "title": "Kerfstead",
    "service": "Branding · Architectural millwork",
    "cover": "julul-brand-kerfstead-1.webp",
    "question": "How can a homeowner check that the workshop ordered the finish they chose?",
    "story": "I drew the K and the lettering, then designed a shop stamp and a set of finish tags. Two diagonal gaps echo the cut of a saw. A code such as W-02 pairs the wood sample with the same species and finish on the shop order.",
    "screens": [
      [
        "Overview",
        "julul-brand-kerfstead-1.webp",
        "The finish code connects a physical sample to a cabinet order. Workshop by Jean-Baptiste D. Wood detail by Clay Banks, via Unsplash."
      ],
      [
        "Finish order",
        "julul-brand-kerfstead-2.webp",
        "The code W-02 links the sample to the exact wood and finish on the order."
      ],
      [
        "Stamp",
        "julul-brand-kerfstead-3.webp",
        "The K works as a single ink impression on the back of a sample."
      ],
      [
        "Sample tags",
        "julul-brand-kerfstead-4.webp",
        "Each tag keeps the species, finish and reference together."
      ]
    ],
    "label": "Explore the identity",
    "url": "assets/branding/julul-kerfstead-brand-manual.pdf",
    "cta": "Brand manual (PDF)"
  },
  {
    "id": "brand-peelweather",
    "category": "branding",
    "brand": true,
    "title": "Peelweather",
    "service": "Branding · Sparkling tea",
    "cover": "julul-brand-peelweather-1.webp",
    "question": "How can shoppers spot the same flavor on a shelf and in a small product photo?",
    "story": "I drew the wordmark and flavor symbols, then applied them to three labels and a mixed six-pack. The lemon circle, grapefruit half circle and pear leaf sit below the flavor names. The same shapes repeat on the shelf and on the box.",
    "screens": [
      [
        "Overview",
        "julul-brand-peelweather-1.webp",
        "Three flavors share the same wordmark and their own fruit shapes. Concept imagery for a fictional tea range."
      ],
      [
        "Flavor symbols",
        "julul-brand-peelweather-2.webp",
        "The circle, half circle and leaf still differ in one ink."
      ],
      [
        "Six-pack",
        "julul-brand-peelweather-3.webp",
        "A shopper can check all three flavors and the count on the carton."
      ],
      [
        "Shelf & store",
        "julul-brand-peelweather-4.webp",
        "A shelf strip and a product listing repeat the symbols from the cans."
      ]
    ],
    "label": "Explore the identity",
    "url": "assets/branding/julul-peelweather-brand-manual.pdf",
    "cta": "Brand manual (PDF)"
  },
  {
    "id": "brand-mvr",
    "category": "branding",
    "brand": true,
    "title": "Marlowe, Vale & Reed",
    "service": "Branding · Dental practice",
    "cover": "julul-brand-mvr-1.webp",
    "question": "Will a first-time visitor recognize the practice when they get to the fourth floor?",
    "story": "I took the monogram from the concept website and designed the signs and appointment card around it. The directory spells out the name. The door plaque puts 402 first. The card repeats the floor and suite so visitors can check both on the way in.",
    "screens": [
      [
        "Overview",
        "julul-brand-mvr-1.webp",
        "The MVR monogram leads from the building entrance to the visit card. Portrait by Alexander Krivitskiy via Unsplash. Illustrative use only."
      ],
      [
        "Signature",
        "julul-brand-mvr-2.webp",
        "The full name introduces the practice before the shorter mark takes over."
      ],
      [
        "Wayfinding",
        "julul-brand-mvr-3.webp",
        "The directory and door repeat suite 402."
      ],
      [
        "Visit card",
        "julul-brand-mvr-4.webp",
        "Floor, suite, date and time stay together on the card."
      ]
    ],
    "label": "Explore the identity",
    "url": "assets/branding/julul-mvr-brand-manual.pdf",
    "cta": "Brand manual (PDF)"
  },
  {
    "id": "brand-tallywake",
    "category": "branding",
    "brand": true,
    "title": "Tallywake",
    "service": "Branding · Wholesale software",
    "cover": "julul-brand-tallywake-1.webp",
    "question": "When a buyer prints an order, can the receiving team still tell who supplies the goods?",
    "story": "I drew a T from stacked sheets and designed the app icon and both versions of the purchase order. The buyer stays on the left and the supplier on the right. Both layouts keep the same labels, reference and totals, even when the color is gone.",
    "screens": [
      [
        "Overview",
        "julul-brand-tallywake-1.webp",
        "The icon and the order use the same folded T. Fictional order. Quantities, prices and dates are illustrative."
      ],
      [
        "App icon",
        "julul-brand-tallywake-2.webp",
        "The T keeps its diagonal cuts at three icon sizes."
      ],
      [
        "Screen order",
        "julul-brand-tallywake-3.webp",
        "Two column labels separate the buyer from the supplier."
      ],
      [
        "Print order",
        "julul-brand-tallywake-4.webp",
        "With the color removed, roles and totals stay in the same positions."
      ]
    ],
    "label": "Explore the identity",
    "url": "assets/branding/julul-tallywake-brand-identity.pdf",
    "cta": "View case (PDF)"
  },
  {
    "id": "brand-needle-yard-sessions",
    "category": "branding",
    "brand": true,
    "title": "Needle Yard Sessions",
    "service": "Branding · Live music",
    "cover": "julul-brand-needle-yard-sessions-1.webp",
    "question": "Three shows take place on consecutive Sundays. How can a guest check which one they booked?",
    "story": "I built the identity around a record and adapted it for posters, tickets, table signs and a tote bag. Each date gets its own record shape. The star on the October 17 poster follows guests from the ticket stub to the listening table after the set.",
    "screens": [
      [
        "Overview",
        "julul-brand-needle-yard-sessions-1.webp",
        "Each concert has a different record shape. Concept series. The lineup, dates and sponsor are fictional."
      ],
      [
        "October 3",
        "julul-brand-needle-yard-sessions-2.webp",
        "The October 3 ticket repeats the circle from the Dust Relay poster."
      ],
      [
        "October 10",
        "julul-brand-needle-yard-sessions-3.webp",
        "The octagon pairs the Halfloom ticket with the October 10 show."
      ],
      [
        "October 17",
        "julul-brand-needle-yard-sessions-4.webp",
        "A star marks the October 17 poster, ticket and listening table."
      ]
    ],
    "label": "Explore the identity",
    "url": "assets/branding/julul-needle-yard-sessions-brand-identity.pdf",
    "cta": "View case (PDF)"
  },
  {
    "id": "brand-brindlehop",
    "category": "branding",
    "brand": true,
    "title": "Brindlehop",
    "service": "Branding · Dog grooming",
    "cover": "julul-brand-brindlehop-1.webp",
    "question": "How can a dog owner ask for the same grooming service weeks after their last visit?",
    "story": "I drew the dog for the sign and apron, then created three service icons for the menu and return cards. Each card pairs a check mark with an icon and a service name. The scissors identify the full groom on both the menu and the card a customer takes home.",
    "screens": [
      [
        "Overview",
        "julul-brand-brindlehop-1.webp",
        "A dog mascot and three icons identify the shop and its services. The same three icons appear on the menu and the return card."
      ],
      [
        "Shop sign",
        "julul-brand-brindlehop-2.webp",
        "The illustrated dog appears at the door and on the apron."
      ],
      [
        "Service menu",
        "julul-brand-brindlehop-3.webp",
        "A tub, scissors and a paw sit beside their service names."
      ],
      [
        "Return cards",
        "julul-brand-brindlehop-4.webp",
        "A check mark records the service for the next visit."
      ]
    ],
    "label": "Explore the identity",
    "url": "assets/branding/julul-brindlehop-brand-identity.pdf",
    "cta": "View case (PDF)"
  }
];
