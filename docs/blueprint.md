# **App Name**: BloodLink Kerala

## Core Features:

- Blood Group Search Interface: A prominent search bar or button selector for users to choose a blood group and instantly view availability across Kerala.
- Dynamic Search Results Display: Present a filtered list of blood banks and individual donors with the selected blood type, dynamically updating without page reloads.
- Detailed Availability Cards: Display comprehensive cards for each blood bank (name, location, units, contact) and donor (name, location, blood group, contact, last donation date).
- Direct Call Functionality: Enable users to directly initiate a phone call to listed blood banks or donors by clicking their contact numbers.
- Donor Self-Registration Form: A simple registration form for individuals to sign up as donors, confirming successful registration upon submission.
- Results Tab Navigation: Provide two distinct tabs, 'Blood Banks' and 'Donors', for clear categorization and display of search results, each with a count badge.
- Real-time Availability Indicators: Visual status dots (pulsing green for available, static red for unavailable) for individual donors and unit counts for blood banks.

## Style Guidelines:

- Background Color: Clean White (#FFFFFF). This choice promotes a sterile and focused environment, crucial for a medical aesthetic, and ensures high readability for all content.
- Primary Accent Color: Red (#E53E3E). With a hue aligned to urgency and life, this vibrant red is used strategically for calls to action, important notifications, and highlighting critical data. (HSL: 0, 76%, 57%)
- Secondary Text and Structural Color: Dark Navy (#1A2C42). This deep, professional blue is applied to main headings, body text, and primary UI elements, providing a strong, authoritative contrast against the white background. (HSL: 214, 46%, 17%)
- Body and Headline Font: 'Inter' (sans-serif). Selected for its modern, objective, and highly legible characteristics, ensuring medical information is communicated clearly and effectively across all screen sizes.
- A set of clean, minimalistic icons will be used for navigation and actions. Crucially, distinctive green pulsing dots will denote available donors, while static red dots will indicate unavailability, providing clear visual status.
- The layout is fully responsive, optimized for both mobile and desktop users. It features a prominent homepage hero section with a tagline, an efficient navigation bar displaying the current available donor count, and a two-tabbed structure for search results.
- A subtle CSS keyframe animation will create a 'pulsing' effect for the green availability dot, providing an engaging visual cue without causing distraction, while search filters will transition smoothly using React state.