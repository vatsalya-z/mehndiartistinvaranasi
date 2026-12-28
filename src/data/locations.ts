import { mediaAssets, type MediaAsset } from "@/config/media";

export interface LocationLogisticsTip {
  title: string;
  detail: string;
}

export interface LocationFaqItem {
  question: string;
  answer: string;
}

export interface LocationPageData {
  slug: string;
  name: string;
  shortName: string;
  tier: "primary" | "nearby";
  district: string;
  state: string;
  path: `/areas-we-serve/${string}`;
  seoTitle: string;
  metaDescription: string;
  h1Prefix: string;
  h1Highlight: string;
  heroEyebrow: string;
  heroSubtitle: string;
  overviewParagraphs: string[];
  landmarks: string[];
  celebrationSettings: string[];
  logisticsTips: LocationLogisticsTip[];
  recommendedServiceSlugs: string[];
  nearbyLocationSlugs: string[];
  faqs: LocationFaqItem[];
  heroImage: MediaAsset;
}

/**
 * Centralized dataset for all 10 independent Varanasi location pages under
 * `/areas-we-serve/[slug]`.
 *
 * Content stays strictly honest: no invented prices, phone numbers, client
 * counts, reviews, or guaranteed travel/booking availability.
 */
export const locationsData: LocationPageData[] = [
  {
    slug: "varanasi",
    name: "Varanasi",
    shortName: "Varanasi",
    tier: "primary",
    district: "Varanasi",
    state: "Uttar Pradesh",
    path: "/areas-we-serve/varanasi",
    seoTitle: "Mehndi Artist in Varanasi | City-Wide Bridal & Venue Visits",
    metaDescription:
      "Explore city-wide bridal, wedding, engagement, and festive mehndi enquiries across Varanasi—covering heritage ghats, residential colonies, hotels, and banquet lawns on prior booking.",
    h1Prefix: "Mehndi Artist in",
    h1Highlight: "Varanasi",
    heroEyebrow: "PRIMARY CITY HUB · UTTAR PRADESH",
    heroSubtitle:
      "Coordinating bridal, family, engagement, and festive mehndi enquiries across Varanasi homes, heritage riverfront stays, and banquet venues—confirmed individually upon prior booking.",
    overviewParagraphs: [
      "As our primary service city, Varanasi brings together intimate family courtyards in older lanes, spacious residences in southern colonies, riverside boutique properties along the ghats, and full-scale wedding hotels near Cantt and Sigra. Each venue carries a different rhythm, lighting condition, and arrival timing.",
      "When you share your ceremony date, locality, and whether you are booking solo bridal coverage or group sessions for relatives and bridesmaids, we coordinate timing and design style around your outfit, ritual schedule, and event venue."
    ],
    landmarks: [
      "Dashashwamedh Ghat",
      "Assi Ghat",
      "Sigra Stadium Road",
      "Varanasi Junction",
    ],
    celebrationSettings: [
      "Family home courtyards & terraces",
      "Riverside heritage hotels & guesthouses",
      "Banquet halls & wedding garden lawns",
    ],
    logisticsTips: [
      {
        title: "Old-City Lane Coordination",
        detail:
          "For venues near the ghats or busy chowk lanes, sharing a landmark drop point and pedestrian walking estimate helps keep bridal arrival on schedule.",
      },
      {
        title: "Daylight or Warm Seating",
        detail:
          "A comfortable chair with steady table or cushion support and clear overhead light makes intricate jaali and bridal portraits cleaner.",
      },
      {
        title: "Seasonal Peak Planning",
        detail:
          "Autumn and winter wedding dates across Varanasi fill earlier, so sharing tentative event details ahead of time helps confirm artist availability.",
      },
    ],
    recommendedServiceSlugs: [
      "bridal-mehndi-design-varanasi",
      "wedding-mehndi-varanasi",
      "rajasthani-mehndi-design-varanasi",
      "arabic-mehndi-design-varanasi",
    ],
    nearbyLocationSlugs: ["lanka", "assi", "sigra", "cantt"],
    faqs: [
      {
        question: "Do you take mehndi enquiries across all neighborhoods of Varanasi?",
        answer:
          "We accept enquiries for homes, banquet halls, and wedding hotels throughout Varanasi including Lanka, Assi, Bhelupur, Sigra, Mahmoorganj, Cantt, Durgakund, Sarnath, and Ramnagar. Final availability and travel coordination are confirmed during booking.",
      },
      {
        question: "Can bridal and family mehndi be arranged at the same Varanasi venue?",
        answer:
          "Yes, group enquiries for parents, sisters, and wedding guests can be discussed alongside the bridal session. Please share an approximate guest count when submitting your enquiry.",
      },
      {
        question: "How early should we enquire for wedding dates in Varanasi?",
        answer:
          "Reaching out as soon as your wedding venue and date are finalized gives the widest flexibility for scheduling bridal or multi-day pre-wedding sessions.",
      },
    ],
    heroImage: mediaAssets.bridalMehndi,
  },
  {
    slug: "lanka",
    name: "Lanka",
    shortName: "Lanka",
    tier: "nearby",
    district: "Varanasi",
    state: "Uttar Pradesh",
    path: "/areas-we-serve/lanka",
    seoTitle: "Mehndi Artist in Lanka, Varanasi | BHU Corridor Home & Venue Visits",
    metaDescription:
      "Enquire for bridal, engagement, and family mehndi visits in Lanka, Varanasi near BHU Main Gate and Sankat Mochan Road. On-location availability confirmed upon booking.",
    h1Prefix: "Mehndi Artist in",
    h1Highlight: "Lanka, Varanasi",
    heroEyebrow: "SOUTH VARANASI · BHU CORRIDOR",
    heroSubtitle:
      "Home-visit bridal, engagement, and festive mehndi enquiries around Lanka Crossing, BHU Main Gate, and nearby residential lanes—tailored to your wedding schedule.",
    overviewParagraphs: [
      "Lanka is one of south Varanasi's busiest celebration hubs, home to multi-generational residences, family apartments, and neighborhood banquet spaces close to Banaras Hindu University and Sankat Mochan Road. Many families here host warm daytime mehndi afternoons right at home before moving to larger evening venues.",
      "Because Lanka Crossing sees steady daytime traffic, planning start times slightly ahead of evening rush helps ensure unhurried bridal linework and comfortable drying time before sangeet or haldi photography."
    ],
    landmarks: [
      "BHU Main Gate",
      "Lanka Crossing",
      "Sankat Mochan Road",
      "Ravidas Gate",
    ],
    celebrationSettings: [
      "Residential homes & family apartments",
      "BHU-corridor guesthouses & faculty quarters",
      "Neighborhood celebration halls",
    ],
    logisticsTips: [
      {
        title: "Crossing Traffic Buffer",
        detail:
          "Mention exact colony turn-offs near Lanka Crossing or Ravidas Gate so arrival stays smooth during peak university and evening hours.",
      },
      {
        title: "Family Group Flow",
        detail:
          "For joint home celebrations, grouping cousins and elders in a shaded living room or balcony keeps both bridal and guest hands organized.",
      },
      {
        title: "Parking & Entry Details",
        detail:
          "Sharing society gate instructions or narrow lane directions ahead of the appointment avoids last-minute coordination delays.",
      },
    ],
    recommendedServiceSlugs: [
      "bridal-mehndi-design-varanasi",
      "engagement-mehndi-varanasi",
      "arabic-mehndi-design-varanasi",
      "festival-mehndi-varanasi",
    ],
    nearbyLocationSlugs: ["assi", "durgakund", "bhelupur", "ramnagar"],
    faqs: [
      {
        question: "Are home visits possible for apartments and residences near BHU Main Gate?",
        answer:
          "Home-visit enquiries around Lanka, Saket Nagar, and the BHU corridor are welcome. Please share your exact landmark, floor details, and preferred timing so availability can be confirmed.",
      },
      {
        question: "Which mehndi styles are popular for Lanka engagement and festive events?",
        answer:
          "Arabic floral trails, delicate engagement motifs, and classic bridal hands are all frequently requested for home functions in Lanka. You can also share reference photos during enquiry.",
      },
      {
        question: "Can we enquire for Karwa Chauth or Teej mehndi in Lanka?",
        answer:
          "Yes, festive enquiries for Karwa Chauth, Teej, and Diwali family gatherings can be requested ahead of the festival week. Slot confirmation depends on prior bookings.",
      },
    ],
    heroImage: mediaAssets.arabicMehndi,
  },
  {
    slug: "assi",
    name: "Assi",
    shortName: "Assi",
    tier: "nearby",
    district: "Varanasi",
    state: "Uttar Pradesh",
    path: "/areas-we-serve/assi",
    seoTitle: "Mehndi Artist in Assi, Varanasi | Ghat-Side & Boutique Wedding Enquiries",
    metaDescription:
      "Bridal, wedding, and floral Arabic mehndi enquiries near Assi Ghat, Tulsi Ghat, and boutique riverfront stays in Varanasi. Availability confirmed on prior booking.",
    h1Prefix: "Mehndi Artist in",
    h1Highlight: "Assi, Varanasi",
    heroEyebrow: "RIVERFRONT HERITAGE · ASSI GHAT",
    heroSubtitle:
      "Calm, detail-focused mehndi enquiries for boutique riverside hotels, terrace ceremonies, and heritage homes across the Assi Ghat neighborhood.",
    overviewParagraphs: [
      "Assi blends serene riverside terraces, boutique heritage guesthouses, and intimate courtyard venues overlooking the Ganga. Couples choosing Assi often envision sunrise or golden-hour portraits where intricate floral or heritage bridal mehndi pairs naturally with Banarasi silk and traditional brass décor.",
      "Since many riverfront properties sit along compact lanes branching from Assi Road, advance coordination of the closest drop-off point and preferred indoor or terrace lighting helps keep the bridal sitting relaxed and unhurried."
    ],
    landmarks: [
      "Assi Ghat",
      "Ravidas Park",
      "Tulsi Ghat",
      "Assi Road",
    ],
    celebrationSettings: [
      "Boutique riverside heritage hotels",
      "Courtyard & rooftop terrace ceremonies",
      "Intimate family wedding stays",
    ],
    logisticsTips: [
      {
        title: "Lane & Drop-Point Notes",
        detail:
          "Many properties near Assi Ghat and Tulsi Ghat have pedestrian-only approaches—sharing your hotel reception contact simplifies arrival.",
      },
      {
        title: "Terrace Wind & Sun Check",
        detail:
          "If planning a riverfront terrace session, keeping a shaded corner or indoor backup ready protects fine henna lines from harsh afternoon heat or breeze.",
      },
      {
        title: "Sunrise Portrait Scheduling",
        detail:
          "Let us know your photography call-time so bridal mehndi wraps comfortably ahead of hair, makeup, and ghat portraits.",
      },
    ],
    recommendedServiceSlugs: [
      "bridal-mehndi-design-varanasi",
      "rajasthani-mehndi-design-varanasi",
      "wedding-mehndi-varanasi",
      "arabic-mehndi-design-varanasi",
    ],
    nearbyLocationSlugs: ["lanka", "durgakund", "bhelupur", "varanasi"],
    faqs: [
      {
        question: "Do you handle mehndi enquiries for boutique hotels near Assi Ghat?",
        answer:
          "Yes, enquiries for destination brides and family gatherings staying at riverside hotels around Assi are accepted. Please mention hotel name and room/courtyard timing when booking.",
      },
      {
        question: "What style pairs best with intimate ghat-side weddings in Assi?",
        answer:
          "Heritage lotus mandalas, fine jaali bridal hands, and airy Arabic floral trails all photograph well against warm sandstone arches and Banarasi textiles.",
      },
      {
        question: "Can outstation wedding guests book coordinated guest mehndi in Assi?",
        answer:
          "Yes, you can submit a wedding/group enquiry with your estimated guest count and hotel schedule to check artist availability for family sessions.",
      },
    ],
    heroImage: mediaAssets.varanasiSunrise,
  },
  {
    slug: "bhelupur",
    name: "Bhelupur",
    shortName: "Bhelupur",
    tier: "nearby",
    district: "Varanasi",
    state: "Uttar Pradesh",
    path: "/areas-we-serve/bhelupur",
    seoTitle: "Mehndi Artist in Bhelupur, Varanasi | Home-Visit Bridal & Family Henna",
    metaDescription:
      "Request bridal, Rajasthani, Gujarati, and family mehndi services at homes and venues across Bhelupur and Jawahar Nagar in Varanasi. Confirmed on prior enquiry.",
    h1Prefix: "Mehndi Artist in",
    h1Highlight: "Bhelupur, Varanasi",
    heroEyebrow: "CENTRAL-SOUTH · RESIDENTIAL BELT",
    heroSubtitle:
      "Thoughtful home-visit bridal and multi-generation family mehndi enquiries across Bhelupur Crossing, Jawahar Nagar Colony, and neighboring lanes.",
    overviewParagraphs: [
      "Bhelupur connects south Varanasi's traditional neighborhood homes with established residential colonies such as Jawahar Nagar. Families here often celebrate wedding weeks across their own homes, combining bridal sittings with lively sister, aunt, and neighbor mehndi gatherings.",
      "Clear seating arrangement and realistic time estimates between bridal detailing and lighter guest designs keep the afternoon comfortable for elders and younger family members alike."
    ],
    landmarks: [
      "Bhelupur Crossing",
      "Jawahar Nagar Colony",
      "Kamachha Road",
      "Bhelupur Park",
    ],
    celebrationSettings: [
      "Multi-generation residential homes",
      "Colony community halls & lawns",
      "Pre-wedding courtyard gatherings",
    ],
    logisticsTips: [
      {
        title: "Colony Landmark Sharing",
        detail:
          "Include house block, nearest lane marker, or colony gate name around Jawahar Nagar or Kamachha for prompt arrival.",
      },
      {
        title: "Seating for Full-Hand Bridal Work",
        detail:
          "Cushioned seating near a quiet power point and fan/AC helps the bride stay comfortable during longer intricate sessions.",
      },
      {
        title: "Coordinating Guest Slots",
        detail:
          "Share whether family guests prefer minimalist back-hand trails, palm mandalas, or fuller coverage so session pacing can be planned properly.",
      },
    ],
    recommendedServiceSlugs: [
      "bridal-mehndi-design-varanasi",
      "gujarati-mehndi-design-varanasi",
      "marwadi-mehndi-design-varanasi",
      "wedding-mehndi-varanasi",
    ],
    nearbyLocationSlugs: ["durgakund", "sigra", "mahmoorganj", "assi"],
    faqs: [
      {
        question: "Can I enquire for home-visit bridal mehndi in Jawahar Nagar Colony?",
        answer:
          "Yes, residential enquiries across Bhelupur and Jawahar Nagar are welcome. Exact availability and arrival timing are confirmed once your date and requirements are shared.",
      },
      {
        question: "Do you offer both traditional full-hand and minimal family styles?",
        answer:
          "Yes, brides often choose dense Rajasthani, Gujarati, or Marwadi coverage while family members select clean Arabic or floral festive designs.",
      },
      {
        question: "Is there a separate form for family or group bookings in Bhelupur?",
        answer:
          "You can use the Wedding & Group Enquiry page to list your estimated guest count, event date, and Bhelupur venue address.",
      },
    ],
    heroImage: mediaAssets.gujaratiMehndi,
  },
  {
    slug: "sigra",
    name: "Sigra",
    shortName: "Sigra",
    tier: "nearby",
    district: "Varanasi",
    state: "Uttar Pradesh",
    path: "/areas-we-serve/sigra",
    seoTitle: "Mehndi Artist in Sigra, Varanasi | Banquet Hall & Hotel Wedding Visits",
    metaDescription:
      "Bridal, engagement, sparkle, and group mehndi enquiries for banquet halls, hotels, and homes in Sigra and Rathyatra, Varanasi. Confirmed on prior booking.",
    h1Prefix: "Mehndi Artist in",
    h1Highlight: "Sigra, Varanasi",
    heroEyebrow: "CENTRAL HUB · BANQUETS & HOTELS",
    heroSubtitle:
      "Coordinated bridal suite and guest mehndi enquiries for Sigra Stadium Road, Rathyatra Corridor, and central Varanasi wedding venues.",
    overviewParagraphs: [
      "Sigra sits at the commercial heart of Varanasi with convenient access to hotels, banquet halls, and shopping corridors along Sigra Stadium Road and Rathyatra. It is a frequent choice for engagement ceremonies, sangeet evenings, and multi-day weddings hosting guests from across the city.",
      "Hotel and banquet venues often run on tighter event blocks, so coordinating check-in times, bridal room access, and guest corner setup ahead of the function keeps everything running seamlessly."
    ],
    landmarks: [
      "Sigra Stadium Road",
      "Rathyatra Corridor",
      "IP Mall Sigra",
      "Shaheed Udyan",
    ],
    celebrationSettings: [
      "Hotel bridal suites & rooms",
      "Banquet halls & stage-side mehndi stalls",
      "Central residential functions",
    ],
    logisticsTips: [
      {
        title: "Banquet Setup Permission",
        detail:
          "Confirm with your Sigra venue manager whether two chairs and a side table can be arranged in a well-lit corner for guest sessions.",
      },
      {
        title: "Room & Lift Coordination",
        detail:
          "For hotel bridal sittings, share tower/floor number and reception contact so arrival moves straight to the suite without delay.",
      },
      {
        title: "Event Timing Alignment",
        detail:
          "Evening sangeet and ring ceremonies benefit from completing detailed bridal work comfortably prior to makeup and photography.",
      },
    ],
    recommendedServiceSlugs: [
      "engagement-mehndi-varanasi",
      "sparkle-mehndi-design-varanasi",
      "bridal-mehndi-design-varanasi",
      "wedding-mehndi-varanasi",
    ],
    nearbyLocationSlugs: ["mahmoorganj", "bhelupur", "cantt", "varanasi"],
    faqs: [
      {
        question: "Do you accept hotel and banquet venue enquiries in Sigra?",
        answer:
          "Yes, enquiries for bridal suites, engagement functions, and wedding guest mehndi at Sigra and Rathyatra venues are accepted. Final timing is confirmed upon booking.",
      },
      {
        question: "Are sparkle or reception-focused styles available for Sigra events?",
        answer:
          "You can enquire about Sparkle Mehndi or sleek contemporary floral styles suited for evening receptions and ring ceremonies. Material options are confirmed individually.",
      },
      {
        question: "Can we book multiple artists for a large banquet guest list?",
        answer:
          "Share your guest estimate through the Wedding & Group Enquiry form so we can discuss realistic pacing and team availability for your date.",
      },
    ],
    heroImage: mediaAssets.engagementMehndi,
  },
  {
    slug: "mahmoorganj",
    name: "Mahmoorganj",
    shortName: "Mahmoorganj",
    tier: "nearby",
    district: "Varanasi",
    state: "Uttar Pradesh",
    path: "/areas-we-serve/mahmoorganj",
    seoTitle: "Mehndi Artist in Mahmoorganj, Varanasi | Family & Bridal Suite Visits",
    metaDescription:
      "Home and venue mehndi enquiries in Mahmoorganj and Tulsipur Road, Varanasi for bridal, Marwadi, traditional, and festive celebrations.",
    h1Prefix: "Mehndi Artist in",
    h1Highlight: "Mahmoorganj, Varanasi",
    heroEyebrow: "WEST-CENTRAL · FAMILY CELEBRATIONS",
    heroSubtitle:
      "Bridal suite, Marwadi-inspired, and family function mehndi enquiries around Mahmoorganj Flyover, Tulsipur Road, and nearby residential lanes.",
    overviewParagraphs: [
      "Mahmoorganj combines quiet residential pockets off Tulsipur Road with quick connectivity toward Sigra, Bhelupur, and Cantt—making it ideal for families hosting close-knit haldi and mehndi celebrations at home before heading to larger wedding halls.",
      "Because Mahmoorganj sits between major wedding corridors, aligning exact booking hours early allows unhurried finishing for dense traditional bridal patterns as well as coordinated palms for family members."
    ],
    landmarks: [
      "Mahmoorganj Flyover",
      "Tulsipur Road",
      "Akashvani Crossing",
      "Maldahiya Approach",
    ],
    celebrationSettings: [
      "Spacious family residences",
      "Private pre-wedding courtyard gatherings",
      "Mid-sized banquet & community venues",
    ],
    logisticsTips: [
      {
        title: "Flyover & Lane Access",
        detail:
          "Specify whether your venue is accessed before or after the Mahmoorganj Flyover to avoid unnecessary U-turns with event traffic.",
      },
      {
        title: "Comfortable Work Surface",
        detail:
          "Keeping a sturdy stool or chair beside a sofa with armrest cushions supports clean symmetry during intricate wrist-to-elbow designs.",
      },
      {
        title: "Stain Care Window",
        detail:
          "Plan home mehndi sessions early enough for natural drying before dinner or outfit trials.",
      },
    ],
    recommendedServiceSlugs: [
      "marwadi-mehndi-design-varanasi",
      "bridal-mehndi-design-varanasi",
      "karwa-chauth-mehndi-varanasi",
      "wedding-mehndi-varanasi",
    ],
    nearbyLocationSlugs: ["sigra", "cantt", "bhelupur", "varanasi"],
    faqs: [
      {
        question: "Can we request home-visit bridal mehndi near Tulsipur Road?",
        answer:
          "Yes, enquiries for homes and family venues across Mahmoorganj and Tulsipur Road are welcome. Exact confirmation is shared after reviewing your date and requirements.",
      },
      {
        question: "What bridal patterns suit traditional family ceremonies here?",
        answer:
          "Full-coverage Marwadi, Rajasthani jaali, and classic lotus-mandala bridal styles are popular choices, while lighter floral motifs work well for guests.",
      },
      {
        question: "Do you handle Karwa Chauth enquiries in Mahmoorganj?",
        answer:
          "Yes, festive bookings for Karwa Chauth and Teej can be enquired about in advance so slot availability can be checked.",
      },
    ],
    heroImage: mediaAssets.marwadiMehndi,
  },
  {
    slug: "cantt",
    name: "Cantt (Cantonment)",
    shortName: "Cantt",
    tier: "nearby",
    district: "Varanasi",
    state: "Uttar Pradesh",
    path: "/areas-we-serve/cantt",
    seoTitle: "Mehndi Artist in Cantt (Cantonment), Varanasi | Hotel Wedding Enquiries",
    metaDescription:
      "Destination bridal and outstation-guest mehndi enquiries for wedding hotels and banquet lawns near Varanasi Junction and Cantonment.",
    h1Prefix: "Mehndi Artist in",
    h1Highlight: "Cantt, Varanasi",
    heroEyebrow: "CANTONMENT · LUXURY HOTEL CORRIDOR",
    heroSubtitle:
      "Tailored bridal room and destination wedding guest mehndi enquiries for hotels, banquet lawns, and residences near Varanasi Junction and Mall Road.",
    overviewParagraphs: [
      "Varanasi's Cantonment area hosts many of the city's flagship wedding hotels, lawn venues, and transit-friendly stays near Varanasi Junction. Families flying or traveling in for multi-day destination weddings frequently coordinate welcome lunches alongside bridal and bridesmaid mehndi right inside hotel suites or poolside lawns.",
      "With strict hotel itineraries, sharing your wedding planner or hospitality desk contact alongside event timings ensures smooth entry passes, table setup, and on-time completion ahead of photo shoots."
    ],
    landmarks: [
      "Varanasi Junction",
      "Cantonment Area",
      "Mall Road Hotels",
      "Nadesar Palace Belt",
    ],
    celebrationSettings: [
      "Destination wedding hotels & lawns",
      "Private bridal hotel suites",
      "Welcome lunch & sangeet lounges",
    ],
    logisticsTips: [
      {
        title: "Hotel Gate Pass & Desk Info",
        detail:
          "Sharing your event coordinator's name and banquet hall or room number helps clear security and service-entry formalities swiftly.",
      },
      {
        title: "Planner Timeline Sync",
        detail:
          "Provide makeup call-times and group photo hours so bridal coverage and guest queues remain balanced.",
      },
      {
        title: "Lighting in Ballroom Corners",
        detail:
          "Indoor hotel ballrooms sometimes use moody amber uplighting—requesting one brighter table spot helps preserve delicate fine-line work.",
      },
    ],
    recommendedServiceSlugs: [
      "bridal-mehndi-design-varanasi",
      "wedding-mehndi-varanasi",
      "sparkle-mehndi-design-varanasi",
      "rajasthani-mehndi-design-varanasi",
    ],
    nearbyLocationSlugs: ["sigra", "mahmoorganj", "sarnath", "varanasi"],
    faqs: [
      {
        question: "Do you coordinate with wedding planners at Cantt hotels?",
        answer:
          "Yes, wedding planners and destination families hosting events near Mall Road, Nadesar, or Varanasi Junction can share their full event schedule through our Wedding & Group Enquiry page.",
      },
      {
        question: "Can welcome-guest mehndi be arranged in hotel lawns in Cantt?",
        answer:
          "Group enquiries for welcome lunches, sangeet evenings, and bridesmaid gatherings can be discussed once your approximate guest count and timing are known.",
      },
      {
        question: "How should outstation brides confirm their Cantt date?",
        answer:
          "Use the 5-step Bridal Booking Enquiry form with your hotel name, event date, and preferred design style so we can follow up with availability details.",
      },
    ],
    heroImage: mediaAssets.sparkleMehndi,
  },
  {
    slug: "durgakund",
    name: "Durgakund",
    shortName: "Durgakund",
    tier: "nearby",
    district: "Varanasi",
    state: "Uttar Pradesh",
    path: "/areas-we-serve/durgakund",
    seoTitle: "Mehndi Artist in Durgakund, Varanasi | Traditional & Festive Enquiries",
    metaDescription:
      "Traditional bridal, festive, Karwa Chauth, and family mehndi visits near Durga Mandir Road, Tulsi Manas Mandir, and Kabir Nagar in Durgakund, Varanasi.",
    h1Prefix: "Mehndi Artist in",
    h1Highlight: "Durgakund, Varanasi",
    heroEyebrow: "TEMPLE HERITAGE · DURGAKUND",
    heroSubtitle:
      "Traditional bridal, Karwa Chauth, and auspicious family mehndi enquiries near Durga Mandir Road, Tulsi Manas Mandir, and surrounding homes.",
    overviewParagraphs: [
      "Framed by Durga Mandir and Tulsi Manas Mandir, Durgakund holds a distinctly traditional cultural atmosphere in Varanasi. Families here gravitate toward auspicious heritage motifs—lotus mandalas, kalash accents, peacock flourishes, and balanced full-palm coverage—for weddings and festive vrat occasions.",
      "Because temple-road evenings and festival days bring heavier footfall, booking slightly earlier daytime windows ensures calm arrival and unhurried detailing for bridal or festive hands."
    ],
    landmarks: [
      "Durga Mandir Road",
      "Tulsi Manas Mandir",
      "Kabir Nagar",
      "Durgakund Crossing",
    ],
    celebrationSettings: [
      "Traditional family homes & verandas",
      "Festive puja & vrat gatherings",
      "Local wedding halls & terraces",
    ],
    logisticsTips: [
      {
        title: "Festival-Day Access Planning",
        detail:
          "During Navratri, Teej, or Karwa Chauth, mentioning nearby side lanes around Durgakund helps plan smoother arrival.",
      },
      {
        title: "Auspicious Motif Preferences",
        detail:
          "Let us know if you would like lotus, diya, peacock, or personalized initials woven into traditional palm designs.",
      },
      {
        title: "Evening Schedule Cushion",
        detail:
          "Leave comfortable drying time ahead of evening puja, moonrise rituals, or temple visits.",
      },
    ],
    recommendedServiceSlugs: [
      "karwa-chauth-mehndi-varanasi",
      "festival-mehndi-varanasi",
      "rajasthani-mehndi-design-varanasi",
      "bridal-mehndi-design-varanasi",
    ],
    nearbyLocationSlugs: ["lanka", "assi", "bhelupur", "varanasi"],
    faqs: [
      {
        question: "Do you take Karwa Chauth and Teej enquiries near Durgakund?",
        answer:
          "Yes, festive vrat and puja mehndi enquiries around Durga Mandir Road and Kabir Nagar can be submitted early so slots can be confirmed prior to peak rush.",
      },
      {
        question: "Can traditional symbols be included in Durgakund bridal mehndi?",
        answer:
          "Yes, traditional lotus, peacock, paisley, and subtle personalized details can be discussed during your bridal enquiry.",
      },
      {
        question: "How far in advance should home visits near Tulsi Manas Mandir be requested?",
        answer:
          "Sharing your date and preferred morning or afternoon window at least a couple of weeks ahead helps secure availability, especially during peak wedding or festival weeks.",
      },
    ],
    heroImage: mediaAssets.karwaChauthMehndi,
  },
  {
    slug: "sarnath",
    name: "Sarnath",
    shortName: "Sarnath",
    tier: "nearby",
    district: "Varanasi",
    state: "Uttar Pradesh",
    path: "/areas-we-serve/sarnath",
    seoTitle: "Mehndi Artist in Sarnath, Varanasi | Garden Lawn & Wedding Visits",
    metaDescription:
      "Bridal, Rajasthani, and family group mehndi enquiries for spacious garden lawns, resorts, and homes in Sarnath and Ashapur, Varanasi.",
    h1Prefix: "Mehndi Artist in",
    h1Highlight: "Sarnath, Varanasi",
    heroEyebrow: "NORTH-EAST BELT · GARDEN LAWNS",
    heroSubtitle:
      "On-location bridal and wedding-party mehndi enquiries across Sarnath garden lawns, Ashapur Crossing venues, and calm residential homes.",
    overviewParagraphs: [
      "Sarnath offers wide garden lawns, peaceful resorts, and spacious residential properties away from central city congestion—making it increasingly favored for daytime outdoor mehndi carnivals, large family weddings, and weekend celebrations near Ashapur and the Ring Road.",
      "Because Sarnath sits on the north-eastern edge of Varanasi, confirming travel timing and venue pin details early ensures punctual setup before outdoor guests arrive."
    ],
    landmarks: [
      "Sarnath Museum Corridor",
      "Ashapur Crossing",
      "Sarnath Ring Road",
      "Sarnath Railway Approach",
    ],
    celebrationSettings: [
      "Spacious outdoor wedding lawns",
      "Suburban resorts & farmhouse venues",
      "Calm residential family homes",
    ],
    logisticsTips: [
      {
        title: "Accurate Map Pin & Route",
        detail:
          "For newer lawns and resorts near Ashapur or the Ring Road, sharing the exact venue name and map pin prevents routing confusion.",
      },
      {
        title: "Shaded Canopy for Outdoor Lawns",
        detail:
          "A shaded tent corner keeps henna paste smooth and prevents premature flaking in open afternoon sun.",
      },
      {
        title: "Travel Time Buffer",
        detail:
          "Allow a short travel window when planning multi-event days split between central Varanasi and Sarnath.",
      },
    ],
    recommendedServiceSlugs: [
      "wedding-mehndi-varanasi",
      "bridal-mehndi-design-varanasi",
      "rajasthani-mehndi-design-varanasi",
      "festival-mehndi-varanasi",
    ],
    nearbyLocationSlugs: ["cantt", "varanasi", "mahmoorganj", "ramnagar"],
    faqs: [
      {
        question: "Do you accept wedding lawn and resort enquiries in Sarnath?",
        answer:
          "Yes, enquiries for outdoor lawns, farmhouses, and homes near Sarnath Museum Corridor and Ashapur Crossing are welcome. Travel and availability are confirmed during booking.",
      },
      {
        question: "Are large family mehndi sessions possible for Sarnath weddings?",
        answer:
          "Yes, share your estimated guest count and event hours through the Wedding & Group Enquiry form to discuss pacing and scheduling.",
      },
      {
        question: "What style works well for daytime garden mehndi in Sarnath?",
        answer:
          "Airy floral Arabic bel trails, delicate mandalas for guests, and detailed Rajasthani bridal hands all pair beautifully with bright daytime outdoor decor.",
      },
    ],
    heroImage: mediaAssets.rajasthaniMehndi,
  },
  {
    slug: "ramnagar",
    name: "Ramnagar",
    shortName: "Ramnagar",
    tier: "nearby",
    district: "Varanasi",
    state: "Uttar Pradesh",
    path: "/areas-we-serve/ramnagar",
    seoTitle: "Mehndi Artist in Ramnagar, Varanasi | Riverfront & Family Event Visits",
    metaDescription:
      "Bridal, wedding, and festive mehndi enquiries across Ramnagar Fort Road and the Shastri Bridge riverfront belt in Varanasi. Confirmed on prior booking.",
    h1Prefix: "Mehndi Artist in",
    h1Highlight: "Ramnagar, Varanasi",
    heroEyebrow: "EAST RIVERFRONT · RAMNAGAR BELT",
    heroSubtitle:
      "On-location bridal, festive, and family mehndi enquiries across Ramnagar Fort Road, Shastri Bridge approach, and residential celebrations.",
    overviewParagraphs: [
      "Across the Ganga via Shastri Bridge, Ramnagar combines historic riverfront charm near Ramnagar Fort with close-knit residential neighborhoods and celebration lawns. Families here often plan generous daytime mehndi gatherings that blend heritage patterns with relaxed home hospitality.",
      "Coordinating bridge-crossing timing ahead of peak evening hours helps keep bridal and family appointments on schedule without rushing intricate artwork."
    ],
    landmarks: [
      "Ramnagar Fort Road",
      "Shastri Bridge Approach",
      "Ramnagar Chowk",
      "Ganga Riverfront Belt",
    ],
    celebrationSettings: [
      "Heritage-area residential homes",
      "Ramnagar celebration lawns & halls",
      "Family festive & engagement sittings",
    ],
    logisticsTips: [
      {
        title: "Bridge-Crossing Timing",
        detail:
          "Factor in Shastri Bridge traffic flow when selecting late-afternoon slots so bridal mehndi wraps comfortably on time.",
      },
      {
        title: "Exact Landmark Guidance",
        detail:
          "Share proximity to Ramnagar Fort Road, Chowk, or specific colony gates to streamline arrival.",
      },
      {
        title: "Prepared Drying Area",
        detail:
          "Arrange comfortable seating with easy water/towel access for family members finishing guest designs.",
      },
    ],
    recommendedServiceSlugs: [
      "bridal-mehndi-design-varanasi",
      "festival-mehndi-varanasi",
      "wedding-mehndi-varanasi",
      "gujarati-mehndi-design-varanasi",
    ],
    nearbyLocationSlugs: ["lanka", "assi", "varanasi", "sarnath"],
    faqs: [
      {
        question: "Do you take home-visit mehndi enquiries across Shastri Bridge in Ramnagar?",
        answer:
          "Yes, bridal, family, and festive enquiries across Ramnagar Fort Road and nearby colonies are accepted. Availability and travel coordination are confirmed during booking.",
      },
      {
        question: "Can engagement and bridal mehndi both be requested in Ramnagar?",
        answer:
          "Yes, you can enquire about solo bridal coverage, engagement ring-ceremony styling, or combined family celebration sessions.",
      },
      {
        question: "Which styles are commonly requested for Ramnagar weddings?",
        answer:
          "Traditional bridal full-hand work, Gujarati paisley patterns, and floral festive designs are all popular options you can explore across our service pages.",
      },
    ],
    heroImage: mediaAssets.festivalMehndi,
  },
];

export function getAllLocationSlugs(): string[] {
  return locationsData.map((loc) => loc.slug);
}

export function getLocationBySlug(slug: string): LocationPageData | undefined {
  return locationsData.find((loc) => loc.slug === slug);
}

export function getNearbyLocations(slug: string): LocationPageData[] {
  const current = getLocationBySlug(slug);
  if (!current) return [];
  return current.nearbyLocationSlugs
    .map((s) => getLocationBySlug(s))
    .filter((item): item is LocationPageData => Boolean(item));
}
