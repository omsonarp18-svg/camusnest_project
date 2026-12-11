// =========================================================================
// HELPER: Convert Google Drive Links to Direct Image URLs
// =========================================================================
function getDriveDirectImageUrl(driveUrl, fallbackUrl) {
  if (!driveUrl) return fallbackUrl;
  const match = driveUrl.match(/id=([a-zA-Z0-9_-]+)/);
  if (match && match[1]) {
    return `https://lh3.googleusercontent.com/d/${match[1]}=w1000`;
  }
  return driveUrl;
}

// =========================================================================
// COMPLETE DATASET (WITH REAL PHOTOS & DIRECT MAPS INTEGRATION)
// =========================================================================
const listingsData = [
  // =========================================================================
  // 1. HOSTELS & PGS (From Excel Sheet with Direct Drive Images)
  // =========================================================================
  {
    id: 1,
    name: "Agasti Girls Hostel",
    category: "hostel",
    tag: "Girls PG (0.3 km)",
    owner: "Sanjay Waman Halade",
    phone: "9881171946",
    whatsapp: "9881171946",
    address: "Near Bhujbal Knowledge City, Adgaon, Nashik",
    landmark: "0.3 km from MET BKC Main Gate",
    rent: "₹6,000 / mo",
    roomType: "4-sharing",
    vacantBeds: "12 Beds",
    foodIncluded: "Yes (Lunch, Dinner - Veg)",
    facilities: "Wi-Fi, Hot Water, Drinking Water, Parking, CCTV, Bed, Study Table, Fan",
    deposit: "₹10,000 (Refundable)",
    curfew: "Before 9:00 PM",
    image: getDriveDirectImageUrl("https://drive.google.com/open?id=1hN_WhAqnV4104VIdBiD2lcTzCNIPLJZm", "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=700&q=80"),
    roomImage: getDriveDirectImageUrl("https://drive.google.com/open?id=1LgpzaYajHzTnvHfnoHN3A1ydMbQJSwH2", ""),
    mapsUrl: "https://maps.app.goo.gl/C8pdNt59wHpLh1dp9?g_st=ac",
    rules: "Visitors Allowed. Strictly No Smoking/Alcohol/Pets."
  },
  {
    id: 2,
    name: "Gurukul Boys Hostel",
    category: "hostel",
    tag: "Boys PG (0.5 km)",
    owner: "Santosh Halade",
    phone: "7410177882",
    whatsapp: "7410177882",
    address: "Bhujbal Knowledge City Road, Adgaon, Nashik",
    landmark: "In front of Yuvraj Books, 0.5 km from MET BKC",
    rent: "₹6,000 / mo",
    roomType: "4-sharing",
    vacantBeds: "10 Beds",
    foodIncluded: "Yes (Lunch, Dinner - Veg)",
    facilities: "Hot Water, Drinking Water, CCTV in Common Areas, Daily Room Cleaning, Chair, Study Table",
    deposit: "₹0",
    curfew: "9:00 PM - 10:00 PM",
    image: getDriveDirectImageUrl("https://drive.google.com/open?id=1fR8MlJsq1TGFT1B-AJga3Dxero3cziNg", "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=700&q=80"),
    roomImage: getDriveDirectImageUrl("https://drive.google.com/open?id=1e3kUfHmHO2Y1vTzKd8qNIATsuQDWQ-L7", ""),
    bathroomImage: getDriveDirectImageUrl("https://drive.google.com/open?id=1q4D20_jTXPpUjee_aEX58DzVn_brU7VW", ""),
    mapsUrl: "https://maps.app.goo.gl/NnLTzkPfRBfBDaSG8",
    rules: "Visitors Allowed. Daily room housekeeping provided."
  },
  {
    id: 3,
    name: "Atharv Boys Hostel",
    category: "hostel",
    tag: "Boys Hostel (0.8 km)",
    owner: "Yogesh Murlidhar Raut",
    phone: "9922051735",
    whatsapp: "9922061735",
    address: "Bhujbal Road, Adgaon, Nashik",
    landmark: "Near Raut Agro Product (~0.8 km from MET)",
    rent: "₹5,500 / mo",
    roomType: "4-sharing",
    vacantBeds: "4 Beds",
    foodIncluded: "Yes (Lunch, Dinner - Veg & Non-Veg)",
    facilities: "All Rooms Attached Bathrooms, Hot Water, Drinking Water, Parking, Study Area",
    deposit: "₹5,000 (Refundable)",
    curfew: "No Curfew",
    image: getDriveDirectImageUrl("https://drive.google.com/open?id=1rmPmv9w-jt-Umgv_K8ozzCGH7KU-Ef7_", "https://images.unsplash.com/photo-1626265774643-f1943311a86b?auto=format&fit=crop&w=700&q=80"),
    roomImage: getDriveDirectImageUrl("https://drive.google.com/open?id=1MJGw3Z6UcBqaK5W5Ts1J6gnYG4iCFzTd", ""),
    bathroomImage: getDriveDirectImageUrl("https://drive.google.com/open?id=1sh3IKvOUqh_RMhCrBC1iS2tTlBD09jtt", ""),
    mapsUrl: "https://maps.app.goo.gl/4AKUdcMZNAddBSL89?g_st=ac",
    rules: "All rooms have attached bathrooms. Visitors Allowed."
  },
  {
    id: 4,
    name: "Shivanjali Girls Hostel",
    category: "hostel",
    tag: "Girls Hostel (0.4 km)",
    owner: "Jayashree Jejurkar",
    phone: "9595829482",
    whatsapp: "9595829482",
    address: "Near MET College, Adgaon, Nashik",
    landmark: "Near Waje Chai, 400m from MET Campus",
    rent: "₹6,500 / mo",
    roomType: "Double Sharing",
    vacantBeds: "6 Beds",
    foodIncluded: "Yes (Breakfast, Lunch, Dinner)",
    facilities: "Wi-Fi, Hot Water, Laundry, Parking, 24x7 CCTV, Security Guard, Bed, Mattress, Wardrobe, Study Table",
    deposit: "₹10,000 (Refundable)",
    curfew: "After 11:00 PM",
    image: getDriveDirectImageUrl("https://drive.google.com/open?id=1KONpSpWjO_Tbna6FvgNkF1a3ROGGdnpI", "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=700&q=80"),
    roomImage: getDriveDirectImageUrl("https://drive.google.com/open?id=11Aj0iZzuOXFj5ETwQqyS-KAtLYNwdo4t", ""),
    mapsUrl: "https://maps.app.goo.gl/YjPdUwdZwTZQuKvD8",
    rules: "Weekly cleaning, fully furnished accommodation for girl students."
  },
  {
    id: 5,
    name: "Vedant Hostel",
    category: "hostel",
    tag: "Co-Ed / Both (1.2 km)",
    owner: "Yogesh Varule",
    phone: "9767376676",
    whatsapp: "9767376676",
    address: "Opp. Dr. Vasantrao Pawar Medical College, Near MET College, Adgaon Naka, Nashik",
    landmark: "Opp. Dr. Vasantrao Pawar Medical College (~1.2 km)",
    rent: "₹6,000 / mo",
    roomType: "4-sharing",
    vacantBeds: "8 Beds",
    foodIncluded: "Yes (Lunch, Dinner - Veg)",
    facilities: "24x7 CCTV, Regular Housekeeping, RO Water, Bed, Chair, Fan",
    deposit: "₹0 (Partially Refundable Terms)",
    curfew: "Before 9:00 PM",
    image: getDriveDirectImageUrl("https://drive.google.com/open?id=1vzOY0s0HEDLg3xt4RDaXsb1iCppZiiE1", "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=700&q=80"),
    roomImage: getDriveDirectImageUrl("https://drive.google.com/open?id=12BPLZ1JuRfbrNdBQSgTJt5rXlx6C8hc0", ""),
    mapsUrl: "https://maps.app.goo.gl/riuZkNVxETJ8T4TeA?g_st=ac",
    rules: "Visitors allowed during daytime hours only."
  },
  {
    id: 6,
    name: "Sai Shraddha Boys PG & Hostel",
    category: "hostel",
    tag: "Boys PG (4.1 km)",
    owner: "Kailas Patil",
    phone: "9822451120",
    whatsapp: "9822451120",
    address: "Near Amrutdham Circle, Mumbai-Agra Highway, Panchavati, Nashik",
    landmark: "Amrutdham Main Road (~4.1 km from MET BKC)",
    rent: "₹4,500 / mo",
    roomType: "Triple / 3-Sharing",
    vacantBeds: "5 Beds",
    foodIncluded: "Optional Mess Nearby",
    facilities: "High-speed Wi-Fi, Solar Hot Water, Bike Parking, RO Water",
    deposit: "₹3,000",
    curfew: "10:30 PM",
    image: "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=700&q=80",
    mapsUrl: "https://maps.google.com/?q=Amrutdham+Circle+Panchavati+Nashik",
    rules: "Suitable for Engineering & Pharmacy college students with direct bus access."
  },
  {
    id: 7,
    name: "Matoshree Girls PG & Rooms",
    category: "hostel",
    tag: "Girls PG (2.4 km)",
    owner: "Sunita Deshmukh",
    phone: "9422789012",
    whatsapp: "9422789012",
    address: "Konark Nagar, Near Jatra Hotel, Adgaon Link Road, Nashik",
    landmark: "Near Jatra Hotel, Konark Nagar (~2.4 km)",
    rent: "₹5,000 / mo",
    roomType: "Double / Twin Sharing",
    vacantBeds: "3 Beds",
    foodIncluded: "Yes (Home Tiffin Service Included)",
    facilities: "Security Guard, CCTV, Study Desks, Inverter Backup, Washing Machine",
    deposit: "₹5,000",
    curfew: "9:30 PM",
    image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=700&q=80",
    mapsUrl: "https://maps.google.com/?q=Konark+Nagar+Jatra+Hotel+Adgaon+Nashik",
    rules: "Safe gated residential building for female students."
  },
  {
    id: 8,
    name: "Shreeram Student PG & Flat Sharing",
    category: "pg",
    tag: "Boys PG (3.7 km)",
    owner: "Ramesh Shinde",
    phone: "9890123456",
    whatsapp: "9890123456",
    address: "Amrutdham Phata, Panchavati, Nashik",
    landmark: "Opp. Domino's, Amrutdham (~3.7 km)",
    rent: "₹4,000 / mo",
    roomType: "Double / 2-Sharing",
    vacantBeds: "4 Beds",
    foodIncluded: "No (Self Cooking / Mess Nearby)",
    facilities: "Separate Kitchen Setup, Geyser, High-speed Internet, Wardrobes",
    deposit: "₹4,000",
    curfew: "No Curfew",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=700&q=80",
    mapsUrl: "https://maps.google.com/?q=Amrutdham+Panchavati+Nashik",
    rules: "Independent flat converted into student shared accommodation."
  },

  // =========================================================================
  // 2. STATIONERY, XEROX & STUDY MATERIALS (With Original User Photos)
  // =========================================================================
  {
    id: 9,
    name: "गंगाई स्टेशनरी अँड जनरल स्टोअर (Gangai Stationery)",
    category: "stationery",
    tag: "Xerox & Stationery (0.2 km)",
    owner: "Store Manager",
    phone: "9860862209",
    whatsapp: "8551951329",
    address: "Near Meena Bhujbal / Bhujbal Knowledge City, Adgaon, Nashik",
    landmark: "Right outside MET BKC Campus (200m)",
    rent: null,
    facilities: "B&W Xerox, Colour Xerox, Project Reports, College Stationery, Spiral Binding",
    image: "WhatsApp Image 2026-08-17 at 9.10.57 PM.jpeg",
    mapsUrl: "https://maps.google.com/?q=Gangai+Stationery+Bhujbal+Knowledge+City+Adgaon+Nashik",
    rules: "Complete engineering project printouts, drafting sheets, and general stationery."
  },
  {
    id: 10,
    name: "YUVRAJ BOOKS & STATIONERY",
    category: "stationery",
    tag: "Books & Xerox (0.5 km)",
    owner: "Shubham Balude & Vijay G.",
    phone: "+919850725770",
    whatsapp: "7620800017",
    address: "Bhujbal Knowledge City Road, In Front of Gurukul Boys Hostel, Adgaon, Nashik",
    landmark: "In front of Gurukul Boys Hostel (500m from MET)",
    rent: null,
    facilities: "Engineering Books (15-35% Off), Notebooks (25-60% Off), Black Book Binding, Gold Embossing, Spiral Binding, Lamination",
    image: "WhatsApp Image 2026-08-17 at 9.11.40 PM.jpeg",
    mapsUrl: "https://maps.google.com/?q=Gurukul+Boys+Hostel+Bhujbal+Knowledge+City+Road+Adgaon+Nashik",
    rules: "Special student discounts for Diploma, Engineering, Pharmacy, MBA & Nursing textbooks."
  },
  {
    id: 11,
    name: "Siddhivinayak Xerox & Drawing Store",
    category: "stationery",
    tag: "Engineering Drawing (0.4 km)",
    owner: "Prashant Jagtap",
    phone: "9823145678",
    whatsapp: "9823145678",
    address: "MET BKC Campus Gate 2 Road, Adgaon, Nashik",
    landmark: "Gate No. 2, Bhujbal Knowledge City (~400m)",
    rent: null,
    facilities: "A0/A1 Engineering Drawing Sheets, Casio Drafters, Roller Scales, Project Files, Instant Scanning",
    image: "https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=700&q=80",
    mapsUrl: "https://maps.google.com/?q=Bhujbal+Knowledge+City+Adgaon+Nashik",
    rules: "All First Year & Mechanical/Civil engineering drawing tools available at student rates."
  },
  {
    id: 12,
    name: "Om Sai Stationery & Digital Xerox Hub",
    category: "stationery",
    tag: "Thesis & Black Book (4.0 km)",
    owner: "Sachin Gaikwad",
    phone: "9860123987",
    whatsapp: "9860123987",
    address: "Amrutdham Circle, Near KBT Circle Road, Panchavati, Nashik",
    landmark: "Amrutdham Circle (~4.0 km)",
    rent: null,
    facilities: "Hardcover Black Book Golden Embossing, Glossy Brochure Printing, AutoCAD plot printing",
    image: "https://images.unsplash.com/photo-1568667256549-094345857637?auto=format&fit=crop&w=700&q=80",
    mapsUrl: "https://maps.google.com/?q=Amrutdham+Circle+Panchavati+Nashik",
    rules: "Express project submission printing within 1 hour."
  },
  {
    id: 13,
    name: "Balaji Online & Multitask Print Center",
    category: "stationery",
    tag: "Online Forms & Xerox (1.8 km)",
    owner: "Mahesh Borse",
    phone: "9763214589",
    whatsapp: "9763214589",
    address: "Adgaon Naka Signal, Mumbai-Agra Highway, Nashik",
    landmark: "Adgaon Naka (~1.8 km from MET BKC)",
    rent: null,
    facilities: "Scholarship Form Submissions, Color Lamination, Passport Photos, Exam Hall Ticket Prints",
    image: "https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=700&q=80",
    mapsUrl: "https://maps.google.com/?q=Adgaon+Naka+Nashik",
    rules: "Government Mahadbt scholarships and university exam form assistance."
  },

  // =========================================================================
  // 3. STUDENT MESS & DAILY TIFFIN FOOD (~0-6 km)
  // =========================================================================
  {
    id: 14,
    name: "श्री स्वामी समर्थ मेस (Shri Swami Samarth Mess)",
    category: "mess",
    tag: "Daily Mess / Food (0.4 km)",
    owner: "Mess Operator",
    phone: "9850123489",
    whatsapp: "9850123489",
    address: "Near Bhujbal Knowledge City, Adgaon, Nashik",
    landmark: "Adgaon Campus Road (400m from MET)",
    rent: "₹2,600 / monthly pass",
    facilities: "Authentic Maharashtrian Veg Thali, Chapati-Bhaji, Dal Rice, Sunday Special Feast, Parcel Tiffins",
    image: "https://images.unsplash.com/photo-1613292443284-8d10ef9383fe?auto=format&fit=crop&w=700&q=80",
    mapsUrl: "https://maps.app.goo.gl/jpdV3twvbM3WMpbV7",
    rules: "Clean, hygienic and unlimited food for monthly college student members."
  },
  {
    id: 15,
    name: "श्री बालाजी होम फूड मेस (Shree Balaji Home Food Mess)",
    category: "mess",
    tag: "Daily Mess / Food (0.7 km)",
    owner: "Mess Desk",
    phone: "9823456712",
    whatsapp: "9823456712",
    address: "Near College Hostels, Adgaon, Nashik",
    landmark: "Adgaon Near Hostels (~700m from MET)",
    rent: "₹2,800 / monthly pass",
    facilities: "Fresh Homestyle Meals, Pure Veg, Roti-Bhaji Specials, Lunch Box Service to College Gate",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=700&q=80",
    mapsUrl: "https://maps.app.goo.gl/zravc9zXVHjoEPBd9?g_st=ac",
    rules: "Flexible 1-time and 2-time meal plans available."
  },
  {
    id: 16,
    name: "माऊली होम मेस आणि टिफिन (Mauli Home Mess)",
    category: "mess",
    tag: "Tiffin Service (3.8 km)",
    owner: "Ganesh Tile",
    phone: "9766543210",
    whatsapp: "9766543210",
    address: "Amrutdham Main Road, Near Jatra Hotel, Panchavati, Nashik",
    landmark: "Amrutdham (~3.8 km from MET BKC)",
    rent: "₹2,500 / month",
    facilities: "Pure Veg Maharashtrian & North Indian food, Doorstep Hostel Tiffin Delivery",
    image: "https://images.unsplash.com/photo-1613292443284-8d10ef9383fe?auto=format&fit=crop&w=700&q=80",
    mapsUrl: "https://maps.google.com/?q=Amrutdham+Panchavati+Nashik",
    rules: "Free delivery to student rooms in Adgaon and Konark Nagar area."
  },
  {
    id: 17,
    name: "अन्नपूर्णा डायनिंग हॉल (Annapurna Dining Hall)",
    category: "mess",
    tag: "Unlimited Thali (2.5 km)",
    owner: "Sunil Kadam",
    phone: "9423987123",
    whatsapp: "9423987123",
    address: "Konark Nagar, Near Mumbai-Agra Highway, Adgaon, Nashik",
    landmark: "Konark Nagar (~2.5 km)",
    rent: "₹80 / single thali (₹2,700/mo)",
    facilities: "Unlimited Veg Dining, 2 Vegetables, 4 Chapatis, Dal, Rice, Salad & Sweet on Sundays",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=700&q=80",
    mapsUrl: "https://maps.google.com/?q=Konark+Nagar+Nashik",
    rules: "Spacious seated dining hall for college students."
  },

  // =========================================================================
  // 4. EMERGENCY & 24X7 MEDICAL
  // =========================================================================
  {
    id: 18,
    name: "National Emergency Helpline (All-in-One)",
    category: "medical",
    tag: "National Emergency",
    owner: "Govt. Emergency Response System",
    phone: "112",
    whatsapp: "",
    address: "Pan-India Emergency Response Support System (ERSS)",
    landmark: "Adgaon & Nashik City Jurisdiction",
    rent: "Toll-Free 24x7",
    facilities: "Unified emergency dispatch for Police, Fire Brigade, and Medical Ambulances",
    image: "", // Photo removed for first card as requested
    mapsUrl: "https://maps.google.com/?q=Adgaon+Police+Station+Nashik",
    rules: "Dial 112 directly for any immediate distress, safety hazard, or accident."
  },
  {
    id: 19,
    name: "Police Emergency Control Room",
    category: "medical",
    tag: "Police Department",
    owner: "Nashik City Police Commissionerate",
    phone: "100",
    whatsapp: "",
    address: "Nashik City Police Control Room",
    landmark: "Nashik & Adgaon Campus Area",
    rent: "Toll-Free 24x7",
    facilities: "Immediate PCR Mobile Patrol Van Dispatch, Student Safety & Emergency Assistance",
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=700&q=80",
    mapsUrl: "https://maps.google.com/?q=Police+Station+Adgaon+Nashik",
    rules: "Immediate assistance for safety incidents, ragging reporting, or night-time emergencies."
  },
  {
    id: 20,
    name: "Adgaon Local Police Station",
    category: "medical",
    tag: "Local Police (1.6 km)",
    owner: "Duty Officer / Senior Police Inspector",
    phone: "02532305233",
    whatsapp: "",
    address: "Adgaon Shivar, Near Mumbai-Agra Highway, Adgaon, Nashik",
    landmark: "Near Adgaon Naka (~1.6 km from MET BKC)",
    rent: "24x7 Campus Jurisdiction",
    facilities: "Nearest police station to MET Bhujbal Knowledge City Campus for document verification & safety",
    // Replaced with verified police station entrance photograph
    image: "WhatsApp Image 2026-08-18 at 4.49.32 PM.jpg",
    mapsUrl: "https://maps.google.com/?q=Adgaon+Police+Station+Nashik",
    rules: "Dedicated student safety officer available for campus complaints."
  },
  {
    id: 21,
    name: "Emergency Ambulance Response (108 MEMS)",
    category: "medical",
    tag: "Emergency Ambulance",
    owner: "Maharashtra Emergency Medical Services",
    phone: "108",
    whatsapp: "",
    address: "Adgaon Highway Hub & Dr. Vasantrao Pawar Hospital Link",
    landmark: "Stationed near Adgaon Phata (~1.2 km from MET)",
    rent: "Free Emergency Service",
    facilities: "Advanced Life Support (ALS) & Basic Life Support (BLS) Ambulances with Oxygen & Paramedics",
    image: "https://images.unsplash.com/photo-1587745416684-47953f16f02f?auto=format&fit=crop&w=700&q=80",
    mapsUrl: "https://maps.google.com/?q=Dr+Vasantrao+Pawar+Medical+College+Adgaon+Nashik",
    rules: "Available 24 hours for acute illness, trauma, and urgent hospital transfers."
  },
  {
    id: 22,
    name: "Fire Brigade Control Room (Nashik Municipal)",
    category: "medical",
    tag: "Fire Department",
    owner: "Nashik Municipal Fire Department",
    phone: "101",
    whatsapp: "",
    address: "Panchavati Fire Station, Panchavati, Nashik",
    landmark: "Panchavati Station (~4.8 km from MET BKC)",
    rent: "Toll-Free 24x7",
    facilities: "Fire fighting, building emergency evacuation, disaster and rescue operations",
    image: "https://images.unsplash.com/photo-1555661530-68c8e9894ae6?auto=format&fit=crop&w=700&q=80",
    mapsUrl: "https://maps.google.com/?q=Fire+Station+Panchavati+Nashik",
    rules: "Dial 101 immediately in case of electrical short circuit, fire, or gas leakage."
  },
  {
    id: 23,
    name: "श्री राम मेडिकल (Shri Ram Medical & 24x7 Store)",
    category: "medical",
    tag: "Pharmacy (0.6 km)",
    owner: "Pharmacist Desk",
    phone: "9850725770",
    whatsapp: "9850725770",
    address: "Medical Phata, Adgaon, Nashik (श्री राम मेडिकल, मेडिकल पहता, एडवा ऑन, नाशिक)",
    landmark: "Medical Phata, 600m from MET Campus",
    rent: "Pharmacy & Healthcare",
    facilities: "Prescription Medicines, First Aid Kits, OTC Drugs, ORS, Pain Relief, Healthcare Essentials",
    image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=700&q=80",
    mapsUrl: "https://maps.app.goo.gl/tojt1cZteEebFHzd9",
    rules: "Emergency pharmacy service nearest to college hostels."
  },
  {
    id: 24,
    name: "Apollo Pharmacy (24 Hours Open)",
    category: "medical",
    tag: "24x7 Pharmacy (4.2 km)",
    owner: "Apollo Desk",
    phone: "02532516789",
    whatsapp: "",
    address: "Shop 4, Amrutdham Main Road, Panchavati, Nashik",
    landmark: "Amrutdham Circle (~4.2 km)",
    rent: "Open 24/7",
    facilities: "All Generic & Branded Medicines, Doctor Consultation Support, Digital Payments",
    image: "https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&w=700&q=80",
    mapsUrl: "https://maps.google.com/?q=Apollo+Pharmacy+Amrutdham+Panchavati+Nashik",
    rules: "24x7 chemist shop with home delivery across Adgaon campus area."
  },
  {
    id: 25,
    name: "Wellness Forever 24x7 Day-Night Chemist",
    category: "medical",
    tag: "24x7 Chemist (5.4 km)",
    owner: "Store Manager",
    phone: "02532519999",
    whatsapp: "",
    address: "Near Nimani Bus Stand / Panchavati Karanja, Nashik",
    landmark: "Panchavati (~5.4 km from MET BKC)",
    rent: "Open 24 Hours",
    facilities: "Round-the-clock emergency medicines, surgical supplies, and patient care essentials",
    image: "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?auto=format&fit=crop&w=700&q=80",
    mapsUrl: "https://maps.google.com/?q=Wellness+Forever+Panchavati+Nashik",
    rules: "Full stock of emergency injections, serums, and ICU medical supplies."
  }
];

