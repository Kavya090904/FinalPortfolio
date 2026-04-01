export const projects = [
    {
        id: "clean-air-gov",
        title: "CleanAirGov",
        tagline: "Real-Time Air Quality Civic Intelligence Platform",
        description: "Transforming ward-level air quality data into actionable governance insights.",
        context: "Traditional AQI dashboards show a single number for an entire city. This lacks the granularity needed for effective local governance and citizen protection.",
        problem: [
            "Traditional dashboards use wide-area averages, missing local pollution spikes.",
            "Government officials lack real-time alerts for specific neighborhood events.",
            "Citizen reports are often unverified or slow to process manually."
        ],
        solution: "CleanAirGov uses an event-driven streaming architecture — not batch processing — ensuring zero-lag between environmental events and civic response. Every AQI reading flows through a 5-stage intelligent pipeline: Ingestion, Analysis, Spike Detection, Alert Generation, and Live Dashboard Updates.",
        features: [
            { icon: "Shield", title: "Ward-Level Monitoring", desc: "Hyper-local pollution tracking at micro-ward resolution, not city averages." },
            { icon: "Zap", title: "Real-Time Streaming", desc: "Live AQI analytics updated every ~5 seconds via Pathway engine for zero-lag insights." },
            { icon: "Cpu", title: "AI Vision Verification", desc: "Gemini Vision classifies citizen-submitted pollution photos automatically (e.g. garbage burning, smoke)." },
            { icon: "Layout", title: "Administrative Action", desc: "Enforcement tracking for government officials, including task assignment and escalation." },
            { icon: "MessageSquare", title: "RAG Assistant", desc: "Chatbot grounded in environmental regulations and health guidelines for citizen rights." },
            { icon: "Globe", title: "Exposure-Aware Navigation", desc: "Route recommendations optimized for minimal pollution exposure for pedestrians." }
        ],
        roadmap: [
            "IoT Sensor Integration — Direct hardware sensor onboarding.",
            "Multi-City Deployment — Federated architecture for multiple municipalities.",
            "Advanced Forecasting — ML-based AQI prediction models (72h ahead)."
        ],
        techStack: [
            { label: "Frontend", value: "React, Tailwind, Framer Motion" },
            { label: "Backend", value: "Node.js, Express" },
            { label: "Streaming", value: "Pathway Engine" },
            { label: "AI", value: "Gemini, RAG" }
        ],
        year: "2025",
        stack: "React · Node.js · Python · Pathway · Gemini",
        tech: ["React", "Node.js", "Python", "Pathway", "Gemini", "MongoDB"],
        link: "https://city-air-gov.vercel.app/",
        github: "https://github.com/git112/Hack-For-Green-Clean.git",
        image: "/projects/cleanairgov-1.png",
        images: ["/projects/cleanairgov-1.png", "/projects/cleanairgov-3.png"],
        category: "HACKATHON PROJECT",
        stats: [
            { label: "Update Rate", value: "5s" },
            { label: "Engine", value: "Pathway" },
            { label: "Resolution", value: "Ward" },
            { label: "Model", value: "Gemini" }
        ]
    },
    {
        id: "viznex-rewear",
        title: "CLYRA ReWear",
        tagline: "Community Clothing Exchange & Sustainable Fashion Platform",
        description: "A sustainable fashion platform where users can swap, donate, or redeem unused clothes to promote eco-friendly fashion.",
        context: "Fast fashion and textile waste are growing environmental concerns. Millions of tons of clothing end up in landfills every year despite being perfectly wearable.",
        problem: [
            "Lack of easy, community-driven platforms to exchange or donate clothing.",
            "Textile waste significantly contributes to global pollution.",
            "NGOs struggle to source specific clothing donations efficiently."
        ],
        solution: "ReWear provides a seamless marketplace for users to swap clothes, list items for donation, and connect directly with local NGOs through a unified dashboard.",
        features: [
            { icon: "Layout", title: "Item Marketplace", desc: "Browse, search, and filter pre-loved clothing by categories and seasons." },
            { icon: "Shield", title: "Role-Based Access", desc: "Distinct user flows for regular users, authenticated NGOs, and admins." },
            { icon: "Globe", title: "NGO Integration", desc: "Find nearby NGOs, trigger direct donations, and coordinate pickup requests." },
            { icon: "Zap", title: "User Dashboard", desc: "Track accumulated impact points, manage listings, and view swap history." },
            { icon: "Cpu", title: "Admin Panel", desc: "Comprehensive management of users, listings, orders, and NGO verifications." },
            { icon: "MessageSquare", title: "Secure Authentication", desc: "Enhanced platform security with email/password and OTP-based login." }
        ],
        roadmap: [
            "AI Condition Assessment — Auto-detect garment quality from uploaded photos.",
            "Carbon Impact Tracking — Visualize the environmental footprint saved per swap.",
            "Logistics Integration — Seamless delivery partner integration for door-to-door swaps."
        ],
        techStack: [
            { label: "Frontend", value: "React, TailwindCSS" },
            { label: "Backend", value: "Node.js, Express" },
            { label: "Database", value: "MongoDB Atlas" },
            { label: "Auth", value: "Custom OTP & JWT" }
        ],
        year: "2024",
        stack: "React · Node.js · Express · MongoDB",
        tech: ["React", "Node.js", "Express", "MongoDB", "TailwindCSS"],
        link: "https://drive.google.com/drive/folders/1A6f6e3TDzl1lT1G0Ex76UuIbXv2bCAXM?hl=en_GB",
        github: "https://github.com/Dhruvi686/VizNex_ReWear.git",
        image: "/projects/rewear-1.png",
        images: ["/projects/rewear-1.png", "/projects/rewear-2.png"],
        category: "HACKATHON PROJECT",
        stats: [
            { label: "Platform", value: "MERN" },
            { label: "Roles", value: "3 Types" },
            { label: "Focus", value: "Eco" },
            { label: "Team", value: "VizNex" }
        ],
        size: "small"
    },
    {
        id: "eco-pulse",
        title: "Eco Pulse",
        tagline: "Gamified Carbon Footprint Insights",
        description: "A mobile application to track and reduce user carbon footprints in Travel, Energy, Food, Waste, and Shopping through gamification and real-time CO₂ insights.",
        context: "Individual acts of carbon emission are hard to track, leading to a lack of awareness about personal environmental impact.",
        problem: [
            "Carbon calculators are typically tedious and not integrated into daily habits.",
            "Lack of incentives for making sustainable life choices.",
            "No unified platform to track multiple sustainability vectors like travel, food, and energy."
        ],
        solution: "Eco Pulse gamifies sustainability, offering daily eco-friendly tasks and challenges while rewarding users with 'eco-coins' for positive choices.",
        features: [
            { icon: "Shield", title: "Take Action", desc: "Interactive daily eco-friendly tasks designed to build sustainable habits." },
            { icon: "Zap", title: "Challenge Yourself", desc: "Set sustainability goals and participate in engaging community challenges." },
            { icon: "Layout", title: "Track Impact", desc: "Log transport, energy use, food choices, waste, and shopping in one dashboard." },
            { icon: "Globe", title: "Eco-Rewards", desc: "Earn eco-coins for sustainable choices, bringing a game element to conservation." },
            { icon: "Cpu", title: "Real-Time Insights", desc: "Instant CO₂ feedback and customized challenges based on user data." },
            { icon: "MessageSquare", title: "Organization Dashboards", desc: "Monitor and improve collective sustainability efforts at scale." }
        ],
        roadmap: [
            "Wearable Device Integration — Sync step data for automatic green travel tracking.",
            "B2B Partnership Network — Redeem eco-coins at partnered sustainable brands.",
            "AI Carbon Estimation — Use AI to estimate carbon footprints from receipts."
        ],
        techStack: [
            { label: "Frontend", value: "Flutter, Dart" },
            { label: "Backend", value: "Firebase Firestore" },
            { label: "Auth", value: "Firebase Auth" },
            { label: "Serverless", value: "Cloud Functions" }
        ],
        year: "2024",
        stack: "Flutter · Firebase · Cloud Functions",
        tech: ["Flutter", "Dart", "Firebase", "Cloud Functions"],
        link: "https://drive.google.com/drive/folders/1BLZbiIwqNidOB7esuz8X5ImXC8tBStUg?usp=sharing",
        github: "https://github.com/git112/EcoPulse_50.git",
        image: "/projects/ecopulse-1.png",
        images: ["/projects/ecopulse-1.png", "/projects/ecopulse-2.png"],
        category: "HACKATHON PROJECT",
        stats: [
            { label: "Platform", value: "Mobile" },
            { label: "Framework", value: "Flutter" },
            { label: "Database", value: "Firestore" },
            { label: "Focus", value: "Carbon" }
        ],
        size: "large"
    },
    {
        id: "ladakh-tourist-hub",
        title: "Tourist Help Hub — Ladakh",
        tagline: "Official Government Tourism Portal for Ladakh",
        description: "A full-stack MERN web application providing information and assistance for tourists visiting Ladakh, built for the Ladakh government.",
        context: "Tourists visiting Ladakh face challenges discovering government-verified services, booking local experiences, and accessing emergency resources efficiently.",
        problem: [
            "No centralized government-backed portal for authentic Ladakh tourism information.",
            "Tourists lack access to real-time local partner verification and emergency contacts.",
            "Trip planning is fragmented across unreliable third-party platforms."
        ],
        solution: "Tourist Help Hub - Ladakh is a unified government portal with role-based access for tourists, local businessmen, and administrators to enable trustworthy, real-time travel assistance.",
        features: [
            { icon: "Globe", title: "Destination Discovery", desc: "Curated destination guides with rich media and local verified information." },
            { icon: "Shield", title: "Government Verified", desc: "Official portal with government-backed local partner verification system." },
            { icon: "Layout", title: "Trip Planner", desc: "Interactive trip planning tools with booking integration and permit management." },
            { icon: "Zap", title: "Real-Time Updates", desc: "Live weather, road conditions, and emergency service alerts for travelers." },
            { icon: "Cpu", title: "Role-Based Access", desc: "Separate flows for Tourists, Local Businessmen, Government officials, and Admins." },
            { icon: "MessageSquare", title: "Emergency Services", desc: "Instant access to emergency contacts and rescue coordination services." }
        ],
        roadmap: [
            "Multilingual Support — Ladakhi, Hindi, English for broader accessibility.",
            "Offline Mode — Download trip guides for use in low-connectivity mountain regions.",
            "AI Itinerary Builder — Personalized trip plans based on interests and season."
        ],
        techStack: [
            { label: "Frontend", value: "React.js" },
            { label: "Backend", value: "Node.js + Express" },
            { label: "Database", value: "MongoDB Atlas" },
            { label: "API", value: "REST API" }
        ],
        year: "2024",
        stack: "MERN Stack · REST API",
        tech: ["React", "Node.js", "Express", "MongoDB"],
        link: "https://www.figma.com/design/9ilaoxkOZCMynHrSmUfggt/Ladakh?node-id=960-64",
        github: "https://github.com/Dhruvi686/Tourist-Help-Hub-Ladakh.git",
        image: "/projects/ladakh-1.jpg",
        images: ["/projects/ladakh-1.jpg", "/projects/ladakh-2.png"],
        category: "CLIENT PROJECT",
        stats: [
            { label: "Type", value: "Govt." },
            { label: "Stack", value: "MERN" },
            { label: "Region", value: "Ladakh" },
            { label: "Roles", value: "4 Types" }
        ],
        size: "small"
    },
    {
        id: "indux-properties",
        title: "Indux Properties",
        tagline: "Real Estate Platform — Buy, Rent & Discover Homes",
        description: "A modern real estate web platform allowing users to search, buy, and rent properties including land, houses, and PG accommodations.",
        context: "The real estate search experience is often cluttered and overwhelming. Users need a clean, efficient way to find and compare properties with relevant filters.",
        problem: [
            "Existing platforms are overloaded with ads and irrelevant listings.",
            "Filtering by specific needs (BHK, facing, price range) is complex on most sites.",
            "No unified view that connects agents, owners, and developers in one place."
        ],
        solution: "Indux Properties delivers a premium, clutter-free real estate experience with powerful filters, clean listing cards, and a verified contact system for all stakeholders.",
        features: [
            { icon: "Layout", title: "Smart Property Search", desc: "Search by location, type, BHK, price range, and custom filters like facing direction." },
            { icon: "Globe", title: "Buy & Rent Modes", desc: "Distinct flows for buyers and renters with tailored search results and sorting options." },
            { icon: "Shield", title: "Verified Listings", desc: "Properties listed by Agents, Owners, or Developers with clear labeling for trust." },
            { icon: "Cpu", title: "Advanced Filters", desc: "Age of property, square footage, property type, facing, and amenity-based filtering." },
            { icon: "Zap", title: "Listing Management", desc: "Owners can list properties with photos, descriptions, and contact information." },
            { icon: "MessageSquare", title: "Contact Owner", desc: "Direct contact button on every listing for quick inquiries without intermediaries." }
        ],
        roadmap: [
            "AI Price Estimation — Automated market-value assessment based on location data.",
            "Virtual Tours — 3D walkthrough integration for listed properties.",
            "EMI Calculator — Integrated loan estimation and bank partner tie-ups."
        ],
        techStack: [
            { label: "Design", value: "Figma" },
            { label: "Frontend", value: "React.js" },
            { label: "Backend", value: "Node.js, Express" },
            { label: "Database", value: "MongoDB" }
        ],
        year: "2024",
        stack: "React · Node.js · Figma Design",
        tech: ["React", "Node.js", "MongoDB", "Figma"],
        link: "https://www.figma.com/design/1JP5ETu8euqYv6558h05dp/Indux-Properties-1.0?node-id=0-1",
        github: null,
        image: "/projects/indux-1.png",
        images: ["/projects/indux-1.png", "/projects/indux-2.png"],
        category: "CLIENT PROJECT",
        stats: [
            { label: "Type", value: "Real Estate" },
            { label: "Design", value: "Figma" },
            { label: "Mode", value: "Buy/Rent" },
            { label: "Stack", value: "MERN" }
        ],
        size: "small"
    },
    {
        id: "ebattery-app",
        title: "E-Battery App",
        tagline: "Digital Battery Marketplace — Browse, Compare & Buy",
        description: "A digital platform for selecting and purchasing batteries. Users can browse categories, view product details, and add items to the cart or wishlist with ease.",
        context: "Buying batteries involves navigating complex specifications (type, capacity, brand) across many product lines — customers need a clear, guided shopping experience.",
        problem: [
            "Customers struggle to identify the right battery for their vehicle or device type.",
            "No centralized platform offering multi-category battery browsing with comparison.",
            "Product details and compatibility information are scattered across manufacturer sites."
        ],
        solution: "E-Battery App consolidates all battery categories into a clean marketplace with smart search, product detail views, cart and wishlist functionality, and an admin panel for complete business management.",
        features: [
            { icon: "Layout", title: "Category Browsing", desc: "Browse Car, SMF, Inverter, Heavy Engine, and 3-Wheeler battery categories easily." },
            { icon: "Globe", title: "Seller Marketplace", desc: "Become a seller and list battery products with pricing, specs, and availability." },
            { icon: "Shield", title: "Wishlist & Cart", desc: "Save batteries to wishlist and manage cart with a smooth checkout experience." },
            { icon: "Cpu", title: "Admin Dashboard", desc: "Full admin panel for product management, order tracking, and inquiry handling." },
            { icon: "Zap", title: "Order Trends", desc: "Analytics chart for order and inquiry trends to monitor business performance." },
            { icon: "MessageSquare", title: "Location-Based Search", desc: "Search batteries by location to find nearby sellers and service centers." }
        ],
        roadmap: [
            "Battery Compatibility Checker — Enter vehicle model to get exact compatible batteries.",
            "Service Center Locator — GPS-integrated map to find nearby authorized service centers.",
            "Subscription Plans — Recurring battery replacement and maintenance subscriptions."
        ],
        techStack: [
            { label: "Design", value: "Figma" },
            { label: "Frontend", value: "React.js" },
            { label: "Backend", value: "Node.js, Express" },
            { label: "Database", value: "MongoDB" }
        ],
        year: "2024",
        stack: "React · Node.js · Figma Design",
        tech: ["React", "Node.js", "MongoDB", "Figma"],
        link: "https://www.figma.com/design/TemBQUyFUDC8jmHM2S2UCk/E-Battery--App?node-id=174-1510",
        github: null,
        image: "/projects/ebattery-1.png",
        images: ["/projects/ebattery-1.png", "/projects/ebattery-2.png"],
        category: "CLIENT PROJECT",
        stats: [
            { label: "Type", value: "E-Commerce" },
            { label: "Design", value: "Figma" },
            { label: "Panel", value: "Admin" },
            { label: "Stack", value: "MERN" }
        ],
        size: "small"
    },
    {
        id: "medify",
        title: "Medify",
        tagline: "Digital Healthcare Platform for Academic Institutions",
        description: "A full-stack web application for managing medical slips, expenses, and healthcare records seamlessly for students and staff.",
        context: "Academic institutions struggle to digitize medical record management, leading to paper-based inefficiencies in tracking healthcare expenses and audit trails.",
        problem: [
            "Manual medical slip handling creates delays and record-keeping errors.",
            "No unified system for departments to track and report their healthcare expenses.",
            "Accountants lack real-time dashboards to monitor institutional health spending."
        ],
        solution: "Medify provides role-based access for students, staff, and accountants — enabling digital slip management, expense reporting, and audit calendar with live spend trend analytics.",
        features: [
            { icon: "Layout", title: "Role-Based Access", desc: "Distinct flows for Students, Staff, Accountants, and Administrators." },
            { icon: "Shield", title: "Medical Slip Management", desc: "Digital creation, tracking, and approval of medical slips for students and staff." },
            { icon: "Cpu", title: "Expense Dashboard", desc: "Live financial overview with Total Expense, Dept Expense, and Monthly Spend KPIs." },
            { icon: "Zap", title: "Spend Trend Charts", desc: "Interactive line chart visualizing monthly budget consumption across departments." },
            { icon: "Globe", title: "Audit Calendar", desc: "Built-in calendar for scheduling and tracking medical audit events." },
            { icon: "MessageSquare", title: "Department Reports", desc: "Expense reports segmented by department for transparent financial management." }
        ],
        roadmap: [
            "Mobile App — Flutter-based companion app for students to submit slips on the go.",
            "Insurance Integration — Direct tie-up with health insurance for auto-claim processing.",
            "AI Anomaly Detection — Flag unusual expense patterns for audit investigation."
        ],
        techStack: [
            { label: "Frontend", value: "React.js" },
            { label: "Backend", value: "Node.js, Express" },
            { label: "Database", value: "MongoDB" },
            { label: "Auth", value: "JWT, Role-Based" }
        ],
        year: "2024",
        stack: "MERN Stack · JWT Auth",
        tech: ["React", "Node.js", "Express", "MongoDB"],
        link: "https://github.com/Kavya090904/MedifyFinal",
        github: "https://github.com/Kavya090904/MedifyFinal.git",
        image: "/projects/medify-1.png",
        images: ["/projects/medify-1.png", "/projects/medify-2.png"],
        category: "ACADEMIC PROJECT",
        stats: [
            { label: "Platform", value: "Web" },
            { label: "Stack", value: "MERN" },
            { label: "Roles", value: "4 Types" },
            { label: "Domain", value: "HealthTech" }
        ],
        size: "small"
    },
    {
        id: "securesafar",
        title: "Secure Safar",
        tagline: "Group Travel Safety & Real-Time Location Tracking App",
        description: "A Flutter mobile app that ensures traveler safety through real-time group location tracking, geofencing alerts, and family monitoring.",
        context: "Group travel — especially for students and families — involves safety risks when members stray too far from the group without any notification system.",
        problem: [
            "No easy way for group leaders to monitor member locations in real-time during travel.",
            "Out-of-range alerts are absent in existing travel apps, causing safety concerns.",
            "Family members have no way to track loved ones on trips remotely."
        ],
        solution: "Secure Safar uses geofencing and live GPS tracking to alert group leaders when a member goes out of range (50m), offering peace of mind for group travel and family trips.",
        features: [
            { icon: "Globe", title: "Real-Time Tracking", desc: "Live map view of all group members' locations updated continuously during the trip." },
            { icon: "Shield", title: "Geofencing Alerts", desc: "Instant alerts when any member moves outside the 50-meter safety radius." },
            { icon: "Zap", title: "Group Trip Management", desc: "Create or join a group with a unique trip code. Leader manages the session." },
            { icon: "Layout", title: "Family Mode", desc: "Dedicated family tracking tab for parents monitoring children during travel." },
            { icon: "Cpu", title: "Place Search", desc: "Integrated location search to discover and navigate to nearby places during the trip." },
            { icon: "MessageSquare", title: "Member Status", desc: "See real-time in-range or out-of-range status for all members joined in the group." }
        ],
        roadmap: [
            "SOS Emergency Broadcast — One-tap distress signal sent to all group members.",
            "Offline Maps — Cached map tiles for use in low/no network mountain regions.",
            "Trip History — Replay past routes for review and safety analysis."
        ],
        techStack: [
            { label: "Frontend", value: "Flutter, Dart" },
            { label: "Backend", value: "Firebase Firestore" },
            { label: "Maps", value: "Google Maps SDK" },
            { label: "Auth", value: "Firebase Auth" }
        ],
        year: "2024",
        stack: "Flutter · Firebase · Google Maps",
        tech: ["Flutter", "Dart", "Firebase", "Google Maps"],
        link: "https://github.com/Kavya090904/securesafar2.0",
        github: "https://github.com/Kavya090904/securesafar2.0.git",
        image: "/projects/securesafar-1.png",
        images: ["/projects/securesafar-1.png", "/projects/securesafar-2.png"],
        category: "ACADEMIC PROJECT",
        stats: [
            { label: "Platform", value: "Mobile" },
            { label: "Framework", value: "Flutter" },
            { label: "Tracking", value: "Live GPS" },
            { label: "Alert", value: "50m Range" }
        ],
        size: "small"
    }
];
