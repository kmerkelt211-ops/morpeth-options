/*
==========================================================================
  MORPETH SCHOOL - KEY STAGE 4 CHOICES : PAGE CONTENT
==========================================================================

  This is the ONLY file you need to edit to update the page.
  Everything people read on the page - the welcome text, key dates,
  every course and every YouTube link - lives in this file.

  HOW TO EDIT
   1. Open this file in Visual Studio Code.
   2. Use Cmd+F (Ctrl+F on Windows) to find what you want to change,
      e.g. search for  title: "Geography"
   3. Change the words between the "double quotes". Save (Cmd+S).
   4. Open index.html in a browser to check it, then upload this file
      (content.js) to GitHub, replacing the old one.

  GOLDEN RULES
   - Only change text inside the "double quotes".
   - Keep every comma , and every bracket [ ] { } where it is.
   - Need a double quote inside the text? Type  \"  instead.
   - Apostrophes and dashes: just type  '  and  -  on your keyboard.
     The page turns them into proper curly apostrophes and dashes.
   - Put *stars* around words to show them in italics.
   - If you break something, the page shows a red warning box and VS Code
     underlines the mistake with a red squiggle. Undo (Cmd+Z) to fix it.

  YOUTUBE LINKS
   Paste the whole link from YouTube's Share button, e.g.
       youtube: "https://youtu.be/gciCATrNPs0",
   Use  "coming soon"  to show a "Video coming soon" label,
   or   ""             (empty) if there will be no video.

  SECTIONS IN THIS FILE (search for the name to jump to it)
   1. SETTINGS     the booklet PDF, the online choices form and the intro line
   2. WELCOME      the opening statement
   3. HOW_CHOICES  the "How choices work" box
   4. KEY_DATES    the key dates timeline
   5. PATHWAYS     the "How pathways work" box and Humanities units
   6. COURSES      every course card (in the order they appear)

==========================================================================
*/


/* ======================================================================
   1. SETTINGS
   ====================================================================== */
const SETTINGS = {
  // The line under the big heading at the top of the page
  intro:        "Watch the subject videos, read what each course involves and how it's assessed, and hear from students who've taken it.",

  // The Choices booklet. Put the PDF next to index.html and type its exact file name here.
  bookletFile:  "Morpeth-KS4-Choices-Booklet-2027-28.pdf",
  bookletInfo:  "PDF, 40 pages, 2.6 MB",
  bookletCover: "booklet-cover.jpg",          // picture of the front cover, next to index.html. "" to hide it.

  // The online choices form. Paste the link here. Use "" to hide the buttons (e.g. once the form has closed).
  choicesForm:     "https://docs.google.com/forms/d/e/1FAIpQLSdIxu_NzjbxrlFM0pN-YvlpLXdOajxutL55lcPeb-17KVDVxA/viewform",
  choicesFormInfo: "Deadline: 10 Dec",
};


/* ======================================================================
   2. WELCOME  (the opening statement)
   ====================================================================== */
const WELCOME = {
  label:     "To pupils and families",

  // A short video message shown under the headline. People click it to play.
  // Paste the YouTube link when it's ready. "coming soon" shows a placeholder, "" hides it.
  video:        "https://youtu.be/CatzW8kfbi4",
  videoCaption: "Watch: a message about Key Stage 4 Choices",
  videoLength:  "8:11",

  headline:  "We are delighted to launch the Key Stage 4 Choices process - an important moment, when you can begin to *shape the subjects you study* next year.",
  paragraphs: [
    "At Morpeth, we look forward to working in partnership with you and your family to make sure you make the right choices to fulfil your potential. Although each year group is at a different stage, the aim is the same for everyone: to help *you* make choices that suit *you*. Every pupil is different, and your interests and strengths matter.",
    "We hope the subject videos and course information on this page, along with conversations with your teachers, will help you make informed choices and understand what each choice means for you. Please take the time to go through it together at home. On Choices Day in January, every pupil will meet their coach with their parent or carer to talk their choices through.",
    "Whatever year group you are in, the same advice applies: choose subjects that genuinely interest you and feel right for you. Friendships change, and teaching staff can change too. What matters is choosing subjects you will enjoy and that will help you move forward. Your coach and teachers are here to guide you and answer any questions.",
  ],
};


/* ======================================================================
   3. HOW_CHOICES  (the dark "How choices work" box at the top)
      bold: the words shown in bold    text: the rest of the sentence
   ====================================================================== */
const HOW_CHOICES = {
  steps: [
    { bold: "Two subjects each year.",               text: "You choose six option subjects across Key Stage 4: two for Year 9, two for Year 10 and two for Year 11." },
    { bold: "Year 8:",                               text: "most of you will study a modern foreign language alongside a Pathway course in Year 9." },
    { bold: "Year 10:",                              text: "you should choose either Geography or History as one of your choices for Year 11." },
    { bold: "Not every combination can be guaranteed.", text: "Courses depend on numbers, staffing and rooms, so list your choices and reserves carefully." },
  ],
  note: "Everyone continues with English, Maths, Science, Core PE and Personal Development, with Religious Education in Years 9 and 10.",
};


/* ======================================================================
   4. KEY_DATES
      Add  deadline: true  to the date that should be highlighted in orange.
   ====================================================================== */
const KEY_DATES = [
  { date: "26 Nov - 4 Dec",  what: "Assemblies and coaching circle activities" },
  { date: "10 Dec",       what: "Choices deadline - complete the online choices form", deadline: true },
  { date: "19 Jan",          what: "Choices Day: meet your coach with your parent or carer" },
  { date: "w/b 8 Mar",       what: "Choices shared with families" },
  { date: "19 Mar",          what: "Deadline to request changes" },
  { date: "9 Jul",           what: "Second deadline to request changes (Year 8 only)" },
];


/* ======================================================================
   5. PATHWAYS  (the "How pathways work" box above the Year 9 pathways)
   ====================================================================== */
const PATHWAYS = {
  paragraphs: [
    "Each pathway is three sessions of your chosen subject plus three lessons of Humanities a week. You can choose one or two pathways; if you choose two, the Humanities units are different so nothing is repeated. Humanities develops your Geography, History and Religious Studies skills through literacy and oracy, with a final exam at the end of the course.",
    "The English and Maths pathways are by selection: the departments will contact selected pupils and their families. If you're on two pathways in Year 9, you can't take another pathway in Year 10.",
  ],
  humanitiesBlock1: [
    "Introduction: Human Rights",
    "RS: What is Religion?",
    "Geography: Geographies of Crime",
    "History: The Birth of Nationalism",
    "RS: Do nuclear weapons make the world a safe place?",
    "Geography: Journey through Asia",
  ],
  humanitiesBlock2: [
    "Introduction: Migration",
    "RS: Right to Life",
    "History: Black and British History",
    "Geography: Africa",
    "RS: Rights and Conflict",
    "History: 20th Century Leaders",
  ],
};


/* ======================================================================
   6. COURSES
   ----------------------------------------------------------------------
   Each course is one block from {  to  },
   Courses appear on the page in the same order as they are listed here.

   title         the course name
   type          "GCSE", "Vocational", "Pathway" or "SEND"
                 (this decides which section of the page it appears in)
   years         which year groups can choose it, e.g. [9, 10, 11] or [11]
                 Use [] to show no year groups.
   examBoard     e.g. "AQA". Use "" for none.
   youtube       the YouTube link, "coming soon", or "" for no video
   videoLength   e.g. "2:30" (shown on the card). Use "" if no video.
   image         the picture file in the "posters" folder
   bySelection   true shows a "By selection" label instead of the type
   summary       the short line on the card
   overview      the opening paragraph when the course is opened
   whatYouStudy  bullet points - one "line" per bullet
   howAssessed   bullet points - one "line" per bullet
   skills        "Skills you'll develop"
   whereItLeads  "Where it can lead"
   studentQuotes one "quote" per line (no quote marks needed)
   contact       staff name for "Find out more" - names only, no emails

   TO ADD A NEW COURSE: copy a whole block (from { to },), paste it
   where you want it to appear, and change the details.
   TO REMOVE A COURSE: delete its whole block (from { to },).
   ====================================================================== */