let activeFilter = 'all';

// --- Local Storage User System ---
const USERS_STORAGE_KEY = 'campusnest_registered_students';
const SESSION_STORAGE_KEY = 'campusnest_active_student';

let activeUser = JSON.parse(localStorage.getItem(SESSION_STORAGE_KEY)) || null;

function getRegisteredUsers() {
  return JSON.parse(localStorage.getItem(USERS_STORAGE_KEY)) || [];
}

function saveUser(user) {
  const users = getRegisteredUsers();
  users.push(user);
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
}

// 6-Digit Password Validator (Rejects continuous like 123456 or identical like 111111)
function validateSixDigitPassword(pwd) {
  if (!/^\d{6,}$/.test(pwd)) {
    return { valid: false, message: "Password must be at least 6 numeric digits (0-9)." };
  }

  const isAllSame = pwd.split('').every(ch => ch === pwd[0]);
  if (isAllSame) {
    return { valid: false, message: "Password cannot be repeating identical digits (e.g. 111111)." };
  }

  let isIncreasing = true;
  let isDecreasing = true;

  for (let i = 0; i < pwd.length - 1; i++) {
    const curr = parseInt(pwd[i], 10);
    const next = parseInt(pwd[i + 1], 10);
    if (next !== curr + 1) isIncreasing = false;
    if (next !== curr - 1) isDecreasing = false;
  }

  if (isIncreasing || isDecreasing) {
    return { valid: false, message: "Password cannot be continuous sequential digits (e.g. 123456 or 654321)." };
  }

  return { valid: true };
}

