export const pdfCaseStudies = [
  {
    id: 'expedia-ai-trip-planner',
    title: 'Expedia AI Trip Planner',
    category: 'UI/UX',
    pdfUrl: '/pdfs/expedia-ai-trip-planner.pdf',
    desc: "Redesigned Expedia's chat-based AI Trip Planner into a visual, personalized, and dynamic itinerary builder that reduces friction and empowers travelers.",
    buttonLabel: 'View Case Study PDF',
    accentColor: '#1668E3',
    brandBg: '#0D2B56',
    deckTitle: "Enhancing Expedia's AI Trip Planner",
    deckSubtitle: 'A Redesign for the Next Generation of Travel',
    totalPages: 10,
    slides: [
      {
        page: 1,
        heading: "Enhancing Expedia's AI Trip Planner",
        subheading: 'A Redesign for the Next Generation of Travel',
        highlights: [
          'Category: UI/UX Case Study',
          'Focus: Replacing linear chat-based trip planning with an interactive, visual AI itinerary builder',
          'Key Entry Point: "Plan a new escape with AI" CTA directly on the Expedia home screen'
        ]
      },
      {
        page: 2,
        heading: 'Introduction & Goals',
        subheading: 'Product Audit & Brand Statement',
        highlights: [
          'Understand the current state of Expedia vs. the market',
          'Simplify and streamline the end-to-end trip planning process',
          'Empower travelers to make informed decisions faster'
        ],
        callout:
          'HMW: How might we enhance Expedia\'s trip planning experience to empower travelers to effortlessly create personalized and fulfilling travel experiences?'
      },
      {
        page: 3,
        heading: 'Desk Research',
        subheading: 'SWOT & Competitive Analysis (MakeMyTrip, ixigo, Goibibo)',
        highlights: [
          'Similar Capabilities: Multi-product travel offerings (flights, hotels, activities) across web & mobile',
          'Apparent Differences: Expedia has a mature global AI infrastructure, while Indian OTAs focus on hyper-local deals and PNR/fare alerts',
          'Key Learnings: Gamification & rewards (like GoCash+) drive repeat engagement',
          'Opportunities: Hyper-personalized AI trip planning + AI-driven dynamic pricing & alerts'
        ]
      },
      {
        page: 4,
        heading: 'Drawbacks of Chat-Based AI Trip Planner',
        subheading: 'Why the existing conversational flow fell short',
        highlights: [
          'Limited Customization Options: Pre-set templates/filters and lack of visual customization',
          'Linear Interaction: Sequential Q&A format makes revisiting or modifying choices difficult',
          'Lack of Visual Feedback: Text-heavy interface makes it hard to visualize an itinerary',
          'Hidden Complexity: Lack of transparency and oversimplified recommendations'
        ]
      },
      {
        page: 5,
        heading: 'User Research',
        subheading: 'Survey (21 Responses) & User Interviews (5)',
        highlights: [
          'Target Audience: Ages 25–45, middle-to-high income, frequent leisure & business travelers',
          '80% of survey respondents consider personalized travel experiences important',
          '100% desired AI features prioritizing: (1) Personalized itinerary creation, (2) Budget optimization, (3) Destination recommendation',
          'Interview Insight: Who they travel with matters more than where they go; users want verified, authentic reviews'
        ]
      },
      {
        page: 6,
        heading: 'Persona & User Journey Map',
        subheading: 'Kshitij Chopra — 30s, Software Engineer, Pune',
        highlights: [
          'Profile: Budget-conscious family traveler who values experiences over luxury',
          'Phase 1 — Inspiration & Research: Explores destinations, compares options, feels overwhelmed by scattered info',
          'Phase 2 — Planning & Booking: Looks for deals, struggles to align group preferences',
          'Phase 3 — Pre-Trip Preparation: Builds day-by-day schedule and tracks logistics'
        ]
      },
      {
        page: 7,
        heading: 'Verified & Rejected Assumptions + Solutions',
        subheading: 'From research insights to product solutions',
        highlights: [
          'Confirmed: Expedia\'s AI chatbot is unhelpful and opaque due to lack of transparent decision-making',
          'Rejected (Confirmation Bias): 100% of interviewees did not feel overwhelmed by Expedia\'s main interface',
          'Solution 1 — Personalized Recommendation Engine: Captures user preferences (budget, companions, interests) to tailor results',
          'Solution 2 — Dynamic Itinerary Builder: Generates editable day-wise itineraries with collaboration and real-time updates'
        ]
      },
      {
        page: 8,
        heading: 'User Flows & Wireframes',
        subheading: 'Before (Linear Chatbot) vs. After (Structured Visual Flow)',
        highlights: [
          'Before: Entry Point → CTA → Welcome Message → Linear Chat Input → Binary AI Response → Exit',
          'After: Entry Point → Destination → Date Range → Trip Type & Companions → Personalizations → Budget Tier → Customizable Itinerary',
          'Wireframes cover Destination search, Date picker, Companion selector, Interest tags, and Day-by-Day Itinerary view'
        ]
      },
      {
        page: 9,
        heading: 'Style Guide & Components',
        subheading: 'Design System Alignment',
        highlights: [
          'Typography: Centra No2 across Headings, Large, Medium, Small, and xSmall (Regular & Bold)',
          'Brand Colors: Expedia Yellow (#FFCB00), Primary Blue (#1668E3), Deep Navy (#0D2B56), and clean neutrals',
          'Reusable Components: Bottom navigation bar, trip package cards, hotel rating cards, and "+1 day" itinerary chips'
        ]
      },
      {
        page: 10,
        heading: 'UI, Prototype & Usability Testing',
        subheading: 'Before vs. After Interface & CTA Validation',
        highlights: [
          'New CTA: Replaced generic "Explore trip ideas with ChatGPT" with "Plan a new escape with AI ✨"',
          'New Interface: Replaced dark text-heavy chat modal with clean "Going to" search and guided preference chips (Economy/Normal/Luxury, Family/Friends/Solo/Partner)',
          'Usability Feedback: "I found it really interesting, and personalized. It provides robust trip planning features using AI without feeling overwhelming."'
        ]
      }
    ]
  },
  {
    id: 'hinge-match-assistant',
    title: 'Hinge — Match Assistant',
    category: 'Product Management',
    pdfUrl: '/pdfs/hinge-match-assistant.pdf',
    desc: "Product strategy to reverse Hinge's India PlayStore rating decline (4.2 → 3.9) by introducing 'Dobby', a BERT-powered Match Assistant & smart rating prompt flow.",
    buttonLabel: 'View Case Study PDF',
    accentColor: '#5C2258',
    brandBg: '#5C2258',
    deckTitle: "Hinge — Improving PlayStore Ratings with 'Dobby'",
    deckSubtitle: 'Product Management Case Study',
    totalPages: 9,
    slides: [
      {
        page: 1,
        heading: 'Hinge Overview & Business Model',
        subheading: '"Designed to be deleted" — 10M+ Downloads | 3.9/5 India Rating | 223k Reviews',
        highlights: [
          'Freemium: 8 likes/day and 1 rose/week for free users',
          'Preferred Membership: Unlimited likes, see everyone who likes you, advanced filters',
          'In-App Purchases: Boosts and Roses for higher profile visibility',
          'Healthy Churn: Users leaving the app after finding a meaningful relationship (drives Word of Mouth)'
        ]
      },
      {
        page: 2,
        heading: 'Decline in PlayStore Ratings',
        subheading: 'Problem Identification & Business Impact',
        highlights: [
          'India PlayStore rating fell from 4.2 (Dec \'22) to 3.9 (Feb \'23); average rating from Nov \'22–Jan \'23 was 1.93 stars',
          '60% of recent ratings (1,280 of 2,108) were 1-star; less than 2.2% of total users had rated the app',
          'Why it matters: 53% of Android users discover apps via store search, 59% check ratings before downloading, and 70% view 4–5 star brands more positively'
        ]
      },
      {
        page: 3,
        heading: 'Deep Dive & User Validation',
        subheading: 'Opportunity Mapping & Survey (102 Respondents)',
        highlights: [
          'Demographics: 59% aged 18–34 yrs, 28% aged 35–50 yrs',
          '61% found it difficult to think of an engaging pick-up comment',
          '58% found it difficult to get matches',
          '53% struggled to select the right section to like/rose/comment, and 40% felt difficulty initiating conversation'
        ]
      },
      {
        page: 4,
        heading: 'Analyzing User Flow & Problem Definition',
        subheading: 'Persona: Sanket (27YO, Male) & User Pain Points',
        highlights: [
          'Users are cautious with their limited daily likes and hesitate on Profile Selection, Standouts, and Section Selection',
          'Problem Definition: Users struggle to make a mark in a recipient\'s feed to trigger a Match, reducing activity and leading to negative emotions, attrition, and 1-star ratings',
          'Value Generated: Higher matching probability, reduced hesitancy, more conversations, and improved app ratings'
        ]
      },
      {
        page: 5,
        heading: 'Brainstorming Ideas',
        subheading: 'Three Solution Concepts',
        highlights: [
          '1. Rewards: Incentivize consecutive likes, matches, and 5-message conversations with bonus likes',
          '2. Smart Assistant: Provide Match Score, Detailed Match Criteria (Standouts), and Section/Comment Assistance',
          '3. Like Shortlist: Allow users to bookmark/shortlist profiles to revisit and like later'
        ]
      },
      {
        page: 6,
        heading: 'Choosing the Best Idea',
        subheading: 'Weighted Prioritization Matrix',
        highlights: [
          'Evaluated across Impact on Users (1.5x), Impact on Ratings (2x), User Preference, Reach & Retention, and Ease of Implementation',
          'Smart Assistant scored 22.5 (Winner) vs. Rewards (21.25) and Like Shortlist (18.0)',
          '~53% of survey respondents preferred Smart Assistant; feeds users better insights to build confidence and drive quality matches'
        ]
      },
      {
        page: 7,
        heading: "Implementing 'Match Assistant' & Rating Prompts",
        subheading: 'ML Matching Pipeline & Google Play In-App Review Strategy',
        highlights: [
          'Step 1: Query regional database to sort profiles by basic user data',
          'Step 2: Filter sorted profiles against user preferences (eliminating false matches)',
          'Step 3: Generate BERT Sentence Similarity vectors & Cosine Similarity = Profile Match Score',
          'Smart Rating Prompts: Triggered at high-satisfaction moments (every 5th successful conversation or every 15 days for unrated / <4-star users)'
        ]
      },
      {
        page: 8,
        heading: "Experiencing 'Dobby' — Your Match Assistant",
        subheading: 'In-App UX Walkthrough',
        highlights: [
          'Onboarding: Introduces Dobby as a friendly dating app guide upon login',
          'Profile Match Scores: Displays compatibility score (e.g., 8.5) and highlights shared interests',
          'Section & Comment Assistance: Recommends which prompt/photo to like and suggests witty comment topics',
          'Standouts Analysis: Explains why a Standout profile matches user preferences (e.g., hometown, food, religion)'
        ]
      },
      {
        page: 9,
        heading: 'Measuring Success & Mitigating Pitfalls',
        subheading: 'Metrics Framework & Future Scope',
        highlights: [
          'North Star Metric: App Ratings ↑ (Monthly)',
          'L1 Metrics: Avg time, % of likes, % of matches/likes, Split & Change in ratings, New/Existing users',
          'L2 Metrics: MAU, No. of Likes, No. of Conversations, Healthy Churn ↑ / Unhealthy Churn ↓',
          'Pitfall Mitigations: Affirmation messages for low scores, dynamic prompt templates to prevent banner blindness, and an option to disable Dobby'
        ]
      }
    ]
  },
  {
    id: 'ola-maps-search',
    title: 'Ola Maps — Search Experience',
    category: 'Product Management',
    pdfUrl: '/pdfs/ola-maps-search.pdf',
    desc: 'Product case study designing the map & location search experience for Ola Maps in India, turning Ola Rides engagement gaps into Interactive Map & AR Live View discovery.',
    buttonLabel: 'View Case Study PDF',
    accentColor: '#1E293B',
    brandBg: '#111827',
    deckTitle: 'Ola Maps — Designing the Map & Location Search Experience',
    deckSubtitle: 'Product Management Case Study',
    totalPages: 10,
    slides: [
      {
        page: 1,
        heading: 'Problem Statement',
        subheading: 'Map & Location Search Experience for India',
        highlights: [
          'Design a search experience for map/location search benchmarking Google Maps, Apple Maps, and MapMyIndia',
          'Identify what Ola Maps can do differently specifically for users in India',
          'Account for current trends and future AR/VR applications'
        ]
      },
      {
        page: 2,
        heading: 'Business Implications & Strategy',
        subheading: 'Leveraging Ola Rides for Maximum Reach',
        highlights: [
          '5 Use Cases: Ola Rides (driver & passenger), Ola EVs (Scooter & Car), Personal daily usage, Delivery services, and B2B APIs',
          'Focused on Ola Rides first as the quickest path to awareness and traction',
          'Funnel: Awareness (inside Ola Rides) → Interest (personal shift to Ola Maps) → Desire/Action (B2B & ecosystem demand)'
        ]
      },
      {
        page: 3,
        heading: 'Benchmarking Popular Map Applications',
        subheading: 'Google Maps vs. Apple Maps vs. MapMyIndia (MAPPLS) vs. Ola Maps',
        highlights: [
          'Must-Haves (Discovery & Engagement): Category search, reviews & metadata, multi-mode navigation, contextual POIs along the way, offline maps',
          'Performance: High India accuracy & coverage, clean balanced UI (similar to MAPPLS, avoiding Google Maps clutter)',
          'Future Tech (Must Have): AR Live View and VR virtual previews'
        ]
      },
      {
        page: 4,
        heading: 'Users of Ola Rides & Engagement Gaps',
        subheading: 'Journey Mapping for Drivers, Passengers & Indirect Passengers',
        highlights: [
          'Drivers: Engagement gaps while waiting for passenger pickup and driving to destination',
          'Passengers: Engagement gaps while waiting for cab arrival and riding to destination',
          'Indirect Passengers: Booking cabs for family/friends and waiting for trip completion'
        ]
      },
      {
        page: 5,
        heading: 'User Segmentation & Interviews',
        subheading: 'Cohort Definition',
        highlights: [
          'Passengers (Demographic): College students, Working professionals, Senior citizens',
          'Drivers (Vehicle Type): 2-wheeler, 3-wheeler (Auto/E-Rickshaw), and 4-wheeler drivers',
          'Indirect Passengers (Behavioral): Relatives of senior citizens and friends/family without internet access'
        ]
      },
      {
        page: 6,
        heading: 'User Personas',
        subheading: 'Key Personas Across Cohorts',
        highlights: [
          'Passengers: Rishabh (29, Delhi — new to city, weekend explorer), Ananya (22, Lucknow — seeks lesser-known spots), Shikhar (34, Mumbai — consultant wanting authentic place insights)',
          'Driver: Mangey Ram (38, Pune — needs reliable navigation in narrow streets)',
          'Indirect Passenger: Divya (26, Noida — books cabs for visiting grandparents, needs reliable live tracking)'
        ]
      },
      {
        page: 7,
        heading: 'Solutions & Jobs-To-Be-Done',
        subheading: 'Three Differentiated Features for Ola Maps',
        highlights: [
          'JTBD: When exploring places without driving myself, help me discover and evaluate appropriate spots seamlessly during my ride',
          'Solution 1 — Interactive Map & Live View (AR): Passenger-only AR camera overlay with category filters (e.g., pharmacies, cafes) along the route',
          'Solution 2 — Social Connect: Prioritize places visited by friends directly in search metadata',
          'Solution 3 — Virtual Preview: Crowdsourced + AI-generated virtual previews across times of day and seasons'
        ]
      },
      {
        page: 8,
        heading: 'RICE Prioritization & Mockups',
        subheading: 'Prioritizing What to Build First',
        highlights: [
          'Interactive Map / Live View: Score 92.57 (Reach: 9, Impact: 9, Confidence: 8, Effort: 7) — Winner',
          'Virtual Preview: Score 72.00 (high effort due to crowdsourcing & image processing)',
          'Social Connect: Score 42.00 (may appeal mainly to younger cohorts)',
          'Mockups: Before Trip (search along route & add stops), During Trip (radius-based category list), and AR Live View'
        ]
      },
      {
        page: 9,
        heading: 'Metrics Analysis & Pitfalls',
        subheading: 'Measuring Launch Health & Mitigating Risks',
        highlights: [
          'Discovery & Engagement: % of riders using Ola Map & Live View, engagement time as % of ride time, actions per ride',
          'Retention & Health: MAU, repeat usage, Live View latency and camera refresh rate',
          'Satisfaction & Adoption: NPS score, negative feedback %, standalone app downloads',
          'Mitigations: Field/beta testing for AR refresh speed; A/B testing display density to avoid clutter'
        ]
      },
      {
        page: 10,
        heading: 'Search Experience Summary & Future Scope',
        subheading: 'Three-Phase Experience & Parallel Businesses',
        highlights: [
          '3 Phases: (1) Discovery, (2) Exploring/Interacting (offline + AR Live View), (3) Contributing Data (incentivized with ride discounts)',
          'Monetization: AR advertising for restaurants/shops on category searches',
          'Ola EV Integration: Front-camera AR Live View on Ola Scooter/Car when speed is below a safe threshold',
          'Travel Modes & B2B: Tourist/Foodie modes during rides + developer APIs for external apps'
        ]
      }
    ]
  }
];