const COURSES = [

  // ------------------------------ GCSE COURSES ------------------------------

  {
    title:         "Art",
    type:          "GCSE",
    years:         [9, 10, 11],
    examBoard:     "Edexcel",
    youtube:       "https://youtu.be/5d58lAmAy-0",
    videoLength:   "",
    image:         "artphoto.jpg",
    bySelection:   false,
    summary:       "Explore creative techniques and express your ideas through a wide range of media.",
    overview:      "GCSE Art lets you explore creative techniques, develop visual thinking and express ideas through a wide range of artistic media. It encourages problem-solving, experimentation and independent artistic practice, and builds confidence, creativity and the ability to communicate visually.",
    whatYouStudy:  [
      "Drawing, painting, printmaking, mixed media, 3D work and digital art",
      "Studying artists and designers",
      "Developing your own ideas through research and experimentation",
      "A personal portfolio based around different themes and projects",
    ],
    howAssessed:   [
      "Component 1: Personal Portfolio - 60%",
      "Component 2: Externally Set Assignment - 40%, a practical project on a theme set by the exam board, ending in a timed 10-hour final piece",
    ],
    skills:        "Creativity and imagination, problem solving, visual communication, research and analysis, experimenting with materials, technical skill, independent working and presenting your ideas.",
    whereItLeads:  "A Level Art, Photography or Textiles, and BTECs in Creative Arts. Careers include illustration, animation, architecture, graphic design, fashion design, fine art, set design, game art and interior design.",
    studentQuotes: [
      "Art gives me the freedom to express myself.",
      "I've discovered techniques I never knew existed.",
      "It's challenging but really rewarding.",
    ],
    contact:       "Miss Wren",
  },

  {
    title:         "Bengali",
    type:          "GCSE",
    years:         [9, 10, 11],
    examBoard:     "AQA",
    youtube:       "https://youtu.be/5tTonQO0jPc",
    videoLength:   "4:02",
    image:         "bengali.jpg",
    bySelection:   false,
    summary:       "Build a lifelong skill and explore your culture and heritage.",
    overview:      "If you want to build on your Bengali from KS3, gain a lifelong skill that will help your work and life prospects, and explore your culture and heritage, Bengali is the subject for you. 230 million people speak Bengali worldwide. You'll learn about both language and culture, supported by our foreign language assistant.",
    whatYouStudy:  [
      "Theme 1 - Identity and culture: me, my family and friends; technology in everyday life; free-time activities",
      "Theme 2 - Local, national, international and global areas of interest: home and region; social issues; global issues; travel and tourism",
      "Theme 3 - Current and future study and employment: my studies; life at school; education post-16; jobs and ambitions",
    ],
    howAssessed:   [
      "Listening, reading, speaking and writing - 25% each",
      "Speaking exam with your class teacher, 9-12 minutes",
      "Tiered: Foundation (grades 1-5) or Higher (grades 4-9)",
    ],
    skills:        "Spoken and written communication, reading and listening comprehension, a deeper understanding of English, cultural awareness, problem solving, memory and concentration.",
    whereItLeads:  "Translating and interpreting, education, international business and trade, government and international relations, travel and tourism, media and journalism, healthcare and law, customer service and marketing.",
    studentQuotes: [],
    contact:       "Mr Pavel",
  },

  {
    title:         "Business Studies",
    type:          "GCSE",
    years:         [9, 10, 11],
    examBoard:     "Edexcel",
    youtube:       "https://youtu.be/H74yoH7GgMs",
    videoLength:   "1:46",
    image:         "business.jpg",
    bySelection:   false,
    summary:       "Learn how businesses are set up, managed and make decisions.",
    overview:      "You'll learn how businesses are set up and managed, how they make decisions and how to interpret data to run a business. You'll investigate real business opportunities and issues, and learn to build well-argued, well-evidenced cases in local, national and global contexts.",
    whatYouStudy:  [
      "Theme 1: enterprise and entrepreneurship, spotting a business opportunity, putting a business idea into practice, making the business effective, external influences",
      "Theme 2: growing the business, and making marketing, operational, financial and human resource decisions",
    ],
    howAssessed:   [
      "Two written exams, each worth 50%",
      "Each paper is 1 hour 45 minutes and 90 marks",
      "Questions include multiple choice, calculations, short answers and extended writing",
    ],
    skills:        "Calculations and interpreting data to justify decisions, and understanding how operations, finance, marketing and HR work together.",
    whereItLeads:  "Finance, marketing, HR and management. Roles such as accountant, marketing executive, HR manager, financial analyst, business consultant, project manager or retail manager.",
    studentQuotes: [
      "I chose business because I want to be a CEO and have my own company in the future.",
      "It's interesting to learn how businesses operate, how to start a business and do your own business plan.",
      "All the topics were interesting and my teachers were very supportive.",
    ],
    contact:       "Ms Hernandez",
  },

  {
    title:         "Citizenship",
    type:          "GCSE",
    years:         [9, 10, 11],
    examBoard:     "AQA",
    youtube:       "https://youtu.be/sih24vUPuOc",
    videoLength:   "1:05",
    image:         "citizenship.jpg",
    bySelection:   false,
    summary:       "Understand how society works - and how you can make a difference.",
    overview:      "Learn about democracy, government, justice, human rights and the role of the media. Citizenship helps you become an active, informed citizen who knows how to influence decisions locally, nationally and globally, and it links closely to current affairs.",
    whatYouStudy:  [
      "Life in Modern Britain - a changing society, the media, identity and diversity",
      "Rights and Responsibilities - the law, human rights and justice in the UK",
      "Politics and Participation - how democracy and government work",
      "Active Citizenship - plan and carry out your own action or campaign",
    ],
    howAssessed:   [
      "Paper 1: Active Citizenship and Politics & Participation - 1 hour 45 minutes (includes questions on your action project)",
      "Paper 2: Life in Modern Britain and Rights & Responsibilities - 1 hour 45 minutes",
    ],
    skills:        "Critical thinking, debating and communication, research and enquiry, decision-making, teamwork and leadership.",
    whereItLeads:  "A Level Politics, Sociology, Law, Criminology, History or Media. Careers in law, the police, civil service, teaching, charity work, journalism and politics.",
    studentQuotes: [
      "It really opened my eyes to how government and law actually work.",
      "The citizenship action project was fun and made me feel like I could really make a difference.",
      "It's one of the few subjects that connects directly to the real world.",
    ],
    contact:       "Mr Davis",
  },

  {
    title:         "Community Languages",
    type:          "GCSE",
    years:         [9, 10, 11],
    examBoard:     "",
    youtube:       "",
    videoLength:   "",
    image:         "commlang.jpg",
    bySelection:   false,
    summary:       "Speak another language at home? Turn it into a GCSE.",
    overview:      "If you can read, write, speak and understand another language to a high level, you may be able to gain a formal GCSE in it. The course is not taught: you'll be entered for the exam and will need to keep your language skills up to date.",
    whatYouStudy:  [
      "Content depends on the language and exam board - you'll be given the specification once registered",
      "Previously taken: Italian, Portuguese, Russian, Turkish, French and Spanish",
      "Other possibilities include Gujarati, Japanese, Mandarin, Greek and Arabic",
    ],
    howAssessed:   [
      "Listening, reading, speaking and writing - 25% each",
      "A speaker of the language is needed to conduct the speaking exam",
      "Tiered - as it isn't taught, you should be confident enough for Higher (grades 4-9)",
    ],
    skills:        "Formal communication in your language, a deeper understanding of English, cultural awareness, memory and concentration.",
    whereItLeads:  "Translating and interpreting, education, international business, government and international relations, travel and tourism, media, healthcare and law.",
    studentQuotes: [
      "It was a really good way of recognising my home language and getting an extra grade.",
      "It made me more confident in my other exams.",
    ],
    contact:       "Ms Jones",
  },

  {
    title:         "Computer Science",
    type:          "GCSE",
    years:         [9, 10, 11],
    examBoard:     "OCR",
    youtube:       "https://youtu.be/e87E8mzsIK0",
    videoLength:   "1:50",
    image:         "computing.jpg",
    bySelection:   false,
    summary:       "Find out what goes on behind the scenes - including programming.",
    overview:      "A course for the modern, changing world of computer science, giving you an in-depth understanding of how computer technology works and what goes on 'behind the scenes' - including programming, which many students find absorbing. You'll develop your problem-solving skills and design your own systems.",
    whatYouStudy:  [
      "Computer systems: architecture, memory, storage, networks, security, systems software, and ethical and legal issues",
      "Computational thinking and algorithms: programming techniques, robust programs, logic, translators and data representation",
      "Practical programming project",
    ],
    howAssessed:   [
      "Component 01: 1 hour 30 minute written paper, 80 marks - 50%",
      "Component 02: 1 hour 30 minute written paper, 80 marks - 50%",
      "A programming task: design, develop and test a solution to a set scenario",
    ],
    skills:        "Problem solving, computational thinking, programming and resilience.",
    whereItLeads:  "AS and A Level Computer Science, and other subjects that need computational and analytical thinking. Careers in engineering, gaming, cyber security and software development.",
    studentQuotes: [
      "Computer Science taught me more than just coding - it helped me understand good work ethics and pushed me to work harder.",
      "It has helped me develop my thinking and programming skills.",
    ],
    contact:       "Mr Ahmed",
  },

  {
    title:         "Dance",
    type:          "GCSE",
    years:         [9, 10, 11],
    examBoard:     "AQA",
    youtube:       "",
    videoLength:   "",
    image:         "dance.jpg",
    bySelection:   false,
    summary:       "Express yourself creatively while building confidence and physical skill.",
    overview:      "Dance lets you express yourself creatively while developing discipline, confidence and physical skill. You'll explore a wide range of styles, choreograph your own work and learn how dance communicates ideas and emotions. A great choice if you enjoy being active and creative.",
    whatYouStudy:  [
      "Performance skills and set phrases",
      "Creating your own choreography, independently and in groups",
      "Analysing professional dance works and choreographic devices",
    ],
    howAssessed:   [
      "Component 1: Performance and Choreography - 60% (performance 30%: two set phrases and a duet or trio; choreography 30%)",
      "Component 2: Dance Appreciation - 40%, a written exam on performance, choreography, professional works and your own work",
    ],
    skills:        "Technical performance, coordination and strength, creativity, teamwork, resilience, and analysing and evaluating dance.",
    whereItLeads:  "A Level Dance, BTEC Performing Arts and other practical arts courses. Careers in choreography, teaching, performance, fitness and the creative industries.",
    studentQuotes: [
      "Dance was one of the subjects I genuinely looked forward to - it's creative, active and a nice change from written work all day.",
      "I liked having the freedom to choreograph my own ideas.",
      "The course helped me build confidence in performing and speaking about my work.",
    ],
    contact:       "Ms MaCauley",
  },

  {
    title:         "Design & Technology",
    type:          "GCSE",
    years:         [9, 10, 11],
    examBoard:     "Eduqas",
    youtube:       "https://youtu.be/AyLb1YIzvi0",
    videoLength:   "2:28",
    image:         "dt.jpg",
    bySelection:   false,
    summary:       "Plan, design and create products - specialising in timber.",
    overview:      "For students who are interested in designing and making, appreciate innovation and ask questions about how things work. At Morpeth you'll specialise in timber, the material our workshops are best suited to, and take part in trips to museums and shops in the design capital of the world.",
    whatYouStudy:  [
      "Design and technology and our world",
      "Materials, including smart and composite materials",
      "Electronics and mechanical devices",
      "Every part of the design and making process",
    ],
    howAssessed:   [
      "Component 1: 2 hour written exam in the summer - 50%",
      "Component 2: Design and Make task (non-exam assessment), completed in school - 50%",
      "Around 80% of the course is theory and design work, with lots of writing; around 20% is practical",
    ],
    skills:        "Workshop and design skills, CAD and CAM, analysis, decision making, creative and critical thinking, sustainability awareness and organisation. You'll need to be comfortable with maths and science.",
    whereItLeads:  "Engineering, stage and set design, architecture, teaching, product and furniture design, materials science, construction, manufacturing, surveying, jewellery and prop making.",
    studentQuotes: [
      "I chose Design Technology because I was intrigued by the design and making process of products.",
      "You learn a lot of valuable lessons about furniture, infrastructure, design and wooden structures.",
    ],
    contact:       "Mr Singh",
  },

  {
    title:         "Drama",
    type:          "GCSE",
    years:         [9, 10, 11],
    examBoard:     "Eduqas",
    youtube:       "https://youtu.be/Mlb9Zx32L2E",
    videoLength:   "2:50",
    image:         "drama.jpg",
    bySelection:   false,
    summary:       "Build confidence, creativity and teamwork - on stage and off.",
    overview:      "Drama isn't just about becoming an actor, although it's a good starting point if that's what you want. GCSE Drama develops valuable skills that support both your academic progress and your personal development - and it's active, engaging and enjoyable.",
    whatYouStudy:  [
      "Component 1: Devising - create and perform a piece from a stimulus set by the exam board, in a theatrical style",
      "Component 2: Performing from Text - perform two key extracts from a play",
      "Component 3: Interpreting Theatre - bringing texts to life, and a live theatre evaluation",
    ],
    howAssessed:   [
      "Component 1: internally assessed, externally moderated - 40%",
      "Component 2: assessed by a visiting examiner - 20%",
      "Component 3: written exam - 40%",
    ],
    skills:        "Confidence and clear speaking, creativity, verbal, physical and emotional communication, teamwork and critical thinking.",
    whereItLeads:  "Performance and creative careers, behind-the-scenes theatre and film, communication and public-facing roles, writing and media, education, business and leadership.",
    studentQuotes: [
      "Drama has really boosted my confidence. I used to hate speaking in front of people.",
      "The course helped me understand people better.",
    ],
    contact:       "Mr Jackson",
  },

  {
    title:         "Economics",
    type:          "GCSE",
    years:         [9, 10, 11],
    examBoard:     "OCR",
    youtube:       "https://youtu.be/5yOPYCfmSMY",
    videoLength:   "1:29",
    image:         "economics.jpg",
    bySelection:   false,
    summary:       "How people, businesses and governments make choices with limited resources.",
    overview:      "Economics is about people and their economic choices. It will help you understand how the world around you unfolds and develop your critical thinking as you analyse how individuals, businesses and government make decisions with the resources they have.",
    whatYouStudy:  [
      "The market economy, price mechanism, externalities, the labour market and financial markets",
      "Government economic objectives, economic policy and macroeconomic indicators",
      "International trade, exchange rates and globalisation",
    ],
    howAssessed:   [
      "Component 1: Introduction to Economics - 90 minutes, 80 marks, 50%",
      "Component 2: National and International Economics - 90 minutes, 80 marks, 50%",
    ],
    skills:        "Thinking like an economist, logical reasoning, and using data from tables, charts and graphs to make informed judgements.",
    whereItLeads:  "Links with History, Geography, Psychology, Maths, Politics and Sociology. Careers in finance, business, government and data analysis.",
    studentQuotes: [
      "I learned a lot about how money works and how it was used in different countries.",
      "It was really interesting to learn about how markets operate, like monopoly and oligopoly.",
    ],
    contact:       "Ms Hernandez",
  },

  {
    title:         "Film Studies",
    type:          "GCSE",
    years:         [9, 10, 11],
    examBoard:     "Eduqas",
    youtube:       "https://youtu.be/XvG_3qWuOlM",
    videoLength:   "2:55",
    image:         "film.jpg",
    bySelection:   false,
    summary:       "There's so much more to Film Studies than watching films.",
    overview:      "Gain an appreciation of film as an art form and a deeper understanding of the world, exploring competing values, attitudes and beliefs across different historical periods and cultures. It will change the way you watch film - and challenge you to think in new ways.",
    whatYouStudy:  [
      "Key developments in US film - comparing films from 1930-60 and 1961-90, film technology, and a US independent film",
      "Global film - an English-language film, a non-English-language film and a contemporary UK film",
      "Production - writing your own screenplay and shooting script within a genre",
    ],
    howAssessed:   [
      "Component 1: Key Developments in US Film - exam, 35%",
      "Component 2: Global Film - exam, 35%",
      "Component 3: Production (non-exam assessment) - 30%",
    ],
    skills:        "Creative and critical thinking, emotional intelligence, analysis, communication, research and literacy.",
    whereItLeads:  "Careers across the creative industries including film and TV, creative and media apprenticeships and degrees, and public-sector roles.",
    studentQuotes: [
      "Film Studies taught me to observe and understand finer details.",
      "Film Studies teaches you to be critical and opens your eyes to what is out there.",
    ],
    contact:       "Ms Pickering",
  },

  {
    title:         "Food Preparation & Nutrition",
    type:          "GCSE",
    years:         [9, 10, 11],
    examBoard:     "Eduqas",
    youtube:       "https://youtu.be/8-8FrEqPfhY",
    videoLength:   "2:19",
    image:         "food.jpg",
    bySelection:   false,
    summary:       "Cook, create, discover - and understand the science behind great food.",
    overview:      "Cook exciting dishes every week and master key kitchen skills, from knife work to sauces, pastry and baking. Explore food from different cultures, nutrition and healthy eating, visit a local farm, and discover the science behind cooking - becoming both a chef and a food scientist.",
    whatYouStudy:  [
      "Practical cooking skills, every week",
      "The science of food - why bread rises, eggs set, sugar caramelises and sauces thicken",
      "Nutrition, healthy eating, food from different cultures and where food comes from",
    ],
    howAssessed:   [
      "Food Investigation (non-exam assessment) - 15%",
      "Food Preparation Assessment: plan, prepare and cook a menu in a timed practical exam - 35%",
      "Written exam, 1 hour 45 minutes - 50%",
    ],
    skills:        "Practical cooking and presentation, food science, nutrition, organisation, research, creativity, problem-solving and safe teamwork.",
    whereItLeads:  "Nutrition and dietetics, food science and product development, hospitality and catering, professional cookery and patisserie, sports nutrition, and health and social care.",
    studentQuotes: [
      "I like that it mixes science, creativity and practical skills.",
      "We actually make things every week, not just talk about them!",
      "GCSE Food Prep isn't just for future chefs - it's useful for everyone.",
    ],
    contact:       "Mrs Davis",
  },

  {
    title:         "French",
    type:          "GCSE",
    years:         [9, 10, 11],
    examBoard:     "AQA",
    youtube:       "https://youtu.be/r_8sGQDoF9s",
    videoLength:   "1:24",
    image:         "languages.jpg",
    bySelection:   false,
    summary:       "The world's 4th most spoken language, with 320 million speakers.",
    overview:      "Build on your French from KS3 and gain a lifelong skill that will help your work and life prospects. You'll learn about both language and culture, supported by our foreign language assistant. The video covers both French and Spanish.",
    whatYouStudy:  [
      "People and lifestyle: identity and relationships, healthy living, education and work",
      "Popular culture: free time, customs and festivals, celebrity culture",
      "Communication and the world around us: travel and tourism, media and technology, the environment",
    ],
    howAssessed:   [
      "Listening, reading, speaking and writing - 25% each",
      "Speaking exam with your class teacher, 9-12 minutes",
      "Tiered: Foundation (grades 1-5) or Higher (grades 4-9)",
    ],
    skills:        "Communication, a deeper understanding of English, cultural awareness, problem solving, memory and concentration.",
    whereItLeads:  "Translating and interpreting, education, international business, government, travel and tourism, media, healthcare and law.",
    studentQuotes: [
      "You learn so much and get to a really good level - I'm going to keep it up!",
      "The language assistant really helped me with my speaking.",
    ],
    contact:       "Ms Jones",
  },

  {
    title:         "Geography",
    type:          "GCSE",
    years:         [10, 11],
    examBoard:     "Eduqas A",
    youtube:       "https://youtu.be/gciCATrNPs0",
    videoLength:   "1:20",
    image:         "geography.jpg",
    bySelection:   false,
    summary:       "Understand how our world really works - from coasts to cities.",
    overview:      "Geography helps you understand how our world works, from coasts to cities and climate change to culture. You'll explore real issues, analyse global problems and see how people and places connect. Pupils in Year 10 choose either Geography or History for Year 11.",
    whatYouStudy:  [
      "Changing physical and human landscapes - rivers, coasts, coastal hazards, and how rural and urban areas connect",
      "People and environment issues - development, resources, weather, climate and ecosystems",
      "Applied fieldwork enquiry, including an overnight residential trip",
    ],
    howAssessed:   [
      "Two written exams, 1 hour 30 minutes each - 35% each",
      "Fieldwork enquiry exam, 1 hour 30 minutes - 30%",
    ],
    skills:        "Enquiry and fieldwork, OS maps and GIS, graphs, numerical and statistical skills, and building well-evidenced arguments.",
    whereItLeads:  "Environment and sustainability, GIS and data, town and transport planning, surveying, logistics, the civil service, international development, teaching and the armed forces.",
    studentQuotes: [
      "Geography was way more interesting than I thought it was going to be.",
      "The hard work really pays off in the end as it is a very interesting subject.",
    ],
    contact:       "Mr Rahman",
  },

  {
    title:         "History",
    type:          "GCSE",
    years:         [10, 11],
    examBoard:     "AQA",
    youtube:       "https://youtu.be/SoNTlEgGBPk",
    videoLength:   "3:43",
    image:         "history.jpg",
    bySelection:   false,
    summary:       "Tackle the big questions that help us understand the world today.",
    overview:      "How did two bullets lead to 20 million deaths? To what extent did Germans benefit from Nazi rule? Has Britain always been a multicultural nation? History is no longer just about memorising dates - you'll develop your powers of analysis and evaluation. Pupils in Year 10 choose either History or Geography for Year 11.",
    whatYouStudy:  [
      "Paper 1: Germany 1890-1945 - democracy and dictatorship; the First World War, 1894-1918",
      "Paper 2: Migration, empires and the people, c.790 to the present day; Elizabethan England, c.1568-1603",
    ],
    howAssessed:   [
      "Two exams at the end of the year, each 2 hours and 84 marks",
      "100% exam",
    ],
    skills:        "Knowledge and understanding, explaining and analysing events, evaluating sources and interpretations, and making substantiated judgements.",
    whereItLeads:  "History keeps your options wide open - journalism, media, law, finance, marketing, education, the civil service and consultancy.",
    studentQuotes: [
      "Our lessons are full of stories, debates and activities that make the past feel real. Visiting battlefields in France helped me understand WW1's impact.",
      "History GCSE helps me understand people, power, and how past events shape our world today.",
    ],
    contact:       "Mr Davis",
  },

  {
    title:         "Media Studies",
    type:          "GCSE",
    years:         [9, 10, 11],
    examBoard:     "Eduqas",
    youtube:       "https://youtu.be/hB-jk6ajWYk",
    videoLength:   "2:25",
    image:         "media.jpg",
    bySelection:   false,
    summary:       "Understand how the media shapes the world - and make your own.",
    overview:      "Learn how TV, film, music videos and social media use images, sound and language to influence audiences, how people and places are represented, and how the media industry works. You'll also create your own media product using the latest digital software.",
    whatYouStudy:  [
      "Exploring the Media - newspapers, advertising, film marketing and magazines; film, radio and video game industries",
      "Understanding Media Forms - TV sitcoms, music videos and social media",
      "Creating Media Products - your own product for an exam-board brief",
    ],
    howAssessed:   [
      "Component 1: exam, 1 hour 30 minutes - 40%",
      "Component 2: exam, 1 hour 30 minutes - 30%",
      "Component 3: your own media product (non-exam assessment) - 30%",
    ],
    skills:        "Critical thinking, analysis, research and planning, practical production skills, time management and essay writing.",
    whereItLeads:  "TV and film production, advertising, journalism, interactive and digital media, marketing, special effects, web design and post-production.",
    studentQuotes: [
      "Doing media studies really opened up my eyes to what is happening in the world.",
      "I learnt lots of computer skills and now do design work independently in my spare time.",
    ],
    contact:       "Ms Pickering",
  },

  {
    title:         "Music",
    type:          "GCSE",
    years:         [10, 11],
    examBoard:     "OCR",
    youtube:       "https://youtu.be/HpQp8GeLq7M",
    videoLength:   "1:43",
    image:         "music.jpg",
    bySelection:   false,
    summary:       "Composition, performance and theory - for experienced musicians.",
    overview:      "Focus on three key areas of musicianship: composition, performance and theory. To take this course you should be Grade 3 or above on an instrument and/or Rock School Level 2.",
    whatYouStudy:  [
      "Two compositions - one to a set brief and one free choice",
      "Two performances - a solo and an ensemble",
      "Areas of study: the Concerto Through Time, Rhythms of the World, Film Music, Conventions of Pop",
    ],
    howAssessed:   [
      "Exam (90 minutes) - 40%",
      "Two performances - 30%",
      "Two compositions - 30%",
    ],
    skills:        "Performing and composing in different styles, and understanding how music has developed over time.",
    whereItLeads:  "Music colleges such as the BRIT School and ELAM, and universities including Cambridge and QMUL. Music shows colleges you can work independently, create, lead and communicate.",
    studentQuotes: [
      "I developed so many skills around composition - something I didn't know I was good at.",
      "I enjoyed being able to tailor the course to suit me.",
    ],
    contact:       "Mr Keil",
  },

  {
    title:         "Photography",
    type:          "GCSE",
    years:         [10,11],
    examBoard:     "Edexcel",
    youtube:       "https://youtu.be/5d58lAmAy-0",
    videoLength:   "",
    image:         "artphoto.jpg",
    bySelection:   false,
    summary:       "Creative image-making with digital and traditional techniques.",
    overview:      "Explore creative image-making using digital and traditional techniques. Photography encourages experimentation, visual storytelling and independent thinking, and develops your ability to observe the world and communicate through images.",
    whatYouStudy:  [
      "Digital photography, studio lighting, camera settings and composition",
      "Editing in software such as Photoshop, and mixed-media outcomes",
      "Analogue and experimental methods in our darkroom",
      "Researching photographers and building a personal portfolio",
    ],
    howAssessed:   [
      "Component 1: Personal Portfolio - 60%",
      "Component 2: Externally Set Assignment - 40%, ending in a 10-hour practical exam",
    ],
    skills:        "Digital and analogue camera skills, editing and post-production, creative thinking, visual communication, research and independent project planning.",
    whereItLeads:  "A Level Photography, Creative Media, Art & Design or BTEC Digital Creative. Careers in commercial and fashion photography, film, graphic design, advertising, photojournalism and content creation.",
    studentQuotes: [
      "Photography lets me look at the world differently.",
      "I've learned so many new skills with cameras and editing.",
      "It's creative, you can experiment and it's really fun.",
    ],
    contact:       "Miss Wren",
  },

  {
    title:         "Physical Education",
    type:          "GCSE",
    years:         [10, 11],
    examBoard:     "Edexcel",
    youtube:       "https://youtu.be/_p7ff3ROUvQ",
    videoLength:   "5:00",
    image:         "pe.jpg",
    bySelection:   false,
    summary:       "The science behind performance, health and the human body.",
    overview:      "For students who want to understand how the body works and improve performance in sport. Explore how the body responds to exercise, how training improves fitness and how lifestyle affects wellbeing. One practical session and two theory sessions each week.",
    whatYouStudy:  [
      "Fitness and body systems: anatomy and physiology, movement analysis, physical training, use of data",
      "Health and performance: health and wellbeing, sport psychology, socio-cultural influences",
      "Practical performance: table tennis, badminton and netball",
      "Personal Exercise Programme (PEP)",
    ],
    howAssessed:   [
      "Component 1: written exam, 1 hour 30 minutes - 36%",
      "Component 2: written exam, 1 hour 15 minutes - 24%",
      "Component 3: practical performance - 30%",
      "Component 4: PEP coursework (1,500 words) - 10%",
    ],
    skills:        "Teamwork, leadership, communication and resilience.",
    whereItLeads:  "Sport science, coaching, physiotherapy, personal training, sports psychology, teaching, the armed forces, nursing, outdoor education and leisure management.",
    studentQuotes: [
      "PE is harder than I expected, but in a good way.",
      "I didn't realise how much there was to learn about the body and performance.",
    ],
    contact:       "Mr Smith",
  },

  {
    title:         "Psychology",
    type:          "GCSE",
    years:         [9, 10, 11],
    examBoard:     "Edexcel",
    youtube:       "https://youtu.be/eWSMHQI8sZc",
    videoLength:   "2:24",
    image:         "psychology.jpg",
    bySelection:   false,
    summary:       "Explore how people think, feel and behave.",
    overview:      "Why do people behave the way they do? Why do we remember some things and forget others? Psychology answers these questions using real scientific research. You'll learn how experiments are designed and how to analyse data and evaluate evidence.",
    whatYouStudy:  [
      "Development, memory, and psychological problems (depression and addiction)",
      "The brain and neuropsychology, and social influence",
      "Research methods, criminal psychology, and sleep and dreaming",
    ],
    howAssessed:   [
      "Paper 1: Psychological Processes - 1 hour 45 minutes, 55%",
      "Paper 2: Applications of Psychology - 1 hour 20 minutes, 45%",
    ],
    skills:        "Critical thinking, research skills, interpreting data, communication and empathy.",
    whereItLeads:  "Sociology, Biology, Health & Social Care, Criminology and Business. Careers in healthcare, counselling, social work, education, sport, law and marketing.",
    studentQuotes: [
      "The documentaries and discussions made every lesson exciting.",
      "Debating ideas in class boosted my confidence and helped me understand people on a whole new level.",
    ],
    contact:       "Ms Crawley or Ms Chouhan",
  },

  {
    title:         "Sociology",
    type:          "GCSE",
    years:         [9, 10, 11],
    examBoard:     "AQA",
    youtube:       "coming soon",
    videoLength:   "",
    image:         "sociology.jpg",
    bySelection:   false,
    summary:       "Make sense of everyday life - from family and education to crime and inequality.",
    overview:      "Sociology is the study of society and the ways people interact, behave and shape the world around them. Social events and changes aren't random - they have causes, patterns and consequences. You'll gain a deeper insight into how communities, institutions and societies work.",
    whatYouStudy:  [
      "Key concepts and research methods",
      "Families and households",
      "Education - why some groups do better than others",
      "Crime and deviance",
      "Social stratification - inequality and its impact",
    ],
    howAssessed:   [
      "Paper 1: Families and Education - 1 hour 45 minutes, 50%",
      "Paper 2: Crime & Deviance and Social Stratification - 1 hour 45 minutes, 50%",
    ],
    skills:        "Analysis and critical thinking, interpreting data, comparing viewpoints, building well-reasoned written arguments and research.",
    whereItLeads:  "Law, criminology, social work, policing, journalism, education, politics, youth and community work, marketing and public services.",
    studentQuotes: [
      "I found the crime topic fascinating - especially how family, school and upbringing influence behaviour.",
      "Sociology broadened how I see the world and really improved my debating and writing skills.",
    ],
    contact:       "Ms Reynolds",
  },

  {
    title:         "Spanish",
    type:          "GCSE",
    years:         [9, 10, 11],
    examBoard:     "AQA",
    youtube:       "https://youtu.be/r_8sGQDoF9s",
    videoLength:   "1:24",
    image:         "languages.jpg",
    bySelection:   false,
    summary:       "Spoken by 550 million people worldwide.",
    overview:      "Build on your Spanish from KS3 and gain a lifelong skill that will help your work and life prospects. You'll learn about both language and culture, supported by our foreign language assistant. The video covers both French and Spanish.",
    whatYouStudy:  [
      "People and lifestyle: identity and relationships, healthy living, education and work",
      "Popular culture: free time, customs and festivals, celebrity culture",
      "Communication and the world around us: travel and tourism, media and technology, the environment",
    ],
    howAssessed:   [
      "Listening, reading, speaking and writing - 25% each",
      "Speaking exam with your class teacher, 9-12 minutes",
      "Tiered: Foundation (grades 1-5) or Higher (grades 4-9)",
    ],
    skills:        "Communication, a deeper understanding of English, cultural awareness, problem solving, memory and concentration.",
    whereItLeads:  "Translating and interpreting, education, international business, government, travel and tourism, media, healthcare and law.",
    studentQuotes: [
      "It was hard doing a GCSE in Year 9 but I really enjoyed it and it paid off!",
      "I loved speaking Spanish with the language assistant.",
    ],
    contact:       "Ms Jones",
  },

  {
    title:         "Statistics",
    type:          "GCSE",
    years:         [11],
    examBoard:     "Edexcel",
    youtube:       "https://youtu.be/v11W08WVMPE",
    videoLength:   "2:48",
    image:         "stats.jpg",
    bySelection:   false,
    summary:       "Make sense of data and question misleading statistics.",
    overview:      "Statistics helps you make sense of the data you meet every day and make informed decisions. Everyone who takes Triple Science in Year 11 also studies GCSE Statistics.",
    whatYouStudy:  [
      "Collecting and representing data - pie charts, cumulative frequency, histograms",
      "Summary statistics, including standard deviation (not in GCSE Maths)",
      "Probability and probability distributions",
    ],
    howAssessed:   [
      "Two papers at the end of the course, 80 marks each",
      "Higher or Foundation tier - your teacher will tell you which",
    ],
    skills:        "Problem-solving, mathematical reasoning, evidence-based decisions, interpreting graphs and spotting misleading statistics.",
    whereItLeads:  "Supports Biology, Chemistry, Geography, Psychology, Sociology, Business and Economics, and gives a head start for A Level Maths. Careers in data science, finance, healthcare, research and management.",
    studentQuotes: [
      "Statistics has taught me not to take headline figures at face value.",
      "I didn't realise how much we use statistics in everyday life until I started this course.",
    ],
    contact:       "Mr Ali",
  },

  {
    title:         "Textile Design",
    type:          "GCSE",
    years:         [9, 10, 11],
    examBoard:     "Eduqas",
    youtube:       "https://youtu.be/asa_qyc52XQ",
    videoLength:   "1:38",
    image:         "textiles.jpg",
    bySelection:   false,
    summary:       "An artistic, hands-on course for students who love fabric, colour and design.",
    overview:      "Explore fabrics, materials and decorative techniques to design and make original pieces - fashion garments, interior textiles or textile art. You'll build a portfolio that reflects your personal style. At Morpeth the course runs in one year, so it's fast-paced, with lots of coursework in lessons and at home.",
    whatYouStudy:  [
      "Free machine embroidery, printing, embroidery, batik, dyeing, construction and appliqué",
      "Drawing and digital design",
      "Analysing contemporary and historical artists",
    ],
    howAssessed:   [
      "No written exam",
      "Component 1: Portfolio based on 'nature' - 60%",
      "Component 2: Externally Set Assignment - 40%, with a 10-hour practical exam",
    ],
    skills:        "Design thinking, problem-solving, practical making, digital design, time management and evaluating your own work.",
    whereItLeads:  "Fashion, textile, interior and costume design, fashion marketing and styling, product development, teaching, set and prop design, trend forecasting and branding.",
    studentQuotes: [
      "Textiles lets me be creative in ways I never imagined.",
      "I've learned so many practical skills, from sewing to design software.",
      "Every project is personal - no two outcomes are the same!",
    ],
    contact:       "Miss Evans",
  },

  {
    title:         "Triple Science",
    type:          "GCSE",
    years:         [11],
    examBoard:     "AQA",
    youtube:       "https://youtu.be/pfXnS2_Zm2o",
    videoLength:   "4:30",
    image:         "triple.jpg",
    bySelection:   false,
    summary:       "Three separate GCSEs in Biology, Chemistry and Physics - plus GCSE Statistics.",
    overview:      "For students with a strong interest and ability in science who want to explore it in greater depth. It includes everything in Combined Science plus extra content, leading to three separate GCSEs. Everyone on the course also studies GCSE Statistics.",
    whatYouStudy:  [
      "Biology: cells, organisation, infection, bioenergetics, homeostasis, inheritance and evolution, ecology",
      "Chemistry: atomic structure, bonding, quantitative and organic chemistry, energy and rates of change, analysis, the atmosphere, using resources",
      "Physics: energy, electricity, particles, atomic structure, forces, waves, magnetism and space",
    ],
    howAssessed:   [
      "Two 1 hour 45 minute exams in each science, 50% each",
      "A separate GCSE grade for each science - 3 GCSEs",
      "24 required practicals (8 per science), tested in the exams",
    ],
    skills:        "Analysing and evaluating information, using data, making judgements on science issues and building reasoned arguments.",
    whereItLeads:  "A Level Biology, Chemistry, Physics and Applied Science, and science-based degrees and careers. It isn't required for A Level Sciences, but gives an excellent foundation.",
    studentQuotes: [
      "Triple Science really pushed me to think like a scientist.",
      "It's made me excited to study science at a higher level.",
    ],
    contact:       "Ms McMahon",
  },


  // ------------------------------ VOCATIONAL COURSES ------------------------------

  {
    title:         "Digital Information Technology",
    type:          "Vocational",
    years:         [9, 10, 11],
    examBoard:     "BTEC Tech Award",
    youtube:       "https://youtu.be/e87E8mzsIK0",
    videoLength:   "1:50",
    image:         "computing.jpg",
    bySelection:   false,
    summary:       "A practical, hands-on route into IT and digital skills.",
    overview:      "Develop practical digital skills across project planning, user interface design and data dashboards, alongside cyber security, virtual teamwork and legal and ethical working practices. The video covers this course alongside Computer Science.",
    whatYouStudy:  [
      "User interface design and project planning - design, build and review an interactive prototype",
      "Collecting, presenting and interpreting data - build a dashboard",
      "Effective digital working practices - cyber security and legal and ethical issues",
    ],
    howAssessed:   [
      "Components 1 and 2: internal assessment",
      "Component 3: external exam, 1 hour 30 minutes",
    ],
    skills:        "Project planning, interface design, data dashboards, cyber security, organisation and communication.",
    whereItLeads:  "Digital apprenticeships or BTEC Level 3 Nationals, and careers in IT project management, technical support and cyber security.",
    studentQuotes: [
      "BTEC DIT really helped me understand the computing world - from cyber-attacks to how computers work efficiently.",
      "I liked that it wasn't just an exam course - the coursework made it feel more practical.",
    ],
    contact:       "Mr Ahmed",
  },

  {
    title:         "Music Technology",
    type:          "Vocational",
    years:         [9, 10, 11],
    examBoard:     "RSL Level 2",
    youtube:       "https://youtu.be/5msCrLOo70A",
    videoLength:   "0:48",
    image:         "musictech.jpg",
    bySelection:   false,
    summary:       "Compose for film, TV, games and online video using Logic Pro.",
    overview:      "Develop technical skills in the world of modern media. Learn how to compose for film, television, games and online videos using Logic Pro - great preparation for creative careers including content creation and digital media.",
    whatYouStudy:  [
      "Unit 1: Composing for Media - original music for two film or TV scenes",
      "Unit 2: Original Composition - your own piece with beats, samples or instruments",
      "Unit 3: Music Blog - explore your favourite genre",
    ],
    howAssessed:   [
      "RSL Level 2 Certificate for Music Practitioners - a GCSE equivalent",
      "Three pieces of coursework, graded Pass, Merit or Distinction",
    ],
    skills:        "Composition and music technology skills, and developing your own signature sound.",
    whereItLeads:  "Music colleges such as the BRIT School and ELAM, and creative careers in film, TV, games and digital media.",
    studentQuotes: [
      "Having the opportunity to compose music for video games was something I didn't know was possible - now I'm thinking about it as a career.",
    ],
    contact:       "Mr Crockford",
  },

  {
    title:         "Rock School",
    type:          "Vocational",
    years:         [9, 10, 11],
    examBoard:     "RSL Level 2",
    youtube:       "https://youtu.be/BL9EmEVX-sA",
    videoLength:   "0:44",
    image:         "rockschool.jpg",
    bySelection:   false,
    summary:       "Join a band, rehearse, record and perform live.",
    overview:      "Join a band and learn how to rehearse, record and perform, building your confidence as a musician. You'll develop teamwork, planning and the social awareness that makes every band work well together.",
    whatYouStudy:  [
      "Unit 1: Studio Recording - record and mix a full track with your band",
      "Unit 2: Live Performance - a concert for family and friends just before the Easter holidays",
      "Unit 3: Music Blog - explore your favourite style of music",
    ],
    howAssessed:   [
      "No exam - three pieces of coursework",
      "RSL Level 2 Certificate for Music Practitioners - a GCSE equivalent, graded Pass, Merit or Distinction",
    ],
    skills:        "Performance skills, confidence and teamwork.",
    whereItLeads:  "GCSE Music (Rock School Level 2 meets the entry requirement), music colleges such as the BRIT School and ELAM, and beyond.",
    studentQuotes: [
      "Rock School gave me the confidence to study Music later on at GCSE and eventually A Level.",
      "The teachers and other students really helped me build my confidence.",
    ],
    contact:       "Mr Perry",
  },


  // ------------------------------ YEAR 9 PATHWAYS ------------------------------

  {
    title:         "Art & Humanities",
    type:          "Pathway",
    years:         [9],
    examBoard:     "",
    youtube:       "https://youtu.be/5d58lAmAy-0",
    videoLength:   "",
    image:         "artphoto.jpg",
    bySelection:   false,
    summary:       "Explore art and photography processes, alongside Humanities.",
    overview:      "Three sessions of Art and Design each week, covering both art and photography processes with a focus on exploring skills in 2D and 3D materials, plus three lessons of Humanities.",
    whatYouStudy:  [
      "Art and photography processes",
      "Skills in 2D and 3D materials",
      "Humanities: History, Geography and Religious Studies units",
    ],
    howAssessed:   [
      "Non-examined pathway course, assessed in lessons and at the end of each unit",
    ],
    skills:        "",
    whereItLeads:  "Good preparation for GCSE Art and Photography.",
    studentQuotes: [],
    contact:       "",
  },

  {
    title:         "Computing & Humanities",
    type:          "Pathway",
    years:         [9],
    examBoard:     "",
    youtube:       "https://youtu.be/e87E8mzsIK0",
    videoLength:   "1:50",
    image:         "computing.jpg",
    bySelection:   false,
    summary:       "Build the digital skills that underpin all future learning.",
    overview:      "Three sessions of Computing each week, plus three lessons of Humanities. The pathway builds essential skills for today's technology-driven world, helping you become not just a user of technology but a creator. The video covers this pathway alongside Computer Science and BTEC IT.",
    whatYouStudy:  [
      "Creativity, logical thinking and confidence with digital tools",
      "Humanities: History, Geography and Religious Studies units",
    ],
    howAssessed:   [
      "Non-examined pathway course, assessed in lessons and at the end of each unit",
    ],
    skills:        "",
    whereItLeads:  "Good preparation for GCSE Computer Science or BTEC Digital Information Technology.",
    studentQuotes: [],
    contact:       "",
  },

  {
    title:         "Creative Digital Production & Humanities",
    type:          "Pathway",
    years:         [9],
    examBoard:     "",
    youtube:       "https://youtu.be/b74M6nBRBEc",
    videoLength:   "2:11",
    image:         "digitalmedia.jpg",
    bySelection:   false,
    summary:       "Hands-on digital media projects for anyone who likes making things on computers.",
    overview:      "Three sessions of digital media each week, plus three lessons of Humanities. You'll work on practical projects using a range of software, plan and produce work in groups, meet deadlines and evaluate outcomes.",
    whatYouStudy:  [
      "Photo stories, animations, film posters, a youth newspaper and a sci-fi radio play",
      "Green-screen video and a magazine website with a podcast",
      "Humanities: History, Geography and Religious Studies units",
    ],
    howAssessed:   [
      "Non-examined pathway course, assessed in lessons and at the end of each unit",
    ],
    skills:        "",
    whereItLeads:  "Good preparation for GCSE Media Studies and Film Studies.",
    studentQuotes: [],
    contact:       "Find out more in W4A at lunchtimes",
  },

  {
    title:         "Drama & Humanities",
    type:          "Pathway",
    years:         [9],
    examBoard:     "",
    youtube:       "",
    videoLength:   "",
    image:         "drama.jpg",
    bySelection:   false,
    summary:       "Explore Drama in Year 9, alongside Humanities.",
    overview:      "Three sessions of Drama each week, plus three lessons of Humanities. Pathway courses give you the chance to explore a subject, develop new skills and build confidence before GCSE.",
    whatYouStudy:  [
      "Drama",
      "Humanities: History, Geography and Religious Studies units",
    ],
    howAssessed:   [
      "Non-examined pathway course, assessed in lessons and at the end of each unit",
    ],
    skills:        "",
    whereItLeads:  "Good preparation for GCSE Drama.",
    studentQuotes: [],
    contact:       "",
  },

  {
    title:         "DT & Humanities",
    type:          "Pathway",
    years:         [9],
    examBoard:     "",
    youtube:       "",
    videoLength:   "",
    image:         "dt.jpg",
    bySelection:   false,
    summary:       "Explore Design & Technology in Year 9, alongside Humanities.",
    overview:      "Three sessions of Design & Technology each week, plus three lessons of Humanities. Pathway courses give you the chance to explore a subject, develop new skills and build confidence before GCSE.",
    whatYouStudy:  [
      "Design & Technology",
      "Humanities: History, Geography and Religious Studies units",
    ],
    howAssessed:   [
      "Non-examined pathway course, assessed in lessons and at the end of each unit",
    ],
    skills:        "",
    whereItLeads:  "Good preparation for GCSE Design & Technology.",
    studentQuotes: [],
    contact:       "",
  },

  {
    title:         "PE & Humanities",
    type:          "Pathway",
    years:         [9],
    examBoard:     "",
    youtube:       "",
    videoLength:   "",
    image:         "pe.jpg",
    bySelection:   false,
    summary:       "Explore PE in Year 9, alongside Humanities.",
    overview:      "Three sessions of PE each week, plus three lessons of Humanities. Pathway courses give you the chance to explore a subject, develop new skills and build confidence before GCSE.",
    whatYouStudy:  [
      "Physical Education",
      "Humanities: History, Geography and Religious Studies units",
    ],
    howAssessed:   [
      "Non-examined pathway course, assessed in lessons and at the end of each unit",
    ],
    skills:        "",
    whereItLeads:  "Good preparation for GCSE PE.",
    studentQuotes: [],
    contact:       "",
  },

  {
    title:         "English Pathway",
    type:          "Pathway",
    years:         [9],
    examBoard:     "",
    youtube:       "https://youtu.be/xoF-mPr4NME",
    videoLength:   "1:33",
    image:         "englishpathway.jpg",
    bySelection:   true,
    summary:       "Extra English time for selected pupils in Year 9.",
    overview:      "In recognition of the demands of GCSE English, some pupils in Year 9 have additional English teaching time as part of one of their options, to strengthen essential skills and build secure foundations for GCSE success.",
    whatYouStudy:  [
      "Dedicated curriculum time to strengthen essential English skills",
    ],
    howAssessed:   [
      "The English department selects pupils for this course - selected pupils and their families will be contacted later in the year",
    ],
    skills:        "",
    whereItLeads:  "A stronger start to GCSE English.",
    studentQuotes: [],
    contact:       "",
  },

  {
    title:         "Maths Pathway",
    type:          "Pathway",
    years:         [9],
    examBoard:     "",
    youtube:       "https://youtu.be/8U2184iwL1E",
    videoLength:   "2:23",
    image:         "maths.jpg",
    bySelection:   true,
    summary:       "Strong foundations for a confident start to GCSE Maths.",
    overview:      "Some pupils in Year 9 have additional Maths teaching time as part of one of their options. Where diagnostic assessments in Years 7 and 8 show a pupil would benefit from extra time on key skills, the department recommends this pathway.",
    whatYouStudy:  [
      "Numeracy: calculations, fractions and percentages",
      "Algebra: simplifying expressions, expanding brackets, substituting and solving equations",
    ],
    howAssessed:   [
      "The Maths department selects pupils for this course - selected pupils and their families will be contacted later in the year",
    ],
    skills:        "",
    whereItLeads:  "A more confident start to GCSE Maths in Year 10.",
    studentQuotes: [],
    contact:       "",
  },


  // ------------------------------ SEND ADDITIONAL OPTIONS ------------------------------

  {
    title:         "Entry Level Art",
    type:          "SEND",
    years:         [],
    examBoard:     "",
    youtube:       "",
    videoLength:   "",
    image:         "entryart.jpg",
    bySelection:   false,
    summary:       "Express your ideas visually and build confidence in your own style.",
    overview:      "A creative and enjoyable course for anyone who enjoys being hands-on. You'll study alongside GCSE Art pupils, taking part in the same themes and activities, while working towards targets suited to your level.",
    whatYouStudy:  [
      "Drawing, painting, collage, printmaking and 3D work",
      "Looking at artists, designers and craftspeople for inspiration",
    ],
    howAssessed:   [],
    skills:        "Practical art skills, creativity, observation, discussing artworks, presenting ideas and independent working.",
    whereItLeads:  "Level 1 qualifications in art and design.",
    studentQuotes: [
      "Art helps me show what I'm thinking in a way that words can't.",
    ],
    contact:       "Miss Wren",
  },

  {
    title:         "Foodwise & Food and Cookery",
    type:          "SEND",
    years:         [],
    examBoard:     "ASDAN / NCFE Level 1",
    youtube:       "",
    videoLength:   "",
    image:         "foodwise.jpg",
    bySelection:   false,
    summary:       "Practical cooking skills, alongside personal and work-related skills.",
    overview:      "Two courses taught together: the ASDAN Foodwise short course (which builds a portfolio of skills but isn't a formal qualification) and the NCFE Level 1 Certificate in Food and Cookery (a formal qualification). You'll be entered for the course that best suits your current skills.",
    whatYouStudy:  [
      "Healthy eating and wellbeing",
      "Cooking skills and techniques",
      "Sustainability and cooking on a budget",
      "How the food industry works",
    ],
    howAssessed:   [
      "100% coursework - a portfolio of evidence and completed challenges",
    ],
    skills:        "Safe use of kitchen equipment, following instructions, and health and safety.",
    whereItLeads:  "Further education or apprenticeships, and a basic understanding of the skills needed for a career in food.",
    studentQuotes: [
      "It helped me learn about cooking and how to keep safe in the kitchen. I was happy to take my cooking home to show my family.",
    ],
    contact:       "Ms Pennant",
  },

  {
    title:         "Life Skills",
    type:          "SEND",
    years:         [],
    examBoard:     "",
    youtube:       "",
    videoLength:   "",
    image:         "lifeskills.jpg",
    bySelection:   false,
    summary:       "Everyday skills for moving into adulthood.",
    overview:      "A highly practical course to learn everyday life skills, particularly those that matter when moving into adulthood, and to become a more independent learner.",
    whatYouStudy:  [
      "Road safety, personal safety and the emergency services",
      "Personal hygiene, healthy eating and living in the home",
      "Money, shopping, transport and navigating the local community",
      "Problem solving and decision making",
    ],
    howAssessed:   [],
    skills:        "",
    whereItLeads:  "",
    studentQuotes: [],
    contact:       "Ms Watson",
  },

  {
    title:         "Personal & Social Development",
    type:          "SEND",
    years:         [],
    examBoard:     "ASDAN",
    youtube:       "",
    videoLength:   "",
    image:         "psd.jpg",
    bySelection:   false,
    summary:       "Confidence and skills for everyday life, further learning and work.",
    overview:      "Gain the skills and confidence you need for everyday life, further learning and future employment. The course helps you understand yourself, build positive relationships and make informed choices about your wellbeing and goals.",
    whatYouStudy:  [
      "Managing money and making the most of leisure time",
      "Working as part of a team and preparing for work",
      "Self-awareness and contributing to your community",
    ],
    howAssessed:   [],
    skills:        "Communication, teamwork, problem-solving, organisation, self-confidence, resilience and practical skills for independent living.",
    whereItLeads:  "",
    studentQuotes: [
      "PSD has helped me feel more confident about myself and ready for life after school.",
    ],
    contact:       "Ms Pennant",
  },

  {
    title:         "ArtsCT",
    type:          "SEND",
    years:         [],
    examBoard:     "",
    youtube:       "",
    videoLength:   "",
    image:         "artsct.jpg",
    bySelection:   false,
    summary:       "Creative and practical learning across ICT, Drama and Music.",
    overview:      "For students who are not yet ready to take an additional GCSE. You'll experience a broad, varied curriculum through enjoyable, creative and practical subjects - ICT, Drama and Music - building everyday life skills, discovering your strengths and growing in confidence and independence.",
    whatYouStudy:  [
      "Using technology in everyday life",
      "Expressing yourself through drama and music",
      "Teamwork, managing money and preparing for the world of work",
    ],
    howAssessed:   [],
    skills:        "Creativity, communication and teamwork, problem-solving, speaking and listening, digital skills and independence.",
    whereItLeads:  "",
    studentQuotes: [],
    contact:       "The SEND team",
  },

];