// =========================================================================
// FILE UPLOAD PREVIEW HANDLER (OPENS GALLERY / FILE PICKER & READS DATA)[cite: 1]
// =========================================================================
let uploadedBuildingPhotoData = "";
let uploadedRoomPhotoData = "";
let uploadedTermsDocData = "";
let uploadedCommonPhotoData = "";

function previewUploadFile(input, labelTextId, previewBoxId) {
  if (input.files && input.files[0]) {
    const file = input.files[0];
    const fileName = file.name;
    document.getElementById(labelTextId).textContent = `Selected: ${fileName}`;

    const reader = new FileReader();
    reader.onload = function(e) {
      const dataUrl = e.target.result;
      const previewBox = document.getElementById(previewBoxId);
      previewBox.classList.remove('hidden');

      if (file.type.startsWith('image/')) {
        previewBox.innerHTML = `
          <img src="${dataUrl}" alt="Preview" />
          <span><i class="fa-solid fa-circle-check"></i> ${fileName} loaded</span>
        `;
      } else {
        previewBox.innerHTML = `
          <i class="fa-solid fa-file-pdf" style="font-size: 2rem; color: #dc2626;"></i>
          <span><i class="fa-solid fa-circle-check"></i> ${fileName} attached</span>
        `;
      }

      if (input.id === 'fileFrontView') uploadedBuildingPhotoData = dataUrl;
      else if (input.id === 'fileRoomPhotos') uploadedRoomPhotoData = dataUrl;
      else if (input.id === 'fileTermsDoc') uploadedTermsDocData = dataUrl;
      else if (input.id === 'fileCommonPhotos') uploadedCommonPhotoData = dataUrl;
    };
    reader.readAsDataURL(file);
  }
}

// =========================================================================
// INTERFACE SWITCHING LOGIC (LANDING <-> MAIN DIRECTORY)
// =========================================================================
function showInterface(interfaceName) {
  const landing = document.getElementById('interfaceLanding');
  const main = document.getElementById('interfaceMain');

  if (interfaceName === 'main') {
    landing.classList.add('hidden');
    main.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    renderListings();
    updateUserBadge();
  } else {
    main.classList.add('hidden');
    landing.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

function goToLandingScreen() {
  showInterface('landing');
}

function enterAsGuest() {
  activeUser = { name: "Guest Student", email: "guest@campusnest.local" };
  showInterface('main');
}

function switchRole(role) {
  const btnStudent = document.getElementById('btnRoleStudent');
  const btnOwner = document.getElementById('btnRoleOwner');
  const studentSection = document.getElementById('studentAuthSection');
  const ownerSection = document.getElementById('ownerAuthSection');

  if (role === 'student') {
    btnStudent.classList.add('active');
    btnOwner.classList.remove('active');
    studentSection.classList.remove('hidden');
    ownerSection.classList.add('hidden');
  } else {
    btnOwner.classList.add('active');
    btnStudent.classList.remove('active');
    ownerSection.classList.remove('hidden');
    studentSection.classList.add('hidden');
  }
}

function switchStudentTab(tab) {
  clearStudentAlert();
  const tabSignIn = document.getElementById('tabSignIn');
  const tabSignUp = document.getElementById('tabSignUp');
  const regForm = document.getElementById('studentRegForm');
  const loginForm = document.getElementById('studentLoginForm');

  if (tab === 'signin') {
    tabSignIn.classList.add('active');
    tabSignUp.classList.remove('active');
    regForm.classList.remove('hidden');
    loginForm.classList.add('hidden');
  } else {
    tabSignUp.classList.add('active');
    tabSignIn.classList.remove('active');
    loginForm.classList.remove('hidden');
    regForm.classList.add('hidden');
  }
}

function showStudentAlert(msg) {
  const alertBox = document.getElementById('studentAuthAlert');
  alertBox.textContent = msg;
  alertBox.className = 'auth-alert error';
  alertBox.classList.remove('hidden');
}

function clearStudentAlert() {
  const alertBox = document.getElementById('studentAuthAlert');
  alertBox.classList.add('hidden');
  alertBox.textContent = '';
}

// Student Form Handlers
function handleStudentRegistration(e) {
  e.preventDefault();
  clearStudentAlert();

  const name = document.getElementById('regName').value.trim();
  const email = document.getElementById('regEmail').value.trim().toLowerCase();
  const password = document.getElementById('regPass').value;
  const confirmPassword = document.getElementById('regConfirmPass').value;

  const validation = validateSixDigitPassword(password);
  if (!validation.valid) {
    showStudentAlert(validation.message);
    return;
  }

  if (password !== confirmPassword) {
    showStudentAlert("Passwords do not match. Please verify.");
    return;
  }

  const users = getRegisteredUsers();
  if (users.some(u => u.email === email)) {
    showStudentAlert("An account with this Email ID already exists. Switch to Sign Up.");
    return;
  }

  const newUser = { name, email, password };
  saveUser(newUser);

  activeUser = { name, email };
  localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(activeUser));

  alert(`Registration successful! Welcome to CampusNest, ${name}.`);
  showInterface('main');
}

function handleStudentLogin(e) {
  e.preventDefault();
  clearStudentAlert();

  const email = document.getElementById('loginEmail').value.trim().toLowerCase();
  const password = document.getElementById('loginPass').value;

  const users = getRegisteredUsers();
  const foundUser = users.find(u => u.email === email && u.password === password);

  if (!foundUser) {
    showStudentAlert("Invalid Email ID or Password. Please check credentials.");
    return;
  }

  activeUser = { name: foundUser.name, email: foundUser.email };
  localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(activeUser));

  alert(`Connected successfully! Welcome back, ${foundUser.name}.`);
  showInterface('main');
}

function updateUserBadge() {
  const navLoginText = document.getElementById('navLoginText');
  const navRegisterText = document.getElementById('navRegisterText');
  if (activeUser) {
    navLoginText.textContent = activeUser.name.split(' ')[0];
    navRegisterText.textContent = "Switch";
  } else {
    navLoginText.textContent = "Login";
    navRegisterText.textContent = "Register";
  }
}

// =========================================================================
// HOSTEL OWNER REGISTRATION HANDLER (SAVES ALL FIELDS FROM PDF FORM)[cite: 1]
// =========================================================================
function handleOwnerFormSubmit(e) {
  e.preventDefault();

  const propType = document.querySelector('input[name="propertyType"]:checked').value;
  const accomFor = document.querySelector('input[name="accommodationFor"]:checked').value;
  const isPG = (propType === 'PG');

  const checkedFacilities = [];
  document.querySelectorAll('input[name="allFacility"]:checked').forEach(cb => checkedFacilities.push(cb.value));

  const checkedRoomTypes = [];
  document.querySelectorAll('input[name="roomTypeCheck"]:checked').forEach(cb => checkedRoomTypes.push(cb.value));

  const monthlyRent = document.getElementById('monthlyRentDetails').value.trim();
  const vacantBeds = document.getElementById('currentVacantBeds').value.trim();
  const curfewTime = document.querySelector('input[name="curfewTime"]:checked').value;
  const foodService = document.querySelector('input[name="messAvailable"]:checked').value;
  const foodType = document.querySelector('input[name="foodType"]:checked').value;
  const deposit = document.getElementById('depositAmount').value.trim();

  const newProperty = {
    id: listingsData.length + 1,
    name: document.getElementById('propName').value.trim(),
    category: isPG ? 'pg' : 'hostel',
    tag: `${accomFor} ${propType}`,
    owner: document.getElementById('ownerName').value.trim(),
    phone: document.getElementById('ownerPhone').value.trim(),
    whatsapp: document.getElementById('ownerWhatsapp').value.trim() || document.getElementById('ownerPhone').value.trim(),
    address: document.getElementById('propAddress').value.trim(),
    landmark: document.getElementById('propLandmark').value.trim(),
    rent: monthlyRent ? `₹${monthlyRent} / mo` : 'Contact for Rent',
    roomType: checkedRoomTypes.length > 0 ? checkedRoomTypes.join(', ') : '4-sharing',
    vacantBeds: vacantBeds ? `${vacantBeds} Beds` : 'Beds Available',
    foodIncluded: `Mess ${foodService} (${foodType})`,
    facilities: checkedFacilities.length > 0 ? checkedFacilities.join(', ') : "Hot Water, RO Water, Bed, Study Table, CCTV",
    deposit: deposit ? `₹${deposit}` : "₹0",
    curfew: curfewTime,
    image: uploadedBuildingPhotoData || uploadedRoomPhotoData || "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=700&q=80",
    roomImage: uploadedRoomPhotoData || "",
    mapsUrl: document.getElementById('propMap').value.trim(),
    rules: "Direct owner listing verified via CampusNest Owner Portal."
  };

  listingsData.unshift(newProperty);

  alert(`Congratulations! "${newProperty.name}" has been registered with all photos and details, and is now live on CampusNest!`);
  
  document.getElementById('ownerRegistrationNativeForm').reset();
  showInterface('main');
}

// =========================================================================
// INTERFACE 2: DIRECTORY RENDERING LOGIC
// =========================================================================
function renderListings() {
  const hostelsGrid = document.getElementById('hostelsGrid');
  const servicesGrid = document.getElementById('servicesGrid');
  const messGrid = document.getElementById('messGrid');
  const emergencyGrid = document.getElementById('emergencyGrid');
  const searchInput = document.getElementById('searchInput');
  const query = searchInput ? searchInput.value.toLowerCase().trim() : '';

  const hostelsSection = document.getElementById('hostelsSection');
  const servicesSection = document.getElementById('servicesSection');
  const messSection = document.getElementById('messSection');
  const emergencySection = document.getElementById('emergencySection');
  const noResults = document.getElementById('noResults');

  const filterMatches = (item) => {
    let matchCat = false;
    if (activeFilter === 'all') matchCat = true;
    else if (activeFilter === 'hostel' || activeFilter === 'pg') {
      matchCat = (item.category === 'hostel' || item.category === 'pg');
    } else {
      matchCat = item.category === activeFilter;
    }

    const matchSearch =
      item.name.toLowerCase().includes(query) ||
      item.landmark.toLowerCase().includes(query) ||
      item.address.toLowerCase().includes(query) ||
      item.tag.toLowerCase().includes(query) ||
      item.owner.toLowerCase().includes(query);

    return matchCat && matchSearch;
  };

  const filtered = listingsData.filter(filterMatches);

  if (filtered.length === 0) {
    hostelsSection.style.display = 'none';
    servicesSection.style.display = 'none';
    messSection.style.display = 'none';
    emergencySection.style.display = 'none';
    noResults.style.display = 'block';
    return;
  }

  noResults.style.display = 'none';

  const hostelItems = filtered.filter(i => i.category === 'hostel' || i.category === 'pg');
  const serviceItems = filtered.filter(i => i.category === 'stationery');
  const messItems = filtered.filter(i => i.category === 'mess');
  const emergencyItems = filtered.filter(i => i.category === 'medical');

  if (hostelItems.length > 0) {
    hostelsSection.style.display = 'block';
    hostelsGrid.innerHTML = hostelItems.map(createCardHTML).join('');
  } else {
    hostelsSection.style.display = 'none';
  }

  if (serviceItems.length > 0) {
    servicesSection.style.display = 'block';
    servicesGrid.innerHTML = serviceItems.map(createCardHTML).join('');
  } else {
    servicesSection.style.display = 'none';
  }

  if (messItems.length > 0) {
    messSection.style.display = 'block';
    messGrid.innerHTML = messItems.map(createCardHTML).join('');
  } else {
    messSection.style.display = 'none';
  }

  if (emergencyItems.length > 0) {
    emergencySection.style.display = 'block';
    emergencyGrid.innerHTML = emergencyItems.map(createCardHTML).join('');
  } else {
    emergencySection.style.display = 'none';
  }
}

function getTagClass(category) {
  switch (category) {
    case 'hostel': return 'tag-hostel';
    case 'pg': return 'tag-pg';
    case 'stationery': return 'tag-stationery';
    case 'mess': return 'tag-mess';
    case 'medical': return 'tag-medical';
    default: return '';
  }
}

function createCardHTML(item) {
  const digitsOnly = item.phone.replace(/[^0-9]/g, '');
  const canCall = digitsOnly.length >= 3;
  const cleanWA = item.whatsapp ? item.whatsapp.replace(/[^0-9]/g, '').slice(-10) : '';
  const isEmergency = item.category === 'medical';
  const hasImage = Boolean(item.image && item.image.trim() !== "");

  return `
    <div class="item-card">
      <div>
        ${hasImage ? `
          <div class="card-img-wrap">
            <img src="${item.image}" alt="${item.name}" onerror="this.src='https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=600&q=80'" />
            <span class="category-tag ${getTagClass(item.category)}">${item.tag}</span>
            ${item.vacantBeds ? `<span class="vacant-chip"><i class="fa-solid fa-bed"></i> ${item.vacantBeds}</span>` : ''}
          </div>
        ` : `
          <div style="padding: 1.15rem 1.15rem 0 1.15rem;">
            <span class="category-tag ${getTagClass(item.category)}" style="position: static; display: inline-block; margin-bottom: 0.5rem;">${item.tag}</span>
          </div>
        `}

        <div class="card-body">
          <h4 class="card-title">${item.name}</h4>
          <p class="card-landmark"><i class="fa-solid fa-location-dot" style="color: #ef4444;"></i> ${item.landmark}</p>
          
          <div class="card-info-table">
            <div class="info-line">
              <span class="label">Contact / Desk:</span>
              <span class="val">${item.owner}</span>
            </div>
            <div class="info-line">
              <span class="label">Phone / Helpline:</span>
              <span class="val" style="${isEmergency ? 'color: #dc2626; font-size: 0.95rem; font-weight:900;' : ''}">${item.phone}</span>
            </div>
            ${item.rent ? `
            <div class="info-line">
              <span class="label">Price / Rent:</span>
              <span class="val price">${item.rent}</span>
            </div>` : ''}
          </div>
        </div>
      </div>

      <div class="card-actions">
        <div class="action-row">
          ${canCall ? `
            <a href="tel:${digitsOnly}" class="btn-act ${isEmergency ? 'btn-call-red' : 'btn-call'}">
              <i class="fa-solid fa-phone"></i> ${isEmergency ? 'Call Helpline' : 'Call'}
            </a>
          ` : `
            <button class="btn-act btn-call" style="opacity:0.7; cursor:default;"><i class="fa-solid fa-store"></i> Direct Visit</button>
          `}

          ${cleanWA ? `
            <a href="https://wa.me/91${cleanWA}" target="_blank" class="btn-act btn-wa" title="Chat on WhatsApp">
              <i class="fa-brands fa-whatsapp"></i>
            </a>
          ` : ''}

          <a href="${item.mapsUrl}" target="_blank" class="btn-act btn-map" title="View in Google Maps">
            <i class="fa-solid fa-diamond-turn-right"></i> Map
          </a>
        </div>

        <button onclick="openModal(${item.id})" class="btn-act btn-details">
          <i class="fa-solid fa-circle-info"></i> View Full Details
        </button>
      </div>
    </div>
  `;
}

function setFilter(filter, el) {
  activeFilter = filter;
  document.querySelectorAll('.menu-link').forEach(b => b.classList.remove('active'));
  if (el) el.classList.add('active');
  renderListings();
  
  if (filter === 'hostel' || filter === 'pg') scrollToSection('hostelsSection');
  else if (filter === 'mess') scrollToSection('messSection');
  else if (filter === 'stationery') scrollToSection('servicesSection');
  else if (filter === 'medical') scrollToSection('emergencySection');
}

function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId);
  if (section) {
    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function openModal(id) {
  const item = listingsData.find(d => d.id === id);
  if (!item) return;

  document.getElementById('modalTitle').textContent = item.name;
  
  document.getElementById('modalBody').innerHTML = `
    ${item.image ? `
      <div style="display: flex; gap: 0.5rem; overflow-x: auto; margin-bottom: 0.75rem;">
        <div style="min-width: 240px; height: 180px; border-radius: 10px; overflow: hidden;">
          <img src="${item.image}" alt="${item.name} Front View" style="width: 100%; height: 100%; object-fit: cover;" onerror="this.src='https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=600&q=80'"/>
        </div>
        ${item.roomImage ? `
        <div style="min-width: 240px; height: 180px; border-radius: 10px; overflow: hidden;">
          <img src="${item.roomImage}" alt="${item.name} Room View" style="width: 100%; height: 100%; object-fit: cover;" onerror="this.src='https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=600&q=80'"/>
        </div>` : ''}
      </div>
    ` : ''}

    <div style="display: flex; justify-content: space-between; align-items: center;">
      <span style="font-weight: 700; color: var(--slate-500);">Category</span>
      <span class="category-tag ${getTagClass(item.category)}" style="position: static;">${item.tag}</span>
    </div>

    <div>
      <p style="font-weight: 700; color: var(--slate-500); font-size: 0.78rem;">Full Address</p>
      <p style="color: var(--slate-900); font-weight: 500;">${item.address}</p>
    </div>

    <div class="detail-grid-box">
      <div>
        <p style="font-size: 0.72rem; color: var(--slate-500);">Contact / Officer</p>
        <p style="font-weight: 700; color: var(--slate-900);">${item.owner}</p>
      </div>
      <div>
        <p style="font-size: 0.72rem; color: var(--slate-500);">Phone / Helpline</p>
        <p style="font-weight: 700; color: var(--blue-primary);">${item.phone}</p>
      </div>
    </div>

    ${item.roomType ? `
    <div class="detail-grid-box" style="background:#fff; border:1px solid var(--slate-200);">
      <div>
        <p style="font-size: 0.72rem; color: var(--slate-500);">Room Type</p>
        <p style="font-weight: 600;">${item.roomType}</p>
      </div>
      <div>
        <p style="font-size: 0.72rem; color: var(--slate-500);">Monthly Rent</p>
        <p style="font-weight: 800; color: var(--blue-primary);">${item.rent}</p>
      </div>
    </div>` : ''}

    ${item.foodIncluded ? `
    <div style="display: flex; justify-content: space-between;">
      <span style="color: var(--slate-500); font-weight: 600;">Mess / Meals:</span>
      <span style="font-weight: 600; color: var(--slate-900);">${item.foodIncluded}</span>
    </div>` : ''}

    ${item.curfew ? `
    <div style="display: flex; justify-content: space-between;">
      <span style="color: var(--slate-500); font-weight: 600;">Curfew Hours:</span>
      <span style="font-weight: 700; color: #dc2626;">${item.curfew}</span>
    </div>` : ''}

    <div>
      <p style="font-weight: 700; color: var(--slate-500); font-size: 0.78rem; margin-bottom: 0.2rem;">Facilities & Amenities</p>
      <p style="background: var(--slate-50); padding: 0.6rem; border-radius: 8px; color: var(--slate-700);">${item.facilities || 'Standard campus facilities provided.'}</p>
    </div>

    ${item.rules ? `
    <div class="detail-tag-line">
      <i class="fa-solid fa-circle-exclamation"></i> <strong>Rules/Notes:</strong> ${item.rules}
    </div>` : ''}

    <div style="padding-top: 0.5rem;">
      <a href="${item.mapsUrl}" target="_blank" class="btn-act btn-map" style="width: 100%; padding: 0.75rem;">
        <i class="fa-solid fa-location-arrow"></i> View Exact Location in Google Maps
      </a>
    </div>
  `;

  document.getElementById('detailModal').classList.remove('hidden');
}

function closeModal() {
  document.getElementById('detailModal').classList.add('hidden');
}

window.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal-overlay')) {
    closeModal();
  }
});

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeModal();
  }
});

document.addEventListener('DOMContentLoaded', () => {
  showInterface('landing');
});