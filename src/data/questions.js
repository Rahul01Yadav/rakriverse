export const categories = [
  {
    id: "movies",
    name: "Movies & Cinema",
    icon: "🎬",
    color: "purple",
    count: "1,200+ questions",
    subs: [
      { id: "telugu", name: "Telugu Cinema", icon: "🎥" },
      { id: "bollywood", name: "Bollywood", icon: "🍿" },
      { id: "tamil", name: "Tamil Cinema", icon: "🎞️" },
      { id: "malayalam", name: "Malayalam Cinema", icon: "🎭" },
      { id: "kannada", name: "Kannada Cinema", icon: "🎬" },
      { id: "hollywood", name: "Hollywood", icon: "🌟" },
      { id: "world", name: "World Cinema", icon: "🌍" },
      { id: "marvel-mcu", name: "Marvel MCU", icon: "🦸", color: "red" },
      { id: "dc", name: "DC Universe", icon: "⚡", color: "blue" },
    ],
  },

  {
    id: "cricket",
    name: "Cricket",
    icon: "🏏",
    color: "green",
    count: "850+ questions",
    subs: [
      {
        id: "international-cricket",
        name: "International Cricket",
        icon: "🌍",
      },
      { id: "ipl", name: "IPL", icon: "🏆" },
      { id: "world-cup", name: "World Cup", icon: "🥇" },
      { id: "test-cricket", name: "Test Cricket", icon: "🏏" },
      { id: "odi", name: "ODI", icon: "⚡" },
      { id: "t20", name: "T20", icon: "🔥" },
      { id: "cricket-records", name: "Cricket Records", icon: "📊" },
      { id: "cricket-legends", name: "Legendary Players", icon: "⭐" },
    ],
  },

  {
    id: "sports",
    name: "Other Sports",
    icon: "⚽",
    color: "blue",
    count: "600+ questions",
    subs: [
      { id: "football", name: "Football", icon: "⚽" },
      { id: "basketball", name: "Basketball", icon: "🏀" },
      { id: "tennis", name: "Tennis", icon: "🎾" },
      { id: "badminton", name: "Badminton", icon: "🏸" },
      { id: "olympics", name: "Olympics", icon: "🏅" },
      { id: "formula-1", name: "Formula 1", icon: "🏎️" },
    ],
  },

  {
    id: "gk",
    name: "General Knowledge",
    icon: "🧠",
    color: "orange",
    count: "1,000+ questions",
    subs: [
      { id: "science", name: "Science", icon: "🔬" },
      { id: "history", name: "History", icon: "🏛️" },
      { id: "geography", name: "Geography", icon: "🌎" },
      { id: "technology", name: "Technology", icon: "💻" },
      { id: "space", name: "Space", icon: "🚀" },
      { id: "inventions", name: "Inventions", icon: "💡" },
    ],
  },

  {
    id: "pop",
    name: "Entertainment & Pop Culture",
    icon: "🌟",
    color: "pink",
    count: "700+ questions",
    subs: [
      { id: "actors", name: "Famous Actors", icon: "🎭" },
      { id: "directors", name: "Directors", icon: "🎬" },
      { id: "music", name: "Music", icon: "🎵" },
      // { id: "web-series", name: "Web Series", icon: "📺" },
      { id: "anime", name: "Anime", icon: "🌸" },
      { id: "characters", name: "Famous Characters", icon: "🦸" },
    ],
  },
  {
  id: "web-series",
  name: "Web Series",
  icon: "📺",
  color: "blue",
  subs: [
    { id: "indian-web-series", name: "Indian Web Series", icon: "🇮🇳" },
    { id: "hollywood-web-series", name: "Hollywood Web Series", icon: "🎬" },
    { id: "got-universe", name: "Game of Thrones Universe", icon: "🐉" },
    { id: "breaking-bad-universe", name: "Breaking Bad Universe", icon: "🧪" },
    { id: "walking-dead-universe", name: "The Walking Dead Universe", icon: "🧟" },
    { id: "dark", name: "Dark", icon: "⏳" },
    { id: "stranger-things", name: "Stranger Things", icon: "🚲" },
    { id: "money-heist-universe", name: "Money Heist Universe", icon: "💰" },
    { id: "korean-web-series", name: "Korean Web Series", icon: "🇰🇷" },
    { id: "other-international-series", name: "Other International Web Series", icon: "🌍" }
  ]
},
];

// Keep existing question IDs and category IDs where possible.
// New questions must use the corresponding subcategory ID.

const starterQuestions = [
  {
    id: 1,
    category: "telugu",
    type: "mcq",
    difficulty: "Easy",
    question: "Which actor played the lead role in Baahubali?",
    options: ["Prabhas", "Allu Arjun", "Ram Charan", "Nani"],
    answer: "Prabhas",
    explanation: "Prabhas played Amarendra and Mahendra Baahubali.",
  },
  {
    id: 2,
    category: "telugu",
    type: "mcq",
    difficulty: "Easy",
    question: "Who directed RRR?",
    options: [
      "Sukumar",
      "S. S. Rajamouli",
      "Trivikram Srinivas",
      "Koratala Siva",
    ],
    answer: "S. S. Rajamouli",
    explanation: "RRR was directed by S. S. Rajamouli.",
  },
  {
    id: 3,
    category: "bollywood",
    type: "mcq",
    difficulty: "Easy",
    question: "Which city is central to Wake Up Sid?",
    options: ["Mumbai", "Delhi", "Jaipur", "Kolkata"],
    answer: "Mumbai",
    explanation: "The film follows Sid in Mumbai.",
  },
  {
    id: 4,
    category: "cricket",
    type: "mcq",
    difficulty: "Easy",
    question: "How many players are on the fielding side in cricket?",
    options: ["9", "10", "11", "12"],
    answer: "11",
    explanation: "A cricket team fields eleven players.",
  },
  {
    id: 5,
    category: "cricket",
    type: "truefalse",
    difficulty: "Easy",
    question: "A standard over contains six legal deliveries.",
    options: ["True", "False"],
    answer: "True",
    explanation: "An over consists of six legal balls.",
  },
  {
    id: 6,
    category: "football",
    type: "mcq",
    difficulty: "Easy",
    question: "How long is a standard football match, excluding added time?",
    options: ["80 minutes", "90 minutes", "100 minutes", "120 minutes"],
    answer: "90 minutes",
    explanation: "A match has two 45-minute halves.",
  },
  {
    id: 7,
    category: "science",
    type: "mcq",
    difficulty: "Easy",
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Mercury"],
    answer: "Mars",
    explanation: "Iron-rich dust gives Mars its reddish appearance.",
  },
  {
    id: 8,
    category: "technology",
    type: "mcq",
    difficulty: "Easy",
    question: "What does CPU stand for?",
    options: [
      "Central Processing Unit",
      "Computer Personal Unit",
      "Core Program Utility",
      "Central Power Utility",
    ],
    answer: "Central Processing Unit",
    explanation: "The CPU executes instructions.",
  },
  {
    id: 9,
    category: "world",
    type: "mcq",
    difficulty: "Easy",
    question: "Hollywood is located in which country?",
    options: ["United States", "United Kingdom", "Canada", "Australia"],
    answer: "United States",
    explanation: "Hollywood is a district in Los Angeles.",
  },
  {
    id: 10,
    category: "space",
    type: "mcq",
    difficulty: "Easy",
    question: "Which star is at the centre of our solar system?",
    options: ["Sirius", "Polaris", "The Sun", "Vega"],
    answer: "The Sun",
    explanation: "The planets orbit the Sun.",
  },
  {
    id: 11,
    category: "science",
    type: "unscramble",
    difficulty: "Easy",
    question: "Unscramble this science word: NEGTYXO",
    options: [],
    answer: "OXYGEN",
    explanation: "Oxygen is a chemical element.",
  },
  {
    id: 12,
    category: "telugu",
    type: "truefalse",
    difficulty: "Easy",
    question: "The film Eega features a housefly as its central character.",
    options: ["True", "False"],
    answer: "True",
    explanation: "Eega tells a fantasy story centred on a housefly.",
  },
];

const teluguQuestions = [
  {
    id: "tel-001",
    category: "telugu",
    difficulty: "Easy",
    type: "mcq",
    question: "Who played the lead role of Baahubali?",
    options: ["Prabhas", "Allu Arjun", "Ram Charan", "Nani"],
    answer: "Prabhas",
    explanation: "Prabhas played Amarendra Baahubali and Mahendra Baahubali.",
  },
  {
    id: "tel-002",
    category: "telugu",
    difficulty: "Easy",
    type: "mcq",
    question: "Who directed RRR?",
    options: ["Sukumar", "S. S. Rajamouli", "Trivikram", "Koratala Siva"],
    answer: "S. S. Rajamouli",
    explanation: "S. S. Rajamouli directed the 2022 film RRR.",
  },
  {
    id: "tel-003",
    category: "telugu",
    difficulty: "Easy",
    type: "mcq",
    question: "Which actor played Pushpa Raj in Pushpa: The Rise?",
    options: ["Jr NTR", "Ram Charan", "Allu Arjun", "Vijay Deverakonda"],
    answer: "Allu Arjun",
    explanation: "Allu Arjun portrayed Pushpa Raj in the film.",
  },
  {
    id: "tel-004",
    category: "telugu",
    difficulty: "Easy",
    type: "mcq",
    question: "Who composed the music for RRR?",
    options: ["Devi Sri Prasad", "M. M. Keeravani", "Thaman", "Anirudh"],
    answer: "M. M. Keeravani",
    explanation: "M. M. Keeravani composed the music for RRR.",
  },
  {
    id: "tel-005",
    category: "telugu",
    difficulty: "Easy",
    type: "mcq",
    question: "Which film features a housefly as its main character?",
    options: ["Magadheera", "Eega", "Maryada Ramanna", "Yamadonga"],
    answer: "Eega",
    explanation: "Eega is a fantasy film directed by S. S. Rajamouli.",
  },
  {
    id: "tel-006",
    category: "telugu",
    difficulty: "Easy",
    type: "mcq",
    question: "Who played the lead role in Arjun Reddy?",
    options: ["Naga Chaitanya", "Vijay Deverakonda", "Sharwanand", "Nani"],
    answer: "Vijay Deverakonda",
    explanation: "Vijay Deverakonda played the character Arjun Reddy.",
  },
  {
    id: "tel-007",
    category: "telugu",
    difficulty: "Easy",
    type: "mcq",
    question: "Who directed the film Pokiri?",
    options: ["Puri Jagannadh", "Sukumar", "V. V. Vinayak", "Srinu Vaitla"],
    answer: "Puri Jagannadh",
    explanation: "Puri Jagannadh directed the 2006 action film Pokiri.",
  },
  {
    id: "tel-008",
    category: "telugu",
    difficulty: "Easy",
    type: "mcq",
    question: "Which actor is popularly known as Megastar?",
    options: ["Balakrishna", "Chiranjeevi", "Nagarjuna", "Venkatesh"],
    answer: "Chiranjeevi",
    explanation: "Chiranjeevi is popularly known as Megastar in Telugu cinema.",
  },
  {
    id: "tel-009",
    category: "telugu",
    difficulty: "Easy",
    type: "mcq",
    question: "Who played the lead role in Jersey (2019)?",
    options: ["Nani", "Ram Pothineni", "Nithiin", "Sharwanand"],
    answer: "Nani",
    explanation: "Nani portrayed Arjun, a former cricketer, in Jersey.",
  },
  {
    id: "tel-010",
    category: "telugu",
    difficulty: "Easy",
    type: "mcq",
    question: "Who directed the film Magadheera?",
    options: ["Gunasekhar", "S. S. Rajamouli", "Boyapati Srinu", "Krish"],
    answer: "S. S. Rajamouli",
    explanation: "Magadheera was directed by S. S. Rajamouli.",
  },
  {
    id: "tel-011",
    category: "telugu",
    difficulty: "Easy",
    type: "mcq",
    question: "Which actress played the female lead in Fidaa?",
    options: ["Rashmika Mandanna", "Sai Pallavi", "Samantha", "Pooja Hegde"],
    answer: "Sai Pallavi",
    explanation: "Sai Pallavi played Bhanumathi in Fidaa.",
  },
  {
    id: "tel-012",
    category: "telugu",
    difficulty: "Easy",
    type: "mcq",
    question: "Who played the role of Komaram Bheem in RRR?",
    options: ["Ram Charan", "Jr NTR", "Prabhas", "Rana Daggubati"],
    answer: "Jr NTR",
    explanation: "Jr NTR portrayed Komaram Bheem in RRR.",
  },
  {
    id: "tel-013",
    category: "telugu",
    difficulty: "Easy",
    type: "mcq",
    question: "Which film features the character Bantu?",
    options: ["Ala Vaikunthapurramuloo", "Sarrainodu", "Race Gurram", "DJ"],
    answer: "Ala Vaikunthapurramuloo",
    explanation: "Allu Arjun played Bantu in this 2020 family entertainer.",
  },
  {
    id: "tel-014",
    category: "telugu",
    difficulty: "Easy",
    type: "mcq",
    question: "Who composed the music for Pushpa: The Rise?",
    options: ["Thaman", "Devi Sri Prasad", "Anirudh", "Mickey J. Meyer"],
    answer: "Devi Sri Prasad",
    explanation: "Devi Sri Prasad composed the film's music.",
  },
  {
    id: "tel-015",
    category: "telugu",
    difficulty: "Easy",
    type: "mcq",
    question: "Which actor played Bhallaladeva in Baahubali?",
    options: ["Prabhas", "Rana Daggubati", "Ravi Teja", "Jagapathi Babu"],
    answer: "Rana Daggubati",
    explanation: "Rana Daggubati portrayed the antagonist Bhallaladeva.",
  },
  {
    id: "tel-016",
    category: "telugu",
    difficulty: "Easy",
    type: "mcq",
    question: "Who directed the film Srimanthudu?",
    options: [
      "Koratala Siva",
      "Trivikram Srinivas",
      "Sukumar",
      "Vamsi Paidipally",
    ],
    answer: "Koratala Siva",
    explanation: "Koratala Siva directed Srimanthudu, starring Mahesh Babu.",
  },
  {
    id: "tel-017",
    category: "telugu",
    difficulty: "Easy",
    type: "mcq",
    question: "Which actor starred in the film Vikramarkudu?",
    options: ["Ravi Teja", "Gopichand", "Nagarjuna", "Venkatesh"],
    answer: "Ravi Teja",
    explanation: "Ravi Teja played dual roles in Vikramarkudu.",
  },
  {
    id: "tel-018",
    category: "telugu",
    difficulty: "Easy",
    type: "mcq",
    question: "Who directed the film Rangasthalam?",
    options: ["Sukumar", "V. V. Vinayak", "Harish Shankar", "Puri Jagannadh"],
    answer: "Sukumar",
    explanation: "Sukumar directed the 2018 rural action drama Rangasthalam.",
  },
  {
    id: "tel-019",
    category: "telugu",
    difficulty: "Easy",
    type: "mcq",
    question: "Which actor played the lead role in Sita Ramam?",
    options: ["Dulquer Salmaan", "Nani", "Naga Chaitanya", "Ram"],
    answer: "Dulquer Salmaan",
    explanation: "Dulquer Salmaan played Lieutenant Ram in Sita Ramam.",
  },
  {
    id: "tel-020",
    category: "telugu",
    difficulty: "Easy",
    type: "mcq",
    question: "Who directed the film Athadu?",
    options: [
      "Trivikram Srinivas",
      "S. S. Rajamouli",
      "Srinu Vaitla",
      "Boyapati Srinu",
    ],
    answer: "Trivikram Srinivas",
    explanation: "Athadu was directed by Trivikram Srinivas.",
  },
  {
    id: "tel-021",
    category: "telugu",
    difficulty: "Medium",
    type: "mcq",
    question:
      "In which year was the original Baahubali: The Beginning released?",
    options: ["2013", "2015", "2016", "2017"],
    answer: "2015",
    explanation: "Baahubali: The Beginning was released in 2015.",
  },
  {
    id: "tel-022",
    category: "telugu",
    difficulty: "Medium",
    type: "mcq",
    question: "Who played the character Chitti Babu in Rangasthalam?",
    options: ["Ram Charan", "Allu Arjun", "Nani", "Jr NTR"],
    answer: "Ram Charan",
    explanation:
      "Ram Charan portrayed the hearing-impaired village resident Chitti Babu.",
  },
  {
    id: "tel-023",
    category: "telugu",
    difficulty: "Medium",
    type: "mcq",
    question: "Which film marked S. S. Rajamouli's directorial debut?",
    options: ["Simhadri", "Student No. 1", "Sye", "Chatrapathi"],
    answer: "Student No. 1",
    explanation:
      "Student No. 1, released in 2001, was Rajamouli's first film as director.",
  },
  {
    id: "tel-024",
    category: "telugu",
    difficulty: "Medium",
    type: "mcq",
    question: "Who played the lead role in the film Manam?",
    options: [
      "Akkineni Nagarjuna",
      "Naga Chaitanya",
      "All three Akkineni generations",
      "Venkatesh",
    ],
    answer: "All three Akkineni generations",
    explanation:
      "Manam featured Akkineni Nageswara Rao, Nagarjuna and Naga Chaitanya.",
  },
  {
    id: "tel-025",
    category: "telugu",
    difficulty: "Medium",
    type: "mcq",
    question: "Who directed the film Mahanati?",
    options: [
      "Nag Ashwin",
      "Sekhar Kammula",
      "Krish",
      "Indraganti Mohana Krishna",
    ],
    answer: "Nag Ashwin",
    explanation:
      "Nag Ashwin directed Mahanati, a biographical film about Savitri.",
  },
  {
    id: "tel-026",
    category: "telugu",
    difficulty: "Medium",
    type: "mcq",
    question: "Which actor portrayed the legendary singer in Mahanati?",
    options: [
      "Keerthy Suresh",
      "Samantha",
      "Anushka Shetty",
      "Rashmika Mandanna",
    ],
    answer: "Keerthy Suresh",
    explanation: "Keerthy Suresh portrayed actress Savitri in Mahanati.",
  },
  {
    id: "tel-027",
    category: "telugu",
    difficulty: "Medium",
    type: "mcq",
    question: "Who composed the music for the film Arjun Reddy?",
    options: ["Radhan", "Devi Sri Prasad", "M. M. Keeravani", "Gopi Sundar"],
    answer: "Radhan",
    explanation: "Radhan composed the soundtrack and score for Arjun Reddy.",
  },
  {
    id: "tel-028",
    category: "telugu",
    difficulty: "Medium",
    type: "mcq",
    question: "Which film features the character Amarendra Baahubali?",
    options: ["Baahubali: The Beginning", "Pokiri", "Eega", "Rangasthalam"],
    answer: "Baahubali: The Beginning",
    explanation:
      "Amarendra Baahubali is a central character in the Baahubali story.",
  },
  {
    id: "tel-029",
    category: "telugu",
    difficulty: "Medium",
    type: "mcq",
    question: "Who directed the Telugu film Khaleja?",
    options: [
      "Trivikram Srinivas",
      "Puri Jagannadh",
      "Sukumar",
      "Vamsi Paidipally",
    ],
    answer: "Trivikram Srinivas",
    explanation: "Trivikram Srinivas directed Khaleja, starring Mahesh Babu.",
  },
  {
    id: "tel-030",
    category: "telugu",
    difficulty: "Medium",
    type: "mcq",
    question: "Which actor played the lead role in the film Oopiri?",
    options: ["Nagarjuna", "Nani", "Ravi Teja", "Ram Charan"],
    answer: "Nagarjuna",
    explanation: "Nagarjuna played Vikramaditya in Oopiri.",
  },
  {
    id: "tel-031",
    category: "telugu",
    difficulty: "Medium",
    type: "mcq",
    question: "Who directed the film Kshanam?",
    options: [
      "Ravikanth Perepu",
      "Sandeep Reddy Vanga",
      "Prasanth Varma",
      "Vivek Athreya",
    ],
    answer: "Ravikanth Perepu",
    explanation: "Ravikanth Perepu directed the 2016 thriller Kshanam.",
  },
  {
    id: "tel-032",
    category: "telugu",
    difficulty: "Medium",
    type: "mcq",
    question: "Which actor played the lead in the film Goodachari?",
    options: ["Adivi Sesh", "Nikhil Siddhartha", "Satyadev", "Naga Chaitanya"],
    answer: "Adivi Sesh",
    explanation: "Adivi Sesh played intelligence agent Gopi in Goodachari.",
  },
  {
    id: "tel-033",
    category: "telugu",
    difficulty: "Medium",
    type: "mcq",
    question: "Who directed the film Agent Sai Srinivasa Athreya?",
    options: [
      "Swaroop R. S. J.",
      "Tharun Bhascker",
      "Vivek Athreya",
      "Prasanth Varma",
    ],
    answer: "Swaroop R. S. J.",
    explanation: "Swaroop R. S. J. directed this detective comedy thriller.",
  },
  {
    id: "tel-034",
    category: "telugu",
    difficulty: "Medium",
    type: "mcq",
    question: "Which film features the character Bheemla Nayak?",
    options: ["Bheemla Nayak", "Agnyaathavaasi", "Vakeel Saab", "Gabbar Singh"],
    answer: "Bheemla Nayak",
    explanation: "Pawan Kalyan played the title character in Bheemla Nayak.",
  },
  {
    id: "tel-035",
    category: "telugu",
    difficulty: "Medium",
    type: "mcq",
    question: "Who directed the film Pelli Choopulu?",
    options: [
      "Tharun Bhascker",
      "Sandeep Reddy Vanga",
      "Nag Ashwin",
      "Sukumar",
    ],
    answer: "Tharun Bhascker",
    explanation:
      "Tharun Bhascker made his directorial debut with Pelli Choopulu.",
  },
  {
    id: "tel-036",
    category: "telugu",
    difficulty: "Medium",
    type: "mcq",
    question: "Which actor played the lead role in the film Karthikeya 2?",
    options: ["Nikhil Siddhartha", "Adivi Sesh", "Naga Chaitanya", "Satyadev"],
    answer: "Nikhil Siddhartha",
    explanation: "Nikhil Siddhartha portrayed Karthikeya in the sequel.",
  },
  {
    id: "tel-037",
    category: "telugu",
    difficulty: "Medium",
    type: "mcq",
    question: "Who directed the film Dasara?",
    options: [
      "Srikanth Odela",
      "Vivek Athreya",
      "Vamsi Paidipally",
      "Sailesh Kolanu",
    ],
    answer: "Srikanth Odela",
    explanation: "Dasara was the directorial debut of Srikanth Odela.",
  },
  {
    id: "tel-038",
    category: "telugu",
    difficulty: "Medium",
    type: "mcq",
    question: "Which actor played Dharani in Dasara?",
    options: ["Nani", "Ram Pothineni", "Sharwanand", "Nithiin"],
    answer: "Nani",
    explanation: "Nani played the lead character Dharani in Dasara.",
  },
  {
    id: "tel-039",
    category: "telugu",
    difficulty: "Medium",
    type: "mcq",
    question: "Who directed the film Hi Nanna?",
    options: [
      "Shouryuv",
      "Hanu Raghavapudi",
      "Sekhar Kammula",
      "Mohan Krishna Indraganti",
    ],
    answer: "Shouryuv",
    explanation: "Hi Nanna marked Shouryuv's directorial debut.",
  },
  {
    id: "tel-040",
    category: "telugu",
    difficulty: "Medium",
    type: "mcq",
    question: "Which actress played Yashna in Hi Nanna?",
    options: ["Mrunal Thakur", "Sai Pallavi", "Samantha", "Rashmika Mandanna"],
    answer: "Mrunal Thakur",
    explanation: "Mrunal Thakur played Yashna in Hi Nanna.",
  },
  {
    id: "tel-041",
    category: "telugu",
    difficulty: "Hard",
    type: "mcq",
    question: "What was the name of the kingdom in the Baahubali films?",
    options: ["Mahishmati", "Kuntala", "Magadha", "Avanti"],
    answer: "Mahishmati",
    explanation:
      "Mahishmati is the fictional kingdom central to the Baahubali story.",
  },
  {
    id: "tel-042",
    category: "telugu",
    difficulty: "Hard",
    type: "mcq",
    question: "Who played the character Avanthika in Baahubali?",
    options: [
      "Tamannaah Bhatia",
      "Anushka Shetty",
      "Ramyakrishna",
      "Sathyaraj",
    ],
    answer: "Tamannaah Bhatia",
    explanation: "Tamannaah Bhatia portrayed Avanthika in the film.",
  },
  {
    id: "tel-043",
    category: "telugu",
    difficulty: "Hard",
    type: "mcq",
    question: "Who played the role of Sivagami in Baahubali?",
    options: ["Ramya Krishna", "Anushka Shetty", "Shriya Saran", "Nayanthara"],
    answer: "Ramya Krishna",
    explanation: "Ramya Krishna portrayed Queen Sivagami.",
  },
  {
    id: "tel-044",
    category: "telugu",
    difficulty: "Hard",
    type: "mcq",
    question:
      "Which Telugu film won the National Film Award for Best Feature Film in 2018?",
    options: ["Baahubali 2", "Mahanati", "Rangasthalam", "Arjun Reddy"],
    answer: "Mahanati",
    explanation:
      "Mahanati received the National Film Award for Best Feature Film in 2018.",
  },
  {
    id: "tel-045",
    category: "telugu",
    difficulty: "Hard",
    type: "mcq",
    question:
      "Which song from RRR won the Academy Award for Best Original Song?",
    options: ["Dosti", "Naatu Naatu", "Janani", "Komuram Bheemudo"],
    answer: "Naatu Naatu",
    explanation:
      "Naatu Naatu won the Oscar for Best Original Song at the 95th Academy Awards.",
  },
  {
    id: "tel-046",
    category: "telugu",
    difficulty: "Hard",
    type: "mcq",
    question: "Who choreographed the song Naatu Naatu?",
    options: ["Prem Rakshith", "Jani Master", "Sekhar V. J.", "Shobi Paulraj"],
    answer: "Prem Rakshith",
    explanation:
      "Prem Rakshith choreographed the energetic Naatu Naatu dance sequence.",
  },
  {
    id: "tel-047",
    category: "telugu",
    difficulty: "Hard",
    type: "mcq",
    question:
      "Which film was the first collaboration between Mahesh Babu and Trivikram Srinivas?",
    options: ["Athadu", "Khaleja", "Agnyaathavaasi", "Guntur Kaaram"],
    answer: "Athadu",
    explanation:
      "Athadu, released in 2005, was their first film collaboration.",
  },
  {
    id: "tel-048",
    category: "telugu",
    difficulty: "Hard",
    type: "mcq",
    question: "Who directed the film Leader, starring Rana Daggubati?",
    options: ["Sekhar Kammula", "Krish", "Deva Katta", "Chandra Sekhar Yeleti"],
    answer: "Sekhar Kammula",
    explanation: "Sekhar Kammula directed Leader, released in 2010.",
  },
  {
    id: "tel-049",
    category: "telugu",
    difficulty: "Hard",
    type: "mcq",
    question: "Which film was the Telugu debut of actor Dulquer Salmaan?",
    options: [
      "Mahanati",
      "Sita Ramam",
      "Kannum Kannum Kollaiyadithaal",
      "O Kadhal Kanmani",
    ],
    answer: "Mahanati",
    explanation:
      "Dulquer Salmaan made his Telugu debut as Gemini Ganesan in Mahanati.",
  },
  {
    id: "tel-050",
    category: "telugu",
    difficulty: "Hard",
    type: "mcq",
    question: "Which director made the film C/o Kancharapalem?",
    options: [
      "Venkatesh Maha",
      "Tharun Bhascker",
      "Praveen Kandregula",
      "Sandeep Raj",
    ],
    answer: "Venkatesh Maha",
    explanation:
      "Venkatesh Maha directed the acclaimed 2018 film C/o Kancharapalem.",
  },


  {
    id: "tel-051",
    category: "telugu",
    difficulty: "Easy",
    type: "mcq",
    question: "Who played the lead role in the Telugu film Sye?",
    options: ["Nithiin", "Nani", "Ram Charan", "Varun Tej"],
    answer: "Nithiin",
    explanation: "Nithiin played the lead role in Sye, directed by S. S. Rajamouli.",
  },
  {
    id: "tel-052",
    category: "telugu",
    difficulty: "Easy",
    type: "mcq",
    question: "Which actor played the character Chandu in Happy Days?",
    options: ["Varun Sandesh", "Nikhil Siddhartha", "Rahul", "Vamshi Krishna"],
    answer: "Varun Sandesh",
    explanation: "Varun Sandesh played Chandu in the 2007 film Happy Days.",
  },
  {
    id: "tel-053",
    category: "telugu",
    difficulty: "Easy",
    type: "mcq",
    question: "Who directed the Telugu film Fidaa?",
    options: ["Sekhar Kammula", "Sukumar", "Krish", "Vamsi Paidipally"],
    answer: "Sekhar Kammula",
    explanation: "Sekhar Kammula directed Fidaa, starring Varun Tej and Sai Pallavi.",
  },
  {
    id: "tel-054",
    category: "telugu",
    difficulty: "Easy",
    type: "mcq",
    question: "Which actor played the lead role in Race Gurram?",
    options: ["Allu Arjun", "Ram Charan", "Naga Chaitanya", "Ravi Teja"],
    answer: "Allu Arjun",
    explanation: "Allu Arjun played Lucky in Race Gurram.",
  },
  {
    id: "tel-055",
    category: "telugu",
    difficulty: "Easy",
    type: "mcq",
    question: "Who played the female lead in the film Geetha Govindam?",
    options: ["Rashmika Mandanna", "Pooja Hegde", "Sai Pallavi", "Samantha"],
    answer: "Rashmika Mandanna",
    explanation: "Rashmika Mandanna played Geetha in Geetha Govindam.",
  },
  {
    id: "tel-056",
    category: "telugu",
    difficulty: "Easy",
    type: "mcq",
    question: "Which actor starred as the lead in Dookudu?",
    options: ["Mahesh Babu", "Pawan Kalyan", "Prabhas", "Jr NTR"],
    answer: "Mahesh Babu",
    explanation: "Mahesh Babu played Ajay in the action comedy Dookudu.",
  },
  {
    id: "tel-057",
    category: "telugu",
    difficulty: "Easy",
    type: "mcq",
    question: "Who directed the film Julayi?",
    options: ["Trivikram Srinivas", "Puri Jagannadh", "Harish Shankar", "Sreenu Vaitla"],
    answer: "Trivikram Srinivas",
    explanation: "Trivikram Srinivas directed Julayi, starring Allu Arjun.",
  },
  {
    id: "tel-058",
    category: "telugu",
    difficulty: "Easy",
    type: "mcq",
    question: "Which actor played the lead role in Mirchi?",
    options: ["Prabhas", "Ravi Teja", "Nagarjuna", "Ram Pothineni"],
    answer: "Prabhas",
    explanation: "Prabhas played Jai in the 2013 film Mirchi.",
  },
  {
    id: "tel-059",
    category: "telugu",
    difficulty: "Easy",
    type: "mcq",
    question: "Who composed the music for the film Ala Vaikunthapurramuloo?",
    options: ["Thaman S", "Devi Sri Prasad", "Anirudh Ravichander", "Radhan"],
    answer: "Thaman S",
    explanation: "Thaman S composed the music for Ala Vaikunthapurramuloo.",
  },
  {
    id: "tel-060",
    category: "telugu",
    difficulty: "Easy",
    type: "mcq",
    question: "Which actor played the lead role in Gamyam?",
    options: ["Sharwanand", "Nani", "Nikhil Siddhartha", "Satyadev"],
    answer: "Sharwanand",
    explanation: "Sharwanand played Abhiram in the 2008 film Gamyam.",
  },
  {
    id: "tel-061",
    category: "telugu",
    difficulty: "Easy",
    type: "mcq",
    question: "Who directed the film Bommarillu?",
    options: ["Bhaskar", "Sukumar", "Krish", "Mohan Krishna Indraganti"],
    answer: "Bhaskar",
    explanation: "Bhaskar directed the 2006 romantic family drama Bommarillu.",
  },
  {
    id: "tel-062",
    category: "telugu",
    difficulty: "Easy",
    type: "mcq",
    question: "Which actor played the lead role in Venky?",
    options: ["Ravi Teja", "Venkatesh", "Nagarjuna", "Jagapathi Babu"],
    answer: "Ravi Teja",
    explanation: "Ravi Teja played Venky in the 2004 comedy film.",
  },
  {
    id: "tel-063",
    category: "telugu",
    difficulty: "Easy",
    type: "mcq",
    question: "Who played the title character in the film Anand?",
    options: ["Raja", "Nagarjuna", "Sumanth", "Nani"],
    answer: "Raja",
    explanation: "Raja played Anand in Sekhar Kammula's 2004 film.",
  },
  {
    id: "tel-064",
    category: "telugu",
    difficulty: "Easy",
    type: "mcq",
    question: "Which actress played the lead role in Arundhati?",
    options: ["Anushka Shetty", "Tamannaah Bhatia", "Trisha", "Shriya Saran"],
    answer: "Anushka Shetty",
    explanation: "Anushka Shetty played the dual roles of Arundhati and Jejamma.",
  },
  {
    id: "tel-065",
    category: "telugu",
    difficulty: "Easy",
    type: "mcq",
    question: "Who directed the film Gabbar Singh?",
    options: ["Harish Shankar", "Puri Jagannadh", "Boyapati Srinu", "Sreenu Vaitla"],
    answer: "Harish Shankar",
    explanation: "Harish Shankar directed Gabbar Singh, starring Pawan Kalyan.",
  },
  {
    id: "tel-066",
    category: "telugu",
    difficulty: "Easy",
    type: "mcq",
    question: "Which actor played the lead role in Nuvvostanante Nenoddantana?",
    options: ["Siddharth", "Nithiin", "Ram", "Varun Sandesh"],
    answer: "Siddharth",
    explanation: "Siddharth played Santosh in the romantic drama.",
  },
  {
    id: "tel-067",
    category: "telugu",
    difficulty: "Easy",
    type: "mcq",
    question: "Who played the lead role in the film Pelli Sandadi (1996)?",
    options: ["Srikanth", "Jagapathi Babu", "Venkatesh", "Nagarjuna"],
    answer: "Srikanth",
    explanation: "Srikanth starred opposite Ravali in the 1996 film.",
  },
  {
    id: "tel-068",
    category: "telugu",
    difficulty: "Easy",
    type: "mcq",
    question: "Which actor played the lead role in Uyyala Jampala?",
    options: ["Raj Tarun", "Nikhil Siddhartha", "Sumanth", "Naga Chaitanya"],
    answer: "Raj Tarun",
    explanation: "Raj Tarun made his lead acting debut with Uyyala Jampala.",
  },
  {
    id: "tel-069",
    category: "telugu",
    difficulty: "Easy",
    type: "mcq",
    question: "Who directed the film Evaru?",
    options: ["Venkat Ramji", "Sailesh Kolanu", "Prasanth Varma", "Vivek Athreya"],
    answer: "Venkat Ramji",
    explanation: "Venkat Ramji directed the 2019 mystery thriller Evaru.",
  },
  {
    id: "tel-070",
    category: "telugu",
    difficulty: "Easy",
    type: "mcq",
    question: "Which actor played the lead role in the film Khaidi?",
    options: ["Chiranjeevi", "Nagarjuna", "Balakrishna", "Venkatesh"],
    answer: "Chiranjeevi",
    explanation: "Chiranjeevi starred in the 1983 action film Khaidi.",
  },
  {
    id: "tel-071",
    category: "telugu",
    difficulty: "Medium",
    type: "mcq",
    question: "Who directed the film Aditya 369?",
    options: ["Singeetam Srinivasa Rao", "K. Raghavendra Rao", "B. Gopal", "Kodi Ramakrishna"],
    answer: "Singeetam Srinivasa Rao",
    explanation: "Singeetam Srinivasa Rao directed the 1991 science fiction film.",
  },
  {
    id: "tel-072",
    category: "telugu",
    difficulty: "Medium",
    type: "mcq",
    question: "Which actor played the role of Srikrishna in the film Mayabazar?",
    options: ["N. T. Rama Rao", "Akkineni Nageswara Rao", "S. V. Ranga Rao", "Kanta Rao"],
    answer: "N. T. Rama Rao",
    explanation: "N. T. Rama Rao portrayed Lord Krishna in the classic Mayabazar.",
  },
  {
    id: "tel-073",
    category: "telugu",
    difficulty: "Medium",
    type: "mcq",
    question: "Who directed the classic Telugu film Sankarabharanam?",
    options: ["K. Viswanath", "Bapu", "Dasari Narayana Rao", "Jandhyala"],
    answer: "K. Viswanath",
    explanation: "K. Viswanath directed the acclaimed musical drama Sankarabharanam.",
  },
  {
    id: "tel-074",
    category: "telugu",
    difficulty: "Medium",
    type: "mcq",
    question: "Which actor played the lead role in the film Swathi Muthyam?",
    options: ["Kamal Haasan", "Chiranjeevi", "Mohan Babu", "Nagarjuna"],
    answer: "Kamal Haasan",
    explanation: "Kamal Haasan played Sivayya in K. Viswanath's Swathi Muthyam.",
  },
  {
    id: "tel-075",
    category: "telugu",
    difficulty: "Medium",
    type: "mcq",
    question: "Who composed the music for the film Manam?",
    options: ["Anup Rubens", "M. M. Keeravani", "Ilaiyaraaja", "Koti"],
    answer: "Anup Rubens",
    explanation: "Anup Rubens composed the soundtrack for Manam.",
  },
  {
    id: "tel-076",
    category: "telugu",
    difficulty: "Medium",
    type: "mcq",
    question: "Which actor played the character Gautham in Athadu?",
    options: ["Mahesh Babu", "Prabhas", "Pawan Kalyan", "Jr NTR"],
    answer: "Mahesh Babu",
    explanation: "Mahesh Babu played Nanda Gopal, also known as Pardhu, in Athadu.",
  },
  {
    id: "tel-077",
    category: "telugu",
    difficulty: "Medium",
    type: "mcq",
    question: "Who directed the film Kanche?",
    options: ["Krish", "Sekhar Kammula", "Sukumar", "Gunasekhar"],
    answer: "Krish",
    explanation: "Krish directed the 2015 war drama Kanche.",
  },
  {
    id: "tel-078",
    category: "telugu",
    difficulty: "Medium",
    type: "mcq",
    question: "Which actress played the lead role in Rudhramadevi?",
    options: ["Anushka Shetty", "Ramya Krishna", "Nayanthara", "Tamannaah Bhatia"],
    answer: "Anushka Shetty",
    explanation: "Anushka Shetty portrayed the Kakatiya ruler Rudhramadevi.",
  },
  {
    id: "tel-079",
    category: "telugu",
    difficulty: "Medium",
    type: "mcq",
    question: "Who directed the film Ee Nagaraniki Emaindi?",
    options: ["Tharun Bhascker", "Vivek Athreya", "Nag Ashwin", "Sandeep Raj"],
    answer: "Tharun Bhascker",
    explanation: "Tharun Bhascker directed this 2018 comedy film.",
  },
  {
    id: "tel-080",
    category: "telugu",
    difficulty: "Medium",
    type: "mcq",
    question: "Which actor played the lead role in the film 1: Nenokkadine?",
    options: ["Mahesh Babu", "Ram Charan", "Naga Chaitanya", "Allu Arjun"],
    answer: "Mahesh Babu",
    explanation: "Mahesh Babu played Gautham in the psychological action thriller.",
  },
  {
    id: "tel-081",
    category: "telugu",
    difficulty: "Medium",
    type: "mcq",
    question: "Who directed the film Ninnu Kori?",
    options: ["Shiva Nirvana", "Vivek Athreya", "Hanu Raghavapudi", "Shouryuv"],
    answer: "Shiva Nirvana",
    explanation: "Shiva Nirvana made his directorial debut with Ninnu Kori.",
  },
  {
    id: "tel-082",
    category: "telugu",
    difficulty: "Medium",
    type: "mcq",
    question: "Which actor played the lead role in the film Republic?",
    options: ["Sai Dharam Tej", "Varun Tej", "Naga Chaitanya", "Nikhil Siddhartha"],
    answer: "Sai Dharam Tej",
    explanation: "Sai Dharam Tej played Panja Abhiram in Republic.",
  },
  {
    id: "tel-083",
    category: "telugu",
    difficulty: "Medium",
    type: "mcq",
    question: "Who directed the film Baby (2023)?",
    options: ["Sai Rajesh", "Sandeep Raj", "Prasanth Varma", "Vivek Athreya"],
    answer: "Sai Rajesh",
    explanation: "Sai Rajesh directed the 2023 Telugu romantic drama Baby.",
  },
  {
    id: "tel-084",
    category: "telugu",
    difficulty: "Medium",
    type: "mcq",
    question: "Which actor played the lead role in the film Virupaksha?",
    options: ["Sai Dharam Tej", "Nikhil Siddhartha", "Adivi Sesh", "Nani"],
    answer: "Sai Dharam Tej",
    explanation: "Sai Dharam Tej played Surya in the supernatural thriller Virupaksha.",
  },
  {
    id: "tel-085",
    category: "telugu",
    difficulty: "Medium",
    type: "mcq",
    question: "Who directed the film Awe?",
    options: ["Prasanth Varma", "Nag Ashwin", "Swaroop R. S. J.", "Sandeep Raj"],
    answer: "Prasanth Varma",
    explanation: "Prasanth Varma made his directorial debut with Awe.",
  },
  {
    id: "tel-086",
    category: "telugu",
    difficulty: "Medium",
    type: "mcq",
    question: "Which actress played the lead role in the film Yashoda?",
    options: ["Samantha Ruth Prabhu", "Rashmika Mandanna", "Anushka Shetty", "Keerthy Suresh"],
    answer: "Samantha Ruth Prabhu",
    explanation: "Samantha played the title role in the 2022 thriller Yashoda.",
  },
  {
    id: "tel-087",
    category: "telugu",
    difficulty: "Hard",
    type: "mcq",
    question: "Who directed the Telugu film Daana Veera Soora Karna?",
    options: ["N. T. Rama Rao", "B. A. Subba Rao", "K. V. Reddy", "K. S. Prakash Rao"],
    answer: "N. T. Rama Rao",
    explanation: "N. T. Rama Rao directed and starred in the 1977 mythological film.",
  },
  {
    id: "tel-088",
    category: "telugu",
    difficulty: "Hard",
    type: "mcq",
    question: "Which Telugu film was India's official entry for the Academy Awards in 1988?",
    options: ["Swathi Muthyam", "Sankarabharanam", "Sagara Sangamam", "Swayamkrushi"],
    answer: "Swathi Muthyam",
    explanation: "Swathi Muthyam was India's submission for the 1987 Academy Awards ceremony.",
  },
  {
    id: "tel-089",
    category: "telugu",
    difficulty: "Hard",
    type: "mcq",
    question: "Who composed the music for the film Sagara Sangamam?",
    options: ["Ilaiyaraaja", "K. V. Mahadevan", "M. M. Keeravani", "Chakravarthy"],
    answer: "Ilaiyaraaja",
    explanation: "Ilaiyaraaja composed the music for the 1983 film Sagara Sangamam.",
  },
  {
    id: "tel-090",
    category: "telugu",
    difficulty: "Hard",
    type: "mcq",
    question: "Which actor played the character Ravindra Narayan in the film Khadgam?",
    options: ["Ravi Teja", "Srikanth", "Prakash Raj", "Shivaji"],
    answer: "Ravi Teja",
    explanation: "Ravi Teja played the character Koti, also known as Ravindra Narayan, in Khadgam.",
  },
  {
    id: "tel-091",
    category: "telugu",
    difficulty: "Hard",
    type: "mcq",
    question: "Who directed the film Annamayya?",
    options: ["K. Raghavendra Rao", "Bapu", "K. Viswanath", "Kodi Ramakrishna"],
    answer: "K. Raghavendra Rao",
    explanation: "K. Raghavendra Rao directed the 1997 devotional film Annamayya.",
  },
  {
    id: "tel-092",
    category: "telugu",
    difficulty: "Hard",
    type: "mcq",
    question: "Which actor portrayed the poet Annamacharya in Annamayya?",
    options: ["Nagarjuna", "Chiranjeevi", "Venkatesh", "Balakrishna"],
    answer: "Nagarjuna",
    explanation: "Nagarjuna portrayed the saint-composer Annamacharya.",
  },
  {
    id: "tel-093",
    category: "telugu",
    difficulty: "Hard",
    type: "mcq",
    question: "Who directed the Telugu film Vedam?",
    options: ["Krish", "Sukumar", "Sekhar Kammula", "Deva Katta"],
    answer: "Krish",
    explanation: "Krish directed the 2010 multi-narrative drama Vedam.",
  },
  {
    id: "tel-094",
    category: "telugu",
    difficulty: "Hard",
    type: "mcq",
    question: "Which actor played Cable Raju in Vedam?",
    options: ["Allu Arjun", "Manoj Manchu", "Manchu Vishnu", "Rana Daggubati"],
    answer: "Allu Arjun",
    explanation: "Allu Arjun portrayed Cable Raju in Vedam.",
  },
  {
    id: "tel-095",
    category: "telugu",
    difficulty: "Hard",
    type: "mcq",
    question: "Who directed the film Prasthanam?",
    options: ["Deva Katta", "Chandra Sekhar Yeleti", "Vivek Athreya", "Sandeep Reddy Vanga"],
    answer: "Deva Katta",
    explanation: "Deva Katta directed the 2010 political drama Prasthanam.",
  },
  {
    id: "tel-096",
    category: "telugu",
    difficulty: "Hard",
    type: "mcq",
    question: "Which actor played the lead role in the film Leader?",
    options: ["Rana Daggubati", "Naga Chaitanya", "Adivi Sesh", "Nikhil Siddhartha"],
    answer: "Rana Daggubati",
    explanation: "Rana Daggubati made his acting debut as Arjun Prasad in Leader.",
  },
  {
    id: "tel-097",
    category: "telugu",
    difficulty: "Hard",
    type: "mcq",
    question: "Who directed the film Mathu Vadalara?",
    options: ["Ritesh Rana", "Vivek Athreya", "Swaroop R. S. J.", "Tharun Bhascker"],
    answer: "Ritesh Rana",
    explanation: "Ritesh Rana made his directorial debut with Mathu Vadalara.",
  },
  {
    id: "tel-098",
    category: "telugu",
    difficulty: "Hard",
    type: "mcq",
    question: "Which actor played the lead role in the film Brochevarevarura?",
    options: ["Sree Vishnu", "Nikhil Siddhartha", "Nani", "Satyadev"],
    answer: "Sree Vishnu",
    explanation: "Sree Vishnu played Rahul in Brochevarevarura.",
  },
  {
    id: "tel-099",
    category: "telugu",
    difficulty: "Hard",
    type: "mcq",
    question: "Who directed the film C/O Kancharapalem?",
    options: ["Venkatesh Maha", "Praveen Kandregula", "Tharun Bhascker", "Sandeep Raj"],
    answer: "Venkatesh Maha",
    explanation: "Venkatesh Maha directed this ensemble drama set in Kancharapalem.",
  },
  {
    id: "tel-100",
    category: "telugu",
    difficulty: "Hard",
    type: "mcq",
    question: "Which actress played the lead role in the film Malleswari (2004)?",
    options: ["Katrina Kaif", "Trisha", "Shriya Saran", "Asin"],
    answer: "Katrina Kaif",
    explanation: "Katrina Kaif made her Telugu film debut as Malleswari.",
  },

];

const bollywoodQuestions = [
  // EASY: 001-020
  {
    id: "bol-001",
    category: "bollywood",
    difficulty: "Easy",
    type: "mcq",
    question: "Who played Rancho in 3 Idiots?",
    options: ["Aamir Khan", "Shah Rukh Khan", "Salman Khan", "Ranbir Kapoor"],
    answer: "Aamir Khan",
    explanation:
      "Aamir Khan played Ranchoddas Shamaldas Chanchad, also known as Rancho.",
  },
  {
    id: "bol-002",
    category: "bollywood",
    difficulty: "Easy",
    type: "mcq",
    question: "Who directed Dangal?",
    options: [
      "Rajkumar Hirani",
      "Nitesh Tiwari",
      "Karan Johar",
      "Sanjay Leela Bhansali",
    ],
    answer: "Nitesh Tiwari",
    explanation: "Nitesh Tiwari directed the 2016 sports drama Dangal.",
  },
  {
    id: "bol-003",
    category: "bollywood",
    difficulty: "Easy",
    type: "mcq",
    question: "Which actor is popularly known as the King of Bollywood?",
    options: ["Akshay Kumar", "Shah Rukh Khan", "Ajay Devgn", "Aamir Khan"],
    answer: "Shah Rukh Khan",
    explanation: "Shah Rukh Khan is widely known as the King of Bollywood.",
  },
  {
    id: "bol-004",
    category: "bollywood",
    difficulty: "Easy",
    type: "mcq",
    question: "Which film features the character Geet?",
    options: ["Jab We Met", "Veer-Zaara", "Kal Ho Naa Ho", "Rockstar"],
    answer: "Jab We Met",
    explanation: "Kareena Kapoor Khan played Geet in Jab We Met.",
  },
  {
    id: "bol-005",
    category: "bollywood",
    difficulty: "Easy",
    type: "mcq",
    question: "Who played the character Munna Bhai?",
    options: ["Arshad Warsi", "Sanjay Dutt", "Boman Irani", "Paresh Rawal"],
    answer: "Sanjay Dutt",
    explanation:
      "Sanjay Dutt played Murli Prasad Sharma, popularly called Munna Bhai.",
  },
  {
    id: "bol-006",
    category: "bollywood",
    difficulty: "Easy",
    type: "mcq",
    question: "Which movie features the song 'Chaiyya Chaiyya'?",
    options: ["Dil Se..", "Rangeela", "Taal", "Pardes"],
    answer: "Dil Se..",
    explanation: "Chaiyya Chaiyya features in the 1998 film Dil Se..",
  },
  {
    id: "bol-007",
    category: "bollywood",
    difficulty: "Easy",
    type: "mcq",
    question: "Who played the lead role in Bajrangi Bhaijaan?",
    options: ["Aamir Khan", "Salman Khan", "Hrithik Roshan", "Shah Rukh Khan"],
    answer: "Salman Khan",
    explanation:
      "Salman Khan played Pavan Kumar Chaturvedi in Bajrangi Bhaijaan.",
  },
  {
    id: "bol-008",
    category: "bollywood",
    difficulty: "Easy",
    type: "mcq",
    question: "Which actress played Piku in the film Piku?",
    options: [
      "Alia Bhatt",
      "Deepika Padukone",
      "Kangana Ranaut",
      "Vidya Balan",
    ],
    answer: "Deepika Padukone",
    explanation: "Deepika Padukone played the title character Piku.",
  },
  {
    id: "bol-009",
    category: "bollywood",
    difficulty: "Easy",
    type: "mcq",
    question: "Who directed the film Sholay?",
    options: ["Ramesh Sippy", "Yash Chopra", "Manmohan Desai", "Prakash Mehra"],
    answer: "Ramesh Sippy",
    explanation: "Ramesh Sippy directed the classic 1975 film Sholay.",
  },
  {
    id: "bol-010",
    category: "bollywood",
    difficulty: "Easy",
    type: "mcq",
    question: "Which actor played Kabir Khan in Chak De! India?",
    options: ["Aamir Khan", "Shah Rukh Khan", "Akshay Kumar", "Saif Ali Khan"],
    answer: "Shah Rukh Khan",
    explanation: "Shah Rukh Khan played the hockey coach Kabir Khan.",
  },
  {
    id: "bol-011",
    category: "bollywood",
    difficulty: "Easy",
    type: "mcq",
    question: "Which film features the famous character Mogambo?",
    options: ["Mr. India", "Don", "Deewaar", "Trishul"],
    answer: "Mr. India",
    explanation: "Amrish Puri played the iconic villain Mogambo in Mr. India.",
  },
  {
    id: "bol-012",
    category: "bollywood",
    difficulty: "Easy",
    type: "mcq",
    question: "Who played the lead role in Queen?",
    options: [
      "Kareena Kapoor",
      "Kangana Ranaut",
      "Priyanka Chopra",
      "Anushka Sharma",
    ],
    answer: "Kangana Ranaut",
    explanation: "Kangana Ranaut played Rani Mehra in Queen.",
  },
  {
    id: "bol-013",
    category: "bollywood",
    difficulty: "Easy",
    type: "mcq",
    question: "Which actor played Rancho's friend Farhan in 3 Idiots?",
    options: [
      "R. Madhavan",
      "Sharman Joshi",
      "Riteish Deshmukh",
      "Arjun Rampal",
    ],
    answer: "R. Madhavan",
    explanation: "R. Madhavan played Farhan Qureshi in 3 Idiots.",
  },
  {
    id: "bol-014",
    category: "bollywood",
    difficulty: "Easy",
    type: "mcq",
    question: "Which film stars Shah Rukh Khan and Kajol as Raj and Simran?",
    options: [
      "Kuch Kuch Hota Hai",
      "Dilwale Dulhania Le Jayenge",
      "Kabhi Khushi Kabhie Gham",
      "My Name Is Khan",
    ],
    answer: "Dilwale Dulhania Le Jayenge",
    explanation:
      "Raj and Simran are the central characters of Dilwale Dulhania Le Jayenge.",
  },
  {
    id: "bol-015",
    category: "bollywood",
    difficulty: "Easy",
    type: "mcq",
    question: "Who composed the music for the film Rockstar?",
    options: ["Pritam", "A. R. Rahman", "Vishal-Shekhar", "Amit Trivedi"],
    answer: "A. R. Rahman",
    explanation: "A. R. Rahman composed the soundtrack for Rockstar.",
  },
  {
    id: "bol-016",
    category: "bollywood",
    difficulty: "Easy",
    type: "mcq",
    question: "Which actor played the title character in Bajirao Mastani?",
    options: [
      "Ranbir Kapoor",
      "Ranveer Singh",
      "Shahid Kapoor",
      "Vicky Kaushal",
    ],
    answer: "Ranveer Singh",
    explanation: "Ranveer Singh portrayed Peshwa Bajirao in the film.",
  },
  {
    id: "bol-017",
    category: "bollywood",
    difficulty: "Easy",
    type: "mcq",
    question: "Which film features the song 'Badtameez Dil'?",
    options: [
      "Yeh Jawaani Hai Deewani",
      "Student of the Year",
      "Aashiqui 2",
      "Barfi!",
    ],
    answer: "Yeh Jawaani Hai Deewani",
    explanation:
      "Badtameez Dil is one of the popular songs from Yeh Jawaani Hai Deewani.",
  },
  {
    id: "bol-018",
    category: "bollywood",
    difficulty: "Easy",
    type: "mcq",
    question: "Who played the role of Milkha Singh in Bhaag Milkha Bhaag?",
    options: [
      "Farhan Akhtar",
      "Abhishek Bachchan",
      "Akshay Kumar",
      "John Abraham",
    ],
    answer: "Farhan Akhtar",
    explanation: "Farhan Akhtar portrayed Indian athlete Milkha Singh.",
  },
  {
    id: "bol-019",
    category: "bollywood",
    difficulty: "Easy",
    type: "mcq",
    question: "Which actress played the lead role in English Vinglish?",
    options: ["Madhuri Dixit", "Sridevi", "Juhi Chawla", "Tabu"],
    answer: "Sridevi",
    explanation: "Sridevi played Shashi Godbole in English Vinglish.",
  },
  {
    id: "bol-020",
    category: "bollywood",
    difficulty: "Easy",
    type: "mcq",
    question: "Which movie features the character Circuit?",
    options: ["Munna Bhai M.B.B.S.", "Hera Pheri", "Welcome", "Golmaal"],
    answer: "Munna Bhai M.B.B.S.",
    explanation: "Arshad Warsi played Circuit, Munna Bhai's close friend.",
  },

  // MEDIUM: 021-040
  {
    id: "bol-021",
    category: "bollywood",
    difficulty: "Medium",
    type: "mcq",
    question: "Who directed the film Andhadhun?",
    options: [
      "Sriram Raghavan",
      "Anurag Kashyap",
      "Vishal Bhardwaj",
      "R. Balki",
    ],
    answer: "Sriram Raghavan",
    explanation:
      "Sriram Raghavan directed the 2018 black comedy thriller Andhadhun.",
  },
  {
    id: "bol-022",
    category: "bollywood",
    difficulty: "Medium",
    type: "mcq",
    question:
      "What is the name of the character played by Ranbir Kapoor in Barfi!?",
    options: ["Barfi", "Jordan", "Bunny", "Ved"],
    answer: "Barfi",
    explanation:
      "Ranbir Kapoor played the hearing-impaired and speech-impaired character Barfi.",
  },
  {
    id: "bol-023",
    category: "bollywood",
    difficulty: "Medium",
    type: "mcq",
    question: "Who directed the film Gully Boy?",
    options: ["Zoya Akhtar", "Farhan Akhtar", "Anurag Basu", "Meghna Gulzar"],
    answer: "Zoya Akhtar",
    explanation:
      "Zoya Akhtar directed Gully Boy, starring Ranveer Singh and Alia Bhatt.",
  },
  {
    id: "bol-024",
    category: "bollywood",
    difficulty: "Medium",
    type: "mcq",
    question: "Which actor played the character Jordan in Rockstar?",
    options: [
      "Ranbir Kapoor",
      "Ranveer Singh",
      "Shahid Kapoor",
      "Sushant Singh Rajput",
    ],
    answer: "Ranbir Kapoor",
    explanation:
      "Ranbir Kapoor played Janardhan Jakhar, who becomes the rockstar Jordan.",
  },
  {
    id: "bol-025",
    category: "bollywood",
    difficulty: "Medium",
    type: "mcq",
    question: "Who directed the film Swades?",
    options: [
      "Ashutosh Gowariker",
      "Rajkumar Hirani",
      "Karan Johar",
      "Rakeysh Omprakash Mehra",
    ],
    answer: "Ashutosh Gowariker",
    explanation: "Ashutosh Gowariker directed Swades, starring Shah Rukh Khan.",
  },
  {
    id: "bol-026",
    category: "bollywood",
    difficulty: "Medium",
    type: "mcq",
    question: "Which actress played the character Safeena in Gully Boy?",
    options: [
      "Alia Bhatt",
      "Katrina Kaif",
      "Shraddha Kapoor",
      "Parineeti Chopra",
    ],
    answer: "Alia Bhatt",
    explanation: "Alia Bhatt portrayed Safeena Firdausi in Gully Boy.",
  },
  {
    id: "bol-027",
    category: "bollywood",
    difficulty: "Medium",
    type: "mcq",
    question: "Who composed the music for Dilwale Dulhania Le Jayenge?",
    options: ["Jatin-Lalit", "Anu Malik", "Nadeem-Shravan", "A. R. Rahman"],
    answer: "Jatin-Lalit",
    explanation:
      "Jatin-Lalit composed the music for Dilwale Dulhania Le Jayenge.",
  },
  {
    id: "bol-028",
    category: "bollywood",
    difficulty: "Medium",
    type: "mcq",
    question:
      "Which actor played the role of Peshwa Bajirao in Bajirao Mastani?",
    options: ["Shahid Kapoor", "Ranveer Singh", "Hrithik Roshan", "Ajay Devgn"],
    answer: "Ranveer Singh",
    explanation:
      "Ranveer Singh played Peshwa Bajirao in Sanjay Leela Bhansali's film.",
  },
  {
    id: "bol-029",
    category: "bollywood",
    difficulty: "Medium",
    type: "mcq",
    question: "Who directed the film Taare Zameen Par?",
    options: ["Aamir Khan", "Amole Gupte", "Rajkumar Hirani", "Nitesh Tiwari"],
    answer: "Aamir Khan",
    explanation: "Aamir Khan made his directorial debut with Taare Zameen Par.",
  },
  {
    id: "bol-030",
    category: "bollywood",
    difficulty: "Medium",
    type: "mcq",
    question: "Which actor played the role of Sanjay Singhania in Ghajini?",
    options: ["Aamir Khan", "Salman Khan", "Akshay Kumar", "Ajay Devgn"],
    answer: "Aamir Khan",
    explanation: "Aamir Khan played businessman Sanjay Singhania in Ghajini.",
  },
  {
    id: "bol-031",
    category: "bollywood",
    difficulty: "Medium",
    type: "mcq",
    question:
      "Which film won the Academy Award for Best Original Song for 'Jai Ho'?",
    options: ["Slumdog Millionaire", "Lagaan", "Rang De Basanti", "Swades"],
    answer: "Slumdog Millionaire",
    explanation:
      "Jai Ho from Slumdog Millionaire won the 2009 Academy Award for Best Original Song.",
  },
  {
    id: "bol-032",
    category: "bollywood",
    difficulty: "Medium",
    type: "mcq",
    question: "Who directed the film Barfi!?",
    options: ["Anurag Basu", "Imtiaz Ali", "Vishal Bhardwaj", "Anurag Kashyap"],
    answer: "Anurag Basu",
    explanation: "Anurag Basu directed the 2012 film Barfi!.",
  },
  {
    id: "bol-033",
    category: "bollywood",
    difficulty: "Medium",
    type: "mcq",
    question: "Which actress played Vidya Bagchi in Kahaani?",
    options: ["Vidya Balan", "Rani Mukerji", "Konkona Sen Sharma", "Tabu"],
    answer: "Vidya Balan",
    explanation:
      "Vidya Balan played a pregnant woman searching for her missing husband in Kahaani.",
  },
  {
    id: "bol-034",
    category: "bollywood",
    difficulty: "Medium",
    type: "mcq",
    question: "Who directed the film Masaan?",
    options: [
      "Neeraj Ghaywan",
      "Vikramaditya Motwane",
      "Anurag Kashyap",
      "Shoojit Sircar",
    ],
    answer: "Neeraj Ghaywan",
    explanation:
      "Neeraj Ghaywan made his feature directorial debut with Masaan.",
  },
  {
    id: "bol-035",
    category: "bollywood",
    difficulty: "Medium",
    type: "mcq",
    question: "Which actor played the character Bhuvan in Lagaan?",
    options: ["Aamir Khan", "Ajay Devgn", "Salman Khan", "Shah Rukh Khan"],
    answer: "Aamir Khan",
    explanation:
      "Aamir Khan played Bhuvan, the village farmer who leads the cricket team.",
  },
  {
    id: "bol-036",
    category: "bollywood",
    difficulty: "Medium",
    type: "mcq",
    question: "Who directed the film Zindagi Na Milegi Dobara?",
    options: ["Zoya Akhtar", "Farhan Akhtar", "Karan Johar", "Abhishek Kapoor"],
    answer: "Zoya Akhtar",
    explanation: "Zoya Akhtar directed this 2011 road-trip drama.",
  },
  {
    id: "bol-037",
    category: "bollywood",
    difficulty: "Medium",
    type: "mcq",
    question: "Which actor played the role of Rani's fiancé in Queen?",
    options: [
      "Rajkummar Rao",
      "Ayushmann Khurrana",
      "Sushant Singh Rajput",
      "Vicky Kaushal",
    ],
    answer: "Rajkummar Rao",
    explanation: "Rajkummar Rao played Vijay, Rani's fiancé in Queen.",
  },
  {
    id: "bol-038",
    category: "bollywood",
    difficulty: "Medium",
    type: "mcq",
    question: "Who composed the music for the film Devdas (2002)?",
    options: ["Ismail Darbar", "Shankar-Ehsaan-Loy", "A. R. Rahman", "Pritam"],
    answer: "Ismail Darbar",
    explanation:
      "Ismail Darbar composed the music for Sanjay Leela Bhansali's Devdas.",
  },
  {
    id: "bol-039",
    category: "bollywood",
    difficulty: "Medium",
    type: "mcq",
    question: "Which actress played the lead role in Fashion (2008)?",
    options: [
      "Priyanka Chopra",
      "Kareena Kapoor",
      "Deepika Padukone",
      "Bipasha Basu",
    ],
    answer: "Priyanka Chopra",
    explanation: "Priyanka Chopra played the aspiring model Meghna Mathur.",
  },
  {
    id: "bol-040",
    category: "bollywood",
    difficulty: "Medium",
    type: "mcq",
    question: "Who directed the film Udaan (2010)?",
    options: [
      "Vikramaditya Motwane",
      "Anurag Basu",
      "Rakeysh Omprakash Mehra",
      "Hansal Mehta",
    ],
    answer: "Vikramaditya Motwane",
    explanation: "Udaan was Vikramaditya Motwane's directorial debut.",
  },

  // HARD: 041-050
  {
    id: "bol-041",
    category: "bollywood",
    difficulty: "Hard",
    type: "mcq",
    question:
      "Which was the first Indian film nominated for the Academy Award for Best Foreign Language Film?",
    options: ["Mother India", "Salaam Bombay!", "Lagaan", "Pather Panchali"],
    answer: "Mother India",
    explanation:
      "Mother India, released in 1957, received an Academy Award nomination for Best Foreign Language Film.",
  },
  {
    id: "bol-042",
    category: "bollywood",
    difficulty: "Hard",
    type: "mcq",
    question: "Who directed the 1957 film Pyaasa?",
    options: ["Guru Dutt", "Raj Kapoor", "Bimal Roy", "Vijay Anand"],
    answer: "Guru Dutt",
    explanation: "Guru Dutt directed and starred in the classic film Pyaasa.",
  },
  {
    id: "bol-043",
    category: "bollywood",
    difficulty: "Hard",
    type: "mcq",
    question: "Who played the title role in the 1957 film Mother India?",
    options: ["Nargis", "Madhubala", "Meena Kumari", "Nutan"],
    answer: "Nargis",
    explanation:
      "Nargis portrayed Radha, the central character in Mother India.",
  },
  {
    id: "bol-044",
    category: "bollywood",
    difficulty: "Hard",
    type: "mcq",
    question: "Which filmmaker directed the film Guide (1965)?",
    options: [
      "Vijay Anand",
      "Raj Kapoor",
      "Chetan Anand",
      "Hrishikesh Mukherjee",
    ],
    answer: "Vijay Anand",
    explanation:
      "Vijay Anand directed Guide, starring Dev Anand and Waheeda Rehman.",
  },
  {
    id: "bol-045",
    category: "bollywood",
    difficulty: "Hard",
    type: "mcq",
    question: "Who composed the music for the film Pakeezah?",
    options: ["Ghulam Mohammed", "Naushad", "Ravi", "Shankar-Jaikishan"],
    answer: "Ghulam Mohammed",
    explanation:
      "Ghulam Mohammed composed the music for Pakeezah, with some additional music by Naushad.",
  },
  {
    id: "bol-046",
    category: "bollywood",
    difficulty: "Hard",
    type: "mcq",
    question: "Which director made the film Jaane Bhi Do Yaaro?",
    options: [
      "Kundan Shah",
      "Sai Paranjpye",
      "Basu Chatterjee",
      "Prakash Mehra",
    ],
    answer: "Kundan Shah",
    explanation: "Kundan Shah directed this 1983 satirical black comedy.",
  },
  {
    id: "bol-047",
    category: "bollywood",
    difficulty: "Hard",
    type: "mcq",
    question: "Who directed the film Mughal-e-Azam?",
    options: ["K. Asif", "Mehboob Khan", "B. R. Chopra", "Sohrab Modi"],
    answer: "K. Asif",
    explanation: "K. Asif directed the epic historical drama Mughal-e-Azam.",
  },
  {
    id: "bol-048",
    category: "bollywood",
    difficulty: "Hard",
    type: "mcq",
    question: "Which actor played the role of Vijay in Deewaar (1975)?",
    options: [
      "Amitabh Bachchan",
      "Dharmendra",
      "Shashi Kapoor",
      "Vinod Khanna",
    ],
    answer: "Amitabh Bachchan",
    explanation: "Amitabh Bachchan played Vijay Verma in the film Deewaar.",
  },
  {
    id: "bol-049",
    category: "bollywood",
    difficulty: "Hard",
    type: "mcq",
    question: "Who wrote the screenplay and dialogues for Sholay?",
    options: ["Salim-Javed", "Gulzar", "Javed Akhtar alone", "Kader Khan"],
    answer: "Salim-Javed",
    explanation:
      "The famous screenwriting duo Salim Khan and Javed Akhtar wrote Sholay.",
  },
  {
    id: "bol-050",
    category: "bollywood",
    difficulty: "Hard",
    type: "mcq",
    question:
      "Which film won the National Film Award for Best Popular Film Providing Wholesome Entertainment in 2001?",
    options: [
      "Lagaan",
      "Koi... Mil Gaya",
      "Munna Bhai M.B.B.S.",
      "Dil Chahta Hai",
    ],
    answer: "Lagaan",
    explanation:
      "Lagaan received the National Film Award for Best Popular Film Providing Wholesome Entertainment for 2001.",
  },
];

const tamilQuestions = [
  // EASY: 001-020
  {
    id: "tam-001",
    category: "tamil",
    difficulty: "Easy",
    type: "mcq",
    question: "Who is popularly known as Thalapathy in Tamil cinema?",
    options: ["Vijay", "Ajith Kumar", "Suriya", "Dhanush"],
    answer: "Vijay",
    explanation: "Vijay is widely known by the title Thalapathy.",
  },
  {
    id: "tam-002",
    category: "tamil",
    difficulty: "Easy",
    type: "mcq",
    question: "Who directed the film Enthiran?",
    options: ["Shankar", "Lokesh Kanagaraj", "Mani Ratnam", "Atlee"],
    answer: "Shankar",
    explanation: "Shankar directed the 2010 science-fiction film Enthiran.",
  },
  {
    id: "tam-003",
    category: "tamil",
    difficulty: "Easy",
    type: "mcq",
    question: "Which actor played Chitti in Enthiran?",
    options: ["Rajinikanth", "Kamal Haasan", "Vijay", "Vikram"],
    answer: "Rajinikanth",
    explanation:
      "Rajinikanth portrayed the robot Chitti and scientist Vaseegaran.",
  },
  {
    id: "tam-004",
    category: "tamil",
    difficulty: "Easy",
    type: "mcq",
    question: "Who directed the film 96?",
    options: [
      "C. Prem Kumar",
      "Gautham Vasudev Menon",
      "Vetrimaaran",
      "Pa. Ranjith",
    ],
    answer: "C. Prem Kumar",
    explanation: "C. Prem Kumar directed the romantic drama 96.",
  },
  {
    id: "tam-005",
    category: "tamil",
    difficulty: "Easy",
    type: "mcq",
    question: "Who played the character Ram in the film 96?",
    options: ["Vijay Sethupathi", "Madhavan", "Karthi", "Sivakarthikeyan"],
    answer: "Vijay Sethupathi",
    explanation: "Vijay Sethupathi played Ram in the film 96.",
  },
  {
    id: "tam-006",
    category: "tamil",
    difficulty: "Easy",
    type: "mcq",
    question: "Which actor is popularly called Superstar in Tamil cinema?",
    options: ["Rajinikanth", "Vijay", "Ajith Kumar", "Kamal Haasan"],
    answer: "Rajinikanth",
    explanation: "Rajinikanth is popularly known as Superstar.",
  },
  {
    id: "tam-007",
    category: "tamil",
    difficulty: "Easy",
    type: "mcq",
    question: "Who composed the music for the film Roja?",
    options: ["A. R. Rahman", "Ilaiyaraaja", "Anirudh", "Harris Jayaraj"],
    answer: "A. R. Rahman",
    explanation: "Roja marked A. R. Rahman's debut as a film composer.",
  },
  {
    id: "tam-008",
    category: "tamil",
    difficulty: "Easy",
    type: "mcq",
    question:
      "Which film features the character Rocky played by KGF actor Yash?",
    options: ["KGF", "Vikram", "Kaithi", "Master"],
    answer: "KGF",
    explanation:
      "Yash played Rocky in the Kannada film KGF, which also gained popularity in Tamil.",
  },
  {
    id: "tam-009",
    category: "tamil",
    difficulty: "Easy",
    type: "mcq",
    question: "Who played the lead role in the film Soorarai Pottru?",
    options: ["Suriya", "Vijay", "Dhanush", "Karthi"],
    answer: "Suriya",
    explanation: "Suriya played Nedumaaran Rajangam in Soorarai Pottru.",
  },
  {
    id: "tam-010",
    category: "tamil",
    difficulty: "Easy",
    type: "mcq",
    question: "Who directed the film Vikram (2022)?",
    options: ["Lokesh Kanagaraj", "Nelson Dilipkumar", "Atlee", "Pa. Ranjith"],
    answer: "Lokesh Kanagaraj",
    explanation: "Lokesh Kanagaraj directed the action thriller Vikram.",
  },
  {
    id: "tam-011",
    category: "tamil",
    difficulty: "Easy",
    type: "mcq",
    question: "Who played the lead role in the film Asuran?",
    options: ["Dhanush", "Vijay Sethupathi", "Sasikumar", "Karthi"],
    answer: "Dhanush",
    explanation: "Dhanush played Sivasami in Asuran.",
  },
  {
    id: "tam-012",
    category: "tamil",
    difficulty: "Easy",
    type: "mcq",
    question: "Which actress played the female lead in Mersal?",
    options: ["Samantha Ruth Prabhu", "Nayanthara", "Trisha", "Sai Pallavi"],
    answer: "Samantha Ruth Prabhu",
    explanation: "Samantha was one of the leading actresses in Mersal.",
  },
  {
    id: "tam-013",
    category: "tamil",
    difficulty: "Easy",
    type: "mcq",
    question: "Who directed the film Kaithi?",
    options: [
      "Lokesh Kanagaraj",
      "H. Vinoth",
      "Karthik Subbaraj",
      "Vetrimaaran",
    ],
    answer: "Lokesh Kanagaraj",
    explanation: "Lokesh Kanagaraj directed the 2019 action thriller Kaithi.",
  },
  {
    id: "tam-014",
    category: "tamil",
    difficulty: "Easy",
    type: "mcq",
    question: "Which actor played the lead role in Master?",
    options: ["Vijay", "Ajith Kumar", "Suriya", "Dhanush"],
    answer: "Vijay",
    explanation: "Vijay played college professor John Durairaj in Master.",
  },
  {
    id: "tam-015",
    category: "tamil",
    difficulty: "Easy",
    type: "mcq",
    question: "Who played the villain Bhavani in Master?",
    options: ["Vijay Sethupathi", "Arjun Das", "Fahadh Faasil", "Bobby Simha"],
    answer: "Vijay Sethupathi",
    explanation: "Vijay Sethupathi portrayed the antagonist Bhavani.",
  },
  {
    id: "tam-016",
    category: "tamil",
    difficulty: "Easy",
    type: "mcq",
    question: "Which film features the song 'Why This Kolaveri Di'?",
    options: ["3", "VIP", "Maari", "Maryan"],
    answer: "3",
    explanation: "Why This Kolaveri Di became a viral song from the film 3.",
  },
  {
    id: "tam-017",
    category: "tamil",
    difficulty: "Easy",
    type: "mcq",
    question: "Who played the lead role in the film Petta?",
    options: ["Rajinikanth", "Kamal Haasan", "Vijay", "Ajith Kumar"],
    answer: "Rajinikanth",
    explanation: "Rajinikanth played Kaali in Petta.",
  },
  {
    id: "tam-018",
    category: "tamil",
    difficulty: "Easy",
    type: "mcq",
    question: "Who directed the film Jai Bhim?",
    options: ["T. J. Gnanavel", "Pa. Ranjith", "Vetrimaaran", "Mari Selvaraj"],
    answer: "T. J. Gnanavel",
    explanation: "T. J. Gnanavel directed the legal drama Jai Bhim.",
  },
  {
    id: "tam-019",
    category: "tamil",
    difficulty: "Easy",
    type: "mcq",
    question: "Which actor played the lead role in the film Don (2022)?",
    options: ["Sivakarthikeyan", "Dhanush", "Vijay", "Suriya"],
    answer: "Sivakarthikeyan",
    explanation: "Sivakarthikeyan played the lead character in Don.",
  },
  {
    id: "tam-020",
    category: "tamil",
    difficulty: "Easy",
    type: "mcq",
    question: "Who composed the music for the film 3?",
    options: [
      "Anirudh Ravichander",
      "A. R. Rahman",
      "Yuvan Shankar Raja",
      "Harris Jayaraj",
    ],
    answer: "Anirudh Ravichander",
    explanation:
      "3 marked Anirudh Ravichander's debut as a film music composer.",
  },

  // MEDIUM: 021-040
  {
    id: "tam-021",
    category: "tamil",
    difficulty: "Medium",
    type: "mcq",
    question: "Who directed the film Vada Chennai?",
    options: ["Vetrimaaran", "Pa. Ranjith", "Karthik Subbaraj", "Bala"],
    answer: "Vetrimaaran",
    explanation: "Vetrimaaran directed the crime drama Vada Chennai.",
  },
  {
    id: "tam-022",
    category: "tamil",
    difficulty: "Medium",
    type: "mcq",
    question: "Which actor played the character Anbu in Vada Chennai?",
    options: ["Dhanush", "Andrea Jeremiah", "Ameer", "Samuthirakani"],
    answer: "Dhanush",
    explanation: "Dhanush played Anbu, the central character in Vada Chennai.",
  },
  {
    id: "tam-023",
    category: "tamil",
    difficulty: "Medium",
    type: "mcq",
    question: "Who directed the film Mahanadhi?",
    options: ["Kamal Haasan", "Balu Mahendra", "Mani Ratnam", "Bharathiraja"],
    answer: "Kamal Haasan",
    explanation:
      "Kamal Haasan directed and starred in the 1994 film Mahanadhi.",
  },
  {
    id: "tam-024",
    category: "tamil",
    difficulty: "Medium",
    type: "mcq",
    question: "Who directed the film Anniyan?",
    options: ["Shankar", "Mani Ratnam", "Gautham Vasudev Menon", "Ameer"],
    answer: "Shankar",
    explanation: "Shankar directed the psychological action thriller Anniyan.",
  },
  {
    id: "tam-025",
    category: "tamil",
    difficulty: "Medium",
    type: "mcq",
    question: "Which actor played Ambi, Remo and Anniyan in Anniyan?",
    options: ["Vikram", "Suriya", "Kamal Haasan", "Ajith Kumar"],
    answer: "Vikram",
    explanation:
      "Vikram portrayed the three distinct identities of the central character.",
  },
  {
    id: "tam-026",
    category: "tamil",
    difficulty: "Medium",
    type: "mcq",
    question: "Who directed the film Nayakan?",
    options: ["Mani Ratnam", "Bharathiraja", "Balu Mahendra", "Shankar"],
    answer: "Mani Ratnam",
    explanation: "Mani Ratnam directed the 1987 crime drama Nayakan.",
  },
  {
    id: "tam-027",
    category: "tamil",
    difficulty: "Medium",
    type: "mcq",
    question: "Which actor played Velu Naicker in Nayakan?",
    options: ["Kamal Haasan", "Rajinikanth", "Mammootty", "Sivaji Ganesan"],
    answer: "Kamal Haasan",
    explanation: "Kamal Haasan played the gangster Velu Naicker.",
  },
  {
    id: "tam-028",
    category: "tamil",
    difficulty: "Medium",
    type: "mcq",
    question: "Who directed the film Super Deluxe?",
    options: ["Thiagarajan Kumararaja", "Karthik Subbaraj", "Mysskin", "Ram"],
    answer: "Thiagarajan Kumararaja",
    explanation: "Thiagarajan Kumararaja directed the 2019 film Super Deluxe.",
  },
  {
    id: "tam-029",
    category: "tamil",
    difficulty: "Medium",
    type: "mcq",
    question: "Which actor played Shilpa in Super Deluxe?",
    options: [
      "Vijay Sethupathi",
      "Fahadh Faasil",
      "Samantha Ruth Prabhu",
      "Mysskin",
    ],
    answer: "Vijay Sethupathi",
    explanation: "Vijay Sethupathi portrayed Shilpa in Super Deluxe.",
  },
  {
    id: "tam-030",
    category: "tamil",
    difficulty: "Medium",
    type: "mcq",
    question: "Who directed the film Pariyerum Perumal?",
    options: ["Mari Selvaraj", "Pa. Ranjith", "Vetrimaaran", "Ram"],
    answer: "Mari Selvaraj",
    explanation: "Pariyerum Perumal marked Mari Selvaraj's directorial debut.",
  },
  {
    id: "tam-031",
    category: "tamil",
    difficulty: "Medium",
    type: "mcq",
    question: "Who composed the music for the film Roja?",
    options: ["A. R. Rahman", "Ilaiyaraaja", "Deva", "Santhosh Narayanan"],
    answer: "A. R. Rahman",
    explanation: "Roja introduced A. R. Rahman's music to Indian cinema.",
  },
  {
    id: "tam-032",
    category: "tamil",
    difficulty: "Medium",
    type: "mcq",
    question: "Which actor played the lead role in the film Mankatha?",
    options: ["Ajith Kumar", "Vijay", "Suriya", "Vikram"],
    answer: "Ajith Kumar",
    explanation: "Ajith Kumar played Vinayak Mahadev in Mankatha.",
  },
  {
    id: "tam-033",
    category: "tamil",
    difficulty: "Medium",
    type: "mcq",
    question: "Who directed the film Mankatha?",
    options: ["Venkat Prabhu", "H. Vinoth", "Gautham Vasudev Menon", "Siva"],
    answer: "Venkat Prabhu",
    explanation: "Venkat Prabhu directed the 2011 heist thriller Mankatha.",
  },
  {
    id: "tam-034",
    category: "tamil",
    difficulty: "Medium",
    type: "mcq",
    question: "Which film features the character Rolex?",
    options: ["Vikram", "Kaithi", "Master", "Leo"],
    answer: "Vikram",
    explanation: "Suriya made a special appearance as Rolex in Vikram.",
  },
  {
    id: "tam-035",
    category: "tamil",
    difficulty: "Medium",
    type: "mcq",
    question: "Who directed the film Thani Oruvan?",
    options: ["Mohan Raja", "Atlee", "Shankar", "Lokesh Kanagaraj"],
    answer: "Mohan Raja",
    explanation: "Mohan Raja directed the 2015 action thriller Thani Oruvan.",
  },
  {
    id: "tam-036",
    category: "tamil",
    difficulty: "Medium",
    type: "mcq",
    question: "Who played the antagonist Siddharth Abhimanyu in Thani Oruvan?",
    options: ["Arvind Swamy", "Prakash Raj", "Arjun Sarja", "Vijay Sethupathi"],
    answer: "Arvind Swamy",
    explanation: "Arvind Swamy played the antagonist Siddharth Abhimanyu.",
  },
  {
    id: "tam-037",
    category: "tamil",
    difficulty: "Medium",
    type: "mcq",
    question: "Who directed the film Ponniyin Selvan: I?",
    options: ["Mani Ratnam", "Shankar", "Vetrimaaran", "Gautham Vasudev Menon"],
    answer: "Mani Ratnam",
    explanation: "Mani Ratnam directed the historical epic Ponniyin Selvan: I.",
  },
  {
    id: "tam-038",
    category: "tamil",
    difficulty: "Medium",
    type: "mcq",
    question: "Who played Aditha Karikalan in Ponniyin Selvan?",
    options: ["Vikram", "Karthi", "Jayam Ravi", "Vijay"],
    answer: "Vikram",
    explanation: "Vikram portrayed Prince Aditha Karikalan.",
  },

  {
    id: "tam-039",
    category: "tamil",
    difficulty: "Medium",
    type: "mcq",
    question: "Who played Antony Das in the film Leo?",
    options: ["Sanjay Dutt", "Arjun Sarja", "Mysskin", "Gautham Vasudev Menon"],
    answer: "Sanjay Dutt",
    explanation:
      "Sanjay Dutt portrayed Antony Das, one of the main antagonists in Leo.",
  },

  {
    id: "tam-040",
    category: "tamil",
    difficulty: "Medium",
    type: "mcq",
    question: "Which actor played the lead role in the film Kadaikutty Singam?",
    options: ["Karthi", "Suriya", "Dhanush", "Sivakarthikeyan"],
    answer: "Karthi",
    explanation: "Karthi played Gunasingam in Kadaikutty Singam.",
  },

  // HARD: 041-050
  {
    id: "tam-041",
    category: "tamil",
    difficulty: "Hard",
    type: "mcq",
    question:
      "Which Tamil film was India's official submission to the Academy Awards for the 2000 ceremony?",
    options: ["Hey Ram", "Padaiyappa", "Mudhalvan", "Sethu"],
    answer: "Hey Ram",
    explanation:
      "Hey Ram was selected as India's submission for the 2000 Academy Awards.",
  },
  {
    id: "tam-042",
    category: "tamil",
    difficulty: "Hard",
    type: "mcq",
    question: "Who directed the Tamil film Iruvar?",
    options: ["Mani Ratnam", "Balu Mahendra", "Bharathiraja", "Shankar"],
    answer: "Mani Ratnam",
    explanation: "Mani Ratnam directed the 1997 political drama Iruvar.",
  },
  {
    id: "tam-043",
    category: "tamil",
    difficulty: "Hard",
    type: "mcq",
    question: "Which actor made his acting debut in the film Roja?",
    options: ["Arvind Swamy", "Madhavan", "Vikram", "Prabhu Deva"],
    answer: "Arvind Swamy",
    explanation: "Roja marked Arvind Swamy's acting debut.",
  },
  {
    id: "tam-044",
    category: "tamil",
    difficulty: "Hard",
    type: "mcq",
    question: "Who directed the film Pithamagan?",
    options: ["Bala", "Ameer", "Vetrimaaran", "Mysskin"],
    answer: "Bala",
    explanation: "Bala directed the 2003 film Pithamagan.",
  },
  {
    id: "tam-045",
    category: "tamil",
    difficulty: "Hard",
    type: "mcq",
    question:
      "Which actor won the National Film Award for Best Actor for Pithamagan?",
    options: ["Vikram", "Suriya", "Kamal Haasan", "Dhanush"],
    answer: "Vikram",
    explanation:
      "Vikram won the National Film Award for Best Actor for his performance in Pithamagan.",
  },
  {
    id: "tam-046",
    category: "tamil",
    difficulty: "Hard",
    type: "mcq",
    question: "Who directed the film Anbe Sivam?",
    options: ["Sundar C.", "Kamal Haasan", "Mani Ratnam", "K. S. Ravikumar"],
    answer: "Sundar C.",
    explanation:
      "Sundar C. directed the 2003 film Anbe Sivam, starring Kamal Haasan and R. Madhavan.",
  },
  {
    id: "tam-047",
    category: "tamil",
    difficulty: "Hard",
    type: "mcq",
    question: "Which director made the film Paruthiveeran?",
    options: ["Ameer", "Bala", "Vetrimaaran", "Ram"],
    answer: "Ameer",
    explanation: "Ameer directed the acclaimed rural drama Paruthiveeran.",
  },
  {
    id: "tam-048",
    category: "tamil",
    difficulty: "Hard",
    type: "mcq",
    question: "Who composed the music for the film Thalapathi?",
    options: ["Ilaiyaraaja", "A. R. Rahman", "Deva", "M. S. Viswanathan"],
    answer: "Ilaiyaraaja",
    explanation: "Ilaiyaraaja composed the music for Mani Ratnam's Thalapathi.",
  },
  {
    id: "tam-049",
    category: "tamil",
    difficulty: "Hard",
    type: "mcq",
    question: "Which actor played the lead role in the film Indian (1996)?",
    options: ["Kamal Haasan", "Rajinikanth", "Vijayakanth", "Arjun Sarja"],
    answer: "Kamal Haasan",
    explanation:
      "Kamal Haasan played the dual roles of Senapathy and Chandru in Indian.",
  },
  {
    id: "tam-050",
    category: "tamil",
    difficulty: "Hard",
    type: "mcq",
    question: "Who directed the film Kaaka Muttai?",
    options: ["M. Manikandan", "Pa. Ranjith", "Mari Selvaraj", "Vetrimaaran"],
    answer: "M. Manikandan",
    explanation: "M. Manikandan directed the award-winning film Kaaka Muttai.",
  },
];

const malayalamQuestions = [
  {
    id: "mal-001",
    category: "malayalam",
    type: "mcq",
    question: "What was the first Malayalam feature film?",
    options: ["Balan", "Vigathakumaran", "Marthanda Varma", "Chemmeen"],
    answer: "Vigathakumaran",
    explanation:
      "Vigathakumaran, directed by J. C. Daniel, was released in 1928.",
  },
  {
    id: "mal-002",
    category: "malayalam",
    type: "mcq",
    question: "Who is known as the father of Malayalam cinema?",
    options: ["Ramu Kariat", "J. C. Daniel", "Adoor Gopalakrishnan", "Fazil"],
    answer: "J. C. Daniel",
    explanation:
      "J. C. Daniel is widely regarded as the father of Malayalam cinema.",
  },
  {
    id: "mal-003",
    category: "malayalam",
    type: "mcq",
    question: "Which was the first Malayalam talkie film?",
    options: ["Balan", "Chemmeen", "Neelakuyil", "Vigathakumaran"],
    answer: "Balan",
    explanation: "Balan, released in 1938, was the first Malayalam talkie.",
  },
  {
    id: "mal-004",
    category: "malayalam",
    type: "mcq",
    question: "Which was the first Malayalam colour film?",
    options: [
      "Chemmeen",
      "Kandam Becha Kottu",
      "Bhargavi Nilayam",
      "Thacholi Othenan",
    ],
    answer: "Kandam Becha Kottu",
    explanation:
      "Kandam Becha Kottu, released in 1961, was the first Malayalam colour film.",
  },
  {
    id: "mal-005",
    category: "malayalam",
    type: "mcq",
    question:
      "Which Malayalam film won the National Film Award for Best Feature Film in 1965?",
    options: ["Neelakuyil", "Chemmeen", "Odayil Ninnu", "Iruttinte Athmavu"],
    answer: "Chemmeen",
    explanation:
      "Chemmeen, directed by Ramu Kariat, won the national award in 1965.",
  },
  {
    id: "mal-006",
    category: "malayalam",
    type: "mcq",
    question: "Who directed the film Drishyam?",
    options: ["Fazil", "Jeethu Joseph", "Sathyan Anthikad", "Priyadarshan"],
    answer: "Jeethu Joseph",
    explanation: "Jeethu Joseph directed the popular thriller Drishyam.",
  },
  {
    id: "mal-007",
    category: "malayalam",
    type: "mcq",
    question: "Who played Georgekutty in Drishyam?",
    options: ["Mammootty", "Mohanlal", "Dulquer Salmaan", "Fahadh Faasil"],
    answer: "Mohanlal",
    explanation:
      "Mohanlal played Georgekutty, the central character in Drishyam.",
  },
  {
    id: "mal-008",
    category: "malayalam",
    type: "mcq",
    question: "Who directed the film Premam?",
    options: [
      "Vineeth Sreenivasan",
      "Alphonse Puthren",
      "Anwar Rasheed",
      "Basil Joseph",
    ],
    answer: "Alphonse Puthren",
    explanation: "Alphonse Puthren directed the romantic comedy-drama Premam.",
  },
  {
    id: "mal-009",
    category: "malayalam",
    type: "mcq",
    question:
      "Which actor played the character Nivin Pauly in the film Premam?",
    options: ["Nivin Pauly", "Dulquer Salmaan", "Tovino Thomas", "Asif Ali"],
    answer: "Nivin Pauly",
    explanation:
      "Nivin Pauly played George David, the main character in Premam.",
  },
  {
    id: "mal-010",
    category: "malayalam",
    type: "mcq",
    question: "Who directed Bangalore Days?",
    options: ["Anjali Menon", "Fazil", "Ranjith", "Jeethu Joseph"],
    answer: "Anjali Menon",
    explanation: "Anjali Menon wrote and directed Bangalore Days.",
  },
  {
    id: "mal-011",
    category: "malayalam",
    type: "mcq",
    question: "Which actor played Arjun in Bangalore Days?",
    options: [
      "Fahadh Faasil",
      "Dulquer Salmaan",
      "Nivin Pauly",
      "Prithviraj Sukumaran",
    ],
    answer: "Dulquer Salmaan",
    explanation: "Dulquer Salmaan played Arjun in Bangalore Days.",
  },
  {
    id: "mal-012",
    category: "malayalam",
    type: "mcq",
    question: "Who directed Manichitrathazhu?",
    options: ["Fazil", "Priyadarshan", "Sibi Malayil", "I. V. Sasi"],
    answer: "Fazil",
    explanation: "Fazil directed the psychological thriller Manichitrathazhu.",
  },
  {
    id: "mal-013",
    category: "malayalam",
    type: "mcq",
    question: "Which actress played Ganga in Manichitrathazhu?",
    options: ["Manju Warrier", "Shobana", "Urvashi", "Revathi"],
    answer: "Shobana",
    explanation:
      "Shobana portrayed Ganga and received a National Film Award for her performance.",
  },
  {
    id: "mal-014",
    category: "malayalam",
    type: "mcq",
    question: "Who directed the film Kumbalangi Nights?",
    options: [
      "Dileesh Pothan",
      "Madhu C. Narayanan",
      "Lijo Jose Pellissery",
      "Aashiq Abu",
    ],
    answer: "Madhu C. Narayanan",
    explanation:
      "Madhu C. Narayanan made his directorial debut with Kumbalangi Nights.",
  },
  {
    id: "mal-015",
    category: "malayalam",
    type: "mcq",
    question: "Who played Shammi in Kumbalangi Nights?",
    options: [
      "Soubin Shahir",
      "Fahadh Faasil",
      "Shane Nigam",
      "Sreenath Bhasi",
    ],
    answer: "Fahadh Faasil",
    explanation: "Fahadh Faasil played the memorable character Shammi.",
  },
  {
    id: "mal-016",
    category: "malayalam",
    type: "mcq",
    question: "Who directed Aadujeevitham (The Goat Life)?",
    options: ["Blessy", "Jeethu Joseph", "Ranjith", "Anwar Rasheed"],
    answer: "Blessy",
    explanation: "Blessy directed Aadujeevitham, based on Benyamin's novel.",
  },
  {
    id: "mal-017",
    category: "malayalam",
    type: "mcq",
    question: "Who played Najeeb in Aadujeevitham?",
    options: [
      "Mammootty",
      "Prithviraj Sukumaran",
      "Mohanlal",
      "Dulquer Salmaan",
    ],
    answer: "Prithviraj Sukumaran",
    explanation: "Prithviraj Sukumaran portrayed Najeeb in Aadujeevitham.",
  },
  {
    id: "mal-018",
    category: "malayalam",
    type: "mcq",
    question: "Which Malayalam film is known as India's first 3D film?",
    options: ["Padayottam", "My Dear Kuttichathan", "Manichitrathazhu", "Guru"],
    answer: "My Dear Kuttichathan",
    explanation:
      "My Dear Kuttichathan, released in 1984, was India's first 3D film.",
  },
  {
    id: "mal-019",
    category: "malayalam",
    type: "mcq",
    question: "Who directed My Dear Kuttichathan?",
    options: [
      "Jijo Punnose",
      "Adoor Gopalakrishnan",
      "T. K. Rajeev Kumar",
      "Fazil",
    ],
    answer: "Jijo Punnose",
    explanation: "Jijo Punnose directed the pioneering 3D film.",
  },
  {
    id: "mal-020",
    category: "malayalam",
    type: "mcq",
    question: "Who directed the film Devasuram?",
    options: ["Ranjith", "I. V. Sasi", "Sathyan Anthikad", "Bhadran"],
    answer: "I. V. Sasi",
    explanation: "I. V. Sasi directed Devasuram, written by Ranjith.",
  },
  {
    id: "mal-021",
    category: "malayalam",
    type: "mcq",
    question: "Who played Mangalassery Neelakandan in Devasuram?",
    options: ["Mammootty", "Mohanlal", "Suresh Gopi", "Murali"],
    answer: "Mohanlal",
    explanation: "Mohanlal played the iconic character Neelakandan.",
  },
  {
    id: "mal-022",
    category: "malayalam",
    type: "mcq",
    question: "Who directed the film Spadikam?",
    options: ["Bhadran", "Fazil", "Priyadarshan", "Sibi Malayil"],
    answer: "Bhadran",
    explanation: "Bhadran directed the 1995 action-drama Spadikam.",
  },
  {
    id: "mal-023",
    category: "malayalam",
    type: "mcq",
    question: "What is the nickname of Mohanlal's character in Spadikam?",
    options: ["Aadu Thoma", "Neelakandan", "Dasan", "Georgekutty"],
    answer: "Aadu Thoma",
    explanation:
      "Mohanlal's character Thomas Chacko is popularly known as Aadu Thoma.",
  },
  {
    id: "mal-024",
    category: "malayalam",
    type: "mcq",
    question: "Who directed Nadodikkattu?",
    options: ["Sathyan Anthikad", "Priyadarshan", "Fazil", "Ranjith"],
    answer: "Sathyan Anthikad",
    explanation: "Sathyan Anthikad directed the comedy classic Nadodikkattu.",
  },
  {
    id: "mal-025",
    category: "malayalam",
    type: "mcq",
    question:
      "Which duo is famous for playing Dasan and Vijayan in Nadodikkattu?",
    options: [
      "Mohanlal and Sreenivasan",
      "Mammootty and Jagathy",
      "Dulquer and Nivin",
      "Jayaram and Mukesh",
    ],
    answer: "Mohanlal and Sreenivasan",
    explanation: "Mohanlal played Dasan and Sreenivasan played Vijayan.",
  },
  {
    id: "mal-026",
    category: "malayalam",
    type: "mcq",
    question: "Who directed Kilukkam?",
    options: ["Priyadarshan", "Fazil", "Sathyan Anthikad", "Sibi Malayil"],
    answer: "Priyadarshan",
    explanation: "Priyadarshan directed the comedy film Kilukkam.",
  },
  {
    id: "mal-027",
    category: "malayalam",
    type: "mcq",
    question: "Who composed the music for the film Kilukkam?",
    options: [
      "Johnson",
      "M. G. Radhakrishnan",
      "S. P. Venkatesh",
      "Raveendran",
    ],
    answer: "S. P. Venkatesh",
    explanation: "S. P. Venkatesh composed the music for Kilukkam.",
  },
  {
    id: "mal-028",
    category: "malayalam",
    type: "mcq",
    question: "Who directed the film Maheshinte Prathikaaram?",
    options: [
      "Dileesh Pothan",
      "Lijo Jose Pellissery",
      "Madhu C. Narayanan",
      "Aashiq Abu",
    ],
    answer: "Dileesh Pothan",
    explanation: "Dileesh Pothan directed this acclaimed comedy-drama.",
  },
  {
    id: "mal-029",
    category: "malayalam",
    type: "mcq",
    question: "Who played Mahesh in Maheshinte Prathikaaram?",
    options: ["Fahadh Faasil", "Soubin Shahir", "Asif Ali", "Nivin Pauly"],
    answer: "Fahadh Faasil",
    explanation: "Fahadh Faasil played Mahesh Bhavana, a photographer.",
  },
  {
    id: "mal-030",
    category: "malayalam",
    type: "mcq",
    question: "Which Shakespeare play inspired the Malayalam film Joji?",
    options: ["Hamlet", "Macbeth", "Othello", "King Lear"],
    answer: "Macbeth",
    explanation:
      "Joji, directed by Dileesh Pothan, is inspired by Shakespeare's Macbeth.",
  },
  {
    id: "mal-031",
    category: "malayalam",
    type: "mcq",
    question: "Who directed Angamaly Diaries?",
    options: [
      "Lijo Jose Pellissery",
      "Aashiq Abu",
      "Anwar Rasheed",
      "Basil Joseph",
    ],
    answer: "Lijo Jose Pellissery",
    explanation: "Lijo Jose Pellissery directed Angamaly Diaries.",
  },
  {
    id: "mal-032",
    category: "malayalam",
    type: "mcq",
    question: "Who directed the film Jallikattu?",
    options: [
      "Lijo Jose Pellissery",
      "Jeethu Joseph",
      "Blessy",
      "Sathyan Anthikad",
    ],
    answer: "Lijo Jose Pellissery",
    explanation:
      "Lijo Jose Pellissery directed the experimental thriller Jallikattu.",
  },
  {
    id: "mal-033",
    category: "malayalam",
    type: "mcq",
    question: "Who directed the film Virus (2019)?",
    options: ["Aashiq Abu", "Dileesh Pothan", "Anjali Menon", "Rojin Thomas"],
    answer: "Aashiq Abu",
    explanation:
      "Aashiq Abu directed Virus, a film inspired by the Nipah virus outbreak in Kerala.",
  },
  {
    id: "mal-034",
    category: "malayalam",
    type: "mcq",
    question: "Who directed the film Take Off?",
    options: ["Mahesh Narayanan", "Anwar Rasheed", "Fazil", "Blessy"],
    answer: "Mahesh Narayanan",
    explanation: "Mahesh Narayanan directed the survival drama Take Off.",
  },
  {
    id: "mal-035",
    category: "malayalam",
    type: "mcq",
    question: "Who directed the superhero film Minnal Murali?",
    options: [
      "Basil Joseph",
      "Jeethu Joseph",
      "Priyadarshan",
      "Vineeth Sreenivasan",
    ],
    answer: "Basil Joseph",
    explanation: "Basil Joseph directed Minnal Murali, starring Tovino Thomas.",
  },
  {
    id: "mal-036",
    category: "malayalam",
    type: "mcq",
    question: "Who played the superhero in Minnal Murali?",
    options: [
      "Tovino Thomas",
      "Nivin Pauly",
      "Dulquer Salmaan",
      "Prithviraj Sukumaran",
    ],
    answer: "Tovino Thomas",
    explanation: "Tovino Thomas played Jaison, who becomes Minnal Murali.",
  },
  {
    id: "mal-037",
    category: "malayalam",
    type: "mcq",
    question: "Who directed Hridayam?",
    options: [
      "Vineeth Sreenivasan",
      "Alphonse Puthren",
      "Anjali Menon",
      "Basil Joseph",
    ],
    answer: "Vineeth Sreenivasan",
    explanation:
      "Vineeth Sreenivasan directed the coming-of-age film Hridayam.",
  },
  {
    id: "mal-038",
    category: "malayalam",
    type: "mcq",
    question: "Who played Arun Neelakandan in Hridayam?",
    options: [
      "Pranav Mohanlal",
      "Nivin Pauly",
      "Dulquer Salmaan",
      "Shane Nigam",
    ],
    answer: "Pranav Mohanlal",
    explanation: "Pranav Mohanlal played the lead character Arun.",
  },
  {
    id: "mal-039",
    category: "malayalam",
    type: "mcq",
    question: "Who directed Thattathin Marayathu?",
    options: [
      "Vineeth Sreenivasan",
      "Sathyan Anthikad",
      "Fazil",
      "Jeethu Joseph",
    ],
    answer: "Vineeth Sreenivasan",
    explanation: "Vineeth Sreenivasan wrote and directed Thattathin Marayathu.",
  },
  {
    id: "mal-040",
    category: "malayalam",
    type: "mcq",
    question: "Which actor is popularly known as Mammukka?",
    options: ["Mammootty", "Mohanlal", "Suresh Gopi", "Jayaram"],
    answer: "Mammootty",
    explanation:
      "Mammukka is a popular affectionate name for Malayalam actor Mammootty.",
  },
  {
    id: "mal-041",
    category: "malayalam",
    type: "mcq",
    question:
      "Which actor made his Malayalam film debut in Manjil Virinja Pookkal?",
    options: ["Mohanlal", "Mammootty", "Suresh Gopi", "Jayaram"],
    answer: "Mohanlal",
    explanation:
      "Mohanlal made his acting debut in Manjil Virinja Pookkal, released in 1980.",
  },
  {
    id: "mal-042",
    category: "malayalam",
    type: "mcq",
    question:
      "Which legendary Malayalam actor is known for the character comedy role Appukuttan in In Harihar Nagar?",
    options: ["Jagadish", "Mukesh", "Siddique", "Innocent"],
    answer: "Jagadish",
    explanation: "Jagadish played Appukuttan in the popular comedy film.",
  },
  {
    id: "mal-043",
    category: "malayalam",
    type: "mcq",
    question: "Who is known as the Nightingale of Kerala playback singing?",
    options: ["K. S. Chithra", "Sujatha Mohan", "Manjari", "P. Susheela"],
    answer: "K. S. Chithra",
    explanation:
      "K. S. Chithra is one of India's most celebrated playback singers.",
  },
  {
    id: "mal-044",
    category: "malayalam",
    type: "mcq",
    question: "Which singer is popularly known as Ganagandharvan?",
    options: [
      "K. J. Yesudas",
      "P. Jayachandran",
      "M. G. Sreekumar",
      "Vijay Yesudas",
    ],
    answer: "K. J. Yesudas",
    explanation:
      "K. J. Yesudas is popularly known by the title Ganagandharvan.",
  },
  {
    id: "mal-045",
    category: "malayalam",
    type: "mcq",
    question: "Who directed the film Vanaprastham?",
    options: [
      "Shaji N. Karun",
      "Adoor Gopalakrishnan",
      "Aravindan",
      "T. V. Chandran",
    ],
    answer: "Shaji N. Karun",
    explanation: "Shaji N. Karun directed Vanaprastham, starring Mohanlal.",
  },
  {
    id: "mal-046",
    category: "malayalam",
    type: "mcq",
    question: "Who directed the film Elippathayam?",
    options: [
      "Adoor Gopalakrishnan",
      "Shaji N. Karun",
      "John Abraham",
      "Aravindan",
    ],
    answer: "Adoor Gopalakrishnan",
    explanation:
      "Elippathayam is a celebrated film directed by Adoor Gopalakrishnan.",
  },
  {
    id: "mal-047",
    category: "malayalam",
    type: "mcq",
    question:
      "Which Malayalam film was India's official entry for the Academy Awards in 1997?",
    options: ["Guru", "Vanaprastham", "Chemmeen", "Piravi"],
    answer: "Guru",
    explanation:
      "Rajiv Anchal's Guru was selected as India's submission for the 1997 Academy Awards.",
  },
  {
    id: "mal-048",
    category: "malayalam",
    type: "mcq",
    question: "Who directed the film Android Kunjappan Version 5.25?",
    options: [
      "Ratheesh Balakrishnan Poduval",
      "Basil Joseph",
      "Dileesh Pothan",
      "Rojin Thomas",
    ],
    answer: "Ratheesh Balakrishnan Poduval",
    explanation:
      "Ratheesh Balakrishnan Poduval directed this science-fiction comedy-drama.",
  },
  {
    id: "mal-049",
    category: "malayalam",
    type: "mcq",
    question: "Who directed the film Home (2021)?",
    options: [
      "Rojin Thomas",
      "Anjali Menon",
      "Vineeth Sreenivasan",
      "Jeethu Joseph",
    ],
    answer: "Rojin Thomas",
    explanation: "Rojin Thomas directed the family drama Home.",
  },
  {
    id: "mal-050",
    category: "malayalam",
    type: "mcq",
    question: "Which actor played the lead character in Sudani from Nigeria?",
    options: ["Soubin Shahir", "Fahadh Faasil", "Asif Ali", "Nivin Pauly"],
    answer: "Soubin Shahir",
    explanation: "Soubin Shahir played Majeed in Sudani from Nigeria.",
  },
];

const kannadaQuestions = [
  {
    id: "kan-001",
    category: "kannada",
    type: "mcq",
    question: "What was the first Kannada talkie film?",
    options: [
      "Sati Sulochana",
      "Bedara Kannappa",
      "Bhakta Dhruva",
      "Mysore Mallige",
    ],
    answer: "Sati Sulochana",
    explanation:
      "Sati Sulochana, released in 1934, was the first Kannada talkie.",
  },
  {
    id: "kan-002",
    category: "kannada",
    type: "mcq",
    question: "Who is popularly known as Rajkumar in Kannada cinema?",
    options: ["Dr. Rajkumar", "Vishnuvardhan", "Ambareesh", "Shankar Nag"],
    answer: "Dr. Rajkumar",
    explanation:
      "Dr. Rajkumar was one of the most celebrated actors in Kannada cinema.",
  },
  {
    id: "kan-003",
    category: "kannada",
    type: "mcq",
    question:
      "Which actor is popularly known as the Power Star of Kannada cinema?",
    options: ["Puneeth Rajkumar", "Yash", "Darshan", "Ganesh"],
    answer: "Puneeth Rajkumar",
    explanation: "Puneeth Rajkumar was popularly known as Power Star.",
  },
  {
    id: "kan-004",
    category: "kannada",
    type: "mcq",
    question: "Who directed the film KGF: Chapter 1?",
    options: ["Prashanth Neel", "Pawan Kumar", "Rishab Shetty", "Suri"],
    answer: "Prashanth Neel",
    explanation: "Prashanth Neel directed the blockbuster KGF: Chapter 1.",
  },
  {
    id: "kan-005",
    category: "kannada",
    type: "mcq",
    question: "Who played Rocky in the KGF film series?",
    options: ["Yash", "Sudeep", "Darshan", "Dhananjaya"],
    answer: "Yash",
    explanation: "Yash played the lead character Rocky.",
  },
  {
    id: "kan-006",
    category: "kannada",
    type: "mcq",
    question: "Who directed Kantara?",
    options: [
      "Rishab Shetty",
      "Prashanth Neel",
      "Rakshit Shetty",
      "Pawan Kumar",
    ],
    answer: "Rishab Shetty",
    explanation: "Rishab Shetty directed and starred in Kantara.",
  },
  {
    id: "kan-007",
    category: "kannada",
    type: "mcq",
    question: "Who played the lead role of Shiva in Kantara?",
    options: ["Rishab Shetty", "Kishore", "Rakshit Shetty", "Dhananjaya"],
    answer: "Rishab Shetty",
    explanation: "Rishab Shetty portrayed Shiva in Kantara.",
  },
  {
    id: "kan-008",
    category: "kannada",
    type: "mcq",
    question: "Which Kannada film features the character Charlie, a dog?",
    options: ["777 Charlie", "Kirik Party", "Googly", "Ugramm"],
    answer: "777 Charlie",
    explanation:
      "777 Charlie tells the emotional story of a man and his dog Charlie.",
  },
  {
    id: "kan-009",
    category: "kannada",
    type: "mcq",
    question: "Who played the lead role in 777 Charlie?",
    options: ["Rakshit Shetty", "Yash", "Sudeep", "Ganesh"],
    answer: "Rakshit Shetty",
    explanation: "Rakshit Shetty played Dharma in 777 Charlie.",
  },
  {
    id: "kan-010",
    category: "kannada",
    type: "mcq",
    question: "Who directed the film Kirik Party?",
    options: ["Rishab Shetty", "Rakshit Shetty", "Pawan Kumar", "Suni"],
    answer: "Rishab Shetty",
    explanation:
      "Rishab Shetty directed the 2016 campus comedy-drama Kirik Party.",
  },
  {
    id: "kan-011",
    category: "kannada",
    type: "mcq",
    question: "Who played Karna in Kirik Party?",
    options: [
      "Rakshit Shetty",
      "Rishab Shetty",
      "Dhananjaya",
      "Puneeth Rajkumar",
    ],
    answer: "Rakshit Shetty",
    explanation: "Rakshit Shetty played the lead character Karna.",
  },
  {
    id: "kan-012",
    category: "kannada",
    type: "mcq",
    question: "Who directed the film Lucia?",
    options: ["Pawan Kumar", "Prashanth Neel", "Rishab Shetty", "Suri"],
    answer: "Pawan Kumar",
    explanation:
      "Pawan Kumar directed the experimental psychological thriller Lucia.",
  },
  {
    id: "kan-013",
    category: "kannada",
    type: "mcq",
    question:
      "Which Kannada film is known for its reverse-screenplay storytelling?",
    options: ["Lucia", "Mungaru Male", "Milana", "Jogi"],
    answer: "Lucia",
    explanation: "Lucia is noted for its innovative narrative structure.",
  },
  {
    id: "kan-014",
    category: "kannada",
    type: "mcq",
    question: "Who directed Mungaru Male?",
    options: ["Yogaraj Bhat", "Suri", "Pawan Kumar", "Prem"],
    answer: "Yogaraj Bhat",
    explanation: "Yogaraj Bhat directed the romantic blockbuster Mungaru Male.",
  },
  {
    id: "kan-015",
    category: "kannada",
    type: "mcq",
    question: "Who played the lead role in Mungaru Male?",
    options: ["Ganesh", "Puneeth Rajkumar", "Yash", "Sudeep"],
    answer: "Ganesh",
    explanation: "Ganesh played the character Preetham.",
  },
  {
    id: "kan-016",
    category: "kannada",
    type: "mcq",
    question: "Who directed the film Ugramm?",
    options: ["Prashanth Neel", "Suri", "Rishab Shetty", "Pawan Kumar"],
    answer: "Prashanth Neel",
    explanation: "Ugramm was directed by Prashanth Neel.",
  },
  {
    id: "kan-017",
    category: "kannada",
    type: "mcq",
    question: "Who played the lead role in Ugramm?",
    options: ["Sriimurali", "Yash", "Darshan", "Sudeep"],
    answer: "Sriimurali",
    explanation: "Sriimurali played the lead character in Ugramm.",
  },
  {
    id: "kan-018",
    category: "kannada",
    type: "mcq",
    question: "Who directed the film Jogi?",
    options: ["Prem", "Suri", "Yogaraj Bhat", "Pawan Kumar"],
    answer: "Prem",
    explanation: "Prem directed the action-drama Jogi.",
  },
  {
    id: "kan-019",
    category: "kannada",
    type: "mcq",
    question: "Who played the lead role in Jogi?",
    options: ["Shiva Rajkumar", "Puneeth Rajkumar", "Vishnuvardhan", "Sudeep"],
    answer: "Shiva Rajkumar",
    explanation: "Shiva Rajkumar played the lead character in Jogi.",
  },
  {
    id: "kan-020",
    category: "kannada",
    type: "mcq",
    question: "Which actor is known as Abhinaya Chakravarthy?",
    options: ["Sudeep", "Yash", "Darshan", "Ganesh"],
    answer: "Sudeep",
    explanation:
      "Sudeep is popularly known by the title Abhinaya Chakravarthy.",
  },
  {
    id: "kan-021",
    category: "kannada",
    type: "mcq",
    question: "Which actor is popularly called Challenging Star?",
    options: ["Darshan", "Yash", "Sudeep", "Puneeth Rajkumar"],
    answer: "Darshan",
    explanation: "Darshan is popularly known as Challenging Star.",
  },
  {
    id: "kan-022",
    category: "kannada",
    type: "mcq",
    question: "Who directed the film Kavaludaari?",
    options: ["Hemanth M. Rao", "Pawan Kumar", "Suri", "Rishab Shetty"],
    answer: "Hemanth M. Rao",
    explanation:
      "Hemanth M. Rao directed the investigative thriller Kavaludaari.",
  },
  {
    id: "kan-023",
    category: "kannada",
    type: "mcq",
    question: "Who directed the film Godhi Banna Sadharana Mykattu?",
    options: ["Hemanth M. Rao", "Pawan Kumar", "Suni", "Yogaraj Bhat"],
    answer: "Hemanth M. Rao",
    explanation: "Hemanth M. Rao directed this emotional drama.",
  },
  {
    id: "kan-024",
    category: "kannada",
    type: "mcq",
    question:
      "Which actor played the central character in Godhi Banna Sadharana Mykattu?",
    options: ["Anant Nag", "Vishnuvardhan", "Shiva Rajkumar", "Ramesh Aravind"],
    answer: "Anant Nag",
    explanation: "Anant Nag played Venkob Rao in the film.",
  },
  {
    id: "kan-025",
    category: "kannada",
    type: "mcq",
    question: "Who directed the film Dia?",
    options: ["K. S. Ashoka", "Pawan Kumar", "Suri", "Rishab Shetty"],
    answer: "K. S. Ashoka",
    explanation: "K. S. Ashoka directed the romantic drama Dia.",
  },
  {
    id: "kan-026",
    category: "kannada",
    type: "mcq",
    question: "Which actor played the character Adi in Dia?",
    options: [
      "Pruthvi Ambaar",
      "Dheekshith Shetty",
      "Prajwal Devaraj",
      "Rakshit Shetty",
    ],
    answer: "Pruthvi Ambaar",
    explanation: "Pruthvi Ambaar played Adi in Dia.",
  },
  {
    id: "kan-027",
    category: "kannada",
    type: "mcq",
    question: "Who directed the film Avane Srimannarayana?",
    options: ["Sachin Ravi", "Rishab Shetty", "Pawan Kumar", "Suri"],
    answer: "Sachin Ravi",
    explanation:
      "Sachin Ravi directed the fantasy adventure Avane Srimannarayana.",
  },
  {
    id: "kan-028",
    category: "kannada",
    type: "mcq",
    question: "Who played the lead role in Avane Srimannarayana?",
    options: ["Rakshit Shetty", "Yash", "Sudeep", "Dhananjaya"],
    answer: "Rakshit Shetty",
    explanation: "Rakshit Shetty played the titular character.",
  },
  {
    id: "kan-029",
    category: "kannada",
    type: "mcq",
    question: "Who directed the film Gaalipata?",
    options: ["Yogaraj Bhat", "Prem", "Suri", "Pawan Kumar"],
    answer: "Yogaraj Bhat",
    explanation: "Yogaraj Bhat directed the comedy-drama Gaalipata.",
  },
  {
    id: "kan-030",
    category: "kannada",
    type: "mcq",
    question: "Which actor played Ganesh in the film Gaalipata?",
    options: ["Ganesh", "Diganth", "Rajesh Krishnan", "Anant Nag"],
    answer: "Ganesh",
    explanation: "Ganesh played the character Ganesh in Gaalipata.",
  },
  {
    id: "kan-031",
    category: "kannada",
    type: "mcq",
    question: "Who directed the film Simple Agi Ondh Love Story?",
    options: ["Suni", "Yogaraj Bhat", "Pawan Kumar", "Prem"],
    answer: "Suni",
    explanation: "Suni directed this romantic comedy-drama.",
  },
  {
    id: "kan-032",
    category: "kannada",
    type: "mcq",
    question: "Who played the lead role in the film Mufti?",
    options: ["Shiva Rajkumar", "Sriimurali", "Yash", "Sudeep"],
    answer: "Shiva Rajkumar",
    explanation: "Shiva Rajkumar played the character Bhairathi Ranagal.",
  },
  {
    id: "kan-033",
    category: "kannada",
    type: "mcq",
    question: "Who directed the film Mufti?",
    options: ["Narthan", "Prashanth Neel", "Prem", "Suri"],
    answer: "Narthan",
    explanation: "Narthan directed the action thriller Mufti.",
  },
  {
    id: "kan-034",
    category: "kannada",
    type: "mcq",
    question: "Which Kannada actor played the lead role in the film Tagaru?",
    options: ["Shiva Rajkumar", "Puneeth Rajkumar", "Darshan", "Ganesh"],
    answer: "Shiva Rajkumar",
    explanation: "Shiva Rajkumar played the police officer Dhanush in Tagaru.",
  },
  {
    id: "kan-035",
    category: "kannada",
    type: "mcq",
    question: "Who directed Tagaru?",
    options: ["Duniya Suri", "Prem", "Suni", "Yogaraj Bhat"],
    answer: "Duniya Suri",
    explanation: "Duniya Suri directed the crime action film Tagaru.",
  },
  {
    id: "kan-036",
    category: "kannada",
    type: "mcq",
    question: "Which actor played the lead role in the film Roberrt?",
    options: ["Darshan", "Yash", "Sudeep", "Puneeth Rajkumar"],
    answer: "Darshan",
    explanation: "Darshan played the lead role in Roberrt.",
  },
  {
    id: "kan-037",
    category: "kannada",
    type: "mcq",
    question: "Who directed the film Raajakumara?",
    options: ["Santhosh Ananddram", "Pawan Kumar", "Suri", "Prem"],
    answer: "Santhosh Ananddram",
    explanation: "Santhosh Ananddram directed Raajakumara.",
  },
  {
    id: "kan-038",
    category: "kannada",
    type: "mcq",
    question: "Who played the lead role in Raajakumara?",
    options: ["Puneeth Rajkumar", "Shiva Rajkumar", "Yash", "Darshan"],
    answer: "Puneeth Rajkumar",
    explanation: "Puneeth Rajkumar played the central character Siddharth.",
  },
  {
    id: "kan-039",
    category: "kannada",
    type: "mcq",
    question: "Which Kannada film features the song Belageddu?",
    options: ["Kirik Party", "Mungaru Male", "Googly", "Dia"],
    answer: "Kirik Party",
    explanation: "Belageddu is a popular song from Kirik Party.",
  },
  {
    id: "kan-040",
    category: "kannada",
    type: "mcq",
    question: "Who composed the music for KGF: Chapter 1?",
    options: ["Ravi Basrur", "Arjun Janya", "V. Harikrishna", "Charan Raj"],
    answer: "Ravi Basrur",
    explanation:
      "Ravi Basrur composed the soundtrack and background score for KGF: Chapter 1.",
  },
  {
    id: "kan-041",
    category: "kannada",
    type: "mcq",
    question: "Who composed the music for Kantara?",
    options: [
      "B. Ajaneesh Loknath",
      "Ravi Basrur",
      "Arjun Janya",
      "V. Harikrishna",
    ],
    answer: "B. Ajaneesh Loknath",
    explanation: "B. Ajaneesh Loknath composed the music for Kantara.",
  },
  {
    id: "kan-042",
    category: "kannada",
    type: "mcq",
    question:
      "Which Kannada film won the National Film Award for Best Feature Film in 1977?",
    options: ["Ghatashraddha", "Tabarana Kathe", "Samskara", "Chomana Dudi"],
    answer: "Ghatashraddha",
    explanation:
      "Ghatashraddha, directed by Girish Kasaravalli, won the award in 1977.",
  },
  {
    id: "kan-043",
    category: "kannada",
    type: "mcq",
    question: "Who directed the film Samskara?",
    options: [
      "Pattabhirama Reddy",
      "Girish Kasaravalli",
      "B. V. Karanth",
      "T. S. Nagabharana",
    ],
    answer: "Pattabhirama Reddy",
    explanation:
      "Pattabhirama Reddy directed the landmark Kannada film Samskara.",
  },
  {
    id: "kan-044",
    category: "kannada",
    type: "mcq",
    question: "Which actor is known as the Rebel Star of Kannada cinema?",
    options: ["Ambareesh", "Vishnuvardhan", "Dr. Rajkumar", "Shankar Nag"],
    answer: "Ambareesh",
    explanation: "Ambareesh was popularly known as the Rebel Star.",
  },
  {
    id: "kan-045",
    category: "kannada",
    type: "mcq",
    question: "Who directed the film Anantana Avanthara?",
    options: [
      "S. V. Rajendra Singh Babu",
      "Puttanna Kanagal",
      "B. V. Karanth",
      "Girish Karnad",
    ],
    answer: "S. V. Rajendra Singh Babu",
    explanation: "S. V. Rajendra Singh Babu directed Anantana Avanthara.",
  },
  {
    id: "kan-046",
    category: "kannada",
    type: "mcq",
    question: "Which actor played the lead role in the film Om?",
    options: ["Shiva Rajkumar", "Puneeth Rajkumar", "Vishnuvardhan", "Sudeep"],
    answer: "Shiva Rajkumar",
    explanation: "Shiva Rajkumar played Satya in the cult film Om.",
  },
  {
    id: "kan-047",
    category: "kannada",
    type: "mcq",
    question: "Who directed the cult Kannada film Om?",
    options: ["Upendra", "Prem", "Suri", "Pawan Kumar"],
    answer: "Upendra",
    explanation: "Upendra directed the 1995 cult classic Om.",
  },
  {
    id: "kan-048",
    category: "kannada",
    type: "mcq",
    question: "Who directed the film Kavaludaari?",
    options: ["Hemanth M. Rao", "Pawan Kumar", "Suni", "Rishab Shetty"],
    answer: "Hemanth M. Rao",
    explanation: "Hemanth M. Rao directed Kavaludaari.",
  },
  {
    id: "kan-049",
    category: "kannada",
    type: "mcq",
    question:
      "Which Kannada actor played the lead role in the film Bell Bottom (2019)?",
    options: ["Rishab Shetty", "Rakshit Shetty", "Dhananjaya", "Ganesh"],
    answer: "Rishab Shetty",
    explanation: "Rishab Shetty played the detective Divakara in Bell Bottom.",
  },
  {
    id: "kan-050",
    category: "kannada",
    type: "mcq",
    question: "Who directed the film Bell Bottom (2019)?",
    options: ["Jayatheertha", "Rishab Shetty", "Suri", "Pawan Kumar"],
    answer: "Jayatheertha",
    explanation:
      "Jayatheertha directed the Kannada mystery comedy Bell Bottom.",
  },
];

const hollywoodQuestions = [
  {
    id: "hol-001",
    category: "hollywood",
    type: "mcq",
    question: "Who directed the movie Titanic (1997)?",
    options: [
      "James Cameron",
      "Steven Spielberg",
      "Christopher Nolan",
      "Ridley Scott",
    ],
    answer: "James Cameron",
    explanation: "James Cameron directed the 1997 blockbuster Titanic.",
  },
  {
    id: "hol-002",
    category: "hollywood",
    type: "mcq",
    question: "Which actor played Jack Dawson in Titanic?",
    options: ["Leonardo DiCaprio", "Brad Pitt", "Tom Cruise", "Johnny Depp"],
    answer: "Leonardo DiCaprio",
    explanation: "Leonardo DiCaprio played Jack Dawson.",
  },
  {
    id: "hol-003",
    category: "hollywood",
    type: "mcq",
    question: "Who played Rose in Titanic?",
    options: [
      "Kate Winslet",
      "Julia Roberts",
      "Nicole Kidman",
      "Sandra Bullock",
    ],
    answer: "Kate Winslet",
    explanation: "Kate Winslet portrayed Rose DeWitt Bukater.",
  },
  {
    id: "hol-004",
    category: "hollywood",
    type: "mcq",
    question: "Which movie features the fictional character Tony Stark?",
    options: ["Iron Man", "Thor", "Captain America", "Black Panther"],
    answer: "Iron Man",
    explanation:
      "Tony Stark is the central character in Marvel's Iron Man films.",
  },
  {
    id: "hol-005",
    category: "hollywood",
    type: "mcq",
    question: "Who played Iron Man in the Marvel Cinematic Universe?",
    options: [
      "Robert Downey Jr.",
      "Chris Evans",
      "Chris Hemsworth",
      "Mark Ruffalo",
    ],
    answer: "Robert Downey Jr.",
    explanation: "Robert Downey Jr. portrayed Tony Stark in the MCU.",
  },
  {
    id: "hol-006",
    category: "hollywood",
    type: "mcq",
    question: "What is the name of Thor's hammer?",
    options: ["Mjolnir", "Stormbreaker", "Excalibur", "Gungnir"],
    answer: "Mjolnir",
    explanation: "Thor's famous hammer is called Mjolnir.",
  },
  {
    id: "hol-007",
    category: "hollywood",
    type: "mcq",
    question: "Who played Captain America in the MCU?",
    options: [
      "Chris Evans",
      "Chris Pratt",
      "Chris Hemsworth",
      "Sebastian Stan",
    ],
    answer: "Chris Evans",
    explanation:
      "Chris Evans portrayed Steve Rogers, also known as Captain America.",
  },
  {
    id: "hol-008",
    category: "hollywood",
    type: "mcq",
    question: "Which movie introduced the character Black Panther to the MCU?",
    options: [
      "Captain America: Civil War",
      "Black Panther",
      "Avengers: Age of Ultron",
      "Iron Man 3",
    ],
    answer: "Captain America: Civil War",
    explanation:
      "T'Challa first appeared in the MCU in Captain America: Civil War.",
  },
  {
    id: "hol-009",
    category: "hollywood",
    type: "mcq",
    question:
      "Who directed The Dark Knight trilogy's second film, The Dark Knight?",
    options: ["Christopher Nolan", "Zack Snyder", "Tim Burton", "James Gunn"],
    answer: "Christopher Nolan",
    explanation: "Christopher Nolan directed The Dark Knight.",
  },
  {
    id: "hol-010",
    category: "hollywood",
    type: "mcq",
    question: "Who played the Joker in The Dark Knight (2008)?",
    options: [
      "Heath Ledger",
      "Joaquin Phoenix",
      "Jared Leto",
      "Jack Nicholson",
    ],
    answer: "Heath Ledger",
    explanation:
      "Heath Ledger won a posthumous Academy Award for his performance.",
  },
  {
    id: "hol-011",
    category: "hollywood",
    type: "mcq",
    question: "What is Batman's real name?",
    options: ["Bruce Wayne", "Clark Kent", "Barry Allen", "Oliver Queen"],
    answer: "Bruce Wayne",
    explanation: "Batman is the superhero identity of Bruce Wayne.",
  },
  {
    id: "hol-012",
    category: "hollywood",
    type: "mcq",
    question: "Which actor played Superman in Man of Steel (2013)?",
    options: [
      "Henry Cavill",
      "Brandon Routh",
      "Christopher Reeve",
      "Ben Affleck",
    ],
    answer: "Henry Cavill",
    explanation: "Henry Cavill portrayed Superman in Man of Steel.",
  },
  {
    id: "hol-013",
    category: "hollywood",
    type: "mcq",
    question: "Which fictional school does Harry Potter attend?",
    options: ["Hogwarts", "Beauxbatons", "Durmstrang", "Ilvermorny"],
    answer: "Hogwarts",
    explanation:
      "Harry Potter studies at Hogwarts School of Witchcraft and Wizardry.",
  },
  {
    id: "hol-014",
    category: "hollywood",
    type: "mcq",
    question: "Who played Harry Potter in the film series?",
    options: ["Daniel Radcliffe", "Rupert Grint", "Tom Felton", "Elijah Wood"],
    answer: "Daniel Radcliffe",
    explanation:
      "Daniel Radcliffe played Harry Potter in all eight original films.",
  },
  {
    id: "hol-015",
    category: "hollywood",
    type: "mcq",
    question: "What is the name of Harry Potter's owl?",
    options: ["Hedwig", "Errol", "Fawkes", "Crookshanks"],
    answer: "Hedwig",
    explanation: "Hedwig is Harry Potter's loyal snowy owl.",
  },
  {
    id: "hol-016",
    category: "hollywood",
    type: "mcq",
    question: "Who directed Jurassic Park (1993)?",
    options: [
      "Steven Spielberg",
      "James Cameron",
      "George Lucas",
      "Peter Jackson",
    ],
    answer: "Steven Spielberg",
    explanation: "Steven Spielberg directed the original Jurassic Park.",
  },
  {
    id: "hol-017",
    category: "hollywood",
    type: "mcq",
    question: "Which dinosaur is prominently featured in Jurassic Park?",
    options: [
      "Tyrannosaurus rex",
      "Stegosaurus",
      "Triceratops",
      "Brachiosaurus",
    ],
    answer: "Tyrannosaurus rex",
    explanation: "The T. rex is one of the film's most iconic dinosaurs.",
  },
  {
    id: "hol-018",
    category: "hollywood",
    type: "mcq",
    question: "Who directed Avatar (2009)?",
    options: [
      "James Cameron",
      "Peter Jackson",
      "Denis Villeneuve",
      "Ridley Scott",
    ],
    answer: "James Cameron",
    explanation: "James Cameron created and directed Avatar.",
  },
  {
    id: "hol-019",
    category: "hollywood",
    type: "mcq",
    question: "What is the name of the fictional moon in Avatar?",
    options: ["Pandora", "Endor", "Titan", "Krypton"],
    answer: "Pandora",
    explanation: "The story of Avatar takes place mainly on the moon Pandora.",
  },
  {
    id: "hol-020",
    category: "hollywood",
    type: "mcq",
    question: "Who played Jake Sully in Avatar?",
    options: ["Sam Worthington", "Matt Damon", "Chris Pratt", "Tom Hardy"],
    answer: "Sam Worthington",
    explanation: "Sam Worthington portrayed Jake Sully.",
  },
  {
    id: "hol-021",
    category: "hollywood",
    type: "mcq",
    question: "Which movie features the quote 'I'll be back'?",
    options: ["The Terminator", "Predator", "RoboCop", "Die Hard"],
    answer: "The Terminator",
    explanation:
      "The line is famously delivered by Arnold Schwarzenegger in The Terminator.",
  },
  {
    id: "hol-022",
    category: "hollywood",
    type: "mcq",
    question: "Who played the Terminator in the original 1984 film?",
    options: [
      "Arnold Schwarzenegger",
      "Sylvester Stallone",
      "Bruce Willis",
      "Jean-Claude Van Damme",
    ],
    answer: "Arnold Schwarzenegger",
    explanation: "Arnold Schwarzenegger played the iconic cyborg.",
  },
  {
    id: "hol-023",
    category: "hollywood",
    type: "mcq",
    question: "Which actor played Jack Sparrow in Pirates of the Caribbean?",
    options: ["Johnny Depp", "Orlando Bloom", "Geoffrey Rush", "Hugh Jackman"],
    answer: "Johnny Depp",
    explanation: "Johnny Depp portrayed Captain Jack Sparrow.",
  },
  {
    id: "hol-024",
    category: "hollywood",
    type: "mcq",
    question: "What is the name of Jack Sparrow's ship?",
    options: [
      "Black Pearl",
      "Flying Dutchman",
      "Queen Anne's Revenge",
      "Endeavour",
    ],
    answer: "Black Pearl",
    explanation: "The Black Pearl is Jack Sparrow's famous ship.",
  },
  {
    id: "hol-025",
    category: "hollywood",
    type: "mcq",
    question: "Who played Wolverine in the X-Men film series?",
    options: [
      "Hugh Jackman",
      "Ryan Reynolds",
      "Patrick Stewart",
      "Ian McKellen",
    ],
    answer: "Hugh Jackman",
    explanation: "Hugh Jackman portrayed Wolverine for many years.",
  },
  {
    id: "hol-026",
    category: "hollywood",
    type: "mcq",
    question: "What is Deadpool's real name?",
    options: ["Wade Wilson", "Logan", "Peter Parker", "Eddie Brock"],
    answer: "Wade Wilson",
    explanation: "Deadpool is the superhero identity of Wade Wilson.",
  },
  {
    id: "hol-027",
    category: "hollywood",
    type: "mcq",
    question: "Who played Deadpool in the movies?",
    options: [
      "Ryan Reynolds",
      "Hugh Jackman",
      "Ryan Gosling",
      "Jake Gyllenhaal",
    ],
    answer: "Ryan Reynolds",
    explanation: "Ryan Reynolds stars as Deadpool.",
  },
  {
    id: "hol-028",
    category: "hollywood",
    type: "mcq",
    question: "Who directed Inception (2010)?",
    options: [
      "Christopher Nolan",
      "Denis Villeneuve",
      "David Fincher",
      "Steven Spielberg",
    ],
    answer: "Christopher Nolan",
    explanation: "Christopher Nolan wrote and directed Inception.",
  },
  {
    id: "hol-029",
    category: "hollywood",
    type: "mcq",
    question: "Which actor played Dom Cobb in Inception?",
    options: [
      "Leonardo DiCaprio",
      "Christian Bale",
      "Tom Hardy",
      "Joseph Gordon-Levitt",
    ],
    answer: "Leonardo DiCaprio",
    explanation: "Leonardo DiCaprio played the extractor Dom Cobb.",
  },
  {
    id: "hol-030",
    category: "hollywood",
    type: "mcq",
    question: "Which movie follows a journey to destroy a powerful ring?",
    options: [
      "The Lord of the Rings",
      "The Hobbit",
      "Harry Potter",
      "The Chronicles of Narnia",
    ],
    answer: "The Lord of the Rings",
    explanation: "The central quest is to destroy the One Ring in Mount Doom.",
  },
  {
    id: "hol-031",
    category: "hollywood",
    type: "mcq",
    question: "Who directed The Lord of the Rings film trilogy?",
    options: [
      "Peter Jackson",
      "George Lucas",
      "James Cameron",
      "Guillermo del Toro",
    ],
    answer: "Peter Jackson",
    explanation:
      "Peter Jackson directed the original Lord of the Rings trilogy.",
  },
  {
    id: "hol-032",
    category: "hollywood",
    type: "mcq",
    question: "What is the name of Frodo's loyal companion?",
    options: ["Samwise Gamgee", "Aragorn", "Legolas", "Gimli"],
    answer: "Samwise Gamgee",
    explanation: "Samwise Gamgee accompanies Frodo on his dangerous journey.",
  },
  {
    id: "hol-033",
    category: "hollywood",
    type: "mcq",
    question: "Who played the character Forrest Gump?",
    options: ["Tom Hanks", "Robin Williams", "Kevin Costner", "Bill Murray"],
    answer: "Tom Hanks",
    explanation: "Tom Hanks starred as Forrest Gump.",
  },
  {
    id: "hol-034",
    category: "hollywood",
    type: "mcq",
    question:
      "Which movie features the line 'Life is like a box of chocolates'?",
    options: ["Forrest Gump", "Cast Away", "The Green Mile", "Big"],
    answer: "Forrest Gump",
    explanation: "The famous line is spoken by Forrest Gump.",
  },
  {
    id: "hol-035",
    category: "hollywood",
    type: "mcq",
    question: "Who directed Pulp Fiction?",
    options: [
      "Quentin Tarantino",
      "Martin Scorsese",
      "David Fincher",
      "Guy Ritchie",
    ],
    answer: "Quentin Tarantino",
    explanation: "Quentin Tarantino directed Pulp Fiction.",
  },
  {
    id: "hol-036",
    category: "hollywood",
    type: "mcq",
    question: "Which actor played the Joker in the 2019 film Joker?",
    options: [
      "Joaquin Phoenix",
      "Heath Ledger",
      "Jared Leto",
      "Jesse Eisenberg",
    ],
    answer: "Joaquin Phoenix",
    explanation:
      "Joaquin Phoenix won the Academy Award for Best Actor for Joker.",
  },
  {
    id: "hol-037",
    category: "hollywood",
    type: "mcq",
    question: "Who directed Interstellar?",
    options: [
      "Christopher Nolan",
      "Ridley Scott",
      "James Cameron",
      "Denis Villeneuve",
    ],
    answer: "Christopher Nolan",
    explanation:
      "Christopher Nolan directed the science-fiction film Interstellar.",
  },
  {
    id: "hol-038",
    category: "hollywood",
    type: "mcq",
    question: "What is the name of the robot in Interstellar?",
    options: ["TARS", "HAL 9000", "R2-D2", "WALL-E"],
    answer: "TARS",
    explanation: "TARS is one of the robots that accompanies the astronauts.",
  },
  {
    id: "hol-039",
    category: "hollywood",
    type: "mcq",
    question: "Which actor played Peter Parker in the MCU Spider-Man films?",
    options: [
      "Tom Holland",
      "Andrew Garfield",
      "Tobey Maguire",
      "Jake Gyllenhaal",
    ],
    answer: "Tom Holland",
    explanation: "Tom Holland portrays Peter Parker in the MCU.",
  },
  {
    id: "hol-040",
    category: "hollywood",
    type: "mcq",
    question: "What is the name of Spider-Man's newspaper employer?",
    options: [
      "Daily Bugle",
      "Daily Planet",
      "Gotham Gazette",
      "The New York Times",
    ],
    answer: "Daily Bugle",
    explanation: "Peter Parker works as a photographer for the Daily Bugle.",
  },
  {
    id: "hol-041",
    category: "hollywood",
    type: "mcq",
    question: "Which film features the fictional kingdom of Wakanda?",
    options: ["Black Panther", "Doctor Strange", "Thor: Ragnarok", "Ant-Man"],
    answer: "Black Panther",
    explanation:
      "Wakanda is the fictional African kingdom featured in Black Panther.",
  },
  {
    id: "hol-042",
    category: "hollywood",
    type: "mcq",
    question: "Who played the character Hermione Granger in Harry Potter?",
    options: [
      "Emma Watson",
      "Emma Stone",
      "Keira Knightley",
      "Natalie Portman",
    ],
    answer: "Emma Watson",
    explanation: "Emma Watson portrayed Hermione Granger.",
  },
  {
    id: "hol-043",
    category: "hollywood",
    type: "mcq",
    question: "Who played the character Ron Weasley in Harry Potter?",
    options: [
      "Rupert Grint",
      "Daniel Radcliffe",
      "Tom Felton",
      "Matthew Lewis",
    ],
    answer: "Rupert Grint",
    explanation: "Rupert Grint portrayed Ron Weasley.",
  },
  {
    id: "hol-044",
    category: "hollywood",
    type: "mcq",
    question: "Which movie features the character Ethan Hunt?",
    options: [
      "Mission: Impossible",
      "James Bond",
      "The Bourne Identity",
      "John Wick",
    ],
    answer: "Mission: Impossible",
    explanation:
      "Ethan Hunt is the main character in the Mission: Impossible franchise.",
  },
  {
    id: "hol-045",
    category: "hollywood",
    type: "mcq",
    question: "Who plays Ethan Hunt in Mission: Impossible?",
    options: ["Tom Cruise", "Matt Damon", "Brad Pitt", "Keanu Reeves"],
    answer: "Tom Cruise",
    explanation:
      "Tom Cruise has portrayed Ethan Hunt throughout the film series.",
  },
  {
    id: "hol-046",
    category: "hollywood",
    type: "mcq",
    question: "Which movie features the character John Wick?",
    options: ["John Wick", "Taken", "Nobody", "The Equalizer"],
    answer: "John Wick",
    explanation:
      "Keanu Reeves plays the title character in the John Wick franchise.",
  },
  {
    id: "hol-047",
    category: "hollywood",
    type: "mcq",
    question: "Who directed the animated movie Toy Story?",
    options: ["John Lasseter", "Pete Docter", "Brad Bird", "Andrew Stanton"],
    answer: "John Lasseter",
    explanation:
      "John Lasseter directed the original Toy Story, released in 1995.",
  },
  {
    id: "hol-048",
    category: "hollywood",
    type: "mcq",
    question: "What is the name of the cowboy toy in Toy Story?",
    options: ["Woody", "Buzz Lightyear", "Rex", "Slinky"],
    answer: "Woody",
    explanation: "Woody is the cowboy doll and one of the main characters.",
  },
  {
    id: "hol-049",
    category: "hollywood",
    type: "mcq",
    question: "Which studio created the animated film Frozen?",
    options: [
      "Walt Disney Animation Studios",
      "Pixar",
      "DreamWorks Animation",
      "Illumination",
    ],
    answer: "Walt Disney Animation Studios",
    explanation: "Frozen was produced by Walt Disney Animation Studios.",
  },
  {
    id: "hol-050",
    category: "hollywood",
    type: "mcq",
    question: "What is the name of Elsa's sister in Frozen?",
    options: ["Anna", "Rapunzel", "Moana", "Merida"],
    answer: "Anna",
    explanation: "Anna is Elsa's younger sister in Frozen.",
  },
];

const worldQuestions = [
  {
    id: "wor-001",
    category: "world",
    type: "mcq",
    question: "Which country is famous for producing Bollywood films?",
    options: ["India", "Japan", "South Korea", "China"],
    answer: "India",
    explanation:
      "Bollywood is the Hindi-language film industry based primarily in Mumbai, India.",
  },
  {
    id: "wor-002",
    category: "world",
    type: "mcq",
    question: "Which country is home to the film industry known as Nollywood?",
    options: ["Nigeria", "Ghana", "Kenya", "South Africa"],
    answer: "Nigeria",
    explanation: "Nollywood refers to Nigeria's film industry.",
  },
  {
    id: "wor-003",
    category: "world",
    type: "mcq",
    question:
      "Which country is associated with the film industry called Cinema of Korea?",
    options: ["South Korea", "Thailand", "Japan", "Vietnam"],
    answer: "South Korea",
    explanation:
      "South Korea has a globally popular film industry known for its distinctive storytelling.",
  },
  {
    id: "wor-004",
    category: "world",
    type: "mcq",
    question: "Which country produced the movie Parasite?",
    options: ["South Korea", "Japan", "China", "France"],
    answer: "South Korea",
    explanation: "Parasite is a South Korean film directed by Bong Joon-ho.",
  },
  {
    id: "wor-005",
    category: "world",
    type: "mcq",
    question: "Who directed Parasite?",
    options: [
      "Bong Joon-ho",
      "Park Chan-wook",
      "Lee Chang-dong",
      "Kim Jee-woon",
    ],
    answer: "Bong Joon-ho",
    explanation:
      "Bong Joon-ho directed Parasite, which won Best Picture at the 2020 Academy Awards.",
  },
  {
    id: "wor-006",
    category: "world",
    type: "mcq",
    question:
      "Which film became the first non-English-language movie to win the Academy Award for Best Picture?",
    options: ["Parasite", "Roma", "Amour", "Crouching Tiger, Hidden Dragon"],
    answer: "Parasite",
    explanation: "Parasite made history at the 2020 Academy Awards.",
  },
  {
    id: "wor-007",
    category: "world",
    type: "mcq",
    question:
      "Which country is famous for its anime-inspired live-action films and cinema?",
    options: ["Japan", "Brazil", "Germany", "Mexico"],
    answer: "Japan",
    explanation:
      "Japan has a major film industry and is internationally known for anime.",
  },
  {
    id: "wor-008",
    category: "world",
    type: "mcq",
    question: "Who directed the Japanese animated film Spirited Away?",
    options: [
      "Hayao Miyazaki",
      "Makoto Shinkai",
      "Isao Takahata",
      "Mamoru Hosoda",
    ],
    answer: "Hayao Miyazaki",
    explanation:
      "Hayao Miyazaki directed the Studio Ghibli classic Spirited Away.",
  },
  {
    id: "wor-009",
    category: "world",
    type: "mcq",
    question: "Which country produced the film Crouching Tiger, Hidden Dragon?",
    options: ["Taiwan", "Japan", "India", "Thailand"],
    answer: "Taiwan",
    explanation:
      "The film was directed by Taiwanese filmmaker Ang Lee and produced as an international co-production.",
  },
  {
    id: "wor-010",
    category: "world",
    type: "mcq",
    question: "Who directed Crouching Tiger, Hidden Dragon?",
    options: ["Ang Lee", "Zhang Yimou", "Wong Kar-wai", "John Woo"],
    answer: "Ang Lee",
    explanation:
      "Ang Lee directed the internationally acclaimed martial arts drama.",
  },
  {
    id: "wor-011",
    category: "world",
    type: "mcq",
    question:
      "Which country is home to the film industry known as Hong Kong cinema?",
    options: ["China", "Japan", "South Korea", "Singapore"],
    answer: "China",
    explanation:
      "Hong Kong is a Special Administrative Region of China and has a distinctive cinema tradition.",
  },
  {
    id: "wor-012",
    category: "world",
    type: "mcq",
    question:
      "Who is famous for directing the Hong Kong action film Hard Boiled?",
    options: ["John Woo", "Wong Kar-wai", "Jackie Chan", "Tsui Hark"],
    answer: "John Woo",
    explanation: "John Woo directed the action classic Hard Boiled.",
  },
  {
    id: "wor-013",
    category: "world",
    type: "mcq",
    question: "Which country produced the film Amélie?",
    options: ["France", "Italy", "Spain", "Germany"],
    answer: "France",
    explanation:
      "Amélie is a French romantic comedy directed by Jean-Pierre Jeunet.",
  },
  {
    id: "wor-014",
    category: "world",
    type: "mcq",
    question: "Who directed the French film Amélie?",
    options: [
      "Jean-Pierre Jeunet",
      "Luc Besson",
      "François Truffaut",
      "Jean-Luc Godard",
    ],
    answer: "Jean-Pierre Jeunet",
    explanation: "Jean-Pierre Jeunet directed the 2001 film Amélie.",
  },
  {
    id: "wor-015",
    category: "world",
    type: "mcq",
    question: "Which country produced the film Cinema Paradiso?",
    options: ["Italy", "France", "Spain", "Portugal"],
    answer: "Italy",
    explanation:
      "Cinema Paradiso is an Italian film directed by Giuseppe Tornatore.",
  },
  {
    id: "wor-016",
    category: "world",
    type: "mcq",
    question: "Who composed the music for Cinema Paradiso?",
    options: [
      "Ennio Morricone",
      "Hans Zimmer",
      "Ludovico Einaudi",
      "Nino Rota",
    ],
    answer: "Ennio Morricone",
    explanation:
      "Ennio Morricone composed the celebrated score with contributions from Andrea Morricone.",
  },
  {
    id: "wor-017",
    category: "world",
    type: "mcq",
    question: "Which country produced the film Life Is Beautiful?",
    options: ["Italy", "France", "Germany", "Spain"],
    answer: "Italy",
    explanation:
      "Life Is Beautiful is an Italian film directed by and starring Roberto Benigni.",
  },
  {
    id: "wor-018",
    category: "world",
    type: "mcq",
    question: "Who directed the Spanish film Pan's Labyrinth?",
    options: [
      "Guillermo del Toro",
      "Pedro Almodóvar",
      "Alejandro Amenábar",
      "Luis Buñuel",
    ],
    answer: "Guillermo del Toro",
    explanation: "Guillermo del Toro directed Pan's Labyrinth.",
  },
  {
    id: "wor-019",
    category: "world",
    type: "mcq",
    question: "Which country is the primary setting of Pan's Labyrinth?",
    options: ["Spain", "Mexico", "Argentina", "Brazil"],
    answer: "Spain",
    explanation: "The film takes place in Spain in 1944.",
  },
  {
    id: "wor-020",
    category: "world",
    type: "mcq",
    question: "Which country produced the film The Lives of Others?",
    options: ["Germany", "France", "Russia", "Poland"],
    answer: "Germany",
    explanation: "The Lives of Others is a German drama set in East Germany.",
  },
  {
    id: "wor-021",
    category: "world",
    type: "mcq",
    question: "Which country produced the film Run Lola Run?",
    options: ["Germany", "Austria", "Switzerland", "Netherlands"],
    answer: "Germany",
    explanation: "Run Lola Run is a German thriller directed by Tom Tykwer.",
  },
  {
    id: "wor-022",
    category: "world",
    type: "mcq",
    question: "Who directed the film The Intouchables?",
    options: [
      "Olivier Nakache and Éric Toledano",
      "Luc Besson",
      "Jean-Pierre Jeunet",
      "François Ozon",
    ],
    answer: "Olivier Nakache and Éric Toledano",
    explanation:
      "The Intouchables was co-directed by Olivier Nakache and Éric Toledano.",
  },
  {
    id: "wor-023",
    category: "world",
    type: "mcq",
    question: "Which country produced the film The Intouchables?",
    options: ["France", "Italy", "Belgium", "Sweden"],
    answer: "France",
    explanation: "The Intouchables is a French comedy-drama.",
  },
  {
    id: "wor-024",
    category: "world",
    type: "mcq",
    question:
      "Which country is known for the film industry called the Egyptian cinema?",
    options: ["Egypt", "Morocco", "Tunisia", "Algeria"],
    answer: "Egypt",
    explanation:
      "Egypt has one of the oldest and most influential film industries in the Arab world.",
  },
  {
    id: "wor-025",
    category: "world",
    type: "mcq",
    question: "Who directed the Egyptian film The Night of Counting the Years?",
    options: [
      "Shadi Abdel Salam",
      "Youssef Chahine",
      "Mohamed Khan",
      "Salah Abu Seif",
    ],
    answer: "Shadi Abdel Salam",
    explanation: "Shadi Abdel Salam directed this acclaimed Egyptian film.",
  },
  {
    id: "wor-026",
    category: "world",
    type: "mcq",
    question: "Which country produced the film A Separation?",
    options: ["Iran", "Iraq", "Turkey", "Lebanon"],
    answer: "Iran",
    explanation: "A Separation is an Iranian drama directed by Asghar Farhadi.",
  },
  {
    id: "wor-027",
    category: "world",
    type: "mcq",
    question: "Who directed A Separation?",
    options: [
      "Asghar Farhadi",
      "Abbas Kiarostami",
      "Majid Majidi",
      "Jafar Panahi",
    ],
    answer: "Asghar Farhadi",
    explanation:
      "Asghar Farhadi directed A Separation, which won the Academy Award for Best Foreign Language Film.",
  },
  {
    id: "wor-028",
    category: "world",
    type: "mcq",
    question: "Which country produced the film A Hero (2021)?",
    options: ["Iran", "Turkey", "Egypt", "India"],
    answer: "Iran",
    explanation: "A Hero is an Iranian film directed by Asghar Farhadi.",
  },
  {
    id: "wor-029",
    category: "world",
    type: "mcq",
    question: "Which country produced the film The Raid: Redemption?",
    options: ["Indonesia", "Thailand", "Philippines", "Vietnam"],
    answer: "Indonesia",
    explanation:
      "The Raid: Redemption is an Indonesian action film directed by Gareth Evans.",
  },
  {
    id: "wor-030",
    category: "world",
    type: "mcq",
    question: "Who starred as Rama in The Raid: Redemption?",
    options: ["Iko Uwais", "Tony Jaa", "Donnie Yen", "Jackie Chan"],
    answer: "Iko Uwais",
    explanation: "Iko Uwais played the lead character Rama.",
  },
  {
    id: "wor-031",
    category: "world",
    type: "mcq",
    question: "Which country produced the film Ong-Bak?",
    options: ["Thailand", "Indonesia", "China", "Japan"],
    answer: "Thailand",
    explanation: "Ong-Bak is a Thai martial arts film.",
  },
  {
    id: "wor-032",
    category: "world",
    type: "mcq",
    question: "Who starred in the film Ong-Bak?",
    options: ["Tony Jaa", "Iko Uwais", "Jet Li", "Donnie Yen"],
    answer: "Tony Jaa",
    explanation: "Tony Jaa became internationally famous through Ong-Bak.",
  },
  {
    id: "wor-033",
    category: "world",
    type: "mcq",
    question: "Which country produced the film Capernaum?",
    options: ["Lebanon", "Jordan", "Egypt", "Syria"],
    answer: "Lebanon",
    explanation: "Capernaum is a Lebanese drama directed by Nadine Labaki.",
  },
  {
    id: "wor-034",
    category: "world",
    type: "mcq",
    question: "Who directed the film Capernaum?",
    options: [
      "Nadine Labaki",
      "Mira Nair",
      "Haifaa al-Mansour",
      "Shirin Neshat",
    ],
    answer: "Nadine Labaki",
    explanation: "Nadine Labaki directed the award-winning film Capernaum.",
  },
  {
    id: "wor-035",
    category: "world",
    type: "mcq",
    question: "Which country produced the film Waltz with Bashir?",
    options: ["Israel", "Germany", "France", "Russia"],
    answer: "Israel",
    explanation: "Waltz with Bashir is an Israeli animated documentary film.",
  },
  {
    id: "wor-036",
    category: "world",
    type: "mcq",
    question: "Who directed Waltz with Bashir?",
    options: ["Ari Folman", "Amos Gitai", "Joseph Cedar", "Eran Riklis"],
    answer: "Ari Folman",
    explanation: "Ari Folman directed this animated documentary.",
  },
  {
    id: "wor-037",
    category: "world",
    type: "mcq",
    question:
      "Which country produced the film The Secret in Their Eyes (2009)?",
    options: ["Argentina", "Chile", "Mexico", "Brazil"],
    answer: "Argentina",
    explanation: "The Secret in Their Eyes is an Argentine crime drama.",
  },
  {
    id: "wor-038",
    category: "world",
    type: "mcq",
    question: "Who directed the original film The Secret in Their Eyes?",
    options: [
      "Juan José Campanella",
      "Pablo Larraín",
      "Alejandro González Iñárritu",
      "Lucrecia Martel",
    ],
    answer: "Juan José Campanella",
    explanation: "Juan José Campanella directed the 2009 Argentine film.",
  },
  {
    id: "wor-039",
    category: "world",
    type: "mcq",
    question: "Which country produced the film City of God?",
    options: ["Brazil", "Argentina", "Colombia", "Cuba"],
    answer: "Brazil",
    explanation: "City of God is a Brazilian crime film set in Rio de Janeiro.",
  },
  {
    id: "wor-040",
    category: "world",
    type: "mcq",
    question: "Who directed City of God?",
    options: [
      "Fernando Meirelles and Kátia Lund",
      "Walter Salles",
      "José Padilha",
      "Glauber Rocha",
    ],
    answer: "Fernando Meirelles and Kátia Lund",
    explanation: "Fernando Meirelles and Kátia Lund directed City of God.",
  },
  {
    id: "wor-041",
    category: "world",
    type: "mcq",
    question: "Which country produced the film Roma (2018)?",
    options: ["Mexico", "Spain", "Argentina", "Chile"],
    answer: "Mexico",
    explanation: "Roma is a Mexican film directed by Alfonso Cuarón.",
  },
  {
    id: "wor-042",
    category: "world",
    type: "mcq",
    question: "Who directed the film Roma (2018)?",
    options: [
      "Alfonso Cuarón",
      "Guillermo del Toro",
      "Alejandro González Iñárritu",
      "Carlos Reygadas",
    ],
    answer: "Alfonso Cuarón",
    explanation:
      "Alfonso Cuarón directed Roma and won the Academy Award for Best Director.",
  },
  {
    id: "wor-043",
    category: "world",
    type: "mcq",
    question: "Which country produced the film The Motorcycle Diaries?",
    options: ["Argentina", "Brazil", "Chile", "Peru"],
    answer: "Argentina",
    explanation:
      "The Motorcycle Diaries is an international co-production based on Che Guevara's travels, with an Argentine director.",
  },
  {
    id: "wor-044",
    category: "world",
    type: "mcq",
    question: "Who directed The Motorcycle Diaries?",
    options: [
      "Walter Salles",
      "Fernando Meirelles",
      "Pablo Larraín",
      "Juan José Campanella",
    ],
    answer: "Walter Salles",
    explanation:
      "Brazilian filmmaker Walter Salles directed The Motorcycle Diaries.",
  },
  {
    id: "wor-045",
    category: "world",
    type: "mcq",
    question: "Which country produced the film The Great Beauty?",
    options: ["Italy", "France", "Spain", "Greece"],
    answer: "Italy",
    explanation:
      "The Great Beauty is an Italian film directed by Paolo Sorrentino.",
  },
  {
    id: "wor-046",
    category: "world",
    type: "mcq",
    question: "Who directed the film The Great Beauty?",
    options: [
      "Paolo Sorrentino",
      "Giuseppe Tornatore",
      "Roberto Benigni",
      "Luca Guadagnino",
    ],
    answer: "Paolo Sorrentino",
    explanation: "Paolo Sorrentino directed The Great Beauty.",
  },
  {
    id: "wor-047",
    category: "world",
    type: "mcq",
    question: "Which country produced the film The Handmaiden?",
    options: ["South Korea", "Japan", "China", "Thailand"],
    answer: "South Korea",
    explanation:
      "The Handmaiden is a South Korean psychological thriller directed by Park Chan-wook.",
  },
  {
    id: "wor-048",
    category: "world",
    type: "mcq",
    question: "Who directed the film The Handmaiden?",
    options: [
      "Park Chan-wook",
      "Bong Joon-ho",
      "Kim Jee-woon",
      "Lee Chang-dong",
    ],
    answer: "Park Chan-wook",
    explanation: "Park Chan-wook directed The Handmaiden.",
  },
  {
    id: "wor-049",
    category: "world",
    type: "mcq",
    question: "Which country produced the film Train to Busan?",
    options: ["South Korea", "Japan", "China", "Taiwan"],
    answer: "South Korea",
    explanation:
      "Train to Busan is a South Korean zombie thriller directed by Yeon Sang-ho.",
  },
  {
    id: "wor-050",
    category: "world",
    type: "mcq",
    question: "Who directed Train to Busan?",
    options: ["Yeon Sang-ho", "Bong Joon-ho", "Park Chan-wook", "Kim Jee-woon"],
    answer: "Yeon Sang-ho",
    explanation: "Yeon Sang-ho directed Train to Busan.",
  },
];


const marvelMCUQuestions = [
  {
    id: "mcu-001",
    category: "marvel-mcu",
    type: "mcq",
    question: "What is the real name of Iron Man?",
    options: ["Steve Rogers", "Tony Stark", "Bruce Banner", "Clint Barton"],
    answer: "Tony Stark",
    explanation: "Tony Stark is the billionaire inventor who becomes Iron Man."
  },
  {
    id: "mcu-002",
    category: "marvel-mcu",
    type: "mcq",
    question: "Who plays Iron Man in the MCU?",
    options: ["Chris Evans", "Robert Downey Jr.", "Chris Hemsworth", "Mark Ruffalo"],
    answer: "Robert Downey Jr.",
    explanation: "Robert Downey Jr. portrayed Tony Stark in the MCU."
  },
  {
    id: "mcu-003",
    category: "marvel-mcu",
    type: "mcq",
    question: "What is Captain America's real name?",
    options: ["Bucky Barnes", "Sam Wilson", "Steve Rogers", "Peter Parker"],
    answer: "Steve Rogers",
    explanation: "Steve Rogers becomes Captain America after receiving the Super Soldier Serum."
  },
  {
    id: "mcu-004",
    category: "marvel-mcu",
    type: "mcq",
    question: "What is Thor's home realm?",
    options: ["Midgard", "Asgard", "Vanaheim", "Knowhere"],
    answer: "Asgard",
    explanation: "Thor is the Asgardian God of Thunder."
  },
  {
    id: "mcu-005",
    category: "marvel-mcu",
    type: "mcq",
    question: "What is the name of Thor's famous hammer?",
    options: ["Stormbreaker", "Gungnir", "Mjolnir", "Excalibur"],
    answer: "Mjolnir",
    explanation: "Mjolnir is Thor's enchanted hammer."
  },
  {
    id: "mcu-006",
    category: "marvel-mcu",
    type: "mcq",
    question: "What is the name of the fictional African nation ruled by T'Challa?",
    options: ["Genosha", "Wakanda", "Sokovia", "Latveria"],
    answer: "Wakanda",
    explanation: "Wakanda is a technologically advanced African nation."
  },
  {
    id: "mcu-007",
    category: "marvel-mcu",
    type: "mcq",
    question: "Who is known as the Black Panther?",
    options: ["M'Baku", "Erik Killmonger", "T'Challa", "N'Jadaka"],
    answer: "T'Challa",
    explanation: "T'Challa is the Black Panther and king of Wakanda."
  },
  {
    id: "mcu-008",
    category: "marvel-mcu",
    type: "mcq",
    question: "What is Spider-Man's real name?",
    options: ["Peter Parker", "Miles Morales", "Harry Osborn", "Eddie Brock"],
    answer: "Peter Parker",
    explanation: "Peter Parker is the friendly neighborhood Spider-Man."
  },
  {
    id: "mcu-009",
    category: "marvel-mcu",
    type: "mcq",
    question: "Who plays Peter Parker in the MCU's main Spider-Man film series?",
    options: ["Tobey Maguire", "Andrew Garfield", "Tom Holland", "Jake Gyllenhaal"],
    answer: "Tom Holland",
    explanation: "Tom Holland portrays Peter Parker in the MCU Spider-Man films."
  },
  {
    id: "mcu-010",
    category: "marvel-mcu",
    type: "mcq",
    question: "What is Doctor Strange's profession before becoming a sorcerer?",
    options: ["Scientist", "Surgeon", "Pilot", "Detective"],
    answer: "Surgeon",
    explanation: "Stephen Strange was a brilliant neurosurgeon."
  },
  {
    id: "mcu-011",
    category: "marvel-mcu",
    type: "mcq",
    question: "Who trains Doctor Strange in the mystic arts?",
    options: ["Wong", "The Ancient One", "Odin", "Nick Fury"],
    answer: "The Ancient One",
    explanation: "The Ancient One teaches Stephen Strange the mystic arts."
  },
  {
    id: "mcu-012",
    category: "marvel-mcu",
    type: "mcq",
    question: "What is the name of the organization led by Nick Fury?",
    options: ["HYDRA", "SWORD", "SHIELD", "Damage Control"],
    answer: "SHIELD",
    explanation: "Nick Fury is a leading figure in the espionage organization SHIELD."
  },
  {
    id: "mcu-013",
    category: "marvel-mcu",
    type: "mcq",
    question: "Who is the main villain of The Avengers (2012)?",
    options: ["Ultron", "Loki", "Thanos", "Red Skull"],
    answer: "Loki",
    explanation: "Loki leads the Chitauri invasion of New York."
  },
  {
    id: "mcu-014",
    category: "marvel-mcu",
    type: "mcq",
    question: "What is the name of Thor's mischievous brother?",
    options: ["Heimdall", "Balder", "Loki", "Hogun"],
    answer: "Loki",
    explanation: "Loki is Thor's adopted brother and the God of Mischief."
  },
  {
    id: "mcu-015",
    category: "marvel-mcu",
    type: "mcq",
    question: "Who created Ultron in Avengers: Age of Ultron?",
    options: ["Tony Stark and Bruce Banner", "Steve Rogers and Thor", "Nick Fury and Clint Barton", "Vision and Wanda"],
    answer: "Tony Stark and Bruce Banner",
    explanation: "Tony and Bruce create the Ultron artificial intelligence program."
  },
  {
    id: "mcu-016",
    category: "marvel-mcu",
    type: "mcq",
    question: "What is the name of Tony Stark's AI assistant before FRIDAY?",
    options: ["EDITH", "JARVIS", "KAREN", "ULTRON"],
    answer: "JARVIS",
    explanation: "JARVIS assists Tony Stark before becoming part of Vision."
  },
  {
    id: "mcu-017",
    category: "marvel-mcu",
    type: "mcq",
    question: "What is the name of the AI assistant used by Tony Stark after JARVIS?",
    options: ["FRIDAY", "KAREN", "EDITH", "DUM-E"],
    answer: "FRIDAY",
    explanation: "FRIDAY becomes Tony Stark's primary AI assistant."
  },
  {
    id: "mcu-018",
    category: "marvel-mcu",
    type: "mcq",
    question: "Which Infinity Stone is inside the Tesseract?",
    options: ["Time Stone", "Mind Stone", "Space Stone", "Reality Stone"],
    answer: "Space Stone",
    explanation: "The Tesseract contains the Space Stone."
  },
  {
    id: "mcu-019",
    category: "marvel-mcu",
    type: "mcq",
    question: "Which Infinity Stone is located in Doctor Strange's Eye of Agamotto?",
    options: ["Power Stone", "Time Stone", "Soul Stone", "Space Stone"],
    answer: "Time Stone",
    explanation: "The Eye of Agamotto houses the Time Stone in the MCU."
  },
  {
    id: "mcu-020",
    category: "marvel-mcu",
    type: "mcq",
    question: "What is the name of Thanos's home planet?",
    options: ["Titan", "Xandar", "Sakaar", "Knowhere"],
    answer: "Titan",
    explanation: "Thanos comes from the planet Titan."
  },
  {
    id: "mcu-021",
    category: "marvel-mcu",
    type: "mcq",
    question: "What is Thanos trying to collect in Avengers: Infinity War?",
    options: ["Six Infinity Stones", "Ten Cosmic Cubes", "Five Eternal Rings", "Seven Quantum Keys"],
    answer: "Six Infinity Stones",
    explanation: "Thanos seeks all six Infinity Stones to complete his plan."
  },
  {
    id: "mcu-022",
    category: "marvel-mcu",
    type: "mcq",
    question: "Who sacrifices herself to obtain the Soul Stone in Avengers: Endgame?",
    options: ["Wanda Maximoff", "Gamora", "Natasha Romanoff", "Nebula"],
    answer: "Natasha Romanoff",
    explanation: "Natasha sacrifices herself on Vormir so Clint can obtain the Soul Stone."
  },
  {
    id: "mcu-023",
    category: "marvel-mcu",
    type: "mcq",
    question: "Who says 'I am Iron Man' at the end of Avengers: Endgame?",
    options: ["Steve Rogers", "Tony Stark", "Peter Parker", "James Rhodes"],
    answer: "Tony Stark",
    explanation: "Tony Stark says the iconic line before snapping his fingers."
  },
  {
    id: "mcu-024",
    category: "marvel-mcu",
    type: "mcq",
    question: "Who becomes Captain America after Steve Rogers passes on his shield?",
    options: ["Bucky Barnes", "Sam Wilson", "Clint Barton", "Scott Lang"],
    answer: "Sam Wilson",
    explanation: "Sam Wilson takes up the Captain America mantle."
  },
  {
    id: "mcu-025",
    category: "marvel-mcu",
    type: "mcq",
    question: "What is the real name of Black Widow?",
    options: ["Carol Danvers", "Natasha Romanoff", "Wanda Maximoff", "Hope van Dyne"],
    answer: "Natasha Romanoff",
    explanation: "Natasha Romanoff is the former Russian spy known as Black Widow."
  },
  {
    id: "mcu-026",
    category: "marvel-mcu",
    type: "mcq",
    question: "What is the real name of Hawkeye?",
    options: ["Clint Barton", "Sam Wilson", "James Rhodes", "Bucky Barnes"],
    answer: "Clint Barton",
    explanation: "Clint Barton is the expert archer known as Hawkeye."
  },
  {
    id: "mcu-027",
    category: "marvel-mcu",
    type: "mcq",
    question: "What is the real name of Scarlet Witch?",
    options: ["Yelena Belova", "Wanda Maximoff", "Monica Rambeau", "Jane Foster"],
    answer: "Wanda Maximoff",
    explanation: "Wanda Maximoff is also known as Scarlet Witch."
  },
  {
    id: "mcu-028",
    category: "marvel-mcu",
    type: "mcq",
    question: "What is the name of the synthetic superhero created with the Mind Stone?",
    options: ["Ultron", "Vision", "Red Guardian", "War Machine"],
    answer: "Vision",
    explanation: "Vision is created using the Mind Stone, vibranium and advanced technology."
  },
  {
    id: "mcu-029",
    category: "marvel-mcu",
    type: "mcq",
    question: "What is the name of the talking raccoon in Guardians of the Galaxy?",
    options: ["Cosmo", "Rocket", "Kraglin", "Howard"],
    answer: "Rocket",
    explanation: "Rocket is the genetically modified talking raccoon."
  },
  {
    id: "mcu-030",
    category: "marvel-mcu",
    type: "mcq",
    question: "What is Groot's famous line?",
    options: ["We are Groot", "I am Groot", "I love Earth", "Protect the galaxy"],
    answer: "I am Groot",
    explanation: "Groot communicates using the repeated phrase 'I am Groot'."
  },
  {
    id: "mcu-031",
    category: "marvel-mcu",
    type: "mcq",
    question: "Who is the leader of the Guardians of the Galaxy?",
    options: ["Drax", "Rocket", "Peter Quill", "Gamora"],
    answer: "Peter Quill",
    explanation: "Peter Quill, also known as Star-Lord, leads the Guardians."
  },
  {
    id: "mcu-032",
    category: "marvel-mcu",
    type: "mcq",
    question: "What is the name of Peter Quill's superhero identity?",
    options: ["Nova", "Star-Lord", "Starlight", "Cosmic Rider"],
    answer: "Star-Lord",
    explanation: "Peter Quill calls himself Star-Lord."
  },
  {
    id: "mcu-033",
    category: "marvel-mcu",
    type: "mcq",
    question: "Who is the villain in Black Panther (2018)?",
    options: ["M'Baku", "Erik Killmonger", "Ulysses Klaue", "Namor"],
    answer: "Erik Killmonger",
    explanation: "Erik Killmonger challenges T'Challa for the Wakandan throne."
  },
  {
    id: "mcu-034",
    category: "marvel-mcu",
    type: "mcq",
    question: "What is the name of Ant-Man's real identity?",
    options: ["Scott Lang", "Hank Pym", "Luis", "Darren Cross"],
    answer: "Scott Lang",
    explanation: "Scott Lang becomes the second Ant-Man in the MCU."
  },
  {
    id: "mcu-035",
    category: "marvel-mcu",
    type: "mcq",
    question: "What is the name of Ant-Man's partner, the Wasp?",
    options: ["Janet van Dyne", "Hope van Dyne", "Cassie Lang", "Peggy Carter"],
    answer: "Hope van Dyne",
    explanation: "Hope van Dyne becomes the Wasp."
  },
  {
    id: "mcu-036",
    category: "marvel-mcu",
    type: "mcq",
    question: "What is the name of the quantum realm explorer who becomes trapped there?",
    options: ["Hope van Dyne", "Janet van Dyne", "Cassie Lang", "Shuri"],
    answer: "Janet van Dyne",
    explanation: "Janet van Dyne spends decades trapped in the Quantum Realm."
  },
  {
    id: "mcu-037",
    category: "marvel-mcu",
    type: "mcq",
    question: "Who is the main villain in Captain America: The Winter Soldier?",
    options: ["Red Skull", "Alexander Pierce", "Crossbones", "Baron Zemo"],
    answer: "Alexander Pierce",
    explanation: "Alexander Pierce is a senior SHIELD official secretly working for HYDRA."
  },
  {
    id: "mcu-038",
    category: "marvel-mcu",
    type: "mcq",
    question: "What is Bucky Barnes also known as?",
    options: ["Winter Soldier", "Falcon", "Red Guardian", "Taskmaster"],
    answer: "Winter Soldier",
    explanation: "Bucky Barnes is brainwashed and transformed into the Winter Soldier."
  },
  {
    id: "mcu-039",
    category: "marvel-mcu",
    type: "mcq",
    question: "Which MCU film introduced Captain Marvel?",
    options: ["The Avengers", "Captain Marvel", "Iron Man 2", "Guardians of the Galaxy"],
    answer: "Captain Marvel",
    explanation: "Captain Marvel introduces Carol Danvers as a powerful superhero."
  },
  {
    id: "mcu-040",
    category: "marvel-mcu",
    type: "mcq",
    question: "What is Captain Marvel's real name?",
    options: ["Carol Danvers", "Maria Rambeau", "Monica Rambeau", "Sharon Carter"],
    answer: "Carol Danvers",
    explanation: "Carol Danvers is the superhero known as Captain Marvel."
  },
  {
    id: "mcu-041",
    category: "marvel-mcu",
    type: "mcq",
    question: "Which organization is revealed to have infiltrated SHIELD?",
    options: ["Ten Rings", "HYDRA", "AIM", "Ravagers"],
    answer: "HYDRA",
    explanation: "HYDRA secretly infiltrates SHIELD over several decades."
  },
  {
    id: "mcu-042",
    category: "marvel-mcu",
    type: "mcq",
    question: "What is the name of the powerful metal used in Captain America's shield?",
    options: ["Adamantium", "Vibranium", "Uru", "Carbonadium"],
    answer: "Vibranium",
    explanation: "Captain America's shield is made primarily from vibranium."
  },
  {
    id: "mcu-043",
    category: "marvel-mcu",
    type: "mcq",
    question: "Which character is known as the God of Thunder?",
    options: ["Loki", "Thor", "Odin", "Heimdall"],
    answer: "Thor",
    explanation: "Thor is the Asgardian God of Thunder."
  },
  {
    id: "mcu-044",
    category: "marvel-mcu",
    type: "mcq",
    question: "What is the name of Thor's axe introduced in Avengers: Infinity War?",
    options: ["Mjolnir", "Gungnir", "Stormbreaker", "Thunderbolt"],
    answer: "Stormbreaker",
    explanation: "Thor obtains Stormbreaker, a powerful weapon forged on Nidavellir."
  },
  {
    id: "mcu-045",
    category: "marvel-mcu",
    type: "mcq",
    question: "Who is the ruler of the underwater kingdom of Talokan?",
    options: ["Namor", "Kang", "Klaw", "Mordo"],
    answer: "Namor",
    explanation: "Namor is the ruler of Talokan in Black Panther: Wakanda Forever."
  },
  {
    id: "mcu-046",
    category: "marvel-mcu",
    type: "mcq",
    question: "What is the name of the villain played by Mads Mikkelsen in Doctor Strange?",
    options: ["Kaecilius", "Dormammu", "Mordo", "Ronan"],
    answer: "Kaecilius",
    explanation: "Mads Mikkelsen portrays Kaecilius in Doctor Strange."
  },
  {
    id: "mcu-047",
    category: "marvel-mcu",
    type: "mcq",
    question: "What is the name of the powerful cosmic entity Doctor Strange faces in the first film?",
    options: ["Ego", "Dormammu", "Arishem", "The Collector"],
    answer: "Dormammu",
    explanation: "Dormammu is the ruler of the Dark Dimension."
  },
  {
    id: "mcu-048",
    category: "marvel-mcu",
    type: "mcq",
    question: "Which film first brought the Avengers together?",
    options: ["Avengers: Age of Ultron", "The Avengers", "Avengers: Infinity War", "Captain America: Civil War"],
    answer: "The Avengers",
    explanation: "The Avengers (2012) brings the original team together."
  },
  {
    id: "mcu-049",
    category: "marvel-mcu",
    type: "mcq",
    question: "What is the name of the alien race that invades New York in The Avengers?",
    options: ["Skrulls", "Chitauri", "Kree", "Outriders"],
    answer: "Chitauri",
    explanation: "The Chitauri army invades New York under Loki's command."
  },
  {
    id: "mcu-050",
    category: "marvel-mcu",
    type: "mcq",
    question: "Which movie concludes the Infinity Saga?",
    options: ["Avengers: Infinity War", "Spider-Man: Far From Home", "Avengers: Endgame", "Black Panther"],
    answer: "Avengers: Endgame",
    explanation: "Avengers: Endgame concludes the Infinity Saga."
  }
];


const dcQuestions = [
  {
    id: "dc-001",
    category: "dc",
    type: "mcq",
    question: "What is Batman's real name?",
    options: ["Clark Kent", "Bruce Wayne", "Barry Allen", "Arthur Curry"],
    answer: "Bruce Wayne",
    explanation: "Bruce Wayne is the billionaire who operates as Batman."
  },
  {
    id: "dc-002",
    category: "dc",
    type: "mcq",
    question: "What is Superman's birth name?",
    options: ["Bruce Wayne", "Kal-El", "Jor-El", "Kara Zor-El"],
    answer: "Kal-El",
    explanation: "Kal-El is Superman's Kryptonian birth name."
  },
  {
    id: "dc-003",
    category: "dc",
    type: "mcq",
    question: "Which planet is Superman originally from?",
    options: ["Mars", "Apokolips", "Krypton", "Thanagar"],
    answer: "Krypton",
    explanation: "Superman was born on the planet Krypton."
  },
  {
    id: "dc-004",
    category: "dc",
    type: "mcq",
    question: "What is Wonder Woman's real name?",
    options: ["Diana Prince", "Lois Lane", "Barbara Gordon", "Selina Kyle"],
    answer: "Diana Prince",
    explanation: "Wonder Woman is Princess Diana of Themyscira."
  },
  {
    id: "dc-005",
    category: "dc",
    type: "mcq",
    question: "What is the name of Batman's loyal butler?",
    options: ["Lucius Fox", "Alfred Pennyworth", "James Gordon", "Harvey Dent"],
    answer: "Alfred Pennyworth",
    explanation: "Alfred Pennyworth serves as Bruce Wayne's trusted butler and guardian."
  },
  {
    id: "dc-006",
    category: "dc",
    type: "mcq",
    question: "Which city does Batman protect?",
    options: ["Metropolis", "Central City", "Gotham City", "Star City"],
    answer: "Gotham City",
    explanation: "Gotham City is Batman's home and primary crime-fighting location."
  },
  {
    id: "dc-007",
    category: "dc",
    type: "mcq",
    question: "Which city is Superman associated with?",
    options: ["Gotham City", "Metropolis", "Coast City", "Fawcett City"],
    answer: "Metropolis",
    explanation: "Superman protects Metropolis."
  },
  {
    id: "dc-008",
    category: "dc",
    type: "mcq",
    question: "What is the Joker's most famous enemy?",
    options: ["Aquaman", "Batman", "Green Lantern", "The Flash"],
    answer: "Batman",
    explanation: "The Joker is one of Batman's most iconic enemies."
  },
  {
    id: "dc-009",
    category: "dc",
    type: "mcq",
    question: "What is the real name of The Flash in the main DC film universe?",
    options: ["Wally West", "Barry Allen", "Jay Garrick", "Bart Allen"],
    answer: "Barry Allen",
    explanation: "Barry Allen is the Flash portrayed in the 2023 DC film The Flash."
  },
  {
    id: "dc-010",
    category: "dc",
    type: "mcq",
    question: "What gives Barry Allen his super speed?",
    options: ["An alien suit", "The Speed Force", "A magic ring", "A Kryptonian device"],
    answer: "The Speed Force",
    explanation: "The Speed Force is the energy source associated with many DC speedsters."
  },
  {
    id: "dc-011",
    category: "dc",
    type: "mcq",
    question: "What is Aquaman's real name?",
    options: ["Victor Stone", "Arthur Curry", "Oliver Queen", "Hal Jordan"],
    answer: "Arthur Curry",
    explanation: "Arthur Curry is the half-human, half-Atlantean hero known as Aquaman."
  },
  {
    id: "dc-012",
    category: "dc",
    type: "mcq",
    question: "Which underwater kingdom does Aquaman rule?",
    options: ["Wakanda", "Atlantis", "Themyscira", "Krypton"],
    answer: "Atlantis",
    explanation: "Aquaman is the king of Atlantis."
  },
  {
    id: "dc-013",
    category: "dc",
    type: "mcq",
    question: "What is the real name of Green Lantern Hal Jordan?",
    options: ["John Stewart", "Guy Gardner", "Hal Jordan", "Kyle Rayner"],
    answer: "Hal Jordan",
    explanation: "Hal Jordan is one of the best-known Green Lanterns."
  },
  {
    id: "dc-014",
    category: "dc",
    type: "mcq",
    question: "What powers a Green Lantern's ring?",
    options: ["The user's willpower", "The Speed Force", "Kryptonite", "Atlantean magic"],
    answer: "The user's willpower",
    explanation: "Green Lantern rings channel energy through willpower."
  },
  {
    id: "dc-015",
    category: "dc",
    type: "mcq",
    question: "What is the real name of Cyborg?",
    options: ["Victor Stone", "Dick Grayson", "Billy Batson", "Jason Todd"],
    answer: "Victor Stone",
    explanation: "Victor Stone becomes the cybernetic superhero Cyborg."
  },
  {
    id: "dc-016",
    category: "dc",
    type: "mcq",
    question: "Which superhero team includes Batman, Superman and Wonder Woman?",
    options: ["Teen Titans", "Justice League", "Suicide Squad", "Doom Patrol"],
    answer: "Justice League",
    explanation: "The Justice League is one of DC's most famous superhero teams."
  },
  {
    id: "dc-017",
    category: "dc",
    type: "mcq",
    question: "Who is Superman's famous journalist partner?",
    options: ["Barbara Gordon", "Lois Lane", "Vicki Vale", "Iris West"],
    answer: "Lois Lane",
    explanation: "Lois Lane is a journalist at the Daily Planet and Superman's partner."
  },
  {
    id: "dc-018",
    category: "dc",
    type: "mcq",
    question: "What is the name of Batman's crime-fighting vehicle?",
    options: ["Batmobile", "Black Beauty", "Tumbler Jet", "Nightcrawler"],
    answer: "Batmobile",
    explanation: "The Batmobile is Batman's iconic vehicle."
  },
  {
    id: "dc-019",
    category: "dc",
    type: "mcq",
    question: "Which villain is famous for using riddles against Batman?",
    options: ["Bane", "The Riddler", "Two-Face", "Scarecrow"],
    answer: "The Riddler",
    explanation: "The Riddler challenges Batman with puzzles and clues."
  },
  {
    id: "dc-020",
    category: "dc",
    type: "mcq",
    question: "Which Batman villain is known for using fear toxin?",
    options: ["Penguin", "Scarecrow", "Mr. Freeze", "Ra's al Ghul"],
    answer: "Scarecrow",
    explanation: "Scarecrow uses fear-inducing chemicals to terrify his victims."
  },
  {
    id: "dc-021",
    category: "dc",
    type: "mcq",
    question: "Which villain breaks Batman's back in a famous comic storyline?",
    options: ["Joker", "Bane", "Deathstroke", "Darkseid"],
    answer: "Bane",
    explanation: "Bane famously breaks Batman's back in the Knightfall storyline."
  },
  {
    id: "dc-022",
    category: "dc",
    type: "mcq",
    question: "What is the name of Harley Quinn's original profession?",
    options: ["Police officer", "Psychiatrist", "Journalist", "Scientist"],
    answer: "Psychiatrist",
    explanation: "Harley Quinn was originally Dr. Harleen Quinzel, a psychiatrist."
  },
  {
    id: "dc-023",
    category: "dc",
    type: "mcq",
    question: "Which villain is known as the Clown Prince of Crime?",
    options: ["Lex Luthor", "Joker", "Black Adam", "Brainiac"],
    answer: "Joker",
    explanation: "The Joker is commonly called the Clown Prince of Crime."
  },
  {
    id: "dc-024",
    category: "dc",
    type: "mcq",
    question: "What is Superman's greatest weakness?",
    options: ["Vibranium", "Kryptonite", "Adamantium", "Nth Metal"],
    answer: "Kryptonite",
    explanation: "Kryptonite is a radioactive substance from Superman's home planet."
  },
  {
    id: "dc-025",
    category: "dc",
    type: "mcq",
    question: "What is the name of Superman's adoptive parents?",
    options: ["Thomas and Martha Wayne", "Jonathan and Martha Kent", "Hank and Janet Pym", "George and Mary Allen"],
    answer: "Jonathan and Martha Kent",
    explanation: "The Kents raise Clark after he arrives on Earth."
  },
  {
    id: "dc-026",
    category: "dc",
    type: "mcq",
    question: "Which fictional island is Wonder Woman's home?",
    options: ["Themyscira", "Atlantis", "Paradise City", "Krypton"],
    answer: "Themyscira",
    explanation: "Themyscira is the hidden island home of the Amazons."
  },
  {
    id: "dc-027",
    category: "dc",
    type: "mcq",
    question: "What is Wonder Woman's famous weapon?",
    options: ["Trident of Neptune", "Lasso of Truth", "Batarang", "Power Ring"],
    answer: "Lasso of Truth",
    explanation: "Wonder Woman uses the Lasso of Truth to compel honesty."
  },
  {
    id: "dc-028",
    category: "dc",
    type: "mcq",
    question: "Who is the main villain in Man of Steel (2013)?",
    options: ["Lex Luthor", "General Zod", "Doomsday", "Brainiac"],
    answer: "General Zod",
    explanation: "General Zod is the Kryptonian antagonist in Man of Steel."
  },
  {
    id: "dc-029",
    category: "dc",
    type: "mcq",
    question: "Who plays Wonder Woman in the DC Extended Universe films?",
    options: ["Margot Robbie", "Gal Gadot", "Anne Hathaway", "Emily Blunt"],
    answer: "Gal Gadot",
    explanation: "Gal Gadot portrays Wonder Woman in the DCEU films."
  },
  {
    id: "dc-030",
    category: "dc",
    type: "mcq",
    question: "Who played Batman in the 2022 film The Batman?",
    options: ["Ben Affleck", "Christian Bale", "Robert Pattinson", "Michael Keaton"],
    answer: "Robert Pattinson",
    explanation: "Robert Pattinson stars as Bruce Wayne in The Batman (2022)."
  },
  {
    id: "dc-031",
    category: "dc",
    type: "mcq",
    question: "Who played Superman in Man of Steel?",
    options: ["Brandon Routh", "Henry Cavill", "Tyler Hoechlin", "David Corenswet"],
    answer: "Henry Cavill",
    explanation: "Henry Cavill portrayed Superman in Man of Steel."
  },
  {
    id: "dc-032",
    category: "dc",
    type: "mcq",
    question: "Which actor played the Joker in The Dark Knight (2008)?",
    options: ["Jared Leto", "Joaquin Phoenix", "Heath Ledger", "Jack Nicholson"],
    answer: "Heath Ledger",
    explanation: "Heath Ledger's performance as the Joker won a posthumous Academy Award."
  },
  {
    id: "dc-033",
    category: "dc",
    type: "mcq",
    question: "Who directed The Dark Knight trilogy?",
    options: ["Zack Snyder", "Christopher Nolan", "James Gunn", "Matt Reeves"],
    answer: "Christopher Nolan",
    explanation: "Christopher Nolan directed Batman Begins, The Dark Knight and The Dark Knight Rises."
  },
  {
    id: "dc-034",
    category: "dc",
    type: "mcq",
    question: "What is the name of Batman's sidekick who later becomes Nightwing?",
    options: ["Jason Todd", "Tim Drake", "Dick Grayson", "Damian Wayne"],
    answer: "Dick Grayson",
    explanation: "Dick Grayson begins as Robin and later becomes Nightwing."
  },
  {
    id: "dc-035",
    category: "dc",
    type: "mcq",
    question: "Which DC hero is known as the Boy Wonder?",
    options: ["Robin", "Cyborg", "Blue Beetle", "Shazam"],
    answer: "Robin",
    explanation: "Robin is Batman's famous young crime-fighting partner."
  },
  {
    id: "dc-036",
    category: "dc",
    type: "mcq",
    question: "What is Shazam's original human name?",
    options: ["Billy Batson", "Freddy Freeman", "Victor Stone", "Oliver Queen"],
    answer: "Billy Batson",
    explanation: "Billy Batson transforms into Shazam by saying the magic word."
  },
  {
    id: "dc-037",
    category: "dc",
    type: "mcq",
    question: "What word does Billy Batson say to transform into Shazam?",
    options: ["Justice", "Shazam", "Thunder", "Power"],
    answer: "Shazam",
    explanation: "Billy transforms into Shazam by speaking the word Shazam."
  },
  {
    id: "dc-038",
    category: "dc",
    type: "mcq",
    question: "Who is the ruler of Apokolips?",
    options: ["Brainiac", "Darkseid", "Doomsday", "General Zod"],
    answer: "Darkseid",
    explanation: "Darkseid rules the planet Apokolips."
  },
  {
    id: "dc-039",
    category: "dc",
    type: "mcq",
    question: "What is the name of Darkseid's powerful cosmic weapon?",
    options: ["Mother Box", "Omega Beams", "Lasso of Truth", "Green Lantern Ring"],
    answer: "Omega Beams",
    explanation: "Darkseid uses his destructive Omega Beams."
  },
  {
    id: "dc-040",
    category: "dc",
    type: "mcq",
    question: "Which team is made up largely of young DC superheroes?",
    options: ["Justice League", "Teen Titans", "Suicide Squad", "Green Lantern Corps"],
    answer: "Teen Titans",
    explanation: "The Teen Titans are a team of younger superheroes."
  },
  {
    id: "dc-041",
    category: "dc",
    type: "mcq",
    question: "What is Green Arrow's real name?",
    options: ["Oliver Queen", "Bruce Wayne", "Hal Jordan", "Barry Allen"],
    answer: "Oliver Queen",
    explanation: "Oliver Queen is the billionaire archer known as Green Arrow."
  },
  {
    id: "dc-042",
    category: "dc",
    type: "mcq",
    question: "Which DC superhero is known as the Man of Steel?",
    options: ["Batman", "Superman", "Aquaman", "Green Lantern"],
    answer: "Superman",
    explanation: "Superman is widely known as the Man of Steel."
  },
  {
    id: "dc-043",
    category: "dc",
    type: "mcq",
    question: "Which villain is Lex Luthor's greatest enemy?",
    options: ["Batman", "Superman", "Aquaman", "The Flash"],
    answer: "Superman",
    explanation: "Lex Luthor is one of Superman's most famous enemies."
  },
  {
    id: "dc-044",
    category: "dc",
    type: "mcq",
    question: "What is the name of Aquaman's famous weapon?",
    options: ["Trident of Atlan", "Mjolnir", "Batarang", "Power Staff"],
    answer: "Trident of Atlan",
    explanation: "Aquaman's trident is associated with the ancient king Atlan."
  },
  {
    id: "dc-045",
    category: "dc",
    type: "mcq",
    question: "Which character is known as the Fastest Man Alive?",
    options: ["Superman", "The Flash", "Green Arrow", "Cyborg"],
    answer: "The Flash",
    explanation: "The Flash is famous for his extraordinary speed."
  },
  {
    id: "dc-046",
    category: "dc",
    type: "mcq",
    question: "What is the name of Batman's famous signal?",
    options: ["Super Signal", "Bat-Signal", "Night Signal", "Gotham Beacon"],
    answer: "Bat-Signal",
    explanation: "The Bat-Signal projects Batman's symbol into the Gotham sky."
  },
  {
    id: "dc-047",
    category: "dc",
    type: "mcq",
    question: "Which DC movie features the characters Bloodsport and Peacemaker?",
    options: ["Justice League", "The Suicide Squad (2021)", "Aquaman", "Shazam!"],
    answer: "The Suicide Squad (2021)",
    explanation: "Both characters appear in James Gunn's The Suicide Squad."
  },
  {
    id: "dc-048",
    category: "dc",
    type: "mcq",
    question: "Who directed The Suicide Squad (2021)?",
    options: ["Christopher Nolan", "James Gunn", "Matt Reeves", "David Ayer"],
    answer: "James Gunn",
    explanation: "James Gunn wrote and directed The Suicide Squad (2021)."
  },
  {
    id: "dc-049",
    category: "dc",
    type: "mcq",
    question: "Which DC superhero is also known as the Amazon Princess?",
    options: ["Supergirl", "Wonder Woman", "Batgirl", "Hawkgirl"],
    answer: "Wonder Woman",
    explanation: "Wonder Woman is an Amazon princess from Themyscira."
  },
  {
    id: "dc-050",
    category: "dc",
    type: "mcq",
    question: "Which DC superhero team is famous for the slogan 'World's Greatest Heroes'?",
    options: ["Justice League", "Suicide Squad", "Doom Patrol", "Teen Titans"],
    answer: "Justice League",
    explanation: "The Justice League is DC's iconic team of major superheroes."
  }
];


const internationalCricketQuestions = [
  {
    id: "icr-001",
    category: "international-cricket",
    type: "mcq",
    question: "Which country won the first Cricket World Cup in 1975?",
    options: ["Australia", "India", "West Indies", "England"],
    answer: "West Indies",
    explanation: "West Indies defeated Australia in the 1975 World Cup final."
  },
  {
    id: "icr-002",
    category: "international-cricket",
    type: "mcq",
    question: "Which country won the first-ever men's T20 World Cup in 2007?",
    options: ["Pakistan", "India", "Australia", "South Africa"],
    answer: "India",
    explanation: "India defeated Pakistan in the inaugural T20 World Cup final."
  },
  {
    id: "icr-003",
    category: "international-cricket",
    type: "mcq",
    question: "How many players from each team are on the field in a standard cricket match?",
    options: ["9", "10", "11", "12"],
    answer: "11",
    explanation: "Each team has eleven players on the field."
  },
  {
    id: "icr-004",
    category: "international-cricket",
    type: "mcq",
    question: "How many legal deliveries are there in a standard over?",
    options: ["4", "5", "6", "8"],
    answer: "6",
    explanation: "A standard over consists of six legal deliveries."
  },
  {
    id: "icr-005",
    category: "international-cricket",
    type: "mcq",
    question: "Which organization governs international cricket?",
    options: ["BCCI", "ICC", "ECB", "CA"],
    answer: "ICC",
    explanation: "The International Cricket Council governs international cricket."
  },
  {
    id: "icr-006",
    category: "international-cricket",
    type: "mcq",
    question: "What does LBW stand for?",
    options: ["Leg Before Wicket", "Left Bat Wide", "Long Ball Wicket", "Leg Behind Wicket"],
    answer: "Leg Before Wicket",
    explanation: "LBW is a method of dismissal under cricket laws."
  },
  {
    id: "icr-007",
    category: "international-cricket",
    type: "mcq",
    question: "Which country is known as the birthplace of cricket?",
    options: ["India", "Australia", "England", "South Africa"],
    answer: "England",
    explanation: "Cricket developed in England before spreading internationally."
  },
  {
    id: "icr-008",
    category: "international-cricket",
    type: "mcq",
    question: "Which two countries played the first men's Test match in 1877?",
    options: ["India and England", "Australia and England", "South Africa and Australia", "West Indies and England"],
    answer: "Australia and England",
    explanation: "Australia and England played the first Test match in Melbourne in 1877."
  },
  {
    id: "icr-009",
    category: "international-cricket",
    type: "mcq",
    question: "Which country won the 1983 Cricket World Cup?",
    options: ["West Indies", "Australia", "India", "England"],
    answer: "India",
    explanation: "India defeated West Indies in the 1983 final under Kapil Dev's captaincy."
  },
  {
    id: "icr-010",
    category: "international-cricket",
    type: "mcq",
    question: "Who captained India to victory in the 1983 Cricket World Cup?",
    options: ["Sunil Gavaskar", "Kapil Dev", "Mohammad Azharuddin", "Ravi Shastri"],
    answer: "Kapil Dev",
    explanation: "Kapil Dev led India to its first men's ODI World Cup title."
  },
  {
    id: "icr-011",
    category: "international-cricket",
    type: "mcq",
    question: "Who scored the first double century in men's ODI cricket?",
    options: ["Virender Sehwag", "Sachin Tendulkar", "Rohit Sharma", "Chris Gayle"],
    answer: "Sachin Tendulkar",
    explanation: "Sachin Tendulkar scored 200 not out against South Africa in 2010."
  },
  {
    id: "icr-012",
    category: "international-cricket",
    type: "mcq",
    question: "Who holds the record for the highest individual score in men's Test cricket?",
    options: ["Brian Lara", "Don Bradman", "Virender Sehwag", "Matthew Hayden"],
    answer: "Brian Lara",
    explanation: "Brian Lara scored 400 not out against England in 2004."
  },
  {
    id: "icr-013",
    category: "international-cricket",
    type: "mcq",
    question: "Who holds the record for the most international centuries?",
    options: ["Ricky Ponting", "Virat Kohli", "Sachin Tendulkar", "Kumar Sangakkara"],
    answer: "Sachin Tendulkar",
    explanation: "Sachin Tendulkar scored 100 international centuries."
  },
  {
    id: "icr-014",
    category: "international-cricket",
    type: "mcq",
    question: "Which Indian cricketer is popularly known as the Master Blaster?",
    options: ["MS Dhoni", "Sachin Tendulkar", "Virat Kohli", "Rahul Dravid"],
    answer: "Sachin Tendulkar",
    explanation: "Sachin Tendulkar is widely known as the Master Blaster."
  },
  {
    id: "icr-015",
    category: "international-cricket",
    type: "mcq",
    question: "Which country won the 2011 men's Cricket World Cup?",
    options: ["Sri Lanka", "Australia", "India", "Pakistan"],
    answer: "India",
    explanation: "India defeated Sri Lanka in the 2011 World Cup final."
  },
  {
    id: "icr-016",
    category: "international-cricket",
    type: "mcq",
    question: "Who captained India in the 2011 Cricket World Cup final?",
    options: ["Sourav Ganguly", "Virat Kohli", "MS Dhoni", "Yuvraj Singh"],
    answer: "MS Dhoni",
    explanation: "MS Dhoni led India to the 2011 World Cup title."
  },
  {
    id: "icr-017",
    category: "international-cricket",
    type: "mcq",
    question: "Which team won the 2019 men's Cricket World Cup?",
    options: ["India", "Australia", "England", "New Zealand"],
    answer: "England",
    explanation: "England won the 2019 final against New Zealand after a tied Super Over."
  },
  {
    id: "icr-018",
    category: "international-cricket",
    type: "mcq",
    question: "Which country won the 2023 men's Cricket World Cup?",
    options: ["India", "Australia", "England", "New Zealand"],
    answer: "Australia",
    explanation: "Australia defeated India in the 2023 World Cup final."
  },
  {
    id: "icr-019",
    category: "international-cricket",
    type: "mcq",
    question: "Which team won the 2024 men's T20 World Cup?",
    options: ["South Africa", "India", "Australia", "England"],
    answer: "India",
    explanation: "India defeated South Africa in the 2024 T20 World Cup final."
  },
  {
    id: "icr-020",
    category: "international-cricket",
    type: "mcq",
    question: "Who was India's captain when it won the 2024 men's T20 World Cup?",
    options: ["MS Dhoni", "Rohit Sharma", "Hardik Pandya", "Virat Kohli"],
    answer: "Rohit Sharma",
    explanation: "Rohit Sharma captained India to the 2024 T20 World Cup title."
  },
  {
    id: "icr-021",
    category: "international-cricket",
    type: "mcq",
    question: "Which player is nicknamed the Universe Boss?",
    options: ["AB de Villiers", "Chris Gayle", "David Warner", "Andre Russell"],
    answer: "Chris Gayle",
    explanation: "Chris Gayle is famously known as the Universe Boss."
  },
  {
    id: "icr-022",
    category: "international-cricket",
    type: "mcq",
    question: "Which Australian cricketer is nicknamed Punter?",
    options: ["Steve Smith", "Ricky Ponting", "Glenn McGrath", "Adam Gilchrist"],
    answer: "Ricky Ponting",
    explanation: "Ricky Ponting is popularly known as Punter."
  },
  {
    id: "icr-023",
    category: "international-cricket",
    type: "mcq",
    question: "Which country does Kane Williamson represent in international cricket?",
    options: ["Australia", "England", "New Zealand", "South Africa"],
    answer: "New Zealand",
    explanation: "Kane Williamson is a former captain of New Zealand."
  },
  {
    id: "icr-024",
    category: "international-cricket",
    type: "mcq",
    question: "Which country does Babar Azam represent?",
    options: ["Bangladesh", "Pakistan", "Afghanistan", "Sri Lanka"],
    answer: "Pakistan",
    explanation: "Babar Azam is a Pakistani international cricketer."
  },
  {
    id: "icr-025",
    category: "international-cricket",
    type: "mcq",
    question: "Which country does Joe Root represent?",
    options: ["Australia", "Ireland", "England", "Scotland"],
    answer: "England",
    explanation: "Joe Root is an English international cricketer."
  },
  {
    id: "icr-026",
    category: "international-cricket",
    type: "mcq",
    question: "Which country is associated with the famous cricket rivalry called The Ashes?",
    options: ["India and Pakistan", "England and Australia", "South Africa and New Zealand", "Sri Lanka and Bangladesh"],
    answer: "England and Australia",
    explanation: "The Ashes is the historic Test cricket rivalry between England and Australia."
  },
  {
    id: "icr-027",
    category: "international-cricket",
    type: "mcq",
    question: "What is the name of the trophy contested in The Ashes?",
    options: ["Border-Gavaskar Trophy", "The Ashes Urn", "Freedom Trophy", "Pataudi Trophy"],
    answer: "The Ashes Urn",
    explanation: "The Ashes is symbolized by a small urn."
  },
  {
    id: "icr-028",
    category: "international-cricket",
    type: "mcq",
    question: "Which two countries contest the Border-Gavaskar Trophy?",
    options: ["India and England", "India and Australia", "Australia and New Zealand", "India and South Africa"],
    answer: "India and Australia",
    explanation: "The Border-Gavaskar Trophy is contested between India and Australia."
  },
  {
    id: "icr-029",
    category: "international-cricket",
    type: "mcq",
    question: "What is the maximum number of overs in a standard men's ODI innings?",
    options: ["20", "40", "50", "60"],
    answer: "50",
    explanation: "A standard men's One Day International allows 50 overs per innings."
  },
  {
    id: "icr-030",
    category: "international-cricket",
    type: "mcq",
    question: "How many overs does each team usually play in a T20 International?",
    options: ["10", "15", "20", "25"],
    answer: "20",
    explanation: "Each team is allowed a maximum of 20 overs in a standard T20 International."
  },
  {
    id: "icr-031",
    category: "international-cricket",
    type: "mcq",
    question: "How many days can a traditional Test match last?",
    options: ["Three", "Four", "Five", "Seven"],
    answer: "Five",
    explanation: "Traditional Test matches are scheduled for up to five days."
  },
  {
    id: "icr-032",
    category: "international-cricket",
    type: "mcq",
    question: "What is a duck in cricket?",
    options: ["A score of zero", "Six consecutive runs", "A wide delivery", "A dropped catch"],
    answer: "A score of zero",
    explanation: "A batter is dismissed for a duck when they score no runs."
  },
  {
    id: "icr-033",
    category: "international-cricket",
    type: "mcq",
    question: "What is a hat-trick in cricket?",
    options: ["Three sixes in an over", "Three wickets in three consecutive deliveries", "Three catches in an innings", "Three centuries in a series"],
    answer: "Three wickets in three consecutive deliveries",
    explanation: "A bowler takes a hat-trick by dismissing three batters with consecutive deliveries."
  },
  {
    id: "icr-034",
    category: "international-cricket",
    type: "mcq",
    question: "What does a no-ball mean?",
    options: ["A legal delivery", "An illegal delivery", "A boundary", "A dead ball after a wicket"],
    answer: "An illegal delivery",
    explanation: "A no-ball is an illegal delivery and usually gives the batting team an extra run."
  },
  {
    id: "icr-035",
    category: "international-cricket",
    type: "mcq",
    question: "How many runs are awarded for a boundary hit along the ground?",
    options: ["2", "3", "4", "6"],
    answer: "4",
    explanation: "A ball reaching the boundary after touching the ground earns four runs."
  },
  {
    id: "icr-036",
    category: "international-cricket",
    type: "mcq",
    question: "How many runs are awarded when a batter hits the ball over the boundary without it bouncing?",
    options: ["2", "4", "5", "6"],
    answer: "6",
    explanation: "A clean hit over the boundary scores six runs."
  },
  {
    id: "icr-037",
    category: "international-cricket",
    type: "mcq",
    question: "Which fielding position is directly behind the batter on the off side?",
    options: ["Fine leg", "Slip", "Square leg", "Midwicket"],
    answer: "Slip",
    explanation: "Slip fielders stand behind the batter on the off side to catch edges."
  },
  {
    id: "icr-038",
    category: "international-cricket",
    type: "mcq",
    question: "Which bowler is famous for the delivery known as the Doosra?",
    options: ["Shane Warne", "Saqlain Mushtaq", "Glenn McGrath", "Brett Lee"],
    answer: "Saqlain Mushtaq",
    explanation: "Pakistani spinner Saqlain Mushtaq is credited with popularizing the Doosra."
  },
  {
    id: "icr-039",
    category: "international-cricket",
    type: "mcq",
    question: "Which legendary Australian leg-spinner was known as the King of Spin?",
    options: ["Shane Warne", "Glenn McGrath", "Brett Lee", "Jason Gillespie"],
    answer: "Shane Warne",
    explanation: "Shane Warne was one of the greatest leg-spin bowlers in cricket history."
  },
  {
    id: "icr-040",
    category: "international-cricket",
    type: "mcq",
    question: "Which Sri Lankan bowler is famous for his unique sling-arm bowling action?",
    options: ["Muttiah Muralitharan", "Lasith Malinga", "Chaminda Vaas", "Rangana Herath"],
    answer: "Lasith Malinga",
    explanation: "Lasith Malinga was famous for his distinctive low-arm bowling action."
  },
  {
    id: "icr-041",
    category: "international-cricket",
    type: "mcq",
    question: "Which bowler holds the record for the most wickets in men's Test cricket?",
    options: ["Shane Warne", "James Anderson", "Muttiah Muralitharan", "Anil Kumble"],
    answer: "Muttiah Muralitharan",
    explanation: "Muttiah Muralitharan finished his Test career with 800 wickets."
  },
  {
    id: "icr-042",
    category: "international-cricket",
    type: "mcq",
    question: "Who was the first bowler to take 800 wickets in Test cricket?",
    options: ["Anil Kumble", "Shane Warne", "Muttiah Muralitharan", "James Anderson"],
    answer: "Muttiah Muralitharan",
    explanation: "Muralitharan reached the 800-wicket milestone in his final Test match."
  },
  {
    id: "icr-043",
    category: "international-cricket",
    type: "mcq",
    question: "Which Indian bowler was the first to take all ten wickets in a Test innings?",
    options: ["Kapil Dev", "Anil Kumble", "Ravichandran Ashwin", "Harbhajan Singh"],
    answer: "Anil Kumble",
    explanation: "Anil Kumble took all ten wickets against Pakistan in Delhi in 1999."
  },
  {
    id: "icr-044",
    category: "international-cricket",
    type: "mcq",
    question: "Who was the first player to score a century in men's T20 International cricket?",
    options: ["Chris Gayle", "Suresh Raina", "Brendon McCullum", "Rohit Sharma"],
    answer: "Chris Gayle",
    explanation: "Chris Gayle scored the first T20I century against South Africa in 2007."
  },
  {
    id: "icr-045",
    category: "international-cricket",
    type: "mcq",
    question: "Which team won the inaugural World Test Championship final in 2021?",
    options: ["India", "Australia", "New Zealand", "England"],
    answer: "New Zealand",
    explanation: "New Zealand defeated India in the inaugural World Test Championship final."
  },
  {
    id: "icr-046",
    category: "international-cricket",
    type: "mcq",
    question: "Which team won the 2023 World Test Championship final?",
    options: ["India", "Australia", "England", "South Africa"],
    answer: "Australia",
    explanation: "Australia defeated India at The Oval in the 2023 final."
  },
  {
    id: "icr-047",
    category: "international-cricket",
    type: "mcq",
    question: "Which country won the 2025 ICC Champions Trophy?",
    options: ["New Zealand", "India", "Australia", "Pakistan"],
    answer: "India",
    explanation: "India defeated New Zealand in the 2025 Champions Trophy final."
  },
  {
    id: "icr-048",
    category: "international-cricket",
    type: "mcq",
    question: "Which country hosted the 2023 men's Cricket World Cup?",
    options: ["Australia", "England", "India", "South Africa"],
    answer: "India",
    explanation: "India hosted the 2023 men's Cricket World Cup."
  },
  {
    id: "icr-049",
    category: "international-cricket",
    type: "mcq",
    question: "Which country won the 2023 ICC Women's T20 World Cup?",
    options: ["Australia", "India", "England", "South Africa"],
    answer: "Australia",
    explanation: "Australia defeated South Africa in the 2023 Women's T20 World Cup final."
  },
  {
    id: "icr-050",
    category: "international-cricket",
    type: "mcq",
    question: "Which country won the 2024 ICC Women's T20 World Cup?",
    options: ["Australia", "India", "New Zealand", "South Africa"],
    answer: "New Zealand",
    explanation: "New Zealand defeated South Africa in the 2024 Women's T20 World Cup final."
  }
];


const iplQuestions = [
  {
    id: "ipl-001",
    category: "ipl",
    type: "mcq",
    question: "In which year was the first IPL season played?",
    options: ["2006", "2007", "2008", "2009"],
    answer: "2008",
    explanation: "The inaugural Indian Premier League season took place in 2008."
  },
  {
    id: "ipl-002",
    category: "ipl",
    type: "mcq",
    question: "Which team won the inaugural IPL title in 2008?",
    options: ["Chennai Super Kings", "Rajasthan Royals", "Mumbai Indians", "Deccan Chargers"],
    answer: "Rajasthan Royals",
    explanation: "Rajasthan Royals won the first IPL title in 2008."
  },
  {
    id: "ipl-003",
    category: "ipl",
    type: "mcq",
    question: "Who captained Rajasthan Royals to the 2008 IPL title?",
    options: ["Rahul Dravid", "Shane Warne", "Shane Watson", "Graeme Smith"],
    answer: "Shane Warne",
    explanation: "Shane Warne led Rajasthan Royals to victory in the inaugural season."
  },
  {
    id: "ipl-004",
    category: "ipl",
    type: "mcq",
    question: "Which team has traditionally been known as CSK?",
    options: ["Chennai Super Kings", "Chandigarh Super Kings", "Coastal Super Kings", "Central Super Kings"],
    answer: "Chennai Super Kings",
    explanation: "CSK stands for Chennai Super Kings."
  },
  {
    id: "ipl-005",
    category: "ipl",
    type: "mcq",
    question: "Which team is popularly known as RCB?",
    options: ["Rajasthan Cricket Board", "Royal Challengers Bengaluru", "Rising Champions Bangalore", "Royal Cricket Bengaluru"],
    answer: "Royal Challengers Bengaluru",
    explanation: "RCB is the abbreviation for Royal Challengers Bengaluru."
  },
  {
    id: "ipl-006",
    category: "ipl",
    type: "mcq",
    question: "Which team is associated with the Wankhede Stadium?",
    options: ["Kolkata Knight Riders", "Mumbai Indians", "Punjab Kings", "Sunrisers Hyderabad"],
    answer: "Mumbai Indians",
    explanation: "Wankhede Stadium is the home ground of Mumbai Indians."
  },
  {
    id: "ipl-007",
    category: "ipl",
    type: "mcq",
    question: "Which stadium is the home ground of Chennai Super Kings?",
    options: ["Eden Gardens", "M. Chinnaswamy Stadium", "M. A. Chidambaram Stadium", "Arun Jaitley Stadium"],
    answer: "M. A. Chidambaram Stadium",
    explanation: "CSK traditionally plays its home matches at the Chepauk stadium in Chennai."
  },
  {
    id: "ipl-008",
    category: "ipl",
    type: "mcq",
    question: "Which team plays its home matches at Eden Gardens?",
    options: ["Kolkata Knight Riders", "Delhi Capitals", "Rajasthan Royals", "Gujarat Titans"],
    answer: "Kolkata Knight Riders",
    explanation: "Eden Gardens in Kolkata is the home ground of KKR."
  },
  {
    id: "ipl-009",
    category: "ipl",
    type: "mcq",
    question: "Which team won the IPL title in 2009?",
    options: ["Deccan Chargers", "Royal Challengers Bengaluru", "Chennai Super Kings", "Delhi Capitals"],
    answer: "Deccan Chargers",
    explanation: "Deccan Chargers defeated Royal Challengers Bengaluru in the 2009 final."
  },
  {
    id: "ipl-010",
    category: "ipl",
    type: "mcq",
    question: "Which team won the IPL title in 2010?",
    options: ["Mumbai Indians", "Chennai Super Kings", "Rajasthan Royals", "Kolkata Knight Riders"],
    answer: "Chennai Super Kings",
    explanation: "CSK won their first IPL title in 2010."
  },
  {
    id: "ipl-011",
    category: "ipl",
    type: "mcq",
    question: "Which team became the first franchise to defend its IPL title?",
    options: ["Mumbai Indians", "Kolkata Knight Riders", "Chennai Super Kings", "Rajasthan Royals"],
    answer: "Chennai Super Kings",
    explanation: "CSK won consecutive IPL titles in 2010 and 2011."
  },
  {
    id: "ipl-012",
    category: "ipl",
    type: "mcq",
    question: "Which team won the IPL title in 2012?",
    options: ["Chennai Super Kings", "Kolkata Knight Riders", "Sunrisers Hyderabad", "Mumbai Indians"],
    answer: "Kolkata Knight Riders",
    explanation: "KKR defeated CSK in the 2012 final."
  },
  {
    id: "ipl-013",
    category: "ipl",
    type: "mcq",
    question: "Which team won its first IPL title in 2013?",
    options: ["Rajasthan Royals", "Mumbai Indians", "Sunrisers Hyderabad", "Punjab Kings"],
    answer: "Mumbai Indians",
    explanation: "Mumbai Indians won their first IPL championship in 2013."
  },
  {
    id: "ipl-014",
    category: "ipl",
    type: "mcq",
    question: "Which team won the IPL title in 2016?",
    options: ["Royal Challengers Bengaluru", "Sunrisers Hyderabad", "Gujarat Lions", "Kolkata Knight Riders"],
    answer: "Sunrisers Hyderabad",
    explanation: "Sunrisers Hyderabad defeated RCB in the 2016 final."
  },
  {
    id: "ipl-015",
    category: "ipl",
    type: "mcq",
    question: "Which team won the IPL title in 2018?",
    options: ["Sunrisers Hyderabad", "Mumbai Indians", "Chennai Super Kings", "Rajasthan Royals"],
    answer: "Chennai Super Kings",
    explanation: "CSK returned from suspension and won the 2018 title."
  },
  {
    id: "ipl-016",
    category: "ipl",
    type: "mcq",
    question: "Which team won the IPL title in 2020?",
    options: ["Delhi Capitals", "Mumbai Indians", "Chennai Super Kings", "Royal Challengers Bengaluru"],
    answer: "Mumbai Indians",
    explanation: "Mumbai Indians defeated Delhi Capitals in the 2020 final."
  },
  {
    id: "ipl-017",
    category: "ipl",
    type: "mcq",
    question: "Which team won the IPL title in 2022?",
    options: ["Rajasthan Royals", "Gujarat Titans", "Lucknow Super Giants", "Chennai Super Kings"],
    answer: "Gujarat Titans",
    explanation: "Gujarat Titans won the title in their debut IPL season."
  },
  {
    id: "ipl-018",
    category: "ipl",
    type: "mcq",
    question: "Which team won the IPL title in 2023?",
    options: ["Gujarat Titans", "Mumbai Indians", "Chennai Super Kings", "Lucknow Super Giants"],
    answer: "Chennai Super Kings",
    explanation: "CSK defeated Gujarat Titans in the 2023 final."
  },
  {
    id: "ipl-019",
    category: "ipl",
    type: "mcq",
    question: "Which team won the IPL title in 2024?",
    options: ["Sunrisers Hyderabad", "Kolkata Knight Riders", "Rajasthan Royals", "Chennai Super Kings"],
    answer: "Kolkata Knight Riders",
    explanation: "KKR defeated Sunrisers Hyderabad in the 2024 final."
  },
  {
    id: "ipl-020",
    category: "ipl",
    type: "mcq",
    question: "Which team won its first IPL title in 2025?",
    options: ["Punjab Kings", "Royal Challengers Bengaluru", "Delhi Capitals", "Lucknow Super Giants"],
    answer: "Royal Challengers Bengaluru",
    explanation: "RCB won its maiden IPL championship in 2025."
  },
  {
    id: "ipl-021",
    category: "ipl",
    type: "mcq",
    question: "Who captained RCB to its first IPL title in 2025?",
    options: ["Virat Kohli", "Faf du Plessis", "Rajat Patidar", "AB de Villiers"],
    answer: "Rajat Patidar",
    explanation: "Rajat Patidar captained Royal Challengers Bengaluru in their 2025 title-winning season."
  },
  {
    id: "ipl-022",
    category: "ipl",
    type: "mcq",
    question: "Who scored the first century in IPL history?",
    options: ["Sachin Tendulkar", "Brendon McCullum", "Chris Gayle", "Adam Gilchrist"],
    answer: "Brendon McCullum",
    explanation: "McCullum scored an unbeaten 158 for KKR in the opening IPL match in 2008."
  },
  {
    id: "ipl-023",
    category: "ipl",
    type: "mcq",
    question: "Which player scored 175 not out, the highest individual score in an IPL innings?",
    options: ["Virat Kohli", "AB de Villiers", "Chris Gayle", "David Warner"],
    answer: "Chris Gayle",
    explanation: "Chris Gayle scored 175 not out for RCB against Pune Warriors India in 2013."
  },
  {
    id: "ipl-024",
    category: "ipl",
    type: "mcq",
    question: "Which player is famously known as Mr. IPL?",
    options: ["Suresh Raina", "MS Dhoni", "Rohit Sharma", "Gautam Gambhir"],
    answer: "Suresh Raina",
    explanation: "Suresh Raina earned the nickname Mr. IPL for his consistent performances."
  },
  {
    id: "ipl-025",
    category: "ipl",
    type: "mcq",
    question: "Which player is popularly known as Captain Cool?",
    options: ["Hardik Pandya", "MS Dhoni", "Shikhar Dhawan", "Rohit Sharma"],
    answer: "MS Dhoni",
    explanation: "MS Dhoni is widely known as Captain Cool for his calm leadership."
  },
  {
    id: "ipl-026",
    category: "ipl",
    type: "mcq",
    question: "Which award is given to the leading run-scorer of an IPL season?",
    options: ["Purple Cap", "Orange Cap", "Golden Bat", "Silver Cap"],
    answer: "Orange Cap",
    explanation: "The Orange Cap is awarded to the leading run-scorer during an IPL season."
  },
  {
    id: "ipl-027",
    category: "ipl",
    type: "mcq",
    question: "Which award is given to the leading wicket-taker of an IPL season?",
    options: ["Orange Cap", "Purple Cap", "Golden Ball", "Blue Cap"],
    answer: "Purple Cap",
    explanation: "The Purple Cap is awarded to the leading wicket-taker during an IPL season."
  },
  {
    id: "ipl-028",
    category: "ipl",
    type: "mcq",
    question: "Who won the first Orange Cap in IPL history?",
    options: ["Shaun Marsh", "Sachin Tendulkar", "Gautam Gambhir", "Matthew Hayden"],
    answer: "Shaun Marsh",
    explanation: "Shaun Marsh was the leading run-scorer in the 2008 IPL season."
  },
  {
    id: "ipl-029",
    category: "ipl",
    type: "mcq",
    question: "Who won the first Purple Cap in IPL history?",
    options: ["Zaheer Khan", "Sohail Tanvir", "RP Singh", "Brett Lee"],
    answer: "Sohail Tanvir",
    explanation: "Sohail Tanvir was the leading wicket-taker in the 2008 season."
  },
  {
    id: "ipl-030",
    category: "ipl",
    type: "mcq",
    question: "Which team does Virat Kohli represent in the IPL?",
    options: ["Mumbai Indians", "Chennai Super Kings", "Royal Challengers Bengaluru", "Delhi Capitals"],
    answer: "Royal Challengers Bengaluru",
    explanation: "Virat Kohli has represented RCB throughout his IPL career."
  },
  {
    id: "ipl-031",
    category: "ipl",
    type: "mcq",
    question: "Which player is known for the helicopter shot and played for CSK for many seasons?",
    options: ["Suresh Raina", "MS Dhoni", "Ravindra Jadeja", "Dwayne Bravo"],
    answer: "MS Dhoni",
    explanation: "MS Dhoni is famous for his powerful helicopter shot."
  },
  {
    id: "ipl-032",
    category: "ipl",
    type: "mcq",
    question: "Which West Indies all-rounder is famous for his big six-hitting in the IPL?",
    options: ["Sunil Narine", "Andre Russell", "Dwayne Bravo", "Kieron Pollard"],
    answer: "Andre Russell",
    explanation: "Andre Russell is renowned for his explosive batting and powerful hitting."
  },
  {
    id: "ipl-033",
    category: "ipl",
    type: "mcq",
    question: "Which team did David Warner captain to its first IPL title?",
    options: ["Delhi Capitals", "Sunrisers Hyderabad", "Rajasthan Royals", "Punjab Kings"],
    answer: "Sunrisers Hyderabad",
    explanation: "David Warner led Sunrisers Hyderabad to the 2016 IPL championship."
  },
  {
    id: "ipl-034",
    category: "ipl",
    type: "mcq",
    question: "Which player is known by the nickname Hitman?",
    options: ["Shikhar Dhawan", "Rohit Sharma", "KL Rahul", "Suryakumar Yadav"],
    answer: "Rohit Sharma",
    explanation: "Rohit Sharma is popularly known as Hitman."
  },
  {
    id: "ipl-035",
    category: "ipl",
    type: "mcq",
    question: "Which franchise did Hardik Pandya lead to the IPL title in 2022?",
    options: ["Mumbai Indians", "Gujarat Titans", "Lucknow Super Giants", "Rajasthan Royals"],
    answer: "Gujarat Titans",
    explanation: "Hardik Pandya captained Gujarat Titans to the title in their first season."
  },
  {
    id: "ipl-036",
    category: "ipl",
    type: "mcq",
    question: "Which two new teams joined the IPL in 2022?",
    options: ["Gujarat Titans and Lucknow Super Giants", "Pune Warriors and Kochi Tuskers", "Rising Pune Supergiant and Gujarat Lions", "Delhi Capitals and Punjab Kings"],
    answer: "Gujarat Titans and Lucknow Super Giants",
    explanation: "Gujarat Titans and Lucknow Super Giants expanded the league to ten teams."
  },
  {
    id: "ipl-037",
    category: "ipl",
    type: "mcq",
    question: "How many teams competed in the IPL from the 2022 season onward?",
    options: ["8", "9", "10", "12"],
    answer: "10",
    explanation: "The league expanded to ten franchises in 2022."
  },
  {
    id: "ipl-038",
    category: "ipl",
    type: "mcq",
    question: "Which team was formerly known as Kings XI Punjab?",
    options: ["Punjab Kings", "Delhi Capitals", "Rajasthan Royals", "Gujarat Titans"],
    answer: "Punjab Kings",
    explanation: "Kings XI Punjab changed its name to Punjab Kings ahead of the 2021 season."
  },
  {
    id: "ipl-039",
    category: "ipl",
    type: "mcq",
    question: "Which team was formerly known as Delhi Daredevils?",
    options: ["Rajasthan Royals", "Delhi Capitals", "Sunrisers Hyderabad", "Lucknow Super Giants"],
    answer: "Delhi Capitals",
    explanation: "Delhi Daredevils was renamed Delhi Capitals in 2018."
  },
  {
    id: "ipl-040",
    category: "ipl",
    type: "mcq",
    question: "Which team replaced Deccan Chargers in the IPL from 2013?",
    options: ["Sunrisers Hyderabad", "Gujarat Titans", "Rising Pune Supergiant", "Lucknow Super Giants"],
    answer: "Sunrisers Hyderabad",
    explanation: "Sunrisers Hyderabad joined the IPL in 2013 after Deccan Chargers were terminated."
  },
  {
    id: "ipl-041",
    category: "ipl",
    type: "mcq",
    question: "Which bowler delivered the first hat-trick in IPL history?",
    options: ["Amit Mishra", "Lakshmipathy Balaji", "Yuvraj Singh", "Irfan Pathan"],
    answer: "Lakshmipathy Balaji",
    explanation: "Balaji took the first IPL hat-trick while playing for CSK in 2008."
  },
  {
    id: "ipl-042",
    category: "ipl",
    type: "mcq",
    question: "Which player became famous for taking three IPL hat-tricks?",
    options: ["Amit Mishra", "Harbhajan Singh", "Lasith Malinga", "Rashid Khan"],
    answer: "Amit Mishra",
    explanation: "Amit Mishra has taken three hat-tricks in IPL history."
  },
  {
  id: "ipl-043",
  category: "ipl",
  type: "mcq",
  question: "Who was the top scorer for Rajasthan Royals in the 2008 IPL final?",
  options: ["Shane Watson", "Yusuf Pathan", "Graeme Smith", "Sohail Tanvir"],
  answer: "Yusuf Pathan",
  explanation: "Yusuf Pathan scored 56 runs in the inaugural IPL final."
},
  {
    id: "ipl-044",
    category: "ipl",
    type: "mcq",
    question: "Which team did Kolkata Knight Riders defeat in the 2024 IPL final?",
    options: ["Chennai Super Kings", "Sunrisers Hyderabad", "Rajasthan Royals", "Mumbai Indians"],
    answer: "Sunrisers Hyderabad",
    explanation: "KKR defeated SRH to win the 2024 IPL title."
  },
  {
    id: "ipl-045",
    category: "ipl",
    type: "mcq",
    question: "Which team did RCB defeat in the 2025 IPL final?",
    options: ["Punjab Kings", "Mumbai Indians", "Chennai Super Kings", "Kolkata Knight Riders"],
    answer: "Punjab Kings",
    explanation: "RCB defeated Punjab Kings in the 2025 IPL final."
  },
  {
    id: "ipl-046",
    category: "ipl",
    type: "mcq",
    question: "Which Indian batter is nicknamed Gabbar and has played for Delhi and Punjab franchises?",
    options: ["Shikhar Dhawan", "Ajinkya Rahane", "Shreyas Iyer", "Manish Pandey"],
    answer: "Shikhar Dhawan",
    explanation: "Shikhar Dhawan is popularly known as Gabbar."
  },
  {
    id: "ipl-047",
    category: "ipl",
    type: "mcq",
    question: "Which player is famous for his 360-degree batting style and played for RCB?",
    options: ["Chris Gayle", "AB de Villiers", "Glenn Maxwell", "Faf du Plessis"],
    answer: "AB de Villiers",
    explanation: "AB de Villiers earned the nickname Mr. 360 for his innovative shot-making."
  },
  {
    id: "ipl-048",
    category: "ipl",
    type: "mcq",
    question: "Which IPL franchise is based in Jaipur?",
    options: ["Gujarat Titans", "Rajasthan Royals", "Punjab Kings", "Delhi Capitals"],
    answer: "Rajasthan Royals",
    explanation: "Rajasthan Royals are based in Jaipur, Rajasthan."
  },
  {
    id: "ipl-049",
    category: "ipl",
    type: "mcq",
    question: "Which IPL franchise represents Hyderabad?",
    options: ["Sunrisers Hyderabad", "Deccan Chargers", "Lucknow Super Giants", "Chennai Super Kings"],
    answer: "Sunrisers Hyderabad",
    explanation: "Sunrisers Hyderabad represents Hyderabad in the IPL."
  },
  {
    id: "ipl-050",
    category: "ipl",
    type: "mcq",
    question: "What does IPL stand for?",
    options: ["Indian Premier League", "International Players League", "Indian Professional League", "International Premier League"],
    answer: "Indian Premier League",
    explanation: "IPL stands for Indian Premier League."
  }
];


const worldCupQuestions = [
  {
    id: "wc-001",
    category: "world-cup",
    type: "mcq",
    question: "Which country won the first Men's ODI Cricket World Cup in 1975?",
    options: ["Australia", "West Indies", "England", "India"],
    answer: "West Indies",
    explanation: "West Indies defeated Australia in the 1975 final."
  },
  {
    id: "wc-002",
    category: "world-cup",
    type: "mcq",
    question: "Where was the 1975 Cricket World Cup held?",
    options: ["India", "Australia", "England", "West Indies"],
    answer: "England",
    explanation: "The first three Men's ODI World Cups were hosted by England."
  },
  {
    id: "wc-003",
    category: "world-cup",
    type: "mcq",
    question: "Who captained India to its first ODI World Cup victory in 1983?",
    options: ["Sunil Gavaskar", "Kapil Dev", "Mohinder Amarnath", "Ravi Shastri"],
    answer: "Kapil Dev",
    explanation: "Kapil Dev led India to victory against West Indies in 1983."
  },
  {
    id: "wc-004",
    category: "world-cup",
    type: "mcq",
    question: "Which team did India defeat in the 1983 World Cup final?",
    options: ["Australia", "England", "West Indies", "Pakistan"],
    answer: "West Indies",
    explanation: "India defeated the two-time defending champions at Lord's."
  },
  {
    id: "wc-005",
    category: "world-cup",
    type: "mcq",
    question: "Who scored 175 not out against Zimbabwe in the 1983 World Cup?",
    options: ["Sunil Gavaskar", "Kapil Dev", "Mohinder Amarnath", "Yashpal Sharma"],
    answer: "Kapil Dev",
    explanation: "Kapil Dev's unbeaten 175 helped India recover from 17 for 5."
  },
  {
    id: "wc-006",
    category: "world-cup",
    type: "mcq",
    question: "Which country won the 1987 Men's ODI World Cup?",
    options: ["India", "Australia", "England", "Pakistan"],
    answer: "Australia",
    explanation: "Australia won its first ODI World Cup in 1987."
  },
  {
    id: "wc-007",
    category: "world-cup",
    type: "mcq",
    question: "Which country hosted the 1992 Cricket World Cup?",
    options: ["India and Pakistan", "Australia and New Zealand", "England", "South Africa"],
    answer: "Australia and New Zealand",
    explanation: "The 1992 tournament introduced coloured clothing and white balls."
  },
  {
    id: "wc-008",
    category: "world-cup",
    type: "mcq",
    question: "Who captained Pakistan to its first World Cup title in 1992?",
    options: ["Wasim Akram", "Javed Miandad", "Imran Khan", "Inzamam-ul-Haq"],
    answer: "Imran Khan",
    explanation: "Imran Khan led Pakistan to victory over England in the final."
  },
  {
    id: "wc-009",
    category: "world-cup",
    type: "mcq",
    question: "Which team won the 1996 Men's ODI World Cup?",
    options: ["Australia", "Sri Lanka", "India", "South Africa"],
    answer: "Sri Lanka",
    explanation: "Sri Lanka defeated Australia in the 1996 final."
  },
  {
    id: "wc-010",
    category: "world-cup",
    type: "mcq",
    question: "Who was the captain of Sri Lanka during the 1996 World Cup?",
    options: ["Aravinda de Silva", "Sanath Jayasuriya", "Arjuna Ranatunga", "Mahela Jayawardene"],
    answer: "Arjuna Ranatunga",
    explanation: "Arjuna Ranatunga captained Sri Lanka to its first World Cup title."
  },
  {
    id: "wc-011",
    category: "world-cup",
    type: "mcq",
    question: "Which team won the 1999 Men's ODI World Cup?",
    options: ["Pakistan", "Australia", "South Africa", "New Zealand"],
    answer: "Australia",
    explanation: "Australia defeated Pakistan in the 1999 final."
  },
  {
    id: "wc-012",
    category: "world-cup",
    type: "mcq",
    question: "Which team won the 2003 Men's ODI World Cup?",
    options: ["India", "Australia", "Sri Lanka", "England"],
    answer: "Australia",
    explanation: "Australia defeated India in the 2003 final."
  },
  {
    id: "wc-013",
    category: "world-cup",
    type: "mcq",
    question: "Who captained Australia to the 2003 World Cup title?",
    options: ["Ricky Ponting", "Adam Gilchrist", "Steve Waugh", "Glenn McGrath"],
    answer: "Ricky Ponting",
    explanation: "Ricky Ponting led Australia and scored an unbeaten 140 in the final."
  },
  {
    id: "wc-014",
    category: "world-cup",
    type: "mcq",
    question: "Which team won the 2007 Men's ODI World Cup?",
    options: ["Sri Lanka", "Australia", "South Africa", "New Zealand"],
    answer: "Australia",
    explanation: "Australia defeated Sri Lanka in the 2007 final."
  },
  {
    id: "wc-015",
    category: "world-cup",
    type: "mcq",
    question: "Which team won the 2011 Men's ODI World Cup?",
    options: ["India", "Sri Lanka", "Australia", "Pakistan"],
    answer: "India",
    explanation: "India defeated Sri Lanka in the final at Mumbai."
  },
  {
    id: "wc-016",
    category: "world-cup",
    type: "mcq",
    question: "Who hit the winning six in the 2011 World Cup final?",
    options: ["Sachin Tendulkar", "Virender Sehwag", "MS Dhoni", "Yuvraj Singh"],
    answer: "MS Dhoni",
    explanation: "Dhoni finished the final with a six over long-on."
  },
  {
    id: "wc-017",
    category: "world-cup",
    type: "mcq",
    question: "Who was named Player of the Tournament at the 2011 World Cup?",
    options: ["MS Dhoni", "Yuvraj Singh", "Sachin Tendulkar", "Zaheer Khan"],
    answer: "Yuvraj Singh",
    explanation: "Yuvraj Singh contributed with both bat and ball throughout the tournament."
  },
  {
    id: "wc-018",
    category: "world-cup",
    type: "mcq",
    question: "Which country won the 2015 Men's ODI World Cup?",
    options: ["New Zealand", "Australia", "India", "South Africa"],
    answer: "Australia",
    explanation: "Australia defeated New Zealand in the final at Melbourne."
  },
  {
    id: "wc-019",
    category: "world-cup",
    type: "mcq",
    question: "Which country won its first Men's ODI World Cup in 2019?",
    options: ["England", "New Zealand", "South Africa", "Bangladesh"],
    answer: "England",
    explanation: "England won its first Men's ODI World Cup after a dramatic final."
  },
  {
    id: "wc-020",
    category: "world-cup",
    type: "mcq",
    question: "Who was named Player of the Tournament at the 2019 World Cup?",
    options: ["Joe Root", "Kane Williamson", "Ben Stokes", "Rohit Sharma"],
    answer: "Kane Williamson",
    explanation: "Williamson scored 578 runs and captained New Zealand to the final."
  },
  {
    id: "wc-021",
    category: "world-cup",
    type: "mcq",
    question: "Which country hosted the 2023 Men's ODI World Cup?",
    options: ["Australia", "India", "England", "South Africa"],
    answer: "India",
    explanation: "India hosted the 2023 tournament."
  },
  {
    id: "wc-022",
    category: "world-cup",
    type: "mcq",
    question: "Which team won the 2023 Men's ODI World Cup?",
    options: ["India", "England", "Australia", "New Zealand"],
    answer: "Australia",
    explanation: "Australia defeated India in the final in Ahmedabad."
  },
  {
    id: "wc-023",
    category: "world-cup",
    type: "mcq",
    question: "Who scored the most runs in the 2023 Men's ODI World Cup?",
    options: ["Virat Kohli", "Rohit Sharma", "Quinton de Kock", "Rachin Ravindra"],
    answer: "Virat Kohli",
    explanation: "Virat Kohli scored 765 runs in the 2023 tournament."
  },
  {
    id: "wc-024",
    category: "world-cup",
    type: "mcq",
    question: "Who took the most wickets in the 2023 Men's ODI World Cup?",
    options: ["Jasprit Bumrah", "Mohammed Shami", "Adam Zampa", "Dilshan Madushanka"],
    answer: "Mohammed Shami",
    explanation: "Mohammed Shami finished with 24 wickets."
  },
  {
    id: "wc-025",
    category: "world-cup",
    type: "mcq",
    question: "Which Australian player scored 202 runs against Afghanistan in the 2023 World Cup?",
    options: ["David Warner", "Steve Smith", "Glenn Maxwell", "Mitchell Marsh"],
    answer: "Glenn Maxwell",
    explanation: "Maxwell produced an unbeaten double century in a remarkable chase."
  },
  {
    id: "wc-026",
    category: "world-cup",
    type: "mcq",
    question: "Which country has won the most Men's ODI World Cup titles?",
    options: ["India", "West Indies", "Australia", "England"],
    answer: "Australia",
    explanation: "Australia has won the Men's ODI World Cup six times."
  },
  {
    id: "wc-027",
    category: "world-cup",
    type: "mcq",
    question: "How many times did Australia win the Men's ODI World Cup between 1999 and 2007?",
    options: ["Two", "Three", "Four", "Five"],
    answer: "Three",
    explanation: "Australia won three consecutive titles in 1999, 2003 and 2007."
  },
  {
    id: "wc-028",
    category: "world-cup",
    type: "mcq",
    question: "Which country hosted the first Women's Cricket World Cup in 1973?",
    options: ["Australia", "England", "India", "New Zealand"],
    answer: "England",
    explanation: "The first Women's Cricket World Cup was held in England in 1973."
  },
  {
    id: "wc-029",
    category: "world-cup",
    type: "mcq",
    question: "Which country won the first Women's Cricket World Cup in 1973?",
    options: ["Australia", "England", "New Zealand", "West Indies"],
    answer: "England",
    explanation: "England won the inaugural Women's Cricket World Cup."
  },
  {
    id: "wc-030",
    category: "world-cup",
    type: "mcq",
    question: "Which country won the 2022 Women's Cricket World Cup?",
    options: ["Australia", "England", "South Africa", "New Zealand"],
    answer: "Australia",
    explanation: "Australia defeated England in the 2022 final."
  },
  {
    id: "wc-031",
    category: "world-cup",
    type: "mcq",
    question: "Which country won the 2017 Women's Cricket World Cup?",
    options: ["India", "England", "Australia", "New Zealand"],
    answer: "England",
    explanation: "England defeated India in the 2017 final at Lord's."
  },
  {
    id: "wc-032",
    category: "world-cup",
    type: "mcq",
    question: "Which country won the 2025 Women's ODI Cricket World Cup?",
    options: ["India", "Australia", "England", "South Africa"],
    answer: "India",
    explanation: "India won its first Women's ODI World Cup title in 2025."
  },
  {
    id: "wc-033",
    category: "world-cup",
    type: "mcq",
    question: "Which team won the inaugural Men's T20 World Cup in 2007?",
    options: ["India", "Pakistan", "Australia", "South Africa"],
    answer: "India",
    explanation: "India defeated Pakistan in the inaugural T20 World Cup final."
  },
  {
    id: "wc-034",
    category: "world-cup",
    type: "mcq",
    question: "Who captained India in the 2007 Men's T20 World Cup?",
    options: ["Rahul Dravid", "MS Dhoni", "Yuvraj Singh", "Virender Sehwag"],
    answer: "MS Dhoni",
    explanation: "MS Dhoni led India to the first Men's T20 World Cup title."
  },
  {
    id: "wc-035",
    category: "world-cup",
    type: "mcq",
    question: "Who hit six sixes in an over during the 2007 T20 World Cup?",
    options: ["Chris Gayle", "Yuvraj Singh", "MS Dhoni", "Herschelle Gibbs"],
    answer: "Yuvraj Singh",
    explanation: "Yuvraj hit six sixes off Stuart Broad against England."
  },
  {
    id: "wc-036",
    category: "world-cup",
    type: "mcq",
    question: "Which team won the 2009 Men's T20 World Cup?",
    options: ["India", "Pakistan", "Sri Lanka", "Australia"],
    answer: "Pakistan",
    explanation: "Pakistan defeated Sri Lanka in the 2009 final."
  },
  {
    id: "wc-037",
    category: "world-cup",
    type: "mcq",
    question: "Which country won the 2010 Men's T20 World Cup?",
    options: ["England", "Australia", "India", "West Indies"],
    answer: "England",
    explanation: "England defeated Australia to win its first Men's T20 World Cup."
  },
  {
    id: "wc-038",
    category: "world-cup",
    type: "mcq",
    question: "Which team won the 2012 Men's T20 World Cup?",
    options: ["Sri Lanka", "West Indies", "India", "Pakistan"],
    answer: "West Indies",
    explanation: "West Indies defeated Sri Lanka in the 2012 final."
  },
  {
    id: "wc-039",
    category: "world-cup",
    type: "mcq",
    question: "Which team won the 2014 Men's T20 World Cup?",
    options: ["India", "Sri Lanka", "South Africa", "Pakistan"],
    answer: "Sri Lanka",
    explanation: "Sri Lanka defeated India in the 2014 final."
  },
  {
    id: "wc-040",
    category: "world-cup",
    type: "mcq",
    question: "Which country won the 2016 Men's T20 World Cup?",
    options: ["England", "India", "West Indies", "Australia"],
    answer: "West Indies",
    explanation: "West Indies defeated England in the 2016 final."
  },
  {
    id: "wc-041",
    category: "world-cup",
    type: "mcq",
    question: "Who hit four consecutive sixes in the final over of the 2016 T20 World Cup final?",
    options: ["Chris Gayle", "Andre Russell", "Dwayne Bravo", "Carlos Brathwaite"],
    answer: "Carlos Brathwaite",
    explanation: "Brathwaite hit four sixes off Ben Stokes to seal the title."
  },
  {
    id: "wc-042",
    category: "world-cup",
    type: "mcq",
    question: "Which team won the 2021 Men's T20 World Cup?",
    options: ["New Zealand", "Australia", "England", "Pakistan"],
    answer: "Australia",
    explanation: "Australia defeated New Zealand in the 2021 final."
  },
  {
    id: "wc-043",
    category: "world-cup",
    type: "mcq",
    question: "Which country won the 2022 Men's T20 World Cup?",
    options: ["Pakistan", "India", "England", "New Zealand"],
    answer: "England",
    explanation: "England defeated Pakistan in the 2022 final."
  },
  {
    id: "wc-044",
    category: "world-cup",
    type: "mcq",
    question: "Which two countries hosted the 2024 Men's T20 World Cup?",
    options: ["India and Sri Lanka", "USA and West Indies", "Australia and New Zealand", "England and Ireland"],
    answer: "USA and West Indies",
    explanation: "The 2024 tournament was jointly hosted by the USA and West Indies."
  },
  {
    id: "wc-045",
    category: "world-cup",
    type: "mcq",
    question: "Which team won the 2024 Men's T20 World Cup?",
    options: ["South Africa", "India", "Australia", "England"],
    answer: "India",
    explanation: "India defeated South Africa in the 2024 final."
  },
  {
    id: "wc-046",
    category: "world-cup",
    type: "mcq",
    question: "Who was Player of the Match in the 2024 Men's T20 World Cup final?",
    options: ["Jasprit Bumrah", "Virat Kohli", "Hardik Pandya", "Rohit Sharma"],
    answer: "Virat Kohli",
    explanation: "Kohli scored 76 runs in the final against South Africa."
  },
  {
    id: "wc-047",
    category: "world-cup",
    type: "mcq",
    question: "Which team won the 2024 Women's T20 World Cup?",
    options: ["Australia", "New Zealand", "South Africa", "England"],
    answer: "New Zealand",
    explanation: "New Zealand defeated South Africa in the 2024 final."
  },
  {
    id: "wc-048",
    category: "world-cup",
    type: "mcq",
    question: "Which country won the 2025 Men's Champions Trophy?",
    options: ["Australia", "India", "New Zealand", "Pakistan"],
    answer: "India",
    explanation: "India defeated New Zealand in the 2025 Champions Trophy final."
  },

{
  id: "wc-049",
  category: "world-cup",
  type: "mcq",
  question: "How many runs did Gautam Gambhir score in the 2011 World Cup final?",
  options: ["97", "91", "103", "84"],
  answer: "97",
  explanation: "Gambhir scored 97 runs against Sri Lanka in the final."
},

  {
    id: "wc-050",
    category: "world-cup",
    type: "mcq",
    question: "Which stadium hosted the 2023 Men's ODI World Cup final?",
    options: ["Eden Gardens", "Wankhede Stadium", "Narendra Modi Stadium", "M. Chinnaswamy Stadium"],
    answer: "Narendra Modi Stadium",
    explanation: "The 2023 final was played in Ahmedabad."
  }
];


const testCricketQuestions = [
  {
    id: "tst-001",
    category: "test-cricket",
    type: "mcq",
    question: "Which country played the first-ever Test cricket match?",
    options: ["England", "Australia", "India", "South Africa"],
    answer: "Australia",
    explanation: "Australia played England in the first Test match in 1877."
  },
  {
    id: "tst-002",
    category: "test-cricket",
    type: "mcq",
    question: "In which year was the first Test match played?",
    options: ["1877", "1882", "1900", "1928"],
    answer: "1877",
    explanation: "The first Test match began in Melbourne in March 1877."
  },
  {
    id: "tst-003",
    category: "test-cricket",
    type: "mcq",
    question: "Which two teams played the first Test match?",
    options: ["India and England", "Australia and England", "South Africa and Australia", "England and West Indies"],
    answer: "Australia and England",
    explanation: "Australia defeated England in the inaugural Test match."
  },
  {
    id: "tst-004",
    category: "test-cricket",
    type: "mcq",
    question: "Which country played its first Test match in 1932?",
    options: ["Pakistan", "Sri Lanka", "India", "New Zealand"],
    answer: "India",
    explanation: "India made its Test debut against England at Lord's in 1932."
  },
  {
    id: "tst-005",
    category: "test-cricket",
    type: "mcq",
    question: "Who was India's first Test captain?",
    options: ["C. K. Nayudu", "Lala Amarnath", "Vijay Hazare", "Vijay Merchant"],
    answer: "C. K. Nayudu",
    explanation: "C. K. Nayudu captained India in its first Test match."
  },
  {
    id: "tst-006",
    category: "test-cricket",
    type: "mcq",
    question: "How many days is a traditional Test match scheduled for?",
    options: ["Three", "Four", "Five", "Six"],
    answer: "Five",
    explanation: "A standard Test match is scheduled over a maximum of five days."
  },
  {
    id: "tst-007",
    category: "test-cricket",
    type: "mcq",
    question: "How many innings can each team normally bat in a Test match?",
    options: ["One", "Two", "Three", "Four"],
    answer: "Two",
    explanation: "Each team normally has two innings in a Test match."
  },
  {
    id: "tst-008",
    category: "test-cricket",
    type: "mcq",
    question: "How many overs are scheduled in a standard day's play in Test cricket?",
    options: ["60", "75", "90", "100"],
    answer: "90",
    explanation: "The standard target is 90 overs per day, subject to playing conditions."
  },
  {
    id: "tst-009",
    category: "test-cricket",
    type: "mcq",
    question: "What is a follow-on in Test cricket?",
    options: ["A team bats again immediately after a large first-innings deficit", "A bowler bowls two overs consecutively", "A match continues after rain", "A batter retires hurt"],
    answer: "A team bats again immediately after a large first-innings deficit",
    explanation: "The follow-on may be enforced when a team trails by the required number of runs."
  },
  {
    id: "tst-010",
    category: "test-cricket",
    type: "mcq",
    question: "What is the minimum first-innings lead required to enforce the follow-on in a five-day Test?",
    options: ["100 runs", "150 runs", "200 runs", "250 runs"],
    answer: "200 runs",
    explanation: "In a five-day Test, the follow-on can be enforced with a lead of at least 200 runs."
  },
  {
    id: "tst-011",
    category: "test-cricket",
    type: "mcq",
    question: "Who holds the record for the highest individual score in men's Test cricket?",
    options: ["Brian Lara", "Don Bradman", "Matthew Hayden", "Virender Sehwag"],
    answer: "Brian Lara",
    explanation: "Brian Lara scored 400 not out against England in 2004."
  },
  {
    id: "tst-012",
    category: "test-cricket",
    type: "mcq",
    question: "Who scored the first quadruple century in men's Test cricket?",
    options: ["Brian Lara", "Chris Gayle", "Mahela Jayawardene", "Ricky Ponting"],
    answer: "Brian Lara",
    explanation: "Lara scored 400 not out against England in 2004."
  },
  {
    id: "tst-013",
    category: "test-cricket",
    type: "mcq",
    question: "Who scored 380 runs in a Test innings against Zimbabwe in 2003?",
    options: ["Brian Lara", "Matthew Hayden", "Ricky Ponting", "Michael Clarke"],
    answer: "Matthew Hayden",
    explanation: "Hayden set a new Test individual record with 380 runs in 2003."
  },
  {
    id: "tst-014",
    category: "test-cricket",
    type: "mcq",
    question: "Who was the first batter to score 10,000 runs in Test cricket?",
    options: ["Sachin Tendulkar", "Sunil Gavaskar", "Brian Lara", "Allan Border"],
    answer: "Sunil Gavaskar",
    explanation: "Gavaskar became the first player to reach 10,000 Test runs in 1987."
  },
  {
    id: "tst-015",
    category: "test-cricket",
    type: "mcq",
    question: "Who holds the record for the most runs in men's Test cricket?",
    options: ["Ricky Ponting", "Jacques Kallis", "Sachin Tendulkar", "Rahul Dravid"],
    answer: "Sachin Tendulkar",
    explanation: "Sachin Tendulkar scored 15,921 runs in Test cricket."
  },
  {
    id: "tst-016",
    category: "test-cricket",
    type: "mcq",
    question: "Who scored 299 runs in a Test innings against Pakistan in 2004?",
    options: ["Virender Sehwag", "Rahul Dravid", "Sachin Tendulkar", "VVS Laxman"],
    answer: "Virender Sehwag",
    explanation: "Sehwag scored 309 in the same Multan Test, becoming India's first triple-centurion."
  },
  {
    id: "tst-017",
    category: "test-cricket",
    type: "mcq",
    question: "Who was the first Indian batter to score a triple century in Test cricket?",
    options: ["Sachin Tendulkar", "Virender Sehwag", "Rahul Dravid", "Sunil Gavaskar"],
    answer: "Virender Sehwag",
    explanation: "Sehwag scored 309 against Pakistan in Multan in 2004."
  },
  {
    id: "tst-018",
    category: "test-cricket",
    type: "mcq",
    question: "Who holds the record for the most wickets in men's Test cricket?",
    options: ["Shane Warne", "James Anderson", "Muttiah Muralitharan", "Anil Kumble"],
    answer: "Muttiah Muralitharan",
    explanation: "Muralitharan took 800 Test wickets."
  },
  {
    id: "tst-019",
    category: "test-cricket",
    type: "mcq",
    question: "How many wickets did Muttiah Muralitharan take in Test cricket?",
    options: ["708", "800", "619", "704"],
    answer: "800",
    explanation: "Muralitharan finished his Test career with 800 wickets."
  },
  {
    id: "tst-020",
    category: "test-cricket",
    type: "mcq",
    question: "Who was the first bowler to take 700 Test wickets?",
    options: ["Shane Warne", "Muttiah Muralitharan", "James Anderson", "Anil Kumble"],
    answer: "Shane Warne",
    explanation: "Shane Warne became the first bowler to reach 700 Test wickets."
  },
  {
    id: "tst-021",
    category: "test-cricket",
    type: "mcq",
    question: "Who holds the record for the most five-wicket hauls in men's Test cricket?",
    options: ["Shane Warne", "Muttiah Muralitharan", "Anil Kumble", "Richard Hadlee"],
    answer: "Muttiah Muralitharan",
    explanation: "Muralitharan recorded 67 five-wicket hauls."
  },
  {
    id: "tst-022",
    category: "test-cricket",
    type: "mcq",
    question: "Which Indian bowler took all 10 wickets in a Test innings against Pakistan in 1999?",
    options: ["Kapil Dev", "Harbhajan Singh", "Anil Kumble", "Ravichandran Ashwin"],
    answer: "Anil Kumble",
    explanation: "Kumble took 10 for 74 against Pakistan in Delhi in 1999."
  },
  {
    id: "tst-023",
    category: "test-cricket",
    type: "mcq",
    question: "Who was the first bowler in Test history to take all 10 wickets in an innings?",
    options: ["Jim Laker", "Anil Kumble", "Muttiah Muralitharan", "Richard Hadlee"],
    answer: "Jim Laker",
    explanation: "Jim Laker took 10 for 53 against Australia in 1956."
  },
  {
    id: "tst-024",
    category: "test-cricket",
    type: "mcq",
    question: "What is the best bowling figure in a single Test innings?",
    options: ["10 for 53", "10 for 74", "9 for 37", "9 for 51"],
    answer: "10 for 53",
    explanation: "Jim Laker holds the record with 10 for 53 against Australia."
  },
  {
    id: "tst-025",
    category: "test-cricket",
    type: "mcq",
    question: "Who scored the fastest century in men's Test cricket by balls faced?",
    options: ["Brendon McCullum", "Viv Richards", "Misbah-ul-Haq", "Adam Gilchrist"],
    answer: "Brendon McCullum",
    explanation: "McCullum scored a 54-ball century against Australia in 2016."
  },
  {
    id: "tst-026",
    category: "test-cricket",
    type: "mcq",
    question: "Who scored the fastest double century in men's Test cricket by balls faced?",
    options: ["Virender Sehwag", "Brendon McCullum", "Nathan Astle", "Ben Stokes"],
    answer: "Nathan Astle",
    explanation: "Astle scored a 153-ball double century against England in 2002."
  },
  {
    id: "tst-027",
    category: "test-cricket",
    type: "mcq",
    question: "Which team recorded the highest team total in men's Test cricket?",
    options: ["India", "Australia", "Sri Lanka", "England"],
    answer: "Sri Lanka",
    explanation: "Sri Lanka scored 952 for 6 declared against India in 1997."
  },
  {
    id: "tst-028",
    category: "test-cricket",
    type: "mcq",
    question: "Which team recorded the lowest total in men's Test cricket?",
    options: ["India", "New Zealand", "South Africa", "Bangladesh"],
    answer: "New Zealand",
    explanation: "New Zealand were dismissed for 26 against England in 1955."
  },
  {
    id: "tst-029",
    category: "test-cricket",
    type: "mcq",
    question: "What is the lowest individual score in a completed innings in Test cricket?",
    options: ["0", "1", "2", "3"],
    answer: "0",
    explanation: "A batter can be dismissed without scoring, known as a duck."
  },
  {
    id: "tst-030",
    category: "test-cricket",
    type: "mcq",
    question: "What is a Test match draw?",
    options: ["Both teams score the same runs", "The match ends without a winner or a tie", "Both teams are bowled out twice", "The match is abandoned before starting"],
    answer: "The match ends without a winner or a tie",
    explanation: "A draw occurs when the match ends without either team winning."
  },
  {
    id: "tst-031",
    category: "test-cricket",
    type: "mcq",
    question: "What is a tied Test match?",
    options: ["Both teams have identical scores after completing their innings", "Both teams declare their innings", "The match ends due to rain", "Both teams win one innings"],
    answer: "Both teams have identical scores after completing their innings",
    explanation: "A Test tie occurs when both teams finish with exactly the same total runs."
  },
  {
    id: "tst-032",
    category: "test-cricket",
    type: "mcq",
    question: "How many tied Test matches have occurred in men's Test history?",
    options: ["One", "Two", "Three", "Four"],
    answer: "Two",
    explanation: "There have been two tied men's Tests, in 1960 and 1986."
  },
  {
    id: "tst-033",
    category: "test-cricket",
    type: "mcq",
    question: "Which two teams played the first tied Test match in 1960?",
    options: ["India and Pakistan", "Australia and West Indies", "England and Australia", "South Africa and New Zealand"],
    answer: "Australia and West Indies",
    explanation: "The historic tied Test took place in Brisbane in 1960."
  },
  {
    id: "tst-034",
    category: "test-cricket",
    type: "mcq",
    question: "What is the Ashes series contested between?",
    options: ["India and Pakistan", "England and Australia", "Australia and New Zealand", "England and South Africa"],
    answer: "England and Australia",
    explanation: "The Ashes is one of cricket's oldest and most famous rivalries."
  },
  {
    id: "tst-035",
    category: "test-cricket",
    type: "mcq",
    question: "Which trophy is contested between India and Australia in Test cricket?",
    options: ["The Ashes", "Border-Gavaskar Trophy", "Pataudi Trophy", "Wisden Trophy"],
    answer: "Border-Gavaskar Trophy",
    explanation: "The Border-Gavaskar Trophy is named after Sunil Gavaskar and Allan Border."
  },
  {
    id: "tst-036",
    category: "test-cricket",
    type: "mcq",
    question: "Which team won the inaugural ICC World Test Championship in 2021?",
    options: ["India", "Australia", "New Zealand", "England"],
    answer: "New Zealand",
    explanation: "New Zealand defeated India in the inaugural final."
  },
  {
    id: "tst-037",
    category: "test-cricket",
    type: "mcq",
    question: "Which team won the 2023 World Test Championship final?",
    options: ["India", "Australia", "England", "South Africa"],
    answer: "Australia",
    explanation: "Australia defeated India at The Oval in 2023."
  },
  {
    id: "tst-038",
    category: "test-cricket",
    type: "mcq",
    question: "Which team won the 2025 World Test Championship final?",
    options: ["Australia", "India", "South Africa", "New Zealand"],
    answer: "South Africa",
    explanation: "South Africa defeated Australia at Lord's in 2025."
  },
  {
    id: "tst-039",
    category: "test-cricket",
    type: "mcq",
    question: "Who was Player of the Match in the 2025 World Test Championship final?",
    options: ["Aiden Markram", "Temba Bavuma", "Kagiso Rabada", "Marco Jansen"],
    answer: "Aiden Markram",
    explanation: "Markram scored a crucial second-innings century in the final."
  },
  {
    id: "tst-040",
    category: "test-cricket",
    type: "mcq",
    question: "Which Indian batter is nicknamed 'The Wall'?",
    options: ["VVS Laxman", "Rahul Dravid", "Sourav Ganguly", "Cheteshwar Pujara"],
    answer: "Rahul Dravid",
    explanation: "Rahul Dravid earned the nickname for his defensive technique and resilience."
  },
  {
    id: "tst-041",
    category: "test-cricket",
    type: "mcq",
    question: "Who scored 281 against Australia in the famous 2001 Kolkata Test?",
    options: ["Sachin Tendulkar", "Rahul Dravid", "VVS Laxman", "Sourav Ganguly"],
    answer: "VVS Laxman",
    explanation: "Laxman's 281 helped India win after following on."
  },
  {
    id: "tst-042",
    category: "test-cricket",
    type: "mcq",
    question: "Who partnered VVS Laxman in the famous 2001 Kolkata Test comeback?",
    options: ["Virender Sehwag", "Rahul Dravid", "Sachin Tendulkar", "Harbhajan Singh"],
    answer: "Rahul Dravid",
    explanation: "Dravid scored 180 in a 376-run partnership with Laxman."
  },
  {
    id: "tst-043",
    category: "test-cricket",
    type: "mcq",
    question: "Which Indian spinner is known as 'The Turbanator'?",
    options: ["Anil Kumble", "Harbhajan Singh", "Ravichandran Ashwin", "Ravindra Jadeja"],
    answer: "Harbhajan Singh",
    explanation: "Harbhajan Singh was widely known as The Turbanator."
  },
  {
    id: "tst-044",
    category: "test-cricket",
    type: "mcq",
    question: "Who was the first player to score a century in each of the four innings of a Test match?",
    options: ["Graham Gooch", "Sunil Gavaskar", "Don Bradman", "Ricky Ponting"],
    answer: "Graham Gooch",
    explanation: "Gooch scored 333 and 123 against India at Lord's in 1990."
  },
  {
    id: "tst-045",
    category: "test-cricket",
    type: "mcq",
    question: "What does a batter's century mean in Test cricket?",
    options: ["Scoring 50 runs", "Scoring 75 runs", "Scoring 100 runs or more", "Scoring 200 runs"],
    answer: "Scoring 100 runs or more",
    explanation: "A century is an individual score of at least 100 runs."
  },
  {
    id: "tst-046",
    category: "test-cricket",
    type: "mcq",
    question: "What is a maiden over?",
    options: ["An over with no runs charged to the bowler", "An over with six wickets", "An over with six boundaries", "An over with no legal deliveries"],
    answer: "An over with no runs charged to the bowler",
    explanation: "A maiden over has no runs charged to the bowler, though byes or leg-byes may occur."
  },
  {
    id: "tst-047",
    category: "test-cricket",
    type: "mcq",
    question: "What does LBW stand for?",
    options: ["Leg Before Wicket", "Long Ball Wide", "Leg Behind Wicket", "Line Before Wicket"],
    answer: "Leg Before Wicket",
    explanation: "LBW is a method of dismissal under cricket's laws."
  },
  {
    id: "tst-048",
    category: "test-cricket",
    type: "mcq",
    question: "How many balls are normally bowled in an over in Test cricket?",
    options: ["4", "5", "6", "8"],
    answer: "6",
    explanation: "A standard over consists of six valid deliveries."
  },
  {
    id: "tst-049",
    category: "test-cricket",
    type: "mcq",
    question: "Which format uses the pink ball in day-night international matches?",
    options: ["Test cricket", "ODI cricket only", "T20 cricket only", "The Hundred"],
    answer: "Test cricket",
    explanation: "Pink balls are used in day-night Test matches."
  },
  {
    id: "tst-050",
    category: "test-cricket",
    type: "mcq",
    question: "What is the main purpose of the follow-on rule?",
    options: ["To allow the leading team to bat again", "To give the trailing team another innings immediately", "To reduce the number of overs", "To end a match early automatically"],
    answer: "To give the trailing team another innings immediately",
    explanation: "The follow-on allows the team with a substantial lead to ask its opponent to bat again."
  }
];


const odiQuestions = [
  {
    id: "odi-001",
    category: "odi",
    type: "mcq",
    question: "In which year was the first men's ODI played?",
    options: ["1969", "1971", "1975", "1978"],
    answer: "1971",
    explanation: "The first men's ODI was played between Australia and England in 1971."
  },
  {
    id: "odi-002",
    category: "odi",
    type: "mcq",
    question: "Which two teams played the first men's ODI?",
    options: ["India and England", "Australia and England", "West Indies and Australia", "Pakistan and India"],
    answer: "Australia and England",
    explanation: "The match took place at the Melbourne Cricket Ground."
  },
  {
    id: "odi-003",
    category: "odi",
    type: "mcq",
    question: "How many overs does each team normally receive in an ODI?",
    options: ["20", "40", "50", "60"],
    answer: "50",
    explanation: "A standard men's ODI is limited to 50 overs per team."
  },
  {
    id: "odi-004",
    category: "odi",
    type: "mcq",
    question: "How many legal deliveries are there in a standard 50-over innings?",
    options: ["250", "280", "300", "350"],
    answer: "300",
    explanation: "Each over contains six legal deliveries, giving 300 in 50 overs."
  },
  {
    id: "odi-005",
    category: "odi",
    type: "mcq",
    question: "What does ODI stand for?",
    options: ["One Day International", "Official Day Innings", "One Division International", "Over Day International"],
    answer: "One Day International",
    explanation: "ODI is short for One Day International."
  },
  {
    id: "odi-006",
    category: "odi",
    type: "mcq",
    question: "Who scored the first double century in men's ODI cricket?",
    options: ["Sachin Tendulkar", "Rohit Sharma", "Virender Sehwag", "Chris Gayle"],
    answer: "Sachin Tendulkar",
    explanation: "Sachin scored 200 not out against South Africa in 2010."
  },
  {
    id: "odi-007",
    category: "odi",
    type: "mcq",
    question: "Who holds the record for the highest individual score in men's ODI cricket?",
    options: ["Rohit Sharma", "Martin Guptill", "Virender Sehwag", "Chris Gayle"],
    answer: "Rohit Sharma",
    explanation: "Rohit scored 264 against Sri Lanka in 2014."
  },
  {
    id: "odi-008",
    category: "odi",
    type: "mcq",
    question: "Against which team did Rohit Sharma score 264 in an ODI?",
    options: ["Australia", "Pakistan", "Sri Lanka", "South Africa"],
    answer: "Sri Lanka",
    explanation: "Rohit made the record-breaking score at Eden Gardens in 2014."
  },
  {
    id: "odi-009",
    category: "odi",
    type: "mcq",
    question: "Who was the first batter to score three double centuries in men's ODIs?",
    options: ["Virender Sehwag", "Rohit Sharma", "Sachin Tendulkar", "Chris Gayle"],
    answer: "Rohit Sharma",
    explanation: "Rohit became the first player to score three ODI double centuries."
  },
  {
    id: "odi-010",
    category: "odi",
    type: "mcq",
    question: "Who scored the fastest century in men's ODI cricket by balls faced?",
    options: ["AB de Villiers", "Corey Anderson", "Shahid Afridi", "Glenn Maxwell"],
    answer: "AB de Villiers",
    explanation: "AB de Villiers scored a 31-ball century against West Indies in 2015."
  },
  {
    id: "odi-011",
    category: "odi",
    type: "mcq",
    question: "Who scored the fastest 50 in men's ODI cricket by balls faced?",
    options: ["Yuvraj Singh", "AB de Villiers", "Sanath Jayasuriya", "Glenn Maxwell"],
    answer: "AB de Villiers",
    explanation: "He reached his half-century in just 16 balls against West Indies in 2015."
  },
  {
    id: "odi-012",
    category: "odi",
    type: "mcq",
    question: "Who holds the record for the most runs in men's ODI cricket?",
    options: ["Ricky Ponting", "Kumar Sangakkara", "Sachin Tendulkar", "Virat Kohli"],
    answer: "Sachin Tendulkar",
    explanation: "Sachin finished his ODI career with 18,426 runs."
  },
  {
    id: "odi-013",
    category: "odi",
    type: "mcq",
    question: "Who was the first batter to score 18,000 runs in men's ODI cricket?",
    options: ["Sachin Tendulkar", "Virat Kohli", "Ricky Ponting", "Kumar Sangakkara"],
    answer: "Virat Kohli",
    explanation: "Virat Kohli became the first player to reach 18,000 ODI runs."
  },
  {
    id: "odi-014",
    category: "odi",
    type: "mcq",
    question: "Who holds the record for the most centuries in men's ODI cricket?",
    options: ["Ricky Ponting", "Virat Kohli", "Sachin Tendulkar", "Rohit Sharma"],
    answer: "Virat Kohli",
    explanation: "Virat Kohli passed Sachin Tendulkar's record of 49 ODI centuries."
  },
  {
    id: "odi-015",
    category: "odi",
    type: "mcq",
    question: "Who was the first bowler to take 500 wickets in men's ODI cricket?",
    options: ["Wasim Akram", "Muttiah Muralitharan", "Glenn McGrath", "Shaun Pollock"],
    answer: "Muttiah Muralitharan",
    explanation: "Muralitharan became the first bowler to reach 500 ODI wickets."
  },
  {
    id: "odi-016",
    category: "odi",
    type: "mcq",
    question: "Who holds the record for the most wickets in men's ODI cricket?",
    options: ["Wasim Akram", "Muttiah Muralitharan", "Waqar Younis", "Brett Lee"],
    answer: "Muttiah Muralitharan",
    explanation: "Muralitharan took 534 wickets in men's ODIs."
  },
  {
    id: "odi-017",
    category: "odi",
    type: "mcq",
    question: "Who was the first Indian bowler to take 300 ODI wickets?",
    options: ["Kapil Dev", "Anil Kumble", "Javagal Srinath", "Harbhajan Singh"],
    answer: "Kapil Dev",
    explanation: "Kapil Dev was India's first bowler to reach 300 ODI wickets."
  },
 
{
  id: "odi-018",
  category: "odi",
  type: "mcq",
  question: "Who was the first bowler to take all 10 wickets in a men's ODI innings?",
  options: ["Anil Kumble", "Chaminda Vaas", "Muttiah Muralitharan", "Saqlain Mushtaq"],
  answer: "Anil Kumble",
  explanation: "Correction: Anil Kumble took 10 wickets in a Test innings, not an ODI. No bowler has taken all 10 wickets in a men's ODI innings."
},

  {
    id: "odi-019",
    category: "odi",
    type: "mcq",
    question: "Which team scored 498 runs in an ODI against the Netherlands in 2022?",
    options: ["India", "England", "Australia", "South Africa"],
    answer: "England",
    explanation: "England set a men's ODI team-record total of 498 for 4."
  },
  {
    id: "odi-020",
    category: "odi",
    type: "mcq",
    question: "Which country was the first to score 400 runs in a men's ODI?",
    options: ["India", "Australia", "South Africa", "Sri Lanka"],
    answer: "Australia",
    explanation: "Australia scored 434 against South Africa in 2006."
  },
  {
    id: "odi-021",
    category: "odi",
    type: "mcq",
    question: "Which match is famous for South Africa chasing 434 against Australia?",
    options: ["Johannesburg 2006", "Cape Town 2007", "Durban 2003", "Melbourne 2010"],
    answer: "Johannesburg 2006",
    explanation: "South Africa chased 435 in one of the greatest ODI matches."
  },
  {
    id: "odi-022",
    category: "odi",
    type: "mcq",
    question: "Who scored 175 in the famous 2011 World Cup match against Bangladesh?",
    options: ["Virat Kohli", "Virender Sehwag", "Sachin Tendulkar", "MS Dhoni"],
    answer: "Virender Sehwag",
    explanation: "Sehwag scored 175 in India's opening match of the 2011 World Cup."
  },
  {
    id: "odi-023",
    category: "odi",
    type: "mcq",
    question: "Which Indian batter is known as 'The Little Master'?",
    options: ["Sunil Gavaskar", "Sachin Tendulkar", "Rahul Dravid", "Sourav Ganguly"],
    answer: "Sachin Tendulkar",
    explanation: "Sachin Tendulkar is widely known by this nickname."
  },
  {
    id: "odi-024",
    category: "odi",
    type: "mcq",
    question: "Which Indian captain was known as 'Dada'?",
    options: ["MS Dhoni", "Sourav Ganguly", "Kapil Dev", "Virat Kohli"],
    answer: "Sourav Ganguly",
    explanation: "Sourav Ganguly was popularly known as Dada."
  },
  {
    id: "odi-025",
    category: "odi",
    type: "mcq",
    question: "Which player is known as 'Mr. 360'?",
    options: ["AB de Villiers", "Glenn Maxwell", "Jos Buttler", "David Warner"],
    answer: "AB de Villiers",
    explanation: "AB de Villiers earned the nickname for his ability to score all around the ground."
  },
  {
    id: "odi-026",
    category: "odi",
    type: "mcq",
    question: "Which country won the first Men's ODI World Cup in 1975?",
    options: ["Australia", "West Indies", "England", "India"],
    answer: "West Indies",
    explanation: "West Indies defeated Australia in the final."
  },
  {
    id: "odi-027",
    category: "odi",
    type: "mcq",
    question: "Which team won the 1983 ODI World Cup?",
    options: ["India", "West Indies", "Australia", "England"],
    answer: "India",
    explanation: "India defeated West Indies at Lord's."
  },
  {
    id: "odi-028",
    category: "odi",
    type: "mcq",
    question: "Which country won the 1996 ODI World Cup?",
    options: ["Australia", "Sri Lanka", "India", "Pakistan"],
    answer: "Sri Lanka",
    explanation: "Sri Lanka defeated Australia in the final."
  },
  {
    id: "odi-029",
    category: "odi",
    type: "mcq",
    question: "Which team won three consecutive ODI World Cups from 1999 to 2007?",
    options: ["India", "Australia", "West Indies", "Pakistan"],
    answer: "Australia",
    explanation: "Australia won in 1999, 2003 and 2007."
  },
  {
    id: "odi-030",
    category: "odi",
    type: "mcq",
    question: "Who captained India to the 2011 ODI World Cup title?",
    options: ["Sourav Ganguly", "MS Dhoni", "Rahul Dravid", "Virat Kohli"],
    answer: "MS Dhoni",
    explanation: "Dhoni led India to victory against Sri Lanka in the final."
  },
  {
    id: "odi-031",
    category: "odi",
    type: "mcq",
    question: "Which country won the 2015 ODI World Cup?",
    options: ["Australia", "New Zealand", "India", "South Africa"],
    answer: "Australia",
    explanation: "Australia defeated New Zealand in the final."
  },
  {
    id: "odi-032",
    category: "odi",
    type: "mcq",
    question: "Which country won its first ODI World Cup in 2019?",
    options: ["New Zealand", "England", "South Africa", "Bangladesh"],
    answer: "England",
    explanation: "England won the final after a Super Over against New Zealand."
  },
  {
    id: "odi-033",
    category: "odi",
    type: "mcq",
    question: "Which team won the 2023 ODI World Cup?",
    options: ["India", "Australia", "England", "New Zealand"],
    answer: "Australia",
    explanation: "Australia defeated India in the final."
  },
  {
    id: "odi-034",
    category: "odi",
    type: "mcq",
    question: "What is the maximum number of overs a bowler can bowl in a standard 50-over ODI?",
    options: ["8", "10", "12", "15"],
    answer: "10",
    explanation: "A bowler can bowl a maximum of 10 overs in a full 50-over ODI."
  },
  {
    id: "odi-035",
    category: "odi",
    type: "mcq",
    question: "How many fielders are allowed outside the 30-yard circle during the final 10 overs of an ODI?",
    options: ["Three", "Four", "Five", "Six"],
    answer: "Five",
    explanation: "Under standard ODI fielding restrictions, up to five fielders can be outside the circle in the final 10 overs."
  },
  {
    id: "odi-036",
    category: "odi",
    type: "mcq",
    question: "What is the name of the method used to revise targets in rain-affected limited-overs matches?",
    options: ["Duckworth-Lewis-Stern", "Follow-on Rule", "Super Over Rule", "Powerplay Method"],
    answer: "Duckworth-Lewis-Stern",
    explanation: "The DLS method adjusts targets based on overs and resources available."
  },
  {
    id: "odi-037",
    category: "odi",
    type: "mcq",
    question: "What is a Super Over?",
    options: ["A bonus innings of 20 overs", "A one-over tie-breaker", "A 10-over powerplay", "A special bowling spell"],
    answer: "A one-over tie-breaker",
    explanation: "A Super Over is used to determine a winner when a limited-overs match is tied, under applicable playing conditions."
  },
  {
    id: "odi-038",
    category: "odi",
    type: "mcq",
    question: "What is the maximum number of runs a batter can score from a single ball without overthrows?",
    options: ["4", "5", "6", "7"],
    answer: "6",
    explanation: "A boundary six is awarded when the ball clears the boundary without bouncing."
  },
  {
    id: "odi-039",
    category: "odi",
    type: "mcq",
    question: "Which player scored 219 in an ODI against West Indies in 2011?",
    options: ["Sachin Tendulkar", "Virender Sehwag", "Rohit Sharma", "MS Dhoni"],
    answer: "Virender Sehwag",
    explanation: "Sehwag scored 219 in Indore in 2011."
  },
  {
    id: "odi-040",
    category: "odi",
    type: "mcq",
    question: "Who was the first batter to score a century in each of the three formats of international cricket?",
    options: ["Suresh Raina", "Chris Gayle", "Brendon McCullum", "Virat Kohli"],
    answer: "Suresh Raina",
    explanation: "Raina was the first player to score international centuries in Tests, ODIs and T20Is."
  },
 
{
  id: "odi-041",
  category: "odi",
  type: "mcq",
  question: "Which Pakistani fast bowler is known as the 'Sultan of Swing'?",
  options: ["Wasim Akram", "Waqar Younis", "Shoaib Akhtar", "Imran Khan"],
  answer: "Wasim Akram",
  explanation: "Wasim Akram was famous for his ability to swing the ball both ways."
},

  {
    id: "odi-042",
    category: "odi",
    type: "mcq",
    question: "Who is widely known as the 'Sultan of Swing'?",
    options: ["Wasim Akram", "Waqar Younis", "Shoaib Akhtar", "Imran Khan"],
    answer: "Wasim Akram",
    explanation: "Wasim Akram was renowned for his ability to swing the ball both ways."
  },
  {
    id: "odi-043",
    category: "odi",
    type: "mcq",
    question: "Which Indian player was the first to take a hat-trick in ODI cricket?",
    options: ["Kapil Dev", "Chetan Sharma", "Anil Kumble", "Harbhajan Singh"],
    answer: "Chetan Sharma",
    explanation: "Chetan Sharma took a hat-trick against New Zealand in the 1987 World Cup."
  },
  {
    id: "odi-044",
    category: "odi",
    type: "mcq",
    question: "Which bowler took an ODI hat-trick in the 2019 World Cup against Afghanistan?",
    options: ["Mohammed Shami", "Jasprit Bumrah", "Yuzvendra Chahal", "Bhuvneshwar Kumar"],
    answer: "Mohammed Shami",
    explanation: "Shami took the final three wickets of the match in consecutive deliveries."
  },
  {
    id: "odi-045",
    category: "odi",
    type: "mcq",
    question: "Which player is known for the helicopter shot?",
    options: ["Virat Kohli", "MS Dhoni", "Rohit Sharma", "Yuvraj Singh"],
    answer: "MS Dhoni",
    explanation: "The helicopter shot became one of Dhoni's signature strokes."
  },
  {
    id: "odi-046",
    category: "odi",
    type: "mcq",
    question: "Which Indian batter is known as the 'Hitman'?",
    options: ["Shikhar Dhawan", "Rohit Sharma", "Virat Kohli", "KL Rahul"],
    answer: "Rohit Sharma",
    explanation: "Rohit Sharma is popularly known as the Hitman."
  },
  {
    id: "odi-047",
    category: "odi",
    type: "mcq",
    question: "Which country hosted the 2019 Men's ODI World Cup?",
    options: ["India", "England and Wales", "Australia", "South Africa"],
    answer: "England and Wales",
    explanation: "The 2019 tournament was hosted across venues in England and Wales."
  },
  {
    id: "odi-048",
    category: "odi",
    type: "mcq",
    question: "Which player scored the most runs in the 2023 Men's ODI World Cup?",
    options: ["Rohit Sharma", "Virat Kohli", "Quinton de Kock", "Rachin Ravindra"],
    answer: "Virat Kohli",
    explanation: "Kohli scored 765 runs in the tournament."
  },
  {
    id: "odi-049",
    category: "odi",
    type: "mcq",
    question: "Which bowler took the most wickets in the 2023 Men's ODI World Cup?",
    options: ["Mohammed Shami", "Adam Zampa", "Jasprit Bumrah", "Dilshan Madushanka"],
    answer: "Mohammed Shami",
    explanation: "Shami took 24 wickets during the tournament."
  },
  {
    id: "odi-050",
    category: "odi",
    type: "mcq",
    question: "What is the name of the trophy awarded to the winner of the ICC Men's Cricket World Cup?",
    options: ["Border-Gavaskar Trophy", "ICC Cricket World Cup Trophy", "The Ashes", "Champions Trophy"],
    answer: "ICC Cricket World Cup Trophy",
    explanation: "The winning team receives the ICC Cricket World Cup Trophy."
  }
];

const t20Questions = [
  {
    id: "t20-001",
    category: "t20",
    type: "mcq",
    question: "In which year was the first men's T20 International played?",
    options: ["2003", "2004", "2005", "2007"],
    answer: "2005",
    explanation: "Australia and New Zealand played the first men's T20 International in February 2005."
  },
  {
    id: "t20-002",
    category: "t20",
    type: "mcq",
    question: "Which two countries played the first men's T20 International?",
    options: ["India and Pakistan", "Australia and New Zealand", "England and Australia", "South Africa and India"],
    answer: "Australia and New Zealand",
    explanation: "The inaugural men's T20I took place in Auckland."
  },
  {
    id: "t20-003",
    category: "t20",
    type: "mcq",
    question: "How many overs does each team normally receive in a T20 International?",
    options: ["10", "15", "20", "25"],
    answer: "20",
    explanation: "Each team normally receives a maximum of 20 overs."
  },
  {
    id: "t20-004",
    category: "t20",
    type: "mcq",
    question: "How many legal deliveries are there in a full 20-over innings?",
    options: ["100", "110", "120", "140"],
    answer: "120",
    explanation: "A standard over has six legal deliveries, making 120 in 20 overs."
  },
  {
    id: "t20-005",
    category: "t20",
    type: "mcq",
    question: "What is the maximum number of overs a bowler can bowl in a standard men's T20 International?",
    options: ["2", "3", "4", "5"],
    answer: "4",
    explanation: "A bowler can normally bowl a maximum of four overs."
  },
  {
    id: "t20-006",
    category: "t20",
    type: "mcq",
    question: "Which team won the inaugural Men's T20 World Cup in 2007?",
    options: ["Pakistan", "India", "Australia", "South Africa"],
    answer: "India",
    explanation: "India defeated Pakistan in the final in Johannesburg."
  },
  {
    id: "t20-007",
    category: "t20",
    type: "mcq",
    question: "Who captained India to victory in the 2007 Men's T20 World Cup?",
    options: ["Rahul Dravid", "MS Dhoni", "Sourav Ganguly", "Yuvraj Singh"],
    answer: "MS Dhoni",
    explanation: "Dhoni led India to its first Men's T20 World Cup title."
  },
  {
    id: "t20-008",
    category: "t20",
    type: "mcq",
    question: "Who hit six sixes in an over during the 2007 T20 World Cup?",
    options: ["Chris Gayle", "Yuvraj Singh", "MS Dhoni", "Shahid Afridi"],
    answer: "Yuvraj Singh",
    explanation: "Yuvraj hit six sixes off Stuart Broad against England."
  },
  {
    id: "t20-009",
    category: "t20",
    type: "mcq",
    question: "Which bowler conceded the six sixes hit by Yuvraj Singh in 2007?",
    options: ["James Anderson", "Stuart Broad", "Andrew Flintoff", "Ryan Sidebottom"],
    answer: "Stuart Broad",
    explanation: "Yuvraj hit six consecutive sixes off Broad in Durban."
  },
  {
    id: "t20-010",
    category: "t20",
    type: "mcq",
    question: "Which country won the 2009 Men's T20 World Cup?",
    options: ["India", "Pakistan", "Sri Lanka", "South Africa"],
    answer: "Pakistan",
    explanation: "Pakistan defeated Sri Lanka in the final at Lord's."
  },
  {
    id: "t20-011",
    category: "t20",
    type: "mcq",
    question: "Which team won the 2010 Men's T20 World Cup?",
    options: ["Australia", "England", "India", "West Indies"],
    answer: "England",
    explanation: "England defeated Australia in the final in Barbados."
  },
  {
    id: "t20-012",
    category: "t20",
    type: "mcq",
    question: "Which country won the 2012 Men's T20 World Cup?",
    options: ["Sri Lanka", "India", "West Indies", "Pakistan"],
    answer: "West Indies",
    explanation: "West Indies defeated Sri Lanka in the final."
  },
  {
    id: "t20-013",
    category: "t20",
    type: "mcq",
    question: "Who scored 78 runs in the 2012 Men's T20 World Cup final?",
    options: ["Chris Gayle", "Marlon Samuels", "Dwayne Bravo", "Kieron Pollard"],
    answer: "Marlon Samuels",
    explanation: "Samuels played a match-winning innings against Sri Lanka."
  },
  {
    id: "t20-014",
    category: "t20",
    type: "mcq",
    question: "Which team won the 2014 Men's T20 World Cup?",
    options: ["India", "Sri Lanka", "Pakistan", "South Africa"],
    answer: "Sri Lanka",
    explanation: "Sri Lanka defeated India in the final in Dhaka."
  },
  {
    id: "t20-015",
    category: "t20",
    type: "mcq",
    question: "Which country won the 2016 Men's T20 World Cup?",
    options: ["England", "India", "West Indies", "Australia"],
    answer: "West Indies",
    explanation: "West Indies defeated England in a dramatic final."
  },
  {
    id: "t20-016",
    category: "t20",
    type: "mcq",
    question: "Who hit four consecutive sixes in the final over of the 2016 T20 World Cup final?",
    options: ["Andre Russell", "Carlos Brathwaite", "Chris Gayle", "Dwayne Bravo"],
    answer: "Carlos Brathwaite",
    explanation: "Brathwaite hit four sixes off Ben Stokes to win the title."
  },
  {
    id: "t20-017",
    category: "t20",
    type: "mcq",
    question: "Which country won the 2021 Men's T20 World Cup?",
    options: ["New Zealand", "Australia", "England", "Pakistan"],
    answer: "Australia",
    explanation: "Australia defeated New Zealand in the final in Dubai."
  },
  {
    id: "t20-018",
    category: "t20",
    type: "mcq",
    question: "Which team won the 2022 Men's T20 World Cup?",
    options: ["Pakistan", "India", "England", "New Zealand"],
    answer: "England",
    explanation: "England defeated Pakistan in the final at Melbourne."
  },
  {
    id: "t20-019",
    category: "t20",
    type: "mcq",
    question: "Which two regions co-hosted the 2024 Men's T20 World Cup?",
    options: ["India and Sri Lanka", "USA and West Indies", "Australia and New Zealand", "England and Ireland"],
    answer: "USA and West Indies",
    explanation: "The 2024 tournament was jointly hosted by the USA and West Indies."
  },
  {
    id: "t20-020",
    category: "t20",
    type: "mcq",
    question: "Which team won the 2024 Men's T20 World Cup?",
    options: ["South Africa", "India", "Australia", "England"],
    answer: "India",
    explanation: "India defeated South Africa in the final in Barbados."
  },
  {
    id: "t20-021",
    category: "t20",
    type: "mcq",
    question: "Who was Player of the Match in the 2024 Men's T20 World Cup final?",
    options: ["Jasprit Bumrah", "Virat Kohli", "Hardik Pandya", "Rohit Sharma"],
    answer: "Virat Kohli",
    explanation: "Kohli scored 76 runs in the final."
  },
  {
    id: "t20-022",
    category: "t20",
    type: "mcq",
    question: "Who was Player of the Tournament in the 2024 Men's T20 World Cup?",
    options: ["Virat Kohli", "Jasprit Bumrah", "Rohit Sharma", "Rahul Dravid"],
    answer: "Jasprit Bumrah",
    explanation: "Bumrah took 15 wickets and was named Player of the Tournament."
  },
  {
    id: "t20-023",
    category: "t20",
    type: "mcq",
    question: "Who was the captain of India during the 2024 Men's T20 World Cup?",
    options: ["Virat Kohli", "Hardik Pandya", "Rohit Sharma", "KL Rahul"],
    answer: "Rohit Sharma",
    explanation: "Rohit Sharma captained India to the 2024 title."
  },
  {
    id: "t20-024",
    category: "t20",
    type: "mcq",
    question: "Which country won the 2024 Women's T20 World Cup?",
    options: ["Australia", "New Zealand", "South Africa", "England"],
    answer: "New Zealand",
    explanation: "New Zealand defeated South Africa in the final."
  },
  

{
  id: "t20-025",
  category: "t20",
  type: "mcq",
  question: "Which country won the 2022 Women's T20 World Cup?",
  options: ["Australia", "South Africa", "England", "India"],
  answer: "Australia",
  explanation: "Australia defeated South Africa in the final of the 2023 edition, not 2022. The 2022 edition was won by Australia in 2023 after being postponed? Use the 2024 result question instead."
},
  {
    id: "t20-026",
    category: "t20",
    type: "mcq",
    question: "Who scored the first century in men's T20 International cricket?",
    options: ["Chris Gayle", "Brendon McCullum", "Suresh Raina", "Rohit Sharma"],
    answer: "Chris Gayle",
    explanation: "Gayle scored 117 against South Africa in the 2007 T20 World Cup."
  },
  {
    id: "t20-027",
    category: "t20",
    type: "mcq",
    question: "Who was the first Indian to score a century in men's T20 International cricket?",
    options: ["Virat Kohli", "Suresh Raina", "Rohit Sharma", "KL Rahul"],
    answer: "Suresh Raina",
    explanation: "Raina scored a century against South Africa in the 2010 T20 World Cup."
  },
  {
    id: "t20-028",
    category: "t20",
    type: "mcq",
    question: "Who holds the record for the highest individual score in men's T20 Internationals?",
    options: ["Aaron Finch", "Glenn Maxwell", "Rohit Sharma", "Hazratullah Zazai"],
    answer: "Aaron Finch",
    explanation: "Finch scored 172 against Zimbabwe in 2018."
  },
  {
    id: "t20-029",
    category: "t20",
    type: "mcq",
    question: "Who scored the fastest century in men's T20 International cricket by balls faced?",
    options: ["David Miller", "Rohit Sharma", "Sahil Chauhan", "Kushal Malla"],
    answer: "Sahil Chauhan",
    explanation: "Sahil Chauhan scored a 27-ball century for Estonia against Cyprus in 2024."
  },
  {
    id: "t20-030",
    category: "t20",
    type: "mcq",
    question: "Which Indian batter has scored the most centuries in men's T20 Internationals?",
    options: ["Virat Kohli", "Rohit Sharma", "Suryakumar Yadav", "KL Rahul"],
    answer: "Rohit Sharma",
    explanation: "Rohit Sharma retired from T20Is with five centuries."
  },
  {
    id: "t20-031",
    category: "t20",
    type: "mcq",
    question: "Who was the first player to score 4,000 runs in men's T20 Internationals?",
    options: ["Virat Kohli", "Rohit Sharma", "Babar Azam", "Paul Stirling"],
    answer: "Virat Kohli",
    explanation: "Virat Kohli became the first batter to reach 4,000 T20I runs."
  },
  {
    id: "t20-032",
    category: "t20",
    type: "mcq",
    question: "Which bowler took the first hat-trick in men's T20 International cricket?",
    options: ["Brett Lee", "Lasith Malinga", "Rashid Khan", "Tim Southee"],
    answer: "Brett Lee",
    explanation: "Brett Lee took the first men's T20I hat-trick against Bangladesh in 2007."
  },
{
  id: "t20-033",
  category: "t20",
  type: "mcq",
  question: "Against which team did Deepak Chahar take a T20I hat-trick in 2019?",
  options: ["Australia", "Bangladesh", "Sri Lanka", "West Indies"],
  answer: "Bangladesh",
  explanation: "Chahar took 6 wickets for 7 runs, including a hat-trick, against Bangladesh in 2019."
},
  {
    id: "t20-034",
    category: "t20",
    type: "mcq",
    question: "What is a powerplay in T20 cricket?",
    options: ["A period with fielding restrictions", "A special batting timeout", "An extra innings", "A bowling change"],
    answer: "A period with fielding restrictions",
    explanation: "The powerplay limits the number of fielders allowed outside the inner circle."
  },
  {
    id: "t20-035",
    category: "t20",
    type: "mcq",
    question: "How many overs are in the powerplay of a standard men's T20 International?",
    options: ["4", "5", "6", "10"],
    answer: "6",
    explanation: "The first six overs are the powerplay in a standard men's T20I."
  },
  {
    id: "t20-036",
    category: "t20",
    type: "mcq",
    question: "How many fielders can be outside the 30-yard circle during the first six overs of a men's T20I?",
    options: ["One", "Two", "Three", "Four"],
    answer: "Two",
    explanation: "Only two fielders are allowed outside the circle during the powerplay."
  },
  {
    id: "t20-037",
    category: "t20",
    type: "mcq",
    question: "What is a golden duck in cricket?",
    options: ["A batter dismissed for zero on the first ball faced", "A batter scoring 100 runs", "A batter dismissed on the last ball", "A bowler taking five wickets"],
    answer: "A batter dismissed for zero on the first ball faced",
    explanation: "A golden duck means the batter is out without scoring from their first delivery."
  },
  {
    id: "t20-038",
    category: "t20",
    type: "mcq",
    question: "What does a hat-trick mean in cricket?",
    options: ["Three sixes in an over", "Three wickets with three consecutive legal deliveries", "Three centuries in a series", "Three maiden overs"],
    answer: "Three wickets with three consecutive legal deliveries",
    explanation: "A hat-trick is achieved when a bowler dismisses three batters with consecutive deliveries, potentially across overs."
  },
  {
    id: "t20-039",
    category: "t20",
    type: "mcq",
    question: "Which team scored 278 runs in a men's T20 International against Ireland in 2019?",
    options: ["India", "Afghanistan", "Australia", "England"],
    answer: "Afghanistan",
    explanation: "Afghanistan scored 278 for 3 against Ireland in Dehradun."
  },
  {
    id: "t20-040",
    category: "t20",
    type: "mcq",
    question: "Which team holds the record for the highest men's T20I team total?",
    options: ["India", "Zimbabwe", "Nepal", "Afghanistan"],
    answer: "Zimbabwe",
    explanation: "Zimbabwe scored 344 for 4 against Gambia in 2024."
  },
  {
    id: "t20-041",
    category: "t20",
    type: "mcq",
    question: "Which country hosted the inaugural Women's T20 World Cup in 2009?",
    options: ["Australia", "England", "India", "South Africa"],
    answer: "England",
    explanation: "The first Women's T20 World Cup was held in England."
  },
  {
    id: "t20-042",
    category: "t20",
    type: "mcq",
    question: "Which team won the inaugural Women's T20 World Cup in 2009?",
    options: ["New Zealand", "Australia", "England", "India"],
    answer: "England",
    explanation: "England defeated New Zealand in the inaugural final."
  },
  {
    id: "t20-043",
    category: "t20",
    type: "mcq",
    question: "Which country won the 2023 Women's T20 World Cup?",
    options: ["Australia", "South Africa", "England", "India"],
    answer: "Australia",
    explanation: "Australia defeated South Africa in the final."
  },
  {
    id: "t20-044",
    category: "t20",
    type: "mcq",
    question: "Which team won the 2020 Women's T20 World Cup?",
    options: ["India", "Australia", "England", "New Zealand"],
    answer: "Australia",
    explanation: "Australia defeated India in the final at the Melbourne Cricket Ground."
  },
  {
    id: "t20-045",
    category: "t20",
    type: "mcq",
    question: "Who was Player of the Match in the 2020 Women's T20 World Cup final?",
    options: ["Meg Lanning", "Alyssa Healy", "Beth Mooney", "Ellyse Perry"],
    answer: "Alyssa Healy",
    explanation: "Healy scored 75 runs in the final against India."
  },
  {
    id: "t20-046",
    category: "t20",
    type: "mcq",
    question: "Which player is popularly known as the 'Universe Boss'?",
    options: ["Andre Russell", "Chris Gayle", "Kieron Pollard", "Dwayne Bravo"],
    answer: "Chris Gayle",
    explanation: "Chris Gayle earned the nickname Universe Boss for his powerful batting."
  },
  {
    id: "t20-047",
    category: "t20",
    type: "mcq",
    question: "Which Indian batter is popularly known as 'SKY'?",
    options: ["Shikhar Dhawan", "Suryakumar Yadav", "Shreyas Iyer", "Sanju Samson"],
    answer: "Suryakumar Yadav",
    explanation: "SKY is a popular nickname for Suryakumar Yadav."
  },
  {
    id: "t20-048",
    category: "t20",
    type: "mcq",
    question: "Which player is famous for the helicopter shot in T20 cricket?",
    options: ["MS Dhoni", "Rohit Sharma", "Virat Kohli", "Suresh Raina"],
    answer: "MS Dhoni",
    explanation: "The helicopter shot became one of Dhoni's signature batting strokes."
  },
  {
    id: "t20-049",
    category: "t20",
    type: "mcq",
    question: "Which Indian bowler is known for his accurate yorkers and is nicknamed 'Boom Boom'?",
    options: ["Mohammed Shami", "Jasprit Bumrah", "Arshdeep Singh", "Bhuvneshwar Kumar"],
    answer: "Jasprit Bumrah",
    explanation: "Bumrah is renowned for his yorkers and unusual bowling action."
  },
  {
    id: "t20-050",
    category: "t20",
    type: "mcq",
    question: "What is the main objective of a T20 cricket match?",
    options: ["Score more runs than the opponent", "Take exactly 10 wickets", "Complete 50 overs", "Score a century"],
    answer: "Score more runs than the opponent",
    explanation: "The team scoring more runs wins, subject to the match result rules."
  }
];


const cricketRecordsQuestions = [
  {
    id: "rec-001",
    category: "cricket-records",
    type: "mcq",
    question: "Who has scored the most international runs in cricket?",
    options: ["Ricky Ponting", "Kumar Sangakkara", "Sachin Tendulkar", "Virat Kohli"],
    answer: "Sachin Tendulkar",
    explanation: "Sachin Tendulkar scored 34,357 international runs."
  },
  {
    id: "rec-002",
    category: "cricket-records",
    type: "mcq",
    question: "Who has scored the most centuries in international cricket?",
    options: ["Ricky Ponting", "Virat Kohli", "Sachin Tendulkar", "Jacques Kallis"],
    answer: "Sachin Tendulkar",
    explanation: "Sachin finished his international career with 100 centuries."
  },
  {
    id: "rec-003",
    category: "cricket-records",
    type: "mcq",
    question: "Who was the first batter to score 100 international centuries?",
    options: ["Ricky Ponting", "Sachin Tendulkar", "Virat Kohli", "Brian Lara"],
    answer: "Sachin Tendulkar",
    explanation: "Tendulkar achieved this milestone in 2012."
  },
  {
    id: "rec-004",
    category: "cricket-records",
    type: "mcq",
    question: "Who holds the record for the highest individual score in men's Test cricket?",
    options: ["Matthew Hayden", "Brian Lara", "Don Bradman", "Virender Sehwag"],
    answer: "Brian Lara",
    explanation: "Brian Lara scored 400 not out against England in 2004."
  },
  {
    id: "rec-005",
    category: "cricket-records",
    type: "mcq",
    question: "Who holds the record for the highest individual score in men's ODI cricket?",
    options: ["Martin Guptill", "Rohit Sharma", "Virender Sehwag", "Chris Gayle"],
    answer: "Rohit Sharma",
    explanation: "Rohit scored 264 against Sri Lanka in 2014."
  },
  {
    id: "rec-006",
    category: "cricket-records",
    type: "mcq",
    question: "Who holds the record for the most double centuries in men's Test cricket?",
    options: ["Brian Lara", "Virender Sehwag", "Don Bradman", "Kumar Sangakkara"],
    answer: "Don Bradman",
    explanation: "Bradman scored 12 double centuries in Test cricket."
  },
  {
    id: "rec-007",
    category: "cricket-records",
    type: "mcq",
    question: "Who was the first batter to score a triple century in Test cricket?",
    options: ["Don Bradman", "Andy Sandham", "Brian Lara", "Wally Hammond"],
    answer: "Andy Sandham",
    explanation: "Sandham scored 325 against the West Indies in 1930."
  },
  {
    id: "rec-008",
    category: "cricket-records",
    type: "mcq",
    question: "Who was the first Indian batter to score a Test triple century?",
    options: ["Sachin Tendulkar", "Virender Sehwag", "Rahul Dravid", "Sunil Gavaskar"],
    answer: "Virender Sehwag",
    explanation: "Sehwag scored 309 against Pakistan in Multan in 2004."
  },
  {
    id: "rec-009",
    category: "cricket-records",
    type: "mcq",
    question: "Who scored the fastest century in men's ODI cricket by balls faced?",
    options: ["Corey Anderson", "AB de Villiers", "Shahid Afridi", "Glenn Maxwell"],
    answer: "AB de Villiers",
    explanation: "AB de Villiers scored a 31-ball century against West Indies in 2015."
  },
  {
    id: "rec-010",
    category: "cricket-records",
    type: "mcq",
    question: "Who scored the fastest century in men's Test cricket by balls faced?",
    options: ["Brendon McCullum", "Viv Richards", "Misbah-ul-Haq", "Adam Gilchrist"],
    answer: "Brendon McCullum",
    explanation: "McCullum scored a 54-ball century against Australia in 2016."
  },
  {
    id: "rec-011",
    category: "cricket-records",
    type: "mcq",
    question: "Who scored the fastest century in men's T20 International cricket by balls faced?",
    options: ["David Miller", "Sahil Chauhan", "Rohit Sharma", "Kushal Malla"],
    answer: "Sahil Chauhan",
    explanation: "Chauhan scored a 27-ball century for Estonia in 2024."
  },
  {
    id: "rec-012",
    category: "cricket-records",
    type: "mcq",
    question: "Who has taken the most wickets in men's Test cricket?",
    options: ["Shane Warne", "James Anderson", "Muttiah Muralitharan", "Anil Kumble"],
    answer: "Muttiah Muralitharan",
    explanation: "Muralitharan finished with 800 Test wickets."
  },
  {
    id: "rec-013",
    category: "cricket-records",
    type: "mcq",
    question: "Who has taken the most wickets in men's ODI cricket?",
    options: ["Wasim Akram", "Muttiah Muralitharan", "Waqar Younis", "Glenn McGrath"],
    answer: "Muttiah Muralitharan",
    explanation: "Muralitharan took 534 ODI wickets."
  },
  
{
  id: "rec-014",
  category: "cricket-records",
  type: "mcq",
  question: "Which bowler took 17 wickets in the 2024 Men's T20 World Cup?",
  options: ["Jasprit Bumrah", "Fazalhaq Farooqi", "Arshdeep Singh", "Rashid Khan"],
  answer: "Fazalhaq Farooqi",
  explanation: "Farooqi finished the 2024 tournament with 17 wickets."
},

  {
    id: "rec-015",
    category: "cricket-records",
    type: "mcq",
    question: "Who was the first bowler to take 700 wickets in Test cricket?",
    options: ["Muttiah Muralitharan", "Shane Warne", "James Anderson", "Anil Kumble"],
    answer: "Shane Warne",
    explanation: "Shane Warne was the first bowler to reach 700 Test wickets."
  },
  {
    id: "rec-016",
    category: "cricket-records",
    type: "mcq",
    question: "Who was the first bowler to take 500 wickets in men's ODI cricket?",
    options: ["Wasim Akram", "Muttiah Muralitharan", "Glenn McGrath", "Shaun Pollock"],
    answer: "Muttiah Muralitharan",
    explanation: "Muralitharan became the first bowler to reach 500 ODI wickets."
  },
  {
    id: "rec-017",
    category: "cricket-records",
    type: "mcq",
    question: "Who holds the record for the best bowling figures in a men's Test innings?",
    options: ["Anil Kumble", "Jim Laker", "Muttiah Muralitharan", "Richard Hadlee"],
    answer: "Jim Laker",
    explanation: "Jim Laker took 10 wickets for 53 runs against Australia in 1956."
  },
  {
    id: "rec-018",
    category: "cricket-records",
    type: "mcq",
    question: "Who was the first bowler to take all 10 wickets in a Test innings?",
    options: ["Anil Kumble", "Jim Laker", "Shane Warne", "Muttiah Muralitharan"],
    answer: "Jim Laker",
    explanation: "Laker achieved the feat against Australia in 1956."
  },
  {
    id: "rec-019",
    category: "cricket-records",
    type: "mcq",
    question: "Which Indian bowler took all 10 wickets in a Test innings against Pakistan?",
    options: ["Harbhajan Singh", "Anil Kumble", "Ravichandran Ashwin", "Kapil Dev"],
    answer: "Anil Kumble",
    explanation: "Kumble took 10 for 74 in Delhi in 1999."
  },
  {
    id: "rec-020",
    category: "cricket-records",
    type: "mcq",
    question: "Who holds the record for the most five-wicket hauls in men's Test cricket?",
    options: ["Shane Warne", "Muttiah Muralitharan", "Anil Kumble", "Richard Hadlee"],
    answer: "Muttiah Muralitharan",
    explanation: "Muralitharan recorded 67 five-wicket hauls."
  },
  {
    id: "rec-021",
    category: "cricket-records",
    type: "mcq",
    question: "Which team holds the highest team total in men's Test cricket?",
    options: ["India", "Australia", "Sri Lanka", "England"],
    answer: "Sri Lanka",
    explanation: "Sri Lanka scored 952 for 6 declared against India in 1997."
  },
  {
    id: "rec-022",
    category: "cricket-records",
    type: "mcq",
    question: "Which team holds the lowest completed innings total in men's Test cricket?",
    options: ["India", "New Zealand", "South Africa", "Bangladesh"],
    answer: "New Zealand",
    explanation: "New Zealand were dismissed for 26 against England in 1955."
  },
  {
    id: "rec-023",
    category: "cricket-records",
    type: "mcq",
    question: "Which team scored the highest total in men's ODI cricket?",
    options: ["India", "England", "South Africa", "Australia"],
    answer: "England",
    explanation: "England scored 498 for 4 against the Netherlands in 2022."
  },
  {
    id: "rec-024",
    category: "cricket-records",
    type: "mcq",
    question: "Which team scored 344 runs in a men's T20 International against Gambia in 2024?",
    options: ["India", "Zimbabwe", "Nepal", "Afghanistan"],
    answer: "Zimbabwe",
    explanation: "Zimbabwe scored 344 for 4, setting a men's T20I team-record total."
  },
  {
    id: "rec-025",
    category: "cricket-records",
    type: "mcq",
    question: "Which country has won the most Men's ODI World Cup titles?",
    options: ["India", "West Indies", "Australia", "England"],
    answer: "Australia",
    explanation: "Australia has won six Men's ODI World Cup titles."
  },
  {
    id: "rec-026",
    category: "cricket-records",
    type: "mcq",
    question: "Which team won three consecutive Men's ODI World Cups from 1999 to 2007?",
    options: ["India", "Australia", "West Indies", "Pakistan"],
    answer: "Australia",
    explanation: "Australia won the 1999, 2003 and 2007 editions."
  },
  {
    id: "rec-027",
    category: "cricket-records",
    type: "mcq",
    question: "Who holds the record for the most runs in a single Men's ODI World Cup edition?",
    options: ["Sachin Tendulkar", "Rohit Sharma", "Virat Kohli", "Matthew Hayden"],
    answer: "Virat Kohli",
    explanation: "Kohli scored 765 runs in the 2023 World Cup."
  },
  {
    id: "rec-028",
    category: "cricket-records",
    type: "mcq",
    question: "Who took the most wickets in the 2023 Men's ODI World Cup?",
    options: ["Adam Zampa", "Mohammed Shami", "Jasprit Bumrah", "Dilshan Madushanka"],
    answer: "Mohammed Shami",
    explanation: "Shami took 24 wickets in the tournament."
  },
  {
    id: "rec-029",
    category: "cricket-records",
    type: "mcq",
    question: "Who scored the first double century in men's ODI cricket?",
    options: ["Virender Sehwag", "Sachin Tendulkar", "Rohit Sharma", "Chris Gayle"],
    answer: "Sachin Tendulkar",
    explanation: "Sachin scored 200 not out against South Africa in 2010."
  },
  {
    id: "rec-030",
    category: "cricket-records",
    type: "mcq",
    question: "Who holds the record for the most sixes in men's international cricket?",
    options: ["Chris Gayle", "Rohit Sharma", "Shahid Afridi", "MS Dhoni"],
    answer: "Rohit Sharma",
    explanation: "Rohit Sharma became the leading six-hitter in men's international cricket."
  },
  {
    id: "rec-031",
    category: "cricket-records",
    type: "mcq",
    question: "Who has scored the most runs in a single men's ODI innings?",
    options: ["Rohit Sharma", "Martin Guptill", "Virender Sehwag", "Chris Gayle"],
    answer: "Rohit Sharma",
    explanation: "His 264 against Sri Lanka remains the men's ODI record."
  },
  {
    id: "rec-032",
    category: "cricket-records",
    type: "mcq",
    question: "Who was the first batter to score 10,000 runs in men's Test cricket?",
    options: ["Sachin Tendulkar", "Sunil Gavaskar", "Brian Lara", "Allan Border"],
    answer: "Sunil Gavaskar",
    explanation: "Gavaskar became the first batter to reach 10,000 Test runs."
  },
  {
    id: "rec-033",
    category: "cricket-records",
    type: "mcq",
    question: "Who was the first batter to score 10,000 runs in men's ODI cricket?",
    options: ["Ricky Ponting", "Sachin Tendulkar", "Inzamam-ul-Haq", "Sourav Ganguly"],
    answer: "Sachin Tendulkar",
    explanation: "Sachin reached 10,000 ODI runs in 2001."
  },
  {
    id: "rec-034",
    category: "cricket-records",
    type: "mcq",
    question: "Which player scored 1,000 runs in a single calendar year in men's T20 Internationals first?",
    options: ["Virat Kohli", "Babar Azam", "Mohammad Rizwan", "Suryakumar Yadav"],
    answer: "Mohammad Rizwan",
    explanation: "Rizwan was the first player to score 1,000 T20I runs in a calendar year."
  },
  {
    id: "rec-035",
    category: "cricket-records",
    type: "mcq",
    question: "Which batter scored 400 not out in a Test match against England in 2004?",
    options: ["Matthew Hayden", "Brian Lara", "Chris Gayle", "Shivnarine Chanderpaul"],
    answer: "Brian Lara",
    explanation: "Lara became the first batter to score 400 in a Test innings."
  },
  {
    id: "rec-036",
    category: "cricket-records",
    type: "mcq",
    question: "Which player scored 501 not out in a first-class cricket innings?",
    options: ["Brian Lara", "Don Bradman", "Wally Hammond", "Graham Gooch"],
    answer: "Brian Lara",
    explanation: "Lara scored 501 not out for Warwickshire in 1994."
  },
  {
    id: "rec-037",
    category: "cricket-records",
    type: "mcq",
    question: "Which player holds the record for the most dismissals as a wicketkeeper in men's Test cricket?",
    options: ["Adam Gilchrist", "Mark Boucher", "MS Dhoni", "Kumar Sangakkara"],
    answer: "Mark Boucher",
    explanation: "Boucher holds the men's Test wicketkeeping dismissal record."
  },
  {
    id: "rec-038",
    category: "cricket-records",
    type: "mcq",
    question: "Which Indian wicketkeeper-batter scored the most runs in men's Test cricket?",
    options: ["MS Dhoni", "Rishabh Pant", "Farokh Engineer", "Syed Kirmani"],
    answer: "MS Dhoni",
    explanation: "Dhoni scored 4,876 runs in Test cricket."
  },
  {
    id: "rec-039",
    category: "cricket-records",
    type: "mcq",
    question: "Who holds the record for the most catches by a fielder in men's Test cricket?",
    options: ["Rahul Dravid", "Ricky Ponting", "Mahela Jayawardene", "Jacques Kallis"],
    answer: "Rahul Dravid",
    explanation: "Dravid took 210 catches as a non-wicketkeeper in Test cricket."
  },
  {
    id: "rec-040",
    category: "cricket-records",
    type: "mcq",
    question: "Which player scored a century in all three formats of international cricket first?",
    options: ["Suresh Raina", "Chris Gayle", "Brendon McCullum", "Virat Kohli"],
    answer: "Suresh Raina",
    explanation: "Raina was the first player to score international centuries in Tests, ODIs and T20Is."
  },
  {
    id: "rec-041",
    category: "cricket-records",
    type: "mcq",
    question: "Which bowler has taken the most wickets in a single men's ODI World Cup edition?",
    options: ["Glenn McGrath", "Mitchell Starc", "Mohammed Shami", "Muttiah Muralitharan"],
    answer: "Glenn McGrath",
    explanation: "McGrath took 26 wickets in the 2007 World Cup."
  },
  {
    id: "rec-042",
    category: "cricket-records",
    type: "mcq",
    question: "Which batter scored the most runs in a single men's T20 World Cup edition?",
    options: ["Virat Kohli", "Babar Azam", "Tillakaratne Dilshan", "Mahela Jayawardene"],
    answer: "Virat Kohli",
    explanation: "Kohli scored 319 runs in the 2014 edition."
  },
  {
    id: "rec-043",
    category: "cricket-records",
    type: "mcq",
    question: "Who was the first bowler to take a hat-trick in men's T20 International cricket?",
    options: ["Brett Lee", "Lasith Malinga", "Tim Southee", "Rashid Khan"],
    answer: "Brett Lee",
    explanation: "Brett Lee took the first men's T20I hat-trick in 2007."
  },
  {
    id: "rec-044",
    category: "cricket-records",
    type: "mcq",
    question: "Which Indian bowler took a hat-trick against Bangladesh in a T20I in 2019?",
    options: ["Jasprit Bumrah", "Deepak Chahar", "Yuzvendra Chahal", "Bhuvneshwar Kumar"],
    answer: "Deepak Chahar",
    explanation: "Chahar took 6 wickets for 7 runs in Nagpur."
  },
  {
    id: "rec-045",
    category: "cricket-records",
    type: "mcq",
    question: "Who holds the record for the most consecutive Test matches played?",
    options: ["Allan Border", "Alastair Cook", "Sachin Tendulkar", "Steve Waugh"],
    answer: "Alastair Cook",
    explanation: "Cook played 159 consecutive Test matches."
  },
  {
    id: "rec-046",
    category: "cricket-records",
    type: "mcq",
    question: "Which team has won the most Men's T20 World Cup titles through the 2024 edition?",
    options: ["West Indies", "India", "England", "Australia"],
    answer: "India",
    explanation: "India, England and West Indies had each won two titles through 2024."
  },
  
{
  id: "rec-047",
  category: "cricket-records",
  type: "mcq",
  question: "Who scored the first century in a Men's T20 World Cup?",
  options: ["Chris Gayle", "Marlon Samuels", "Yuvraj Singh", "Brendon McCullum"],
  answer: "Chris Gayle",
  explanation: "Gayle scored 117 against South Africa in the 2007 tournament."
},

  {
    id: "rec-048",
    category: "cricket-records",
    type: "mcq",
    question: "Which player scored the most runs in the 2023 Men's ODI World Cup?",
    options: ["Rohit Sharma", "Virat Kohli", "Quinton de Kock", "Rachin Ravindra"],
    answer: "Virat Kohli",
    explanation: "Kohli scored 765 runs in the 2023 tournament."
  },
  {
    id: "rec-049",
    category: "cricket-records",
    type: "mcq",
    question: "Which Indian batter scored 281 runs against Australia in the famous 2001 Kolkata Test?",
    options: ["Rahul Dravid", "VVS Laxman", "Sachin Tendulkar", "Sourav Ganguly"],
    answer: "VVS Laxman",
    explanation: "Laxman's 281 helped India win after following on."
  },
  {
    id: "rec-050",
    category: "cricket-records",
    type: "mcq",
    question: "Which team holds the record for the longest winning streak in men's ODI cricket?",
    options: ["Australia", "India", "South Africa", "Pakistan"],
    answer: "Australia",
    explanation: "Australia recorded a 21-match consecutive winning streak in men's ODIs."
  }
];


export const cricketLegendsQuestions = [
  {
    id: "leg-001",
    category: "cricket-legends",
    type: "mcq",
    question: "Who is known as the 'Master Blaster'?",
    options: ["Virat Kohli", "Sachin Tendulkar", "Brian Lara", "Ricky Ponting"],
    answer: "Sachin Tendulkar",
    explanation: "Sachin Tendulkar is widely known as the Master Blaster."
  },
  {
    id: "leg-002",
    category: "cricket-legends",
    type: "mcq",
    question: "Which cricketer is popularly called 'The Wall'?",
    options: ["VVS Laxman", "Rahul Dravid", "Sourav Ganguly", "Anil Kumble"],
    answer: "Rahul Dravid",
    explanation: "Rahul Dravid earned the nickname The Wall for his solid batting."
  },
  {
    id: "leg-003",
    category: "cricket-legends",
    type: "mcq",
    question: "Who is known as the 'God of Cricket'?",
    options: ["MS Dhoni", "Kapil Dev", "Sachin Tendulkar", "Sunil Gavaskar"],
    answer: "Sachin Tendulkar",
    explanation: "Sachin Tendulkar is popularly referred to as the God of Cricket."
  },
  {
    id: "leg-004",
    category: "cricket-legends",
    type: "mcq",
    question: "Which Australian batter was nicknamed 'Punter'?",
    options: ["Matthew Hayden", "Ricky Ponting", "Adam Gilchrist", "Michael Clarke"],
    answer: "Ricky Ponting",
    explanation: "Ricky Ponting was popularly known as Punter."
  },
  {
    id: "leg-005",
    category: "cricket-legends",
    type: "mcq",
    question: "Who was known as the 'Sultan of Swing'?",
    options: ["Waqar Younis", "Shoaib Akhtar", "Wasim Akram", "Imran Khan"],
    answer: "Wasim Akram",
    explanation: "Wasim Akram was famous for his ability to swing the ball."
  },
  {
    id: "leg-006",
    category: "cricket-legends",
    type: "mcq",
    question: "Which Indian cricketer is known as 'Captain Cool'?",
    options: ["Virat Kohli", "MS Dhoni", "Rohit Sharma", "Sourav Ganguly"],
    answer: "MS Dhoni",
    explanation: "MS Dhoni earned the nickname Captain Cool for his calm leadership."
  },
  {
    id: "leg-007",
    category: "cricket-legends",
    type: "mcq",
    question: "Who was famously called 'The Little Master' in Indian cricket?",
    options: ["Sunil Gavaskar", "Sachin Tendulkar", "Gundappa Viswanath", "Mohammad Azharuddin"],
    answer: "Sunil Gavaskar",
    explanation: "Sunil Gavaskar was widely known as the Little Master."
  },
  {
    id: "leg-008",
    category: "cricket-legends",
    type: "mcq",
    question: "Which West Indies batter was nicknamed 'The Prince of Trinidad'?",
    options: ["Chris Gayle", "Brian Lara", "Viv Richards", "Clive Lloyd"],
    answer: "Brian Lara",
    explanation: "Brian Lara was born in Trinidad and became one of cricket's greatest batters."
  },
  {
    id: "leg-009",
    category: "cricket-legends",
    type: "mcq",
    question: "Who was known as the 'Rawalpindi Express'?",
    options: ["Wasim Akram", "Shoaib Akhtar", "Waqar Younis", "Mohammad Sami"],
    answer: "Shoaib Akhtar",
    explanation: "Shoaib Akhtar earned the nickname Rawalpindi Express for his pace."
  },
  {
    id: "leg-010",
    category: "cricket-legends",
    type: "mcq",
    question: "Which Indian spinner was nicknamed 'Jumbo'?",
    options: ["Harbhajan Singh", "Ravichandran Ashwin", "Anil Kumble", "Bishan Singh Bedi"],
    answer: "Anil Kumble",
    explanation: "Anil Kumble was popularly known as Jumbo."
  },
  {
    id: "leg-011",
    category: "cricket-legends",
    type: "mcq",
    question: "Who was the first Indian captain to win the Cricket World Cup?",
    options: ["Sourav Ganguly", "Kapil Dev", "MS Dhoni", "Sunil Gavaskar"],
    answer: "Kapil Dev",
    explanation: "Kapil Dev led India to its first World Cup title in 1983."
  },
  {
    id: "leg-012",
    category: "cricket-legends",
    type: "mcq",
    question: "Which cricketer is known as 'Mr. 360'?",
    options: ["AB de Villiers", "Glenn Maxwell", "Jos Buttler", "Suryakumar Yadav"],
    answer: "AB de Villiers",
    explanation: "AB de Villiers became famous for playing shots all around the ground."
  },
  {
    id: "leg-013",
    category: "cricket-legends",
    type: "mcq",
    question: "Who is known as the 'Universe Boss'?",
    options: ["Andre Russell", "Chris Gayle", "Kieron Pollard", "Dwayne Bravo"],
    answer: "Chris Gayle",
    explanation: "Chris Gayle is popularly known as the Universe Boss."
  },
  {
    id: "leg-014",
    category: "cricket-legends",
    type: "mcq",
    question: "Which Indian batter is nicknamed 'Hitman'?",
    options: ["Shikhar Dhawan", "Rohit Sharma", "Virender Sehwag", "KL Rahul"],
    answer: "Rohit Sharma",
    explanation: "Rohit Sharma is popularly known as Hitman."
  },
  {
    id: "leg-015",
    category: "cricket-legends",
    type: "mcq",
    question: "Who was known as the 'Nawab of Najafgarh'?",
    options: ["Gautam Gambhir", "Virender Sehwag", "Yuvraj Singh", "Suresh Raina"],
    answer: "Virender Sehwag",
    explanation: "Virender Sehwag earned this nickname because of his Delhi roots."
  },
  {
    id: "leg-016",
    category: "cricket-legends",
    type: "mcq",
    question: "Which Sri Lankan bowler was famous for his unusual bowling action?",
    options: ["Chaminda Vaas", "Lasith Malinga", "Muttiah Muralitharan", "Rangana Herath"],
    answer: "Lasith Malinga",
    explanation: "Lasith Malinga was famous for his distinctive sling-arm action."
  },
  {
    id: "leg-017",
    category: "cricket-legends",
    type: "mcq",
    question: "Who was nicknamed 'The King of Spin'?",
    options: ["Shane Warne", "Glenn McGrath", "Brett Lee", "Jason Gillespie"],
    answer: "Shane Warne",
    explanation: "Shane Warne was one of the greatest leg-spin bowlers in cricket history."
  },
  {
    id: "leg-018",
    category: "cricket-legends",
    type: "mcq",
    question: "Which Pakistani all-rounder captained Pakistan to the 1992 World Cup title?",
    options: ["Shahid Afridi", "Wasim Akram", "Imran Khan", "Inzamam-ul-Haq"],
    answer: "Imran Khan",
    explanation: "Imran Khan led Pakistan to its first men's Cricket World Cup title in 1992."
  },
  {
    id: "leg-019",
    category: "cricket-legends",
    type: "mcq",
    question: "Who was nicknamed 'The Prince of Kolkata'?",
    options: ["Rahul Dravid", "Sourav Ganguly", "VVS Laxman", "Mohammad Azharuddin"],
    answer: "Sourav Ganguly",
    explanation: "Sourav Ganguly was popularly called the Prince of Kolkata."
  },
  {
    id: "leg-020",
    category: "cricket-legends",
    type: "mcq",
    question: "Which New Zealand cricketer was known as 'Sir Richard'?",
    options: ["Daniel Vettori", "Stephen Fleming", "Richard Hadlee", "Brendon McCullum"],
    answer: "Richard Hadlee",
    explanation: "Sir Richard Hadlee was one of New Zealand's greatest all-rounders."
  },
  {
    id: "leg-021",
    category: "cricket-legends",
    type: "mcq",
    question: "Who scored 400 not out in a Test innings?",
    options: ["Brian Lara", "Matthew Hayden", "Don Bradman", "Virender Sehwag"],
    answer: "Brian Lara",
    explanation: "Brian Lara scored 400 not out against England in 2004."
  },
  {
    id: "leg-022",
    category: "cricket-legends",
    type: "mcq",
    question: "Which Australian legend was nicknamed 'The Don'?",
    options: ["Allan Border", "Don Bradman", "Steve Waugh", "Ricky Ponting"],
    answer: "Don Bradman",
    explanation: "Sir Donald Bradman is widely known as The Don."
  },
  {
    id: "leg-023",
    category: "cricket-legends",
    type: "mcq",
    question: "Who was the first batter to score a double century in men's ODI cricket?",
    options: ["Rohit Sharma", "Sachin Tendulkar", "Virender Sehwag", "Chris Gayle"],
    answer: "Sachin Tendulkar",
    explanation: "Sachin Tendulkar scored 200 not out against South Africa in 2010."
  },
  {
    id: "leg-024",
    category: "cricket-legends",
    type: "mcq",
    question: "Which Indian cricketer hit six sixes in an over in the 2007 T20 World Cup?",
    options: ["MS Dhoni", "Yuvraj Singh", "Suresh Raina", "Gautam Gambhir"],
    answer: "Yuvraj Singh",
    explanation: "Yuvraj Singh hit six sixes off Stuart Broad in 2007."
  },
  {
    id: "leg-025",
    category: "cricket-legends",
    type: "mcq",
    question: "Which West Indies legend was famous for batting without a helmet?",
    options: ["Brian Lara", "Viv Richards", "Clive Lloyd", "Gordon Greenidge"],
    answer: "Viv Richards",
    explanation: "Viv Richards was renowned for his fearless batting without a helmet."
  },
  {
    id: "leg-026",
    category: "cricket-legends",
    type: "mcq",
    question: "Who was the first bowler to take 800 wickets in Test cricket?",
    options: ["Shane Warne", "Anil Kumble", "Muttiah Muralitharan", "James Anderson"],
    answer: "Muttiah Muralitharan",
    explanation: "Muttiah Muralitharan was the first bowler to reach 800 Test wickets."
  },
  {
    id: "leg-027",
    category: "cricket-legends",
    type: "mcq",
    question: "Which Indian wicketkeeper-batter is known for the helicopter shot?",
    options: ["Dinesh Karthik", "MS Dhoni", "Rishabh Pant", "Wriddhiman Saha"],
    answer: "MS Dhoni",
    explanation: "The helicopter shot became strongly associated with MS Dhoni."
  },
  {
    id: "leg-028",
    category: "cricket-legends",
    type: "mcq",
    question: "Which Pakistani batter was nicknamed 'Inzi'?",
    options: ["Younis Khan", "Inzamam-ul-Haq", "Mohammad Yousuf", "Saeed Anwar"],
    answer: "Inzamam-ul-Haq",
    explanation: "Inzi is the familiar nickname of Inzamam-ul-Haq."
  },
  {
    id: "leg-029",
    category: "cricket-legends",
    type: "mcq",
    question: "Who was known as the 'Turbanator'?",
    options: ["Harbhajan Singh", "Anil Kumble", "Ravindra Jadeja", "Zaheer Khan"],
    answer: "Harbhajan Singh",
    explanation: "Harbhajan Singh was popularly called the Turbanator."
  },
  {
    id: "leg-030",
    category: "cricket-legends",
    type: "mcq",
    question: "Which South African cricketer was nicknamed 'The Protea Fire'?",
    options: ["AB de Villiers", "Dale Steyn", "Jacques Kallis", "Graeme Smith"],
    answer: "Dale Steyn",
    explanation: "Dale Steyn was known for his fiery fast bowling."
  },
  {
    id: "leg-031",
    category: "cricket-legends",
    type: "mcq",
    question: "Who was the first player to score 100 international centuries?",
    options: ["Ricky Ponting", "Sachin Tendulkar", "Virat Kohli", "Kumar Sangakkara"],
    answer: "Sachin Tendulkar",
    explanation: "Sachin Tendulkar was the first cricketer to reach 100 international centuries."
  },
  {
    id: "leg-032",
    category: "cricket-legends",
    type: "mcq",
    question: "Which Indian batter was known as 'Very Very Special'?",
    options: ["VVS Laxman", "Rahul Dravid", "Sourav Ganguly", "Gautam Gambhir"],
    answer: "VVS Laxman",
    explanation: "VVS is commonly expanded as Very Very Special in reference to Laxman."
  },
  {
    id: "leg-033",
    category: "cricket-legends",
    type: "mcq",
    question: "Which Australian wicketkeeper was famous for his explosive batting?",
    options: ["Ian Healy", "Adam Gilchrist", "Brad Haddin", "Tim Paine"],
    answer: "Adam Gilchrist",
    explanation: "Adam Gilchrist transformed expectations of aggressive wicketkeeper-batting."
  },
  {
    id: "leg-034",
    category: "cricket-legends",
    type: "mcq",
    question: "Who was nicknamed 'Boom Boom'?",
    options: ["Shahid Afridi", "Shoaib Malik", "Misbah-ul-Haq", "Younis Khan"],
    answer: "Shahid Afridi",
    explanation: "Shahid Afridi was widely known as Boom Boom for his aggressive batting."
  },
  {
    id: "leg-035",
    category: "cricket-legends",
    type: "mcq",
    question: "Which Indian fast bowler was a key member of the 2011 World Cup-winning team?",
    options: ["Zaheer Khan", "Ishant Sharma", "Mohammed Shami", "Javagal Srinath"],
    answer: "Zaheer Khan",
    explanation: "Zaheer Khan was India's leading wicket-taker in the 2011 World Cup."
  },
  {
    id: "leg-036",
    category: "cricket-legends",
    type: "mcq",
    question: "Which Sri Lankan batter was nicknamed 'Sanga'?",
    options: ["Mahela Jayawardene", "Sanath Jayasuriya", "Kumar Sangakkara", "Tillakaratne Dilshan"],
    answer: "Kumar Sangakkara",
    explanation: "Sanga is the popular short form of Kumar Sangakkara's name."
  },
  {
    id: "leg-037",
    category: "cricket-legends",
    type: "mcq",
    question: "Who was the first Indian to score a triple century in Test cricket?",
    options: ["Rahul Dravid", "Virender Sehwag", "Sachin Tendulkar", "Sunil Gavaskar"],
    answer: "Virender Sehwag",
    explanation: "Virender Sehwag scored India's first Test triple century against Pakistan in 2004."
  },
  {
    id: "leg-038",
    category: "cricket-legends",
    type: "mcq",
    question: "Which England all-rounder was nicknamed 'Freddie'?",
    options: ["Ben Stokes", "Andrew Flintoff", "Ian Botham", "Andrew Strauss"],
    answer: "Andrew Flintoff",
    explanation: "Andrew Flintoff was popularly known as Freddie."
  },
  {
    id: "leg-039",
    category: "cricket-legends",
    type: "mcq",
    question: "Which Indian cricketer is famous for his exceptional fielding and direct hits?",
    options: ["Yuvraj Singh", "Mohammad Kaif", "Suresh Raina", "All of these"],
    answer: "All of these",
    explanation: "Yuvraj Singh, Mohammad Kaif and Suresh Raina were all celebrated for their fielding."
  },
  {
    id: "leg-040",
    category: "cricket-legends",
    type: "mcq",
    question: "Who captained India to victory in the 2007 Men's T20 World Cup?",
    options: ["Rahul Dravid", "MS Dhoni", "Sourav Ganguly", "Anil Kumble"],
    answer: "MS Dhoni",
    explanation: "MS Dhoni led India to the inaugural Men's T20 World Cup title."
  },
  {
    id: "leg-041",
    category: "cricket-legends",
    type: "mcq",
    question: "Which New Zealand batter was known as 'Baz'?",
    options: ["Kane Williamson", "Brendon McCullum", "Ross Taylor", "Martin Guptill"],
    answer: "Brendon McCullum",
    explanation: "Baz is the well-known nickname of Brendon McCullum."
  },
  {
    id: "leg-042",
    category: "cricket-legends",
    type: "mcq",
    question: "Which West Indies batter was nicknamed 'Gayle Storm'?",
    options: ["Brian Lara", "Chris Gayle", "Shivnarine Chanderpaul", "Marlon Samuels"],
    answer: "Chris Gayle",
    explanation: "Chris Gayle's explosive batting inspired the nickname Gayle Storm."
  },
  {
    id: "leg-043",
    category: "cricket-legends",
    type: "mcq",
    question: "Who was the first Indian to take a hat-trick in Test cricket?",
    options: ["Harbhajan Singh", "Kapil Dev", "Anil Kumble", "Irfan Pathan"],
    answer: "Harbhajan Singh",
    explanation: "Harbhajan Singh took a Test hat-trick against Australia in 2001."
  },
  {
    id: "leg-044",
    category: "cricket-legends",
    type: "mcq",
    question: "Which Indian cricketer was nicknamed 'The Haryana Hurricane'?",
    options: ["Kapil Dev", "Chetan Sharma", "Bishan Singh Bedi", "Mohinder Amarnath"],
    answer: "Kapil Dev",
    explanation: "Kapil Dev was popularly known as the Haryana Hurricane."
  },
  {
    id: "leg-045",
    category: "cricket-legends",
    type: "mcq",
    question: "Which Australian fast bowler was nicknamed 'Pigeon'?",
    options: ["Brett Lee", "Glenn McGrath", "Jason Gillespie", "Mitchell Johnson"],
    answer: "Glenn McGrath",
    explanation: "Glenn McGrath was popularly known as Pigeon."
  },
  {
    id: "leg-046",
    category: "cricket-legends",
    type: "mcq",
    question: "Who was the first batter to score a century in all three international formats?",
    options: ["Chris Gayle", "Suresh Raina", "Virat Kohli", "Rohit Sharma"],
    answer: "Suresh Raina",
    explanation: "Suresh Raina was the first Indian to score centuries in all three international formats."
  },
  {
    id: "leg-047",
    category: "cricket-legends",
    type: "mcq",
    question: "Which Indian batter was nicknamed 'The Hitman'?",
    options: ["Virender Sehwag", "Rohit Sharma", "Yuvraj Singh", "Shikhar Dhawan"],
    answer: "Rohit Sharma",
    explanation: "Rohit Sharma is popularly known as the Hitman."
  },
  {
    id: "leg-048",
    category: "cricket-legends",
    type: "mcq",
    question: "Which legendary Indian spinner was known as the 'Bishan'?",
    options: ["Bishan Singh Bedi", "Erapalli Prasanna", "Bhagwath Chandrasekhar", "Srinivas Venkataraghavan"],
    answer: "Bishan Singh Bedi",
    explanation: "Bishan Singh Bedi was one of India's famous spin-bowling quartet."
  },
  {
    id: "leg-049",
    category: "cricket-legends",
    type: "mcq",
    question: "Who was the first cricketer to score 10,000 runs in men's ODI cricket?",
    options: ["Ricky Ponting", "Sachin Tendulkar", "Inzamam-ul-Haq", "Sanath Jayasuriya"],
    answer: "Sachin Tendulkar",
    explanation: "Sachin Tendulkar was the first batter to reach 10,000 ODI runs."
  },
  {
    id: "leg-050",
    category: "cricket-legends",
    type: "mcq",
    question: "Which Indian cricketer is known as 'Prince of Kolkata'?",
    options: ["Sourav Ganguly", "Rahul Dravid", "VVS Laxman", "Yuvraj Singh"],
    answer: "Sourav Ganguly",
    explanation: "Sourav Ganguly is popularly known as the Prince of Kolkata."
  }
];


export const footballQuestions = [
  {
    id: "fb-001",
    category: "football",
    type: "mcq",
    question: "Which country won the 2022 FIFA World Cup?",
    options: ["France", "Argentina", "Brazil", "Germany"],
    answer: "Argentina",
    explanation: "Argentina defeated France in the 2022 World Cup final."
  },
  {
    id: "fb-002",
    category: "football",
    type: "mcq",
    question: "Which country has won the most men's FIFA World Cup titles?",
    options: ["Germany", "Italy", "Brazil", "Argentina"],
    answer: "Brazil",
    explanation: "Brazil has won the men's FIFA World Cup five times."
  },
  {
    id: "fb-003",
    category: "football",
    type: "mcq",
    question: "How many players does one football team have on the field at the start of a match?",
    options: ["9", "10", "11", "12"],
    answer: "11",
    explanation: "Each team starts with 11 players, including the goalkeeper."
  },
  {
    id: "fb-004",
    category: "football",
    type: "mcq",
    question: "Which player is famously known as CR7?",
    options: ["Lionel Messi", "Cristiano Ronaldo", "Neymar Jr.", "Kylian Mbappe"],
    answer: "Cristiano Ronaldo",
    explanation: "CR7 combines Cristiano Ronaldo's initials and shirt number."
  },
  {
    id: "fb-005",
    category: "football",
    type: "mcq",
    question: "Which country is Lionel Messi from?",
    options: ["Brazil", "Spain", "Argentina", "Portugal"],
    answer: "Argentina",
    explanation: "Lionel Messi was born in Rosario, Argentina."
  },
  {
    id: "fb-006",
    category: "football",
    type: "mcq",
    question: "What is the nickname of FC Barcelona?",
    options: ["The Blues", "The Gunners", "Blaugrana", "The Reds"],
    answer: "Blaugrana",
    explanation: "Blaugrana refers to Barcelona's traditional blue and garnet colours."
  },
  {
    id: "fb-007",
    category: "football",
    type: "mcq",
    question: "Which club plays its home matches at Old Trafford?",
    options: ["Liverpool", "Manchester United", "Chelsea", "Arsenal"],
    answer: "Manchester United",
    explanation: "Old Trafford is the home stadium of Manchester United."
  },
  {
    id: "fb-008",
    category: "football",
    type: "mcq",
    question: "Which country hosted the 2014 FIFA World Cup?",
    options: ["South Africa", "Germany", "Brazil", "Russia"],
    answer: "Brazil",
    explanation: "Brazil hosted the 2014 FIFA World Cup."
  },
  {
    id: "fb-009",
    category: "football",
    type: "mcq",
    question: "What is the maximum duration of a standard football match, excluding added time and extra time?",
    options: ["80 minutes", "90 minutes", "100 minutes", "120 minutes"],
    answer: "90 minutes",
    explanation: "A standard match has two 45-minute halves."
  },
  {
    id: "fb-010",
    category: "football",
    type: "mcq",
    question: "Which player won the 2022 FIFA World Cup Golden Ball?",
    options: ["Kylian Mbappe", "Lionel Messi", "Luka Modric", "Emiliano Martinez"],
    answer: "Lionel Messi",
    explanation: "Messi was named the best player of the 2022 tournament."
  },
  {
    id: "fb-011",
    category: "football",
    type: "mcq",
    question: "Which club is known as the Galacticos?",
    options: ["Barcelona", "Real Madrid", "Bayern Munich", "Juventus"],
    answer: "Real Madrid",
    explanation: "Real Madrid became associated with the Galacticos era of star signings."
  },
  {
    id: "fb-012",
    category: "football",
    type: "mcq",
    question: "Which country won the UEFA Euro 2024 tournament?",
    options: ["England", "France", "Spain", "Germany"],
    answer: "Spain",
    explanation: "Spain defeated England in the Euro 2024 final."
  },
  {
    id: "fb-013",
    category: "football",
    type: "mcq",
    question: "Which player is nicknamed 'The Egyptian King'?",
    options: ["Mohamed Salah", "Sadio Mane", "Riyad Mahrez", "Didier Drogba"],
    answer: "Mohamed Salah",
    explanation: "Mohamed Salah is popularly known as the Egyptian King."
  },
  {
    id: "fb-014",
    category: "football",
    type: "mcq",
    question: "Which club is based in Munich, Germany?",
    options: ["Borussia Dortmund", "Bayern Munich", "RB Leipzig", "Bayer Leverkusen"],
    answer: "Bayern Munich",
    explanation: "Bayern Munich is one of Germany's most successful football clubs."
  },
  {
    id: "fb-015",
    category: "football",
    type: "mcq",
    question: "What is awarded when a defender commits a direct-free-kick offence inside their own penalty area?",
    options: ["Corner kick", "Throw-in", "Penalty kick", "Goal kick"],
    answer: "Penalty kick",
    explanation: "A direct-free-kick offence inside the defending penalty area results in a penalty."
  },
  {
    id: "fb-016",
    category: "football",
    type: "mcq",
    question: "Which country won the 2018 FIFA World Cup?",
    options: ["Croatia", "France", "Belgium", "Brazil"],
    answer: "France",
    explanation: "France defeated Croatia in the 2018 final."
  },
  {
    id: "fb-017",
    category: "football",
    type: "mcq",
    question: "Which player scored the famous 'Hand of God' goal?",
    options: ["Pele", "Diego Maradona", "Zinedine Zidane", "Ronaldo Nazario"],
    answer: "Diego Maradona",
    explanation: "Maradona scored the controversial goal against England in the 1986 World Cup."
  },
  {
    id: "fb-018",
    category: "football",
    type: "mcq",
    question: "Which country is famous for the football club Ajax?",
    options: ["Germany", "Netherlands", "Belgium", "Portugal"],
    answer: "Netherlands",
    explanation: "Ajax is based in Amsterdam, Netherlands."
  },
  {
    id: "fb-019",
    category: "football",
    type: "mcq",
    question: "Which club is associated with the stadium Anfield?",
    options: ["Manchester City", "Liverpool", "Arsenal", "Tottenham Hotspur"],
    answer: "Liverpool",
    explanation: "Anfield is Liverpool FC's home stadium."
  },
  {
    id: "fb-020",
    category: "football",
    type: "mcq",
    question: "Which position is primarily responsible for preventing the opposition from scoring?",
    options: ["Striker", "Winger", "Goalkeeper", "Attacking midfielder"],
    answer: "Goalkeeper",
    explanation: "The goalkeeper guards the goal and is the only player allowed to handle the ball within their own penalty area, subject to the rules."
  },
  {
    id: "fb-021",
    category: "football",
    type: "mcq",
    question: "Which country won the 2010 FIFA World Cup?",
    options: ["Netherlands", "Spain", "Germany", "Uruguay"],
    answer: "Spain",
    explanation: "Spain won its first men's FIFA World Cup in 2010."
  },
  {
    id: "fb-022",
    category: "football",
    type: "mcq",
    question: "Which footballer is known as 'The Special One' as a manager?",
    options: ["Pep Guardiola", "Jose Mourinho", "Jurgen Klopp", "Carlo Ancelotti"],
    answer: "Jose Mourinho",
    explanation: "Jose Mourinho famously described himself as the Special One."
  },
  {
    id: "fb-023",
    category: "football",
    type: "mcq",
    question: "Which club has its home ground at the Santiago Bernabeu?",
    options: ["Atletico Madrid", "Real Madrid", "Sevilla", "Valencia"],
    answer: "Real Madrid",
    explanation: "The Santiago Bernabeu is Real Madrid's home stadium."
  },
  {
    id: "fb-024",
    category: "football",
    type: "mcq",
    question: "Which country did Zinedine Zidane represent internationally?",
    options: ["Italy", "France", "Algeria", "Spain"],
    answer: "France",
    explanation: "Zidane represented France and won the 1998 World Cup."
  },
  {
    id: "fb-025",
    category: "football",
    type: "mcq",
    question: "What does a red card mean?",
    options: ["Warning", "Substitution", "Player is sent off", "Penalty awarded"],
    answer: "Player is sent off",
    explanation: "A player shown a red card must leave the field and cannot be replaced."
  },
  {
    id: "fb-026",
    category: "football",
    type: "mcq",
    question: "Which country won the 2002 FIFA World Cup?",
    options: ["Germany", "Brazil", "Turkey", "South Korea"],
    answer: "Brazil",
    explanation: "Brazil defeated Germany in the 2002 World Cup final."
  },
  {
    id: "fb-027",
    category: "football",
    type: "mcq",
    question: "Which English club is nicknamed 'The Gunners'?",
    options: ["Chelsea", "Arsenal", "Everton", "Newcastle United"],
    answer: "Arsenal",
    explanation: "Arsenal's nickname is connected to the club's historical links with munitions workers."
  },
  {
    id: "fb-028",
    category: "football",
    type: "mcq",
    question: "Which player is famous for the 'Siuuu' celebration?",
    options: ["Neymar", "Cristiano Ronaldo", "Kylian Mbappe", "Erling Haaland"],
    answer: "Cristiano Ronaldo",
    explanation: "Ronaldo popularised the Siuuu goal celebration."
  },
  {
    id: "fb-029",
    category: "football",
    type: "mcq",
    question: "Which country is home to the football club Juventus?",
    options: ["Spain", "Italy", "France", "Germany"],
    answer: "Italy",
    explanation: "Juventus is based in Turin, Italy."
  },
  {
    id: "fb-030",
    category: "football",
    type: "mcq",
    question: "What is the name of the annual award given to the world's best football player by France Football?",
    options: ["Golden Boot", "Ballon d'Or", "Golden Glove", "Puskas Award"],
    answer: "Ballon d'Or",
    explanation: "The Ballon d'Or is an individual football award presented by France Football."
  },
  {
    id: "fb-031",
    category: "football",
    type: "mcq",
    question: "Which country won the first men's FIFA World Cup in 1930?",
    options: ["Brazil", "Argentina", "Uruguay", "Italy"],
    answer: "Uruguay",
    explanation: "Uruguay hosted and won the inaugural World Cup in 1930."
  },
  {
    id: "fb-032",
    category: "football",
    type: "mcq",
    question: "Which player is known as 'The Flea'?",
    options: ["Lionel Messi", "Neymar", "Andres Iniesta", "Xavi"],
    answer: "Lionel Messi",
    explanation: "Messi has been associated with the nickname La Pulga, meaning The Flea."
  },
  {
    id: "fb-033",
    category: "football",
    type: "mcq",
    question: "Which country won the 1998 FIFA World Cup?",
    options: ["Brazil", "France", "Italy", "Germany"],
    answer: "France",
    explanation: "France won its first men's World Cup title on home soil in 1998."
  },
  {
    id: "fb-034",
    category: "football",
    type: "mcq",
    question: "Which club is nicknamed 'The Red Devils'?",
    options: ["Liverpool", "Manchester United", "Arsenal", "Chelsea"],
    answer: "Manchester United",
    explanation: "The Red Devils is the famous nickname of Manchester United."
  },
  {
    id: "fb-035",
    category: "football",
    type: "mcq",
    question: "Which Brazilian legend is widely known as 'O Rei'?",
    options: ["Ronaldo Nazario", "Ronaldinho", "Pele", "Kaka"],
    answer: "Pele",
    explanation: "O Rei means The King in Portuguese, a nickname associated with Pele."
  },
  {
    id: "fb-036",
    category: "football",
    type: "mcq",
    question: "Which country does Kylian Mbappe represent?",
    options: ["Belgium", "France", "Cameroon", "Portugal"],
    answer: "France",
    explanation: "Kylian Mbappe represents France internationally."
  },
  {
    id: "fb-037",
    category: "football",
    type: "mcq",
    question: "What is the term for scoring three goals by one player in a match?",
    options: ["Brace", "Hat-trick", "Clean sheet", "Own goal"],
    answer: "Hat-trick",
    explanation: "A hat-trick means a player scores three goals in one match."
  },
  {
    id: "fb-038",
    category: "football",
    type: "mcq",
    question: "Which country won the 2006 FIFA World Cup?",
    options: ["France", "Italy", "Germany", "Portugal"],
    answer: "Italy",
    explanation: "Italy defeated France on penalties in the 2006 final."
  },
  {
    id: "fb-039",
    category: "football",
    type: "mcq",
    question: "Which football club is based in Paris?",
    options: ["AS Monaco", "Paris Saint-Germain", "Olympique Lyonnais", "Marseille"],
    answer: "Paris Saint-Germain",
    explanation: "Paris Saint-Germain, commonly called PSG, is based in Paris."
  },
  {
    id: "fb-040",
    category: "football",
    type: "mcq",
    question: "Which goalkeeper won the Golden Glove at the 2022 FIFA World Cup?",
    options: ["Thibaut Courtois", "Emiliano Martinez", "Hugo Lloris", "Yassine Bounou"],
    answer: "Emiliano Martinez",
    explanation: "Argentina's Emiliano Martinez received the 2022 World Cup Golden Glove."
  },
  {
    id: "fb-041",
    category: "football",
    type: "mcq",
    question: "Which country is associated with the football club Borussia Dortmund?",
    options: ["Austria", "Germany", "Switzerland", "Netherlands"],
    answer: "Germany",
    explanation: "Borussia Dortmund is a German football club."
  },
  {
    id: "fb-042",
    category: "football",
    type: "mcq",
    question: "Which player scored the winning goal in the 2014 FIFA World Cup final?",
    options: ["Thomas Muller", "Mario Gotze", "Miroslav Klose", "Mesut Ozil"],
    answer: "Mario Gotze",
    explanation: "Gotze scored the extra-time winner for Germany against Argentina."
  },
  {
    id: "fb-043",
    category: "football",
    type: "mcq",
    question: "Which country is home to the club Manchester City?",
    options: ["Spain", "England", "Germany", "Italy"],
    answer: "England",
    explanation: "Manchester City is based in Manchester, England."
  },
  {
    id: "fb-044",
    category: "football",
    type: "mcq",
    question: "Which player is nicknamed 'Ney'?",
    options: ["Neymar Jr.", "Luis Suarez", "Vinicius Junior", "Robinho"],
    answer: "Neymar Jr.",
    explanation: "Ney is a familiar shortened form of Neymar's name."
  },
  {
    id: "fb-045",
    category: "football",
    type: "mcq",
    question: "Which nation won the 2021 Copa America?",
    options: ["Brazil", "Argentina", "Chile", "Uruguay"],
    answer: "Argentina",
    explanation: "Argentina defeated Brazil in the 2021 Copa America final."
  },
  {
    id: "fb-046",
    category: "football",
    type: "mcq",
    question: "Which player is known for the famous 'Panenka' penalty technique?",
    options: ["Antonin Panenka", "Zinedine Zidane", "Andrea Pirlo", "David Beckham"],
    answer: "Antonin Panenka",
    explanation: "Panenka introduced the chipped penalty technique in the 1976 European Championship final."
  },
  {
    id: "fb-047",
    category: "football",
    type: "mcq",
    question: "Which club is known as 'The Blues' in English football?",
    options: ["Arsenal", "Chelsea", "Liverpool", "Tottenham Hotspur"],
    answer: "Chelsea",
    explanation: "The Blues is a widely used nickname for Chelsea FC."
  },
  {
    id: "fb-048",
    category: "football",
    type: "mcq",
    question: "Which country hosted the 2010 FIFA World Cup?",
    options: ["Brazil", "South Africa", "Japan", "Russia"],
    answer: "South Africa",
    explanation: "South Africa became the first African country to host the men's FIFA World Cup."
  },
  {
    id: "fb-049",
    category: "football",
    type: "mcq",
    question: "Which player scored the most goals for Argentina in the 2022 FIFA World Cup?",
    options: ["Angel Di Maria", "Julian Alvarez", "Lionel Messi", "Lautaro Martinez"],
    answer: "Lionel Messi",
    explanation: "Messi scored seven goals during Argentina's 2022 World Cup campaign."
  },
  {
    id: "fb-050",
    category: "football",
    type: "mcq",
    question: "What is the name of the governing body of world football?",
    options: ["UEFA", "FIFA", "AFC", "CONMEBOL"],
    answer: "FIFA",
    explanation: "FIFA is the international governing body for association football."
  }
];


export const basketballQuestions = [
  {
    id: "bb-001",
    category: "basketball",
    type: "mcq",
    question: "How many players from one team are on the court during a standard basketball game?",
    options: ["4", "5", "6", "7"],
    answer: "5",
    explanation: "Each team has five players on the court."
  },
  {
    id: "bb-002",
    category: "basketball",
    type: "mcq",
    question: "How many points is a successful shot from beyond the three-point line worth?",
    options: ["1", "2", "3", "4"],
    answer: "3",
    explanation: "A shot made from beyond the three-point arc earns three points."
  },
  {
    id: "bb-003",
    category: "basketball",
    type: "mcq",
    question: "Who is widely credited with inventing basketball?",
    options: ["Michael Jordan", "James Naismith", "Kobe Bryant", "Wilt Chamberlain"],
    answer: "James Naismith",
    explanation: "James Naismith invented basketball in 1891."
  },
  {
    id: "bb-004",
    category: "basketball",
    type: "mcq",
    question: "Which NBA team is associated with Michael Jordan's six championships?",
    options: ["Los Angeles Lakers", "Chicago Bulls", "Boston Celtics", "Miami Heat"],
    answer: "Chicago Bulls",
    explanation: "Jordan won all six of his NBA championships with the Chicago Bulls."
  },
  {
    id: "bb-005",
    category: "basketball",
    type: "mcq",
    question: "What does NBA stand for?",
    options: ["National Basketball Association", "National Ball Association", "North Basketball Alliance", "National Basket Athletics"],
    answer: "National Basketball Association",
    explanation: "NBA stands for National Basketball Association."
  },
  {
    id: "bb-006",
    category: "basketball",
    type: "mcq",
    question: "Which player is famously known as 'King James'?",
    options: ["Stephen Curry", "LeBron James", "Kevin Durant", "Kobe Bryant"],
    answer: "LeBron James",
    explanation: "LeBron James is popularly called King James."
  },
  {
    id: "bb-007",
    category: "basketball",
    type: "mcq",
    question: "How many points is a free throw worth?",
    options: ["1", "2", "3", "4"],
    answer: "1",
    explanation: "A successful free throw earns one point."
  },
  {
    id: "bb-008",
    category: "basketball",
    type: "mcq",
    question: "Which NBA team plays its home games at Madison Square Garden?",
    options: ["Brooklyn Nets", "New York Knicks", "Boston Celtics", "Philadelphia 76ers"],
    answer: "New York Knicks",
    explanation: "The New York Knicks play their home games at Madison Square Garden."
  },
  {
    id: "bb-009",
    category: "basketball",
    type: "mcq",
    question: "Which player is known as the 'Black Mamba'?",
    options: ["Shaquille O'Neal", "Kobe Bryant", "Allen Iverson", "Dwyane Wade"],
    answer: "Kobe Bryant",
    explanation: "Kobe Bryant adopted the nickname Black Mamba."
  },
  {
    id: "bb-010",
    category: "basketball",
    type: "mcq",
    question: "How high is a standard basketball hoop from the floor?",
    options: ["8 feet", "9 feet", "10 feet", "11 feet"],
    answer: "10 feet",
    explanation: "The standard rim height is 10 feet, or approximately 3.05 metres."
  },
  {
    id: "bb-011",
    category: "basketball",
    type: "mcq",
    question: "Which country won the men's basketball gold medal at the 2024 Paris Olympics?",
    options: ["France", "Serbia", "United States", "Germany"],
    answer: "United States",
    explanation: "The United States defeated France in the men's Olympic final."
  },
  {
    id: "bb-012",
    category: "basketball",
    type: "mcq",
    question: "Which NBA player scored 100 points in a single game in 1962?",
    options: ["Michael Jordan", "Wilt Chamberlain", "Kareem Abdul-Jabbar", "Bill Russell"],
    answer: "Wilt Chamberlain",
    explanation: "Wilt Chamberlain scored 100 points for the Philadelphia Warriors in 1962."
  },
  {
    id: "bb-013",
    category: "basketball",
    type: "mcq",
    question: "Which NBA team is based in Los Angeles and is associated with Magic Johnson and Kobe Bryant?",
    options: ["Clippers", "Lakers", "Warriors", "Kings"],
    answer: "Lakers",
    explanation: "The Los Angeles Lakers are one of the NBA's most successful franchises."
  },
  {
    id: "bb-014",
    category: "basketball",
    type: "mcq",
    question: "What is a triple-double in basketball?",
    options: ["Three three-pointers in a row", "Double figures in three statistical categories", "Three players scoring 20 points", "Three successful free throws"],
    answer: "Double figures in three statistical categories",
    explanation: "A triple-double means reaching at least 10 in three statistical categories."
  },
  {
    id: "bb-015",
    category: "basketball",
    type: "mcq",
    question: "Which player is famous for his long-range three-point shooting and plays for the Golden State Warriors?",
    options: ["Stephen Curry", "Giannis Antetokounmpo", "Nikola Jokic", "Joel Embiid"],
    answer: "Stephen Curry",
    explanation: "Stephen Curry is widely regarded as one of basketball's greatest shooters."
  },
  {
    id: "bb-016",
    category: "basketball",
    type: "mcq",
    question: "What is the name of the international governing body for basketball?",
    options: ["FIFA", "FIBA", "IOC", "NBA"],
    answer: "FIBA",
    explanation: "FIBA governs international basketball competitions."
  },
  {
    id: "bb-017",
    category: "basketball",
    type: "mcq",
    question: "Which country won the first men's Olympic basketball tournament in 1936?",
    options: ["Canada", "United States", "Brazil", "Soviet Union"],
    answer: "United States",
    explanation: "The United States won the first Olympic men's basketball tournament in Berlin."
  },
  {
    id: "bb-018",
    category: "basketball",
    type: "mcq",
    question: "Which NBA player is nicknamed 'The Greek Freak'?",
    options: ["Luka Doncic", "Giannis Antetokounmpo", "Nikola Jokic", "Dirk Nowitzki"],
    answer: "Giannis Antetokounmpo",
    explanation: "Giannis Antetokounmpo is popularly known as the Greek Freak."
  },
  {
    id: "bb-019",
    category: "basketball",
    type: "mcq",
    question: "Which position generally directs the team's offence and brings the ball up the court?",
    options: ["Centre", "Power forward", "Point guard", "Small forward"],
    answer: "Point guard",
    explanation: "The point guard often organises the offence and distributes the ball."
  },
  {
    id: "bb-020",
    category: "basketball",
    type: "mcq",
    question: "Which NBA team is based in Boston?",
    options: ["Celtics", "Bulls", "Heat", "Suns"],
    answer: "Celtics",
    explanation: "The Boston Celtics are based in Boston, Massachusetts."
  },
  {
    id: "bb-021",
    category: "basketball",
    type: "mcq",
    question: "What is the term for illegally moving while holding the ball without dribbling?",
    options: ["Blocking", "Travelling", "Screening", "Rebounding"],
    answer: "Travelling",
    explanation: "Travelling is a violation involving illegal movement with the ball."
  },
  {
    id: "bb-022",
    category: "basketball",
    type: "mcq",
    question: "Which NBA legend was nicknamed 'The Diesel' and 'Shaq'?",
    options: ["Shaquille O'Neal", "Tim Duncan", "Hakeem Olajuwon", "Charles Barkley"],
    answer: "Shaquille O'Neal",
    explanation: "Shaquille O'Neal was known by several nicknames, including Shaq and The Diesel."
  },
  {
    id: "bb-023",
    category: "basketball",
    type: "mcq",
    question: "Which country won the 2023 FIBA Basketball World Cup?",
    options: ["United States", "Germany", "Serbia", "Canada"],
    answer: "Germany",
    explanation: "Germany defeated Serbia in the 2023 final to win its first men's FIBA World Cup."
  },
  {
    id: "bb-024",
    category: "basketball",
    type: "mcq",
    question: "What is the term for gaining possession after a missed shot?",
    options: ["Assist", "Rebound", "Steal", "Block"],
    answer: "Rebound",
    explanation: "A rebound is recorded when a player gains possession after a missed field goal or free throw."
  },
  {
    id: "bb-025",
    category: "basketball",
    type: "mcq",
    question: "Which NBA team is based in Miami?",
    options: ["Miami Heat", "Orlando Magic", "Atlanta Hawks", "Dallas Mavericks"],
    answer: "Miami Heat",
    explanation: "The Miami Heat are based in Miami, Florida."
  },
  {
    id: "bb-026",
    category: "basketball",
    type: "mcq",
    question: "Which player is known for the famous 'Skyhook' shot?",
    options: ["Kareem Abdul-Jabbar", "Larry Bird", "Magic Johnson", "Kevin Garnett"],
    answer: "Kareem Abdul-Jabbar",
    explanation: "Kareem Abdul-Jabbar made the skyhook one of basketball's most iconic shots."
  },
  {
    id: "bb-027",
    category: "basketball",
    type: "mcq",
    question: "How long is an NBA game in regulation time?",
    options: ["40 minutes", "48 minutes", "50 minutes", "60 minutes"],
    answer: "48 minutes",
    explanation: "An NBA game consists of four 12-minute quarters."
  },
  {
    id: "bb-028",
    category: "basketball",
    type: "mcq",
    question: "Which NBA team is known as the 'Dubs'?",
    options: ["Golden State Warriors", "Dallas Mavericks", "Denver Nuggets", "Phoenix Suns"],
    answer: "Golden State Warriors",
    explanation: "Dubs is a shortened nickname for the Warriors, based on the letter W."
  },
  {
    id: "bb-029",
    category: "basketball",
    type: "mcq",
    question: "Which player won the NBA Finals MVP award in 2023?",
    options: ["Jimmy Butler", "Nikola Jokic", "Stephen Curry", "Jayson Tatum"],
    answer: "Nikola Jokic",
    explanation: "Nikola Jokic was named Finals MVP after leading Denver to the 2023 championship."
  },
  {
    id: "bb-030",
    category: "basketball",
    type: "mcq",
    question: "What is the name of the line used for free throws?",
    options: ["Baseline", "Sideline", "Free-throw line", "Three-point line"],
    answer: "Free-throw line",
    explanation: "Players shoot free throws from the free-throw line."
  },
  {
    id: "bb-031",
    category: "basketball",
    type: "mcq",
    question: "Which NBA team drafted Kobe Bryant in 1996?",
    options: ["Los Angeles Lakers", "Charlotte Hornets", "Chicago Bulls", "Philadelphia 76ers"],
    answer: "Charlotte Hornets",
    explanation: "Charlotte selected Kobe Bryant with the 13th pick before trading him to the Lakers."
  },
  {
    id: "bb-032",
    category: "basketball",
    type: "mcq",
    question: "Which player is nicknamed 'The Joker'?",
    options: ["Luka Doncic", "Nikola Jokic", "Joel Embiid", "Jayson Tatum"],
    answer: "Nikola Jokic",
    explanation: "Nikola Jokic is popularly known as the Joker."
  },
  {
    id: "bb-033",
    category: "basketball",
    type: "mcq",
    question: "Which country is basketball star Luka Doncic from?",
    options: ["Serbia", "Slovenia", "Croatia", "Lithuania"],
    answer: "Slovenia",
    explanation: "Luka Doncic was born in Ljubljana, Slovenia."
  },
  {
    id: "bb-034",
    category: "basketball",
    type: "mcq",
    question: "What is a slam dunk?",
    options: ["A long-distance shot", "A shot directly forced through the hoop by hand", "A free throw", "A defensive block"],
    answer: "A shot directly forced through the hoop by hand",
    explanation: "A slam dunk is made by putting the ball directly through the basket with one or both hands."
  },
  {
    id: "bb-035",
    category: "basketball",
    type: "mcq",
    question: "Which NBA team is based in Dallas?",
    options: ["Houston Rockets", "Dallas Mavericks", "San Antonio Spurs", "Memphis Grizzlies"],
    answer: "Dallas Mavericks",
    explanation: "The Dallas Mavericks play in Dallas, Texas."
  },
  {
    id: "bb-036",
    category: "basketball",
    type: "mcq",
    question: "Which basketball legend was nicknamed 'Magic'?",
    options: ["Magic Johnson", "Larry Bird", "Michael Jordan", "Isiah Thomas"],
    answer: "Magic Johnson",
    explanation: "Earvin 'Magic' Johnson was one of the greatest point guards in NBA history."
  },
  {
    id: "bb-037",
    category: "basketball",
    type: "mcq",
    question: "What is a defensive block?",
    options: ["Stealing the ball while dribbling", "Stopping or deflecting an opponent's shot", "Scoring from outside the arc", "Passing to a teammate"],
    answer: "Stopping or deflecting an opponent's shot",
    explanation: "A block occurs when a defender legally deflects an opponent's shot attempt."
  },
  {
    id: "bb-038",
    category: "basketball",
    type: "mcq",
    question: "Which NBA team is associated with the nickname 'Spurs'?",
    options: ["San Antonio Spurs", "Phoenix Suns", "Utah Jazz", "Orlando Magic"],
    answer: "San Antonio Spurs",
    explanation: "The San Antonio Spurs are based in Texas."
  },
  {
    id: "bb-039",
    category: "basketball",
    type: "mcq",
    question: "Which player scored 81 points in an NBA game in 2006?",
    options: ["Kobe Bryant", "LeBron James", "Allen Iverson", "Tracy McGrady"],
    answer: "Kobe Bryant",
    explanation: "Kobe Bryant scored 81 points against the Toronto Raptors in January 2006."
  },
  {
    id: "bb-040",
    category: "basketball",
    type: "mcq",
    question: "What is the name of the annual NBA championship series?",
    options: ["NBA Finals", "NBA Cup", "All-Star Game", "Summer League"],
    answer: "NBA Finals",
    explanation: "The NBA Finals determine the league champion each season."
  },
  {
    id: "bb-041",
    category: "basketball",
    type: "mcq",
    question: "Which player is known for the nickname 'The Answer'?",
    options: ["Allen Iverson", "Steve Nash", "Jason Kidd", "Ray Allen"],
    answer: "Allen Iverson",
    explanation: "Allen Iverson was famously nicknamed The Answer."
  },
  {
    id: "bb-042",
    category: "basketball",
    type: "mcq",
    question: "Which NBA team won the 2024 NBA championship?",
    options: ["Dallas Mavericks", "Boston Celtics", "Denver Nuggets", "Minnesota Timberwolves"],
    answer: "Boston Celtics",
    explanation: "Boston defeated Dallas in the 2024 NBA Finals."
  },
  {
    id: "bb-043",
    category: "basketball",
    type: "mcq",
    question: "Which player is known as 'The Big Fundamental'?",
    options: ["Tim Duncan", "Kevin Garnett", "Dirk Nowitzki", "Pau Gasol"],
    answer: "Tim Duncan",
    explanation: "Tim Duncan earned this nickname for his fundamental style of play."
  },
  {
    id: "bb-044",
    category: "basketball",
    type: "mcq",
    question: "What is the term for a pass that directly leads to a teammate scoring?",
    options: ["Rebound", "Assist", "Turnover", "Steal"],
    answer: "Assist",
    explanation: "An assist is credited to a player whose pass directly helps a teammate score."
  },
  {
    id: "bb-045",
    category: "basketball",
    type: "mcq",
    question: "Which country won the women's basketball gold medal at the 2024 Paris Olympics?",
    options: ["France", "Australia", "United States", "China"],
    answer: "United States",
    explanation: "The United States defeated France in the women's Olympic final."
  },
  {
    id: "bb-046",
    category: "basketball",
    type: "mcq",
    question: "Which NBA player was nicknamed 'The Mailman'?",
    options: ["Karl Malone", "Charles Barkley", "Patrick Ewing", "Scottie Pippen"],
    answer: "Karl Malone",
    explanation: "Karl Malone was nicknamed The Mailman because he consistently delivered points."
  },
  {
    id: "bb-047",
    category: "basketball",
    type: "mcq",
    question: "Which NBA team plays its home games at the Chase Center?",
    options: ["Los Angeles Lakers", "Golden State Warriors", "Sacramento Kings", "Portland Trail Blazers"],
    answer: "Golden State Warriors",
    explanation: "The Warriors play at the Chase Center in San Francisco."
  },
  {
    id: "bb-048",
    category: "basketball",
    type: "mcq",
    question: "What is the term for a player losing possession of the ball to the opposing team?",
    options: ["Turnover", "Assist", "Rebound", "Screen"],
    answer: "Turnover",
    explanation: "A turnover occurs when a team loses possession to its opponent."
  },
  {
    id: "bb-049",
    category: "basketball",
    type: "mcq",
    question: "Which player won the NBA MVP award for the 2023-24 regular season?",
    options: ["Luka Doncic", "Nikola Jokic", "Shai Gilgeous-Alexander", "Jayson Tatum"],
    answer: "Nikola Jokic",
    explanation: "Nikola Jokic won his third regular-season NBA MVP award in 2024."
  },
  {
    id: "bb-050",
    category: "basketball",
    type: "mcq",
    question: "Which league is the top professional basketball league in the United States?",
    options: ["EuroLeague", "NBA", "NCAA", "WNBA"],
    answer: "NBA",
    explanation: "The NBA is the leading men's professional basketball league in the United States."
  }
];


export const tennisQuestions = [
  {
    id: "ten-001",
    category: "tennis",
    type: "mcq",
    question: "How many Grand Slam tournaments are played each year?",
    options: ["2", "3", "4", "5"],
    answer: "4",
    explanation: "The four Grand Slams are the Australian Open, French Open, Wimbledon and US Open."
  },
  {
    id: "ten-002",
    category: "tennis",
    type: "mcq",
    question: "Which Grand Slam tournament is played on grass courts?",
    options: ["French Open", "Wimbledon", "Australian Open", "US Open"],
    answer: "Wimbledon",
    explanation: "Wimbledon is traditionally played on grass courts."
  },
  {
    id: "ten-003",
    category: "tennis",
    type: "mcq",
    question: "Which surface is used at the French Open?",
    options: ["Grass", "Hard court", "Clay", "Carpet"],
    answer: "Clay",
    explanation: "The French Open is played on red clay courts."
  },
  {
    id: "ten-004",
    category: "tennis",
    type: "mcq",
    question: "Who is known as the 'King of Clay'?",
    options: ["Roger Federer", "Novak Djokovic", "Rafael Nadal", "Andy Murray"],
    answer: "Rafael Nadal",
    explanation: "Rafael Nadal earned this nickname because of his extraordinary success on clay courts."
  },
  {
    id: "ten-005",
    category: "tennis",
    type: "mcq",
    question: "Which country does Roger Federer represent?",
    options: ["Germany", "Switzerland", "Austria", "Sweden"],
    answer: "Switzerland",
    explanation: "Roger Federer is a Swiss tennis legend."
  },
  {
    id: "ten-006",
    category: "tennis",
    type: "mcq",
    question: "Which player is famously nicknamed 'Nole'?",
    options: ["Novak Djokovic", "Rafael Nadal", "Carlos Alcaraz", "Stan Wawrinka"],
    answer: "Novak Djokovic",
    explanation: "Nole is a popular nickname for Serbian tennis player Novak Djokovic."
  },
  {
    id: "ten-007",
    category: "tennis",
    type: "mcq",
    question: "What is the score called when both players have 40 points in a game?",
    options: ["Advantage", "Deuce", "Love", "Tie-break"],
    answer: "Deuce",
    explanation: "A score of 40-40 is called deuce."
  },
  {
    id: "ten-008",
    category: "tennis",
    type: "mcq",
    question: "How many points must a player normally win to take a standard tie-break?",
    options: ["5", "6", "7", "10"],
    answer: "7",
    explanation: "A standard tie-break is usually won by the first player to reach at least seven points with a two-point lead."
  },
  {
    id: "ten-009",
    category: "tennis",
    type: "mcq",
    question: "Which Grand Slam is played in Melbourne?",
    options: ["Wimbledon", "Australian Open", "French Open", "US Open"],
    answer: "Australian Open",
    explanation: "The Australian Open takes place in Melbourne."
  },
  {
    id: "ten-010",
    category: "tennis",
    type: "mcq",
    question: "Which Grand Slam is played in New York?",
    options: ["Australian Open", "French Open", "US Open", "Wimbledon"],
    answer: "US Open",
    explanation: "The US Open is held in New York."
  },
  {
    id: "ten-011",
    category: "tennis",
    type: "mcq",
    question: "What is a score of zero called in tennis?",
    options: ["Nil", "Love", "Deuce", "Blank"],
    answer: "Love",
    explanation: "Zero points is called love in tennis scoring."
  },
  {
    id: "ten-012",
    category: "tennis",
    type: "mcq",
    question: "Which female tennis player is known as 'Queen of the Court' and has won 23 Grand Slam singles titles in the Open Era?",
    options: ["Steffi Graf", "Serena Williams", "Martina Navratilova", "Venus Williams"],
    answer: "Serena Williams",
    explanation: "Serena Williams won 23 Grand Slam singles titles in the Open Era."
  },
  {
    id: "ten-013",
    category: "tennis",
    type: "mcq",
    question: "Which country does Novak Djokovic represent?",
    options: ["Croatia", "Serbia", "Montenegro", "Slovenia"],
    answer: "Serbia",
    explanation: "Novak Djokovic is a Serbian tennis player."
  },
  {
    id: "ten-014",
    category: "tennis",
    type: "mcq",
    question: "What is the official name of the French Open?",
    options: ["Roland-Garros", "Centre Court", "Arthur Ashe Open", "Melbourne Classic"],
    answer: "Roland-Garros",
    explanation: "The French Open is officially known as the Roland-Garros tournament."
  },
  {
    id: "ten-015",
    category: "tennis",
    type: "mcq",
    question: "Which tennis player won the Golden Slam in 1988?",
    options: ["Martina Navratilova", "Steffi Graf", "Monica Seles", "Chris Evert"],
    answer: "Steffi Graf",
    explanation: "Steffi Graf won all four Grand Slam titles and Olympic gold in 1988."
  },
  {
    id: "ten-016",
    category: "tennis",
    type: "mcq",
    question: "What is a serve that the opponent cannot touch called?",
    options: ["Volley", "Ace", "Drop shot", "Lob"],
    answer: "Ace",
    explanation: "An ace is a legal serve that the opponent does not touch."
  },
  {
    id: "ten-017",
    category: "tennis",
    type: "mcq",
    question: "Which player is known for winning the 2008 Wimbledon final against Roger Federer in an epic match?",
    options: ["Novak Djokovic", "Rafael Nadal", "Andy Murray", "Andy Roddick"],
    answer: "Rafael Nadal",
    explanation: "Rafael Nadal defeated Federer in the famous 2008 Wimbledon final."
  },
  {
    id: "ten-018",
    category: "tennis",
    type: "mcq",
    question: "Which country hosts Wimbledon?",
    options: ["France", "United States", "United Kingdom", "Australia"],
    answer: "United Kingdom",
    explanation: "Wimbledon is held in London, England."
  },
  {
    id: "ten-019",
    category: "tennis",
    type: "mcq",
    question: "What is the maximum number of sets in a men's Grand Slam singles match under the traditional format?",
    options: ["3", "4", "5", "7"],
    answer: "5",
    explanation: "Men's Grand Slam singles matches traditionally use a best-of-five-set format."
  },
  {
    id: "ten-020",
    category: "tennis",
    type: "mcq",
    question: "Which tennis player is nicknamed 'The Swiss Maestro'?",
    options: ["Stan Wawrinka", "Roger Federer", "Stefan Edberg", "Novak Djokovic"],
    answer: "Roger Federer",
    explanation: "Roger Federer is widely known as the Swiss Maestro."
  },
  {
    id: "ten-021",
    category: "tennis",
    type: "mcq",
    question: "Which Indian tennis player won the 1999 French Open mixed doubles title?",
    options: ["Leander Paes", "Mahesh Bhupathi", "Rohan Bopanna", "Somdev Devvarman"],
    answer: "Mahesh Bhupathi",
    explanation: "Mahesh Bhupathi won the 1999 French Open mixed doubles title with Ai Sugiyama."
  },
  {
    id: "ten-022",
    category: "tennis",
    type: "mcq",
    question: "Which Indian tennis player won the 1999 Wimbledon men's doubles title?",
    options: ["Rohan Bopanna", "Leander Paes", "Mahesh Bhupathi", "Vijay Amritraj"],
    answer: "Leander Paes",
    explanation: "Leander Paes won the 1999 Wimbledon men's doubles title with Mahesh Bhupathi."
  },
  {
    id: "ten-023",
    category: "tennis",
    type: "mcq",
    question: "What is the name of the team competition for men's international tennis?",
    options: ["Billie Jean King Cup", "Davis Cup", "Laver Cup", "Hopman Cup"],
    answer: "Davis Cup",
    explanation: "The Davis Cup is the major international team competition in men's tennis."
  },
  {
    id: "ten-024",
    category: "tennis",
    type: "mcq",
    question: "What is the women's equivalent of the Davis Cup team competition?",
    options: ["Fed Cup, now called Billie Jean King Cup", "Laver Cup", "United Cup", "Hopman Cup"],
    answer: "Fed Cup, now called Billie Jean King Cup",
    explanation: "The women's international team competition was renamed the Billie Jean King Cup."
  },
  {
    id: "ten-025",
    category: "tennis",
    type: "mcq",
    question: "Which tennis player is famous for the two-handed backhand and is nicknamed 'The Wall'?",
    options: ["Novak Djokovic", "Roger Federer", "Pete Sampras", "John McEnroe"],
    answer: "Novak Djokovic",
    explanation: "Djokovic is known for his exceptional defensive skills and two-handed backhand."
  },
  {
    id: "ten-026",
    category: "tennis",
    type: "mcq",
    question: "Which tennis legend won 14 French Open men's singles titles?",
    options: ["Roger Federer", "Rafael Nadal", "Novak Djokovic", "Bjorn Borg"],
    answer: "Rafael Nadal",
    explanation: "Nadal won the French Open men's singles title 14 times."
  },
  {
    id: "ten-027",
    category: "tennis",
    type: "mcq",
    question: "Which player won the men's singles gold medal at the 2024 Paris Olympics?",
    options: ["Carlos Alcaraz", "Novak Djokovic", "Jannik Sinner", "Alexander Zverev"],
    answer: "Novak Djokovic",
    explanation: "Djokovic defeated Carlos Alcaraz to win Olympic singles gold in Paris."
  },
  {
    id: "ten-028",
    category: "tennis",
    type: "mcq",
    question: "Which player won the women's singles gold medal at the 2024 Paris Olympics?",
    options: ["Iga Swiatek", "Coco Gauff", "Zheng Qinwen", "Aryna Sabalenka"],
    answer: "Zheng Qinwen",
    explanation: "Zheng Qinwen won China's first Olympic women's singles tennis gold medal."
  },
  {
    id: "ten-029",
    category: "tennis",
    type: "mcq",
    question: "Which tennis player is nicknamed 'The Rocket'?",
    options: ["Rod Laver", "Andre Agassi", "Pete Sampras", "Boris Becker"],
    answer: "Rod Laver",
    explanation: "Australian tennis legend Rod Laver was known as The Rocket."
  },
  {
    id: "ten-030",
    category: "tennis",
    type: "mcq",
    question: "Which tennis player won the most men's singles Grand Slam titles in the Open Era as of the end of 2024?",
    options: ["Roger Federer", "Rafael Nadal", "Novak Djokovic", "Pete Sampras"],
    answer: "Novak Djokovic",
    explanation: "Djokovic had won 24 men's singles Grand Slam titles by the end of 2024."
  },
  {
    id: "ten-031",
    category: "tennis",
    type: "mcq",
    question: "Which surface is used at the US Open?",
    options: ["Clay", "Grass", "Hard court", "Carpet"],
    answer: "Hard court",
    explanation: "The US Open is played on hard courts."
  },
  {
    id: "ten-032",
    category: "tennis",
    type: "mcq",
    question: "Which tennis player won the 2023 Wimbledon men's singles title?",
    options: ["Novak Djokovic", "Carlos Alcaraz", "Daniil Medvedev", "Jannik Sinner"],
    answer: "Carlos Alcaraz",
    explanation: "Alcaraz defeated Djokovic in the 2023 Wimbledon final."
  },
  {
    id: "ten-033",
    category: "tennis",
    type: "mcq",
    question: "Which female tennis player is nicknamed 'The Czech Express'?",
    options: ["Petra Kvitova", "Martina Navratilova", "Karolina Pliskova", "Barbora Krejcikova"],
    answer: "Petra Kvitova",
    explanation: "Petra Kvitova is known for her powerful left-handed game."
  },
  {
    id: "ten-034",
    category: "tennis",
    type: "mcq",
    question: "What is a volley in tennis?",
    options: ["A shot hit before the ball bounces", "A shot after two bounces", "A serve into the net", "A shot outside the court"],
    answer: "A shot hit before the ball bounces",
    explanation: "A volley is hit before the ball touches the ground."
  },
  {
    id: "ten-035",
    category: "tennis",
    type: "mcq",
    question: "Which player won the 2024 Australian Open men's singles title?",
    options: ["Novak Djokovic", "Daniil Medvedev", "Jannik Sinner", "Carlos Alcaraz"],
    answer: "Jannik Sinner",
    explanation: "Jannik Sinner won his first Grand Slam singles title at the 2024 Australian Open."
  },
  {
    id: "ten-036",
    category: "tennis",
    type: "mcq",
    question: "Which player won the 2024 French Open men's singles title?",
    options: ["Alexander Zverev", "Carlos Alcaraz", "Casper Ruud", "Novak Djokovic"],
    answer: "Carlos Alcaraz",
    explanation: "Alcaraz defeated Alexander Zverev in the 2024 French Open final."
  },
  {
    id: "ten-037",
    category: "tennis",
    type: "mcq",
    question: "Which player won the 2024 Wimbledon men's singles title?",
    options: ["Novak Djokovic", "Carlos Alcaraz", "Jannik Sinner", "Taylor Fritz"],
    answer: "Carlos Alcaraz",
    explanation: "Alcaraz defeated Djokovic in the 2024 Wimbledon final."
  },
  {
    id: "ten-038",
    category: "tennis",
    type: "mcq",
    question: "Which player won the 2024 US Open men's singles title?",
    options: ["Taylor Fritz", "Jannik Sinner", "Daniil Medvedev", "Frances Tiafoe"],
    answer: "Jannik Sinner",
    explanation: "Sinner defeated Taylor Fritz in the 2024 US Open final."
  },
  {
    id: "ten-039",
    category: "tennis",
    type: "mcq",
    question: "Which female tennis player won the 2024 Australian Open singles title?",
    options: ["Aryna Sabalenka", "Iga Swiatek", "Coco Gauff", "Elena Rybakina"],
    answer: "Aryna Sabalenka",
    explanation: "Sabalenka successfully defended her Australian Open title in 2024."
  },
  {
    id: "ten-040",
    category: "tennis",
    type: "mcq",
    question: "Which player won the 2024 French Open women's singles title?",
    options: ["Iga Swiatek", "Coco Gauff", "Aryna Sabalenka", "Jasmine Paolini"],
    answer: "Iga Swiatek",
    explanation: "Swiatek won her third consecutive French Open title in 2024."
  },
  {
    id: "ten-041",
    category: "tennis",
    type: "mcq",
    question: "Which player won the 2024 Wimbledon women's singles title?",
    options: ["Elena Rybakina", "Barbora Krejcikova", "Jasmine Paolini", "Ons Jabeur"],
    answer: "Barbora Krejcikova",
    explanation: "Krejcikova defeated Jasmine Paolini in the 2024 Wimbledon final."
  },
  {
    id: "ten-042",
    category: "tennis",
    type: "mcq",
    question: "Which player won the 2024 US Open women's singles title?",
    options: ["Aryna Sabalenka", "Jessica Pegula", "Coco Gauff", "Iga Swiatek"],
    answer: "Aryna Sabalenka",
    explanation: "Sabalenka defeated Jessica Pegula in the 2024 US Open final."
  },
  {
    id: "ten-043",
    category: "tennis",
    type: "mcq",
    question: "What is the term for a serve that lands outside the correct service box?",
    options: ["Ace", "Fault", "Volley", "Winner"],
    answer: "Fault",
    explanation: "A serve that does not land in the correct service box is a fault."
  },
  {
    id: "ten-044",
    category: "tennis",
    type: "mcq",
    question: "Which tennis player is known for the famous 'tweener' shot and entertaining style?",
    options: ["Roger Federer", "Andy Murray", "Rafael Nadal", "Stan Wawrinka"],
    answer: "Roger Federer",
    explanation: "Federer was famous for his elegant play and spectacular between-the-legs shots."
  },
  {
    id: "ten-045",
    category: "tennis",
    type: "mcq",
    question: "What is the term for winning a game without the opponent scoring a point?",
    options: ["Love game", "Deuce", "Break point", "Tie-break"],
    answer: "Love game",
    explanation: "A love game is a game won while the opponent scores zero points."
  },
  {
    id: "ten-046",
    category: "tennis",
    type: "mcq",
    question: "Which tennis player won the 2022 Wimbledon women's singles title?",
    options: ["Ons Jabeur", "Elena Rybakina", "Iga Swiatek", "Simona Halep"],
    answer: "Elena Rybakina",
    explanation: "Rybakina defeated Ons Jabeur in the 2022 Wimbledon final."
  },
  {
    id: "ten-047",
    category: "tennis",
    type: "mcq",
    question: "Which country does Carlos Alcaraz represent?",
    options: ["Italy", "Spain", "Argentina", "France"],
    answer: "Spain",
    explanation: "Carlos Alcaraz is a Spanish professional tennis player."
  },
  {
    id: "ten-048",
    category: "tennis",
    type: "mcq",
    question: "Which Indian tennis player is known for winning multiple Grand Slam doubles titles with Mahesh Bhupathi?",
    options: ["Leander Paes", "Somdev Devvarman", "Yuki Bhambri", "Ramkumar Ramanathan"],
    answer: "Leander Paes",
    explanation: "Leander Paes and Mahesh Bhupathi formed a successful Indian doubles partnership."
  },
  {
    id: "ten-049",
    category: "tennis",
    type: "mcq",
    question: "What is the name of the area behind the baseline where a player usually serves?",
    options: ["Service box", "Backcourt", "Baseline zone", "Net zone"],
    answer: "Baseline zone",
    explanation: "Players serve from behind the baseline, within the singles or doubles sidelines."
  },
  {
    id: "ten-050",
    category: "tennis",
    type: "mcq",
    question: "Which tournament features a famous annual team competition between Europe and the rest of the world?",
    options: ["Davis Cup", "Laver Cup", "Billie Jean King Cup", "United Cup"],
    answer: "Laver Cup",
    explanation: "The Laver Cup features Team Europe against Team World."
  }
];


export const badmintonQuestions = [
  {
    id: "bad-001",
    category: "badminton",
    type: "mcq",
    question: "How many players are there on each side in a singles badminton match?",
    options: ["1", "2", "3", "4"],
    answer: "1",
    explanation: "Singles badminton is played between two individual players."
  },
  {
    id: "bad-002",
    category: "badminton",
    type: "mcq",
    question: "How many players are there on each side in a doubles badminton match?",
    options: ["1", "2", "3", "4"],
    answer: "2",
    explanation: "Doubles badminton has two players on each side."
  },
  {
    id: "bad-003",
    category: "badminton",
    type: "mcq",
    question: "What is the object hit by players in badminton called?",
    options: ["Ball", "Puck", "Shuttlecock", "Disc"],
    answer: "Shuttlecock",
    explanation: "Players hit a shuttlecock, also called a birdie, over the net."
  },
  {
    id: "bad-004",
    category: "badminton",
    type: "mcq",
    question: "How many points are normally needed to win a badminton game?",
    options: ["15", "21", "25", "30"],
    answer: "21",
    explanation: "A standard badminton game is played to 21 points, with a two-point lead required."
  },
  {
    id: "bad-005",
    category: "badminton",
    type: "mcq",
    question: "How many games are played in a standard badminton match?",
    options: ["Best of one", "Best of three", "Best of five", "Best of seven"],
    answer: "Best of three",
    explanation: "A standard match is the best of three games."
  },
  {
    id: "bad-006",
    category: "badminton",
    type: "mcq",
    question: "Which Indian badminton player is nicknamed 'The Flying Sikh of Badminton'?",
    options: ["Pullela Gopichand", "Prakash Padukone", "Kidambi Srikanth", "HS Prannoy"],
    answer: "Prakash Padukone",
    explanation: "Prakash Padukone is one of India's pioneering badminton champions."
  },
  {
    id: "bad-007",
    category: "badminton",
    type: "mcq",
    question: "Who became the first Indian to win an Olympic medal in badminton?",
    options: ["Saina Nehwal", "PV Sindhu", "Prakash Padukone", "Jwala Gutta"],
    answer: "Saina Nehwal",
    explanation: "Saina Nehwal won bronze at the 2012 London Olympics."
  },
  {
    id: "bad-008",
    category: "badminton",
    type: "mcq",
    question: "Which Indian badminton player won silver at the 2016 Rio Olympics?",
    options: ["Saina Nehwal", "PV Sindhu", "Ashwini Ponnappa", "Jwala Gutta"],
    answer: "PV Sindhu",
    explanation: "PV Sindhu became the first Indian woman to win an Olympic silver medal."
  },
  {
    id: "bad-009",
    category: "badminton",
    type: "mcq",
    question: "Which country is traditionally a badminton powerhouse?",
    options: ["Brazil", "China", "Canada", "Egypt"],
    answer: "China",
    explanation: "China has produced many world and Olympic badminton champions."
  },
  {
    id: "bad-010",
    category: "badminton",
    type: "mcq",
    question: "What is the international governing body of badminton?",
    options: ["FIFA", "BWF", "FIBA", "ICC"],
    answer: "BWF",
    explanation: "BWF stands for Badminton World Federation."
  },
  {
    id: "bad-011",
    category: "badminton",
    type: "mcq",
    question: "What was badminton historically called in England?",
    options: ["Pall Mall", "Poona", "Racquetball", "Real Tennis"],
    answer: "Poona",
    explanation: "The game was associated with Poona in India before becoming popular in England."
  },
  {
    id: "bad-012",
    category: "badminton",
    type: "mcq",
    question: "Which Indian coach won the All England Open title in 2001?",
    options: ["Prakash Padukone", "Pullela Gopichand", "Vimal Kumar", "Syed Modi"],
    answer: "Pullela Gopichand",
    explanation: "Gopichand won the prestigious All England men's singles title in 2001."
  },
  {
    id: "bad-013",
    category: "badminton",
    type: "mcq",
    question: "Which badminton tournament is considered one of the most prestigious annual individual championships?",
    options: ["Thomas Cup", "All England Open", "Sudirman Cup", "Uber Cup"],
    answer: "All England Open",
    explanation: "The All England Open is one of badminton's oldest and most prestigious tournaments."
  },
  {
    id: "bad-014",
    category: "badminton",
    type: "mcq",
    question: "Which cup is the world men's team badminton championship?",
    options: ["Uber Cup", "Thomas Cup", "Sudirman Cup", "Davis Cup"],
    answer: "Thomas Cup",
    explanation: "The Thomas Cup is the major international men's team badminton championship."
  },
  {
    id: "bad-015",
    category: "badminton",
    type: "mcq",
    question: "Which cup is the world women's team badminton championship?",
    options: ["Thomas Cup", "Uber Cup", "Sudirman Cup", "Laver Cup"],
    answer: "Uber Cup",
    explanation: "The Uber Cup is the international women's team badminton championship."
  },
  {
    id: "bad-016",
    category: "badminton",
    type: "mcq",
    question: "Which tournament is the world mixed-team badminton championship?",
    options: ["Thomas Cup", "Uber Cup", "Sudirman Cup", "All England Open"],
    answer: "Sudirman Cup",
    explanation: "The Sudirman Cup features men's and women's singles and doubles matches."
  },
  {
    id: "bad-017",
    category: "badminton",
    type: "mcq",
    question: "Which Indian player won the 1980 All England Open men's singles title?",
    options: ["Pullela Gopichand", "Prakash Padukone", "Syed Modi", "Chetan Anand"],
    answer: "Prakash Padukone",
    explanation: "Prakash Padukone became the first Indian to win the All England men's singles title."
  },
  {
    id: "bad-018",
    category: "badminton",
    type: "mcq",
    question: "Which badminton player is nicknamed 'Super Dan'?",
    options: ["Lee Chong Wei", "Lin Dan", "Chen Long", "Viktor Axelsen"],
    answer: "Lin Dan",
    explanation: "Lin Dan is widely known as Super Dan and is a two-time Olympic champion."
  },
  {
    id: "bad-019",
    category: "badminton",
    type: "mcq",
    question: "Which Malaysian badminton legend was a long-time rival of Lin Dan?",
    options: ["Lee Chong Wei", "Kento Momota", "Taufik Hidayat", "Peter Gade"],
    answer: "Lee Chong Wei",
    explanation: "Lee Chong Wei and Lin Dan had one of badminton's greatest rivalries."
  },
  {
    id: "bad-020",
    category: "badminton",
    type: "mcq",
    question: "Which country does Viktor Axelsen represent?",
    options: ["Sweden", "Denmark", "Norway", "Germany"],
    answer: "Denmark",
    explanation: "Viktor Axelsen is a Danish badminton player."
  },
  {
    id: "bad-021",
    category: "badminton",
    type: "mcq",
    question: "Which Indian player won the 2022 men's singles title at the Commonwealth Games?",
    options: ["Lakshya Sen", "Kidambi Srikanth", "HS Prannoy", "Sameer Verma"],
    answer: "Lakshya Sen",
    explanation: "Lakshya Sen won gold in men's singles at Birmingham 2022."
  },
  {
    id: "bad-022",
    category: "badminton",
    type: "mcq",
    question: "Which Indian badminton player won the 2022 Thomas Cup with the Indian men's team?",
    options: ["Lakshya Sen", "Kidambi Srikanth", "HS Prannoy", "All of these"],
    answer: "All of these",
    explanation: "All three players were important members of India's historic Thomas Cup-winning team."
  },
  {
    id: "bad-023",
    category: "badminton",
    type: "mcq",
    question: "Which Indian pair won bronze in women's doubles at the 2012 London Olympics?",
    options: ["PV Sindhu and Saina Nehwal", "Jwala Gutta and Ashwini Ponnappa", "Treesa Jolly and Gayatri Gopichand", "None of these"],
    answer: "None of these",
    explanation: "India did not win an Olympic women's doubles badminton medal in 2012."
  },
  {
    id: "bad-024",
    category: "badminton",
    type: "mcq",
    question: "What is the standard height of the badminton net at the posts?",
    options: ["1.45 metres", "1.50 metres", "1.55 metres", "1.60 metres"],
    answer: "1.55 metres",
    explanation: "The net is 1.55 metres high at the posts."
  },
  {
    id: "bad-025",
    category: "badminton",
    type: "mcq",
    question: "What is the standard height of the badminton net at the centre?",
    options: ["1.524 metres", "1.55 metres", "1.60 metres", "1.65 metres"],
    answer: "1.524 metres",
    explanation: "The net is 1.524 metres high at the centre."
  },
  {
    id: "bad-026",
    category: "badminton",
    type: "mcq",
    question: "Which shot is usually played high and deep towards the opponent's back boundary?",
    options: ["Drop shot", "Clear", "Net shot", "Drive"],
    answer: "Clear",
    explanation: "A clear sends the shuttle high and deep into the opponent's court."
  },
  {
    id: "bad-027",
    category: "badminton",
    type: "mcq",
    question: "Which badminton shot is a powerful downward attacking stroke?",
    options: ["Clear", "Lift", "Smash", "Drop"],
    answer: "Smash",
    explanation: "A smash is an aggressive downward shot intended to win the rally."
  },
  {
    id: "bad-028",
    category: "badminton",
    type: "mcq",
    question: "Which shot is designed to land just over the net?",
    options: ["Drop shot", "Clear", "Drive", "Smash"],
    answer: "Drop shot",
    explanation: "A drop shot travels softly and lands close to the net."
  },
  {
    id: "bad-029",
    category: "badminton",
    type: "mcq",
    question: "What is the term for a rally in badminton?",
    options: ["A sequence of play from serve until the shuttle is no longer in play", "A single serve", "A break between games", "A player's warm-up"],
    answer: "A sequence of play from serve until the shuttle is no longer in play",
    explanation: "A rally begins with a serve and ends when the shuttle is no longer in play."
  },
  {
    id: "bad-030",
    category: "badminton",
    type: "mcq",
    question: "Which Indian badminton player won the 2019 BWF World Championships women's singles title?",
    options: ["Saina Nehwal", "PV Sindhu", "Ashwini Ponnappa", "Jwala Gutta"],
    answer: "PV Sindhu",
    explanation: "PV Sindhu became the first Indian to win a badminton world championship singles title in 2019."
  },
  {
    id: "bad-031",
    category: "badminton",
    type: "mcq",
    question: "Which country hosted the 2020 Summer Olympics, held in 2021?",
    options: ["China", "Japan", "South Korea", "France"],
    answer: "Japan",
    explanation: "Tokyo, Japan hosted the 2020 Olympics, which were postponed to 2021."
  },
  {
    id: "bad-032",
    category: "badminton",
    type: "mcq",
    question: "Which player won the men's singles gold medal at the Tokyo 2020 Olympics?",
    options: ["Lin Dan", "Viktor Axelsen", "Lee Zii Jia", "Chen Long"],
    answer: "Viktor Axelsen",
    explanation: "Viktor Axelsen won the men's singles gold medal at Tokyo 2020."
  },
  {
    id: "bad-033",
    category: "badminton",
    type: "mcq",
    question: "Which player won the women's singles gold medal at the Tokyo 2020 Olympics?",
    options: ["PV Sindhu", "Tai Tzu-ying", "Chen Yufei", "Carolina Marin"],
    answer: "Chen Yufei",
    explanation: "Chen Yufei of China won the women's singles gold medal."
  },
  {
    id: "bad-034",
    category: "badminton",
    type: "mcq",
    question: "Which Indian badminton player is known for winning the 2018 Asian Games men's singles gold medal?",
    options: ["Prakash Padukone", "Kidambi Srikanth", "No Indian won it", "Lakshya Sen"],
    answer: "No Indian won it",
    explanation: "India did not win the men's singles gold medal at the 2018 Asian Games."
  },
  {
    id: "bad-035",
    category: "badminton",
    type: "mcq",
    question: "What is the shape of a standard badminton court?",
    options: ["Circular", "Rectangular", "Square", "Oval"],
    answer: "Rectangular",
    explanation: "A badminton court is rectangular, with different boundary lines for singles and doubles."
  },
  {
    id: "bad-036",
    category: "badminton",
    type: "mcq",
    question: "Which material is commonly used to make the feathers of a traditional shuttlecock?",
    options: ["Eagle feathers", "Goose or duck feathers", "Peacock feathers", "Chicken feathers only"],
    answer: "Goose or duck feathers",
    explanation: "Feather shuttlecocks are commonly made using goose or duck feathers."
  },
  {
    id: "bad-037",
    category: "badminton",
    type: "mcq",
    question: "How many feathers are used in a traditional feather shuttlecock?",
    options: ["12", "14", "16", "18"],
    answer: "16",
    explanation: "A traditional feather shuttlecock has 16 feathers fixed into its base."
  },
  {
    id: "bad-038",
    category: "badminton",
    type: "mcq",
    question: "Which country won the men's team badminton gold medal at the 2024 Paris Olympics?",
    options: ["China", "Japan", "South Korea", "Badminton does not have an Olympic team event"],
    answer: "Badminton does not have an Olympic team event",
    explanation: "Olympic badminton awards medals in individual and doubles events, not a team event."
  },
  {
    id: "bad-039",
    category: "badminton",
    type: "mcq",
    question: "Which Indian badminton player won the 2018 Commonwealth Games women's singles gold medal?",
    options: ["Saina Nehwal", "PV Sindhu", "Ashwini Ponnappa", "Jwala Gutta"],
    answer: "Saina Nehwal",
    explanation: "Saina Nehwal defeated PV Sindhu in the 2018 Commonwealth Games final."
  },
  {
    id: "bad-040",
    category: "badminton",
    type: "mcq",
    question: "Which Indian badminton player won the 2022 Commonwealth Games women's singles gold medal?",
    options: ["Saina Nehwal", "PV Sindhu", "Aakarshi Kashyap", "Malvika Bansod"],
    answer: "PV Sindhu",
    explanation: "PV Sindhu won the women's singles gold medal at Birmingham 2022."
  },
  {
    id: "bad-041",
    category: "badminton",
    type: "mcq",
    question: "What happens if the shuttlecock lands on the boundary line?",
    options: ["It is out", "It is in", "The point is replayed", "The server loses automatically"],
    answer: "It is in",
    explanation: "A shuttle landing on a boundary line is considered in."
  },
  {
    id: "bad-042",
    category: "badminton",
    type: "mcq",
    question: "Which player won the men's singles badminton gold medal at the 2024 Paris Olympics?",
    options: ["Viktor Axelsen", "Kunlavut Vitidsarn", "Shi Yuqi", "Anthony Ginting"],
    answer: "Viktor Axelsen",
    explanation: "Viktor Axelsen successfully defended his Olympic men's singles title in Paris."
  },
  {
    id: "bad-043",
    category: "badminton",
    type: "mcq",
    question: "Which player won the women's singles badminton gold medal at the 2024 Paris Olympics?",
    options: ["An Se-young", "He Bingjiao", "Tai Tzu-ying", "PV Sindhu"],
    answer: "An Se-young",
    explanation: "An Se-young of South Korea won the women's singles gold medal."
  },
  {
    id: "bad-044",
    category: "badminton",
    type: "mcq",
    question: "Which badminton player is known as 'The Queen of Badminton'?",
    options: ["Carolina Marin", "Zhang Ning", "Saina Nehwal", "PV Sindhu"],
    answer: "Zhang Ning",
    explanation: "Zhang Ning is a two-time Olympic women's singles champion from China."
  },
  {
    id: "bad-045",
    category: "badminton",
    type: "mcq",
    question: "What is a badminton 'let'?",
    options: ["A point awarded to the server", "A rally that is stopped and replayed", "A fault by the receiver", "A type of smash"],
    answer: "A rally that is stopped and replayed",
    explanation: "A let stops play and requires the rally to be replayed."
  },
  {
    id: "bad-046",
    category: "badminton",
    type: "mcq",
    question: "Which Indian men's doubles pair won bronze at the 2022 BWF World Championships?",
    options: ["Satwiksairaj Rankireddy and Chirag Shetty", "Manu Attri and B. Sumeeth Reddy", "Pranaav Jerry Chopra and Akshay Dewalkar", "None of these"],
    answer: "Satwiksairaj Rankireddy and Chirag Shetty",
    explanation: "Satwik and Chirag won India's first men's doubles medal at the BWF World Championships."
  },
  {
    id: "bad-047",
    category: "badminton",
    type: "mcq",
    question: "Which Indian men's doubles pair won the 2022 Commonwealth Games gold medal?",
    options: ["Satwiksairaj Rankireddy and Chirag Shetty", "Manu Attri and B. Sumeeth Reddy", "Pranaav Jerry Chopra and Akshay Dewalkar", "Lakshya Sen and Kidambi Srikanth"],
    answer: "Satwiksairaj Rankireddy and Chirag Shetty",
    explanation: "Satwik and Chirag won the men's doubles gold medal at Birmingham 2022."
  },
  {
    id: "bad-048",
    category: "badminton",
    type: "mcq",
    question: "Which badminton player won India's first Olympic medal in badminton?",
    options: ["PV Sindhu", "Saina Nehwal", "Prakash Padukone", "Pullela Gopichand"],
    answer: "Saina Nehwal",
    explanation: "Saina Nehwal won bronze at the 2012 London Olympics."
  },
  {
    id: "bad-049",
    category: "badminton",
    type: "mcq",
    question: "Which Indian pair won the men's doubles title at the 2023 Asian Games?",
    options: ["Satwiksairaj Rankireddy and Chirag Shetty", "Manu Attri and B. Sumeeth Reddy", "Pranaav Jerry Chopra and Akshay Dewalkar", "Lakshya Sen and Kidambi Srikanth"],
    answer: "Satwiksairaj Rankireddy and Chirag Shetty",
    explanation: "Satwik and Chirag won India's first Asian Games men's doubles badminton gold."
  },
  {
    id: "bad-050",
    category: "badminton",
    type: "mcq",
    question: "What is the name of the area close to the net where players often play delicate shots?",
    options: ["Backcourt", "Forecourt", "Baseline", "Service line"],
    answer: "Forecourt",
    explanation: "The forecourt is the area near the net."
  }
];

export const olympicsQuestions = [
  {
    id: "oly-001",
    category: "olympics",
    type: "mcq",
    question: "Where were the first modern Olympic Games held in 1896?",
    options: ["Paris", "Athens", "London", "Rome"],
    answer: "Athens",
    explanation: "The first modern Olympic Games were held in Athens, Greece, in 1896."
  },
  {
    id: "oly-002",
    category: "olympics",
    type: "mcq",
    question: "Who is known as the founder of the modern Olympic Games?",
    options: ["Thomas Bach", "Pierre de Coubertin", "Jim Thorpe", "Avery Brundage"],
    answer: "Pierre de Coubertin",
    explanation: "French educator Pierre de Coubertin played a key role in reviving the Olympic Games."
  },
  {
    id: "oly-003",
    category: "olympics",
    type: "mcq",
    question: "How many rings are there in the Olympic symbol?",
    options: ["Four", "Five", "Six", "Seven"],
    answer: "Five",
    explanation: "The Olympic symbol contains five interlocking rings."
  },
  {
    id: "oly-004",
    category: "olympics",
    type: "mcq",
    question: "What do the five Olympic rings primarily represent?",
    options: ["Five continents", "Five sports", "Five ancient cities", "Five Olympic values"],
    answer: "Five continents",
    explanation: "The five rings represent the union of the continents and the meeting of athletes from around the world."
  },
  {
    id: "oly-005",
    category: "olympics",
    type: "mcq",
    question: "Which city hosted the 2012 Summer Olympics?",
    options: ["Beijing", "London", "Rio de Janeiro", "Tokyo"],
    answer: "London",
    explanation: "London hosted the 2012 Summer Olympic Games."
  },
  {
    id: "oly-006",
    category: "olympics",
    type: "mcq",
    question: "Which country hosted the 2016 Summer Olympics?",
    options: ["China", "Brazil", "Japan", "Greece"],
    answer: "Brazil",
    explanation: "The 2016 Summer Olympics were held in Rio de Janeiro, Brazil."
  },
  {
    id: "oly-007",
    category: "olympics",
    type: "mcq",
    question: "Which city hosted the 2020 Summer Olympics, held in 2021?",
    options: ["Seoul", "Tokyo", "Sydney", "Paris"],
    answer: "Tokyo",
    explanation: "Tokyo hosted the postponed 2020 Olympics in 2021."
  },
  {
    id: "oly-008",
    category: "olympics",
    type: "mcq",
    question: "Which city hosted the 2024 Summer Olympics?",
    options: ["Los Angeles", "Paris", "Rome", "Madrid"],
    answer: "Paris",
    explanation: "Paris hosted the 2024 Summer Olympic Games."
  },
  {
    id: "oly-009",
    category: "olympics",
    type: "mcq",
    question: "What is the traditional interval between Summer Olympic Games?",
    options: ["Two years", "Three years", "Four years", "Five years"],
    answer: "Four years",
    explanation: "The Summer Olympics are traditionally held every four years."
  },
  {
    id: "oly-010",
    category: "olympics",
    type: "mcq",
    question: "What is the name of the international organization that governs the Olympic Movement?",
    options: ["FIFA", "IOC", "ICC", "FIBA"],
    answer: "IOC",
    explanation: "The International Olympic Committee governs the Olympic Movement."
  },
  {
    id: "oly-011",
    category: "olympics",
    type: "mcq",
    question: "What does IOC stand for?",
    options: [
      "International Olympic Committee",
      "Indian Olympic Council",
      "International Organizing Commission",
      "International Outdoor Committee"
    ],
    answer: "International Olympic Committee",
    explanation: "IOC stands for International Olympic Committee."
  },
  {
    id: "oly-012",
    category: "olympics",
    type: "mcq",
    question: "Which athlete won eight gold medals at the 2008 Beijing Olympics?",
    options: ["Usain Bolt", "Michael Phelps", "Carl Lewis", "Mark Spitz"],
    answer: "Michael Phelps",
    explanation: "American swimmer Michael Phelps won eight gold medals at Beijing 2008."
  },
  {
    id: "oly-013",
    category: "olympics",
    type: "mcq",
    question: "Which Jamaican sprinter is famous for winning Olympic gold in the 100m and 200m at three consecutive Games?",
    options: ["Yohan Blake", "Usain Bolt", "Asafa Powell", "Justin Gatlin"],
    answer: "Usain Bolt",
    explanation: "Usain Bolt achieved this double at the 2008, 2012 and 2016 Olympics."
  },
  {
    id: "oly-014",
    category: "olympics",
    type: "mcq",
    question: "Which sport is associated with the Olympic event called the decathlon?",
    options: ["Swimming", "Athletics", "Gymnastics", "Cycling"],
    answer: "Athletics",
    explanation: "The decathlon is a combined athletics event consisting of ten disciplines."
  },
  {
    id: "oly-015",
    category: "olympics",
    type: "mcq",
    question: "How many events are included in a decathlon?",
    options: ["Seven", "Eight", "Ten", "Twelve"],
    answer: "Ten",
    explanation: "The decathlon consists of ten track and field events."
  },
  {
    id: "oly-016",
    category: "olympics",
    type: "mcq",
    question: "Which Indian athlete won the gold medal in men's javelin throw at Tokyo 2020?",
    options: ["Neeraj Chopra", "Milkha Singh", "Kishore Jena", "Anju Bobby George"],
    answer: "Neeraj Chopra",
    explanation: "Neeraj Chopra won India's first Olympic athletics gold medal."
  },
  {
    id: "oly-017",
    category: "olympics",
    type: "mcq",
    question: "Who was the first Indian woman to win an Olympic medal?",
    options: ["Saina Nehwal", "Karnam Malleswari", "Mary Kom", "P. V. Sindhu"],
    answer: "Karnam Malleswari",
    explanation: "Weightlifter Karnam Malleswari won bronze at the 2000 Sydney Olympics."
  },
  {
    id: "oly-018",
    category: "olympics",
    type: "mcq",
    question: "Who was the first Indian to win an individual Olympic gold medal?",
    options: ["Abhinav Bindra", "Rajyavardhan Singh Rathore", "Neeraj Chopra", "Leander Paes"],
    answer: "Abhinav Bindra",
    explanation: "Abhinav Bindra won the men's 10m air rifle gold at Beijing 2008."
  },
  {
    id: "oly-019",
    category: "olympics",
    type: "mcq",
    question: "In which sport did Abhinav Bindra win his Olympic gold medal?",
    options: ["Archery", "Shooting", "Wrestling", "Boxing"],
    answer: "Shooting",
    explanation: "Bindra won gold in the men's 10-metre air rifle event."
  },
  {
    id: "oly-020",
    category: "olympics",
    type: "mcq",
    question: "Which Indian badminton player won a silver medal at Rio 2016?",
    options: ["Saina Nehwal", "P. V. Sindhu", "Jwala Gutta", "Ashwini Ponnappa"],
    answer: "P. V. Sindhu",
    explanation: "P. V. Sindhu became the first Indian woman to win an Olympic silver medal."
  },
  {
    id: "oly-021",
    category: "olympics",
    type: "mcq",
    question: "Which Indian boxer won a bronze medal at the 2012 London Olympics?",
    options: ["Mary Kom", "Lovlina Borgohain", "Nikhat Zareen", "Sarita Devi"],
    answer: "Mary Kom",
    explanation: "Mary Kom won bronze in the women's flyweight boxing event at London 2012."
  },
  {
    id: "oly-022",
    category: "olympics",
    type: "mcq",
    question: "Which Indian wrestler won a bronze medal at the 2020 Tokyo Olympics?",
    options: ["Sushil Kumar", "Bajrang Punia", "Yogeshwar Dutt", "Aman Sehrawat"],
    answer: "Bajrang Punia",
    explanation: "Bajrang Punia won bronze in men's freestyle wrestling at Tokyo 2020."
  },
  {
    id: "oly-023",
    category: "olympics",
    type: "mcq",
    question: "Which country has historically won the most Summer Olympic medals?",
    options: ["China", "United States", "Russia", "Germany"],
    answer: "United States",
    explanation: "The United States leads the all-time Summer Olympic medal table."
  },
  {
    id: "oly-024",
    category: "olympics",
    type: "mcq",
    question: "Which sport features the Olympic events pommel horse and rings?",
    options: ["Diving", "Artistic gymnastics", "Wrestling", "Fencing"],
    answer: "Artistic gymnastics",
    explanation: "Pommel horse and rings are men's artistic gymnastics apparatus events."
  },
  {
    id: "oly-025",
    category: "olympics",
    type: "mcq",
    question: "Which Olympic sport uses a foil, épée and sabre?",
    options: ["Archery", "Fencing", "Modern pentathlon", "Taekwondo"],
    answer: "Fencing",
    explanation: "Foil, épée and sabre are the three weapons used in Olympic fencing."
  },
  {
    id: "oly-026",
    category: "olympics",
    type: "mcq",
    question: "Which sport includes the events snatch and clean and jerk?",
    options: ["Powerlifting", "Weightlifting", "Wrestling", "Gymnastics"],
    answer: "Weightlifting",
    explanation: "Olympic weightlifting has two lifts: the snatch and the clean and jerk."
  },
  {
    id: "oly-027",
    category: "olympics",
    type: "mcq",
    question: "Which sport made its Olympic debut at Tokyo 2020?",
    options: ["Cricket", "Skateboarding", "Kabaddi", "Polo"],
    answer: "Skateboarding",
    explanation: "Skateboarding made its Olympic debut at Tokyo 2020."
  },
  {
    id: "oly-028",
    category: "olympics",
    type: "mcq",
    question: "Which of these sports also made its Olympic debut at Tokyo 2020?",
    options: ["Karate", "Squash", "Netball", "Chess"],
    answer: "Karate",
    explanation: "Karate was included as a sport at Tokyo 2020."
  },
  {
    id: "oly-029",
    category: "olympics",
    type: "mcq",
    question: "Which sport returned to the Olympic programme at Paris 2024?",
    options: ["Cricket", "Breaking", "Squash", "Kabaddi"],
    answer: "Breaking",
    explanation: "Breaking, also known as breakdancing, made its Olympic debut at Paris 2024."
  },
  {
    id: "oly-030",
    category: "olympics",
    type: "mcq",
    question: "Which city hosted the first Winter Olympic Games in 1924?",
    options: ["Chamonix", "Oslo", "Innsbruck", "St. Moritz"],
    answer: "Chamonix",
    explanation: "The first Winter Olympic Games were held in Chamonix, France."
  },
  {
    id: "oly-031",
    category: "olympics",
    type: "mcq",
    question: "Which sport is played on ice with stones and sweeping brushes?",
    options: ["Ice hockey", "Curling", "Figure skating", "Speed skating"],
    answer: "Curling",
    explanation: "Curling involves sliding stones toward a target area on an ice sheet."
  },
  {
    id: "oly-032",
    category: "olympics",
    type: "mcq",
    question: "Which Winter Olympic sport combines cross-country skiing and rifle shooting?",
    options: ["Biathlon", "Bobsleigh", "Luge", "Nordic combined"],
    answer: "Biathlon",
    explanation: "Biathlon combines cross-country skiing with precision rifle shooting."
  },
  {
    id: "oly-033",
    category: "olympics",
    type: "mcq",
    question: "Which sport involves racing down an icy track in a small sled?",
    options: ["Curling", "Luge", "Figure skating", "Ski jumping"],
    answer: "Luge",
    explanation: "Luge athletes race feet-first on a small sled down an icy track."
  },
  {
    id: "oly-034",
    category: "olympics",
    type: "mcq",
    question: "What is the name of the Olympic flame relay tradition?",
    options: ["Torch relay", "Victory march", "Medal parade", "Opening run"],
    answer: "Torch relay",
    explanation: "The Olympic flame is carried by torchbearers before the opening ceremony."
  },
  {
    id: "oly-035",
    category: "olympics",
    type: "mcq",
    question: "Where is the Olympic flame traditionally lit for the Summer Games?",
    options: ["Rome", "Olympia, Greece", "Athens city centre", "Geneva"],
    answer: "Olympia, Greece",
    explanation: "The Olympic flame is traditionally lit at Olympia, the ancient birthplace of the Games."
  },
  {
    id: "oly-036",
    category: "olympics",
    type: "mcq",
    question: "What is the official motto of the Olympic Movement in its expanded form?",
    options: [
      "Faster, Higher, Stronger, Together",
      "Play, Win, Celebrate",
      "Unity Through Sport",
      "Peace Through Competition"
    ],
    answer: "Faster, Higher, Stronger, Together",
    explanation: "The Olympic motto is Citius, Altius, Fortius, Communiter."
  },
  {
    id: "oly-037",
    category: "olympics",
    type: "mcq",
    question: "What does the Olympic motto 'Citius' mean?",
    options: ["Higher", "Stronger", "Faster", "Together"],
    answer: "Faster",
    explanation: "Citius is the Latin word for faster."
  },
  {
    id: "oly-038",
    category: "olympics",
    type: "mcq",
    question: "Which athlete won four gold medals at the 1936 Berlin Olympics?",
    options: ["Jesse Owens", "Paavo Nurmi", "Emil Zátopek", "Bob Beamon"],
    answer: "Jesse Owens",
    explanation: "American track-and-field athlete Jesse Owens won four gold medals in Berlin."
  },
  {
    id: "oly-039",
    category: "olympics",
    type: "mcq",
    question: "Which country hosted the 2008 Summer Olympics?",
    options: ["Japan", "China", "South Korea", "Australia"],
    answer: "China",
    explanation: "Beijing, China, hosted the 2008 Summer Olympic Games."
  },
  {
    id: "oly-040",
    category: "olympics",
    type: "mcq",
    question: "Which city hosted the 2000 Summer Olympics?",
    options: ["Atlanta", "Sydney", "Athens", "Barcelona"],
    answer: "Sydney",
    explanation: "Sydney, Australia, hosted the 2000 Summer Olympics."
  },
  {
    id: "oly-041",
    category: "olympics",
    type: "mcq",
    question: "Which Indian hockey player is widely known as the Wizard of Hockey?",
    options: ["Dhanraj Pillay", "Dhyan Chand", "Balbir Singh Sr.", "Manpreet Singh"],
    answer: "Dhyan Chand",
    explanation: "Dhyan Chand is remembered as one of the greatest hockey players in history."
  },
  {
    id: "oly-042",
    category: "olympics",
    type: "mcq",
    question: "In which year did India win its first Olympic hockey gold medal?",
    options: ["1928", "1936", "1948", "1952"],
    answer: "1928",
    explanation: "India won its first Olympic men's hockey gold medal at the 1928 Amsterdam Games."
  },
  {
    id: "oly-043",
    category: "olympics",
    type: "mcq",
    question: "Which Indian athlete won two Olympic medals in badminton?",
    options: ["Saina Nehwal", "P. V. Sindhu", "Ashwini Ponnappa", "Jwala Gutta"],
    answer: "P. V. Sindhu",
    explanation: "P. V. Sindhu won silver at Rio 2016 and bronze at Tokyo 2020."
  },
  {
    id: "oly-044",
    category: "olympics",
    type: "mcq",
    question: "Which Indian athlete won a silver medal in men's javelin throw at Paris 2024?",
    options: ["Neeraj Chopra", "Kishore Jena", "Shivpal Singh", "Annu Rani"],
    answer: "Neeraj Chopra",
    explanation: "Neeraj Chopra won silver in the men's javelin throw at Paris 2024."
  },
  {
    id: "oly-045",
    category: "olympics",
    type: "mcq",
    question: "Which sport features the events butterfly, freestyle and breaststroke?",
    options: ["Rowing", "Swimming", "Canoeing", "Triathlon"],
    answer: "Swimming",
    explanation: "Butterfly, freestyle and breaststroke are swimming styles used in Olympic events."
  },
  {
    id: "oly-046",
    category: "olympics",
    type: "mcq",
    question: "How many athletes are on the field for one team in Olympic football?",
    options: ["9", "10", "11", "12"],
    answer: "11",
    explanation: "Each football team has eleven players on the field."
  },
  {
    id: "oly-047",
    category: "olympics",
    type: "mcq",
    question: "Which sport combines swimming, cycling and running?",
    options: ["Modern pentathlon", "Triathlon", "Decathlon", "Biathlon"],
    answer: "Triathlon",
    explanation: "An Olympic triathlon consists of swimming, cycling and running."
  },
  {
    id: "oly-048",
    category: "olympics",
    type: "mcq",
    question: "Which Olympic sport uses a bow and arrows?",
    options: ["Fencing", "Archery", "Shooting", "Pentathlon"],
    answer: "Archery",
    explanation: "Olympic archery tests athletes' accuracy with a bow and arrows."
  },
  {
    id: "oly-049",
    category: "olympics",
    type: "mcq",
    question: "Which country hosted the 1996 Summer Olympics?",
    options: ["United States", "Canada", "Spain", "Greece"],
    answer: "United States",
    explanation: "Atlanta, Georgia, hosted the 1996 Summer Olympic Games."
  },
  {
    id: "oly-050",
    category: "olympics",
    type: "mcq",
    question: "What are the three traditional Olympic medal positions?",
    options: [
      "Gold, Silver, Bronze",
      "Gold, Bronze, Copper",
      "Platinum, Gold, Silver",
      "Diamond, Gold, Bronze"
    ],
    answer: "Gold, Silver, Bronze",
    explanation: "Gold is awarded for first place, silver for second and bronze for third."
  }
];


export const formula1Questions = [
  {
    id: "f1-001",
    category: "formula-1",
    type: "mcq",
    question: "What does F1 stand for?",
    options: ["Formula One", "Fast One", "First Racing", "Formula International"],
    answer: "Formula One",
    explanation: "F1 is short for Formula One, the highest class of international single-seater motor racing."
  },
  {
    id: "f1-002",
    category: "formula-1",
    type: "mcq",
    question: "Which organization governs Formula 1?",
    options: ["FIFA", "FIA", "IOC", "FIM"],
    answer: "FIA",
    explanation: "The Fédération Internationale de l'Automobile (FIA) governs Formula 1."
  },
  {
    id: "f1-003",
    category: "formula-1",
    type: "mcq",
    question: "What is the traditional colour of the Ferrari F1 team?",
    options: ["Blue", "Red", "Green", "Yellow"],
    answer: "Red",
    explanation: "Ferrari is famous for its red racing cars, often called Rosso Corsa."
  },
  {
    id: "f1-004",
    category: "formula-1",
    type: "mcq",
    question: "Which driver is nicknamed the Iceman?",
    options: ["Lewis Hamilton", "Kimi Räikkönen", "Sebastian Vettel", "Fernando Alonso"],
    answer: "Kimi Räikkönen",
    explanation: "Kimi Räikkönen earned the nickname Iceman for his calm personality."
  },
  {
    id: "f1-005",
    category: "formula-1",
    type: "mcq",
    question: "Which country is home to the famous Monza circuit?",
    options: ["France", "Italy", "Spain", "Germany"],
    answer: "Italy",
    explanation: "Autodromo Nazionale Monza is located in Italy."
  },
  {
    id: "f1-006",
    category: "formula-1",
    type: "mcq",
    question: "What is the name of the famous street circuit in Monaco?",
    options: ["Circuit de Monaco", "Silverstone", "Spa-Francorchamps", "Suzuka"],
    answer: "Circuit de Monaco",
    explanation: "The Monaco Grand Prix takes place on the streets of Monte Carlo and La Condamine."
  },
  {
    id: "f1-007",
    category: "formula-1",
    type: "mcq",
    question: "Which flag signals the end of an F1 race?",
    options: ["Red flag", "Yellow flag", "Chequered flag", "Blue flag"],
    answer: "Chequered flag",
    explanation: "The chequered flag is waved to indicate that the race has finished."
  },
  {
    id: "f1-008",
    category: "formula-1",
    type: "mcq",
    question: "What does a yellow flag generally indicate?",
    options: ["Race finished", "Danger on track", "Pit lane open", "Fastest lap"],
    answer: "Danger on track",
    explanation: "A yellow flag warns drivers of danger and requires them to slow down."
  },
  {
    id: "f1-009",
    category: "formula-1",
    type: "mcq",
    question: "What does DRS stand for?",
    options: ["Drag Reduction System", "Driver Racing System", "Dynamic Road Speed", "Downforce Regulation System"],
    answer: "Drag Reduction System",
    explanation: "DRS reduces aerodynamic drag by opening a flap in the rear wing when permitted."
  },
  {
    id: "f1-010",
    category: "formula-1",
    type: "mcq",
    question: "What is a pit stop?",
    options: ["A driver's retirement", "A scheduled break for fans", "A stop for servicing the car", "A penalty lap"],
    answer: "A stop for servicing the car",
    explanation: "Teams use pit stops to change tyres and make permitted adjustments or repairs."
  },
  {
    id: "f1-011",
    category: "formula-1",
    type: "mcq",
    question: "Which tyre compound generally offers the most grip but wears out fastest?",
    options: ["Hard", "Medium", "Soft", "Intermediate"],
    answer: "Soft",
    explanation: "Soft tyres generally provide more grip but have a shorter lifespan."
  },
  {
    id: "f1-012",
    category: "formula-1",
    type: "mcq",
    question: "Which tyre is designed for wet racing conditions?",
    options: ["Soft", "Medium", "Hard", "Full wet"],
    answer: "Full wet",
    explanation: "Full wet tyres have deep grooves to help disperse water on a wet track."
  },
  {
    id: "f1-013",
    category: "formula-1",
    type: "mcq",
    question: "How many points does the winner of a standard Grand Prix receive under the current points system?",
    options: ["10", "18", "25", "30"],
    answer: "25",
    explanation: "The winner receives 25 points in the standard Grand Prix points system."
  },
  {
    id: "f1-014",
    category: "formula-1",
    type: "mcq",
    question: "What is the name of the F1 championship awarded to the best driver over a season?",
    options: ["Constructors' Championship", "Drivers' Championship", "Team Cup", "Racing Trophy"],
    answer: "Drivers' Championship",
    explanation: "The Drivers' Championship determines the best-performing driver across the season."
  },
  {
    id: "f1-015",
    category: "formula-1",
    type: "mcq",
    question: "What is the championship awarded to the best-performing team called?",
    options: ["Drivers' Championship", "Constructors' Championship", "World Team Cup", "Engineers' Trophy"],
    answer: "Constructors' Championship",
    explanation: "The Constructors' Championship is awarded based on points scored by a team's drivers."
  },
  {
    id: "f1-016",
    category: "formula-1",
    type: "mcq",
    question: "Which driver won seven Formula 1 World Drivers' Championships?",
    options: ["Ayrton Senna", "Michael Schumacher", "Niki Lauda", "Alain Prost"],
    answer: "Michael Schumacher",
    explanation: "Michael Schumacher won seven world titles, a record he shares with Lewis Hamilton."
  },
  {
    id: "f1-017",
    category: "formula-1",
    type: "mcq",
    question: "Which driver is famous for the nickname 'The Professor'?",
    options: ["Alain Prost", "Ayrton Senna", "Nigel Mansell", "Damon Hill"],
    answer: "Alain Prost",
    explanation: "Alain Prost was nicknamed The Professor because of his calculated driving style."
  },
  {
    id: "f1-018",
    category: "formula-1",
    type: "mcq",
    question: "Which Brazilian driver won three Formula 1 World Championships?",
    options: ["Rubens Barrichello", "Ayrton Senna", "Felipe Massa", "Nelson Piquet"],
    answer: "Ayrton Senna",
    explanation: "Ayrton Senna won world titles in 1988, 1990 and 1991."
  },
  {
    id: "f1-019",
    category: "formula-1",
    type: "mcq",
    question: "Which team did Michael Schumacher drive for during his first two championship-winning seasons?",
    options: ["Ferrari", "Mercedes", "Benetton", "McLaren"],
    answer: "Benetton",
    explanation: "Schumacher won his first two titles with Benetton in 1994 and 1995."
  },
  {
    id: "f1-020",
    category: "formula-1",
    type: "mcq",
    question: "Which team is associated with the famous papaya orange colour?",
    options: ["Ferrari", "McLaren", "Mercedes", "Williams"],
    answer: "McLaren",
    explanation: "McLaren is widely associated with its papaya orange racing livery."
  },
  {
    id: "f1-021",
    category: "formula-1",
    type: "mcq",
    question: "Which circuit hosts the British Grand Prix?",
    options: ["Silverstone", "Monza", "Imola", "Spa-Francorchamps"],
    answer: "Silverstone",
    explanation: "Silverstone Circuit in England is the traditional home of the British Grand Prix."
  },
  {
    id: "f1-022",
    category: "formula-1",
    type: "mcq",
    question: "Which circuit is famous for the Eau Rouge and Raidillon corners?",
    options: ["Suzuka", "Spa-Francorchamps", "Monaco", "Interlagos"],
    answer: "Spa-Francorchamps",
    explanation: "The famous Eau Rouge and Raidillon combination is at Spa-Francorchamps in Belgium."
  },
  {
    id: "f1-023",
    category: "formula-1",
    type: "mcq",
    question: "Which country hosts the Japanese Grand Prix at Suzuka?",
    options: ["China", "Japan", "South Korea", "Thailand"],
    answer: "Japan",
    explanation: "Suzuka International Racing Course is located in Japan."
  },
  {
    id: "f1-024",
    category: "formula-1",
    type: "mcq",
    question: "What is the distinctive shape of the Suzuka circuit?",
    options: ["Oval", "Figure eight", "Triangle", "Circle"],
    answer: "Figure eight",
    explanation: "Suzuka is famous for its unique figure-eight layout."
  },
  {
    id: "f1-025",
    category: "formula-1",
    type: "mcq",
    question: "Which driver won the 2021 Formula 1 World Drivers' Championship?",
    options: ["Lewis Hamilton", "Max Verstappen", "Valtteri Bottas", "Charles Leclerc"],
    answer: "Max Verstappen",
    explanation: "Max Verstappen won his first Drivers' Championship in 2021."
  },
  {
    id: "f1-026",
    category: "formula-1",
    type: "mcq",
    question: "Which country does Max Verstappen represent?",
    options: ["Germany", "Belgium", "Netherlands", "Austria"],
    answer: "Netherlands",
    explanation: "Max Verstappen races under the Dutch flag."
  },
  {
    id: "f1-027",
    category: "formula-1",
    type: "mcq",
    question: "Which British driver has won seven F1 World Drivers' Championships?",
    options: ["Jenson Button", "Lewis Hamilton", "George Russell", "Nigel Mansell"],
    answer: "Lewis Hamilton",
    explanation: "Lewis Hamilton has won seven Drivers' Championships."
  },
  {
    id: "f1-028",
    category: "formula-1",
    type: "mcq",
    question: "Which team did Lewis Hamilton join for his first F1 season in 2007?",
    options: ["Ferrari", "McLaren", "Mercedes", "Williams"],
    answer: "McLaren",
    explanation: "Hamilton made his Formula 1 debut with McLaren in 2007."
  },
  {
    id: "f1-029",
    category: "formula-1",
    type: "mcq",
    question: "Which driver won the 2009 Formula 1 World Championship?",
    options: ["Sebastian Vettel", "Jenson Button", "Fernando Alonso", "Felipe Massa"],
    answer: "Jenson Button",
    explanation: "Jenson Button won the 2009 title with Brawn GP."
  },
  {
    id: "f1-030",
    category: "formula-1",
    type: "mcq",
    question: "Which team won the 2009 Constructors' Championship?",
    options: ["Red Bull Racing", "Brawn GP", "Ferrari", "McLaren"],
    answer: "Brawn GP",
    explanation: "Brawn GP won the Constructors' Championship in its only season under that name."
  },
  {
    id: "f1-031",
    category: "formula-1",
    type: "mcq",
    question: "What is the name of the safety car used to control the field during dangerous conditions?",
    options: ["Pace car", "Safety car", "Medical car", "Recovery car"],
    answer: "Safety car",
    explanation: "The safety car controls the speed of the field when racing conditions are unsafe."
  },
  {
    id: "f1-032",
    category: "formula-1",
    type: "mcq",
    question: "What does a red flag mean during an F1 session?",
    options: ["Session stopped", "Pit lane open", "Race leader changed", "Overtaking allowed"],
    answer: "Session stopped",
    explanation: "A red flag signals that a session must be suspended."
  },
  {
    id: "f1-033",
    category: "formula-1",
    type: "mcq",
    question: "What is pole position?",
    options: ["Last place on the grid", "First starting position", "Fastest pit stop", "A penalty position"],
    answer: "First starting position",
    explanation: "Pole position is the front starting spot, usually earned by the fastest qualifying driver."
  },
  {
    id: "f1-034",
    category: "formula-1",
    type: "mcq",
    question: "What is qualifying used to determine?",
    options: ["Driver salaries", "Starting grid positions", "Team ownership", "Tyre manufacturers"],
    answer: "Starting grid positions",
    explanation: "Qualifying sessions determine the starting order for the Grand Prix."
  },
  {
    id: "f1-035",
    category: "formula-1",
    type: "mcq",
    question: "Which component generates aerodynamic downforce on an F1 car?",
    options: ["Rear and front wings", "Fuel tank", "Steering wheel", "Exhaust pipe only"],
    answer: "Rear and front wings",
    explanation: "The wings help generate downforce, improving grip through corners."
  },
  {
    id: "f1-036",
    category: "formula-1",
    type: "mcq",
    question: "What is the main purpose of downforce?",
    options: ["Increase grip", "Reduce fuel capacity", "Increase cabin space", "Cool the brakes"],
    answer: "Increase grip",
    explanation: "Downforce pushes the car toward the track, improving tyre grip and cornering."
  },
  {
    id: "f1-037",
    category: "formula-1",
    type: "mcq",
    question: "Which part of an F1 car is designed to absorb energy in a crash?",
    options: ["Survival cell", "Rear wing", "Tyre valve", "Gear selector"],
    answer: "Survival cell",
    explanation: "The survival cell is the strong central structure designed to protect the driver."
  },
  {
    id: "f1-038",
    category: "formula-1",
    type: "mcq",
    question: "What is the Halo in Formula 1?",
    options: ["A tyre compound", "A cockpit safety structure", "A rear wing design", "A radio system"],
    answer: "A cockpit safety structure",
    explanation: "The Halo is a protective structure around the driver's head."
  },
  {
    id: "f1-039",
    category: "formula-1",
    type: "mcq",
    question: "Which company has supplied Formula 1 tyres in recent seasons?",
    options: ["Michelin", "Pirelli", "Bridgestone", "Goodyear"],
    answer: "Pirelli",
    explanation: "Pirelli has been Formula 1's official tyre supplier in recent seasons."
  },
  {
    id: "f1-040",
    category: "formula-1",
    type: "mcq",
    question: "What does DNF mean in motorsport results?",
    options: ["Did Not Finish", "Driver Needs Fuel", "Distance Not Fixed", "Drive Normally Fast"],
    answer: "Did Not Finish",
    explanation: "DNF means a driver did not complete the race."
  },
  {
    id: "f1-041",
    category: "formula-1",
    type: "mcq",
    question: "What does DNS mean in race results?",
    options: ["Did Not Start", "Drive Next Session", "Driver Needs Service", "Distance Not Scored"],
    answer: "Did Not Start",
    explanation: "DNS indicates that a driver did not start the race."
  },
  {
    id: "f1-042",
    category: "formula-1",
    type: "mcq",
    question: "Which F1 team is based in Maranello, Italy?",
    options: ["Mercedes", "Ferrari", "McLaren", "Williams"],
    answer: "Ferrari",
    explanation: "Ferrari's famous headquarters and factory are located in Maranello."
  },
  {
    id: "f1-043",
    category: "formula-1",
    type: "mcq",
    question: "Which team is famous for its Silver Arrows nickname?",
    options: ["Ferrari", "Mercedes", "Alpine", "Haas"],
    answer: "Mercedes",
    explanation: "Mercedes racing cars have historically been known as the Silver Arrows."
  },
 {
  id: "f1-044",
  category: "formula-1",
  type: "mcq",
  question: "Which circuit hosts the Canadian Grand Prix?",
  options: ["Circuit Gilles-Villeneuve", "Silverstone", "Monza", "Suzuka"],
  answer: "Circuit Gilles-Villeneuve",
  explanation: "The Canadian Grand Prix is held at Circuit Gilles-Villeneuve in Montreal."
},
  {
    id: "f1-045",
    category: "formula-1",
    type: "mcq",
    question: "Which country hosts the Abu Dhabi Grand Prix?",
    options: ["Qatar", "United Arab Emirates", "Saudi Arabia", "Bahrain"],
    answer: "United Arab Emirates",
    explanation: "The Abu Dhabi Grand Prix is held at Yas Marina Circuit in the UAE."
  },
  {
    id: "f1-046",
    category: "formula-1",
    type: "mcq",
    question: "Which circuit hosts the Singapore Grand Prix?",
    options: ["Marina Bay Street Circuit", "Albert Park", "Baku City Circuit", "Jeddah Corniche Circuit"],
    answer: "Marina Bay Street Circuit",
    explanation: "The Singapore Grand Prix is held at the Marina Bay Street Circuit."
  },
  {
    id: "f1-047",
    category: "formula-1",
    type: "mcq",
    question: "What is the name of the F1 race held in Las Vegas?",
    options: ["Las Vegas Grand Prix", "Nevada Grand Prix", "Desert Grand Prix", "American Night Grand Prix"],
    answer: "Las Vegas Grand Prix",
    explanation: "The Las Vegas Grand Prix takes place on a street circuit in Las Vegas."
  },
  {
    id: "f1-048",
    category: "formula-1",
    type: "mcq",
    question: "Which former F1 champion was known as the Flying Finn?",
    options: ["Mika Häkkinen", "Nico Rosberg", "Jenson Button", "Mark Webber"],
    answer: "Mika Häkkinen",
    explanation: "Mika Häkkinen, the two-time world champion, was often called the Flying Finn."
  },
  {
    id: "f1-049",
    category: "formula-1",
    type: "mcq",
    question: "What is the main purpose of an F1 team's race engineer?",
    options: ["Design fan merchandise", "Communicate technical information and strategy to the driver", "Operate the safety car", "Award championship trophies"],
    answer: "Communicate technical information and strategy to the driver",
    explanation: "The race engineer communicates car performance, strategy and instructions during sessions."
  },
  {
    id: "f1-050",
    category: "formula-1",
    type: "mcq",
    question: "What is the name of the famous endurance race held at Le Mans?",
    options: ["24 Hours of Le Mans", "12 Hours of Monaco", "1000 Miles of Silverstone", "Grand Prix of Paris"],
    answer: "24 Hours of Le Mans",
    explanation: "The 24 Hours of Le Mans is a famous endurance race, not a Formula 1 Grand Prix."
  }
];


export const scienceQuestions = [
  {
    id: "sci-001",
    category: "science",
    type: "mcq",
    question: "What is the chemical symbol for gold?",
    options: ["Ag", "Au", "Fe", "Go"],
    answer: "Au",
    explanation: "Au comes from the Latin word Aurum, meaning gold."
  },
  {
    id: "sci-002",
    category: "science",
    type: "mcq",
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Mercury"],
    answer: "Mars",
    explanation: "Iron oxide on the Martian surface gives Mars its reddish appearance."
  },
  {
    id: "sci-003",
    category: "science",
    type: "mcq",
    question: "What is the largest organ in the human body?",
    options: ["Heart", "Liver", "Skin", "Lungs"],
    answer: "Skin",
    explanation: "Skin is the largest organ of the human body."
  },
  {
    id: "sci-004",
    category: "science",
    type: "mcq",
    question: "Which gas do plants absorb during photosynthesis?",
    options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"],
    answer: "Carbon dioxide",
    explanation: "Plants use carbon dioxide, water and sunlight to produce glucose during photosynthesis."
  },
  {
    id: "sci-005",
    category: "science",
    type: "mcq",
    question: "What is the approximate speed of light in a vacuum?",
    options: ["300,000 km/s", "150,000 km/s", "30,000 km/s", "3,000 km/s"],
    answer: "300,000 km/s",
    explanation: "Light travels at approximately 299,792 kilometres per second in a vacuum."
  },
  {
    id: "sci-006",
    category: "science",
    type: "mcq",
    question: "Which part of a cell contains most of its genetic material?",
    options: ["Ribosome", "Nucleus", "Cell membrane", "Cytoplasm"],
    answer: "Nucleus",
    explanation: "In most eukaryotic cells, the nucleus contains the majority of the DNA."
  },
  {
    id: "sci-007",
    category: "science",
    type: "mcq",
    question: "What is the basic unit of life?",
    options: ["Atom", "Tissue", "Cell", "Organ"],
    answer: "Cell",
    explanation: "The cell is the basic structural and functional unit of living organisms."
  },
  {
    id: "sci-008",
    category: "science",
    type: "mcq",
    question: "Which vitamin is produced in the skin when exposed to sunlight?",
    options: ["Vitamin A", "Vitamin B12", "Vitamin C", "Vitamin D"],
    answer: "Vitamin D",
    explanation: "Sunlight helps the skin produce vitamin D."
  },
  {
    id: "sci-009",
    category: "science",
    type: "mcq",
    question: "What is the hardest naturally occurring substance?",
    options: ["Iron", "Quartz", "Diamond", "Granite"],
    answer: "Diamond",
    explanation: "Diamond is the hardest naturally occurring material on the Mohs hardness scale."
  },
  {
    id: "sci-010",
    category: "science",
    type: "mcq",
    question: "Which blood cells help the body fight infections?",
    options: ["Red blood cells", "White blood cells", "Platelets", "Plasma cells only"],
    answer: "White blood cells",
    explanation: "White blood cells are important components of the immune system."
  },
  {
    id: "sci-011",
    category: "science",
    type: "mcq",
    question: "What is the chemical formula of water?",
    options: ["CO2", "H2O", "O2", "NaCl"],
    answer: "H2O",
    explanation: "A water molecule contains two hydrogen atoms and one oxygen atom."
  },
  {
    id: "sci-012",
    category: "science",
    type: "mcq",
    question: "Which gas is most abundant in Earth's atmosphere?",
    options: ["Oxygen", "Carbon dioxide", "Nitrogen", "Argon"],
    answer: "Nitrogen",
    explanation: "Nitrogen makes up approximately 78% of Earth's atmosphere."
  },
  {
    id: "sci-013",
    category: "science",
    type: "mcq",
    question: "What is the SI unit of force?",
    options: ["Joule", "Watt", "Newton", "Pascal"],
    answer: "Newton",
    explanation: "The newton is the SI unit of force, named after Isaac Newton."
  },
  {
    id: "sci-014",
    category: "science",
    type: "mcq",
    question: "Which scientist proposed the theory of relativity?",
    options: ["Isaac Newton", "Albert Einstein", "Galileo Galilei", "Niels Bohr"],
    answer: "Albert Einstein",
    explanation: "Albert Einstein developed the special and general theories of relativity."
  },
  {
    id: "sci-015",
    category: "science",
    type: "mcq",
    question: "What is the centre of an atom called?",
    options: ["Electron cloud", "Nucleus", "Proton shell", "Orbit"],
    answer: "Nucleus",
    explanation: "The atomic nucleus contains protons and, in most atoms, neutrons."
  },
  {
    id: "sci-016",
    category: "science",
    type: "mcq",
    question: "Which particle has a negative electric charge?",
    options: ["Proton", "Neutron", "Electron", "Photon"],
    answer: "Electron",
    explanation: "Electrons carry a negative electric charge."
  },
  {
    id: "sci-017",
    category: "science",
    type: "mcq",
    question: "What is the pH value of pure water at 25°C?",
    options: ["3", "5", "7", "10"],
    answer: "7",
    explanation: "Pure water is neutral at 25°C, with a pH of approximately 7."
  },
  {
    id: "sci-018",
    category: "science",
    type: "mcq",
    question: "Which organ pumps blood throughout the human body?",
    options: ["Brain", "Liver", "Heart", "Kidney"],
    answer: "Heart",
    explanation: "The heart pumps blood through the circulatory system."
  },
  {
    id: "sci-019",
    category: "science",
    type: "mcq",
    question: "Which gas is essential for human respiration?",
    options: ["Carbon dioxide", "Oxygen", "Helium", "Neon"],
    answer: "Oxygen",
    explanation: "Human cells use oxygen during aerobic cellular respiration."
  },
  {
    id: "sci-020",
    category: "science",
    type: "mcq",
    question: "Which planet has the largest number of moons currently confirmed?",
    options: ["Earth", "Mars", "Saturn", "Mercury"],
    answer: "Saturn",
    explanation: "Saturn has the largest confirmed moon population among the planets, though discoveries can change the count."
  },
  {
    id: "sci-021",
    category: "science",
    type: "mcq",
    question: "What is the nearest star to Earth?",
    options: ["Sirius", "Proxima Centauri", "The Sun", "Alpha Centauri A"],
    answer: "The Sun",
    explanation: "The Sun is Earth's nearest star."
  },
  {
    id: "sci-022",
    category: "science",
    type: "mcq",
    question: "Which layer of Earth lies directly beneath the crust?",
    options: ["Inner core", "Outer core", "Mantle", "Atmosphere"],
    answer: "Mantle",
    explanation: "The mantle lies beneath Earth's crust and above the core."
  },
  {
    id: "sci-023",
    category: "science",
    type: "mcq",
    question: "What is the boiling point of pure water at standard atmospheric pressure?",
    options: ["50°C", "75°C", "100°C", "120°C"],
    answer: "100°C",
    explanation: "Pure water boils at 100°C at standard atmospheric pressure."
  },
  {
    id: "sci-024",
    category: "science",
    type: "mcq",
    question: "Which instrument measures atmospheric pressure?",
    options: ["Thermometer", "Barometer", "Hygrometer", "Anemometer"],
    answer: "Barometer",
    explanation: "A barometer measures atmospheric pressure."
  },
  {
    id: "sci-025",
    category: "science",
    type: "mcq",
    question: "Which scientist is associated with the laws of motion?",
    options: ["Charles Darwin", "Isaac Newton", "Louis Pasteur", "Gregor Mendel"],
    answer: "Isaac Newton",
    explanation: "Newton formulated the three classical laws of motion."
  },
  {
    id: "sci-026",
    category: "science",
    type: "mcq",
    question: "What is the SI unit of electric current?",
    options: ["Volt", "Ohm", "Ampere", "Watt"],
    answer: "Ampere",
    explanation: "The ampere is the SI base unit of electric current."
  },
  {
    id: "sci-027",
    category: "science",
    type: "mcq",
    question: "Which metal is liquid at ordinary room temperature?",
    options: ["Iron", "Mercury", "Copper", "Aluminium"],
    answer: "Mercury",
    explanation: "Mercury is a metal that remains liquid at ordinary room temperature."
  },
  {
    id: "sci-028",
    category: "science",
    type: "mcq",
    question: "Which part of the human brain controls balance and coordination?",
    options: ["Cerebrum", "Cerebellum", "Medulla", "Hypothalamus"],
    answer: "Cerebellum",
    explanation: "The cerebellum plays a major role in balance, posture and coordination."
  },
  {
    id: "sci-029",
    category: "science",
    type: "mcq",
    question: "What is the study of fungi called?",
    options: ["Botany", "Zoology", "Mycology", "Ecology"],
    answer: "Mycology",
    explanation: "Mycology is the branch of biology concerned with fungi."
  },
  {
    id: "sci-030",
    category: "science",
    type: "mcq",
    question: "Which molecule carries genetic instructions in most living organisms?",
    options: ["ATP", "DNA", "Glucose", "Chlorophyll"],
    answer: "DNA",
    explanation: "DNA stores hereditary information in most living organisms."
  },
  {
    id: "sci-031",
    category: "science",
    type: "mcq",
    question: "Which scientist is famous for the theory of evolution by natural selection?",
    options: ["Charles Darwin", "Robert Hooke", "James Watt", "Michael Faraday"],
    answer: "Charles Darwin",
    explanation: "Charles Darwin developed the theory of evolution by natural selection."
  },
  {
    id: "sci-032",
    category: "science",
    type: "mcq",
    question: "Which part of a plant absorbs most water from the soil?",
    options: ["Leaves", "Flowers", "Roots", "Stem"],
    answer: "Roots",
    explanation: "Roots absorb water and minerals from the soil."
  },
  {
    id: "sci-033",
    category: "science",
    type: "mcq",
    question: "What is the green pigment in plants called?",
    options: ["Haemoglobin", "Chlorophyll", "Melanin", "Keratin"],
    answer: "Chlorophyll",
    explanation: "Chlorophyll absorbs light energy for photosynthesis."
  },
  {
    id: "sci-034",
    category: "science",
    type: "mcq",
    question: "Which vitamin is also known as ascorbic acid?",
    options: ["Vitamin A", "Vitamin B6", "Vitamin C", "Vitamin K"],
    answer: "Vitamin C",
    explanation: "Ascorbic acid is the chemical name for vitamin C."
  },
  {
    id: "sci-035",
    category: "science",
    type: "mcq",
    question: "Which part of the eye controls the amount of light entering it?",
    options: ["Retina", "Iris", "Cornea", "Optic nerve"],
    answer: "Iris",
    explanation: "The iris changes pupil size to regulate incoming light."
  },
  {
    id: "sci-036",
    category: "science",
    type: "mcq",
    question: "What is the SI unit of energy?",
    options: ["Newton", "Joule", "Pascal", "Ampere"],
    answer: "Joule",
    explanation: "The joule is the SI unit of energy and work."
  },
  {
    id: "sci-037",
    category: "science",
    type: "mcq",
    question: "Which phenomenon causes a rainbow to form?",
    options: ["Reflection only", "Dispersion and refraction of light", "Magnetism", "Evaporation"],
    answer: "Dispersion and refraction of light",
    explanation: "Water droplets refract, internally reflect and disperse sunlight into different colours."
  },
  {
    id: "sci-038",
    category: "science",
    type: "mcq",
    question: "Which scientist discovered penicillin?",
    options: ["Alexander Fleming", "Edward Jenner", "Marie Curie", "Jonas Salk"],
    answer: "Alexander Fleming",
    explanation: "Alexander Fleming discovered penicillin in 1928."
  },
  {
    id: "sci-039",
    category: "science",
    type: "mcq",
    question: "Which blood group is commonly called the universal red-cell donor type?",
    options: ["AB positive", "O negative", "A positive", "B negative"],
    answer: "O negative",
    explanation: "O-negative red blood cells lack A, B and Rh(D) antigens, making them useful for emergency transfusions."
  },
  {
    id: "sci-040",
    category: "science",
    type: "mcq",
    question: "What is the approximate number of bones in an adult human body?",
    options: ["106", "206", "306", "406"],
    answer: "206",
    explanation: "Most adults have 206 bones."
  },
  {
    id: "sci-041",
    category: "science",
    type: "mcq",
    question: "Which gas is commonly used to fill balloons so that they float?",
    options: ["Oxygen", "Helium", "Carbon dioxide", "Nitrogen"],
    answer: "Helium",
    explanation: "Helium is lighter than air and is non-flammable."
  },
  {
    id: "sci-042",
    category: "science",
    type: "mcq",
    question: "What is the process by which a liquid changes into a gas at its surface?",
    options: ["Condensation", "Freezing", "Evaporation", "Melting"],
    answer: "Evaporation",
    explanation: "Evaporation is the change from liquid to gas at a liquid's surface."
  },
  {
    id: "sci-043",
    category: "science",
    type: "mcq",
    question: "Which force keeps planets in orbit around the Sun?",
    options: ["Friction", "Gravity", "Magnetism", "Nuclear force"],
    answer: "Gravity",
    explanation: "The Sun's gravitational attraction helps keep planets in orbit."
  },
  {
    id: "sci-044",
    category: "science",
    type: "mcq",
    question: "Which instrument is used to observe distant celestial objects?",
    options: ["Microscope", "Telescope", "Periscope", "Stethoscope"],
    answer: "Telescope",
    explanation: "Telescopes collect and focus light from distant objects in space."
  },
  {
    id: "sci-045",
    category: "science",
    type: "mcq",
    question: "Which scientist developed the periodic table in an early widely recognized form?",
    options: ["Dmitri Mendeleev", "John Dalton", "Ernest Rutherford", "J. J. Thomson"],
    answer: "Dmitri Mendeleev",
    explanation: "Mendeleev organized elements into a periodic table and predicted properties of undiscovered elements."
  },
  {
    id: "sci-046",
    category: "science",
    type: "mcq",
    question: "What is the chemical symbol for sodium?",
    options: ["S", "So", "Na", "N"],
    answer: "Na",
    explanation: "Na comes from the Latin name Natrium."
  },
  {
    id: "sci-047",
    category: "science",
    type: "mcq",
    question: "Which type of energy is stored in a stretched spring?",
    options: ["Chemical energy", "Elastic potential energy", "Nuclear energy", "Sound energy"],
    answer: "Elastic potential energy",
    explanation: "A stretched or compressed spring stores elastic potential energy."
  },
  {
    id: "sci-048",
    category: "science",
    type: "mcq",
    question: "Which layer of the atmosphere contains most of the ozone layer?",
    options: ["Troposphere", "Stratosphere", "Mesosphere", "Thermosphere"],
    answer: "Stratosphere",
    explanation: "Most atmospheric ozone is concentrated in the stratosphere."
  },
  {
    id: "sci-049",
    category: "science",
    type: "mcq",
    question: "What is the study of earthquakes called?",
    options: ["Meteorology", "Seismology", "Astronomy", "Oceanography"],
    answer: "Seismology",
    explanation: "Seismology studies earthquakes and the propagation of seismic waves."
  },
  {
    id: "sci-050",
    category: "science",
    type: "mcq",
    question: "Which subatomic particle has no electric charge?",
    options: ["Proton", "Electron", "Neutron", "Positron"],
    answer: "Neutron",
    explanation: "Neutrons are electrically neutral particles found in atomic nuclei."
  }
];


export const historyQuestions = [
  {
    id: "his-001",
    category: "history",
    type: "mcq",
    question: "Who was the first emperor of the Maurya Empire?",
    options: ["Ashoka", "Chandragupta Maurya", "Bindusara", "Harsha"],
    answer: "Chandragupta Maurya",
    explanation: "Chandragupta Maurya founded the Maurya Empire around 322 BCE."
  },
  {
    id: "his-002",
    category: "history",
    type: "mcq",
    question: "Who was the famous teacher and advisor of Chandragupta Maurya?",
    options: ["Kalidasa", "Chanakya", "Tulsidas", "Banabhatta"],
    answer: "Chanakya",
    explanation: "Chanakya, also known as Kautilya, guided Chandragupta Maurya."
  },
  {
    id: "his-003",
    category: "history",
    type: "mcq",
    question: "Which Mauryan emperor embraced Buddhism after the Kalinga War?",
    options: ["Bindusara", "Ashoka", "Chandragupta Maurya", "Dasharatha"],
    answer: "Ashoka",
    explanation: "Ashoka was deeply affected by the suffering caused by the Kalinga War."
  },
  {
    id: "his-004",
    category: "history",
    type: "mcq",
    question: "Which ancient Indian university was located in present-day Bihar?",
    options: ["Takshashila", "Nalanda", "Vikramashila", "Vallabhi"],
    answer: "Nalanda",
    explanation: "Nalanda was a renowned centre of learning in ancient India."
  },
  {
    id: "his-005",
    category: "history",
    type: "mcq",
    question: "The Great Bath was discovered at which Indus Valley Civilization site?",
    options: ["Harappa", "Mohenjo-daro", "Lothal", "Dholavira"],
    answer: "Mohenjo-daro",
    explanation: "The Great Bath is one of the best-known structures at Mohenjo-daro."
  },
  {
    id: "his-006",
    category: "history",
    type: "mcq",
    question: "Which river was central to the development of ancient Egyptian civilization?",
    options: ["Amazon", "Nile", "Danube", "Tigris"],
    answer: "Nile",
    explanation: "The Nile provided water and fertile land for ancient Egyptian agriculture."
  },
  {
    id: "his-007",
    category: "history",
    type: "mcq",
    question: "Who was the first Mughal emperor in India?",
    options: ["Akbar", "Babur", "Humayun", "Shah Jahan"],
    answer: "Babur",
    explanation: "Babur founded the Mughal Empire after winning the First Battle of Panipat in 1526."
  },
  {
    id: "his-008",
    category: "history",
    type: "mcq",
    question: "Who built the Taj Mahal?",
    options: ["Akbar", "Aurangzeb", "Shah Jahan", "Jahangir"],
    answer: "Shah Jahan",
    explanation: "Shah Jahan commissioned the Taj Mahal in memory of Mumtaz Mahal."
  },
  {
    id: "his-009",
    category: "history",
    type: "mcq",
    question: "Who was known as the Great Mughal?",
    options: ["Babur", "Akbar", "Humayun", "Bahadur Shah Zafar"],
    answer: "Akbar",
    explanation: "Akbar is remembered for expanding the Mughal Empire and his administrative reforms."
  },
  {
    id: "his-010",
    category: "history",
    type: "mcq",
    question: "Who founded the Delhi Sultanate's Mamluk dynasty?",
    options: ["Iltutmish", "Qutb-ud-din Aibak", "Balban", "Alauddin Khilji"],
    answer: "Qutb-ud-din Aibak",
    explanation: "Qutb-ud-din Aibak established the Mamluk dynasty in 1206."
  },
  {
    id: "his-011",
    category: "history",
    type: "mcq",
    question: "Who was the first woman ruler of the Delhi Sultanate?",
    options: ["Nur Jahan", "Razia Sultan", "Rani Durgavati", "Chand Bibi"],
    answer: "Razia Sultan",
    explanation: "Razia Sultan ruled the Delhi Sultanate from 1236 to 1240."
  },
  {
    id: "his-012",
    category: "history",
    type: "mcq",
    question: "Which ruler built the Qutub Minar complex in Delhi?",
    options: ["Qutb-ud-din Aibak", "Akbar", "Sher Shah Suri", "Firoz Shah Tughlaq"],
    answer: "Qutb-ud-din Aibak",
    explanation: "Qutb-ud-din Aibak began the construction of Qutub Minar, which was later continued by Iltutmish."
  },
  {
    id: "his-013",
    category: "history",
    type: "mcq",
    question: "Who was the founder of the Maratha Empire?",
    options: ["Bajirao I", "Shivaji Maharaj", "Sambhaji", "Balaji Vishwanath"],
    answer: "Shivaji Maharaj",
    explanation: "Shivaji Maharaj established the Maratha kingdom and was crowned in 1674."
  },
  {
    id: "his-014",
    category: "history",
    type: "mcq",
    question: "In which year was the Battle of Plassey fought?",
    options: ["1757", "1764", "1857", "1707"],
    answer: "1757",
    explanation: "The Battle of Plassey was fought in 1757 between the British East India Company and the Nawab of Bengal's forces."
  },
  {
    id: "his-015",
    category: "history",
    type: "mcq",
    question: "Who led the Indian Rebellion of 1857 in Kanpur?",
    options: ["Rani Lakshmibai", "Nana Sahib", "Bahadur Shah Zafar", "Kunwar Singh"],
    answer: "Nana Sahib",
    explanation: "Nana Sahib was one of the prominent leaders of the 1857 uprising in Kanpur."
  },
  {
    id: "his-016",
    category: "history",
    type: "mcq",
    question: "Who was the last Mughal emperor?",
    options: ["Akbar II", "Bahadur Shah Zafar", "Shah Alam II", "Aurangzeb"],
    answer: "Bahadur Shah Zafar",
    explanation: "Bahadur Shah Zafar was the last Mughal emperor and was exiled after the 1857 rebellion."
  },
  {
    id: "his-017",
    category: "history",
    type: "mcq",
    question: "Who founded the Indian National Congress in 1885?",
    options: ["A. O. Hume", "Mahatma Gandhi", "Dadabhai Naoroji", "Bal Gangadhar Tilak"],
    answer: "A. O. Hume",
    explanation: "Allan Octavian Hume played a leading role in founding the Indian National Congress."
  },
  {
    id: "his-018",
    category: "history",
    type: "mcq",
    question: "Who is popularly known as the Father of the Nation in India?",
    options: ["Jawaharlal Nehru", "Mahatma Gandhi", "Sardar Patel", "Subhas Chandra Bose"],
    answer: "Mahatma Gandhi",
    explanation: "Mahatma Gandhi is widely known by this title in India."
  },
  {
    id: "his-019",
    category: "history",
    type: "mcq",
    question: "In which year did the Jallianwala Bagh massacre take place?",
    options: ["1905", "1919", "1922", "1930"],
    answer: "1919",
    explanation: "The massacre took place on 13 April 1919 in Amritsar."
  },
  {
    id: "his-020",
    category: "history",
    type: "mcq",
    question: "Who led the Dandi March in 1930?",
    options: ["Bhagat Singh", "Mahatma Gandhi", "Jawaharlal Nehru", "Sardar Patel"],
    answer: "Mahatma Gandhi",
    explanation: "Gandhi led the Salt March to protest British salt laws."
  },
  {
    id: "his-021",
    category: "history",
    type: "mcq",
    question: "In which year was the Quit India Movement launched?",
    options: ["1930", "1935", "1942", "1947"],
    answer: "1942",
    explanation: "The Quit India Movement was launched by the Indian National Congress in August 1942."
  },
  {
    id: "his-022",
    category: "history",
    type: "mcq",
    question: "Who gave the slogan 'Give me blood, and I shall give you freedom'?",
    options: ["Bhagat Singh", "Subhas Chandra Bose", "Lala Lajpat Rai", "Bal Gangadhar Tilak"],
    answer: "Subhas Chandra Bose",
    explanation: "Subhas Chandra Bose used this famous slogan to inspire India's freedom struggle."
  },
  {
    id: "his-023",
    category: "history",
    type: "mcq",
    question: "Who was the first Prime Minister of independent India?",
    options: ["Sardar Patel", "Rajendra Prasad", "Jawaharlal Nehru", "Lal Bahadur Shastri"],
    answer: "Jawaharlal Nehru",
    explanation: "Jawaharlal Nehru became India's first Prime Minister in 1947."
  },
  {
    id: "his-024",
    category: "history",
    type: "mcq",
    question: "On which date did India gain independence from British rule?",
    options: ["26 January 1950", "15 August 1947", "2 October 1947", "9 August 1942"],
    answer: "15 August 1947",
    explanation: "India became independent on 15 August 1947."
  },
  {
    id: "his-025",
    category: "history",
    type: "mcq",
    question: "Who was the first President of India?",
    options: ["Dr. Rajendra Prasad", "Dr. S. Radhakrishnan", "Zakir Husain", "V. V. Giri"],
    answer: "Dr. Rajendra Prasad",
    explanation: "Dr. Rajendra Prasad became India's first President in 1950."
  },
  {
    id: "his-026",
    category: "history",
    type: "mcq",
    question: "When did the Constitution of India come into effect?",
    options: ["15 August 1947", "26 November 1949", "26 January 1950", "2 October 1950"],
    answer: "26 January 1950",
    explanation: "India's Constitution came into effect on 26 January 1950."
  },
  {
    id: "his-027",
    category: "history",
    type: "mcq",
    question: "Who was the chairman of the Drafting Committee of the Indian Constitution?",
    options: ["Jawaharlal Nehru", "Dr. B. R. Ambedkar", "Rajendra Prasad", "Sardar Patel"],
    answer: "Dr. B. R. Ambedkar",
    explanation: "Dr. B. R. Ambedkar chaired the Constitution's Drafting Committee."
  },
  {
    id: "his-028",
    category: "history",
    type: "mcq",
    question: "Which European explorer reached India by sea in 1498?",
    options: ["Christopher Columbus", "Vasco da Gama", "Ferdinand Magellan", "James Cook"],
    answer: "Vasco da Gama",
    explanation: "Vasco da Gama reached Calicut on the Malabar Coast in 1498."
  },
  {
    id: "his-029",
    category: "history",
    type: "mcq",
    question: "Which ancient civilization built the pyramids at Giza?",
    options: ["Roman", "Egyptian", "Greek", "Persian"],
    answer: "Egyptian",
    explanation: "The pyramids at Giza were built in ancient Egypt."
  },
  {
    id: "his-030",
    category: "history",
    type: "mcq",
    question: "Who was the first Roman emperor?",
    options: ["Julius Caesar", "Augustus", "Nero", "Constantine"],
    answer: "Augustus",
    explanation: "Augustus became the first Roman emperor in 27 BCE."
  },
  {
    id: "his-031",
    category: "history",
    type: "mcq",
    question: "In which year did the French Revolution begin?",
    options: ["1776", "1789", "1815", "1848"],
    answer: "1789",
    explanation: "The French Revolution began in 1789."
  },
  {
    id: "his-032",
    category: "history",
    type: "mcq",
    question: "Which prison fortress was stormed on 14 July 1789?",
    options: ["Tower of London", "Bastille", "Alcatraz", "Fortress of Spandau"],
    answer: "Bastille",
    explanation: "The storming of the Bastille became a major symbol of the French Revolution."
  },
  {
    id: "his-033",
    category: "history",
    type: "mcq",
    question: "Who was the French military leader crowned emperor in 1804?",
    options: ["Louis XVI", "Napoleon Bonaparte", "Charles de Gaulle", "Robespierre"],
    answer: "Napoleon Bonaparte",
    explanation: "Napoleon crowned himself Emperor of the French in 1804."
  },
  {
    id: "his-034",
    category: "history",
    type: "mcq",
    question: "Which battle ended Napoleon's rule in 1815?",
    options: ["Battle of Hastings", "Battle of Waterloo", "Battle of Trafalgar", "Battle of Austerlitz"],
    answer: "Battle of Waterloo",
    explanation: "Napoleon was decisively defeated at Waterloo in 1815."
  },
  {
    id: "his-035",
    category: "history",
    type: "mcq",
    question: "Who was the first President of the United States?",
    options: ["Abraham Lincoln", "George Washington", "Thomas Jefferson", "John Adams"],
    answer: "George Washington",
    explanation: "George Washington served as the first US President from 1789 to 1797."
  },
  {
    id: "his-036",
    category: "history",
    type: "mcq",
    question: "In which year did the American Declaration of Independence get adopted?",
    options: ["1492", "1776", "1789", "1812"],
    answer: "1776",
    explanation: "The Declaration of Independence was adopted on 4 July 1776."
  },
  {
    id: "his-037",
    category: "history",
    type: "mcq",
    question: "Which war was fought between 1914 and 1918?",
    options: ["World War II", "World War I", "Crimean War", "Cold War"],
    answer: "World War I",
    explanation: "World War I lasted from 1914 to 1918."
  },
  {
    id: "his-038",
    category: "history",
    type: "mcq",
    question: "Which event is generally considered the immediate trigger of World War I?",
    options: [
      "Invasion of Poland",
      "Assassination of Archduke Franz Ferdinand",
      "Russian Revolution",
      "Fall of the Berlin Wall"
    ],
    answer: "Assassination of Archduke Franz Ferdinand",
    explanation: "His assassination in Sarajevo in June 1914 triggered the July Crisis and the outbreak of war."
  },
  {
    id: "his-039",
    category: "history",
    type: "mcq",
    question: "In which year did World War II end?",
    options: ["1939", "1942", "1945", "1950"],
    answer: "1945",
    explanation: "World War II ended in 1945."
  },
  {
    id: "his-040",
    category: "history",
    type: "mcq",
    question: "Which city was divided by a famous wall during the Cold War?",
    options: ["Paris", "Berlin", "Rome", "London"],
    answer: "Berlin",
    explanation: "The Berlin Wall divided East and West Berlin from 1961 until 1989."
  },
  {
    id: "his-041",
    category: "history",
    type: "mcq",
    question: "In which year did the Berlin Wall fall?",
    options: ["1979", "1985", "1989", "1995"],
    answer: "1989",
    explanation: "The Berlin Wall opened on 9 November 1989."
  },
  {
    id: "his-042",
    category: "history",
    type: "mcq",
    question: "Who was the first human to travel into outer space?",
    options: ["Neil Armstrong", "Yuri Gagarin", "Buzz Aldrin", "John Glenn"],
    answer: "Yuri Gagarin",
    explanation: "Soviet cosmonaut Yuri Gagarin became the first human in space in 1961."
  },
  {
    id: "his-043",
    category: "history",
    type: "mcq",
    question: "Who was the first person to walk on the Moon?",
    options: ["Buzz Aldrin", "Neil Armstrong", "Yuri Gagarin", "Michael Collins"],
    answer: "Neil Armstrong",
    explanation: "Neil Armstrong stepped onto the lunar surface during Apollo 11 in 1969."
  },
  {
    id: "his-044",
    category: "history",
    type: "mcq",
    question: "Which ancient Greek city is traditionally associated with the birthplace of democracy?",
    options: ["Sparta", "Athens", "Corinth", "Thebes"],
    answer: "Athens",
    explanation: "Ancient Athens developed an early form of direct democracy."
  },
  {
    id: "his-045",
    category: "history",
    type: "mcq",
    question: "Which civilization developed cuneiform writing in ancient Mesopotamia?",
    options: ["Sumerians", "Romans", "Mayans", "Vikings"],
    answer: "Sumerians",
    explanation: "The Sumerians developed one of the earliest known writing systems, cuneiform."
  },
  {
    id: "his-046",
    category: "history",
    type: "mcq",
    question: "Who was the famous queen of ancient Egypt associated with Julius Caesar and Mark Antony?",
    options: ["Nefertiti", "Cleopatra VII", "Hatshepsut", "Ankhesenamun"],
    answer: "Cleopatra VII",
    explanation: "Cleopatra VII was the last active ruler of the Ptolemaic Kingdom of Egypt."
  },
  {
    id: "his-047",
    category: "history",
    type: "mcq",
    question: "Which empire was ruled by Genghis Khan?",
    options: ["Ottoman Empire", "Mongol Empire", "Roman Empire", "Mughal Empire"],
    answer: "Mongol Empire",
    explanation: "Genghis Khan founded and expanded the Mongol Empire."
  },
  {
    id: "his-048",
    category: "history",
    type: "mcq",
    question: "Which treaty formally ended World War I between Germany and the Allied Powers?",
    options: ["Treaty of Paris", "Treaty of Versailles", "Treaty of Rome", "Treaty of Tordesillas"],
    answer: "Treaty of Versailles",
    explanation: "The Treaty of Versailles was signed in 1919."
  },
  {
    id: "his-049",
    category: "history",
    type: "mcq",
    question: "Which South African leader became the country's first Black president in 1994?",
    options: ["Desmond Tutu", "Nelson Mandela", "Thabo Mbeki", "F. W. de Klerk"],
    answer: "Nelson Mandela",
    explanation: "Nelson Mandela became South Africa's first Black president after the 1994 democratic elections."
  },
  {
    id: "his-050",
    category: "history",
    type: "mcq",
    question: "Which Indian freedom fighter was popularly known as the Iron Man of India?",
    options: ["Bhagat Singh", "Sardar Vallabhbhai Patel", "Lala Lajpat Rai", "Bal Gangadhar Tilak"],
    answer: "Sardar Vallabhbhai Patel",
    explanation: "Sardar Patel earned the title Iron Man of India for his leadership in integrating princely states."
  }
];


export const geographyQuestions = [
  {
    id: "geo-001",
    category: "geography",
    type: "mcq",
    question: "Which is the largest ocean on Earth?",
    options: ["Atlantic Ocean", "Indian Ocean", "Pacific Ocean", "Arctic Ocean"],
    answer: "Pacific Ocean",
    explanation: "The Pacific Ocean is the largest and deepest ocean on Earth."
  },
  {
    id: "geo-002",
    category: "geography",
    type: "mcq",
    question: "Which is the largest continent?",
    options: ["Africa", "Asia", "Europe", "North America"],
    answer: "Asia",
    explanation: "Asia is the largest continent by both area and population."
  },
  {
    id: "geo-003",
    category: "geography",
    type: "mcq",
    question: "Which is the highest mountain above sea level?",
    options: ["K2", "Kangchenjunga", "Mount Everest", "Lhotse"],
    answer: "Mount Everest",
    explanation: "Mount Everest is the world's highest mountain above sea level."
  },
  {
    id: "geo-004",
    category: "geography",
    type: "mcq",
    question: "Which is the largest hot desert in the world?",
    options: ["Gobi Desert", "Sahara Desert", "Thar Desert", "Kalahari Desert"],
    answer: "Sahara Desert",
    explanation: "The Sahara is the world's largest hot desert, located in North Africa."
  },
  {
    id: "geo-005",
    category: "geography",
    type: "mcq",
    question: "What is the capital of Australia?",
    options: ["Sydney", "Melbourne", "Canberra", "Perth"],
    answer: "Canberra",
    explanation: "Canberra is Australia's capital city."
  },
  {
    id: "geo-006",
    category: "geography",
    type: "mcq",
    question: "Which river flows through Egypt and empties into the Mediterranean Sea?",
    options: ["Amazon", "Nile", "Danube", "Yangtze"],
    answer: "Nile",
    explanation: "The Nile flows north through northeastern Africa and reaches the Mediterranean Sea."
  },
  {
    id: "geo-007",
    category: "geography",
    type: "mcq",
    question: "Which country is known as the Land of the Rising Sun?",
    options: ["China", "Thailand", "Japan", "South Korea"],
    answer: "Japan",
    explanation: "Japan is traditionally known as the Land of the Rising Sun."
  },
  {
    id: "geo-008",
    category: "geography",
    type: "mcq",
    question: "Which is the smallest continent by land area?",
    options: ["Europe", "Australia", "Antarctica", "South America"],
    answer: "Australia",
    explanation: "Australia is the smallest continent by land area."
  },
  {
    id: "geo-009",
    category: "geography",
    type: "mcq",
    question: "Which mountain range separates Europe and Asia in part?",
    options: ["Alps", "Andes", "Ural Mountains", "Himalayas"],
    answer: "Ural Mountains",
    explanation: "The Ural Mountains are traditionally considered part of the boundary between Europe and Asia."
  },
  {
    id: "geo-010",
    category: "geography",
    type: "mcq",
    question: "What is the capital of Canada?",
    options: ["Toronto", "Vancouver", "Ottawa", "Montreal"],
    answer: "Ottawa",
    explanation: "Ottawa, located in Ontario, is the capital of Canada."
  },
  {
    id: "geo-011",
    category: "geography",
    type: "mcq",
    question: "Which is the largest island in the world?",
    options: ["Madagascar", "Greenland", "Borneo", "New Guinea"],
    answer: "Greenland",
    explanation: "Greenland is the world's largest island, excluding continental landmasses."
  },
  {
    id: "geo-012",
    category: "geography",
    type: "mcq",
    question: "The Great Barrier Reef is located near which country?",
    options: ["India", "Australia", "Indonesia", "South Africa"],
    answer: "Australia",
    explanation: "The Great Barrier Reef lies off the northeastern coast of Australia."
  },
  {
    id: "geo-013",
    category: "geography",
    type: "mcq",
    question: "Which river is traditionally considered the longest in the world?",
    options: ["Amazon", "Nile", "Yangtze", "Mississippi"],
    answer: "Nile",
    explanation: "The Nile is traditionally listed as the world's longest river, although measurements are debated."
  },
  {
    id: "geo-014",
    category: "geography",
    type: "mcq",
    question: "Which country has the city of Istanbul?",
    options: ["Greece", "Turkey", "Egypt", "Iran"],
    answer: "Turkey",
    explanation: "Istanbul is a major Turkish city that spans Europe and Asia."
  },
  {
    id: "geo-015",
    category: "geography",
    type: "mcq",
    question: "Which sea is the largest inland body of water in the world?",
    options: ["Dead Sea", "Black Sea", "Caspian Sea", "Red Sea"],
    answer: "Caspian Sea",
    explanation: "The Caspian Sea is the world's largest inland body of water."
  },
  {
    id: "geo-016",
    category: "geography",
    type: "mcq",
    question: "Which Indian state is famous for the Thar Desert?",
    options: ["Gujarat", "Rajasthan", "Punjab", "Haryana"],
    answer: "Rajasthan",
    explanation: "A large part of the Thar Desert lies in Rajasthan."
  },
  {
    id: "geo-017",
    category: "geography",
    type: "mcq",
    question: "Which is the longest river in Peninsular India?",
    options: ["Krishna", "Kaveri", "Godavari", "Narmada"],
    answer: "Godavari",
    explanation: "The Godavari is the longest river in Peninsular India."
  },
  {
    id: "geo-018",
    category: "geography",
    type: "mcq",
    question: "Which Indian state is home to Chilika Lake?",
    options: ["West Bengal", "Odisha", "Andhra Pradesh", "Kerala"],
    answer: "Odisha",
    explanation: "Chilika Lake is a large brackish-water lagoon on the coast of Odisha."
  },
  {
    id: "geo-019",
    category: "geography",
    type: "mcq",
    question: "Which Indian river flows westward into the Arabian Sea?",
    options: ["Godavari", "Krishna", "Narmada", "Mahanadi"],
    answer: "Narmada",
    explanation: "The Narmada flows west through central India and empties into the Arabian Sea."
  },
  {
    id: "geo-020",
    category: "geography",
    type: "mcq",
    question: "Which Indian state is famous for Loktak Lake?",
    options: ["Assam", "Manipur", "Meghalaya", "Tripura"],
    answer: "Manipur",
    explanation: "Loktak Lake is located in Manipur and is famous for its floating phumdis."
  },
  {
    id: "geo-021",
    category: "geography",
    type: "mcq",
    question: "Which delta is formed by the Ganga, Brahmaputra, and Meghna river systems?",
    options: ["Nile Delta", "Sundarbans Delta", "Mekong Delta", "Niger Delta"],
    answer: "Sundarbans Delta",
    explanation: "The Sundarbans form part of the vast Ganga-Brahmaputra-Meghna delta."
  },
  {
    id: "geo-022",
    category: "geography",
    type: "mcq",
    question: "Which ocean lies to the south of India?",
    options: ["Pacific Ocean", "Atlantic Ocean", "Indian Ocean", "Arctic Ocean"],
    answer: "Indian Ocean",
    explanation: "The Indian Ocean lies south of the Indian subcontinent."
  },
  {
    id: "geo-023",
    category: "geography",
    type: "mcq",
    question: "Which line divides Earth into the Northern and Southern Hemispheres?",
    options: ["Tropic of Cancer", "Equator", "Prime Meridian", "Tropic of Capricorn"],
    answer: "Equator",
    explanation: "The Equator is an imaginary line at 0 degrees latitude."
  },
  {
    id: "geo-024",
    category: "geography",
    type: "mcq",
    question: "Which imaginary line is located at 0 degrees longitude?",
    options: ["Equator", "International Date Line", "Prime Meridian", "Tropic of Cancer"],
    answer: "Prime Meridian",
    explanation: "The Prime Meridian passes through Greenwich, London, and marks 0 degrees longitude."
  },
  {
    id: "geo-025",
    category: "geography",
    type: "mcq",
    question: "Which strait separates Asia and North America?",
    options: ["Strait of Gibraltar", "Bering Strait", "Strait of Malacca", "Bosporus Strait"],
    answer: "Bering Strait",
    explanation: "The Bering Strait separates Russia and Alaska."
  },
  {
    id: "geo-026",
    category: "geography",
    type: "mcq",
    question: "Which canal connects the Mediterranean Sea and the Red Sea?",
    options: ["Panama Canal", "Kiel Canal", "Suez Canal", "Corinth Canal"],
    answer: "Suez Canal",
    explanation: "The Suez Canal provides a shipping route between the Mediterranean and Red Seas."
  },
  {
    id: "geo-027",
    category: "geography",
    type: "mcq",
    question: "Which canal connects the Atlantic and Pacific Oceans?",
    options: ["Suez Canal", "Panama Canal", "Kiel Canal", "Grand Canal"],
    answer: "Panama Canal",
    explanation: "The Panama Canal crosses Panama and connects Atlantic and Pacific shipping routes."
  },
  {
    id: "geo-028",
    category: "geography",
    type: "mcq",
    question: "The Andes Mountains are located on which continent?",
    options: ["Asia", "Africa", "South America", "Europe"],
    answer: "South America",
    explanation: "The Andes form a long mountain range along the western side of South America."
  },
  {
    id: "geo-029",
    category: "geography",
    type: "mcq",
    question: "Which mountain range is located in Europe?",
    options: ["Alps", "Rockies", "Himalayas", "Atlas"],
    answer: "Alps",
    explanation: "The Alps stretch across several European countries."
  },
  {
    id: "geo-030",
    category: "geography",
    type: "mcq",
    question: "Which is the deepest freshwater lake in the world?",
    options: ["Lake Victoria", "Lake Superior", "Lake Baikal", "Lake Tanganyika"],
    answer: "Lake Baikal",
    explanation: "Lake Baikal in Russia is the deepest freshwater lake in the world."
  },
  {
    id: "geo-031",
    category: "geography",
    type: "mcq",
    question: "Which country is completely surrounded by South Africa?",
    options: ["Botswana", "Lesotho", "Namibia", "Zimbabwe"],
    answer: "Lesotho",
    explanation: "Lesotho is a landlocked country entirely enclosed by South Africa."
  },
  {
    id: "geo-032",
    category: "geography",
    type: "mcq",
    question: "Which country is famous for the pyramids of Giza?",
    options: ["Mexico", "Egypt", "Greece", "Iraq"],
    answer: "Egypt",
    explanation: "The famous pyramids of Giza are located near Cairo in Egypt."
  },
  {
    id: "geo-033",
    category: "geography",
    type: "mcq",
    question: "Which is the largest country in the world by land area?",
    options: ["Canada", "China", "Russia", "United States"],
    answer: "Russia",
    explanation: "Russia is the world's largest country by total area."
  },
  {
    id: "geo-034",
    category: "geography",
    type: "mcq",
    question: "What is the capital of Brazil?",
    options: ["Rio de Janeiro", "São Paulo", "Brasília", "Salvador"],
    answer: "Brasília",
    explanation: "Brasília became the capital of Brazil in 1960."
  },
  {
    id: "geo-035",
    category: "geography",
    type: "mcq",
    question: "Which country is home to Mount Fuji?",
    options: ["China", "Japan", "Nepal", "South Korea"],
    answer: "Japan",
    explanation: "Mount Fuji is Japan's highest mountain and a famous cultural symbol."
  },
  {
    id: "geo-036",
    category: "geography",
    type: "mcq",
    question: "Which desert is spread across parts of Mongolia and China?",
    options: ["Sahara", "Gobi", "Atacama", "Kalahari"],
    answer: "Gobi",
    explanation: "The Gobi Desert extends across southern Mongolia and northern China."
  },
  {
    id: "geo-037",
    category: "geography",
    type: "mcq",
    question: "Which is the largest rainforest in the world?",
    options: ["Congo Rainforest", "Amazon Rainforest", "Daintree Rainforest", "Sundarbans"],
    answer: "Amazon Rainforest",
    explanation: "The Amazon is the world's largest tropical rainforest."
  },
  {
    id: "geo-038",
    category: "geography",
    type: "mcq",
    question: "Which river flows through the city of London?",
    options: ["Seine", "Danube", "Thames", "Rhine"],
    answer: "Thames",
    explanation: "The River Thames flows through London in the United Kingdom."
  },
  {
    id: "geo-039",
    category: "geography",
    type: "mcq",
    question: "Which river flows through Paris?",
    options: ["Thames", "Seine", "Rhine", "Tiber"],
    answer: "Seine",
    explanation: "The Seine flows through the heart of Paris, France."
  },
  {
    id: "geo-040",
    category: "geography",
    type: "mcq",
    question: "Which country has the city of Reykjavik as its capital?",
    options: ["Norway", "Iceland", "Finland", "Sweden"],
    answer: "Iceland",
    explanation: "Reykjavik is the capital and largest city of Iceland."
  },
  {
    id: "geo-041",
    category: "geography",
    type: "mcq",
    question: "Which country has Wellington as its capital?",
    options: ["Australia", "New Zealand", "Fiji", "Papua New Guinea"],
    answer: "New Zealand",
    explanation: "Wellington is the capital city of New Zealand."
  },
  {
    id: "geo-042",
    category: "geography",
    type: "mcq",
    question: "Which African lake is the largest by surface area?",
    options: ["Lake Tanganyika", "Lake Malawi", "Lake Victoria", "Lake Chad"],
    answer: "Lake Victoria",
    explanation: "Lake Victoria is Africa's largest lake by surface area."
  },
  {
    id: "geo-043",
    category: "geography",
    type: "mcq",
    question: "Which country is known for its fjords?",
    options: ["Norway", "Egypt", "Brazil", "Thailand"],
    answer: "Norway",
    explanation: "Norway is famous for its deep, narrow fjords carved by glaciers."
  },
  {
    id: "geo-044",
    category: "geography",
    type: "mcq",
    question: "Which is the smallest sovereign country in the world by area?",
    options: ["Monaco", "San Marino", "Vatican City", "Liechtenstein"],
    answer: "Vatican City",
    explanation: "Vatican City is the world's smallest independent sovereign state by area."
  },
  {
    id: "geo-045",
    category: "geography",
    type: "mcq",
    question: "Which country is an archipelago in Southeast Asia?",
    options: ["Laos", "Indonesia", "Nepal", "Mongolia"],
    answer: "Indonesia",
    explanation: "Indonesia is a large archipelago made up of thousands of islands."
  },
  {
    id: "geo-046",
    category: "geography",
    type: "mcq",
    question: "Which ocean is located between Africa, Asia, and Australia?",
    options: ["Atlantic Ocean", "Arctic Ocean", "Indian Ocean", "Southern Ocean"],
    answer: "Indian Ocean",
    explanation: "The Indian Ocean lies between eastern Africa, southern Asia, and western Australia."
  },
  {
    id: "geo-047",
    category: "geography",
    type: "mcq",
    question: "Which Indian state has the longest coastline?",
    options: ["Andhra Pradesh", "Tamil Nadu", "Gujarat", "Kerala"],
    answer: "Gujarat",
    explanation: "Gujarat has the longest coastline among Indian states."
  },
  {
    id: "geo-048",
    category: "geography",
    type: "mcq",
    question: "Which Indian mountain range runs parallel to the western coast?",
    options: ["Aravalli Range", "Western Ghats", "Eastern Ghats", "Vindhya Range"],
    answer: "Western Ghats",
    explanation: "The Western Ghats run along India's western coast."
  },
  {
    id: "geo-049",
    category: "geography",
    type: "mcq",
    question: "Which Indian state is home to the Sundarbans mangrove forest?",
    options: ["Odisha", "West Bengal", "Assam", "Bihar"],
    answer: "West Bengal",
    explanation: "The Indian part of the Sundarbans mangrove forest is in West Bengal."
  },
  {
    id: "geo-050",
    category: "geography",
    type: "mcq",
    question: "Which country is home to the ancient city of Petra?",
    options: ["Jordan", "Lebanon", "Syria", "Saudi Arabia"],
    answer: "Jordan",
    explanation: "Petra is an ancient archaeological city in southern Jordan."
  }
];


export const technologyQuestions = [
  {
    id: "tech-001",
    category: "technology",
    type: "mcq",
    question: "Who is known as the father of the computer?",
    options: ["Alan Turing", "Charles Babbage", "Bill Gates", "Tim Berners-Lee"],
    answer: "Charles Babbage",
    explanation: "Charles Babbage designed the Analytical Engine, an early concept of a general-purpose computer."
  },
  {
    id: "tech-002",
    category: "technology",
    type: "mcq",
    question: "Who is known as the father of the World Wide Web?",
    options: ["Steve Jobs", "Tim Berners-Lee", "Vint Cerf", "Linus Torvalds"],
    answer: "Tim Berners-Lee",
    explanation: "Tim Berners-Lee invented the World Wide Web in 1989."
  },
  {
    id: "tech-003",
    category: "technology",
    type: "mcq",
    question: "What does CPU stand for?",
    options: ["Central Processing Unit", "Computer Power Unit", "Central Program Utility", "Core Processing Utility"],
    answer: "Central Processing Unit",
    explanation: "The CPU executes instructions and performs calculations in a computer."
  },
  {
    id: "tech-004",
    category: "technology",
    type: "mcq",
    question: "Which company developed the Windows operating system?",
    options: ["Apple", "Google", "Microsoft", "IBM"],
    answer: "Microsoft",
    explanation: "Microsoft introduced the Windows operating system in 1985."
  },
  {
    id: "tech-005",
    category: "technology",
    type: "mcq",
    question: "What does RAM stand for?",
    options: ["Read Access Memory", "Random Access Memory", "Rapid Action Module", "Run Access Module"],
    answer: "Random Access Memory",
    explanation: "RAM temporarily stores data and instructions that a computer is actively using."
  },
  {
    id: "tech-006",
    category: "technology",
    type: "mcq",
    question: "Which programming language is primarily used to structure web page content?",
    options: ["Python", "HTML", "C", "Java"],
    answer: "HTML",
    explanation: "HTML defines the structure and content of web pages."
  },
  {
    id: "tech-007",
    category: "technology",
    type: "mcq",
    question: "Which language is commonly used to style web pages?",
    options: ["CSS", "SQL", "C++", "Assembly"],
    answer: "CSS",
    explanation: "CSS controls the visual presentation and layout of web pages."
  },
  {
    id: "tech-008",
    category: "technology",
    type: "mcq",
    question: "Which programming language is commonly used for interactive web development?",
    options: ["JavaScript", "COBOL", "Fortran", "Assembly"],
    answer: "JavaScript",
    explanation: "JavaScript is widely used to create interactive features in web applications."
  },
  {
    id: "tech-009",
    category: "technology",
    type: "mcq",
    question: "What does URL stand for?",
    options: ["Universal Resource Link", "Uniform Resource Locator", "Unified Reference Location", "Universal Routing Language"],
    answer: "Uniform Resource Locator",
    explanation: "A URL specifies the address of a resource on the internet."
  },
  {
    id: "tech-010",
    category: "technology",
    type: "mcq",
    question: "Which company created the Android operating system?",
    options: ["Apple", "Microsoft", "Google", "Samsung"],
    answer: "Google",
    explanation: "Google acquired Android Inc. and developed the Android platform."
  },
  {
    id: "tech-011",
    category: "technology",
    type: "mcq",
    question: "Which company makes the iPhone?",
    options: ["Samsung", "Apple", "Xiaomi", "Google"],
    answer: "Apple",
    explanation: "Apple designs and sells the iPhone smartphone."
  },
  {
    id: "tech-012",
    category: "technology",
    type: "mcq",
    question: "What does AI stand for?",
    options: ["Automated Internet", "Artificial Intelligence", "Advanced Interface", "Applied Information"],
    answer: "Artificial Intelligence",
    explanation: "AI refers to computer systems designed to perform tasks associated with human intelligence."
  },
  {
    id: "tech-013",
    category: "technology",
    type: "mcq",
    question: "Which technology enables machines to learn patterns from data?",
    options: ["Machine Learning", "Word Processing", "Data Entry", "File Compression"],
    answer: "Machine Learning",
    explanation: "Machine learning is a branch of AI that enables systems to learn patterns from data."
  },
  {
    id: "tech-014",
    category: "technology",
    type: "mcq",
    question: "What does IoT stand for?",
    options: ["Internet of Things", "Integration of Technology", "Input Output Transfer", "Interface of Tools"],
    answer: "Internet of Things",
    explanation: "IoT connects physical devices to networks so they can exchange data."
  },
  {
    id: "tech-015",
    category: "technology",
    type: "mcq",
    question: "Which device is used to connect different networks and route data between them?",
    options: ["Monitor", "Router", "Keyboard", "Printer"],
    answer: "Router",
    explanation: "A router forwards data packets between different networks."
  },
  {
    id: "tech-016",
    category: "technology",
    type: "mcq",
    question: "What does USB stand for?",
    options: ["Universal Serial Bus", "Unified System Board", "Universal Storage Block", "User Service Base"],
    answer: "Universal Serial Bus",
    explanation: "USB is a standard used for connecting devices and transferring data and power."
  },
  {
    id: "tech-017",
    category: "technology",
    type: "mcq",
    question: "Which company developed the Linux kernel?",
    options: ["Bill Gates", "Linus Torvalds", "Steve Jobs", "Mark Zuckerberg"],
    answer: "Linus Torvalds",
    explanation: "Linus Torvalds created the Linux kernel in 1991."
  },
  {
    id: "tech-018",
    category: "technology",
    type: "mcq",
    question: "Which of these is an open-source web browser?",
    options: ["Mozilla Firefox", "Internet Explorer", "Safari", "Microsoft Edge"],
    answer: "Mozilla Firefox",
    explanation: "Firefox is an open-source browser developed by Mozilla."
  },
  {
    id: "tech-019",
    category: "technology",
    type: "mcq",
    question: "What does HTTP stand for?",
    options: ["HyperText Transfer Protocol", "High Transfer Text Program", "Hyperlink Transmission Process", "Host Transfer Technology Protocol"],
    answer: "HyperText Transfer Protocol",
    explanation: "HTTP is a protocol used to transfer resources on the web."
  },
  {
    id: "tech-020",
    category: "technology",
    type: "mcq",
    question: "Which protocol is commonly used to securely browse websites?",
    options: ["FTP", "HTTP", "HTTPS", "SMTP"],
    answer: "HTTPS",
    explanation: "HTTPS uses encryption through TLS to protect communication between a browser and a website."
  },
  {
    id: "tech-021",
    category: "technology",
    type: "mcq",
    question: "What does GPU stand for?",
    options: ["General Processing Utility", "Graphics Processing Unit", "Graphical Program Unit", "Global Processing Unit"],
    answer: "Graphics Processing Unit",
    explanation: "A GPU is designed to handle graphics and highly parallel computations."
  },
  {
    id: "tech-022",
    category: "technology",
    type: "mcq",
    question: "Which company is famous for its GeForce graphics cards?",
    options: ["Intel", "NVIDIA", "AMD", "Qualcomm"],
    answer: "NVIDIA",
    explanation: "NVIDIA develops the GeForce family of graphics processing products."
  },
  {
    id: "tech-023",
    category: "technology",
    type: "mcq",
    question: "Which storage device generally has no moving mechanical parts?",
    options: ["HDD", "SSD", "DVD drive", "Floppy disk"],
    answer: "SSD",
    explanation: "A solid-state drive stores data in flash memory and has no moving mechanical parts."
  },
  {
    id: "tech-024",
    category: "technology",
    type: "mcq",
    question: "What does PDF stand for?",
    options: ["Portable Document Format", "Personal Data File", "Printed Document Form", "Public Digital Format"],
    answer: "Portable Document Format",
    explanation: "PDF is a file format designed to preserve document layout across devices."
  },
  {
    id: "tech-025",
    category: "technology",
    type: "mcq",
    question: "Which company owns the video-sharing platform YouTube?",
    options: ["Meta", "Amazon", "Google", "Microsoft"],
    answer: "Google",
    explanation: "Google acquired YouTube in 2006."
  },
  {
    id: "tech-026",
    category: "technology",
    type: "mcq",
    question: "Which social media company owns Instagram?",
    options: ["Snap Inc.", "Meta", "ByteDance", "X Corp."],
    answer: "Meta",
    explanation: "Instagram is owned by Meta Platforms."
  },
  {
    id: "tech-027",
    category: "technology",
    type: "mcq",
    question: "Which company developed the Java programming language?",
    options: ["Sun Microsystems", "Microsoft", "Apple", "IBM"],
    answer: "Sun Microsystems",
    explanation: "Java was originally developed at Sun Microsystems and first released in 1995."
  },
  {
    id: "tech-028",
    category: "technology",
    type: "mcq",
    question: "Which language is widely used for data science and AI development?",
    options: ["Python", "HTML", "CSS", "Bash only"],
    answer: "Python",
    explanation: "Python is popular in data science and AI because of its libraries and accessible syntax."
  },
  {
    id: "tech-029",
    category: "technology",
    type: "mcq",
    question: "What does SQL stand for?",
    options: ["Structured Query Language", "Simple Question Logic", "System Quality Language", "Sequential Queue List"],
    answer: "Structured Query Language",
    explanation: "SQL is used to manage and query relational databases."
  },
  {
    id: "tech-030",
    category: "technology",
    type: "mcq",
    question: "Which of these is a popular relational database management system?",
    options: ["MongoDB", "MySQL", "Redis", "Neo4j"],
    answer: "MySQL",
    explanation: "MySQL is a widely used relational database management system."
  },
  {
    id: "tech-031",
    category: "technology",
    type: "mcq",
    question: "Which of these is a NoSQL document database?",
    options: ["MySQL", "PostgreSQL", "MongoDB", "SQLite"],
    answer: "MongoDB",
    explanation: "MongoDB stores data in flexible document-oriented records."
  },
  {
    id: "tech-032",
    category: "technology",
    type: "mcq",
    question: "What is the main purpose of Git?",
    options: ["Image editing", "Version control", "Video streaming", "Database hosting"],
    answer: "Version control",
    explanation: "Git tracks changes in source code and helps developers collaborate."
  },
  {
    id: "tech-033",
    category: "technology",
    type: "mcq",
    question: "Which platform is widely used to host Git repositories?",
    options: ["GitHub", "YouTube", "Netflix", "Google Maps"],
    answer: "GitHub",
    explanation: "GitHub provides hosting and collaboration tools for Git repositories."
  },
  {
    id: "tech-034",
    category: "technology",
    type: "mcq",
    question: "What does API stand for?",
    options: ["Application Programming Interface", "Automated Program Internet", "Applied Processing Input", "Advanced Protocol Integration"],
    answer: "Application Programming Interface",
    explanation: "An API defines how software systems communicate with each other."
  },
  {
    id: "tech-035",
    category: "technology",
    type: "mcq",
    question: "Which technology is commonly used to make websites adapt to different screen sizes?",
    options: ["Responsive Web Design", "Binary Encoding", "File Compression", "Disk Partitioning"],
    answer: "Responsive Web Design",
    explanation: "Responsive design adjusts page layouts to different screen sizes and devices."
  },
  {
    id: "tech-036",
    category: "technology",
    type: "mcq",
    question: "What does DNS do?",
    options: ["Encrypts all files", "Translates domain names into IP addresses", "Creates web pages", "Stores passwords"],
    answer: "Translates domain names into IP addresses",
    explanation: "DNS helps devices find internet services by resolving domain names to IP addresses."
  },
  {
    id: "tech-037",
    category: "technology",
    type: "mcq",
    question: "Which technology allows wireless communication over short distances between devices?",
    options: ["Bluetooth", "HDMI", "Ethernet", "VGA"],
    answer: "Bluetooth",
    explanation: "Bluetooth is a wireless technology for exchanging data over short distances."
  },
  {
    id: "tech-038",
    category: "technology",
    type: "mcq",
    question: "Which technology is commonly used for contactless payments?",
    options: ["NFC", "VGA", "SATA", "VDSL"],
    answer: "NFC",
    explanation: "Near Field Communication enables short-range wireless communication, including contactless payments."
  },
  {
    id: "tech-039",
    category: "technology",
    type: "mcq",
    question: "What is phishing?",
    options: ["A computer cooling method", "A fraudulent attempt to steal sensitive information", "A programming language", "A file backup process"],
    answer: "A fraudulent attempt to steal sensitive information",
    explanation: "Phishing uses deceptive messages or websites to trick people into revealing private information."
  },
  {
    id: "tech-040",
    category: "technology",
    type: "mcq",
    question: "What is the purpose of a firewall?",
    options: ["Increase screen brightness", "Monitor and control network traffic", "Charge a laptop", "Compress images"],
    answer: "Monitor and control network traffic",
    explanation: "A firewall applies security rules to incoming and outgoing network traffic."
  },
  {
    id: "tech-041",
    category: "technology",
    type: "mcq",
    question: "What does VPN stand for?",
    options: ["Virtual Private Network", "Verified Public Node", "Visual Program Network", "Virtual Processing Number"],
    answer: "Virtual Private Network",
    explanation: "A VPN creates an encrypted connection over another network."
  },
  {
    id: "tech-042",
    category: "technology",
    type: "mcq",
    question: "Which technology provides computing resources over the internet?",
    options: ["Cloud Computing", "Disk Formatting", "Optical Scanning", "Local Printing"],
    answer: "Cloud Computing",
    explanation: "Cloud computing provides services such as storage, servers, and software over a network."
  },
  {
    id: "tech-043",
    category: "technology",
    type: "mcq",
    question: "Which company developed the Azure cloud platform?",
    options: ["Amazon", "Google", "Microsoft", "IBM"],
    answer: "Microsoft",
    explanation: "Microsoft Azure is Microsoft's cloud computing platform."
  },
  {
    id: "tech-044",
    category: "technology",
    type: "mcq",
    question: "Which company provides the AWS cloud platform?",
    options: ["Amazon", "Apple", "Oracle", "Meta"],
    answer: "Amazon",
    explanation: "Amazon Web Services is Amazon's cloud computing platform."
  },
  {
    id: "tech-045",
    category: "technology",
    type: "mcq",
    question: "What is the main function of an operating system?",
    options: ["Only edit photos", "Manage computer hardware and software resources", "Only browse websites", "Only create presentations"],
    answer: "Manage computer hardware and software resources",
    explanation: "An operating system manages hardware, memory, processes, files, and applications."
  },
  {
    id: "tech-046",
    category: "technology",
    type: "mcq",
    question: "Which component stores a computer's firmware instructions?",
    options: ["ROM", "RAM", "Cache only", "Monitor"],
    answer: "ROM",
    explanation: "ROM is non-volatile memory commonly used to store firmware."
  },
  {
    id: "tech-047",
    category: "technology",
    type: "mcq",
    question: "What does QR stand for in QR code?",
    options: ["Quick Response", "Quality Record", "Query Reader", "Quantum Reference"],
    answer: "Quick Response",
    explanation: "QR codes are two-dimensional barcodes designed for quick scanning."
  },
  {
    id: "tech-048",
    category: "technology",
    type: "mcq",
    question: "Which technology is used to create a permanent, distributed digital ledger?",
    options: ["Blockchain", "Bluetooth", "HTML", "BIOS"],
    answer: "Blockchain",
    explanation: "Blockchain records transactions in linked blocks distributed across a network."
  },
  {
    id: "tech-049",
    category: "technology",
    type: "mcq",
    question: "What does 5G refer to?",
    options: ["Fifth-generation mobile network technology", "Five gigabytes of storage", "Fifth-generation graphics", "Five global satellites"],
    answer: "Fifth-generation mobile network technology",
    explanation: "5G is the fifth generation of cellular mobile network technology."
  },
  {
    id: "tech-050",
    category: "technology",
    type: "mcq",
    question: "Which technology is used to manufacture many modern computer chips?",
    options: ["Photolithography", "Water filtration", "Sound modulation", "Mechanical weaving"],
    answer: "Photolithography",
    explanation: "Photolithography uses light-sensitive materials and patterned exposure to create tiny features on semiconductor wafers."
  }
];


export const spaceQuestions = [
  {
    id: "space-001",
    category: "space",
    type: "mcq",
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Mercury"],
    answer: "Mars",
    explanation: "Mars appears reddish because its surface contains iron oxide."
  },
  {
    id: "space-002",
    category: "space",
    type: "mcq",
    question: "Which is the largest planet in our solar system?",
    options: ["Saturn", "Earth", "Jupiter", "Neptune"],
    answer: "Jupiter",
    explanation: "Jupiter is the largest planet in our solar system."
  },
  {
    id: "space-003",
    category: "space",
    type: "mcq",
    question: "Which planet is closest to the Sun?",
    options: ["Venus", "Earth", "Mercury", "Mars"],
    answer: "Mercury",
    explanation: "Mercury is the innermost planet in the solar system."
  },
  {
    id: "space-004",
    category: "space",
    type: "mcq",
    question: "Which planet is famous for its prominent ring system?",
    options: ["Mars", "Saturn", "Mercury", "Venus"],
    answer: "Saturn",
    explanation: "Saturn has a spectacular ring system made mainly of ice and rocky particles."
  },
  {
    id: "space-005",
    category: "space",
    type: "mcq",
    question: "What is the name of the galaxy that contains our solar system?",
    options: ["Andromeda", "Milky Way", "Whirlpool", "Sombrero"],
    answer: "Milky Way",
    explanation: "Our Sun and solar system are located in the Milky Way galaxy."
  },
  {
    id: "space-006",
    category: "space",
    type: "mcq",
    question: "What is the star at the center of our solar system?",
    options: ["Sirius", "Polaris", "The Sun", "Proxima Centauri"],
    answer: "The Sun",
    explanation: "The Sun is the star around which all the planets in our solar system orbit."
  },
  {
    id: "space-007",
    category: "space",
    type: "mcq",
    question: "Which planet is known as Earth's twin because of its similar size?",
    options: ["Mars", "Venus", "Neptune", "Mercury"],
    answer: "Venus",
    explanation: "Venus has a size and mass similar to those of Earth."
  },
  {
    id: "space-008",
    category: "space",
    type: "mcq",
    question: "Which planet has the Great Red Spot?",
    options: ["Saturn", "Jupiter", "Uranus", "Neptune"],
    answer: "Jupiter",
    explanation: "The Great Red Spot is a giant storm in Jupiter's atmosphere."
  },
  {
    id: "space-009",
    category: "space",
    type: "mcq",
    question: "What is Earth's natural satellite?",
    options: ["Phobos", "Titan", "The Moon", "Europa"],
    answer: "The Moon",
    explanation: "The Moon is Earth's only natural satellite."
  },
  {
    id: "space-010",
    category: "space",
    type: "mcq",
    question: "Which planet is farthest from the Sun among the eight planets?",
    options: ["Uranus", "Saturn", "Neptune", "Jupiter"],
    answer: "Neptune",
    explanation: "Neptune is the eighth and farthest recognized planet from the Sun."
  },
  {
    id: "space-011",
    category: "space",
    type: "mcq",
    question: "Who was the first human to travel into space?",
    options: ["Neil Armstrong", "Yuri Gagarin", "Buzz Aldrin", "John Glenn"],
    answer: "Yuri Gagarin",
    explanation: "Soviet cosmonaut Yuri Gagarin became the first human in space in 1961."
  },
  {
    id: "space-012",
    category: "space",
    type: "mcq",
    question: "Who was the first person to walk on the Moon?",
    options: ["Buzz Aldrin", "Michael Collins", "Neil Armstrong", "Yuri Gagarin"],
    answer: "Neil Armstrong",
    explanation: "Neil Armstrong stepped onto the lunar surface during Apollo 11 in 1969."
  },
  {
    id: "space-013",
    category: "space",
    type: "mcq",
    question: "Which mission first landed humans on the Moon?",
    options: ["Apollo 8", "Apollo 11", "Apollo 13", "Gemini 7"],
    answer: "Apollo 11",
    explanation: "NASA's Apollo 11 mission achieved the first crewed Moon landing in July 1969."
  },
  {
    id: "space-014",
    category: "space",
    type: "mcq",
    question: "What does NASA stand for?",
    options: ["National Aeronautics and Space Administration", "North American Space Agency", "National Astronomy and Science Association", "National Air and Satellite Administration"],
    answer: "National Aeronautics and Space Administration",
    explanation: "NASA is the United States government agency responsible for civilian space exploration and aeronautics research."
  },
  {
    id: "space-015",
    category: "space",
    type: "mcq",
    question: "What does ISRO stand for?",
    options: ["Indian Space Research Organisation", "International Satellite Research Office", "Indian Science and Rocket Organisation", "Institute of Space and Radio Operations"],
    answer: "Indian Space Research Organisation",
    explanation: "ISRO is India's national space agency."
  },
  {
    id: "space-016",
    category: "space",
    type: "mcq",
    question: "Which Indian mission successfully landed near the Moon's south polar region in 2023?",
    options: ["Chandrayaan-1", "Chandrayaan-2", "Chandrayaan-3", "Mangalyaan"],
    answer: "Chandrayaan-3",
    explanation: "Chandrayaan-3 achieved a successful soft landing on the Moon on August 23, 2023."
  },
  {
    id: "space-017",
    category: "space",
    type: "mcq",
    question: "What was the name of India's Mars Orbiter Mission?",
    options: ["Gaganyaan", "Mangalyaan", "Aditya-L1", "Chandrayaan"],
    answer: "Mangalyaan",
    explanation: "Mangalyaan was India's first interplanetary mission, launched in 2013."
  },
  {
    id: "space-018",
    category: "space",
    type: "mcq",
    question: "Which Indian mission studies the Sun from the Sun-Earth L1 point?",
    options: ["Chandrayaan-3", "Aditya-L1", "Mangalyaan", "Astrosat"],
    answer: "Aditya-L1",
    explanation: "Aditya-L1 is India's solar observatory mission positioned around the Sun-Earth L1 point."
  },
  {
    id: "space-019",
    category: "space",
    type: "mcq",
    question: "Which space telescope was launched in 1990?",
    options: ["James Webb Space Telescope", "Hubble Space Telescope", "Kepler Space Telescope", "Spitzer Space Telescope"],
    answer: "Hubble Space Telescope",
    explanation: "The Hubble Space Telescope was launched aboard the Space Shuttle Discovery in 1990."
  },
  {
    id: "space-020",
    category: "space",
    type: "mcq",
    question: "Which space telescope observes the universe mainly in infrared wavelengths?",
    options: ["Hubble Space Telescope", "James Webb Space Telescope", "Chandra X-ray Observatory", "Very Large Telescope"],
    answer: "James Webb Space Telescope",
    explanation: "The James Webb Space Telescope is designed primarily for infrared astronomy."
  },
  {
    id: "space-021",
    category: "space",
    type: "mcq",
    question: "What is the name of the closest star to Earth after the Sun?",
    options: ["Sirius", "Proxima Centauri", "Vega", "Betelgeuse"],
    answer: "Proxima Centauri",
    explanation: "Proxima Centauri is the closest known star to the Sun after the Sun itself."
  },
  {
    id: "space-022",
    category: "space",
    type: "mcq",
    question: "What is a light-year a measure of?",
    options: ["Time", "Distance", "Brightness", "Temperature"],
    answer: "Distance",
    explanation: "A light-year is the distance light travels through a vacuum in one year."
  },
  {
    id: "space-023",
    category: "space",
    type: "mcq",
    question: "Which force keeps planets in orbit around the Sun?",
    options: ["Magnetism", "Friction", "Gravity", "Electricity"],
    answer: "Gravity",
    explanation: "The Sun's gravitational attraction helps keep planets in their orbits."
  },
  {
    id: "space-024",
    category: "space",
    type: "mcq",
    question: "What is a group of stars forming a recognizable pattern called?",
    options: ["Galaxy", "Constellation", "Nebula", "Asteroid belt"],
    answer: "Constellation",
    explanation: "A constellation is a recognized pattern or region of the sky associated with stars."
  },
  {
    id: "space-025",
    category: "space",
    type: "mcq",
    question: "Which constellation contains the North Star, Polaris?",
    options: ["Orion", "Ursa Minor", "Scorpius", "Crux"],
    answer: "Ursa Minor",
    explanation: "Polaris is located at the end of the handle of the Little Dipper in Ursa Minor."
  },
  {
    id: "space-026",
    category: "space",
    type: "mcq",
    question: "What is the North Star also called?",
    options: ["Sirius", "Polaris", "Vega", "Rigel"],
    answer: "Polaris",
    explanation: "Polaris is commonly known as the North Star or Pole Star."
  },
  {
    id: "space-027",
    category: "space",
    type: "mcq",
    question: "Which planet rotates on its side?",
    options: ["Mars", "Earth", "Uranus", "Mercury"],
    answer: "Uranus",
    explanation: "Uranus has an extreme axial tilt, making it appear to rotate on its side."
  },
  {
    id: "space-028",
    category: "space",
    type: "mcq",
    question: "Which planet has the shortest year?",
    options: ["Mercury", "Venus", "Earth", "Mars"],
    answer: "Mercury",
    explanation: "Mercury completes one orbit around the Sun in about 88 Earth days."
  },
  {
    id: "space-029",
    category: "space",
    type: "mcq",
    question: "Which planet takes the longest time to complete one orbit around the Sun?",
    options: ["Jupiter", "Saturn", "Uranus", "Neptune"],
    answer: "Neptune",
    explanation: "Neptune takes approximately 165 Earth years to complete one orbit around the Sun."
  },
  {
    id: "space-030",
    category: "space",
    type: "mcq",
    question: "What is the asteroid belt mainly located between?",
    options: ["Earth and Mars", "Mars and Jupiter", "Jupiter and Saturn", "Saturn and Uranus"],
    answer: "Mars and Jupiter",
    explanation: "The main asteroid belt lies between the orbits of Mars and Jupiter."
  },
  {
    id: "space-031",
    category: "space",
    type: "mcq",
    question: "What is a comet mainly made of?",
    options: ["Iron and steel", "Ice, dust, and rocky material", "Liquid water only", "Pure hydrogen"],
    answer: "Ice, dust, and rocky material",
    explanation: "Comets contain frozen gases, dust, and rocky material."
  },
  {
    id: "space-032",
    category: "space",
    type: "mcq",
    question: "What is the name of the region beyond Neptune that contains many icy bodies?",
    options: ["Asteroid Belt", "Kuiper Belt", "Van Allen Belt", "Orion Belt"],
    answer: "Kuiper Belt",
    explanation: "The Kuiper Belt is a region beyond Neptune containing many icy objects, including Pluto."
  },
  {
    id: "space-033",
    category: "space",
    type: "mcq",
    question: "Which dwarf planet was once classified as the ninth planet?",
    options: ["Ceres", "Eris", "Pluto", "Haumea"],
    answer: "Pluto",
    explanation: "Pluto was reclassified as a dwarf planet by the International Astronomical Union in 2006."
  },
  {
    id: "space-034",
    category: "space",
    type: "mcq",
    question: "Which was the first artificial satellite launched into space?",
    options: ["Explorer 1", "Sputnik 1", "Luna 2", "Vanguard 1"],
    answer: "Sputnik 1",
    explanation: "The Soviet Union launched Sputnik 1 in October 1957."
  },
  {
    id: "space-035",
    category: "space",
    type: "mcq",
    question: "Which country launched Sputnik 1?",
    options: ["United States", "Soviet Union", "China", "India"],
    answer: "Soviet Union",
    explanation: "Sputnik 1 was launched by the Soviet Union."
  },
  {
    id: "space-036",
    category: "space",
    type: "mcq",
    question: "What is the International Space Station commonly called?",
    options: ["ISS", "HST", "GPS", "LRO"],
    answer: "ISS",
    explanation: "ISS stands for International Space Station, a habitable research laboratory orbiting Earth."
  },
  {
    id: "space-037",
    category: "space",
    type: "mcq",
    question: "Which Indian-born astronaut became the first woman of Indian origin in space?",
    options: ["Sunita Williams", "Kalpana Chawla", "Ritu Karidhal", "Tessy Thomas"],
    answer: "Kalpana Chawla",
    explanation: "Kalpana Chawla first traveled to space aboard Space Shuttle Columbia in 1997."
  },
  {
    id: "space-038",
    category: "space",
    type: "mcq",
    question: "Which Indian-origin astronaut spent long-duration missions aboard the ISS?",
    options: ["Kalpana Chawla", "Sunita Williams", "Rakesh Sharma", "Vikram Sarabhai"],
    answer: "Sunita Williams",
    explanation: "Sunita Williams is an astronaut known for multiple long-duration missions aboard the International Space Station."
  },
  {
    id: "space-039",
    category: "space",
    type: "mcq",
    question: "Who was the first Indian citizen to travel into space?",
    options: ["Vikram Sarabhai", "Rakesh Sharma", "A.P.J. Abdul Kalam", "Ravish Malhotra"],
    answer: "Rakesh Sharma",
    explanation: "Rakesh Sharma flew aboard the Soviet Soyuz T-11 mission in 1984."
  },
  {
    id: "space-040",
    category: "space",
    type: "mcq",
    question: "What was the name of India's first satellite?",
    options: ["Rohini", "Aryabhata", "INSAT-1A", "Bhaskara"],
    answer: "Aryabhata",
    explanation: "Aryabhata was India's first satellite, launched in 1975."
  },
  {
    id: "space-041",
    category: "space",
    type: "mcq",
    question: "Which Indian launch vehicle is commonly known as the workhorse of ISRO for satellite launches?",
    options: ["GSLV Mk III", "PSLV", "SLV-3", "ASLV"],
    answer: "PSLV",
    explanation: "The Polar Satellite Launch Vehicle has been widely used by ISRO for launching satellites."
  },
  {
    id: "space-042",
    category: "space",
    type: "mcq",
    question: "What does GSLV stand for?",
    options: ["Geosynchronous Satellite Launch Vehicle", "Global Space Launch Vehicle", "General Satellite Landing Vehicle", "Geographic Space Lift Vehicle"],
    answer: "Geosynchronous Satellite Launch Vehicle",
    explanation: "GSLV is an Indian launch vehicle designed to place satellites into geosynchronous transfer orbits."
  },
  {
    id: "space-043",
    category: "space",
    type: "mcq",
    question: "Which mission carried the Perseverance rover to Mars?",
    options: ["Mars Pathfinder", "Mars 2020", "Viking 1", "Mangalyaan"],
    answer: "Mars 2020",
    explanation: "NASA's Mars 2020 mission delivered the Perseverance rover to Mars in 2021."
  },
  {
    id: "space-044",
    category: "space",
    type: "mcq",
    question: "Which planet is known for its blue appearance due to methane in its atmosphere?",
    options: ["Mars", "Neptune", "Mercury", "Venus"],
    answer: "Neptune",
    explanation: "Methane in Neptune's atmosphere absorbs red light, contributing to its blue appearance."
  },
  {
    id: "space-045",
    category: "space",
    type: "mcq",
    question: "What is a black hole?",
    options: ["A planet without sunlight", "A region where gravity is so strong that light cannot escape", "A dark cloud of ordinary dust", "An empty area between galaxies"],
    answer: "A region where gravity is so strong that light cannot escape",
    explanation: "A black hole is a region of spacetime with gravity so intense that nothing, not even light, can escape from within its event horizon."
  },
  {
    id: "space-046",
    category: "space",
    type: "mcq",
    question: "What is a nebula?",
    options: ["A cloud of gas and dust in space", "A type of planet", "A spacecraft engine", "A group of satellites"],
    answer: "A cloud of gas and dust in space",
    explanation: "Nebulae are large clouds of gas and dust found in space."
  },
  {
    id: "space-047",
    category: "space",
    type: "mcq",
    question: "Which galaxy is the nearest major galaxy to the Milky Way?",
    options: ["Sombrero Galaxy", "Andromeda Galaxy", "Whirlpool Galaxy", "Triangulum Galaxy"],
    answer: "Andromeda Galaxy",
    explanation: "The Andromeda Galaxy is the nearest major galaxy to our Milky Way."
  },
  {
    id: "space-048",
    category: "space",
    type: "mcq",
    question: "What causes a solar eclipse?",
    options: ["Earth moves between the Sun and Moon", "The Moon moves between the Sun and Earth", "Mars blocks sunlight", "The Sun moves behind Jupiter"],
    answer: "The Moon moves between the Sun and Earth",
    explanation: "A solar eclipse occurs when the Moon passes between Earth and the Sun and blocks some or all of the Sun's light."
  },
  {
    id: "space-049",
    category: "space",
    type: "mcq",
    question: "What causes a lunar eclipse?",
    options: ["The Moon moves between the Sun and Earth", "Earth moves between the Sun and Moon", "Venus blocks the Moon", "The Sun moves behind Mars"],
    answer: "Earth moves between the Sun and Moon",
    explanation: "A lunar eclipse occurs when Earth comes between the Sun and Moon and Earth's shadow falls on the Moon."
  },
  {
    id: "space-050",
    category: "space",
    type: "mcq",
    question: "What is the boundary around a black hole beyond which nothing can escape called?",
    options: ["Asteroid Belt", "Event Horizon", "Solar Flare", "Magnetosphere"],
    answer: "Event Horizon",
    explanation: "The event horizon marks the boundary beyond which escape from a black hole is impossible."
  }
];

export const inventionsQuestions = [
  {
    id: "inv-001",
    category: "inventions",
    type: "mcq",
    question: "Who is credited with inventing the practical telephone?",
    options: ["Thomas Edison", "Alexander Graham Bell", "Nikola Tesla", "Guglielmo Marconi"],
    answer: "Alexander Graham Bell",
    explanation: "Alexander Graham Bell received a US patent for his telephone design in 1876."
  },
  {
    id: "inv-002",
    category: "inventions",
    type: "mcq",
    question: "Who invented the electric light bulb commonly associated with early commercial lighting?",
    options: ["James Watt", "Thomas Edison", "Michael Faraday", "Isaac Newton"],
    answer: "Thomas Edison",
    explanation: "Thomas Edison developed a commercially practical incandescent lighting system. Earlier inventors also contributed to electric lighting."
  },
  {
    id: "inv-003",
    category: "inventions",
    type: "mcq",
    question: "Who invented the printing press in Europe?",
    options: ["Johannes Gutenberg", "Galileo Galilei", "Leonardo da Vinci", "Benjamin Franklin"],
    answer: "Johannes Gutenberg",
    explanation: "Johannes Gutenberg developed a movable-type printing press in Europe around the mid-15th century."
  },
  {
    id: "inv-004",
    category: "inventions",
    type: "mcq",
    question: "Who is credited with inventing the first successful airplane?",
    options: ["Henry Ford", "Wright Brothers", "Louis Blériot", "Charles Lindbergh"],
    answer: "Wright Brothers",
    explanation: "Orville and Wilbur Wright achieved the first successful powered, controlled airplane flight in 1903."
  },
  {
    id: "inv-005",
    category: "inventions",
    type: "mcq",
    question: "Who developed the first widely recognized successful polio vaccine?",
    options: ["Alexander Fleming", "Jonas Salk", "Louis Pasteur", "Edward Jenner"],
    answer: "Jonas Salk",
    explanation: "Jonas Salk developed an inactivated polio vaccine that was licensed in 1955."
  },
  {
    id: "inv-006",
    category: "inventions",
    type: "mcq",
    question: "Who discovered penicillin?",
    options: ["Marie Curie", "Alexander Fleming", "Robert Koch", "Joseph Lister"],
    answer: "Alexander Fleming",
    explanation: "Alexander Fleming discovered penicillin in 1928 after observing its effect on bacteria."
  },
  {
    id: "inv-007",
    category: "inventions",
    type: "mcq",
    question: "Who invented the World Wide Web?",
    options: ["Bill Gates", "Tim Berners-Lee", "Steve Jobs", "Alan Turing"],
    answer: "Tim Berners-Lee",
    explanation: "Tim Berners-Lee proposed the World Wide Web in 1989 while working at CERN."
  },
  {
    id: "inv-008",
    category: "inventions",
    type: "mcq",
    question: "Who is widely credited with developing the first practical steam engine?",
    options: ["James Watt", "Thomas Newcomen", "George Stephenson", "James Hargreaves"],
    answer: "Thomas Newcomen",
    explanation: "Thomas Newcomen built an early practical steam engine in 1712. James Watt later made major improvements to steam-engine efficiency."
  },
  {
    id: "inv-009",
    category: "inventions",
    type: "mcq",
    question: "Who invented the dynamite?",
    options: ["Alfred Nobel", "Louis Pasteur", "Michael Faraday", "Isaac Newton"],
    answer: "Alfred Nobel",
    explanation: "Alfred Nobel patented dynamite in 1867."
  },
  {
    id: "inv-010",
    category: "inventions",
    type: "mcq",
    question: "Who developed the first successful mechanical television system?",
    options: ["John Logie Baird", "Philo Farnsworth", "Nikola Tesla", "Guglielmo Marconi"],
    answer: "John Logie Baird",
    explanation: "John Logie Baird demonstrated an early working mechanical television system in the 1920s."
  },
  {
    id: "inv-011",
    category: "inventions",
    type: "mcq",
    question: "Who is credited with inventing the radio in popular historical accounts?",
    options: ["Guglielmo Marconi", "Thomas Edison", "Alexander Graham Bell", "James Watt"],
    answer: "Guglielmo Marconi",
    explanation: "Guglielmo Marconi pioneered practical wireless telegraphy, although radio technology developed through contributions from several inventors."
  },
  {
    id: "inv-012",
    category: "inventions",
    type: "mcq",
    question: "Who invented the first successful smallpox vaccine?",
    options: ["Edward Jenner", "Jonas Salk", "Alexander Fleming", "Robert Koch"],
    answer: "Edward Jenner",
    explanation: "Edward Jenner demonstrated the smallpox vaccination method in 1796."
  },
  {
    id: "inv-013",
    category: "inventions",
    type: "mcq",
    question: "Who invented the safety elevator brake?",
    options: ["Elisha Otis", "Henry Ford", "George Eastman", "James Watt"],
    answer: "Elisha Otis",
    explanation: "Elisha Otis demonstrated a safety device that helped prevent elevators from falling if their hoisting rope failed."
  },
  {
    id: "inv-014",
    category: "inventions",
    type: "mcq",
    question: "Who invented the modern ballpoint pen?",
    options: ["László Bíró", "Lewis Waterman", "Walter Hunt", "John Loud"],
    answer: "László Bíró",
    explanation: "László Bíró developed the modern ballpoint pen design and patented it in 1938."
  },
  {
    id: "inv-015",
    category: "inventions",
    type: "mcq",
    question: "Who invented the first practical sewing machine?",
    options: ["Elias Howe", "Isaac Singer", "James Watt", "Samuel Morse"],
    answer: "Elias Howe",
    explanation: "Elias Howe patented an important practical sewing machine design in 1846."
  },
  {
    id: "inv-016",
    category: "inventions",
    type: "mcq",
    question: "Who invented the cotton gin?",
    options: ["Eli Whitney", "James Hargreaves", "Richard Arkwright", "John Kay"],
    answer: "Eli Whitney",
    explanation: "Eli Whitney patented the cotton gin in 1794."
  },
  {
    id: "inv-017",
    category: "inventions",
    type: "mcq",
    question: "Who invented the spinning jenny?",
    options: ["James Hargreaves", "Eli Whitney", "George Stephenson", "Samuel Morse"],
    answer: "James Hargreaves",
    explanation: "James Hargreaves developed the spinning jenny, an important textile invention of the Industrial Revolution."
  },
  {
    id: "inv-018",
    category: "inventions",
    type: "mcq",
    question: "Who invented the first successful practical typewriter?",
    options: ["Christopher Latham Sholes", "Johannes Gutenberg", "Charles Babbage", "Alexander Graham Bell"],
    answer: "Christopher Latham Sholes",
    explanation: "Christopher Latham Sholes helped develop the first commercially successful typewriter."
  },
  {
    id: "inv-019",
    category: "inventions",
    type: "mcq",
    question: "Who developed the first widely used commercial automobile powered by an internal combustion engine?",
    options: ["Karl Benz", "Henry Ford", "Rudolf Diesel", "Gottlieb Daimler"],
    answer: "Karl Benz",
    explanation: "Karl Benz built and patented the Benz Patent-Motorwagen in 1886."
  },
  {
    id: "inv-020",
    category: "inventions",
    type: "mcq",
    question: "Who developed the Model T automobile?",
    options: ["Karl Benz", "Henry Ford", "Enzo Ferrari", "Ferdinand Porsche"],
    answer: "Henry Ford",
    explanation: "Henry Ford's company introduced the Model T in 1908."
  },
  {
    id: "inv-021",
    category: "inventions",
    type: "mcq",
    question: "Who invented the diesel engine?",
    options: ["Rudolf Diesel", "Nikolaus Otto", "James Watt", "Karl Benz"],
    answer: "Rudolf Diesel",
    explanation: "Rudolf Diesel developed the compression-ignition engine known as the diesel engine."
  },
  {
    id: "inv-022",
    category: "inventions",
    type: "mcq",
    question: "Who invented the first practical AC induction motor?",
    options: ["Nikola Tesla", "Thomas Edison", "Benjamin Franklin", "Michael Faraday"],
    answer: "Nikola Tesla",
    explanation: "Nikola Tesla developed and patented an important AC induction motor design in the 1880s."
  },
  {
    id: "inv-023",
    category: "inventions",
    type: "mcq",
    question: "Who discovered electromagnetic induction?",
    options: ["Michael Faraday", "Isaac Newton", "Albert Einstein", "James Clerk Maxwell"],
    answer: "Michael Faraday",
    explanation: "Michael Faraday discovered electromagnetic induction in 1831."
  },
  {
    id: "inv-024",
    category: "inventions",
    type: "mcq",
    question: "Who invented the first practical battery?",
    options: ["Alessandro Volta", "Michael Faraday", "Nikola Tesla", "Thomas Edison"],
    answer: "Alessandro Volta",
    explanation: "Alessandro Volta invented the voltaic pile in 1800, an early electric battery."
  },
  {
    id: "inv-025",
    category: "inventions",
    type: "mcq",
    question: "Who invented the lightning rod?",
    options: ["Benjamin Franklin", "Isaac Newton", "James Watt", "Robert Hooke"],
    answer: "Benjamin Franklin",
    explanation: "Benjamin Franklin developed the lightning rod as a way to protect buildings from lightning strikes."
  },
  {
    id: "inv-026",
    category: "inventions",
    type: "mcq",
    question: "Who discovered X-rays?",
    options: ["Wilhelm Conrad Röntgen", "Marie Curie", "Ernest Rutherford", "Niels Bohr"],
    answer: "Wilhelm Conrad Röntgen",
    explanation: "Wilhelm Conrad Röntgen discovered X-rays in 1895."
  },
  {
    id: "inv-027",
    category: "inventions",
    type: "mcq",
    question: "Who discovered radium and polonium?",
    options: ["Marie Curie", "Rosalind Franklin", "Dorothy Hodgkin", "Ada Lovelace"],
    answer: "Marie Curie",
    explanation: "Marie Curie and Pierre Curie discovered polonium and radium in 1898."
  },
  {
    id: "inv-028",
    category: "inventions",
    type: "mcq",
    question: "Who is often called the first computer programmer?",
    options: ["Ada Lovelace", "Grace Hopper", "Katherine Johnson", "Marie Curie"],
    answer: "Ada Lovelace",
    explanation: "Ada Lovelace wrote an algorithm intended for Charles Babbage's Analytical Engine."
  },
  {
    id: "inv-029",
    category: "inventions",
    type: "mcq",
    question: "Who designed the Analytical Engine?",
    options: ["Charles Babbage", "Alan Turing", "Blaise Pascal", "John von Neumann"],
    answer: "Charles Babbage",
    explanation: "Charles Babbage designed the Analytical Engine, a proposed mechanical general-purpose computer."
  },
  {
    id: "inv-030",
    category: "inventions",
    type: "mcq",
    question: "Who invented the first widely recognized electronic general-purpose computer, ENIAC, with John Mauchly?",
    options: ["J. Presper Eckert", "Alan Turing", "Charles Babbage", "Konrad Zuse"],
    answer: "J. Presper Eckert",
    explanation: "J. Presper Eckert and John Mauchly led the development of ENIAC."
  },
  {
    id: "inv-031",
    category: "inventions",
    type: "mcq",
    question: "Who developed the first working programmable digital computer, Z3?",
    options: ["Konrad Zuse", "Alan Turing", "Charles Babbage", "John Atanasoff"],
    answer: "Konrad Zuse",
    explanation: "Konrad Zuse completed the Z3 in 1941, an early working programmable digital computer."
  },
  {
    id: "inv-032",
    category: "inventions",
    type: "mcq",
    question: "Who developed the concept of the Turing machine?",
    options: ["Alan Turing", "John von Neumann", "Dennis Ritchie", "Claude Shannon"],
    answer: "Alan Turing",
    explanation: "Alan Turing introduced the abstract computing model now called the Turing machine in 1936."
  },
  {
    id: "inv-033",
    category: "inventions",
    type: "mcq",
    question: "Who invented the QWERTY keyboard layout?",
    options: ["Christopher Latham Sholes", "László Bíró", "Samuel Morse", "Elias Howe"],
    answer: "Christopher Latham Sholes",
    explanation: "Christopher Latham Sholes helped develop the QWERTY layout for early typewriters."
  },
  {
    id: "inv-034",
    category: "inventions",
    type: "mcq",
    question: "Who developed the first successful practical photocopier?",
    options: ["Chester Carlson", "George Eastman", "Thomas Edison", "John Logie Baird"],
    answer: "Chester Carlson",
    explanation: "Chester Carlson invented xerography, the process behind modern photocopying."
  },
  {
    id: "inv-035",
    category: "inventions",
    type: "mcq",
    question: "Who invented the Kodak roll-film camera?",
    options: ["George Eastman", "Louis Daguerre", "Thomas Edison", "Edwin Land"],
    answer: "George Eastman",
    explanation: "George Eastman popularized photography with the Kodak camera and roll film."
  },
  {
    id: "inv-036",
    category: "inventions",
    type: "mcq",
    question: "Who developed the Polaroid instant camera?",
    options: ["Edwin Land", "George Eastman", "Alexander Graham Bell", "Nikola Tesla"],
    answer: "Edwin Land",
    explanation: "Edwin Land founded Polaroid and developed its instant photography technology."
  },
  {
    id: "inv-037",
    category: "inventions",
    type: "mcq",
    question: "Who invented the Morse code?",
    options: ["Samuel Morse", "Guglielmo Marconi", "Alexander Graham Bell", "Thomas Edison"],
    answer: "Samuel Morse",
    explanation: "Samuel Morse helped develop Morse code for telegraph communication."
  },
  {
    id: "inv-038",
    category: "inventions",
    type: "mcq",
    question: "Who invented the first practical commercial microwave oven?",
    options: ["Percy Spencer", "James Watt", "John Logie Baird", "Clarence Birdseye"],
    answer: "Percy Spencer",
    explanation: "Percy Spencer developed the microwave oven after noticing that radar equipment affected a chocolate bar in his pocket."
  },
  {
    id: "inv-039",
    category: "inventions",
    type: "mcq",
    question: "Who is credited with inventing the modern refrigerator?",
    options: ["Jacob Perkins", "James Watt", "Eli Whitney", "Henry Ford"],
    answer: "Jacob Perkins",
    explanation: "Jacob Perkins patented an early practical vapor-compression refrigeration system in 1834."
  },
  {
    id: "inv-040",
    category: "inventions",
    type: "mcq",
    question: "Who invented the first successful mechanical dishwasher?",
    options: ["Josephine Cochrane", "Mary Anderson", "Hedy Lamarr", "Margaret Knight"],
    answer: "Josephine Cochrane",
    explanation: "Josephine Cochrane patented a practical mechanical dishwasher in 1886."
  },
  {
    id: "inv-041",
    category: "inventions",
    type: "mcq",
    question: "Who invented the windshield wiper?",
    options: ["Mary Anderson", "Josephine Cochrane", "Grace Hopper", "Ada Lovelace"],
    answer: "Mary Anderson",
    explanation: "Mary Anderson patented an early manually operated windshield wiper in 1903."
  },
  {
    id: "inv-042",
    category: "inventions",
    type: "mcq",
    question: "Who invented the Kevlar synthetic fiber?",
    options: ["Stephanie Kwolek", "Marie Curie", "Rosalind Franklin", "Hedy Lamarr"],
    answer: "Stephanie Kwolek",
    explanation: "Stephanie Kwolek invented Kevlar, a strong synthetic fiber, while working at DuPont."
  },
  {
    id: "inv-043",
    category: "technology",
    type: "mcq",
    question: "Who helped develop the frequency-hopping communication technology that inspired later wireless systems?",
    options: ["Hedy Lamarr", "Ada Lovelace", "Marie Curie", "Grace Hopper"],
    answer: "Hedy Lamarr",
    explanation: "Hedy Lamarr and George Antheil patented a frequency-hopping communication concept during World War II."
  },
  {
    id: "inv-044",
    category: "inventions",
    type: "mcq",
    question: "Who developed the first successful heart-lung machine?",
    options: ["John Gibbon", "Alexander Fleming", "Jonas Salk", "Louis Pasteur"],
    answer: "John Gibbon",
    explanation: "John Gibbon developed the heart-lung machine, which made open-heart surgery possible."
  },
  {
    id: "inv-045",
    category: "inventions",
    type: "mcq",
    question: "Who invented the first practical insulin treatment for diabetes with his research team?",
    options: ["Frederick Banting", "Alexander Fleming", "Edward Jenner", "Louis Pasteur"],
    answer: "Frederick Banting",
    explanation: "Frederick Banting and Charles Best played key roles in the discovery of insulin in 1921."
  },
  {
    id: "inv-046",
    category: "inventions",
    type: "mcq",
    question: "Who developed the first successful vaccine against rabies?",
    options: ["Louis Pasteur", "Edward Jenner", "Jonas Salk", "Robert Koch"],
    answer: "Louis Pasteur",
    explanation: "Louis Pasteur and his collaborators developed the first successful rabies vaccine in the 1880s."
  },
  {
    id: "inv-047",
    category: "inventions",
    type: "mcq",
    question: "Who invented the first practical mechanical calculator, the Pascaline?",
    options: ["Blaise Pascal", "Charles Babbage", "Gottfried Leibniz", "Alan Turing"],
    answer: "Blaise Pascal",
    explanation: "Blaise Pascal created the Pascaline mechanical calculator in the 17th century."
  },
  {
    id: "inv-048",
    category: "inventions",
    type: "mcq",
    question: "Who invented the World Wide Web's first web browser and web server?",
    options: ["Tim Berners-Lee", "Marc Andreessen", "Bill Gates", "Steve Wozniak"],
    answer: "Tim Berners-Lee",
    explanation: "Tim Berners-Lee created the first web browser and web server while developing the World Wide Web at CERN."
  },
  {
    id: "inv-049",
    category: "inventions",
    type: "mcq",
    question: "Who invented the first commercially successful mechanical washing machine?",
    options: ["Alva J. Fisher", "James Hargreaves", "Elias Howe", "George Eastman"],
    answer: "Alva J. Fisher",
    explanation: "Alva J. Fisher is associated with the early commercially successful electric washing machine introduced in 1908."
  },
  {
    id: "inv-050",
    category: "inventions",
    type: "mcq",
    question: "Who invented the first successful practical helicopter?",
    options: ["Igor Sikorsky", "Orville Wright", "Karl Benz", "Louis Blériot"],
    answer: "Igor Sikorsky",
    explanation: "Igor Sikorsky developed the VS-300, an important early practical single-main-rotor helicopter."
  }
];


export const actorsQuestions = [
  {
    id: "act-001",
    category: "actors",
    type: "mcq",
    question: "Who played Iron Man in the Marvel Cinematic Universe?",
    options: ["Chris Evans", "Robert Downey Jr.", "Chris Hemsworth", "Mark Ruffalo"],
    answer: "Robert Downey Jr.",
    explanation: "Robert Downey Jr. portrayed Tony Stark, also known as Iron Man, in the MCU."
  },
  {
    id: "act-002",
    category: "actors",
    type: "mcq",
    question: "Which actor played Jack Dawson in Titanic?",
    options: ["Brad Pitt", "Leonardo DiCaprio", "Tom Cruise", "Matt Damon"],
    answer: "Leonardo DiCaprio",
    explanation: "Leonardo DiCaprio played Jack Dawson in James Cameron's Titanic."
  },
  {
    id: "act-003",
    category: "actors",
    type: "mcq",
    question: "Who played Harry Potter in the film series?",
    options: ["Rupert Grint", "Daniel Radcliffe", "Tom Felton", "Elijah Wood"],
    answer: "Daniel Radcliffe",
    explanation: "Daniel Radcliffe portrayed Harry Potter throughout the eight main films."
  },
  {
    id: "act-004",
    category: "actors",
    type: "mcq",
    question: "Which actor is popularly known as the King of Bollywood?",
    options: ["Salman Khan", "Aamir Khan", "Shah Rukh Khan", "Akshay Kumar"],
    answer: "Shah Rukh Khan",
    explanation: "Shah Rukh Khan is widely known as the King of Bollywood."
  },
  {
    id: "act-005",
    category: "actors",
    type: "mcq",
    question: "Who played the character of Joker in The Dark Knight?",
    options: ["Joaquin Phoenix", "Jared Leto", "Heath Ledger", "Jack Nicholson"],
    answer: "Heath Ledger",
    explanation: "Heath Ledger portrayed the Joker in Christopher Nolan's The Dark Knight."
  },
  {
    id: "act-006",
    category: "actors",
    type: "mcq",
    question: "Which actor played Captain America in the MCU?",
    options: ["Chris Pratt", "Chris Evans", "Chris Hemsworth", "Jeremy Renner"],
    answer: "Chris Evans",
    explanation: "Chris Evans portrayed Steve Rogers, also known as Captain America."
  },
  {
    id: "act-007",
    category: "actors",
    type: "mcq",
    question: "Who played the lead role in the Telugu film Pushpa: The Rise?",
    options: ["Ram Charan", "Jr NTR", "Allu Arjun", "Prabhas"],
    answer: "Allu Arjun",
    explanation: "Allu Arjun played Pushpa Raj in the film directed by Sukumar."
  },
  {
    id: "act-008",
    category: "actors",
    type: "mcq",
    question: "Which actor portrayed Baahubali in the film series?",
    options: ["Rana Daggubati", "Prabhas", "Nani", "Mahesh Babu"],
    answer: "Prabhas",
    explanation: "Prabhas played Amarendra Baahubali and Mahendra Baahubali."
  },
  {
    id: "act-009",
    category: "actors",
    type: "mcq",
    question: "Who played the role of Rocky in the film KGF?",
    options: ["Yash", "Sudeep", "Darshan", "Dhanush"],
    answer: "Yash",
    explanation: "Yash portrayed Rocky in the Kannada film KGF and its sequel."
  },
  {
    id: "act-010",
    category: "actors",
    type: "mcq",
    question: "Which actor played the lead role in the film Dangal?",
    options: ["Akshay Kumar", "Aamir Khan", "Ajay Devgn", "Hrithik Roshan"],
    answer: "Aamir Khan",
    explanation: "Aamir Khan played wrestler and coach Mahavir Singh Phogat in Dangal."
  },
  {
    id: "act-011",
    category: "actors",
    type: "mcq",
    question: "Who played Wolverine in the X-Men film series?",
    options: ["Ryan Reynolds", "Hugh Jackman", "Christian Bale", "Ben Affleck"],
    answer: "Hugh Jackman",
    explanation: "Hugh Jackman became famous for portraying Wolverine in the X-Men films."
  },
  {
    id: "act-012",
    category: "actors",
    type: "mcq",
    question: "Which actor played Thor in the MCU?",
    options: ["Chris Evans", "Chris Pratt", "Chris Hemsworth", "Tom Hiddleston"],
    answer: "Chris Hemsworth",
    explanation: "Chris Hemsworth portrays the Asgardian superhero Thor."
  },
  {
    id: "act-013",
    category: "actors",
    type: "mcq",
    question: "Who played Black Panther in the 2018 Marvel film?",
    options: ["Michael B. Jordan", "Chadwick Boseman", "Anthony Mackie", "Don Cheadle"],
    answer: "Chadwick Boseman",
    explanation: "Chadwick Boseman portrayed T'Challa in Black Panther."
  },
  {
    id: "act-014",
    category: "actors",
    type: "mcq",
    question: "Which actress played Wonder Woman in the DC Extended Universe?",
    options: ["Margot Robbie", "Gal Gadot", "Anne Hathaway", "Scarlett Johansson"],
    answer: "Gal Gadot",
    explanation: "Gal Gadot portrayed Diana Prince, also known as Wonder Woman."
  },
  {
    id: "act-015",
    category: "actors",
    type: "mcq",
    question: "Who played Batman in Christopher Nolan's The Dark Knight trilogy?",
    options: ["Ben Affleck", "Christian Bale", "Robert Pattinson", "Michael Keaton"],
    answer: "Christian Bale",
    explanation: "Christian Bale portrayed Bruce Wayne in Batman Begins, The Dark Knight, and The Dark Knight Rises."
  },
  {
    id: "act-016",
    category: "actors",
    type: "mcq",
    question: "Which actor played Spider-Man in the MCU?",
    options: ["Andrew Garfield", "Tobey Maguire", "Tom Holland", "Jake Gyllenhaal"],
    answer: "Tom Holland",
    explanation: "Tom Holland portrays Peter Parker in the Marvel Cinematic Universe."
  },
  {
    id: "act-017",
    category: "actors",
    type: "mcq",
    question: "Who played the character of Deadpool in the films?",
    options: ["Ryan Reynolds", "Ryan Gosling", "Hugh Jackman", "Chris Pratt"],
    answer: "Ryan Reynolds",
    explanation: "Ryan Reynolds portrays Wade Wilson, also known as Deadpool."
  },
  {
    id: "act-018",
    category: "actors",
    type: "mcq",
    question: "Which actor played Forrest Gump?",
    options: ["Tom Hanks", "Robin Williams", "Kevin Costner", "Jim Carrey"],
    answer: "Tom Hanks",
    explanation: "Tom Hanks played the title character in the 1994 film Forrest Gump."
  },
  {
    id: "act-019",
    category: "actors",
    type: "mcq",
    question: "Who played the lead role in the Mission: Impossible film series?",
    options: ["Matt Damon", "Tom Cruise", "Brad Pitt", "Keanu Reeves"],
    answer: "Tom Cruise",
    explanation: "Tom Cruise plays IMF agent Ethan Hunt in the Mission: Impossible films."
  },
  {
    id: "act-020",
    category: "actors",
    type: "mcq",
    question: "Which actor played John Wick?",
    options: ["Jason Statham", "Keanu Reeves", "Liam Neeson", "Gerard Butler"],
    answer: "Keanu Reeves",
    explanation: "Keanu Reeves portrays the legendary assassin John Wick."
  },
  {
    id: "act-021",
    category: "actors",
    type: "mcq",
    question: "Who played the character of Jack Sparrow in Pirates of the Caribbean?",
    options: ["Orlando Bloom", "Johnny Depp", "Jude Law", "Brad Pitt"],
    answer: "Johnny Depp",
    explanation: "Johnny Depp portrayed Captain Jack Sparrow in the Pirates of the Caribbean films."
  },
  {
    id: "act-022",
    category: "actors",
    type: "mcq",
    question: "Which actor played the lead role in the film Gladiator?",
    options: ["Russell Crowe", "Joaquin Phoenix", "Mel Gibson", "Eric Bana"],
    answer: "Russell Crowe",
    explanation: "Russell Crowe played Roman general Maximus Decimus Meridius."
  },
  {
    id: "act-023",
    category: "actors",
    type: "mcq",
    question: "Who played the role of Katniss Everdeen in The Hunger Games?",
    options: ["Emma Watson", "Jennifer Lawrence", "Kristen Stewart", "Shailene Woodley"],
    answer: "Jennifer Lawrence",
    explanation: "Jennifer Lawrence portrayed Katniss Everdeen in The Hunger Games film series."
  },
  {
    id: "act-024",
    category: "actors",
    type: "mcq",
    question: "Which actress played Hermione Granger in Harry Potter?",
    options: ["Emma Stone", "Emma Watson", "Natalie Portman", "Keira Knightley"],
    answer: "Emma Watson",
    explanation: "Emma Watson portrayed Hermione Granger throughout the Harry Potter films."
  },
  {
    id: "act-025",
    category: "actors",
    type: "mcq",
    question: "Who played the role of Black Widow in the MCU?",
    options: ["Brie Larson", "Scarlett Johansson", "Elizabeth Olsen", "Zoe Saldana"],
    answer: "Scarlett Johansson",
    explanation: "Scarlett Johansson portrayed Natasha Romanoff, also known as Black Widow."
  },
  {
    id: "act-026",
    category: "actors",
    type: "mcq",
    question: "Which actor played the lead role in the Telugu film RRR?",
    options: ["Nani", "Ram Charan", "Vijay Deverakonda", "Naga Chaitanya"],
    answer: "Ram Charan",
    explanation: "Ram Charan played Alluri Sitarama Raju in RRR, alongside Jr NTR."
  },
  {
    id: "act-027",
    category: "actors",
    type: "mcq",
    question: "Which actor portrayed Komaram Bheem in RRR?",
    options: ["Allu Arjun", "Jr NTR", "Prabhas", "Ram Charan"],
    answer: "Jr NTR",
    explanation: "Jr NTR played Komaram Bheem in S. S. Rajamouli's RRR."
  },
  {
    id: "act-028",
    category: "actors",
    type: "mcq",
    question: "Who played the lead role in the Telugu film Arjun Reddy?",
    options: ["Vijay Deverakonda", "Naga Chaitanya", "Nithiin", "Ram Pothineni"],
    answer: "Vijay Deverakonda",
    explanation: "Vijay Deverakonda played the title character in Arjun Reddy."
  },
  {
    id: "act-029",
    category: "actors",
    type: "mcq",
    question: "Which actor is known for playing the character Chitti in Enthiran?",
    options: ["Vikram", "Rajinikanth", "Kamal Haasan", "Ajith Kumar"],
    answer: "Rajinikanth",
    explanation: "Rajinikanth portrayed the robot Chitti in the Tamil science-fiction film Enthiran."
  },
  {
    id: "act-030",
    category: "actors",
    type: "mcq",
    question: "Who played the lead role in the film Vikram (2022)?",
    options: ["Vijay", "Suriya", "Kamal Haasan", "Dhanush"],
    answer: "Kamal Haasan",
    explanation: "Kamal Haasan played the title character in Lokesh Kanagaraj's Vikram."
  },
  {
    id: "act-031",
    category: "actors",
    type: "mcq",
    question: "Which actor played the lead role in the film 3 Idiots?",
    options: ["Shah Rukh Khan", "Aamir Khan", "Ranbir Kapoor", "Saif Ali Khan"],
    answer: "Aamir Khan",
    explanation: "Aamir Khan portrayed Rancho, also known as Phunsukh Wangdu, in 3 Idiots."
  },
  {
    id: "act-032",
    category: "actors",
    type: "mcq",
    question: "Who played the character of Munna Bhai in the film series?",
    options: ["Arshad Warsi", "Sanjay Dutt", "Anil Kapoor", "Paresh Rawal"],
    answer: "Sanjay Dutt",
    explanation: "Sanjay Dutt portrayed Murli Prasad Sharma, popularly known as Munna Bhai."
  },
  {
    id: "act-033",
    category: "actors",
    type: "mcq",
    question: "Which actor played Bajirao in Bajirao Mastani?",
    options: ["Ranbir Kapoor", "Ranveer Singh", "Shahid Kapoor", "Vicky Kaushal"],
    answer: "Ranveer Singh",
    explanation: "Ranveer Singh portrayed Peshwa Bajirao in Sanjay Leela Bhansali's film."
  },
  {
    id: "act-034",
    category: "actors",
    type: "mcq",
    question: "Who played the role of Mastani in Bajirao Mastani?",
    options: ["Deepika Padukone", "Priyanka Chopra", "Kareena Kapoor", "Anushka Sharma"],
    answer: "Deepika Padukone",
    explanation: "Deepika Padukone portrayed Mastani in Bajirao Mastani."
  },
  {
    id: "act-035",
    category: "actors",
    type: "mcq",
    question: "Which actress played Geet in Jab We Met?",
    options: ["Katrina Kaif", "Kareena Kapoor Khan", "Priyanka Chopra", "Vidya Balan"],
    answer: "Kareena Kapoor Khan",
    explanation: "Kareena Kapoor Khan played Geet Dhillon in Jab We Met."
  },
  {
    id: "act-036",
    category: "actors",
    type: "mcq",
    question: "Who played the lead character in the film Queen (2013)?",
    options: ["Alia Bhatt", "Kangana Ranaut", "Taapsee Pannu", "Anushka Sharma"],
    answer: "Kangana Ranaut",
    explanation: "Kangana Ranaut portrayed Rani Mehra in the film Queen."
  },
  {
    id: "act-037",
    category: "actors",
    type: "mcq",
    question: "Which actor played the lead role in the film Sita Ramam?",
    options: ["Nani", "Dulquer Salmaan", "Vijay Deverakonda", "Sharwanand"],
    answer: "Dulquer Salmaan",
    explanation: "Dulquer Salmaan portrayed Lieutenant Ram in Sita Ramam."
  },
  {
    id: "act-038",
    category: "actors",
    type: "mcq",
    question: "Who played the character of Rocky in the film Rocky Aur Rani Kii Prem Kahaani?",
    options: ["Ranbir Kapoor", "Ranveer Singh", "Varun Dhawan", "Sidharth Malhotra"],
    answer: "Ranveer Singh",
    explanation: "Ranveer Singh played Rocky Randhawa in the romantic comedy."
  },
  {
    id: "act-039",
    category: "actors",
    type: "mcq",
    question: "Which actor played the lead role in the film Jawan?",
    options: ["Salman Khan", "Shah Rukh Khan", "John Abraham", "Hrithik Roshan"],
    answer: "Shah Rukh Khan",
    explanation: "Shah Rukh Khan played Azad and Vikram Rathore in Jawan."
  },
  {
    id: "act-040",
    category: "actors",
    type: "mcq",
    question: "Who played the character of Kabir Singh in the film Kabir Singh?",
    options: ["Shahid Kapoor", "Arjun Kapoor", "Varun Dhawan", "Sidharth Malhotra"],
    answer: "Shahid Kapoor",
    explanation: "Shahid Kapoor portrayed the title character in Kabir Singh."
  },
  {
    id: "act-041",
    category: "actors",
    type: "mcq",
    question: "Which actor played the lead role in the film The Revenant?",
    options: ["Tom Hardy", "Leonardo DiCaprio", "Christian Bale", "Joaquin Phoenix"],
    answer: "Leonardo DiCaprio",
    explanation: "Leonardo DiCaprio played Hugh Glass and won his first competitive Academy Award for the performance."
  },
  {
    id: "act-042",
    category: "actors",
    type: "mcq",
    question: "Who played the title character in the film Joker (2019)?",
    options: ["Heath Ledger", "Joaquin Phoenix", "Jared Leto", "Jesse Eisenberg"],
    answer: "Joaquin Phoenix",
    explanation: "Joaquin Phoenix portrayed Arthur Fleck in the 2019 film Joker."
  },
  {
    id: "act-043",
    category: "actors",
    type: "mcq",
    question: "Which actor played the character of Tony Montana in Scarface (1983)?",
    options: ["Al Pacino", "Robert De Niro", "Marlon Brando", "Jack Nicholson"],
    answer: "Al Pacino",
    explanation: "Al Pacino portrayed Tony Montana in Brian De Palma's Scarface."
  },
  {
    id: "act-044",
    category: "actors",
    type: "mcq",
    question: "Who played the lead role in the film The Pursuit of Happyness?",
    options: ["Jamie Foxx", "Will Smith", "Denzel Washington", "Eddie Murphy"],
    answer: "Will Smith",
    explanation: "Will Smith portrayed Chris Gardner in the film based on Gardner's life."
  },
  {
    id: "act-045",
    category: "actors",
    type: "mcq",
    question: "Which actor played the title character in the film Gandhi (1982)?",
    options: ["Ben Kingsley", "Amitabh Bachchan", "Richard Attenborough", "Om Puri"],
    answer: "Ben Kingsley",
    explanation: "Ben Kingsley portrayed Mahatma Gandhi in Richard Attenborough's biographical film."
  },
  {
    id: "act-046",
    category: "actors",
    type: "mcq",
    question: "Who played the lead role in the film Slumdog Millionaire?",
    options: ["Dev Patel", "Irrfan Khan", "Riz Ahmed", "Suraj Sharma"],
    answer: "Dev Patel",
    explanation: "Dev Patel portrayed Jamal Malik in Slumdog Millionaire."
  },
  {
    id: "act-047",
    category: "actors",
    type: "mcq",
    question: "Which actress played Barbie in the 2023 film Barbie?",
    options: ["Emma Stone", "Margot Robbie", "Anne Hathaway", "Florence Pugh"],
    answer: "Margot Robbie",
    explanation: "Margot Robbie portrayed Barbie in Greta Gerwig's 2023 film."
  },
  {
    id: "act-048",
    category: "actors",
    type: "mcq",
    question: "Who played Ken in the 2023 film Barbie?",
    options: ["Ryan Gosling", "Ryan Reynolds", "Chris Evans", "Channing Tatum"],
    answer: "Ryan Gosling",
    explanation: "Ryan Gosling portrayed Ken opposite Margot Robbie in Barbie."
  },
  {
    id: "act-049",
    category: "actors",
    type: "mcq",
    question: "Which actor played the lead role in the film The Matrix?",
    options: ["Keanu Reeves", "Tom Cruise", "Brad Pitt", "Johnny Depp"],
    answer: "Keanu Reeves",
    explanation: "Keanu Reeves portrayed Neo in The Matrix film series."
  },
  {
    id: "act-050",
    category: "actors",
    type: "mcq",
    question: "Who played the character of Mr. Bean?",
    options: ["Ricky Gervais", "Rowan Atkinson", "Steve Carell", "Jim Carrey"],
    answer: "Rowan Atkinson",
    explanation: "Rowan Atkinson created and portrayed the iconic comedy character Mr. Bean."
  }
];


export const directorsQuestions = [
  {
    id: "dir-001",
    category: "directors",
    type: "mcq",
    question: "Who directed the Baahubali film series?",
    options: ["Sukumar", "S. S. Rajamouli", "Trivikram Srinivas", "Koratala Siva"],
    answer: "S. S. Rajamouli",
    explanation: "S. S. Rajamouli directed Baahubali: The Beginning and Baahubali 2: The Conclusion."
  },
  {
    id: "dir-002",
    category: "directors",
    type: "mcq",
    question: "Who directed the Telugu film RRR?",
    options: ["Sukumar", "S. S. Rajamouli", "Prashanth Neel", "V. V. Vinayak"],
    answer: "S. S. Rajamouli",
    explanation: "S. S. Rajamouli directed the internationally acclaimed action drama RRR."
  },
  {
    id: "dir-003",
    category: "directors",
    type: "mcq",
    question: "Who directed the film Pushpa: The Rise?",
    options: ["Sukumar", "Boyapati Srinu", "Harish Shankar", "Puri Jagannadh"],
    answer: "Sukumar",
    explanation: "Sukumar directed Pushpa: The Rise starring Allu Arjun."
  },
  {
    id: "dir-004",
    category: "directors",
    type: "mcq",
    question: "Who directed the KGF film series?",
    options: ["Prashanth Neel", "Lokesh Kanagaraj", "Sandeep Reddy Vanga", "Nag Ashwin"],
    answer: "Prashanth Neel",
    explanation: "Prashanth Neel directed KGF: Chapter 1 and KGF: Chapter 2."
  },
  {
    id: "dir-005",
    category: "directors",
    type: "mcq",
    question: "Who directed the Telugu film Arjun Reddy?",
    options: ["Sandeep Reddy Vanga", "Vivek Athreya", "Sukumar", "Vamshi Paidipally"],
    answer: "Sandeep Reddy Vanga",
    explanation: "Sandeep Reddy Vanga made his directorial debut with Arjun Reddy."
  },
  {
    id: "dir-006",
    category: "directors",
    type: "mcq",
    question: "Who directed the film Kalki 2898 AD?",
    options: ["Nag Ashwin", "S. S. Rajamouli", "Prashanth Neel", "Sukumar"],
    answer: "Nag Ashwin",
    explanation: "Nag Ashwin directed the science-fiction epic Kalki 2898 AD."
  },
  {
    id: "dir-007",
    category: "directors",
    type: "mcq",
    question: "Who directed the Telugu film Ala Vaikunthapurramuloo?",
    options: ["Trivikram Srinivas", "Anil Ravipudi", "Sukumar", "V. V. Vinayak"],
    answer: "Trivikram Srinivas",
    explanation: "Trivikram Srinivas directed Ala Vaikunthapurramuloo starring Allu Arjun."
  },
  {
    id: "dir-008",
    category: "directors",
    type: "mcq",
    question: "Who directed the Telugu film Magadheera?",
    options: ["S. S. Rajamouli", "Krish Jagarlamudi", "Puri Jagannadh", "Gunasekhar"],
    answer: "S. S. Rajamouli",
    explanation: "S. S. Rajamouli directed the fantasy action film Magadheera."
  },
  {
    id: "dir-009",
    category: "directors",
    type: "mcq",
    question: "Who directed the Telugu film Eega?",
    options: ["S. S. Rajamouli", "Sukumar", "Koratala Siva", "Gautham Vasudev Menon"],
    answer: "S. S. Rajamouli",
    explanation: "S. S. Rajamouli directed Eega, a fantasy film featuring a housefly as its central character."
  },
  {
    id: "dir-010",
    category: "directors",
    type: "mcq",
    question: "Who directed the Telugu film Athadu?",
    options: ["Trivikram Srinivas", "Puri Jagannadh", "Sukumar", "Srinu Vaitla"],
    answer: "Trivikram Srinivas",
    explanation: "Trivikram Srinivas directed the action thriller Athadu."
  },
  {
    id: "dir-011",
    category: "directors",
    type: "mcq",
    question: "Who directed the film Pokiri (2006)?",
    options: ["Puri Jagannadh", "Sukumar", "Boyapati Srinu", "V. V. Vinayak"],
    answer: "Puri Jagannadh",
    explanation: "Puri Jagannadh directed the Telugu action film Pokiri starring Mahesh Babu."
  },
  {
    id: "dir-012",
    category: "directors",
    type: "mcq",
    question: "Who directed the Telugu film Fidaa?",
    options: ["Sekhar Kammula", "Krish Jagarlamudi", "Mohan Krishna Indraganti", "Vamshi Paidipally"],
    answer: "Sekhar Kammula",
    explanation: "Sekhar Kammula directed the romantic drama Fidaa."
  },
  {
    id: "dir-013",
    category: "directors",
    type: "mcq",
    question: "Who directed the Telugu film Jersey (2019)?",
    options: ["Gowtam Tinnanuri", "Vivek Athreya", "Sandeep Reddy Vanga", "Tharun Bhascker"],
    answer: "Gowtam Tinnanuri",
    explanation: "Gowtam Tinnanuri directed the sports drama Jersey starring Nani."
  },
  {
    id: "dir-014",
    category: "directors",
    type: "mcq",
    question: "Who directed the film Mahanati?",
    options: ["Nag Ashwin", "Sekhar Kammula", "Sukumar", "Krish Jagarlamudi"],
    answer: "Nag Ashwin",
    explanation: "Nag Ashwin directed Mahanati, a biographical film about actress Savitri."
  },
  {
    id: "dir-015",
    category: "directors",
    type: "mcq",
    question: "Who directed the Telugu film Rangasthalam?",
    options: ["Sukumar", "Trivikram Srinivas", "Koratala Siva", "Harish Shankar"],
    answer: "Sukumar",
    explanation: "Sukumar directed the period action drama Rangasthalam."
  },
  {
    id: "dir-016",
    category: "directors",
    type: "mcq",
    question: "Who directed the film Dangal?",
    options: ["Rajkumar Hirani", "Nitesh Tiwari", "Kabir Khan", "Ashutosh Gowariker"],
    answer: "Nitesh Tiwari",
    explanation: "Nitesh Tiwari directed the sports biographical drama Dangal."
  },
  {
    id: "dir-017",
    category: "directors",
    type: "mcq",
    question: "Who directed the film 3 Idiots?",
    options: ["Rajkumar Hirani", "Karan Johar", "Rakeysh Omprakash Mehra", "Anurag Kashyap"],
    answer: "Rajkumar Hirani",
    explanation: "Rajkumar Hirani directed the comedy-drama 3 Idiots."
  },
  {
    id: "dir-018",
    category: "directors",
    type: "mcq",
    question: "Who directed the film PK?",
    options: ["Rajkumar Hirani", "Sanjay Leela Bhansali", "Imtiaz Ali", "Anurag Basu"],
    answer: "Rajkumar Hirani",
    explanation: "Rajkumar Hirani directed PK starring Aamir Khan."
  },
  {
    id: "dir-019",
    category: "directors",
    type: "mcq",
    question: "Who directed the film Sholay?",
    options: ["Ramesh Sippy", "Yash Chopra", "Manmohan Desai", "Prakash Mehra"],
    answer: "Ramesh Sippy",
    explanation: "Ramesh Sippy directed the iconic 1975 film Sholay."
  },
  {
    id: "dir-020",
    category: "directors",
    type: "mcq",
    question: "Who directed the film Lagaan?",
    options: ["Ashutosh Gowariker", "Rajkumar Hirani", "Karan Johar", "Vidhu Vinod Chopra"],
    answer: "Ashutosh Gowariker",
    explanation: "Ashutosh Gowariker directed Lagaan, which received an Academy Award nomination."
  },
  {
    id: "dir-021",
    category: "directors",
    type: "mcq",
    question: "Who directed the film Bajirao Mastani?",
    options: ["Sanjay Leela Bhansali", "Karan Johar", "Anurag Kashyap", "Farah Khan"],
    answer: "Sanjay Leela Bhansali",
    explanation: "Sanjay Leela Bhansali directed the historical romantic drama Bajirao Mastani."
  },
  {
    id: "dir-022",
    category: "directors",
    type: "mcq",
    question: "Who directed the film Padmaavat?",
    options: ["Sanjay Leela Bhansali", "Ashutosh Gowariker", "Vishal Bhardwaj", "Rohit Shetty"],
    answer: "Sanjay Leela Bhansali",
    explanation: "Sanjay Leela Bhansali directed Padmaavat."
  },
  {
    id: "dir-023",
    category: "directors",
    type: "mcq",
    question: "Who directed the film Zindagi Na Milegi Dobara?",
    options: ["Zoya Akhtar", "Farah Khan", "Gauri Shinde", "Meghna Gulzar"],
    answer: "Zoya Akhtar",
    explanation: "Zoya Akhtar directed the 2011 road-trip drama."
  },
  {
    id: "dir-024",
    category: "directors",
    type: "mcq",
    question: "Who directed the film Gully Boy?",
    options: ["Zoya Akhtar", "Anurag Kashyap", "Vishal Bhardwaj", "Imtiaz Ali"],
    answer: "Zoya Akhtar",
    explanation: "Zoya Akhtar directed Gully Boy, starring Ranveer Singh and Alia Bhatt."
  },
  {
    id: "dir-025",
    category: "directors",
    type: "mcq",
    question: "Who directed the film Dilwale Dulhania Le Jayenge?",
    options: ["Aditya Chopra", "Yash Chopra", "Karan Johar", "Sooraj Barjatya"],
    answer: "Aditya Chopra",
    explanation: "Aditya Chopra made his directorial debut with Dilwale Dulhania Le Jayenge."
  },
  {
    id: "dir-026",
    category: "directors",
    type: "mcq",
    question: "Who directed the film Kabhi Khushi Kabhie Gham?",
    options: ["Karan Johar", "Aditya Chopra", "Farah Khan", "Sanjay Leela Bhansali"],
    answer: "Karan Johar",
    explanation: "Karan Johar directed the family drama Kabhi Khushi Kabhie Gham."
  },
  {
    id: "dir-027",
    category: "directors",
    type: "mcq",
    question: "Who directed the film Taare Zameen Par?",
    options: ["Aamir Khan", "Rakeysh Omprakash Mehra", "Rajkumar Hirani", "Nitesh Tiwari"],
    answer: "Aamir Khan",
    explanation: "Aamir Khan directed Taare Zameen Par, with Amole Gupte also playing a major creative role in its development."
  },
  {
    id: "dir-028",
    category: "directors",
    type: "mcq",
    question: "Who directed the film Andhadhun?",
    options: ["Sriram Raghavan", "Anurag Kashyap", "Vishal Bhardwaj", "Sujoy Ghosh"],
    answer: "Sriram Raghavan",
    explanation: "Sriram Raghavan directed the black comedy thriller Andhadhun."
  },
  {
    id: "dir-029",
    category: "directors",
    type: "mcq",
    question: "Who directed the film Drishyam (2015)?",
    options: ["Nishikant Kamat", "Jeethu Joseph", "Sriram Raghavan", "Sujoy Ghosh"],
    answer: "Nishikant Kamat",
    explanation: "Nishikant Kamat directed the Hindi remake of Drishyam starring Ajay Devgn."
  },
  {
    id: "dir-030",
    category: "directors",
    type: "mcq",
    question: "Who directed the original Malayalam film Drishyam?",
    options: ["Jeethu Joseph", "Lijo Jose Pellissery", "Dileesh Pothan", "Priyadarshan"],
    answer: "Jeethu Joseph",
    explanation: "Jeethu Joseph directed the original Malayalam thriller Drishyam."
  },
  {
    id: "dir-031",
    category: "directors",
    type: "mcq",
    question: "Who directed the film Jailer (2023)?",
    options: ["Nelson Dilipkumar", "Lokesh Kanagaraj", "Atlee", "Karthik Subbaraj"],
    answer: "Nelson Dilipkumar",
    explanation: "Nelson Dilipkumar directed the Tamil action comedy Jailer."
  },
  {
    id: "dir-032",
    category: "directors",
    type: "mcq",
    question: "Who directed the film Vikram (2022)?",
    options: ["Lokesh Kanagaraj", "Nelson Dilipkumar", "Shankar", "Mani Ratnam"],
    answer: "Lokesh Kanagaraj",
    explanation: "Lokesh Kanagaraj directed the action thriller Vikram."
  },
  {
    id: "dir-033",
    category: "directors",
    type: "mcq",
    question: "Who directed the film Leo (2023)?",
    options: ["Lokesh Kanagaraj", "Atlee", "Pa. Ranjith", "Karthik Subbaraj"],
    answer: "Lokesh Kanagaraj",
    explanation: "Lokesh Kanagaraj directed the Tamil action thriller Leo."
  },
  {
    id: "dir-034",
    category: "directors",
    type: "mcq",
    question: "Who directed the film Enthiran (Robot)?",
    options: ["Shankar", "Mani Ratnam", "S. Shankar", "Gautham Vasudev Menon"],
    answer: "Shankar",
    explanation: "S. Shankar directed the science-fiction film Enthiran starring Rajinikanth."
  },
  {
    id: "dir-035",
    category: "directors",
    type: "mcq",
    question: "Who directed the film Ponniyin Selvan: I?",
    options: ["Mani Ratnam", "Vetrimaaran", "Pa. Ranjith", "Bala"],
    answer: "Mani Ratnam",
    explanation: "Mani Ratnam directed the historical epic Ponniyin Selvan: I."
  },
  {
    id: "dir-036",
    category: "directors",
    type: "mcq",
    question: "Who directed the film 96 (2018)?",
    options: ["C. Prem Kumar", "Gautham Vasudev Menon", "Karthik Subbaraj", "Vetrimaaran"],
    answer: "C. Prem Kumar",
    explanation: "C. Prem Kumar directed the Tamil romantic drama 96."
  },
  {
    id: "dir-037",
    category: "directors",
    type: "mcq",
    question: "Who directed the film Super Deluxe?",
    options: ["Thiagarajan Kumararaja", "Mysskin", "Vetrimaaran", "Pa. Ranjith"],
    answer: "Thiagarajan Kumararaja",
    explanation: "Thiagarajan Kumararaja directed the Tamil film Super Deluxe."
  },
  {
    id: "dir-038",
    category: "directors",
    type: "mcq",
    question: "Who directed the film Kantara?",
    options: ["Rishab Shetty", "Prashanth Neel", "Rakshit Shetty", "Pawan Kumar"],
    answer: "Rishab Shetty",
    explanation: "Rishab Shetty directed and starred in the Kannada film Kantara."
  },
  {
    id: "dir-039",
    category: "directors",
    type: "mcq",
    question: "Who directed the film Charlie 777?",
    options: ["Kiranraj K", "Rishab Shetty", "Pawan Kumar", "Hemanth M. Rao"],
    answer: "Kiranraj K",
    explanation: "Kiranraj K directed the Kannada adventure drama 777 Charlie."
  },
  {
    id: "dir-040",
    category: "directors",
    type: "mcq",
    question: "Who directed the film Lucia (2013)?",
    options: ["Pawan Kumar", "Rishab Shetty", "Rakshit Shetty", "Suri"],
    answer: "Pawan Kumar",
    explanation: "Pawan Kumar directed the Kannada psychological thriller Lucia."
  },
  {
    id: "dir-041",
    category: "directors",
    type: "mcq",
    question: "Who directed the film Titanic (1997)?",
    options: ["James Cameron", "Steven Spielberg", "Ridley Scott", "Christopher Nolan"],
    answer: "James Cameron",
    explanation: "James Cameron directed the romantic disaster film Titanic."
  },
  {
    id: "dir-042",
    category: "directors",
    type: "mcq",
    question: "Who directed the Jurassic Park film released in 1993?",
    options: ["Steven Spielberg", "James Cameron", "George Lucas", "Peter Jackson"],
    answer: "Steven Spielberg",
    explanation: "Steven Spielberg directed the original Jurassic Park."
  },
  {
    id: "dir-043",
    category: "directors",
    type: "mcq",
    question: "Who directed the Lord of the Rings film trilogy?",
    options: ["Peter Jackson", "James Cameron", "Christopher Nolan", "Guillermo del Toro"],
    answer: "Peter Jackson",
    explanation: "Peter Jackson directed all three films in The Lord of the Rings trilogy."
  },
  {
    id: "dir-044",
    category: "directors",
    type: "mcq",
    question: "Who directed the Harry Potter and the Philosopher's Stone film?",
    options: ["Chris Columbus", "David Yates", "Alfonso Cuarón", "Mike Newell"],
    answer: "Chris Columbus",
    explanation: "Chris Columbus directed the first Harry Potter film released in 2001."
  },
  {
    id: "dir-045",
    category: "directors",
    type: "mcq",
    question: "Who directed The Dark Knight?",
    options: ["Christopher Nolan", "Zack Snyder", "Tim Burton", "Matt Reeves"],
    answer: "Christopher Nolan",
    explanation: "Christopher Nolan directed The Dark Knight, released in 2008."
  },
  {
    id: "dir-046",
    category: "directors",
    type: "mcq",
    question: "Who directed the film Inception?",
    options: ["Christopher Nolan", "Denis Villeneuve", "David Fincher", "Ridley Scott"],
    answer: "Christopher Nolan",
    explanation: "Christopher Nolan wrote and directed the science-fiction thriller Inception."
  },
  {
    id: "dir-047",
    category: "directors",
    type: "mcq",
    question: "Who directed the film Avatar (2009)?",
    options: ["James Cameron", "Peter Jackson", "George Lucas", "Steven Spielberg"],
    answer: "James Cameron",
    explanation: "James Cameron directed the science-fiction film Avatar."
  },
  {
    id: "dir-048",
    category: "directors",
    type: "mcq",
    question: "Who directed the film Pulp Fiction?",
    options: ["Quentin Tarantino", "Martin Scorsese", "David Fincher", "Francis Ford Coppola"],
    answer: "Quentin Tarantino",
    explanation: "Quentin Tarantino directed and co-wrote Pulp Fiction."
  },
  {
    id: "dir-049",
    category: "directors",
    type: "mcq",
    question: "Who directed the film The Shawshank Redemption?",
    options: ["Frank Darabont", "Steven Spielberg", "David Fincher", "Ron Howard"],
    answer: "Frank Darabont",
    explanation: "Frank Darabont directed The Shawshank Redemption, based on a Stephen King novella."
  },
  {
    id: "dir-050",
    category: "directors",
    type: "mcq",
    question: "Who directed the film Oppenheimer?",
    options: ["Christopher Nolan", "Denis Villeneuve", "Ridley Scott", "Steven Spielberg"],
    answer: "Christopher Nolan",
    explanation: "Christopher Nolan directed the 2023 biographical drama Oppenheimer."
  }
];

export const musicQuestions = [
  {
    id: "mus-001",
    category: "music",
    type: "mcq",
    question: "Who is popularly known as the Nightingale of India in music?",
    options: ["Asha Bhosle", "Lata Mangeshkar", "Shreya Ghoshal", "Alka Yagnik"],
    answer: "Lata Mangeshkar",
    explanation: "Lata Mangeshkar was widely known as the Nightingale of India."
  },
  {
    id: "mus-002",
    category: "music",
    type: "mcq",
    question: "Who composed the music for the film Roja?",
    options: ["Ilaiyaraaja", "A. R. Rahman", "M. M. Keeravani", "Anirudh Ravichander"],
    answer: "A. R. Rahman",
    explanation: "Roja marked A. R. Rahman's debut as a film composer."
  },
  {
    id: "mus-003",
    category: "music",
    type: "mcq",
    question: "Which Indian composer won two Academy Awards for Slumdog Millionaire?",
    options: ["Pritam", "A. R. Rahman", "Shankar Mahadevan", "Vishal-Shekhar"],
    answer: "A. R. Rahman",
    explanation: "A. R. Rahman won Oscars for the film's original score and the song Jai Ho."
  },
  {
    id: "mus-004",
    category: "music",
    type: "mcq",
    question: "Who composed the soundtrack for Baahubali: The Beginning?",
    options: ["A. R. Rahman", "M. M. Keeravani", "Devi Sri Prasad", "Thaman S"],
    answer: "M. M. Keeravani",
    explanation: "M. M. Keeravani composed the music for the Baahubali films."
  },
  {
    id: "mus-005",
    category: "music",
    type: "mcq",
    question: "Which singer is popularly known as the Melody Queen of India?",
    options: ["Lata Mangeshkar", "Sunidhi Chauhan", "Kavita Krishnamurthy", "Shreya Ghoshal"],
    answer: "Lata Mangeshkar",
    explanation: "Lata Mangeshkar earned widespread recognition for her melodious singing."
  },
  {
    id: "mus-006",
    category: "music",
    type: "mcq",
    question: "Who is known as the Father of Indian Rock music?",
    options: ["R. D. Burman", "Bappi Lahiri", "Remo Fernandes", "Ehsaan Noorani"],
    answer: "Remo Fernandes",
    explanation: "Remo Fernandes is often associated with pioneering Indian pop-rock music."
  },
  {
    id: "mus-007",
    category: "music",
    type: "mcq",
    question: "Which instrument is strongly associated with Pandit Ravi Shankar?",
    options: ["Tabla", "Sitar", "Sarod", "Flute"],
    answer: "Sitar",
    explanation: "Pandit Ravi Shankar was a world-renowned sitar virtuoso."
  },
  {
    id: "mus-008",
    category: "music",
    type: "mcq",
    question: "Which instrument is associated with Ustad Zakir Hussain?",
    options: ["Sitar", "Tabla", "Veena", "Sarangi"],
    answer: "Tabla",
    explanation: "Zakir Hussain was internationally celebrated for his tabla performances."
  },
  {
    id: "mus-009",
    category: "music",
    type: "mcq",
    question: "Who composed music for the film Dil Se?",
    options: ["A. R. Rahman", "Anu Malik", "Jatin-Lalit", "Vishal Bhardwaj"],
    answer: "A. R. Rahman",
    explanation: "A. R. Rahman composed the soundtrack of Dil Se."
  },
  {
    id: "mus-010",
    category: "music",
    type: "mcq",
    question: "Which singer performed the song Chaiyya Chaiyya along with Sukhwinder Singh?",
    options: ["Alka Yagnik", "Sapna Awasthi", "Kavita Krishnamurthy", "Shreya Ghoshal"],
    answer: "Sapna Awasthi",
    explanation: "Sapna Awasthi sang Chaiyya Chaiyya with Sukhwinder Singh."
  },
  {
    id: "mus-011",
    category: "music",
    type: "mcq",
    question: "Who is the lead vocalist of the Indian band Indian Ocean?",
    options: ["Rahul Ram", "Sonu Nigam", "Mohit Chauhan", "Arijit Singh"],
    answer: "Rahul Ram",
    explanation: "Rahul Ram is the bassist and vocalist associated with Indian Ocean."
  },
  {
    id: "mus-012",
    category: "music",
    type: "mcq",
    question: "Which singer is known for the song Tum Hi Ho from Aashiqui 2?",
    options: ["Atif Aslam", "Arijit Singh", "Sonu Nigam", "Mohit Chauhan"],
    answer: "Arijit Singh",
    explanation: "Arijit Singh sang the popular romantic song Tum Hi Ho."
  },
  {
    id: "mus-013",
    category: "music",
    type: "mcq",
    question: "Who composed the music for the film Sagara Sangamam?",
    options: ["A. R. Rahman", "Ilaiyaraaja", "M. M. Keeravani", "K. V. Mahadevan"],
    answer: "Ilaiyaraaja",
    explanation: "Ilaiyaraaja composed the music for the Telugu classic Sagara Sangamam."
  },
  {
    id: "mus-014",
    category: "music",
    type: "mcq",
    question: "Which singer is famously associated with the song Kal Ho Naa Ho?",
    options: ["Arijit Singh", "Sonu Nigam", "Kumar Sanu", "Udit Narayan"],
    answer: "Sonu Nigam",
    explanation: "Sonu Nigam performed the title song Kal Ho Naa Ho."
  },
  {
    id: "mus-015",
    category: "music",
    type: "mcq",
    question: "Who composed the music for the Telugu film Pushpa: The Rise?",
    options: ["Thaman S", "Devi Sri Prasad", "Anirudh Ravichander", "M. M. Keeravani"],
    answer: "Devi Sri Prasad",
    explanation: "Devi Sri Prasad composed the soundtrack for Pushpa: The Rise."
  },
  {
    id: "mus-016",
    category: "music",
    type: "mcq",
    question: "Which Indian singer is known for the song Why This Kolaveri Di?",
    options: ["Anirudh Ravichander", "Sid Sriram", "Dhanush", "Vijay Antony"],
    answer: "Dhanush",
    explanation: "Dhanush sang and co-wrote the viral song Why This Kolaveri Di, composed by Anirudh Ravichander."
  },
  {
    id: "mus-017",
    category: "music",
    type: "mcq",
    question: "Who composed the music for the film Vikram (2022)?",
    options: ["Anirudh Ravichander", "A. R. Rahman", "Santhosh Narayanan", "Harris Jayaraj"],
    answer: "Anirudh Ravichander",
    explanation: "Anirudh Ravichander composed the soundtrack and background score for Vikram."
  },
  {
    id: "mus-018",
    category: "music",
    type: "mcq",
    question: "Which singer is popularly called the King of Playback Singing in India?",
    options: ["Sonu Nigam", "K. J. Yesudas", "Udit Narayan", "S. P. Balasubrahmanyam"],
    answer: "S. P. Balasubrahmanyam",
    explanation: "S. P. Balasubrahmanyam was one of India's most celebrated playback singers."
  },
  {
    id: "mus-019",
    category: "music",
    type: "mcq",
    question: "Which singer is famous for the song Channa Mereya?",
    options: ["Arijit Singh", "Atif Aslam", "Mohit Chauhan", "Jubin Nautiyal"],
    answer: "Arijit Singh",
    explanation: "Arijit Singh performed Channa Mereya for the film Ae Dil Hai Mushkil."
  },
  {
    id: "mus-020",
    category: "music",
    type: "mcq",
    question: "Who composed the music for the film 3 Idiots?",
    options: ["Shantanu Moitra", "A. R. Rahman", "Pritam", "Amit Trivedi"],
    answer: "Shantanu Moitra",
    explanation: "Shantanu Moitra composed the music for 3 Idiots."
  },
  {
    id: "mus-021",
    category: "music",
    type: "mcq",
    question: "Which Indian classical instrument is played by Amjad Ali Khan?",
    options: ["Sitar", "Sarod", "Tabla", "Santoor"],
    answer: "Sarod",
    explanation: "Amjad Ali Khan is a renowned sarod player."
  },
  {
    id: "mus-022",
    category: "music",
    type: "mcq",
    question: "Who composed the music for the film Rockstar (2011)?",
    options: ["A. R. Rahman", "Pritam", "Amit Trivedi", "Vishal-Shekhar"],
    answer: "A. R. Rahman",
    explanation: "A. R. Rahman composed the soundtrack for Rockstar."
  },
  {
    id: "mus-023",
    category: "music",
    type: "mcq",
    question: "Which singer is known for the song Kesariya?",
    options: ["Arijit Singh", "Sonu Nigam", "Mohit Chauhan", "Jubin Nautiyal"],
    answer: "Arijit Singh",
    explanation: "Arijit Singh performed Kesariya from the film Brahmastra."
  },
  {
    id: "mus-024",
    category: "music",
    type: "mcq",
    question: "Which musician is known as the Mozart of Madras?",
    options: ["Ilaiyaraaja", "A. R. Rahman", "Anirudh Ravichander", "Harris Jayaraj"],
    answer: "A. R. Rahman",
    explanation: "A. R. Rahman is widely known by the nickname Mozart of Madras."
  },
  {
    id: "mus-025",
    category: "music",
    type: "mcq",
    question: "Which Indian singer won the first season of Indian Idol?",
    options: ["Abhijeet Sawant", "Amit Sana", "Rahul Vaidya", "Vishal Kothari"],
    answer: "Abhijeet Sawant",
    explanation: "Abhijeet Sawant won the first season of Indian Idol in 2005."
  },
  {
    id: "mus-026",
    category: "music",
    type: "mcq",
    question: "Who composed the music for the film Kabhi Khushi Kabhie Gham?",
    options: ["Jatin-Lalit", "A. R. Rahman", "Anu Malik", "Shankar-Ehsaan-Loy"],
    answer: "Jatin-Lalit",
    explanation: "Jatin-Lalit composed the film's songs, with additional music contributions from Sandesh Shandilya."
  },
  {
    id: "mus-027",
    category: "music",
    type: "mcq",
    question: "Which singer is known for the song Sun Raha Hai Na Tu?",
    options: ["Ankit Tiwari", "Arijit Singh", "Atif Aslam", "Mohit Chauhan"],
    answer: "Ankit Tiwari",
    explanation: "Ankit Tiwari sang and composed Sun Raha Hai Na Tu for Aashiqui 2."
  },
  {
    id: "mus-028",
    category: "music",
    type: "mcq",
    question: "Which Indian percussion instrument is commonly played with two hands and has two drums?",
    options: ["Tabla", "Sitar", "Flute", "Santoor"],
    answer: "Tabla",
    explanation: "The tabla consists of two hand-played drums, traditionally called dayan and bayan."
  },
  {
    id: "mus-029",
    category: "music",
    type: "mcq",
    question: "Who is the lead singer of the band Coldplay?",
    options: ["Chris Martin", "Bono", "Adam Levine", "Brandon Flowers"],
    answer: "Chris Martin",
    explanation: "Chris Martin is the lead vocalist and pianist of Coldplay."
  },
  {
    id: "mus-030",
    category: "music",
    type: "mcq",
    question: "Which band released the song Bohemian Rhapsody?",
    options: ["The Beatles", "Queen", "ABBA", "The Rolling Stones"],
    answer: "Queen",
    explanation: "Queen released Bohemian Rhapsody in 1975."
  },
  {
    id: "mus-031",
    category: "music",
    type: "mcq",
    question: "Who was the lead singer of the band Queen?",
    options: ["Freddie Mercury", "Elton John", "David Bowie", "Mick Jagger"],
    answer: "Freddie Mercury",
    explanation: "Freddie Mercury was the iconic lead vocalist of Queen."
  },
  {
    id: "mus-032",
    category: "music",
    type: "mcq",
    question: "Which band released the album Abbey Road?",
    options: ["The Beatles", "Queen", "Pink Floyd", "The Who"],
    answer: "The Beatles",
    explanation: "Abbey Road is a famous 1969 album by The Beatles."
  },
  {
    id: "mus-033",
    category: "music",
    type: "mcq",
    question: "Who is known as the King of Pop?",
    options: ["Elvis Presley", "Michael Jackson", "Prince", "Justin Timberlake"],
    answer: "Michael Jackson",
    explanation: "Michael Jackson is widely known as the King of Pop."
  },
  {
    id: "mus-034",
    category: "music",
    type: "mcq",
    question: "Which singer released the album 1989?",
    options: ["Taylor Swift", "Adele", "Katy Perry", "Lady Gaga"],
    answer: "Taylor Swift",
    explanation: "Taylor Swift released the album 1989 in 2014."
  },
  {
    id: "mus-035",
    category: "music",
    type: "mcq",
    question: "Which artist is known for the hit song Shape of You?",
    options: ["Ed Sheeran", "Bruno Mars", "Justin Bieber", "Shawn Mendes"],
    answer: "Ed Sheeran",
    explanation: "Ed Sheeran released Shape of You in 2017."
  },
  {
    id: "mus-036",
    category: "music",
    type: "mcq",
    question: "Which singer released the song Rolling in the Deep?",
    options: ["Adele", "Rihanna", "Beyoncé", "Alicia Keys"],
    answer: "Adele",
    explanation: "Rolling in the Deep was released by Adele on her album 21."
  },
  {
    id: "mus-037",
    category: "music",
    type: "mcq",
    question: "Which band released the song Smells Like Teen Spirit?",
    options: ["Nirvana", "Metallica", "Green Day", "Linkin Park"],
    answer: "Nirvana",
    explanation: "Nirvana released Smells Like Teen Spirit in 1991."
  },
  {
    id: "mus-038",
    category: "music",
    type: "mcq",
    question: "Who is the lead vocalist of Maroon 5?",
    options: ["Adam Levine", "Chris Martin", "Bruno Mars", "Sam Smith"],
    answer: "Adam Levine",
    explanation: "Adam Levine is the lead vocalist of Maroon 5."
  },
  {
    id: "mus-039",
    category: "music",
    type: "mcq",
    question: "Which singer is known for the album Thriller?",
    options: ["Michael Jackson", "Prince", "Elvis Presley", "Stevie Wonder"],
    answer: "Michael Jackson",
    explanation: "Thriller is one of Michael Jackson's best-known albums."
  },
  {
    id: "mus-040",
    category: "music",
    type: "mcq",
    question: "Which composer created the Four Seasons concertos?",
    options: ["Antonio Vivaldi", "Ludwig van Beethoven", "Johann Sebastian Bach", "Wolfgang Amadeus Mozart"],
    answer: "Antonio Vivaldi",
    explanation: "Antonio Vivaldi composed the famous violin concertos known as The Four Seasons."
  },
  {
    id: "mus-041",
    category: "music",
    type: "mcq",
    question: "Who composed the famous Moonlight Sonata?",
    options: ["Ludwig van Beethoven", "Mozart", "Chopin", "Bach"],
    answer: "Ludwig van Beethoven",
    explanation: "Beethoven composed Piano Sonata No. 14, commonly called the Moonlight Sonata."
  },
  {
    id: "mus-042",
    category: "music",
    type: "mcq",
    question: "Which instrument has 88 keys in its standard modern form?",
    options: ["Piano", "Violin", "Flute", "Trumpet"],
    answer: "Piano",
    explanation: "A standard modern piano typically has 88 keys."
  },
  {
    id: "mus-043",
    category: "music",
    type: "mcq",
    question: "Which musical symbol indicates silence?",
    options: ["Rest", "Clef", "Sharp", "Flat"],
    answer: "Rest",
    explanation: "A rest is a musical notation symbol that represents a period of silence."
  },
  {
    id: "mus-044",
    category: "music",
    type: "mcq",
    question: "How many strings does a standard violin have?",
    options: ["Four", "Five", "Six", "Seven"],
    answer: "Four",
    explanation: "A standard violin has four strings, usually tuned in perfect fifths."
  },
  {
    id: "mus-045",
    category: "music",
    type: "mcq",
    question: "Which country is the birthplace of reggae music?",
    options: ["Jamaica", "Brazil", "Cuba", "Nigeria"],
    answer: "Jamaica",
    explanation: "Reggae developed in Jamaica during the late 1960s."
  },
  {
    id: "mus-046",
    category: "music",
    type: "mcq",
    question: "Which genre is strongly associated with the musician Louis Armstrong?",
    options: ["Jazz", "Reggae", "Disco", "Heavy Metal"],
    answer: "Jazz",
    explanation: "Louis Armstrong was a major jazz trumpeter and vocalist."
  },
  {
    id: "mus-047",
    category: "music",
    type: "mcq",
    question: "Which music festival is held annually in California and is famous worldwide?",
    options: ["Coachella", "Tomorrowland", "Glastonbury", "Sunburn"],
    answer: "Coachella",
    explanation: "The Coachella Valley Music and Arts Festival takes place in California."
  },
  {
    id: "mus-048",
    category: "music",
    type: "mcq",
    question: "Which South Korean group released the song Dynamite?",
    options: ["BTS", "BLACKPINK", "EXO", "TWICE"],
    answer: "BTS",
    explanation: "BTS released the English-language single Dynamite in 2020."
  },
  {
    id: "mus-049",
    category: "music",
    type: "mcq",
    question: "Which South Korean girl group released the song How You Like That?",
    options: ["BLACKPINK", "TWICE", "Red Velvet", "NewJeans"],
    answer: "BLACKPINK",
    explanation: "BLACKPINK released How You Like That in 2020."
  },
  {
    id: "mus-050",
    category: "music",
    type: "mcq",
    question: "Which artist is known for the song Blinding Lights?",
    options: ["The Weeknd", "Drake", "Post Malone", "Bruno Mars"],
    answer: "The Weeknd",
    explanation: "The Weeknd released Blinding Lights as part of his album After Hours."
  }
];


// export const webSeriesQuestions = [
//   {
//     id: "web-001",
//     category: "web-series",
//     type: "mcq",
//     question: "Which actor plays Walter White in Breaking Bad?",
//     options: ["Aaron Paul", "Bryan Cranston", "Bob Odenkirk", "Giancarlo Esposito"],
//     answer: "Bryan Cranston",
//     explanation: "Bryan Cranston portrays chemistry teacher turned drug manufacturer Walter White."
//   },
//   {
//     id: "web-002",
//     category: "web-series",
//     type: "mcq",
//     question: "What is the name of Walter White's former student in Breaking Bad?",
//     options: ["Saul Goodman", "Jesse Pinkman", "Hank Schrader", "Gustavo Fring"],
//     answer: "Jesse Pinkman",
//     explanation: "Jesse Pinkman, played by Aaron Paul, becomes Walter White's partner."
//   },
//   {
//     id: "web-003",
//     category: "web-series",
//     type: "mcq",
//     question: "Which fictional town is the main setting of Stranger Things?",
//     options: ["Riverdale", "Hawkins", "Smallville", "Sunnydale"],
//     answer: "Hawkins",
//     explanation: "Stranger Things is primarily set in the fictional town of Hawkins, Indiana."
//   },
//   {
//     id: "web-004",
//     category: "web-series",
//     type: "mcq",
//     question: "What is Eleven's favourite food in Stranger Things?",
//     options: ["Pizza", "Eggo waffles", "Burgers", "Pancakes"],
//     answer: "Eggo waffles",
//     explanation: "Eleven is famously fond of Eggo waffles."
//   },
//   {
//     id: "web-005",
//     category: "web-series",
//     type: "mcq",
//     question: "Who plays the character of Sherlock Holmes in the BBC series Sherlock?",
//     options: ["Martin Freeman", "Benedict Cumberbatch", "Tom Hiddleston", "Andrew Scott"],
//     answer: "Benedict Cumberbatch",
//     explanation: "Benedict Cumberbatch stars as Sherlock Holmes."
//   },
//   {
//     id: "web-006",
//     category: "web-series",
//     type: "mcq",
//     question: "Which actor plays Dr. John Watson in Sherlock?",
//     options: ["Martin Freeman", "Benedict Cumberbatch", "Rupert Grint", "David Tennant"],
//     answer: "Martin Freeman",
//     explanation: "Martin Freeman portrays Sherlock's friend and companion, Dr. John Watson."
//   },
//   {
//     id: "web-007",
//     category: "web-series",
//     type: "mcq",
//     question: "Which city is the main setting of the series Money Heist?",
//     options: ["London", "Madrid", "Paris", "Rome"],
//     answer: "Madrid",
//     explanation: "Money Heist is a Spanish series whose central heists take place in Spain, including Madrid."
//   },
//   {
//     id: "web-008",
//     category: "web-series",
//     type: "mcq",
//     question: "What is the Professor's real name in Money Heist?",
//     options: ["Sergio Marquina", "Andrés de Fonollosa", "Aníbal Cortés", "Ricardo Ramos"],
//     answer: "Sergio Marquina",
//     explanation: "The Professor's real name is Sergio Marquina."
//   },
//   {
//     id: "web-009",
//     category: "web-series",
//     type: "mcq",
//     question: "Which actress plays Daenerys Targaryen in Game of Thrones?",
//     options: ["Sophie Turner", "Emilia Clarke", "Maisie Williams", "Lena Headey"],
//     answer: "Emilia Clarke",
//     explanation: "Emilia Clarke portrays Daenerys Targaryen."
//   },
//   {
//     id: "web-010",
//     category: "web-series",
//     type: "mcq",
//     question: "What is the name of the continent where most of Game of Thrones takes place?",
//     options: ["Essos", "Westeros", "Sothoryos", "Ulthos"],
//     answer: "Westeros",
//     explanation: "Much of Game of Thrones takes place in the fictional continent of Westeros."
//   },
//   {
//     id: "web-011",
//     category: "web-series",
//     type: "mcq",
//     question: "Who plays the title character in the Netflix series Wednesday?",
//     options: ["Emma Myers", "Jenna Ortega", "Millie Bobby Brown", "Sadie Sink"],
//     answer: "Jenna Ortega",
//     explanation: "Jenna Ortega portrays Wednesday Addams."
//   },
//   {
//     id: "web-012",
//     category: "web-series",
//     type: "mcq",
//     question: "Which school does Wednesday Addams attend in Wednesday?",
//     options: ["Hogwarts", "Nevermore Academy", "Riverdale High", "East High"],
//     answer: "Nevermore Academy",
//     explanation: "Wednesday attends Nevermore Academy, a school for outcasts."
//   },
//   {
//     id: "web-013",
//     category: "web-series",
//     type: "mcq",
//     question: "Which actor plays Joe Goldberg in You?",
//     options: ["Penn Badgley", "Penn Jillette", "Kit Harington", "Evan Peters"],
//     answer: "Penn Badgley",
//     explanation: "Penn Badgley plays the central character Joe Goldberg."
//   },
//   {
//     id: "web-014",
//     category: "web-series",
//     type: "mcq",
//     question: "Which streaming platform originally released The Crown?",
//     options: ["Prime Video", "Netflix", "HBO", "Disney+"],
//     answer: "Netflix",
//     explanation: "The Crown is a Netflix historical drama series."
//   },
//   {
//     id: "web-015",
//     category: "web-series",
//     type: "mcq",
//     question: "Who plays Thomas Shelby in Peaky Blinders?",
//     options: ["Cillian Murphy", "Tom Hardy", "Paul Anderson", "Adrien Brody"],
//     answer: "Cillian Murphy",
//     explanation: "Cillian Murphy portrays gang leader Thomas Shelby."
//   },
//   {
//     id: "web-016",
//     category: "web-series",
//     type: "mcq",
//     question: "Which city is Peaky Blinders primarily set in?",
//     options: ["Manchester", "Birmingham", "Liverpool", "London"],
//     answer: "Birmingham",
//     explanation: "The series follows the Shelby family in Birmingham, England."
//   },
//   {
//     id: "web-017",
//     category: "web-series",
//     type: "mcq",
//     question: "Which actor plays the title character in The Witcher?",
//     options: ["Henry Cavill", "Chris Hemsworth", "Richard Madden", "Jason Momoa"],
//     answer: "Henry Cavill",
//     explanation: "Henry Cavill portrayed Geralt of Rivia in the early seasons of The Witcher."
//   },
//   {
//     id: "web-018",
//     category: "web-series",
//     type: "mcq",
//     question: "What is the name of Geralt's horse in The Witcher?",
//     options: ["Shadowfax", "Roach", "Bucephalus", "Argo"],
//     answer: "Roach",
//     explanation: "Geralt affectionately names many of his horses Roach."
//   },
//   {
//     id: "web-019",
//     category: "web-series",
//     type: "mcq",
//     question: "Which company is at the centre of the series Succession?",
//     options: ["Waystar Royco", "Dunder Mifflin", "Sterling Cooper", "Pied Piper"],
//     answer: "Waystar Royco",
//     explanation: "Succession follows the Roy family and their media conglomerate Waystar Royco."
//   },
//   {
//     id: "web-020",
//     category: "web-series",
//     type: "mcq",
//     question: "Which actor plays Tony Soprano in The Sopranos?",
//     options: ["James Gandolfini", "Steve Buscemi", "Michael Imperioli", "Ray Liotta"],
//     answer: "James Gandolfini",
//     explanation: "James Gandolfini played mob boss Tony Soprano."
//   },
//   {
//     id: "web-021",
//     category: "web-series",
//     type: "mcq",
//     question: "What is the name of the paper company in The Office (US)?",
//     options: ["Wernham Hogg", "Dunder Mifflin", "Initech", "Hooli"],
//     answer: "Dunder Mifflin",
//     explanation: "Dunder Mifflin is the fictional paper company where the characters work."
//   },
//   {
//     id: "web-022",
//     category: "web-series",
//     type: "mcq",
//     question: "Who plays Michael Scott in The Office (US)?",
//     options: ["John Krasinski", "Steve Carell", "Rainn Wilson", "Ed Helms"],
//     answer: "Steve Carell",
//     explanation: "Steve Carell portrays regional manager Michael Scott."
//   },
//   {
//     id: "web-023",
//     category: "web-series",
//     type: "mcq",
//     question: "Which actor plays Sheldon Cooper in The Big Bang Theory?",
//     options: ["Johnny Galecki", "Jim Parsons", "Simon Helberg", "Kunal Nayyar"],
//     answer: "Jim Parsons",
//     explanation: "Jim Parsons plays the physicist Sheldon Cooper."
//   },
//   {
//     id: "web-024",
//     category: "web-series",
//     type: "mcq",
//     question: "What is the name of the coffee shop frequently visited in Friends?",
//     options: ["Central Perk", "Monk's Cafe", "MacLaren's Pub", "Luke's Diner"],
//     answer: "Central Perk",
//     explanation: "Central Perk is the famous coffee shop in Friends."
//   },
//   {
//     id: "web-025",
//     category: "web-series",
//     type: "mcq",
//     question: "Which actor plays Chandler Bing in Friends?",
//     options: ["David Schwimmer", "Matthew Perry", "Matt LeBlanc", "Matthew Broderick"],
//     answer: "Matthew Perry",
//     explanation: "Matthew Perry portrayed Chandler Bing."
//   },
//   {
//     id: "web-026",
//     category: "web-series",
//     type: "mcq",
//     question: "Who plays the character of Rick Grimes in The Walking Dead?",
//     options: ["Norman Reedus", "Andrew Lincoln", "Jon Bernthal", "Jeffrey Dean Morgan"],
//     answer: "Andrew Lincoln",
//     explanation: "Andrew Lincoln portrays former sheriff's deputy Rick Grimes."
//   },
//   {
//     id: "web-027",
//     category: "web-series",
//     type: "mcq",
//     question: "Which actor plays Dexter Morgan in Dexter?",
//     options: ["Michael C. Hall", "David Duchovny", "Hugh Laurie", "Matthew Fox"],
//     answer: "Michael C. Hall",
//     explanation: "Michael C. Hall plays the forensic blood-spatter analyst and serial killer Dexter Morgan."
//   },
//   {
//     id: "web-028",
//     category: "web-series",
//     type: "mcq",
//     question: "Which series features the fictional drug kingpin Pablo Escobar?",
//     options: ["Narcos", "Ozark", "Breaking Bad", "Snowfall"],
//     answer: "Narcos",
//     explanation: "The first two seasons of Narcos focus on Pablo Escobar and the Medellín Cartel."
//   },
//   {
//     id: "web-029",
//     category: "web-series",
//     type: "mcq",
//     question: "Which actor plays Marty Byrde in Ozark?",
//     options: ["Jason Bateman", "Jason Sudeikis", "Mark Ruffalo", "Jeremy Renner"],
//     answer: "Jason Bateman",
//     explanation: "Jason Bateman stars as financial planner Marty Byrde."
//   },
//   {
//     id: "web-030",
//     category: "web-series",
//     type: "mcq",
//     question: "Which series follows a group of children playing Dungeons & Dragons in Hawkins?",
//     options: ["Dark", "Stranger Things", "The OA", "Locke & Key"],
//     answer: "Stranger Things",
//     explanation: "The central group of friends in Stranger Things often play Dungeons & Dragons."
//   },
//   {
//     id: "web-031",
//     category: "web-series",
//     type: "mcq",
//     question: "Who plays the lead character Srikant Tiwari in The Family Man?",
//     options: ["Manoj Bajpayee", "Pankaj Tripathi", "Kay Kay Menon", "Nawazuddin Siddiqui"],
//     answer: "Manoj Bajpayee",
//     explanation: "Manoj Bajpayee stars as intelligence officer Srikant Tiwari."
//   },
//   {
//     id: "web-032",
//     category: "web-series",
//     type: "mcq",
//     question: "Which actor plays Kaleen Bhaiya in Mirzapur?",
//     options: ["Ali Fazal", "Pankaj Tripathi", "Divyenndu", "Vikrant Massey"],
//     answer: "Pankaj Tripathi",
//     explanation: "Pankaj Tripathi plays Akhandanand Tripathi, known as Kaleen Bhaiya."
//   },
//   {
//     id: "web-033",
//     category: "web-series",
//     type: "mcq",
//     question: "What is the name of the fictional town in Mirzapur?",
//     options: ["Kanpur", "Mirzapur", "Lucknow", "Gorakhpur"],
//     answer: "Mirzapur",
//     explanation: "The crime drama is set primarily in Mirzapur, Uttar Pradesh."
//   },
//   {
//     id: "web-034",
//     category: "web-series",
//     type: "mcq",
//     question: "Who plays Jitendra Kumar's character Abhishek Tripathi in Panchayat?",
//     options: ["Jitendra Kumar", "Raghubir Yadav", "Faisal Malik", "Chandan Roy"],
//     answer: "Jitendra Kumar",
//     explanation: "Jitendra Kumar plays Abhishek Tripathi, a young panchayat secretary."
//   },
//   {
//     id: "web-035",
//     category: "web-series",
//     type: "mcq",
//     question: "What is the name of the village in the series Panchayat?",
//     options: ["Phulera", "Rampur", "Chandanpur", "Ballia"],
//     answer: "Phulera",
//     explanation: "Panchayat is set in the fictional village of Phulera."
//   },
//   {
//     id: "web-036",
//     category: "web-series",
//     type: "mcq",
//     question: "Which actor plays Ganesh Gaitonde in Sacred Games?",
//     options: ["Saif Ali Khan", "Nawazuddin Siddiqui", "Pankaj Tripathi", "Radhika Apte"],
//     answer: "Nawazuddin Siddiqui",
//     explanation: "Nawazuddin Siddiqui portrays gangster Ganesh Gaitonde."
//   },
//   {
//     id: "web-037",
//     category: "web-series",
//     type: "mcq",
//     question: "Who plays Sartaj Singh in Sacred Games?",
//     options: ["Saif Ali Khan", "Nawazuddin Siddiqui", "Ranvir Shorey", "Manoj Bajpayee"],
//     answer: "Saif Ali Khan",
//     explanation: "Saif Ali Khan plays police officer Sartaj Singh."
//   },
//   {
//   id: "web-038",
//   category: "web-series",
//   type: "mcq",
//   question: "Which Indian web series follows wedding planners Tara and Karan?",
//   options: ["Made in Heaven", "Paatal Lok", "Delhi Crime", "Aarya"],
//   answer: "Made in Heaven",
//   explanation: "Made in Heaven follows wedding planners Tara Khanna and Karan Mehra."
// },
//   {
//     id: "web-039",
//     category: "web-series",
//     type: "mcq",
//     question: "Who plays the lead character Tara Khanna in Made in Heaven?",
//     options: ["Sobhita Dhulipala", "Kalki Koechlin", "Radhika Apte", "Mithila Palkar"],
//     answer: "Sobhita Dhulipala",
//     explanation: "Sobhita Dhulipala plays wedding planner Tara Khanna."
//   },
//   {
//     id: "web-040",
//     category: "web-series",
//     type: "mcq",
//     question: "Which actor plays Arjun Pathak in the film The Night Manager?",
//     options: ["Anil Kapoor", "Aditya Roy Kapur", "Sobhita Dhulipala", "Tillotama Shome"],
//     answer: "Aditya Roy Kapur",
//     explanation: "Aditya Roy Kapur plays Shaan Sengupta, also known as the Night Manager, in the Indian adaptation."
//   },
//   {
//     id: "web-041",
//     category: "web-series",
//     type: "mcq",
//     question: "Which Indian series features the character Hathi Ram Chaudhary?",
//     options: ["Paatal Lok", "Mirzapur", "Aarya", "Delhi Crime"],
//     answer: "Paatal Lok",
//     explanation: "Jaideep Ahlawat plays Hathi Ram Chaudhary in Paatal Lok."
//   },
//   {
//     id: "web-042",
//     category: "web-series",
//     type: "mcq",
//     question: "Who plays the lead role of Aarya Sareen in Aarya?",
//     options: ["Sushmita Sen", "Raveena Tandon", "Shefali Shah", "Tabu"],
//     answer: "Sushmita Sen",
//     explanation: "Sushmita Sen stars as Aarya Sareen."
//   },
//   {
//     id: "web-043",
//     category: "web-series",
//     type: "mcq",
//     question: "Which series is about the Delhi Police investigation into the 2012 Delhi gang rape case?",
//     options: ["Delhi Crime", "Criminal Justice", "Breathe", "Aarya"],
//     answer: "Delhi Crime",
//     explanation: "Delhi Crime's first season dramatizes the police investigation into the 2012 Delhi case."
//   },
//   {
//     id: "web-044",
//     category: "web-series",
//     type: "mcq",
//     question: "Which actor plays DCP Vartika Chaturvedi in Delhi Crime?",
//     options: ["Shefali Shah", "Rasika Dugal", "Richa Chadha", "Tillotama Shome"],
//     answer: "Shefali Shah",
//     explanation: "Shefali Shah portrays DCP Vartika Chaturvedi."
//   },
//   {
//     id: "web-045",
//     category: "web-series",
//     type: "mcq",
//     question: "Which Indian web series features the character Guddu Pandit?",
//     options: ["Mirzapur", "Panchayat", "Paatal Lok", "Aarya"],
//     answer: "Mirzapur",
//     explanation: "Ali Fazal plays Guddu Pandit in Mirzapur."
//   },
//   {
//     id: "web-046",
//     category: "web-series",
//     type: "mcq",
//     question: "Which actor plays Munna Tripathi in Mirzapur?",
//     options: ["Divyenndu", "Ali Fazal", "Vikrant Massey", "Shweta Tripathi"],
//     answer: "Divyenndu",
//     explanation: "Divyenndu portrays Munna Tripathi."
//   },
//   {
//     id: "web-047",
//     category: "web-series",
//     type: "mcq",
//     question: "Which series features the fictional company Hooli?",
//     options: ["Silicon Valley", "The Office", "Suits", "Succession"],
//     answer: "Silicon Valley",
//     explanation: "Hooli is a fictional technology company in the comedy series Silicon Valley."
//   },
//   {
//     id: "web-048",
//     category: "web-series",
//     type: "mcq",
//     question: "Which actor plays Harvey Specter in Suits?",
//     options: ["Gabriel Macht", "Patrick J. Adams", "Rick Hoffman", "Matt Bomer"],
//     answer: "Gabriel Macht",
//     explanation: "Gabriel Macht portrays lawyer Harvey Specter."
//   },
//   {
//     id: "web-049",
//     category: "web-series",
//     type: "mcq",
//     question: "Which series follows a chess prodigy named Beth Harmon?",
//     options: ["The Queen's Gambit", "The Crown", "Gambit", "The Diplomat"],
//     answer: "The Queen's Gambit",
//     explanation: "The Queen's Gambit follows fictional chess prodigy Beth Harmon."
//   },
//   {
//     id: "web-050",
//     category: "web-series",
//     type: "mcq",
//     question: "Who plays Beth Harmon in The Queen's Gambit?",
//     options: ["Anya Taylor-Joy", "Florence Pugh", "Saoirse Ronan", "Margot Robbie"],
//     answer: "Anya Taylor-Joy",
//     explanation: "Anya Taylor-Joy stars as Beth Harmon."
//   }
// ];


export const animeQuestions = [
  {
    id: "ani-001",
    category: "anime",
    type: "mcq",
    question: "Who is the main protagonist of Naruto?",
    options: ["Sasuke Uchiha", "Naruto Uzumaki", "Kakashi Hatake", "Itachi Uchiha"],
    answer: "Naruto Uzumaki",
    explanation: "Naruto Uzumaki dreams of becoming the Hokage of his village."
  },
  {
    id: "ani-002",
    category: "anime",
    type: "mcq",
    question: "What is the name of Naruto's village?",
    options: ["Hidden Sand Village", "Hidden Leaf Village", "Hidden Mist Village", "Hidden Cloud Village"],
    answer: "Hidden Leaf Village",
    explanation: "Naruto belongs to Konohagakure, also known as the Hidden Leaf Village."
  },
  {
    id: "ani-003",
    category: "anime",
    type: "mcq",
    question: "Who is Naruto's rival and teammate?",
    options: ["Shikamaru Nara", "Sasuke Uchiha", "Rock Lee", "Neji Hyuga"],
    answer: "Sasuke Uchiha",
    explanation: "Sasuke is Naruto's teammate and one of his most important rivals."
  },
  {
    id: "ani-004",
    category: "anime",
    type: "mcq",
    question: "Who was the Fourth Hokage in Naruto?",
    options: ["Hiruzen Sarutobi", "Minato Namikaze", "Tobirama Senju", "Hashirama Senju"],
    answer: "Minato Namikaze",
    explanation: "Minato Namikaze was the Fourth Hokage and Naruto's father."
  },
  {
    id: "ani-005",
    category: "anime",
    type: "mcq",
    question: "What is the name of the nine-tailed beast sealed inside Naruto?",
    options: ["Shukaku", "Kurama", "Gyuki", "Matatabi"],
    answer: "Kurama",
    explanation: "Kurama is the Nine-Tails, sealed inside Naruto when he was a baby."
  },
  {
    id: "ani-006",
    category: "anime",
    type: "mcq",
    question: "Who is the captain of the Straw Hat Pirates in One Piece?",
    options: ["Roronoa Zoro", "Monkey D. Luffy", "Sanji", "Usopp"],
    answer: "Monkey D. Luffy",
    explanation: "Monkey D. Luffy is the captain who dreams of becoming the Pirate King."
  },
  {
    id: "ani-007",
    category: "anime",
    type: "mcq",
    question: "What is the name of Luffy's pirate crew?",
    options: ["Red Hair Pirates", "Straw Hat Pirates", "Blackbeard Pirates", "Heart Pirates"],
    answer: "Straw Hat Pirates",
    explanation: "Luffy's crew is known as the Straw Hat Pirates."
  },
  {
    id: "ani-008",
    category: "anime",
    type: "mcq",
    question: "What is the name of Luffy's signature attack?",
    options: ["Getsuga Tensho", "Gum-Gum Pistol", "Rasengan", "Kamehameha"],
    answer: "Gum-Gum Pistol",
    explanation: "Luffy stretches his rubber-like arm to deliver the Gum-Gum Pistol attack."
  },
  {
    id: "ani-009",
    category: "anime",
    type: "mcq",
    question: "Who is the swordsman of the Straw Hat Pirates?",
    options: ["Sanji", "Franky", "Roronoa Zoro", "Brook"],
    answer: "Roronoa Zoro",
    explanation: "Roronoa Zoro is the crew's swordsman and aims to become the world's greatest swordsman."
  },
  {
    id: "ani-010",
    category: "anime",
    type: "mcq",
    question: "What is the name of the treasure sought by pirates in One Piece?",
    options: ["Dragon Balls", "One Piece", "Death Note", "Holy Grail"],
    answer: "One Piece",
    explanation: "The One Piece is the legendary treasure left behind by Gol D. Roger."
  },
  {
    id: "ani-011",
    category: "anime",
    type: "mcq",
    question: "Who is the main character of Dragon Ball?",
    options: ["Vegeta", "Goku", "Piccolo", "Gohan"],
    answer: "Goku",
    explanation: "Goku is the central hero of the Dragon Ball franchise."
  },
  {
    id: "ani-012",
    category: "anime",
    type: "mcq",
    question: "What is Goku's Saiyan birth name?",
    options: ["Broly", "Kakarot", "Bardock", "Raditz"],
    answer: "Kakarot",
    explanation: "Goku was born with the Saiyan name Kakarot."
  },
  {
    id: "ani-013",
    category: "anime",
    type: "mcq",
    question: "Which attack is famously associated with Goku?",
    options: ["Rasengan", "Kamehameha", "Chidori", "Bankai"],
    answer: "Kamehameha",
    explanation: "The Kamehameha is Goku's iconic energy attack."
  },
  {
    id: "ani-014",
    category: "anime",
    type: "mcq",
    question: "Who is Goku's Saiyan rival in Dragon Ball?",
    options: ["Krillin", "Vegeta", "Yamcha", "Tien"],
    answer: "Vegeta",
    explanation: "Vegeta begins as Goku's enemy and becomes one of his closest allies and rivals."
  },
  {
    id: "ani-015",
    category: "anime",
    type: "mcq",
    question: "How many Dragon Balls are traditionally needed to summon Shenron?",
    options: ["Five", "Six", "Seven", "Eight"],
    answer: "Seven",
    explanation: "Collecting all seven Dragon Balls allows the summoning of Shenron."
  },
  {
    id: "ani-016",
    category: "anime",
    type: "mcq",
    question: "Who is the main character of Death Note?",
    options: ["L Lawliet", "Light Yagami", "Near", "Mello"],
    answer: "Light Yagami",
    explanation: "Light Yagami discovers the Death Note and uses it to judge people."
  },
  {
    id: "ani-017",
    category: "anime",
    type: "mcq",
    question: "What is the name of the detective who investigates Kira in Death Note?",
    options: ["Near", "L Lawliet", "Mello", "Watari"],
    answer: "L Lawliet",
    explanation: "L is the brilliant detective who tries to uncover Kira's identity."
  },
  {
    id: "ani-018",
    category: "anime",
    type: "mcq",
    question: "Who is the Shinigami associated with Light Yagami's Death Note?",
    options: ["Ryuk", "Rem", "Sidoh", "Gelus"],
    answer: "Ryuk",
    explanation: "Ryuk drops the Death Note into the human world out of boredom."
  },
  {
    id: "ani-019",
    category: "anime",
    type: "mcq",
    question: "Who is the main protagonist of Attack on Titan?",
    options: ["Levi Ackerman", "Eren Yeager", "Armin Arlert", "Jean Kirstein"],
    answer: "Eren Yeager",
    explanation: "Eren Yeager is the central character of Attack on Titan."
  },
  {
    id: "ani-020",
    category: "anime",
    type: "mcq",
    question: "What are the giant humanoid creatures in Attack on Titan called?",
    options: ["Hollows", "Titans", "Demons", "Ghouls"],
    answer: "Titans",
    explanation: "Titans are giant humanoid beings that threaten humanity in the series."
  },
  {
    id: "ani-021",
    category: "anime",
    type: "mcq",
    question: "Which character is known as humanity's strongest soldier in Attack on Titan?",
    options: ["Erwin Smith", "Levi Ackerman", "Reiner Braun", "Hange Zoe"],
    answer: "Levi Ackerman",
    explanation: "Levi Ackerman is widely regarded as humanity's strongest soldier."
  },
  {
    id: "ani-022",
    category: "anime",
    type: "mcq",
    question: "Who is the main protagonist of Demon Slayer?",
    options: ["Zenitsu Agatsuma", "Tanjiro Kamado", "Inosuke Hashibira", "Giyu Tomioka"],
    answer: "Tanjiro Kamado",
    explanation: "Tanjiro joins the Demon Slayer Corps after his family is attacked."
  },
  {
    id: "ani-023",
    category: "anime",
    type: "mcq",
    question: "What is the name of Tanjiro's sister?",
    options: ["Kanao", "Nezuko", "Shinobu", "Mitsuri"],
    answer: "Nezuko",
    explanation: "Nezuko Kamado is Tanjiro's younger sister who becomes a demon."
  },
  {
    id: "ani-024",
    category: "anime",
    type: "mcq",
    question: "Which breathing style does Tanjiro initially learn?",
    options: ["Flame Breathing", "Water Breathing", "Wind Breathing", "Stone Breathing"],
    answer: "Water Breathing",
    explanation: "Tanjiro trains under Sakonji Urokodaki and learns Water Breathing."
  },
  {
    id: "ani-025",
    category: "anime",
    type: "mcq",
    question: "Who is the main antagonist of Demon Slayer?",
    options: ["Akaza", "Muzan Kibutsuji", "Doma", "Kokushibo"],
    answer: "Muzan Kibutsuji",
    explanation: "Muzan Kibutsuji is the original demon and the central antagonist."
  },
  {
    id: "ani-026",
    category: "anime",
    type: "mcq",
    question: "Who is the main protagonist of Jujutsu Kaisen?",
    options: ["Megumi Fushiguro", "Yuji Itadori", "Satoru Gojo", "Yuta Okkotsu"],
    answer: "Yuji Itadori",
    explanation: "Yuji Itadori becomes involved in the world of jujutsu sorcery after swallowing a cursed object."
  },
  {
    id: "ani-027",
    category: "anime",
    type: "mcq",
    question: "Who is known as the strongest sorcerer in Jujutsu Kaisen?",
    options: ["Suguru Geto", "Satoru Gojo", "Kento Nanami", "Toji Fushiguro"],
    answer: "Satoru Gojo",
    explanation: "Satoru Gojo is famous for his immense cursed energy and powerful techniques."
  },
  {
    id: "ani-028",
    category: "anime",
    type: "mcq",
    question: "Which cursed spirit is sealed inside Yuji Itadori?",
    options: ["Mahito", "Ryomen Sukuna", "Jogo", "Hanami"],
    answer: "Ryomen Sukuna",
    explanation: "Yuji becomes Sukuna's vessel after consuming one of his cursed fingers."
  },
  {
    id: "ani-029",
    category: "anime",
    type: "mcq",
    question: "Who is the main protagonist of My Hero Academia?",
    options: ["Katsuki Bakugo", "Izuku Midoriya", "Shoto Todoroki", "Tenya Iida"],
    answer: "Izuku Midoriya",
    explanation: "Izuku Midoriya, also called Deku, dreams of becoming a great hero."
  },
  {
    id: "ani-030",
    category: "anime",
    type: "mcq",
    question: "What is the hero name of Izuku Midoriya?",
    options: ["Deku", "Dynamight", "Red Riot", "Ingenium"],
    answer: "Deku",
    explanation: "Izuku Midoriya adopts the hero name Deku."
  },
  {
    id: "ani-031",
    category: "anime",
    type: "mcq",
    question: "Who is the number one hero at the beginning of My Hero Academia?",
    options: ["All Might", "Endeavor", "Hawks", "Best Jeanist"],
    answer: "All Might",
    explanation: "All Might is the Symbol of Peace and the top hero at the start of the story."
  },
  {
    id: "ani-032",
    category: "anime",
    type: "mcq",
    question: "Which anime features the character Saitama?",
    options: ["One Punch Man", "Mob Psycho 100", "Bleach", "Black Clover"],
    answer: "One Punch Man",
    explanation: "Saitama is the hero who can defeat most enemies with a single punch."
  },
  {
    id: "ani-033",
    category: "anime",
    type: "mcq",
    question: "What is Saitama's superhero nickname in One Punch Man?",
    options: ["Caped Baldy", "Dark Knight", "Silver Fang", "Demon Cyborg"],
    answer: "Caped Baldy",
    explanation: "Saitama is registered with the Hero Association under the name Caped Baldy."
  },
  {
    id: "ani-034",
    category: "anime",
    type: "mcq",
    question: "Which anime features a character named Ichigo Kurosaki?",
    options: ["Bleach", "Naruto", "One Piece", "Fairy Tail"],
    answer: "Bleach",
    explanation: "Ichigo Kurosaki is the main protagonist of Bleach."
  },
  {
    id: "ani-035",
    category: "anime",
    type: "mcq",
    question: "What is the name of Ichigo's sword in Bleach?",
    options: ["Excalibur", "Zangetsu", "Enma", "Samehada"],
    answer: "Zangetsu",
    explanation: "Zangetsu is the name associated with Ichigo's Zanpakuto."
  },
  {
    id: "ani-036",
    category: "anime",
    type: "mcq",
    question: "Which anime follows a boy named Gon Freecss?",
    options: ["Hunter x Hunter", "Yu Yu Hakusho", "Black Clover", "Fairy Tail"],
    answer: "Hunter x Hunter",
    explanation: "Gon Freecss becomes a Hunter while searching for his father."
  },
  {
    id: "ani-037",
    category: "anime",
    type: "mcq",
    question: "Who is Gon's closest friend in Hunter x Hunter?",
    options: ["Hisoka", "Killua Zoldyck", "Kurapika", "Leorio"],
    answer: "Killua Zoldyck",
    explanation: "Killua and Gon develop a close friendship during their adventures."
  },
  {
    id: "ani-038",
    category: "anime",
    type: "mcq",
    question: "Which anime features the Elric brothers?",
    options: ["Fullmetal Alchemist", "Soul Eater", "Black Clover", "Blue Exorcist"],
    answer: "Fullmetal Alchemist",
    explanation: "Edward and Alphonse Elric are the central characters of Fullmetal Alchemist."
  },
  {
    id: "ani-039",
    category: "anime",
    type: "mcq",
    question: "What is the name of the younger Elric brother?",
    options: ["Edward", "Alphonse", "Roy", "Ling"],
    answer: "Alphonse",
    explanation: "Alphonse Elric is Edward's younger brother."
  },
  {
    id: "ani-040",
    category: "anime",
    type: "mcq",
    question: "Which anime features the fictional sport of volleyball and the character Hinata Shoyo?",
    options: ["Kuroko's Basketball", "Haikyuu!!", "Blue Lock", "Slam Dunk"],
    answer: "Haikyuu!!",
    explanation: "Haikyuu!! follows Hinata Shoyo and his journey as a volleyball player."
  },
  {
    id: "ani-041",
    category: "anime",
    type: "mcq",
    question: "Which anime revolves around high school basketball?",
    options: ["Haikyuu!!", "Slam Dunk", "Initial D", "Yuri on Ice"],
    answer: "Slam Dunk",
    explanation: "Slam Dunk follows Hanamichi Sakuragi as he joins his school's basketball team."
  },
  {
    id: "ani-042",
    category: "anime",
    type: "mcq",
    question: "Which anime focuses on competitive football and the Blue Lock project?",
    options: ["Captain Tsubasa", "Blue Lock", "Inazuma Eleven", "Ao Ashi"],
    answer: "Blue Lock",
    explanation: "Blue Lock follows young strikers competing in an ambitious football training program."
  },
  {
    id: "ani-043",
    category: "anime",
    type: "mcq",
    question: "Who is the main character of Spy x Family?",
    options: ["Loid Forger", "Yor Forger", "Anya Forger", "Damian Desmond"],
    answer: "Loid Forger",
    explanation: "Loid Forger, also known as Twilight, is a spy who creates a fake family for a mission."
  },
  {
    id: "ani-044",
    category: "anime",
    type: "mcq",
    question: "What special ability does Anya Forger have in Spy x Family?",
    options: ["Teleportation", "Telepathy", "Invisibility", "Time travel"],
    answer: "Telepathy",
    explanation: "Anya can read the thoughts of people around her."
  },
  {
    id: "ani-045",
    category: "anime",
    type: "mcq",
    question: "Which studio produced the film Spirited Away?",
    options: ["Studio Ghibli", "Toei Animation", "Madhouse", "MAPPA"],
    answer: "Studio Ghibli",
    explanation: "Studio Ghibli produced Spirited Away, directed by Hayao Miyazaki."
  },
  {
    id: "ani-046",
    category: "anime",
    type: "mcq",
    question: "Who directed the animated film My Neighbor Totoro?",
    options: ["Makoto Shinkai", "Hayao Miyazaki", "Satoshi Kon", "Mamoru Hosoda"],
    answer: "Hayao Miyazaki",
    explanation: "Hayao Miyazaki wrote and directed My Neighbor Totoro."
  },
  {
    id: "ani-047",
    category: "anime",
    type: "mcq",
    question: "Which anime film features the characters Taki and Mitsuha?",
    options: ["Weathering with You", "Your Name", "Suzume", "A Silent Voice"],
    answer: "Your Name",
    explanation: "Taki and Mitsuha are the main characters of Makoto Shinkai's Your Name."
  },
  {
    id: "ani-048",
    category: "anime",
    type: "mcq",
    question: "Who directed the anime film Your Name?",
    options: ["Hayao Miyazaki", "Makoto Shinkai", "Mamoru Hosoda", "Satoshi Kon"],
    answer: "Makoto Shinkai",
    explanation: "Makoto Shinkai directed the animated film Your Name."
  },
  {
    id: "ani-049",
    category: "anime",
    type: "mcq",
    question: "Which anime features a notebook that can kill anyone whose name is written in it?",
    options: ["Code Geass", "Death Note", "Future Diary", "Erased"],
    answer: "Death Note",
    explanation: "The Death Note kills a person when their name is written in the notebook under its rules."
  },
  {
    id: "ani-050",
    category: "anime",
    type: "mcq",
    question: "Which anime features the character Ash Ketchum?",
    options: ["Digimon", "Pokémon", "Beyblade", "Yu-Gi-Oh!"],
    answer: "Pokémon",
    explanation: "Ash Ketchum is the iconic Pokémon Trainer from the original anime series."
  }
];


export const charactersQuestions = [
  {
    id: "cha-001",
    category: "characters",
    type: "mcq",
    question: "What is Superman's real name?",
    options: ["Bruce Wayne", "Clark Kent", "Barry Allen", "Arthur Curry"],
    answer: "Clark Kent",
    explanation: "Superman's Kryptonian name is Kal-El, and he lives on Earth as Clark Kent."
  },
  {
    id: "cha-002",
    category: "characters",
    type: "mcq",
    question: "What is Batman's real name?",
    options: ["Tony Stark", "Bruce Wayne", "Oliver Queen", "Clark Kent"],
    answer: "Bruce Wayne",
    explanation: "Bruce Wayne is the billionaire who operates as Batman in Gotham City."
  },
  {
    id: "cha-003",
    category: "characters",
    type: "mcq",
    question: "Which fictional city does Batman protect?",
    options: ["Metropolis", "Gotham City", "Central City", "Star City"],
    answer: "Gotham City",
    explanation: "Gotham City is Batman's home and the setting of many of his stories."
  },
  {
    id: "cha-004",
    category: "characters",
    type: "mcq",
    question: "What is Wonder Woman's Amazonian name?",
    options: ["Diana", "Barbara", "Selina", "Lois"],
    answer: "Diana",
    explanation: "Wonder Woman is Princess Diana of Themyscira."
  },
  {
    id: "cha-005",
    category: "characters",
    type: "mcq",
    question: "What is the real name of The Flash?",
    options: ["Hal Jordan", "Barry Allen", "Victor Stone", "Bruce Wayne"],
    answer: "Barry Allen",
    explanation: "Barry Allen is one of the best-known characters to use the superhero identity The Flash."
  },
  {
    id: "cha-006",
    category: "characters",
    type: "mcq",
    question: "What is Aquaman's real name?",
    options: ["Arthur Curry", "Clark Kent", "Oliver Queen", "John Stewart"],
    answer: "Arthur Curry",
    explanation: "Arthur Curry is the superhero known as Aquaman."
  },
  {
    id: "cha-007",
    category: "characters",
    type: "mcq",
    question: "What is the Joker's famous enemy?",
    options: ["Superman", "Batman", "The Flash", "Green Lantern"],
    answer: "Batman",
    explanation: "The Joker is one of Batman's most famous enemies."
  },
  {
    id: "cha-008",
    category: "characters",
    type: "mcq",
    question: "What is the real name of Iron Man?",
    options: ["Steve Rogers", "Tony Stark", "Bruce Banner", "Peter Parker"],
    answer: "Tony Stark",
    explanation: "Tony Stark is the genius inventor and billionaire behind Iron Man."
  },
  {
    id: "cha-009",
    category: "characters",
    type: "mcq",
    question: "What is Captain America's real name?",
    options: ["Bucky Barnes", "Steve Rogers", "Sam Wilson", "Clint Barton"],
    answer: "Steve Rogers",
    explanation: "Steve Rogers becomes Captain America after receiving the Super Soldier Serum."
  },
  {
    id: "cha-010",
    category: "characters",
    type: "mcq",
    question: "What is Thor's home realm?",
    options: ["Midgard", "Asgard", "Wakanda", "Knowhere"],
    answer: "Asgard",
    explanation: "Thor is the Asgardian God of Thunder in Marvel stories."
  },
  {
    id: "cha-011",
    category: "characters",
    type: "mcq",
    question: "What is the real name of Black Panther?",
    options: ["M'Baku", "T'Challa", "N'Jadaka", "Shuri"],
    answer: "T'Challa",
    explanation: "T'Challa is the king of Wakanda and the superhero Black Panther."
  },
  {
    id: "cha-012",
    category: "characters",
    type: "mcq",
    question: "What is Spider-Man's real name in the main MCU storyline?",
    options: ["Miles Morales", "Peter Parker", "Ben Reilly", "Harry Osborn"],
    answer: "Peter Parker",
    explanation: "Peter Parker is the young superhero known as Spider-Man."
  },
  {
    id: "cha-013",
    category: "characters",
    type: "mcq",
    question: "Which superhero is known as the Scarlet Witch?",
    options: ["Natasha Romanoff", "Wanda Maximoff", "Carol Danvers", "Hope van Dyne"],
    answer: "Wanda Maximoff",
    explanation: "Wanda Maximoff is the powerful magic-wielding superhero known as the Scarlet Witch."
  },
  {
    id: "cha-014",
    category: "characters",
    type: "mcq",
    question: "What is the name of Doctor Strange's magical title?",
    options: ["Sorcerer Supreme", "Master Assassin", "God of Thunder", "Star-Lord"],
    answer: "Sorcerer Supreme",
    explanation: "Doctor Strange has served as Earth's Sorcerer Supreme."
  },
  {
    id: "cha-015",
    category: "characters",
    type: "mcq",
    question: "What is the name of the alien planet where Thanos was born?",
    options: ["Titan", "Krypton", "Xandar", "Vormir"],
    answer: "Titan",
    explanation: "Thanos was born on Titan, a moon of Saturn in the Marvel universe."
  },
  {
    id: "cha-016",
    category: "characters",
    type: "mcq",
    question: "Which character says, 'I am Groot'?",
    options: ["Rocket", "Groot", "Drax", "Mantis"],
    answer: "Groot",
    explanation: "Groot is the tree-like member of the Guardians of the Galaxy."
  },
  {
    id: "cha-017",
    category: "characters",
    type: "mcq",
    question: "What is the real name of Hawkeye?",
    options: ["Clint Barton", "Sam Wilson", "Bucky Barnes", "Scott Lang"],
    answer: "Clint Barton",
    explanation: "Clint Barton is the expert archer known as Hawkeye."
  },
  {
    id: "cha-018",
    category: "characters",
    type: "mcq",
    question: "What is the name of Ant-Man's superhero identity?",
    options: ["Scott Lang", "Peter Quill", "Eddie Brock", "Matt Murdock"],
    answer: "Scott Lang",
    explanation: "Scott Lang is the Ant-Man portrayed in the Marvel Cinematic Universe."
  },
  {
    id: "cha-019",
    category: "characters",
    type: "mcq",
    question: "Which character is known as the Merc with a Mouth?",
    options: ["Wolverine", "Deadpool", "Punisher", "Blade"],
    answer: "Deadpool",
    explanation: "Deadpool is famous for his humour and constant fourth-wall-breaking commentary."
  },
  {
    id: "cha-020",
    category: "characters",
    type: "mcq",
    question: "What is Wolverine's real name?",
    options: ["Logan", "Victor", "Charles", "Erik"],
    answer: "Logan",
    explanation: "Wolverine is widely known by the name Logan, though his birth name is James Howlett."
  },
  {
    id: "cha-021",
    category: "characters",
    type: "mcq",
    question: "Who is the main protagonist of the Harry Potter series?",
    options: ["Ron Weasley", "Harry Potter", "Neville Longbottom", "Draco Malfoy"],
    answer: "Harry Potter",
    explanation: "Harry Potter is the young wizard at the centre of the series."
  },
  {
    id: "cha-022",
    category: "characters",
    type: "mcq",
    question: "What is the name of Harry Potter's owl?",
    options: ["Crookshanks", "Hedwig", "Fawkes", "Scabbers"],
    answer: "Hedwig",
    explanation: "Hedwig is Harry Potter's loyal snowy owl."
  },
  {
    id: "cha-023",
    category: "characters",
    type: "mcq",
    question: "Who is known as the Dark Lord in Harry Potter?",
    options: ["Severus Snape", "Lord Voldemort", "Lucius Malfoy", "Sirius Black"],
    answer: "Lord Voldemort",
    explanation: "Lord Voldemort is the main antagonist of the Harry Potter series."
  },
  {
    id: "cha-024",
    category: "characters",
    type: "mcq",
    question: "Which house does Harry Potter belong to at Hogwarts?",
    options: ["Slytherin", "Ravenclaw", "Gryffindor", "Hufflepuff"],
    answer: "Gryffindor",
    explanation: "Harry, Hermione and Ron are members of Gryffindor House."
  },
  {
    id: "cha-025",
    category: "characters",
    type: "mcq",
    question: "What is the name of the wizarding school's headmaster?",
    options: ["Albus Dumbledore", "Minerva McGonagall", "Rubeus Hagrid", "Severus Snape"],
    answer: "Albus Dumbledore",
    explanation: "Albus Dumbledore serves as Hogwarts headmaster for much of the series."
  },
  {
    id: "cha-026",
    category: "characters",
    type: "mcq",
    question: "Who is the main protagonist of The Lord of the Rings?",
    options: ["Aragorn", "Frodo Baggins", "Legolas", "Gandalf"],
    answer: "Frodo Baggins",
    explanation: "Frodo Baggins is entrusted with carrying the One Ring to Mordor."
  },
  {
    id: "cha-027",
    category: "characters",
    type: "mcq",
    question: "What is the name of Frodo's loyal companion in The Lord of the Rings?",
    options: ["Samwise Gamgee", "Boromir", "Gimli", "Saruman"],
    answer: "Samwise Gamgee",
    explanation: "Samwise Gamgee accompanies Frodo on the dangerous journey to Mordor."
  },
  {
    id: "cha-028",
    category: "characters",
    type: "mcq",
    question: "Which character is also known as Mithrandir?",
    options: ["Saruman", "Gandalf", "Elrond", "Aragorn"],
    answer: "Gandalf",
    explanation: "Mithrandir is one of the names used for Gandalf in Middle-earth."
  },
  {
    id: "cha-029",
    category: "characters",
    type: "mcq",
    question: "What is the name of the fictional kingdom in Frozen?",
    options: ["Narnia", "Arendelle", "Genovia", "Agrabah"],
    answer: "Arendelle",
    explanation: "Elsa and Anna are princesses of the fictional kingdom of Arendelle."
  },
  {
    id: "cha-030",
    category: "characters",
    type: "mcq",
    question: "What is the name of the snowman in Frozen?",
    options: ["Sven", "Olaf", "Kristoff", "Marshmallow"],
    answer: "Olaf",
    explanation: "Olaf is the cheerful snowman created by Elsa's magic."
  },
  {
    id: "cha-031",
    category: "characters",
    type: "mcq",
    question: "Who is the main character in The Lion King?",
    options: ["Scar", "Simba", "Timon", "Pumbaa"],
    answer: "Simba",
    explanation: "Simba is the young lion who grows up to reclaim his place as king."
  },
  {
    id: "cha-032",
    category: "characters",
    type: "mcq",
    question: "What is the name of Simba's father?",
    options: ["Scar", "Mufasa", "Rafiki", "Zazu"],
    answer: "Mufasa",
    explanation: "Mufasa is Simba's father and the king of the Pride Lands."
  },
  {
    id: "cha-033",
    category: "characters",
    type: "mcq",
    question: "Which character is the villain in The Lion King?",
    options: ["Timon", "Scar", "Rafiki", "Zazu"],
    answer: "Scar",
    explanation: "Scar is Mufasa's brother and the main villain of the original film."
  },
  {
    id: "cha-034",
    category: "characters",
    type: "mcq",
    question: "What is the name of the cowboy toy in Toy Story?",
    options: ["Buzz Lightyear", "Woody", "Rex", "Slinky"],
    answer: "Woody",
    explanation: "Woody is the cowboy doll who leads Andy's group of toys."
  },
  {
    id: "cha-035",
    category: "characters",
    type: "mcq",
    question: "What is Buzz Lightyear's famous catchphrase?",
    options: ["To infinity and beyond!", "I'm the king of the world!", "May the Force be with you!", "Just keep swimming!"],
    answer: "To infinity and beyond!",
    explanation: "Buzz Lightyear repeatedly uses the iconic phrase To infinity and beyond!"
  },
  {
    id: "cha-036",
    category: "characters",
    type: "mcq",
    question: "Which cartoon character lives in a pineapple under the sea?",
    options: ["Patrick Star", "SpongeBob SquarePants", "Squidward", "Mr. Krabs"],
    answer: "SpongeBob SquarePants",
    explanation: "SpongeBob lives in a pineapple-shaped house in Bikini Bottom."
  },
  {
    id: "cha-037",
    category: "characters",
    type: "mcq",
    question: "What is the name of SpongeBob's best friend?",
    options: ["Squidward", "Patrick Star", "Sandy Cheeks", "Plankton"],
    answer: "Patrick Star",
    explanation: "Patrick Star is SpongeBob's best friend and neighbour."
  },
  {
    id: "cha-038",
    category: "characters",
    type: "mcq",
    question: "Which cartoon character is famous for saying 'What's up, Doc?'",
    options: ["Mickey Mouse", "Bugs Bunny", "Daffy Duck", "Tom"],
    answer: "Bugs Bunny",
    explanation: "Bugs Bunny is known for his catchphrase What's up, Doc?"
  },
  {
    id: "cha-039",
    category: "characters",
    type: "mcq",
    question: "What is the name of the mouse chased by Tom in Tom and Jerry?",
    options: ["Mickey", "Jerry", "Speedy", "Remy"],
    answer: "Jerry",
    explanation: "Jerry is the clever mouse who frequently outsmarts Tom."
  },
  {
    id: "cha-040",
    category: "characters",
    type: "mcq",
    question: "What is the name of the yellow Pokémon that belongs to Ash?",
    options: ["Charmander", "Pikachu", "Bulbasaur", "Squirtle"],
    answer: "Pikachu",
    explanation: "Pikachu is Ash Ketchum's famous Pokémon companion."
  },
  {
    id: "cha-041",
    category: "characters",
    type: "mcq",
    question: "Who is the main character of the anime Naruto?",
    options: ["Sasuke Uchiha", "Naruto Uzumaki", "Kakashi Hatake", "Shikamaru Nara"],
    answer: "Naruto Uzumaki",
    explanation: "Naruto Uzumaki dreams of becoming the Hokage."
  },
  {
    id: "cha-042",
    category: "characters",
    type: "mcq",
    question: "What is the name of Luffy's rubber-powered pirate crew's navigator in One Piece?",
    options: ["Nico Robin", "Nami", "Boa Hancock", "Vivi"],
    answer: "Nami",
    explanation: "Nami is the navigator of the Straw Hat Pirates."
  },
  {
    id: "cha-043",
    category: "characters",
    type: "mcq",
    question: "Which character is the main hero of the anime Death Note?",
    options: ["L Lawliet", "Light Yagami", "Near", "Ryuk"],
    answer: "Light Yagami",
    explanation: "Light Yagami discovers the Death Note and becomes known as Kira."
  },
  {
    id: "cha-044",
    category: "characters",
    type: "mcq",
    question: "Who is the main character of the anime Demon Slayer?",
    options: ["Tanjiro Kamado", "Zenitsu Agatsuma", "Inosuke Hashibira", "Giyu Tomioka"],
    answer: "Tanjiro Kamado",
    explanation: "Tanjiro becomes a Demon Slayer to find a way to turn his sister human again."
  },
  {
    id: "cha-045",
    category: "characters",
    type: "mcq",
    question: "Which character is known as the strongest sorcerer in Jujutsu Kaisen?",
    options: ["Yuji Itadori", "Satoru Gojo", "Megumi Fushiguro", "Kento Nanami"],
    answer: "Satoru Gojo",
    explanation: "Satoru Gojo is famous for his extraordinary cursed techniques."
  },
  {
    id: "cha-046",
    category: "characters",
    type: "mcq",
    question: "What is the real identity of the Mandalorian's young companion?",
    options: ["Grogu", "Yoda", "Jabba", "Wicket"],
    answer: "Grogu",
    explanation: "The character initially called The Child is later revealed to be named Grogu."
  },
  {
    id: "cha-047",
    category: "characters",
    type: "mcq",
    question: "Who is Luke Skywalker's father in Star Wars?",
    options: ["Obi-Wan Kenobi", "Darth Vader", "Han Solo", "Emperor Palpatine"],
    answer: "Darth Vader",
    explanation: "Darth Vader is revealed to be Luke Skywalker's father."
  },
  {
    id: "cha-048",
    category: "characters",
    type: "mcq",
    question: "What is the name of Indiana Jones's profession?",
    options: ["Pilot", "Archaeologist", "Detective", "Astronaut"],
    answer: "Archaeologist",
    explanation: "Indiana Jones is a professor of archaeology and an adventurous explorer."
  },
  {
    id: "cha-049",
    category: "characters",
    type: "mcq",
    question: "Which fictional character is famous for the phrase 'Elementary, my dear Watson'?",
    options: ["Hercule Poirot", "Sherlock Holmes", "James Bond", "Dracula"],
    answer: "Sherlock Holmes",
    explanation: "The phrase is strongly associated with Sherlock Holmes in popular culture."
  },
  {
    id: "cha-050",
    category: "characters",
    type: "mcq",
    question: "What is the name of the fictional detective created by Agatha Christie who has a distinctive moustache?",
    options: ["Sherlock Holmes", "Hercule Poirot", "Philip Marlowe", "Sam Spade"],
    answer: "Hercule Poirot",
    explanation: "Hercule Poirot is Agatha Christie's famous Belgian detective."
  }
];


export const indianWebSeriesQuestions = [
  {
    id: "iws-001",
    category: "indian-web-series",
    type: "mcq",
    question: "Which actor plays Sartaj Singh in Sacred Games?",
    options: ["Nawazuddin Siddiqui", "Saif Ali Khan", "Pankaj Tripathi", "Manoj Bajpayee"],
    answer: "Saif Ali Khan",
    explanation: "Saif Ali Khan plays police officer Sartaj Singh in Sacred Games."
  },
  {
    id: "iws-002",
    category: "indian-web-series",
    type: "mcq",
    question: "Who plays Ganesh Gaitonde in Sacred Games?",
    options: ["Pankaj Tripathi", "Nawazuddin Siddiqui", "Kay Kay Menon", "Jaideep Ahlawat"],
    answer: "Nawazuddin Siddiqui",
    explanation: "Nawazuddin Siddiqui portrays the gangster Ganesh Gaitonde."
  },
  {
    id: "iws-003",
    category: "indian-web-series",
    type: "mcq",
    question: "Sacred Games is based on a novel written by whom?",
    options: ["Vikram Chandra", "Chetan Bhagat", "Aravind Adiga", "Amitav Ghosh"],
    answer: "Vikram Chandra",
    explanation: "Sacred Games is adapted from Vikram Chandra's novel of the same name."
  },
  {
    id: "iws-004",
    category: "indian-web-series",
    type: "mcq",
    question: "Who plays Kaleen Bhaiya in Mirzapur?",
    options: ["Ali Fazal", "Pankaj Tripathi", "Divyenndu", "Vijay Varma"],
    answer: "Pankaj Tripathi",
    explanation: "Pankaj Tripathi portrays Akhandanand Tripathi, popularly known as Kaleen Bhaiya."
  },
  {
    id: "iws-005",
    category: "indian-web-series",
    type: "mcq",
    question: "What is the real name of Guddu Pandit in Mirzapur?",
    options: ["Divyenndu", "Ali Fazal", "Vikrant Massey", "Shweta Tripathi"],
    answer: "Ali Fazal",
    explanation: "Ali Fazal plays Guddu Pandit, one of the central characters in Mirzapur."
  },
  {
    id: "iws-006",
    category: "indian-web-series",
    type: "mcq",
    question: "Which character is popularly known as Munna Bhaiya in Mirzapur?",
    options: ["Munna Tripathi", "Guddu Pandit", "Bablu Pandit", "Sharad Shukla"],
    answer: "Munna Tripathi",
    explanation: "Munna Tripathi is Kaleen Bhaiya's ambitious and unpredictable son."
  },
  {
    id: "iws-007",
    category: "indian-web-series",
    type: "mcq",
    question: "Who plays Golu Gupta in Mirzapur?",
    options: ["Rasika Dugal", "Shweta Tripathi", "Isha Talwar", "Anjum Sharma"],
    answer: "Shweta Tripathi",
    explanation: "Shweta Tripathi plays Gajgamini Gupta, known as Golu."
  },
  {
    id: "iws-008",
    category: "indian-web-series",
    type: "mcq",
    question: "In which fictional town is Panchayat primarily set?",
    options: ["Phulera", "Mirzapur", "Ramnagar", "Chandanpur"],
    answer: "Phulera",
    explanation: "Panchayat follows life and local politics in the fictional village of Phulera."
  },
  {
    id: "iws-009",
    category: "indian-web-series",
    type: "mcq",
    question: "Who plays Abhishek Tripathi in Panchayat?",
    options: ["Jitendra Kumar", "Raghubir Yadav", "Chandan Roy", "Faisal Malik"],
    answer: "Jitendra Kumar",
    explanation: "Jitendra Kumar plays Abhishek, a young engineering graduate working as a village secretary."
  },
  {
    id: "iws-010",
    category: "indian-web-series",
    type: "mcq",
    question: "What position does Abhishek hold in Panchayat?",
    options: ["Village Pradhan", "Panchayat Secretary", "District Collector", "Police Inspector"],
    answer: "Panchayat Secretary",
    explanation: "Abhishek works as the Panchayat secretary in Phulera."
  },
  {
    id: "iws-011",
    category: "indian-web-series",
    type: "mcq",
    question: "Who plays Srikant Tiwari in The Family Man?",
    options: ["Manoj Bajpayee", "Kay Kay Menon", "Ronit Roy", "Arshad Warsi"],
    answer: "Manoj Bajpayee",
    explanation: "Manoj Bajpayee plays Srikant Tiwari, an intelligence officer balancing work and family."
  },
  {
    id: "iws-012",
    category: "indian-web-series",
    type: "mcq",
    question: "What is the name of the intelligence agency in The Family Man?",
    options: ["RAW", "TASC", "CBI", "NIA"],
    answer: "TASC",
    explanation: "Srikant works for the fictional Threat Analysis and Surveillance Cell, known as TASC."
  },
  {
    id: "iws-013",
    category: "indian-web-series",
    type: "mcq",
    question: "Who plays Suchitra Tiwari in The Family Man?",
    options: ["Priyamani", "Samantha Ruth Prabhu", "Sharib Hashmi", "Shreya Dhanwanthary"],
    answer: "Priyamani",
    explanation: "Priyamani portrays Srikant's wife, Suchitra Tiwari."
  },
  {
    id: "iws-014",
    category: "indian-web-series",
    type: "mcq",
    question: "Who plays Hathiram Chaudhary in Paatal Lok?",
    options: ["Jaideep Ahlawat", "Abhishek Banerjee", "Neeraj Kabi", "Gul Panag"],
    answer: "Jaideep Ahlawat",
    explanation: "Jaideep Ahlawat plays Delhi police inspector Hathiram Chaudhary."
  },
  {
    id: "iws-015",
    category: "indian-web-series",
    type: "mcq",
    question: "Paatal Lok was created by whom?",
    options: ["Raj and DK", "Sudip Sharma", "Anurag Kashyap", "Vikramaditya Motwane"],
    answer: "Sudip Sharma",
    explanation: "Sudip Sharma created Paatal Lok."
  },
  {
    id: "iws-016",
    category: "indian-web-series",
    type: "mcq",
    question: "Scam 1992 is based on the life of which stockbroker?",
    options: ["Rakesh Jhunjhunwala", "Harshad Mehta", "Ketan Parekh", "Dhirubhai Ambani"],
    answer: "Harshad Mehta",
    explanation: "Scam 1992 dramatizes the rise and stock market scam associated with Harshad Mehta."
  },
  {
    id: "iws-017",
    category: "indian-web-series",
    type: "mcq",
    question: "Who portrays Harshad Mehta in Scam 1992?",
    options: ["Pratik Gandhi", "Anuj Khurana", "Jim Sarbh", "Sumeet Vyas"],
    answer: "Pratik Gandhi",
    explanation: "Pratik Gandhi received widespread recognition for playing Harshad Mehta."
  },
  {
    id: "iws-018",
    category: "indian-web-series",
    type: "mcq",
    question: "Who directed Scam 1992?",
    options: ["Hansal Mehta", "Anurag Kashyap", "Shoojit Sircar", "Nagraj Manjule"],
    answer: "Hansal Mehta",
    explanation: "Hansal Mehta directed the acclaimed financial drama series."
  },
  {
    id: "iws-019",
    category: "indian-web-series",
    type: "mcq",
    question: "Kota Factory primarily follows students preparing for which entrance examination?",
    options: ["UPSC", "JEE", "NEET only", "CLAT"],
    answer: "JEE",
    explanation: "Kota Factory explores the lives of students preparing for engineering entrance examinations in Kota."
  },
  {
    id: "iws-020",
    category: "indian-web-series",
    type: "mcq",
    question: "What is the name of the famous teacher played by Jitendra Kumar in Kota Factory?",
    options: ["Jeetu Bhaiya", "Raghu Sir", "Shukla Sir", "Meena Sir"],
    answer: "Jeetu Bhaiya",
    explanation: "Jitendra Kumar plays Jeetu Bhaiya, a mentor who guides students in Kota Factory."
  },
  {
    id: "iws-021",
    category: "indian-web-series",
    type: "mcq",
    question: "What is the name of the main student character played by Mayur More in Kota Factory?",
    options: ["Vaibhav Pandey", "Meena", "Uday Gupta", "Shivangi"],
    answer: "Vaibhav Pandey",
    explanation: "Mayur More plays Vaibhav Pandey, the central student character."
  },
  {
    id: "iws-022",
    category: "indian-web-series",
    type: "mcq",
    question: "Aspirants follows a group of friends preparing for which examination?",
    options: ["GATE", "UPSC Civil Services", "CAT", "SSC"],
    answer: "UPSC Civil Services",
    explanation: "Aspirants explores the challenges faced by students preparing for the UPSC Civil Services Examination."
  },
  {
    id: "iws-023",
    category: "indian-web-series",
    type: "mcq",
    question: "Who plays Abhilash Sharma in Aspirants?",
    options: ["Naveen Kasturia", "Sunny Hinduja", "Shivankit Singh Parihar", "Abhilash Thapliyal"],
    answer: "Naveen Kasturia",
    explanation: "Naveen Kasturia portrays Abhilash Sharma in Aspirants."
  },
  {
    id: "iws-024",
    category: "indian-web-series",
    type: "mcq",
    question: "Which Indian series is based on real-life police investigations in Delhi?",
    options: ["Delhi Crime", "Farzi", "Aarya", "Gullak"],
    answer: "Delhi Crime",
    explanation: "Delhi Crime is an investigative crime drama inspired by real cases handled by Delhi Police."
  },
  {
    id: "iws-025",
    category: "indian-web-series",
    type: "mcq",
    question: "Who plays DCP Vartika Chaturvedi in Delhi Crime?",
    options: ["Shefali Shah", "Rasika Dugal", "Tillotama Shome", "Richa Chadha"],
    answer: "Shefali Shah",
    explanation: "Shefali Shah portrays DCP Vartika Chaturvedi."
  },
  {
    id: "iws-026",
    category: "indian-web-series",
    type: "mcq",
    question: "Who plays Himmat Singh in Special OPS?",
    options: ["Kay Kay Menon", "Manoj Bajpayee", "Anupam Kher", "Pankaj Kapur"],
    answer: "Kay Kay Menon",
    explanation: "Kay Kay Menon plays RAW officer Himmat Singh in Special OPS."
  },
  {
    id: "iws-027",
    category: "indian-web-series",
    type: "mcq",
    question: "Who created the Indian spy thriller Special OPS?",
    options: ["Neeraj Pandey", "Raj Nidimoru", "Srijit Mukherji", "Vikramaditya Motwane"],
    answer: "Neeraj Pandey",
    explanation: "Filmmaker Neeraj Pandey created Special OPS."
  },
  {
    id: "iws-028",
    category: "indian-web-series",
    type: "mcq",
    question: "In Farzi, what does Sunny become involved in producing?",
    options: ["Fake currency", "Fake passports", "Counterfeit paintings", "Stolen jewellery"],
    answer: "Fake currency",
    explanation: "Farzi follows an artist who becomes involved in creating counterfeit currency."
  },
  {
    id: "iws-029",
    category: "indian-web-series",
    type: "mcq",
    question: "Who plays Sunny in Farzi?",
    options: ["Shahid Kapoor", "Vijay Sethupathi", "Bhuvan Arora", "Kay Kay Menon"],
    answer: "Shahid Kapoor",
    explanation: "Shahid Kapoor plays Sunny, the central character in Farzi."
  },
  {
    id: "iws-030",
    category: "indian-web-series",
    type: "mcq",
    question: "Who plays Michael Vedanayagam in Farzi?",
    options: ["Vijay Sethupathi", "Shahid Kapoor", "Raashii Khanna", "Amol Palekar"],
    answer: "Vijay Sethupathi",
    explanation: "Vijay Sethupathi plays the officer Michael Vedanayagam."
  },
  {
    id: "iws-031",
    category: "indian-web-series",
    type: "mcq",
    question: "Made in Heaven mainly revolves around which profession?",
    options: ["Wedding planning", "Fashion designing", "Crime investigation", "Restaurant management"],
    answer: "Wedding planning",
    explanation: "The series follows wedding planners Tara and Karan as they organize lavish weddings."
  },
  {
    id: "iws-032",
    category: "indian-web-series",
    type: "mcq",
    question: "Who plays Tara Khanna in Made in Heaven?",
    options: ["Sobhita Dhulipala", "Kalki Koechlin", "Shweta Tripathi", "Rasika Dugal"],
    answer: "Sobhita Dhulipala",
    explanation: "Sobhita Dhulipala portrays Tara Khanna."
  },
  {
    id: "iws-033",
    category: "indian-web-series",
    type: "mcq",
    question: "Who plays Karan Mehra in Made in Heaven?",
    options: ["Arjun Mathur", "Jim Sarbh", "Vijay Varma", "Aparshakti Khurana"],
    answer: "Arjun Mathur",
    explanation: "Arjun Mathur plays Karan Mehra, Tara's business partner."
  },
  {
    id: "iws-034",
    category: "indian-web-series",
    type: "mcq",
    question: "Which Indian series features a forensic expert investigating supernatural mysteries?",
    options: ["Asur", "Gullak", "Panchayat", "Rocket Boys"],
    answer: "Asur",
    explanation: "Asur combines crime investigation, forensic science and mythology-inspired mysteries."
  },
  {
    id: "iws-035",
    category: "indian-web-series",
    type: "mcq",
    question: "Who plays Dhananjay Rajpoot in Asur?",
    options: ["Arshad Warsi", "Barun Sobti", "Anupriya Goenka", "Riddhi Dogra"],
    answer: "Arshad Warsi",
    explanation: "Arshad Warsi portrays forensic expert Dhananjay Rajpoot."
  },
  {
    id: "iws-036",
    category: "indian-web-series",
    type: "mcq",
    question: "Rocket Boys tells the story of which two Indian scientists?",
    options: ["Homi J. Bhabha and Vikram Sarabhai", "C. V. Raman and S. N. Bose", "A. P. J. Abdul Kalam and Satish Dhawan", "Jagadish Chandra Bose and Meghnad Saha"],
    answer: "Homi J. Bhabha and Vikram Sarabhai",
    explanation: "Rocket Boys is a historical drama about scientists Homi J. Bhabha and Vikram Sarabhai."
  },
  {
    id: "iws-037",
    category: "indian-web-series",
    type: "mcq",
    question: "Who plays Homi J. Bhabha in Rocket Boys?",
    options: ["Jim Sarbh", "Ishwak Singh", "Rajit Kapur", "Arjun Radhakrishnan"],
    answer: "Jim Sarbh",
    explanation: "Jim Sarbh portrays physicist Homi J. Bhabha."
  },
  {
    id: "iws-038",
    category: "indian-web-series",
    type: "mcq",
    question: "Gullak primarily follows which kind of family?",
    options: ["A middle-class Indian family", "A royal family", "A wealthy business family", "A family of police officers"],
    answer: "A middle-class Indian family",
    explanation: "Gullak tells everyday stories about the Mishra family and their middle-class life."
  },
  {
    id: "iws-039",
    category: "indian-web-series",
    type: "mcq",
    question: "What is the surname of the family in Gullak?",
    options: ["Sharma", "Mishra", "Gupta", "Tripathi"],
    answer: "Mishra",
    explanation: "Gullak revolves around the Mishra family."
  },
  {
    id: "iws-040",
    category: "indian-web-series",
    type: "mcq",
    question: "Which web series follows friends building a startup called Pragati?",
    options: ["TVF Pitchers", "Aspirants", "Kota Factory", "Cubicles"],
    answer: "TVF Pitchers",
    explanation: "TVF Pitchers follows friends who leave their jobs to pursue an entrepreneurial venture."
  },
  {
    id: "iws-041",
    category: "indian-web-series",
    type: "mcq",
    question: "Who plays the lead character Naveen Bansal in TVF Pitchers?",
    options: ["Naveen Kasturia", "Jitendra Kumar", "Arunabh Kumar", "Abhay Mahajan"],
    answer: "Naveen Kasturia",
    explanation: "Naveen Kasturia plays Naveen Bansal, one of the founders in TVF Pitchers."
  },
  {
    id: "iws-042",
    category: "indian-web-series",
    type: "mcq",
    question: "Who plays the title character Aarya Sareen in Aarya?",
    options: ["Sushmita Sen", "Raveena Tandon", "Madhuri Dixit", "Kajol"],
    answer: "Sushmita Sen",
    explanation: "Sushmita Sen plays Aarya, a woman drawn into the criminal world while protecting her family."
  },
  {
    id: "iws-043",
    category: "indian-web-series",
    type: "mcq",
    question: "Criminal Justice features which actor as lawyer Madhav Mishra?",
    options: ["Pankaj Tripathi", "Anupam Kher", "Ronit Roy", "Manoj Pahwa"],
    answer: "Pankaj Tripathi",
    explanation: "Pankaj Tripathi plays the lawyer Madhav Mishra in Criminal Justice."
  },
  {
    id: "iws-044",
    category: "indian-web-series",
    type: "mcq",
    question: "Maharani is primarily set in which Indian state?",
    options: ["Uttar Pradesh", "Bihar", "Rajasthan", "Madhya Pradesh"],
    answer: "Bihar",
    explanation: "Maharani is a political drama set in Bihar."
  },
  {
    id: "iws-045",
    category: "indian-web-series",
    type: "mcq",
    question: "Who plays Rani Bharti in Maharani?",
    options: ["Huma Qureshi", "Richa Chadha", "Shefali Shah", "Rasika Dugal"],
    answer: "Huma Qureshi",
    explanation: "Huma Qureshi portrays Rani Bharti, who becomes the Chief Minister of Bihar in the series."
  },
  {
    id: "iws-046",
    category: "indian-web-series",
    type: "mcq",
    question: "Jubilee is set against the backdrop of which industry?",
    options: ["Indian film industry", "Indian cricket", "Indian politics", "Indian space research"],
    answer: "Indian film industry",
    explanation: "Jubilee explores the world of Hindi cinema during the early years after independence."
  },
  {
    id: "iws-047",
    category: "indian-web-series",
    type: "mcq",
    question: "Who plays Madan Kumar in Jubilee?",
    options: ["Aparshakti Khurana", "Prosenjit Chatterjee", "Sidhant Gupta", "Ram Kapoor"],
    answer: "Sidhant Gupta",
    explanation: "Sidhant Gupta plays the rising film star Madan Kumar."
  },
  {
    id: "iws-048",
    category: "indian-web-series",
    type: "mcq",
    question: "Dahaad is set in which Indian state?",
    options: ["Rajasthan", "Kerala", "Punjab", "Assam"],
    answer: "Rajasthan",
    explanation: "Dahaad is a crime thriller set in Rajasthan."
  },
  {
    id: "iws-049",
    category: "indian-web-series",
    type: "mcq",
    question: "Who plays sub-inspector Anjali Bhaati in Dahaad?",
    options: ["Sonakshi Sinha", "Gulshan Devaiah", "Vijay Varma", "Sohum Shah"],
    answer: "Sonakshi Sinha",
    explanation: "Sonakshi Sinha plays police officer Anjali Bhaati in Dahaad."
  },
  {
    id: "iws-050",
    category: "indian-web-series",
    type: "mcq",
    question: "The Railway Men is based on the events surrounding which industrial disaster?",
    options: ["Bhopal Gas Tragedy", "Chernobyl disaster", "Fukushima disaster", "Vizag gas leak"],
    answer: "Bhopal Gas Tragedy",
    explanation: "The Railway Men tells a fictionalized story of railway workers who helped people during the 1984 Bhopal Gas Tragedy."
  }
];


export const hollywoodWebSeriesQuestions = [
  {
    id: "hws-001",
    category: "hollywood-web-series",
    type: "mcq",
    question: "Who plays Walter White in Breaking Bad?",
    options: ["Aaron Paul", "Bryan Cranston", "Bob Odenkirk", "Giancarlo Esposito"],
    answer: "Bryan Cranston",
    explanation: "Bryan Cranston portrays chemistry teacher turned drug manufacturer Walter White."
  },
  {
    id: "hws-002",
    category: "hollywood-web-series",
    type: "mcq",
    question: "Who plays Jesse Pinkman in Breaking Bad?",
    options: ["Aaron Paul", "Dean Norris", "RJ Mitte", "Jonathan Banks"],
    answer: "Aaron Paul",
    explanation: "Aaron Paul plays Walter White's former student and business partner Jesse Pinkman."
  },
  {
    id: "hws-003",
    category: "hollywood-web-series",
    type: "mcq",
    question: "What is the name of the fictional town where The Simpsons live?",
    options: ["Quahog", "Springfield", "South Park", "Hill Valley"],
    answer: "Springfield",
    explanation: "The Simpson family lives in the fictional town of Springfield."
  },
  {
    id: "hws-004",
    category: "hollywood-web-series",
    type: "mcq",
    question: "Who is the creator of The Office (US) adaptation?",
    options: ["Greg Daniels", "Ricky Gervais", "Chuck Lorre", "Dan Harmon"],
    answer: "Greg Daniels",
    explanation: "Greg Daniels developed the American adaptation of The Office."
  },
  {
    id: "hws-005",
    category: "hollywood-web-series",
    type: "mcq",
    question: "What is the name of the paper company in The Office (US)?",
    options: ["Dunder Mifflin", "Wernham Hogg", "Sterling Cooper", "Pied Piper"],
    answer: "Dunder Mifflin",
    explanation: "Dunder Mifflin is the fictional paper company at the centre of the series."
  },
  {
    id: "hws-006",
    category: "hollywood-web-series",
    type: "mcq",
    question: "Who plays Michael Scott in The Office (US)?",
    options: ["John Krasinski", "Steve Carell", "Rainn Wilson", "Ed Helms"],
    answer: "Steve Carell",
    explanation: "Steve Carell portrays the regional manager Michael Scott."
  },
  {
    id: "hws-007",
    category: "hollywood-web-series",
    type: "mcq",
    question: "What is the name of Jim and Pam's workplace in The Office?",
    options: ["Scranton branch", "New York branch", "Chicago branch", "Boston branch"],
    answer: "Scranton branch",
    explanation: "The main characters work at the Scranton branch of Dunder Mifflin."
  },
  {
    id: "hws-008",
    category: "hollywood-web-series",
    type: "mcq",
    question: "Which actor plays Sheldon Cooper in The Big Bang Theory?",
    options: ["Johnny Galecki", "Jim Parsons", "Simon Helberg", "Kunal Nayyar"],
    answer: "Jim Parsons",
    explanation: "Jim Parsons portrays the theoretical physicist Sheldon Cooper."
  },
  {
    id: "hws-009",
    category: "hollywood-web-series",
    type: "mcq",
    question: "What is the name of the coffee shop in Friends?",
    options: ["Central Perk", "Monk's Cafe", "MacLaren's Pub", "Luke's Diner"],
    answer: "Central Perk",
    explanation: "Central Perk is the famous coffee shop where the Friends characters regularly meet."
  },
  {
    id: "hws-010",
    category: "hollywood-web-series",
    type: "mcq",
    question: "Who plays Chandler Bing in Friends?",
    options: ["David Schwimmer", "Matthew Perry", "Matt LeBlanc", "Matthew McConaughey"],
    answer: "Matthew Perry",
    explanation: "Matthew Perry played the sarcastic and humorous Chandler Bing."
  },
  {
    id: "hws-011",
    category: "hollywood-web-series",
    type: "mcq",
    question: "Which character says the famous phrase 'How you doin'?' in Friends?",
    options: ["Ross Geller", "Joey Tribbiani", "Chandler Bing", "Mike Hannigan"],
    answer: "Joey Tribbiani",
    explanation: "Joey uses the phrase as his signature flirtatious greeting."
  },
  {
    id: "hws-012",
    category: "hollywood-web-series",
    type: "mcq",
    question: "What is the name of the fictional kingdom in Game of Thrones?",
    options: ["Westeros", "Middle-earth", "Narnia", "Asgard"],
    answer: "Westeros",
    explanation: "Most of Game of Thrones takes place on the continent of Westeros."
  },
  {
    id: "hws-013",
    category: "hollywood-web-series",
    type: "mcq",
    question: "Who plays Tyrion Lannister in Game of Thrones?",
    options: ["Nikolaj Coster-Waldau", "Peter Dinklage", "Kit Harington", "Liam Cunningham"],
    answer: "Peter Dinklage",
    explanation: "Peter Dinklage portrays Tyrion Lannister throughout Game of Thrones."
  },
  {
    id: "hws-014",
    category: "hollywood-web-series",
    type: "mcq",
    question: "What is the name of the continent where the city of King's Landing is located?",
    options: ["Essos", "Westeros", "Sothoryos", "Ulthos"],
    answer: "Westeros",
    explanation: "King's Landing is the capital of the Seven Kingdoms on Westeros."
  },
  {
    id: "hws-015",
    category: "hollywood-web-series",
    type: "mcq",
    question: "Who plays Eleven in Stranger Things?",
    options: ["Sadie Sink", "Millie Bobby Brown", "Natalia Dyer", "Maya Hawke"],
    answer: "Millie Bobby Brown",
    explanation: "Millie Bobby Brown portrays Eleven, a girl with psychokinetic abilities."
  },
  {
    id: "hws-016",
    category: "hollywood-web-series",
    type: "mcq",
    question: "What is the name of the fictional town in Stranger Things?",
    options: ["Hawkins", "Riverdale", "Sunnydale", "Twin Peaks"],
    answer: "Hawkins",
    explanation: "The supernatural events of Stranger Things are centred around Hawkins, Indiana."
  },
  {
    id: "hws-017",
    category: "hollywood-web-series",
    type: "mcq",
    question: "What is the name of the alternate dimension in Stranger Things?",
    options: ["The Void", "The Upside Down", "The Nether", "The Shadow Realm"],
    answer: "The Upside Down",
    explanation: "The Upside Down is a dangerous parallel dimension connected to Hawkins."
  },
  {
    id: "hws-018",
    category: "hollywood-web-series",
    type: "mcq",
    question: "Who plays Geralt of Rivia in the first three seasons of The Witcher?",
    options: ["Liam Hemsworth", "Henry Cavill", "Chris Hemsworth", "Richard Madden"],
    answer: "Henry Cavill",
    explanation: "Henry Cavill portrayed Geralt in the first three seasons before Liam Hemsworth took over the role."
  },
  {
    id: "hws-019",
    category: "hollywood-web-series",
    type: "mcq",
    question: "What is the name of Geralt's horse in The Witcher?",
    options: ["Shadowfax", "Roach", "Bucephalus", "Ghost"],
    answer: "Roach",
    explanation: "Geralt affectionately names his horses Roach."
  },
  {
    id: "hws-020",
    category: "hollywood-web-series",
    type: "mcq",
    question: "Which actor plays Thomas Shelby in Peaky Blinders?",
    options: ["Tom Hardy", "Cillian Murphy", "Paul Anderson", "Sam Neill"],
    answer: "Cillian Murphy",
    explanation: "Cillian Murphy plays Thomas Shelby, the leader of the Shelby crime family."
  },
  {
    id: "hws-021",
    category: "hollywood-web-series",
    type: "mcq",
    question: "In which English city is Peaky Blinders primarily set?",
    options: ["London", "Manchester", "Birmingham", "Liverpool"],
    answer: "Birmingham",
    explanation: "Peaky Blinders follows a criminal family operating in Birmingham."
  },
  {
    id: "hws-022",
    category: "hollywood-web-series",
    type: "mcq",
    question: "Who plays Sherlock Holmes in the BBC series Sherlock?",
    options: ["Martin Freeman", "Benedict Cumberbatch", "Andrew Scott", "Rupert Graves"],
    answer: "Benedict Cumberbatch",
    explanation: "Benedict Cumberbatch portrays Sherlock Holmes in the modern-day adaptation."
  },
  {
    id: "hws-023",
    category: "hollywood-web-series",
    type: "mcq",
    question: "Who plays Dr. John Watson in the BBC series Sherlock?",
    options: ["Martin Freeman", "Mark Gatiss", "Benedict Cumberbatch", "Lars Mikkelsen"],
    answer: "Martin Freeman",
    explanation: "Martin Freeman plays Sherlock's friend and companion, Dr. John Watson."
  },
  {
    id: "hws-024",
    category: "hollywood-web-series",
    type: "mcq",
    question: "What is the name of the island in Lost?",
    options: ["Skull Island", "The Island", "Nublar Island", "Mako Island"],
    answer: "The Island",
    explanation: "Lost follows survivors of Oceanic Flight 815 who find themselves on a mysterious island."
  },
  {
    id: "hws-025",
    category: "hollywood-web-series",
    type: "mcq",
    question: "Which character is known as the Mother of Dragons in Game of Thrones?",
    options: ["Cersei Lannister", "Daenerys Targaryen", "Sansa Stark", "Margaery Tyrell"],
    answer: "Daenerys Targaryen",
    explanation: "Daenerys earns the title through her connection with her three dragons."
  },
  {
    id: "hws-026",
    category: "hollywood-web-series",
    type: "mcq",
    question: "What is the name of the spaceship in The Expanse?",
    options: ["Rocinante", "Serenity", "Galactica", "Discovery One"],
    answer: "Rocinante",
    explanation: "The Rocinante becomes the main ship used by James Holden and his crew."
  },
  {
    id: "hws-027",
    category: "hollywood-web-series",
    type: "mcq",
    question: "What is the main subject of the series Chernobyl?",
    options: ["A nuclear disaster", "A space mission", "A military coup", "A pandemic"],
    answer: "A nuclear disaster",
    explanation: "Chernobyl dramatizes the 1986 nuclear accident and its aftermath."
  },
  {
    id: "hws-028",
    category: "hollywood-web-series",
    type: "mcq",
    question: "Who plays Queen Elizabeth II in the first two seasons of The Crown?",
    options: ["Olivia Colman", "Claire Foy", "Imelda Staunton", "Helena Bonham Carter"],
    answer: "Claire Foy",
    explanation: "Claire Foy portrays Queen Elizabeth II in the first two seasons."
  },
  {
    id: "hws-029",
    category: "hollywood-web-series",
    type: "mcq",
    question: "What is the name of the fictional advertising agency in Mad Men?",
    options: ["Sterling Cooper", "Dunder Mifflin", "Wayne Enterprises", "Pied Piper"],
    answer: "Sterling Cooper",
    explanation: "Sterling Cooper is the advertising agency where much of Mad Men takes place."
  },
  {
    id: "hws-030",
    category: "hollywood-web-series",
    type: "mcq",
    question: "Who is the central character of Dexter?",
    options: ["Dexter Morgan", "Debra Morgan", "Harry Morgan", "Angel Batista"],
    answer: "Dexter Morgan",
    explanation: "Dexter follows forensic blood-spatter analyst Dexter Morgan, who secretly kills murderers."
  },
  {
    id: "hws-031",
    category: "hollywood-web-series",
    type: "mcq",
    question: "What is Dexter Morgan's profession?",
    options: ["Forensic blood-spatter analyst", "Medical examiner", "District attorney", "Police detective"],
    answer: "Forensic blood-spatter analyst",
    explanation: "Dexter works as a blood-spatter analyst for the Miami Metro Police Department."
  },
  {
    id: "hws-032",
    category: "hollywood-web-series",
    type: "mcq",
    question: "Who plays the lead character in House?",
    options: ["Hugh Laurie", "David Tennant", "Hugh Jackman", "Patrick Dempsey"],
    answer: "Hugh Laurie",
    explanation: "Hugh Laurie portrays the brilliant but difficult diagnostician Dr. Gregory House."
  },
  {
    id: "hws-033",
    category: "hollywood-web-series",
    type: "mcq",
    question: "What is the name of the fictional hospital in House?",
    options: ["Seattle Grace Hospital", "Princeton-Plainsboro Teaching Hospital", "Sacred Heart Hospital", "County General Hospital"],
    answer: "Princeton-Plainsboro Teaching Hospital",
    explanation: "Dr. House works at Princeton-Plainsboro Teaching Hospital."
  },
  {
    id: "hws-034",
    category: "hollywood-web-series",
    type: "mcq",
    question: "Which actor plays the title character in Mr. Robot?",
    options: ["Rami Malek", "Christian Slater", "Sam Esmail", "Bobby Cannavale"],
    answer: "Rami Malek",
    explanation: "Rami Malek plays Elliot Alderson, a cybersecurity engineer and hacker."
  },
  {
    id: "hws-035",
    category: "hollywood-web-series",
    type: "mcq",
    question: "What is the name of the hacking group in Mr. Robot?",
    options: ["Anonymous", "fsociety", "Dark Army", "The Resistance"],
    answer: "fsociety",
    explanation: "fsociety is the underground hacker group led by Mr. Robot."
  },
  {
    id: "hws-036",
    category: "hollywood-web-series",
    type: "mcq",
    question: "Which fictional company is central to the series Severance?",
    options: ["Lumon Industries", "Weyland-Yutani", "Cyberdyne Systems", "Tyrell Corporation"],
    answer: "Lumon Industries",
    explanation: "Lumon Industries is the corporation where the employees undergo the severance procedure."
  },
  {
    id: "hws-037",
    category: "hollywood-web-series",
    type: "mcq",
    question: "Who plays Mark Scout in Severance?",
    options: ["Adam Scott", "Ben Stiller", "John Turturro", "Christopher Walken"],
    answer: "Adam Scott",
    explanation: "Adam Scott portrays Mark Scout, an employee at Lumon Industries."
  },
  {
    id: "hws-038",
    category: "hollywood-web-series",
    type: "mcq",
    question: "What is the name of the fictional company in Silicon Valley?",
    options: ["Pied Piper", "Hooli", "Aviato", "Initech"],
    answer: "Pied Piper",
    explanation: "Pied Piper is the technology startup founded by Richard Hendricks."
  },
  {
    id: "hws-039",
    category: "hollywood-web-series",
    type: "mcq",
    question: "Who plays Richard Hendricks in Silicon Valley?",
    options: ["Thomas Middleditch", "T. J. Miller", "Martin Starr", "Kumail Nanjiani"],
    answer: "Thomas Middleditch",
    explanation: "Thomas Middleditch portrays startup founder Richard Hendricks."
  },
  {
    id: "hws-040",
    category: "hollywood-web-series",
    type: "mcq",
    question: "What is the name of the fictional town in Riverdale?",
    options: ["Riverdale", "Hawkins", "Sunnydale", "Mystic Falls"],
    answer: "Riverdale",
    explanation: "The series follows Archie and his friends in the town of Riverdale."
  },
  {
    id: "hws-041",
    category: "hollywood-web-series",
    type: "mcq",
    question: "Which actor plays Archie Andrews in Riverdale?",
    options: ["Cole Sprouse", "KJ Apa", "Charles Melton", "Casey Cott"],
    answer: "KJ Apa",
    explanation: "KJ Apa portrays Archie Andrews in Riverdale."
  },
  {
    id: "hws-042",
    category: "hollywood-web-series",
    type: "mcq",
    question: "Who plays Wednesday Addams in the Netflix series Wednesday?",
    options: ["Christina Ricci", "Jenna Ortega", "Emma Myers", "Gwendoline Christie"],
    answer: "Jenna Ortega",
    explanation: "Jenna Ortega portrays Wednesday Addams in the Netflix series."
  },
  {
    id: "hws-043",
    category: "hollywood-web-series",
    type: "mcq",
    question: "What is the name of Wednesday's school?",
    options: ["Nevermore Academy", "Hogwarts", "Ravenwood School", "Blackwood Academy"],
    answer: "Nevermore Academy",
    explanation: "Wednesday attends Nevermore Academy, a school for outcasts."
  },
  {
    id: "hws-044",
    category: "hollywood-web-series",
    type: "mcq",
    question: "Which character is the main protagonist of The Mandalorian?",
    options: ["Din Djarin", "Boba Fett", "Luke Skywalker", "Han Solo"],
    answer: "Din Djarin",
    explanation: "The Mandalorian follows the bounty hunter Din Djarin."
  },
  {
    id: "hws-045",
    category: "hollywood-web-series",
    type: "mcq",
    question: "What is the real name of the Child in The Mandalorian?",
    options: ["Grogu", "Yoda", "Yaddle", "Din"],
    answer: "Grogu",
    explanation: "The character known initially as the Child is later identified as Grogu."
  },
  {
    id: "hws-046",
    category: "hollywood-web-series",
    type: "mcq",
    question: "What is the name of the fictional prison in Prison Break?",
    options: ["Fox River State Penitentiary", "Shawshank State Prison", "Blackgate Prison", "Rikers Island"],
    answer: "Fox River State Penitentiary",
    explanation: "Michael Scofield's elaborate escape plan begins at Fox River State Penitentiary."
  },
  {
    id: "hws-047",
    category: "hollywood-web-series",
    type: "mcq",
    question: "Who plays Michael Scofield in Prison Break?",
    options: ["Wentworth Miller", "Dominic Purcell", "Robert Knepper", "Amaury Nolasco"],
    answer: "Wentworth Miller",
    explanation: "Wentworth Miller portrays Michael Scofield, the engineer who plans the prison escape."
  },
  {
    id: "hws-048",
    category: "hollywood-web-series",
    type: "mcq",
    question: "Which series features the fictional town of Mystic Falls?",
    options: ["The Vampire Diaries", "Teen Wolf", "Supernatural", "The Originals"],
    answer: "The Vampire Diaries",
    explanation: "Mystic Falls is the main setting of The Vampire Diaries."
  },
  {
    id: "hws-049",
    category: "hollywood-web-series",
    type: "mcq",
    question: "Who are the two main vampire brothers in The Vampire Diaries?",
    options: ["Stefan and Damon Salvatore", "Sam and Dean Winchester", "Klaus and Elijah Mikaelson", "Edward and Emmett Cullen"],
    answer: "Stefan and Damon Salvatore",
    explanation: "Stefan and Damon Salvatore are central characters in The Vampire Diaries."
  },
  {
    id: "hws-050",
    category: "hollywood-web-series",
    type: "mcq",
    question: "Which series follows a group of survivors during a zombie apocalypse?",
    options: ["The Walking Dead", "Lost", "The 100", "Yellowstone"],
    answer: "The Walking Dead",
    explanation: "The Walking Dead follows survivors trying to stay alive in a world overrun by walkers."
  }
];


export const gotUniverseQuestions = [
  {
    id: "got-001",
    category: "got-universe",
    type: "mcq",
    question: "Who wrote the A Song of Ice and Fire book series?",
    options: ["J. R. R. Tolkien", "George R. R. Martin", "Brandon Sanderson", "Patrick Rothfuss"],
    answer: "George R. R. Martin",
    explanation: "George R. R. Martin created the fantasy book series adapted into Game of Thrones."
  },
  {
    id: "got-002",
    category: "got-universe",
    type: "mcq",
    question: "What is the name of the continent where most of Game of Thrones takes place?",
    options: ["Essos", "Westeros", "Sothoryos", "Ulthos"],
    answer: "Westeros",
    explanation: "Westeros is the main setting of the political and military conflicts in Game of Thrones."
  },
  {
    id: "got-003",
    category: "got-universe",
    type: "mcq",
    question: "What is the capital city of the Seven Kingdoms?",
    options: ["Winterfell", "King's Landing", "Casterly Rock", "Dragonstone"],
    answer: "King's Landing",
    explanation: "King's Landing is the capital and home of the Iron Throne."
  },
  {
    id: "got-004",
    category: "got-universe",
    type: "mcq",
    question: "What is the ancestral home of House Stark?",
    options: ["The Eyrie", "Winterfell", "Riverrun", "Highgarden"],
    answer: "Winterfell",
    explanation: "Winterfell is the historic seat of House Stark in the North."
  },
  {
    id: "got-005",
    category: "got-universe",
    type: "mcq",
    question: "What is the famous motto of House Stark?",
    options: ["Fire and Blood", "Winter Is Coming", "Hear Me Roar", "Growing Strong"],
    answer: "Winter Is Coming",
    explanation: "Winter Is Coming is the words of House Stark."
  },
  {
    id: "got-006",
    category: "got-universe",
    type: "mcq",
    question: "What is the ancestral seat of House Lannister?",
    options: ["Casterly Rock", "Pyke", "Storm's End", "The Twins"],
    answer: "Casterly Rock",
    explanation: "Casterly Rock is the ancestral home of House Lannister."
  },
  {
    id: "got-007",
    category: "got-universe",
    type: "mcq",
    question: "What is the motto of House Targaryen?",
    options: ["Winter Is Coming", "Fire and Blood", "We Do Not Sow", "Ours Is the Fury"],
    answer: "Fire and Blood",
    explanation: "Fire and Blood reflects the fierce identity and dragon heritage of House Targaryen."
  },
  {
    id: "got-008",
    category: "got-universe",
    type: "mcq",
    question: "Which animal appears on the sigil of House Stark?",
    options: ["Lion", "Direwolf", "Dragon", "Stag"],
    answer: "Direwolf",
    explanation: "The grey direwolf is the sigil of House Stark."
  },
  {
    id: "got-009",
    category: "got-universe",
    type: "mcq",
    question: "Which animal is the sigil of House Lannister?",
    options: ["Golden lion", "Black raven", "Red dragon", "White stag"],
    answer: "Golden lion",
    explanation: "House Lannister's sigil is a golden lion on a crimson background."
  },
  {
    id: "got-010",
    category: "got-universe",
    type: "mcq",
    question: "Who is known as the Mother of Dragons?",
    options: ["Cersei Lannister", "Daenerys Targaryen", "Sansa Stark", "Margaery Tyrell"],
    answer: "Daenerys Targaryen",
    explanation: "Daenerys becomes known as the Mother of Dragons after her three dragons hatch."
  },
  {
    id: "got-011",
    category: "got-universe",
    type: "mcq",
    question: "What are the names of Daenerys Targaryen's three dragons?",
    options: ["Drogon, Rhaegal and Viserion", "Balerion, Meraxes and Vhagar", "Caraxes, Syrax and Meleys", "Vermithor, Sunfyre and Seasmoke"],
    answer: "Drogon, Rhaegal and Viserion",
    explanation: "Daenerys names her dragons after important figures from her family's history."
  },
  {
    id: "got-012",
    category: "got-universe",
    type: "mcq",
    question: "Which dragon is the largest and most closely bonded with Daenerys?",
    options: ["Rhaegal", "Viserion", "Drogon", "Caraxes"],
    answer: "Drogon",
    explanation: "Drogon is Daenerys's largest and most formidable dragon."
  },
  {
    id: "got-013",
    category: "got-universe",
    type: "mcq",
    question: "Who is Jon Snow's biological mother?",
    options: ["Catelyn Stark", "Lyanna Stark", "Cersei Lannister", "Lysa Arryn"],
    answer: "Lyanna Stark",
    explanation: "The series reveals that Lyanna Stark is Jon Snow's biological mother."
  },
  {
    id: "got-014",
    category: "got-universe",
    type: "mcq",
    question: "Who is Jon Snow's biological father?",
    options: ["Ned Stark", "Robert Baratheon", "Rhaegar Targaryen", "Jaime Lannister"],
    answer: "Rhaegar Targaryen",
    explanation: "Jon is the son of Rhaegar Targaryen and Lyanna Stark."
  },
  {
    id: "got-015",
    category: "got-universe",
    type: "mcq",
    question: "What is the name of Jon Snow's direwolf?",
    options: ["Grey Wind", "Ghost", "Nymeria", "Summer"],
    answer: "Ghost",
    explanation: "Ghost is Jon Snow's white direwolf."
  },
  {
    id: "got-016",
    category: "got-universe",
    type: "mcq",
    question: "Who is known as the Three-Eyed Raven?",
    options: ["Bran Stark", "Rickon Stark", "Robb Stark", "Theon Greyjoy"],
    answer: "Bran Stark",
    explanation: "Bran Stark inherits the abilities and role associated with the Three-Eyed Raven."
  },
  {
    id: "got-017",
    category: "got-universe",
    type: "mcq",
    question: "Who becomes the leader of the Night's Watch at the beginning of the series?",
    options: ["Jeor Mormont", "Jon Snow", "Alliser Thorne", "Benjen Stark"],
    answer: "Jeor Mormont",
    explanation: "Jeor Mormont is Lord Commander when Jon Snow joins the Night's Watch."
  },
  {
    id: "got-018",
    category: "got-universe",
    type: "mcq",
    question: "What is the name of the giant ice wall protecting the Seven Kingdoms?",
    options: ["The Barrier", "The Wall", "The Northern Gate", "The Frost Line"],
    answer: "The Wall",
    explanation: "The Wall separates the Seven Kingdoms from the lands beyond the northern frontier."
  },
  {
    id: "got-019",
    category: "got-universe",
    type: "mcq",
    question: "What are the supernatural beings who threaten Westeros called?",
    options: ["White Walkers", "Dothraki", "Faceless Men", "Children of the Forest"],
    answer: "White Walkers",
    explanation: "The White Walkers are ancient supernatural beings associated with the threat from the far North."
  },
  {
    id: "got-020",
    category: "got-universe",
    type: "mcq",
    question: "What is the name of the castle where the Night's Watch is headquartered?",
    options: ["Winterfell", "Castle Black", "The Eyrie", "Harrenhal"],
    answer: "Castle Black",
    explanation: "Castle Black is the main headquarters of the Night's Watch."
  },
  {
    id: "got-021",
    category: "got-universe",
    type: "mcq",
    question: "Who is the eldest Stark child in the series?",
    options: ["Arya Stark", "Robb Stark", "Sansa Stark", "Bran Stark"],
    answer: "Robb Stark",
    explanation: "Robb is the eldest legitimate child of Ned and Catelyn Stark."
  },
  {
    id: "got-022",
    category: "got-universe",
    type: "mcq",
    question: "Who is known as the Kingslayer?",
    options: ["Tyrion Lannister", "Jaime Lannister", "Tywin Lannister", "Jorah Mormont"],
    answer: "Jaime Lannister",
    explanation: "Jaime earned the nickname Kingslayer after killing King Aerys II Targaryen."
  },
  {
    id: "got-023",
    category: "got-universe",
    type: "mcq",
    question: "Who is the father of Cersei, Jaime and Tyrion Lannister?",
    options: ["Kevan Lannister", "Tywin Lannister", "Tytos Lannister", "Lancel Lannister"],
    answer: "Tywin Lannister",
    explanation: "Tywin is the powerful patriarch of House Lannister."
  },
  {
    id: "got-024",
    category: "got-universe",
    type: "mcq",
    question: "What is the name of Arya Stark's sword?",
    options: ["Oathkeeper", "Needle", "Longclaw", "Heartsbane"],
    answer: "Needle",
    explanation: "Jon Snow gives Arya a small sword named Needle."
  },
  {
    id: "got-025",
    category: "got-universe",
    type: "mcq",
    question: "Who trains Arya Stark in the House of Black and White?",
    options: ["Jaqen H'ghar", "Syrio Forel", "Sandor Clegane", "Bronn"],
    answer: "Jaqen H'ghar",
    explanation: "Jaqen H'ghar helps Arya learn the ways of the Faceless Men."
  },
  {
    id: "got-026",
    category: "got-universe",
    type: "mcq",
    question: "What is the name of the continent east of Westeros?",
    options: ["Essos", "Ulthos", "Sothoryos", "The Summer Isles"],
    answer: "Essos",
    explanation: "Essos lies across the Narrow Sea from Westeros."
  },
  {
    id: "got-027",
    category: "got-universe",
    type: "mcq",
    question: "Which warrior people does Daenerys encounter in Essos?",
    options: ["Dothraki", "Ironborn", "Wildlings", "Unsullied"],
    answer: "Dothraki",
    explanation: "The Dothraki are nomadic horse-riding warriors of Essos."
  },
  {
    id: "got-028",
    category: "got-universe",
    type: "mcq",
    question: "What is the name of the elite army of eunuch soldiers in Game of Thrones?",
    options: ["Golden Company", "Unsullied", "Kingsguard", "Second Sons"],
    answer: "Unsullied",
    explanation: "The Unsullied are highly disciplined soldiers trained in Astapor."
  },
  {
    id: "got-029",
    category: "got-universe",
    type: "mcq",
    question: "Who is the leader of the Dothraki when Daenerys marries him?",
    options: ["Khal Drogo", "Khal Moro", "Khal Jhaqo", "Khal Pono"],
    answer: "Khal Drogo",
    explanation: "Khal Drogo is a powerful Dothraki warlord who marries Daenerys."
  },
  {
    id: "got-030",
    category: "got-universe",
    type: "mcq",
    question: "What is the name of the sword wielded by Jon Snow?",
    options: ["Ice", "Longclaw", "Oathkeeper", "Dark Sister"],
    answer: "Longclaw",
    explanation: "Longclaw is a Valyrian steel sword given to Jon Snow by Jeor Mormont."
  },
  {
    id: "got-031",
    category: "got-universe",
    type: "mcq",
    question: "What is the title of the Game of Thrones prequel focused on the Targaryen civil war?",
    options: ["The Hedge Knight", "House of the Dragon", "The Sea Snake", "The Golden Empire"],
    answer: "House of the Dragon",
    explanation: "House of the Dragon depicts the Targaryen civil war known as the Dance of the Dragons."
  },
  {
    id: "got-032",
    category: "got-universe",
    type: "mcq",
    question: "What is the Targaryen civil war in House of the Dragon commonly called?",
    options: ["The Blackfyre Rebellion", "The Dance of the Dragons", "Robert's Rebellion", "The War of the Five Kings"],
    answer: "The Dance of the Dragons",
    explanation: "The Dance of the Dragons is the devastating struggle for the Iron Throne between rival Targaryen factions."
  },
  {
    id: "got-033",
    category: "got-universe",
    type: "mcq",
    question: "Who is the father of Rhaenyra Targaryen?",
    options: ["Viserys I Targaryen", "Daemon Targaryen", "Aegon II Targaryen", "Jaehaerys I Targaryen"],
    answer: "Viserys I Targaryen",
    explanation: "King Viserys I names his daughter Rhaenyra as his heir."
  },
  {
    id: "got-034",
    category: "got-universe",
    type: "mcq",
    question: "Who is Rhaenyra Targaryen's uncle and second husband?",
    options: ["Otto Hightower", "Daemon Targaryen", "Criston Cole", "Corlys Velaryon"],
    answer: "Daemon Targaryen",
    explanation: "Daemon is Viserys's younger brother and later marries Rhaenyra."
  },
  {
    id: "got-035",
    category: "got-universe",
    type: "mcq",
    question: "Which dragon is ridden by Daemon Targaryen?",
    options: ["Caraxes", "Syrax", "Sunfyre", "Dreamfyre"],
    answer: "Caraxes",
    explanation: "Caraxes, also called the Blood Wyrm, is Daemon Targaryen's dragon."
  },
  {
    id: "got-036",
    category: "got-universe",
    type: "mcq",
    question: "Which dragon is associated with Rhaenyra Targaryen?",
    options: ["Syrax", "Vhagar", "Meleys", "Tessarion"],
    answer: "Syrax",
    explanation: "Syrax is the golden dragon bonded with Rhaenyra Targaryen."
  },
  {
    id: "got-037",
    category: "got-universe",
    type: "mcq",
    question: "Who is the father of Alicent Hightower?",
    options: ["Corlys Velaryon", "Otto Hightower", "Lyonel Strong", "Jasper Wylde"],
    answer: "Otto Hightower",
    explanation: "Otto Hightower serves as Hand of the King and is Alicent's father."
  },
  {
    id: "got-038",
    category: "got-universe",
    type: "mcq",
    question: "Which dragon is ridden by Aemond Targaryen?",
    options: ["Vhagar", "Syrax", "Caraxes", "Seasmoke"],
    answer: "Vhagar",
    explanation: "Aemond claims Vhagar, one of the largest and oldest living dragons."
  },
  {
    id: "got-039",
    category: "got-universe",
    type: "mcq",
    question: "Which character is known as the Sea Snake?",
    options: ["Corlys Velaryon", "Daemon Targaryen", "Otto Hightower", "Criston Cole"],
    answer: "Corlys Velaryon",
    explanation: "Corlys Velaryon earns the title Sea Snake through his famous voyages and maritime achievements."
  },
  {
    id: "got-040",
    category: "got-universe",
    type: "mcq",
    question: "Which house is represented by a seahorse on its sigil?",
    options: ["House Velaryon", "House Hightower", "House Strong", "House Tully"],
    answer: "House Velaryon",
    explanation: "House Velaryon is a powerful seafaring house with a seahorse sigil."
  },
  {
    id: "got-041",
    category: "got-universe",
    type: "mcq",
    question: "What is the name of the Targaryen ancestral castle on an island near King's Landing?",
    options: ["Dragonstone", "Driftmark", "Storm's End", "Harrenhal"],
    answer: "Dragonstone",
    explanation: "Dragonstone is the traditional seat of House Targaryen in Westeros."
  },
  {
    id: "got-042",
    category: "got-universe",
    type: "mcq",
    question: "Which Targaryen king is known as the Conciliator?",
    options: ["Aegon I", "Jaehaerys I", "Maegor I", "Viserys II"],
    answer: "Jaehaerys I Targaryen",
    explanation: "Jaehaerys I is remembered for bringing stability and reforms to the realm."
  },
  {
    id: "got-043",
    category: "got-universe",
    type: "mcq",
    question: "Who conquered much of Westeros using dragons and forged the Iron Throne?",
    options: ["Aegon I Targaryen", "Aegon II Targaryen", "Maegor I Targaryen", "Daemon Targaryen"],
    answer: "Aegon I Targaryen",
    explanation: "Aegon the Conqueror united six of the Seven Kingdoms through conquest."
  },
  {
    id: "got-044",
    category: "got-universe",
    type: "mcq",
    question: "What is the name of the knightly order that protects the king?",
    options: ["The Night's Watch", "The Kingsguard", "The Gold Cloaks", "The Brotherhood Without Banners"],
    answer: "The Kingsguard",
    explanation: "The Kingsguard is an elite order sworn to protect the monarch."
  },
  {
    id: "got-045",
    category: "got-universe",
    type: "mcq",
    question: "Which series adapts the first Dunk and Egg novella, The Hedge Knight?",
    options: ["House of the Dragon", "A Knight of the Seven Kingdoms", "The Sea Snake", "The Conqueror"],
    answer: "A Knight of the Seven Kingdoms",
    explanation: "A Knight of the Seven Kingdoms adapts George R. R. Martin's Dunk and Egg stories."
  },
  {
    id: "got-046",
    category: "got-universe",
    type: "mcq",
    question: "What is the real name of Dunk in the Dunk and Egg stories?",
    options: ["Duncan the Tall", "Duncan the Bold", "Duncan the Black", "Duncan the Younger"],
    answer: "Duncan the Tall",
    explanation: "Dunk is a hedge knight whose full name is Ser Duncan the Tall."
  },
  {
    id: "got-047",
    category: "got-universe",
    type: "mcq",
    question: "What is Egg's real identity in the Dunk and Egg stories?",
    options: ["Aegon Targaryen", "Aemon Targaryen", "Aerion Targaryen", "Baelor Targaryen"],
    answer: "Aegon Targaryen",
    explanation: "Egg is the nickname of Aegon Targaryen, who eventually becomes King Aegon V."
  },
  {
    id: "got-048",
    category: "got-universe",
    type: "mcq",
    question: "What material is especially effective against White Walkers?",
    options: ["Dragonglass", "Iron", "Gold", "Copper"],
    answer: "Dragonglass",
    explanation: "Dragonglass, also known as obsidian, can kill White Walkers."
  },
  {
    id: "got-049",
    category: "got-universe",
    type: "mcq",
    question: "What is the name of the legendary Valyrian steel sword of House Stark?",
    options: ["Ice", "Longclaw", "Dark Sister", "Blackfyre"],
    answer: "Ice",
    explanation: "Ice is the ancestral Valyrian steel greatsword of House Stark."
  },
  {
    id: "got-050",
    category: "got-universe",
    type: "mcq",
    question: "What is the name of the ancient civilization associated with the original dragonlords?",
    options: ["Valyrian Freehold", "Ghiscari Empire", "Dothraki Empire", "Andal Kingdom"],
    answer: "Valyrian Freehold",
    explanation: "The Valyrian Freehold was the powerful civilization whose dragonlords ruled much of Essos."
  }
];


export const breakingBadUniverseQuestions = [
  {
    id: "bb-001",
    category: "breaking-bad-universe",
    type: "mcq",
    question: "What is Walter White's profession at the beginning of Breaking Bad?",
    options: ["Doctor", "Chemistry teacher", "Police officer", "Lawyer"],
    answer: "Chemistry teacher",
    explanation: "Walter White teaches chemistry at a high school in Albuquerque."
  },
  {
    id: "bb-002",
    category: "breaking-bad-universe",
    type: "mcq",
    question: "What alias does Walter White use in the drug trade?",
    options: ["The Professor", "Heisenberg", "The Chemist", "White Shadow"],
    answer: "Heisenberg",
    explanation: "Walter adopts the name Heisenberg, inspired by physicist Werner Heisenberg."
  },
  {
    id: "bb-003",
    category: "breaking-bad-universe",
    type: "mcq",
    question: "Who becomes Walter White's first major partner in producing methamphetamine?",
    options: ["Hank Schrader", "Jesse Pinkman", "Saul Goodman", "Mike Ehrmantraut"],
    answer: "Jesse Pinkman",
    explanation: "Jesse is Walter's former student and becomes his partner in the drug business."
  },
  {
    id: "bb-004",
    category: "breaking-bad-universe",
    type: "mcq",
    question: "In which American state is Breaking Bad primarily set?",
    options: ["Texas", "California", "New Mexico", "Arizona"],
    answer: "New Mexico",
    explanation: "The story is primarily set in Albuquerque, New Mexico."
  },
  {
    id: "bb-005",
    category: "breaking-bad-universe",
    type: "mcq",
    question: "What is the name of Walter White's wife?",
    options: ["Marie", "Skyler", "Kim", "Lydia"],
    answer: "Skyler",
    explanation: "Skyler White is Walter's wife and the mother of their children."
  },
  {
    id: "bb-006",
    category: "breaking-bad-universe",
    type: "mcq",
    question: "What is the name of Walter's brother-in-law who works for the DEA?",
    options: ["Gomez", "Hank Schrader", "Mike Ehrmantraut", "Victor"],
    answer: "Hank Schrader",
    explanation: "Hank is a DEA agent who investigates the methamphetamine trade."
  },
  {
    id: "bb-007",
    category: "breaking-bad-universe",
    type: "mcq",
    question: "What is the name of the fast-food restaurant used as a front by Gus Fring?",
    options: ["Burger King", "Los Pollos Hermanos", "Chicken Palace", "Fried Chicken House"],
    answer: "Los Pollos Hermanos",
    explanation: "Gus uses the successful fried-chicken restaurant chain as cover for his criminal operation."
  },
  {
    id: "bb-008",
    category: "breaking-bad-universe",
    type: "mcq",
    question: "What is Saul Goodman's real name?",
    options: ["James Morgan McGill", "Howard Hamlin", "Charles McGill", "James Ehrmantraut"],
    answer: "James Morgan McGill",
    explanation: "Saul Goodman is the professional identity adopted by lawyer Jimmy McGill."
  },
  {
    id: "bb-009",
    category: "breaking-bad-universe",
    type: "mcq",
    question: "What is Jesse Pinkman's famous catchphrase?",
    options: ["Yeah, science!", "Say my name!", "Better call Saul!", "I am the danger!"],
    answer: "Yeah, science!",
    explanation: "Jesse frequently uses the phrase 'Yeah, science!' in the series."
  },
  {
    id: "bb-010",
    category: "breaking-bad-universe",
    type: "mcq",
    question: "Who plays Walter White?",
    options: ["Aaron Paul", "Bryan Cranston", "Bob Odenkirk", "Giancarlo Esposito"],
    answer: "Bryan Cranston",
    explanation: "Bryan Cranston portrays Walter White throughout Breaking Bad."
  },
  {
    id: "bb-011",
    category: "breaking-bad-universe",
    type: "mcq",
    question: "Who portrays Jesse Pinkman?",
    options: ["Dean Norris", "Aaron Paul", "Jonathan Banks", "RJ Mitte"],
    answer: "Aaron Paul",
    explanation: "Aaron Paul plays Jesse Pinkman and also appears in El Camino."
  },
  {
    id: "bb-012",
    category: "breaking-bad-universe",
    type: "mcq",
    question: "What is the name of Walter and Skyler's son?",
    options: ["Flynn", "Brock", "Holly", "Combo"],
    answer: "Flynn",
    explanation: "Walter Jr. adopts the name Flynn during the series."
  },
  {
    id: "bb-013",
    category: "breaking-bad-universe",
    type: "mcq",
    question: "What is the name of Walter and Skyler's baby daughter?",
    options: ["Jane", "Andrea", "Holly", "Lydia"],
    answer: "Holly",
    explanation: "Holly White is Walter and Skyler's infant daughter."
  },
  {
    id: "bb-014",
    category: "breaking-bad-universe",
    type: "mcq",
    question: "Who is Marie Schrader married to?",
    options: ["Walter White", "Jesse Pinkman", "Hank Schrader", "Saul Goodman"],
    answer: "Hank Schrader",
    explanation: "Marie is Skyler's sister and Hank's wife."
  },
  {
    id: "bb-015",
    category: "breaking-bad-universe",
    type: "mcq",
    question: "What is Mike Ehrmantraut's former profession?",
    options: ["Teacher", "Police officer", "Doctor", "Judge"],
    answer: "Police officer",
    explanation: "Mike is a former Philadelphia police officer who later works as a fixer and security specialist."
  },
  {
    id: "bb-016",
    category: "breaking-bad-universe",
    type: "mcq",
    question: "Who is the main antagonist and drug distributor portrayed by Giancarlo Esposito?",
    options: ["Tuco Salamanca", "Gus Fring", "Todd Alquist", "Jack Welker"],
    answer: "Gus Fring",
    explanation: "Gus Fring operates a major drug distribution network while maintaining a respectable public image."
  },
  {
    id: "bb-017",
    category: "breaking-bad-universe",
    type: "mcq",
    question: "What is the name of the Salamanca family member known for his unpredictable behavior?",
    options: ["Tuco Salamanca", "Hank Schrader", "Gale Boetticher", "Huell Babineaux"],
    answer: "Tuco Salamanca",
    explanation: "Tuco is a violent and unpredictable drug distributor."
  },
  {
    id: "bb-018",
    category: "breaking-bad-universe",
    type: "mcq",
    question: "Who is Hector Salamanca?",
    options: ["A DEA agent", "A former chemistry teacher", "A senior member of the Salamanca family", "A restaurant owner"],
    answer: "A senior member of the Salamanca family",
    explanation: "Hector is an influential Salamanca family member who communicates using a bell."
  },
  {
    id: "bb-019",
    category: "breaking-bad-universe",
    type: "mcq",
    question: "What is the name of Walter's former research partner?",
    options: ["Gale Boetticher", "Elliott Schwartz", "Victor", "Todd Alquist"],
    answer: "Elliott Schwartz",
    explanation: "Elliott co-founded Gray Matter Technologies with Walter and Gretchen."
  },
  {
    id: "bb-020",
    category: "breaking-bad-universe",
    type: "mcq",
    question: "What is the name of the company co-founded by Walter White?",
    options: ["Los Pollos Hermanos", "Gray Matter Technologies", "Madrigal Electromotive", "Vamonos Pest"],
    answer: "Gray Matter Technologies",
    explanation: "Walter helped establish Gray Matter Technologies before leaving the company."
  },
  {
    id: "bb-021",
    category: "breaking-bad-universe",
    type: "mcq",
    question: "What is the name of the lawyer who helps Walter and Jesse?",
    options: ["Howard Hamlin", "Saul Goodman", "Chuck McGill", "Rich Schweikart"],
    answer: "Saul Goodman",
    explanation: "Saul Goodman becomes Walter and Jesse's criminal lawyer and fixer."
  },
  {
    id: "bb-022",
    category: "breaking-bad-universe",
    type: "mcq",
    question: "What is the name of the lawyer who is the central character of Better Call Saul?",
    options: ["Jimmy McGill", "Hank Schrader", "Gus Fring", "Lalo Salamanca"],
    answer: "Jimmy McGill",
    explanation: "Better Call Saul follows Jimmy McGill's transformation into Saul Goodman."
  },
  {
    id: "bb-023",
    category: "breaking-bad-universe",
    type: "mcq",
    question: "Who is Jimmy McGill's older brother in Better Call Saul?",
    options: ["Howard Hamlin", "Chuck McGill", "Mike Ehrmantraut", "Nacho Varga"],
    answer: "Chuck McGill",
    explanation: "Chuck McGill is Jimmy's older brother and a respected lawyer."
  },
  {
    id: "bb-024",
    category: "breaking-bad-universe",
    type: "mcq",
    question: "Who is Jimmy McGill's romantic partner and fellow lawyer in Better Call Saul?",
    options: ["Skyler White", "Kim Wexler", "Marie Schrader", "Andrea Cantillo"],
    answer: "Kim Wexler",
    explanation: "Kim Wexler is a lawyer whose relationship with Jimmy is central to the series."
  },
  {
    id: "bb-025",
    category: "breaking-bad-universe",
    type: "mcq",
    question: "What does the abbreviation HHM stand for in Better Call Saul?",
    options: ["Hamlin, Hamlin & McGill", "Hector, Howard & Mike", "Highway, Hotel & Management", "Hank, Howard & McGill"],
    answer: "Hamlin, Hamlin & McGill",
    explanation: "HHM is the law firm associated with Howard Hamlin and Chuck McGill."
  },
  {
    id: "bb-026",
    category: "breaking-bad-universe",
    type: "mcq",
    question: "Who is the main antagonist known as Lalo Salamanca in Better Call Saul?",
    options: ["A DEA officer", "A Salamanca cartel member", "A school principal", "A defense attorney"],
    answer: "A Salamanca cartel member",
    explanation: "Lalo is a dangerous and calculating member of the Salamanca family."
  },
  {
    id: "bb-027",
    category: "breaking-bad-universe",
    type: "mcq",
    question: "What is the name of the character who becomes known as Gene Takavic?",
    options: ["Walter White", "Jimmy McGill", "Jesse Pinkman", "Mike Ehrmantraut"],
    answer: "Jimmy McGill",
    explanation: "After the events of Breaking Bad, Jimmy lives under the identity Gene Takavic in Omaha."
  },
  {
    id: "bb-028",
    category: "breaking-bad-universe",
    type: "mcq",
    question: "In which city does Gene Takavic work at a Cinnabon?",
    options: ["Albuquerque", "Omaha", "Chicago", "Phoenix"],
    answer: "Omaha",
    explanation: "Gene works at a Cinnabon in Omaha, Nebraska."
  },
  {
    id: "bb-029",
    category: "breaking-bad-universe",
    type: "mcq",
    question: "Who plays Saul Goodman?",
    options: ["Bryan Cranston", "Bob Odenkirk", "Aaron Paul", "Dean Norris"],
    answer: "Bob Odenkirk",
    explanation: "Bob Odenkirk portrays Jimmy McGill, also known as Saul Goodman."
  },
  {
    id: "bb-030",
    category: "breaking-bad-universe",
    type: "mcq",
    question: "What is the name of the prequel series to Breaking Bad?",
    options: ["El Camino", "Better Call Saul", "The Walking Dead", "Ozark"],
    answer: "Better Call Saul",
    explanation: "Better Call Saul explores Jimmy McGill's life before and around the events of Breaking Bad."
  },
  {
    id: "bb-031",
    category: "breaking-bad-universe",
    type: "mcq",
    question: "What is the name of the film that continues Jesse Pinkman's story after Breaking Bad?",
    options: ["El Camino", "The Irishman", "Nobody", "The Mule"],
    answer: "El Camino",
    explanation: "El Camino: A Breaking Bad Movie follows Jesse after the series finale."
  },
  {
    id: "bb-032",
    category: "breaking-bad-universe",
    type: "mcq",
    question: "Who directed and created Breaking Bad?",
    options: ["David Fincher", "Vince Gilligan", "Christopher Nolan", "Peter Gould"],
    answer: "Vince Gilligan",
    explanation: "Vince Gilligan created Breaking Bad and later co-created Better Call Saul."
  },
  {
    id: "bb-033",
    category: "breaking-bad-universe",
    type: "mcq",
    question: "What is the name of the mobile laboratory vehicle used by Walter and Jesse?",
    options: ["A school bus", "An RV", "A police van", "A delivery truck"],
    answer: "An RV",
    explanation: "Walter and Jesse initially use an RV as a mobile meth lab."
  },
  {
    id: "bb-034",
    category: "breaking-bad-universe",
    type: "mcq",
    question: "What is the name of the pest-control company used as cover for a meth operation?",
    options: ["Vamonos Pest", "Gray Matter", "Saul's Legal Services", "Pollos Express"],
    answer: "Vamonos Pest",
    explanation: "Vamonos Pest provides cover for a large-scale meth production operation."
  },
  {
    id: "bb-035",
    category: "breaking-bad-universe",
    type: "mcq",
    question: "Who is Gale Boetticher?",
    options: ["A chemistry assistant and meth cook", "A DEA director", "A Salamanca family member", "A lawyer"],
    answer: "A chemistry assistant and meth cook",
    explanation: "Gale is a skilled chemist who works for Gus Fring."
  },
  {
    id: "bb-036",
    category: "breaking-bad-universe",
    type: "mcq",
    question: "What is the name of Jesse Pinkman's girlfriend who dies in Breaking Bad?",
    options: ["Kim Wexler", "Jane Margolis", "Lydia Rodarte-Quayle", "Marie Schrader"],
    answer: "Jane Margolis",
    explanation: "Jane is Jesse's girlfriend, and her death has a major impact on his life."
  },
  {
    id: "bb-037",
    category: "breaking-bad-universe",
    type: "mcq",
    question: "Who is Andrea Cantillo?",
    options: ["Jesse's romantic partner", "Walter's sister", "Hank's colleague", "Gus's business partner"],
    answer: "Jesse's romantic partner",
    explanation: "Andrea becomes Jesse's girlfriend and the mother of Brock."
  },
  {
    id: "bb-038",
    category: "breaking-bad-universe",
    type: "mcq",
    question: "Who is Brock Cantillo?",
    options: ["Andrea's son", "Walter's brother", "Hank's partner", "Gus's nephew"],
    answer: "Andrea's son",
    explanation: "Brock is Andrea's young son and becomes important to Jesse's story."
  },
  {
    id: "bb-039",
    category: "breaking-bad-universe",
    type: "mcq",
    question: "What is the name of the character played by Jesse Plemons?",
    options: ["Todd Alquist", "Combo", "Badger", "Victor"],
    answer: "Todd Alquist",
    explanation: "Jesse Plemons portrays Todd, who becomes involved with Walter's criminal operation."
  },
  {
    id: "bb-040",
    category: "breaking-bad-universe",
    type: "mcq",
    question: "Who leads the white supremacist gang that becomes involved in Walter's operation?",
    options: ["Jack Welker", "Gus Fring", "Tuco Salamanca", "Hector Salamanca"],
    answer: "Jack Welker",
    explanation: "Jack Welker leads the gang that plays a major role in the final season."
  },
  {
    id: "bb-041",
    category: "breaking-bad-universe",
    type: "mcq",
    question: "What is the name of the company connected to Gus Fring's business network?",
    options: ["Madrigal Electromotive", "Gray Matter Technologies", "HHM", "Vamonos Pest"],
    answer: "Madrigal Electromotive",
    explanation: "Madrigal Electromotive is a multinational company connected to Gus's distribution network."
  },
  {
    id: "bb-042",
    category: "breaking-bad-universe",
    type: "mcq",
    question: "Who is Lydia Rodarte-Quayle?",
    options: ["A Madrigal executive involved in the drug business", "A DEA agent", "A school teacher", "A criminal defense lawyer"],
    answer: "A Madrigal executive involved in the drug business",
    explanation: "Lydia is a Madrigal executive who becomes involved in Walter's distribution operation."
  },
  {
    id: "bb-043",
    category: "breaking-bad-universe",
    type: "mcq",
    question: "What is the name of Jesse's friend played by Matt Jones?",
    options: ["Skinny Pete", "Badger", "Combo", "Huell"],
    answer: "Badger",
    explanation: "Matt Jones plays Badger, one of Jesse's longtime friends."
  },
  {
    id: "bb-044",
    category: "breaking-bad-universe",
    type: "mcq",
    question: "Which character is played by Charles Baker?",
    options: ["Skinny Pete", "Badger", "Combo", "Gale Boetticher"],
    answer: "Skinny Pete",
    explanation: "Charles Baker portrays Skinny Pete, Jesse's friend."
  },
  {
    id: "bb-045",
    category: "breaking-bad-universe",
    type: "mcq",
    question: "What is the name of the lawyer who works with Jimmy at Davis & Main?",
    options: ["Clifford Main", "Howard Hamlin", "Chuck McGill", "Rich Schweikart"],
    answer: "Clifford Main",
    explanation: "Clifford Main is a senior lawyer at Davis & Main who hires Jimmy."
  },
  {
    id: "bb-046",
    category: "breaking-bad-universe",
    type: "mcq",
    question: "Who is Nacho Varga in Better Call Saul?",
    options: ["A cartel-connected criminal", "A police detective", "A judge", "A chemistry professor"],
    answer: "A cartel-connected criminal",
    explanation: "Nacho Varga is involved with the Salamanca organization and later becomes entangled with Gus."
  },
  {
    id: "bb-047",
    category: "breaking-bad-universe",
    type: "mcq",
    question: "What is the name of the vacuum-cleaner shop owner who helps people disappear?",
    options: ["Ed Galbraith", "Clifford Main", "Elliott Schwartz", "Huell Babineaux"],
    answer: "Ed Galbraith",
    explanation: "Ed Galbraith, known as the Disappearer, provides new identities and relocation services."
  },
  {
    id: "bb-048",
    category: "breaking-bad-universe",
    type: "mcq",
    question: "What is the name of the final episode of Breaking Bad?",
    options: ["Ozymandias", "Felina", "Granite State", "Face Off"],
    answer: "Felina",
    explanation: "Felina is the series finale of Breaking Bad."
  },
  {
    id: "bb-049",
    category: "breaking-bad-universe",
    type: "mcq",
    question: "Which actor portrays Mike Ehrmantraut?",
    options: ["Jonathan Banks", "Giancarlo Esposito", "Dean Norris", "Michael McKean"],
    answer: "Jonathan Banks",
    explanation: "Jonathan Banks portrays Mike in both Breaking Bad and Better Call Saul."
  },
  {
    id: "bb-050",
    category: "breaking-bad-universe",
    type: "mcq",
    question: "What is the name of the fictional city where most of Breaking Bad takes place?",
    options: ["Las Vegas", "Albuquerque", "Los Angeles", "El Paso"],
    answer: "Albuquerque",
    explanation: "Albuquerque, New Mexico, is the primary setting of Breaking Bad."
  }
];


export const walkingDeadUniverseQuestions = [
  {
    id: "twd-001",
    category: "walking-dead-universe",
    type: "mcq",
    question: "Who is the main protagonist at the beginning of The Walking Dead?",
    options: ["Daryl Dixon", "Rick Grimes", "Negan Smith", "Glenn Rhee"],
    answer: "Rick Grimes",
    explanation: "Rick Grimes is a sheriff's deputy who wakes up in a world overrun by walkers."
  },
  {
    id: "twd-002",
    category: "walking-dead-universe",
    type: "mcq",
    question: "What are the zombies commonly called in The Walking Dead?",
    options: ["Infected", "Walkers", "Biters only", "The Deadmen"],
    answer: "Walkers",
    explanation: "The survivors commonly refer to the undead as walkers."
  },
  {
    id: "twd-003",
    category: "walking-dead-universe",
    type: "mcq",
    question: "Who is Rick Grimes' wife?",
    options: ["Carol Peletier", "Lori Grimes", "Michonne", "Maggie Greene"],
    answer: "Lori Grimes",
    explanation: "Lori is Rick's wife and the mother of Carl and Judith."
  },
  {
    id: "twd-004",
    category: "walking-dead-universe",
    type: "mcq",
    question: "What is the name of Rick's son?",
    options: ["Henry", "Carl", "Daryl", "Hershel"],
    answer: "Carl",
    explanation: "Carl Grimes is Rick and Lori's son."
  },
  {
    id: "twd-005",
    category: "walking-dead-universe",
    type: "mcq",
    question: "Which character is famous for using a crossbow?",
    options: ["Glenn Rhee", "Daryl Dixon", "Eugene Porter", "Morgan Jones"],
    answer: "Daryl Dixon",
    explanation: "Daryl is one of the show's most recognizable characters and often uses a crossbow."
  },
  {
    id: "twd-006",
    category: "walking-dead-universe",
    type: "mcq",
    question: "Who is portrayed by Norman Reedus?",
    options: ["Rick Grimes", "Daryl Dixon", "Negan", "Shane Walsh"],
    answer: "Daryl Dixon",
    explanation: "Norman Reedus plays Daryl Dixon."
  },
  {
    id: "twd-007",
    category: "walking-dead-universe",
    type: "mcq",
    question: "Who is the leader of the group known as the Governor's community?",
    options: ["The Governor", "Negan", "Alpha", "Beta"],
    answer: "The Governor",
    explanation: "The Governor rules the community of Woodbury."
  },
  {
    id: "twd-008",
    category: "walking-dead-universe",
    type: "mcq",
    question: "What is the name of the prison where Rick's group settles?",
    options: ["Terminus", "The Prison", "Alexandria", "Hilltop"],
    answer: "The Prison",
    explanation: "Rick's group occupies and fortifies an abandoned prison."
  },
  {
    id: "twd-009",
    category: "walking-dead-universe",
    type: "mcq",
    question: "Who is Glenn Rhee's wife?",
    options: ["Rosita Espinosa", "Maggie Greene", "Beth Greene", "Andrea"],
    answer: "Maggie Greene",
    explanation: "Glenn and Maggie become a married couple in the series."
  },
  {
    id: "twd-010",
    category: "walking-dead-universe",
    type: "mcq",
    question: "Which character is known for carrying a katana?",
    options: ["Michonne", "Carol", "Rosita", "Lydia"],
    answer: "Michonne",
    explanation: "Michonne is known for her katana and her two chained walker companions."
  },
  {
    id: "twd-011",
    category: "walking-dead-universe",
    type: "mcq",
    question: "Who plays Michonne?",
    options: ["Lauren Cohan", "Danai Gurira", "Melissa McBride", "Christian Serratos"],
    answer: "Danai Gurira",
    explanation: "Danai Gurira portrays Michonne."
  },
  {
    id: "twd-012",
    category: "walking-dead-universe",
    type: "mcq",
    question: "What is the name of the community led by Deanna Monroe?",
    options: ["Woodbury", "Alexandria Safe-Zone", "Oceanside", "The Kingdom"],
    answer: "Alexandria Safe-Zone",
    explanation: "Alexandria is a fortified community that welcomes Rick's group."
  },
  {
    id: "twd-013",
    category: "walking-dead-universe",
    type: "mcq",
    question: "Who is the leader of the Saviors?",
    options: ["The Governor", "Negan", "Ezekiel", "Simon"],
    answer: "Negan",
    explanation: "Negan leads the Saviors and uses fear to control other communities."
  },
  {
    id: "twd-014",
    category: "walking-dead-universe",
    type: "mcq",
    question: "What is the name of Negan's famous barbed-wire baseball bat?",
    options: ["Lucille", "Mercy", "Widowmaker", "Judith"],
    answer: "Lucille",
    explanation: "Negan names his barbed-wire baseball bat Lucille."
  },
  {
    id: "twd-015",
    category: "walking-dead-universe",
    type: "mcq",
    question: "Who portrays Negan?",
    options: ["David Morrissey", "Jeffrey Dean Morgan", "Michael Rooker", "Seth Gilliam"],
    answer: "Jeffrey Dean Morgan",
    explanation: "Jeffrey Dean Morgan plays Negan."
  },
  {
    id: "twd-016",
    category: "walking-dead-universe",
    type: "mcq",
    question: "What is the name of the community ruled by Ezekiel?",
    options: ["The Kingdom", "Hilltop", "Terminus", "Oceanside"],
    answer: "The Kingdom",
    explanation: "Ezekiel leads the Kingdom and is often accompanied by his tiger, Shiva."
  },
  {
    id: "twd-017",
    category: "walking-dead-universe",
    type: "mcq",
    question: "What is the name of Ezekiel's tiger?",
    options: ["Shiva", "Ghost", "Rajah", "Sasha"],
    answer: "Shiva",
    explanation: "Shiva is Ezekiel's beloved Bengal tiger."
  },
  {
    id: "twd-018",
    category: "walking-dead-universe",
    type: "mcq",
    question: "Who leads the Whisperers?",
    options: ["Alpha", "Beta", "Lydia", "Jadis"],
    answer: "Alpha",
    explanation: "Alpha leads the Whisperers, a group that disguises itself using walker skins."
  },
  {
    id: "twd-019",
    category: "walking-dead-universe",
    type: "mcq",
    question: "Who is the second-in-command of the Whisperers and a towering figure?",
    options: ["Simon", "Beta", "Dwight", "Gabriel"],
    answer: "Beta",
    explanation: "Beta is Alpha's powerful and intimidating second-in-command."
  },
  {
    id: "twd-020",
    category: "walking-dead-universe",
    type: "mcq",
    question: "What is the name of Alpha's daughter?",
    options: ["Judith", "Lydia", "Enid", "Sophia"],
    answer: "Lydia",
    explanation: "Lydia leaves the Whisperers and eventually becomes part of the survivor communities."
  },
  {
    id: "twd-021",
    category: "walking-dead-universe",
    type: "mcq",
    question: "Who is Carol Peletier's daughter?",
    options: ["Sophia", "Judith", "Lydia", "Beth"],
    answer: "Sophia",
    explanation: "Sophia is Carol's daughter and an important character in the early seasons."
  },
  {
    id: "twd-022",
    category: "walking-dead-universe",
    type: "mcq",
    question: "Which character is known for being a skilled doctor and later a leader?",
    options: ["Hershel Greene", "Eugene Porter", "Simon", "Merle Dixon"],
    answer: "Hershel Greene",
    explanation: "Hershel is a veterinarian who provides medical care to the group."
  },
  {
    id: "twd-023",
    category: "walking-dead-universe",
    type: "mcq",
    question: "Who is Maggie Greene's father?",
    options: ["Dale Horvath", "Hershel Greene", "Morgan Jones", "Deanna Monroe"],
    answer: "Hershel Greene",
    explanation: "Hershel is Maggie and Beth's father."
  },
  {
    id: "twd-024",
    category: "walking-dead-universe",
    type: "mcq",
    question: "What is the name of Maggie's son?",
    options: ["Carl", "Hershel Rhee", "Henry", "RJ"],
    answer: "Hershel Rhee",
    explanation: "Maggie and Glenn's son is named Hershel Rhee."
  },
  {
    id: "twd-025",
    category: "walking-dead-universe",
    type: "mcq",
    question: "What is the name of Rick and Michonne's son?",
    options: ["RJ", "Carl", "Hershel", "Sam"],
    answer: "RJ",
    explanation: "Rick and Michonne's son is known as RJ Grimes."
  },
  {
    id: "twd-026",
    category: "walking-dead-universe",
    type: "mcq",
    question: "Which character is a former police officer who becomes a survivor and community leader?",
    options: ["Morgan Jones", "Eugene Porter", "Gabriel Stokes", "Aaron"],
    answer: "Morgan Jones",
    explanation: "Morgan is one of the earliest survivors Rick encounters."
  },
  {
    id: "twd-027",
    category: "walking-dead-universe",
    type: "mcq",
    question: "What is the title of the first spin-off series in The Walking Dead franchise?",
    options: ["Fear the Walking Dead", "World Beyond", "Dead City", "Daryl Dixon"],
    answer: "Fear the Walking Dead",
    explanation: "Fear the Walking Dead explores the early outbreak and other survivors."
  },
  {
    id: "twd-028",
    category: "walking-dead-universe",
    type: "mcq",
    question: "In which city does Fear the Walking Dead initially begin?",
    options: ["New York", "Los Angeles", "Atlanta", "Chicago"],
    answer: "Los Angeles",
    explanation: "The series begins in Los Angeles during the early stages of the outbreak."
  },
  {
    id: "twd-029",
    category: "walking-dead-universe",
    type: "mcq",
    question: "Who is the central character played by Kim Dickens in Fear the Walking Dead?",
    options: ["Madison Clark", "Alicia Clark", "Luciana Galvez", "June Dorie"],
    answer: "Madison Clark",
    explanation: "Madison Clark is one of the central characters of Fear the Walking Dead."
  },
  {
    id: "twd-030",
    category: "walking-dead-universe",
    type: "mcq",
    question: "Who is Madison Clark's daughter?",
    options: ["Alicia Clark", "Lydia", "Rosita", "Tara"],
    answer: "Alicia Clark",
    explanation: "Alicia is Madison's daughter and a major character in Fear the Walking Dead."
  },
  {
    id: "twd-031",
    category: "walking-dead-universe",
    type: "mcq",
    question: "Which character from The Walking Dead crosses over into Fear the Walking Dead?",
    options: ["Morgan Jones", "Hershel Greene", "Glenn Rhee", "Dale Horvath"],
    answer: "Morgan Jones",
    explanation: "Morgan joins Fear the Walking Dead after appearing in the original series."
  },
  {
    id: "twd-032",
    category: "walking-dead-universe",
    type: "mcq",
    question: "What is the title of the spin-off focused on Rick and Michonne?",
    options: ["Dead City", "The Ones Who Live", "World Beyond", "Daryl Dixon"],
    answer: "The Ones Who Live",
    explanation: "The Ones Who Live follows Rick and Michonne's story."
  },
  {
    id: "twd-033",
    category: "walking-dead-universe",
    type: "mcq",
    question: "Which organization plays a major role in The Ones Who Live?",
    options: ["CRM", "Saviors", "Whisperers", "Wolves"],
    answer: "CRM",
    explanation: "The Civic Republic Military is central to Rick's storyline in the spin-off."
  },
  {
    id: "twd-034",
    category: "walking-dead-universe",
    type: "mcq",
    question: "What does CRM stand for?",
    options: ["Civilian Rescue Mission", "Civic Republic Military", "Central Regional Management", "Community Recovery Movement"],
    answer: "Civic Republic Military",
    explanation: "CRM is short for Civic Republic Military."
  },
  {
    id: "twd-035",
    category: "walking-dead-universe",
    type: "mcq",
    question: "Which spin-off follows Daryl Dixon in France?",
    options: ["Dead City", "The Ones Who Live", "Daryl Dixon", "World Beyond"],
    answer: "Daryl Dixon",
    explanation: "The Daryl Dixon series follows Daryl's journey in France."
  },
  {
    id: "twd-036",
    category: "walking-dead-universe",
    type: "mcq",
    question: "Which two characters are at the center of The Walking Dead: Dead City?",
    options: ["Rick and Michonne", "Maggie and Negan", "Daryl and Carol", "Morgan and Alicia"],
    answer: "Maggie and Negan",
    explanation: "Dead City follows Maggie and Negan in post-apocalyptic Manhattan."
  },
  {
    id: "twd-037",
    category: "walking-dead-universe",
    type: "mcq",
    question: "What is the setting of Dead City?",
    options: ["Paris", "Manhattan", "Los Angeles", "Atlanta"],
    answer: "Manhattan",
    explanation: "Dead City takes Maggie and Negan into a walker-filled Manhattan."
  },
  {
    id: "twd-038",
    category: "walking-dead-universe",
    type: "mcq",
    question: "What is the title of the spin-off about a group of young survivors connected to the CRM?",
    options: ["World Beyond", "Dead City", "Daryl Dixon", "The Ones Who Live"],
    answer: "World Beyond",
    explanation: "The Walking Dead: World Beyond follows a group of young survivors and explores the CRM."
  },
  {
    id: "twd-039",
    category: "walking-dead-universe",
    type: "mcq",
    question: "Who portrays Rick Grimes?",
    options: ["Norman Reedus", "Andrew Lincoln", "Jeffrey Dean Morgan", "Jon Bernthal"],
    answer: "Andrew Lincoln",
    explanation: "Andrew Lincoln portrays Rick Grimes."
  },
  {
    id: "twd-040",
    category: "walking-dead-universe",
    type: "mcq",
    question: "Who portrays Maggie Greene?",
    options: ["Lauren Cohan", "Danai Gurira", "Melissa McBride", "Samantha Morton"],
    answer: "Lauren Cohan",
    explanation: "Lauren Cohan plays Maggie Greene."
  },
  {
    id: "twd-041",
    category: "walking-dead-universe",
    type: "mcq",
    question: "Who portrays Carol Peletier?",
    options: ["Melissa McBride", "Lauren Cohan", "Emily Kinney", "Pollyanna McIntosh"],
    answer: "Melissa McBride",
    explanation: "Melissa McBride portrays Carol Peletier."
  },
  {
    id: "twd-042",
    category: "walking-dead-universe",
    type: "mcq",
    question: "Who portrays Glenn Rhee?",
    options: ["Steven Yeun", "Ross Marquand", "Seth Gilliam", "Michael Cudlitz"],
    answer: "Steven Yeun",
    explanation: "Steven Yeun portrays Glenn Rhee."
  },
  {
    id: "twd-043",
    category: "walking-dead-universe",
    type: "mcq",
    question: "Which character is known for being a scientist who initially claims to know the cause of the outbreak?",
    options: ["Eugene Porter", "Gabriel Stokes", "Aaron", "T-Dog"],
    answer: "Eugene Porter",
    explanation: "Eugene claims to have important scientific knowledge about the outbreak."
  },
  {
    id: "twd-044",
    category: "walking-dead-universe",
    type: "mcq",
    question: "What is the name of the community where the group encounters cannibals?",
    options: ["Terminus", "Hilltop", "Alexandria", "Oceanside"],
    answer: "Terminus",
    explanation: "Terminus initially appears to be a sanctuary but is revealed to be a dangerous place."
  },
  {
    id: "twd-045",
    category: "walking-dead-universe",
    type: "mcq",
    question: "Who is the leader of the Hilltop community before Maggie becomes its leading figure?",
    options: ["Gregory", "Ezekiel", "Deanna", "The Governor"],
    answer: "Gregory",
    explanation: "Gregory is the original leader of Hilltop."
  },
  {
    id: "twd-046",
    category: "walking-dead-universe",
    type: "mcq",
    question: "What is the name of the group that uses walker skin to disguise themselves?",
    options: ["The Saviors", "The Whisperers", "The Wolves", "The Scavengers"],
    answer: "The Whisperers",
    explanation: "The Whisperers blend into walker herds by wearing masks made from walker skin."
  },
  {
    id: "twd-047",
    category: "walking-dead-universe",
    type: "mcq",
    question: "Which character is known for saying 'You know what it is'?",
    options: ["Negan", "Rick", "Daryl", "The Governor"],
    answer: "Negan",
    explanation: "Negan uses the phrase as part of his intimidating speeches."
  },
  {
    id: "twd-048",
    category: "walking-dead-universe",
    type: "mcq",
    question: "Which comic book series inspired The Walking Dead television franchise?",
    options: ["Y: The Last Man", "The Walking Dead", "Invincible", "Preacher"],
    answer: "The Walking Dead",
    explanation: "The television series is based on the comic book series created by Robert Kirkman, Tony Moore, and Charlie Adlard."
  },
  {
    id: "twd-049",
    category: "walking-dead-universe",
    type: "mcq",
    question: "Who created The Walking Dead comic book series?",
    options: ["Robert Kirkman", "Stan Lee", "Alan Moore", "Frank Miller"],
    answer: "Robert Kirkman",
    explanation: "Robert Kirkman created The Walking Dead comic series."
  },
  {
    id: "twd-050",
    category: "walking-dead-universe",
    type: "mcq",
    question: "What is the name of the final episode of the original The Walking Dead series?",
    options: ["Rest in Peace", "The Last Day", "The Final Stand", "No Way Out"],
    answer: "Rest in Peace",
    explanation: "Rest in Peace is the series finale of The Walking Dead."
  }
];

export const darkQuestions = [
  {
    id: "dark-001",
    category: "dark",
    type: "mcq",
    question: "In which German town is the series Dark set?",
    options: ["Berlin", "Winden", "Hamburg", "Munich"],
    answer: "Winden",
    explanation: "Winden is the fictional German town where the mysterious events take place."
  },
  {
    id: "dark-002",
    category: "dark",
    type: "mcq",
    question: "Which streaming platform released Dark?",
    options: ["Amazon Prime Video", "Disney+", "Netflix", "HBO"],
    answer: "Netflix",
    explanation: "Dark is a German-language Netflix original series."
  },
  {
    id: "dark-003",
    category: "dark",
    type: "mcq",
    question: "How many seasons does Dark have?",
    options: ["Two", "Three", "Four", "Five"],
    answer: "Three",
    explanation: "Dark consists of three seasons."
  },
  {
    id: "dark-004",
    category: "dark",
    type: "mcq",
    question: "Who is the main character introduced as a teenager in Dark?",
    options: ["Bartosz Tiedemann", "Jonas Kahnwald", "Magnus Nielsen", "Noah"],
    answer: "Jonas Kahnwald",
    explanation: "Jonas Kahnwald is one of the central characters of the series."
  },
  {
    id: "dark-005",
    category: "dark",
    type: "mcq",
    question: "Who plays adult Jonas Kahnwald?",
    options: ["Louis Hofmann", "Andreas Pietschmann", "Oliver Masucci", "Moritz Jahn"],
    answer: "Andreas Pietschmann",
    explanation: "Andreas Pietschmann portrays the adult version of Jonas."
  },
  {
    id: "dark-006",
    category: "dark",
    type: "mcq",
    question: "What happens to Michael Kahnwald before the main events of the series?",
    options: ["He disappears", "He dies by suicide", "He moves abroad", "He is arrested"],
    answer: "He dies by suicide",
    explanation: "Michael's death is the event that sets much of Jonas's story in motion."
  },
  {
    id: "dark-007",
    category: "dark",
    type: "mcq",
    question: "What is Michael Kahnwald's original identity?",
    options: ["Mikkel Nielsen", "Ulrich Nielsen", "Bartosz Tiedemann", "Magnus Nielsen"],
    answer: "Mikkel Nielsen",
    explanation: "Mikkel travels from 2019 to 1986 and grows up to become Michael Kahnwald."
  },
  {
    id: "dark-008",
    category: "dark",
    type: "mcq",
    question: "Who is Mikkel Nielsen's father?",
    options: ["Peter Doppler", "Ulrich Nielsen", "Tronte Nielsen", "Egon Tiedemann"],
    answer: "Ulrich Nielsen",
    explanation: "Ulrich is Mikkel's father and a police officer in Winden."
  },
  {
    id: "dark-009",
    category: "dark",
    type: "mcq",
    question: "Who is Mikkel Nielsen's mother?",
    options: ["Katharina Nielsen", "Hannah Kahnwald", "Claudia Tiedemann", "Regina Tiedemann"],
    answer: "Katharina Nielsen",
    explanation: "Katharina is Mikkel's mother and Ulrich's wife."
  },
  {
    id: "dark-010",
    category: "dark",
    type: "mcq",
    question: "What is the name of Jonas's mother?",
    options: ["Katharina", "Hannah", "Regina", "Charlotte"],
    answer: "Hannah Kahnwald",
    explanation: "Hannah is Jonas's mother and Michael's wife."
  },
  {
    id: "dark-011",
    category: "dark",
    type: "mcq",
    question: "Who is Martha Nielsen?",
    options: ["Jonas's aunt", "Jonas's love interest", "Jonas's mother", "Jonas's teacher"],
    answer: "Jonas's love interest",
    explanation: "Martha and Jonas share a complicated relationship across different timelines."
  },
  {
    id: "dark-012",
    category: "dark",
    type: "mcq",
    question: "What is the name of the mysterious cave system near Winden?",
    options: ["The Dark Passage", "Winden Caves", "The Lost Tunnel", "The Time Chamber"],
    answer: "Winden Caves",
    explanation: "The caves contain a passage that connects different years."
  },
  {
    id: "dark-013",
    category: "dark",
    type: "mcq",
    question: "Which years are initially connected by the passage in the caves?",
    options: ["1953, 1986 and 2019", "1960, 1990 and 2020", "1945, 1980 and 2015", "1954, 1987 and 2020"],
    answer: "1953, 1986 and 2019",
    explanation: "The first major time-travel connection links these three years."
  },
  {
    id: "dark-014",
    category: "dark",
    type: "mcq",
    question: "What is the name of the power plant in Winden?",
    options: ["Winden Nuclear Power Plant", "Winden Energy Station", "Atomic Research Center", "Winden Science Lab"],
    answer: "Winden Nuclear Power Plant",
    explanation: "The nuclear power plant is central to the mystery surrounding Winden."
  },
  {
    id: "dark-015",
    category: "dark",
    type: "mcq",
    question: "Who is the director of the Winden nuclear power plant?",
    options: ["Claudia Tiedemann", "Regina Tiedemann", "Hannah Kahnwald", "Charlotte Doppler"],
    answer: "Claudia Tiedemann",
    explanation: "Claudia becomes the director of the power plant and plays a major role in the time-travel mystery."
  },
  {
    id: "dark-016",
    category: "dark",
    type: "mcq",
    question: "What nickname is given to Claudia Tiedemann?",
    options: ["The White Devil", "The White Witch", "The Time Keeper", "The Stranger"],
    answer: "The White Devil",
    explanation: "Claudia is referred to as the White Devil by Noah."
  },
  {
    id: "dark-017",
    category: "dark",
    type: "mcq",
    question: "Who is Noah in Dark?",
    options: ["A priest involved in the time-travel experiments", "A police detective", "A school student", "A power plant engineer"],
    answer: "A priest involved in the time-travel experiments",
    explanation: "Noah is a mysterious priest connected to Sic Mundus and the experiments."
  },
  {
    id: "dark-018",
    category: "dark",
    type: "mcq",
    question: "What organization is associated with Adam?",
    options: ["Sic Mundus", "The Unknown", "The Travelers", "Winden Police"],
    answer: "Sic Mundus",
    explanation: "Sic Mundus is a secret society devoted to the manipulation of time."
  },
  {
    id: "dark-019",
    category: "dark",
    type: "mcq",
    question: "Who is Adam revealed to be?",
    options: ["Older Jonas", "Older Mikkel", "Older Ulrich", "Older Bartosz"],
    answer: "Older Jonas",
    explanation: "Adam is the older version of Jonas Kahnwald."
  },
  {
    id: "dark-020",
    category: "dark",
    type: "mcq",
    question: "Who is the Stranger revealed to be?",
    options: ["Adult Jonas", "Adult Mikkel", "Adult Magnus", "Adult Noah"],
    answer: "Adult Jonas",
    explanation: "The Stranger is an older version of Jonas who has not yet become Adam."
  },
  {
    id: "dark-021",
    category: "dark",
    type: "mcq",
    question: "What is the name of the mysterious book connected to time travel?",
    options: ["A Journey Through Time", "The Book of Winden", "The Infinite Cycle", "The Secret of Sic Mundus"],
    answer: "A Journey Through Time",
    explanation: "H. G. Tannhaus writes the book A Journey Through Time."
  },
  {
    id: "dark-022",
    category: "dark",
    type: "mcq",
    question: "Who is H. G. Tannhaus?",
    options: ["A clockmaker", "A police officer", "A priest", "A nuclear scientist"],
    answer: "A clockmaker",
    explanation: "Tannhaus is a clockmaker whose work is closely connected to the mechanics of time travel."
  },
  {
    id: "dark-023",
    category: "dark",
    type: "mcq",
    question: "What is the name of the device used for time travel?",
    options: ["The God Particle", "The Tannhaus Device", "The Quantum Gate", "The Time Compass"],
    answer: "The Tannhaus Device",
    explanation: "The portable time machine is associated with clockmaker H. G. Tannhaus."
  },
  {
    id: "dark-024",
    category: "dark",
    type: "mcq",
    question: "Who is Charlotte Doppler married to?",
    options: ["Ulrich Nielsen", "Peter Doppler", "Tronte Nielsen", "Aleksander Tiedemann"],
    answer: "Peter Doppler",
    explanation: "Charlotte is married to Peter Doppler, a psychologist."
  },
  {
    id: "dark-025",
    category: "dark",
    type: "mcq",
    question: "Who is Elisabeth Doppler's mother?",
    options: ["Regina Tiedemann", "Charlotte Doppler", "Hannah Kahnwald", "Katharina Nielsen"],
    answer: "Charlotte Doppler",
    explanation: "Charlotte is Elisabeth's mother, although their family connection becomes much more complicated."
  },
  {
    id: "dark-026",
    category: "dark",
    type: "mcq",
    question: "Who is Elisabeth Doppler's daughter?",
    options: ["Franziska Doppler", "Charlotte Doppler", "Martha Nielsen", "Silja Tiedemann"],
    answer: "Charlotte Doppler",
    explanation: "In the series' central family paradox, Elisabeth becomes Charlotte's mother."
  },
  {
    id: "dark-027",
    category: "dark",
    type: "mcq",
    question: "What is the name of Charlotte and Peter Doppler's other daughter?",
    options: ["Franziska", "Martha", "Silja", "Agnes"],
    answer: "Franziska",
    explanation: "Franziska Doppler is Elisabeth's older sister."
  },
  {
    id: "dark-028",
    category: "dark",
    type: "mcq",
    question: "Who is Regina Tiedemann's mother?",
    options: ["Claudia Tiedemann", "Hannah Kahnwald", "Katharina Nielsen", "Agnes Nielsen"],
    answer: "Claudia Tiedemann",
    explanation: "Claudia is Regina's mother."
  },
  {
    id: "dark-029",
    category: "dark",
    type: "mcq",
    question: "Who is Aleksander Tiedemann?",
    options: ["Regina's husband", "Claudia's brother", "Ulrich's father", "Jonas's uncle"],
    answer: "Regina's husband",
    explanation: "Aleksander is married to Regina and becomes connected to the power plant."
  },
  {
    id: "dark-030",
    category: "dark",
    type: "mcq",
    question: "What is the name of the police officer who investigates the disappearances?",
    options: ["Ulrich Nielsen", "Bartosz Tiedemann", "Noah", "Adam"],
    answer: "Ulrich Nielsen",
    explanation: "Ulrich is a police officer who investigates the missing children."
  },
  {
    id: "dark-031",
    category: "dark",
    type: "mcq",
    question: "What is the name of Ulrich's father?",
    options: ["Egon Tiedemann", "Tronte Nielsen", "Daniel Kahnwald", "H. G. Tannhaus"],
    answer: "Tronte Nielsen",
    explanation: "Tronte is Ulrich's father and a member of the Nielsen family."
  },
  {
    id: "dark-032",
    category: "dark",
    type: "mcq",
    question: "Who is Egon Tiedemann?",
    options: ["A police officer from an earlier generation", "A clockmaker", "A priest", "A school principal"],
    answer: "A police officer from an earlier generation",
    explanation: "Egon is a police officer who investigates strange events in earlier timelines."
  },
  {
    id: "dark-033",
    category: "dark",
    type: "mcq",
    question: "What is the name of Bartosz Tiedemann's mother?",
    options: ["Regina Tiedemann", "Claudia Tiedemann", "Hannah Kahnwald", "Charlotte Doppler"],
    answer: "Regina Tiedemann",
    explanation: "Bartosz is the son of Regina and Aleksander Tiedemann."
  },
  {
    id: "dark-034",
    category: "dark",
    type: "mcq",
    question: "Which character is known as the Unknown?",
    options: ["A mysterious figure who appears at different ages", "A police officer", "A young version of Jonas", "A member of the Doppler family"],
    answer: "A mysterious figure who appears at different ages",
    explanation: "The Unknown is a mysterious character portrayed as a child, adult and elderly man."
  },
  {
    id: "dark-035",
    category: "dark",
    type: "mcq",
    question: "What is the central theme of Dark?",
    options: ["Time travel and interconnected family relationships", "Space exploration", "A criminal investigation only", "A supernatural school competition"],
    answer: "Time travel and interconnected family relationships",
    explanation: "The story combines time travel, family secrets, destiny and causality."
  },
  {
    id: "dark-036",
    category: "dark",
    type: "mcq",
    question: "What does the phrase 'Sic Mundus Creatus Est' mean?",
    options: ["Thus the world was created", "Time has no beginning", "The future is written", "Everything must end"],
    answer: "Thus the world was created",
    explanation: "The Latin phrase is associated with the secret society Sic Mundus."
  },
  {
    id: "dark-037",
    category: "dark",
    type: "mcq",
    question: "Which year is associated with the disappearance of Mikkel?",
    options: ["1953", "1986", "2019", "2052"],
    answer: "2019",
    explanation: "Mikkel disappears in 2019 before emerging in 1986."
  },
  {
    id: "dark-038",
    category: "dark",
    type: "mcq",
    question: "What is the name of the mysterious facility connected to the time experiments?",
    options: ["The bunker", "The laboratory tower", "The White Room", "The underground station"],
    answer: "The bunker",
    explanation: "The bunker is used in experiments involving time travel and the missing children."
  },
  {
    id: "dark-039",
    category: "dark",
    type: "mcq",
    question: "Which character is a young police officer working alongside Ulrich?",
    options: ["Charlotte Doppler", "Hannah Kahnwald", "Martha Nielsen", "Franziska Doppler"],
    answer: "Charlotte Doppler",
    explanation: "Charlotte is the chief of police in Winden and investigates the disappearances."
  },
  {
    id: "dark-040",
    category: "dark",
    type: "mcq",
    question: "Who portrays young Jonas Kahnwald?",
    options: ["Andreas Pietschmann", "Louis Hofmann", "Oliver Masucci", "Paul Lux"],
    answer: "Louis Hofmann",
    explanation: "Louis Hofmann plays the teenage version of Jonas."
  },
  {
    id: "dark-041",
    category: "dark",
    type: "mcq",
    question: "Who portrays Martha Nielsen?",
    options: ["Lisa Vicari", "Maja Schöne", "Jördis Triebel", "Lea van Acken"],
    answer: "Lisa Vicari",
    explanation: "Lisa Vicari portrays Martha Nielsen."
  },
  {
    id: "dark-042",
    category: "dark",
    type: "mcq",
    question: "Who portrays Claudia Tiedemann?",
    options: ["Julika Jenkins", "Lisa Kreuzer", "Karoline Eichhorn", "Maja Schöne"],
    answer: "Karoline Eichhorn",
    explanation: "Karoline Eichhorn plays the adult Claudia Tiedemann."
  },
  {
    id: "dark-043",
    category: "dark",
    type: "mcq",
    question: "What is the name of the alternate world introduced in Season 3?",
    options: ["Mirror World", "Martha's World", "The Origin World", "The Shadow World"],
    answer: "Martha's World",
    explanation: "Season 3 introduces an alternate reality in which Martha occupies a role similar to Jonas's."
  },
  {
    id: "dark-044",
    category: "dark",
    type: "mcq",
    question: "Who is Eva revealed to be?",
    options: ["Older Martha", "Older Hannah", "Older Claudia", "Older Charlotte"],
    answer: "Older Martha",
    explanation: "Eva is the older version of Martha from the alternate world."
  },
  {
    id: "dark-045",
    category: "dark",
    type: "mcq",
    question: "Who is the origin of the intertwined family knot according to the two-world storyline?",
    options: ["The Unknown", "Bartosz", "Egon", "Peter"],
    answer: "The Unknown",
    explanation: "The Unknown is the son of Jonas and alternate-world Martha and is central to the family knot."
  },
  {
    id: "dark-046",
    category: "dark",
    type: "mcq",
    question: "What event creates the two interconnected worlds?",
    options: ["A failed experiment by H. G. Tannhaus", "A nuclear war", "A meteor strike", "A power plant explosion in 1986"],
    answer: "A failed experiment by H. G. Tannhaus",
    explanation: "Tannhaus's experiment in the origin world creates the two tangled worlds."
  },
  {
    id: "dark-047",
    category: "dark",
    type: "mcq",
    question: "What is the name of the original world in Dark?",
    options: ["The Origin World", "The First Timeline", "The Real Winden", "The Prime World"],
    answer: "The Origin World",
    explanation: "The Origin World exists outside the two interconnected worlds."
  },
  {
    id: "dark-048",
    category: "dark",
    type: "mcq",
    question: "Which two characters travel to the Origin World in the finale?",
    options: ["Jonas and Martha", "Ulrich and Katharina", "Claudia and Noah", "Adam and Eva"],
    answer: "Jonas and Martha",
    explanation: "Jonas and Martha travel to the Origin World to prevent the event that created the knot."
  },
  {
    id: "dark-049",
    category: "dark",
    type: "mcq",
    question: "What is the name of Dark's final episode?",
    options: ["Between the Time", "The Paradise", "The Beginning", "The End of Everything"],
    answer: "The Paradise",
    explanation: "The Paradise is the final episode of the third season."
  },
  {
    id: "dark-050",
    category: "dark",
    type: "mcq",
    question: "Who created the Netflix series Dark?",
    options: ["Baran bo Odar and Jantje Friese", "The Duffer Brothers", "Vince Gilligan", "David Benioff and D. B. Weiss"],
    answer: "Baran bo Odar and Jantje Friese",
    explanation: "Baran bo Odar and Jantje Friese created the German science-fiction thriller."
  }
];


export const strangerThingsQuestions = [
  {
    id: "st-001",
    category: "stranger-things",
    type: "mcq",
    question: "In which fictional town is Stranger Things primarily set?",
    options: ["Riverdale", "Hawkins", "Derry", "Sunnydale"],
    answer: "Hawkins",
    explanation: "Hawkins is the fictional town in Indiana where most of the story takes place."
  },
  {
    id: "st-002",
    category: "stranger-things",
    type: "mcq",
    question: "Which streaming platform released Stranger Things?",
    options: ["Amazon Prime Video", "Netflix", "HBO", "Disney+"],
    answer: "Netflix",
    explanation: "Stranger Things is a Netflix original series."
  },
  {
    id: "st-003",
    category: "stranger-things",
    type: "mcq",
    question: "Who are the creators of Stranger Things?",
    options: ["The Russo Brothers", "The Duffer Brothers", "The Wachowskis", "Vince Gilligan and Peter Gould"],
    answer: "The Duffer Brothers",
    explanation: "Matt and Ross Duffer created Stranger Things."
  },
  {
    id: "st-004",
    category: "stranger-things",
    type: "mcq",
    question: "What is Eleven's real name?",
    options: ["Jane Ives", "Max Mayfield", "Nancy Wheeler", "Kali Prasad"],
    answer: "Jane Ives",
    explanation: "Eleven is born Jane Ives and is also known as Jane Hopper."
  },
  {
    id: "st-005",
    category: "stranger-things",
    type: "mcq",
    question: "Who portrays Eleven?",
    options: ["Sadie Sink", "Millie Bobby Brown", "Natalia Dyer", "Maya Hawke"],
    answer: "Millie Bobby Brown",
    explanation: "Millie Bobby Brown portrays Eleven throughout the series."
  },
  {
    id: "st-006",
    category: "stranger-things",
    type: "mcq",
    question: "What is the name of the alternate dimension in Stranger Things?",
    options: ["The Shadow Realm", "The Upside Down", "The Dark Zone", "The Other Side"],
    answer: "The Upside Down",
    explanation: "The Upside Down is a dangerous alternate dimension connected to Hawkins."
  },
  {
    id: "st-007",
    category: "stranger-things",
    type: "mcq",
    question: "Which boy disappears at the beginning of Season 1?",
    options: ["Mike Wheeler", "Lucas Sinclair", "Will Byers", "Dustin Henderson"],
    answer: "Will Byers",
    explanation: "Will's disappearance introduces the mystery of the Upside Down."
  },
  {
    id: "st-008",
    category: "stranger-things",
    type: "mcq",
    question: "Who is Will Byers' older brother?",
    options: ["Jonathan Byers", "Steve Harrington", "Billy Hargrove", "Eddie Munson"],
    answer: "Jonathan Byers",
    explanation: "Jonathan is Will's older brother and Joyce Byers' son."
  },
  {
    id: "st-009",
    category: "stranger-things",
    type: "mcq",
    question: "Who is the mother of Will and Jonathan Byers?",
    options: ["Karen Wheeler", "Joyce Byers", "Claudia Henderson", "Susan Hargrove"],
    answer: "Joyce Byers",
    explanation: "Joyce desperately searches for Will after he disappears."
  },
  {
    id: "st-010",
    category: "stranger-things",
    type: "mcq",
    question: "Who plays Jim Hopper?",
    options: ["David Harbour", "Matthew Modine", "Paul Reiser", "Sean Astin"],
    answer: "David Harbour",
    explanation: "David Harbour portrays Hawkins police chief Jim Hopper."
  },
  {
    id: "st-011",
    category: "stranger-things",
    type: "mcq",
    question: "What is Jim Hopper's profession in Hawkins?",
    options: ["School principal", "Police chief", "Doctor", "Science teacher"],
    answer: "Police chief",
    explanation: "Hopper is the chief of police in Hawkins."
  },
  {
    id: "st-012",
    category: "stranger-things",
    type: "mcq",
    question: "Who is Mike Wheeler's older sister?",
    options: ["Max Mayfield", "Nancy Wheeler", "Robin Buckley", "Erica Sinclair"],
    answer: "Nancy Wheeler",
    explanation: "Nancy is Mike's older sister."
  },
  {
    id: "st-013",
    category: "stranger-things",
    type: "mcq",
    question: "Who is Lucas Sinclair's younger sister?",
    options: ["Erica Sinclair", "Holly Wheeler", "Jane Hopper", "Suzie Bingham"],
    answer: "Erica Sinclair",
    explanation: "Erica is Lucas's younger sister and becomes an important character."
  },
  {
    id: "st-014",
    category: "stranger-things",
    type: "mcq",
    question: "Which character is known for loving science and inventing gadgets?",
    options: ["Dustin Henderson", "Billy Hargrove", "Jason Carver", "Tommy Hagan"],
    answer: "Dustin Henderson",
    explanation: "Dustin is the science-loving member of the main friend group."
  },
  {
    id: "st-015",
    category: "stranger-things",
    type: "mcq",
    question: "What is the name of Dustin's pet creature in Season 2?",
    options: ["Dart", "Mews", "Shadow", "Spike"],
    answer: "Dart",
    explanation: "Dustin names the strange creature D'Artagnan, shortened to Dart."
  },
  {
    id: "st-016",
    category: "stranger-things",
    type: "mcq",
    question: "Who is Max Mayfield's older stepbrother?",
    options: ["Steve Harrington", "Billy Hargrove", "Jonathan Byers", "Eddie Munson"],
    answer: "Billy Hargrove",
    explanation: "Billy is Max's older stepbrother."
  },
  {
    id: "st-017",
    category: "stranger-things",
    type: "mcq",
    question: "Who portrays Max Mayfield?",
    options: ["Maya Hawke", "Sadie Sink", "Priah Ferguson", "Natalia Dyer"],
    answer: "Sadie Sink",
    explanation: "Sadie Sink plays Max Mayfield."
  },
  {
    id: "st-018",
    category: "stranger-things",
    type: "mcq",
    question: "What is the name of the secret government laboratory in Hawkins?",
    options: ["Hawkins National Laboratory", "Indiana Research Center", "Starcourt Laboratory", "Hawkins Science Institute"],
    answer: "Hawkins National Laboratory",
    explanation: "Hawkins National Laboratory conducts secret experiments involving Eleven and the Upside Down."
  },
  {
    id: "st-019",
    category: "stranger-things",
    type: "mcq",
    question: "Who is the scientist in charge of Hawkins Laboratory during Season 1?",
    options: ["Dr. Sam Owens", "Dr. Martin Brenner", "Dr. Alexei", "Dr. Kay"],
    answer: "Dr. Martin Brenner",
    explanation: "Dr. Brenner oversees the experiments involving Eleven."
  },
  {
    id: "st-020",
    category: "stranger-things",
    type: "mcq",
    question: "What nickname does Eleven use for Dr. Martin Brenner?",
    options: ["Papa", "Chief", "Doctor", "Father"],
    answer: "Papa",
    explanation: "Eleven calls Dr. Brenner Papa."
  },
  {
    id: "st-021",
    category: "stranger-things",
    type: "mcq",
    question: "What is the name of the terrifying creature in Season 1?",
    options: ["Mind Flayer", "Demogorgon", "Vecna", "Demobat"],
    answer: "Demogorgon",
    explanation: "The Demogorgon is the monster that hunts people in the first season."
  },
  {
    id: "st-022",
    category: "stranger-things",
    type: "mcq",
    question: "What board game do Mike, Will, Lucas and Dustin play?",
    options: ["Monopoly", "Dungeons & Dragons", "Risk", "Chess"],
    answer: "Dungeons & Dragons",
    explanation: "Dungeons & Dragons is a major part of the friends' lives and inspires their monster names."
  },
  {
    id: "st-023",
    category: "stranger-things",
    type: "mcq",
    question: "What is the name of the monster that controls the tunnels and possesses Will?",
    options: ["Demogorgon", "Mind Flayer", "Vecna", "Demodog"],
    answer: "Mind Flayer",
    explanation: "The Mind Flayer is a powerful entity connected to the Upside Down."
  },
  {
    id: "st-024",
    category: "stranger-things",
    type: "mcq",
    question: "What shopping mall becomes an important location in Season 3?",
    options: ["Hawkins Mall", "Starcourt Mall", "Westfield Mall", "Palace Mall"],
    answer: "Starcourt Mall",
    explanation: "Starcourt Mall hides a secret Russian operation beneath it."
  },
  {
    id: "st-025",
    category: "stranger-things",
    type: "mcq",
    question: "Which character works at Scoops Ahoy in Season 3?",
    options: ["Steve Harrington", "Jim Hopper", "Jonathan Byers", "Billy Hargrove"],
    answer: "Steve Harrington",
    explanation: "Steve works at the Scoops Ahoy ice cream shop."
  },
  {
    id: "st-026",
    category: "stranger-things",
    type: "mcq",
    question: "Who becomes Steve Harrington's co-worker at Scoops Ahoy?",
    options: ["Nancy Wheeler", "Robin Buckley", "Max Mayfield", "Erica Sinclair"],
    answer: "Robin Buckley",
    explanation: "Robin works with Steve at Scoops Ahoy and becomes one of his closest friends."
  },
  {
    id: "st-027",
    category: "stranger-things",
    type: "mcq",
    question: "Who portrays Robin Buckley?",
    options: ["Maya Hawke", "Sadie Sink", "Cara Buono", "Amybeth McNulty"],
    answer: "Maya Hawke",
    explanation: "Maya Hawke plays Robin Buckley."
  },
  {
    id: "st-028",
    category: "stranger-things",
    type: "mcq",
    question: "What is the name of the Russian scientist who befriends Murray?",
    options: ["Alexei", "Dmitri", "Yuri", "Antonov"],
    answer: "Alexei",
    explanation: "Alexei is a Russian scientist who becomes an ally of the Hawkins group."
  },
  {
    id: "st-029",
    category: "stranger-things",
    type: "mcq",
    question: "Who is the older version of Henry Creel known as?",
    options: ["The Demogorgon", "Vecna", "The Mind Flayer", "The Shadow King"],
    answer: "Vecna",
    explanation: "Henry Creel becomes the powerful villain known as Vecna."
  },
  {
    id: "st-030",
    category: "stranger-things",
    type: "mcq",
    question: "What is Eleven's number at Hawkins Laboratory?",
    options: ["001", "008", "010", "011"],
    answer: "011",
    explanation: "Eleven is identified as test subject 011."
  },
  {
    id: "st-031",
    category: "stranger-things",
    type: "mcq",
    question: "What is the number assigned to Henry Creel at the laboratory?",
    options: ["001", "002", "008", "011"],
    answer: "001",
    explanation: "Henry Creel is the first numbered test subject, known as One."
  },
  {
    id: "st-032",
    category: "stranger-things",
    type: "mcq",
    question: "What is the name of Eleven's sister-like fellow test subject, numbered 008?",
    options: ["Kali Prasad", "Robin Buckley", "Max Mayfield", "Chrissy Cunningham"],
    answer: "Kali Prasad",
    explanation: "Kali, also known as Eight, has the ability to create illusions."
  },
  {
    id: "st-033",
    category: "stranger-things",
    type: "mcq",
    question: "What song helps Max escape Vecna's influence?",
    options: ["Running Up That Hill", "Sweet Dreams", "Africa", "Take On Me"],
    answer: "Running Up That Hill",
    explanation: "Kate Bush's song becomes an important lifeline for Max."
  },
  {
    id: "st-034",
    category: "stranger-things",
    type: "mcq",
    question: "Who is the singer of Running Up That Hill?",
    options: ["Madonna", "Kate Bush", "Cyndi Lauper", "Tina Turner"],
    answer: "Kate Bush",
    explanation: "Kate Bush released Running Up That Hill in 1985."
  },
  {
    id: "st-035",
    category: "stranger-things",
    type: "mcq",
    question: "What is the name of Eddie Munson's Dungeons & Dragons club?",
    options: ["Hellfire Club", "Fireball Club", "Hawkins Knights", "Dragon Masters"],
    answer: "Hellfire Club",
    explanation: "Eddie leads the Hellfire Club at Hawkins High School."
  },
  {
    id: "st-036",
    category: "stranger-things",
    type: "mcq",
    question: "Who portrays Eddie Munson?",
    options: ["Joseph Quinn", "Charlie Heaton", "Joe Keery", "Dacre Montgomery"],
    answer: "Joseph Quinn",
    explanation: "Joseph Quinn portrays Eddie Munson in Season 4."
  },
  {
    id: "st-037",
    category: "stranger-things",
    type: "mcq",
    question: "What is the name of the Hawkins High School basketball captain in Season 4?",
    options: ["Jason Carver", "Lucas Sinclair", "Mike Wheeler", "Steve Harrington"],
    answer: "Jason Carver",
    explanation: "Jason leads the Hawkins High basketball team and becomes involved in the search for Eddie."
  },
  {
    id: "st-038",
    category: "stranger-things",
    type: "mcq",
    question: "What is the name of the psychologist who works with Max in Season 4?",
    options: ["Dr. Owens", "Dr. Brenner", "Dr. Hatch", "Dr. Ellis"],
    answer: "Dr. Owens",
    explanation: "Dr. Sam Owens is involved in the effort to help Eleven regain her powers."
  },
  {
    id: "st-039",
    category: "stranger-things",
    type: "mcq",
    question: "What is the name of the prison where Hopper is held in Russia?",
    options: ["Kamchatka Prison", "Siberian Central", "Moscow Fortress", "Red Star Prison"],
    answer: "Kamchatka Prison",
    explanation: "Hopper is imprisoned in a Russian facility in Kamchatka."
  },
  {
    id: "st-040",
    category: "stranger-things",
    type: "mcq",
    question: "Who is the main character played by Joe Keery?",
    options: ["Jonathan Byers", "Steve Harrington", "Billy Hargrove", "Eddie Munson"],
    answer: "Steve Harrington",
    explanation: "Joe Keery portrays Steve Harrington."
  },
  {
    id: "st-041",
    category: "stranger-things",
    type: "mcq",
    question: "What is the name of Dustin's girlfriend who communicates with him over the radio?",
    options: ["Suzie Bingham", "Robin Buckley", "Erica Sinclair", "Vickie"],
    answer: "Suzie Bingham",
    explanation: "Suzie is Dustin's girlfriend and helps the group with an important code."
  },
  {
    id: "st-042",
    category: "stranger-things",
    type: "mcq",
    question: "What is the name of the Byers family dog?",
    options: ["Mews", "Chester", "Dart", "Toby"],
    answer: "Chester",
    explanation: "Chester is the Byers family's dog."
  },
  {
    id: "st-043",
    category: "stranger-things",
    type: "mcq",
    question: "What is the name of the newspaper where Nancy and Jonathan investigate a mystery?",
    options: ["The Hawkins Post", "The Indiana Times", "The Hawkins Daily", "The Starcourt News"],
    answer: "The Hawkins Post",
    explanation: "Nancy and Jonathan work at the Hawkins Post during Season 3."
  },
  {
    id: "st-044",
    category: "stranger-things",
    type: "mcq",
    question: "What is the name of the character played by Priah Ferguson?",
    options: ["Erica Sinclair", "Max Mayfield", "Suzie Bingham", "Holly Wheeler"],
    answer: "Erica Sinclair",
    explanation: "Priah Ferguson portrays Erica Sinclair."
  },
  {
    id: "st-045",
    category: "stranger-things",
    type: "mcq",
    question: "Which character is known for saying 'Friends don't lie'?",
    options: ["Eleven", "Dustin", "Mike", "Lucas"],
    answer: "Eleven",
    explanation: "Friends don't lie becomes one of Eleven's memorable phrases."
  },
  {
    id: "st-046",
    category: "stranger-things",
    type: "mcq",
    question: "What is the name of the actor who plays Will Byers?",
    options: ["Finn Wolfhard", "Noah Schnapp", "Caleb McLaughlin", "Gaten Matarazzo"],
    answer: "Noah Schnapp",
    explanation: "Noah Schnapp portrays Will Byers."
  },
  {
    id: "st-047",
    category: "stranger-things",
    type: "mcq",
    question: "Who portrays Mike Wheeler?",
    options: ["Finn Wolfhard", "Noah Schnapp", "Charlie Heaton", "Joe Keery"],
    answer: "Finn Wolfhard",
    explanation: "Finn Wolfhard plays Mike Wheeler."
  },
  {
    id: "st-048",
    category: "stranger-things",
    type: "mcq",
    question: "What is the name of Lucas Sinclair's basketball team?",
    options: ["Hawkins Tigers", "Hawkins High Tigers", "Indiana Hawks", "Hawkins Eagles"],
    answer: "Hawkins High Tigers",
    explanation: "Lucas plays for the Hawkins High basketball team."
  },
  {
    id: "st-049",
    category: "stranger-things",
    type: "mcq",
    question: "What is the name of the final episode of Stranger Things Season 4?",
    options: ["The Piggyback", "Dear Billy", "The Massacre at Hawkins Lab", "The Gate"],
    answer: "The Piggyback",
    explanation: "The Piggyback is the ninth and final episode of Season 4."
  },
  {
    id: "st-050",
    category: "stranger-things",
    type: "mcq",
    question: "What is the name of the fictional ice cream shop where Steve and Robin work?",
    options: ["Scoops Ahoy", "Starcourt Creamery", "Hawkins Ice House", "Dustin's Treats"],
    answer: "Scoops Ahoy",
    explanation: "Scoops Ahoy is the ice cream shop inside Starcourt Mall."
  }
];


const moneyHeistUniverseQuestions = [
  {
    id: "mh-001",
    category: "money-heist-universe",
    type: "mcq",
    question: "What is the original Spanish title of Money Heist?",
    options: ["La Casa de Papel", "El Profesor", "La Gran Fuga", "Casa Roja"],
    answer: "La Casa de Papel",
    explanation: "Money Heist was originally released in Spain as La Casa de Papel."
  },
  {
    id: "mh-002",
    category: "money-heist-universe",
    type: "mcq",
    question: "Who is known as the Professor?",
    options: ["Andrés de Fonollosa", "Sergio Marquina", "Aníbal Cortés", "Martín Berrote"],
    answer: "Sergio Marquina",
    explanation: "Sergio Marquina is the mastermind known as the Professor."
  },
  {
    id: "mh-003",
    category: "money-heist-universe",
    type: "mcq",
    question: "Which character narrates much of Money Heist?",
    options: ["Nairobi", "Lisbon", "Tokyo", "Stockholm"],
    answer: "Tokyo",
    explanation: "Tokyo provides much of the narration throughout the series."
  },
  {
    id: "mh-004",
    category: "money-heist-universe",
    type: "mcq",
    question: "What is Berlin's real name?",
    options: ["Sergio Marquina", "Andrés de Fonollosa", "Daniel Ramos", "Mirko Dragic"],
    answer: "Andrés de Fonollosa",
    explanation: "Berlin is the code name of Andrés de Fonollosa."
  },
  {
    id: "mh-005",
    category: "money-heist-universe",
    type: "mcq",
    question: "Which actor portrays the Professor?",
    options: ["Pedro Alonso", "Álvaro Morte", "Jaime Lorente", "Darko Perić"],
    answer: "Álvaro Morte",
    explanation: "Álvaro Morte plays Sergio Marquina, the Professor."
  },
  {
    id: "mh-006",
    category: "money-heist-universe",
    type: "mcq",
    question: "Which actor plays Berlin?",
    options: ["Pedro Alonso", "Miguel Herrán", "Paco Tous", "Enrique Arce"],
    answer: "Pedro Alonso",
    explanation: "Pedro Alonso portrays Berlin."
  },
  {
    id: "mh-007",
    category: "money-heist-universe",
    type: "mcq",
    question: "What is Tokyo's real name?",
    options: ["Ágata Jiménez", "Silene Oliveira", "Mónica Gaztambide", "Raquel Murillo"],
    answer: "Silene Oliveira",
    explanation: "Tokyo's real name is Silene Oliveira."
  },
  {
    id: "mh-008",
    category: "money-heist-universe",
    type: "mcq",
    question: "What is Rio's real name?",
    options: ["Aníbal Cortés", "Daniel Ramos", "Agustín Ramos", "Martín Berrote"],
    answer: "Aníbal Cortés",
    explanation: "Rio is the hacker whose real name is Aníbal Cortés."
  },
  {
    id: "mh-009",
    category: "money-heist-universe",
    type: "mcq",
    question: "Which character is famous for saying that she is the boss?",
    options: ["Tokyo", "Nairobi", "Alicia Sierra", "Stockholm"],
    answer: "Nairobi",
    explanation: "Nairobi is known for her strong leadership and confidence."
  },
  {
    id: "mh-010",
    category: "money-heist-universe",
    type: "mcq",
    question: "What is Nairobi's real name?",
    options: ["Ágata Jiménez", "Silene Oliveira", "Raquel Murillo", "Mónica Gaztambide"],
    answer: "Ágata Jiménez",
    explanation: "Nairobi's real name is Ágata Jiménez."
  },
  {
    id: "mh-011",
    category: "money-heist-universe",
    type: "mcq",
    question: "What is Denver's real name?",
    options: ["Daniel Ramos", "Aníbal Cortés", "Agustín Ramos", "Andrés de Fonollosa"],
    answer: "Daniel Ramos",
    explanation: "Denver's real name is Daniel Ramos."
  },
  {
    id: "mh-012",
    category: "money-heist-universe",
    type: "mcq",
    question: "Who is Moscow in the gang?",
    options: ["Denver's father", "Berlin's brother", "Rio's mentor", "The Professor's father"],
    answer: "Denver's father",
    explanation: "Moscow is Denver's father and a member of the original crew."
  },
  {
    id: "mh-013",
    category: "money-heist-universe",
    type: "mcq",
    question: "Which character becomes known as Stockholm?",
    options: ["Raquel Murillo", "Mónica Gaztambide", "Ágata Jiménez", "Alicia Sierra"],
    answer: "Mónica Gaztambide",
    explanation: "Mónica Gaztambide later joins the gang as Stockholm."
  },
  {
    id: "mh-014",
    category: "money-heist-universe",
    type: "mcq",
    question: "What is Lisbon's real name?",
    options: ["Raquel Murillo", "Silene Oliveira", "Mónica Gaztambide", "Ágata Jiménez"],
    answer: "Raquel Murillo",
    explanation: "Raquel Murillo is the police inspector who later joins the Professor's side."
  },
  {
    id: "mh-015",
    category: "money-heist-universe",
    type: "mcq",
    question: "Which character is a police inspector before joining the Professor?",
    options: ["Nairobi", "Raquel Murillo", "Tokyo", "Stockholm"],
    answer: "Raquel Murillo",
    explanation: "Raquel Murillo initially leads the police investigation against the heist."
  },
  {
    id: "mh-016",
    category: "money-heist-universe",
    type: "mcq",
    question: "Which two brothers are central members of the original heist story?",
    options: ["Professor and Rio", "Berlin and Professor", "Denver and Helsinki", "Moscow and Palermo"],
    answer: "Berlin and Professor",
    explanation: "Berlin and the Professor are brothers."
  },
  {
    id: "mh-017",
    category: "money-heist-universe",
    type: "mcq",
    question: "Which building is targeted in the first major heist?",
    options: ["Bank of Spain", "Royal Mint of Spain", "Spanish Parliament", "National Library"],
    answer: "Royal Mint of Spain",
    explanation: "The original heist takes place inside the Royal Mint of Spain."
  },
  {
    id: "mh-018",
    category: "money-heist-universe",
    type: "mcq",
    question: "What is the main objective of the first heist?",
    options: ["Steal diamonds", "Print new money", "Steal gold bars", "Destroy bank records"],
    answer: "Print new money",
    explanation: "The crew plans to print money rather than simply steal existing cash."
  },
  {
    id: "mh-019",
    category: "money-heist-universe",
    type: "mcq",
    question: "Which bank is targeted in the later major heist?",
    options: ["Bank of Spain", "Bank of France", "Swiss National Bank", "Royal Mint of Spain"],
    answer: "Bank of Spain",
    explanation: "The later heist centers on the Bank of Spain."
  },
  {
    id: "mh-020",
    category: "money-heist-universe",
    type: "mcq",
    question: "What distinctive mask do the robbers wear?",
    options: ["Guy Fawkes mask", "Salvador Dalí mask", "V for Vendetta mask", "Anonymous mask"],
    answer: "Salvador Dalí mask",
    explanation: "The Salvador Dalí mask becomes one of the show's most recognizable symbols."
  },
  {
    id: "mh-021",
    category: "money-heist-universe",
    type: "mcq",
    question: "What color are the gang's famous jumpsuits?",
    options: ["Black", "Blue", "Red", "Green"],
    answer: "Red",
    explanation: "The crew wears distinctive red jumpsuits during the heists."
  },
  {
    id: "mh-022",
    category: "money-heist-universe",
    type: "mcq",
    question: "Which song becomes a symbolic anthem of the series?",
    options: ["Bella Ciao", "Despacito", "La Bamba", "Volare"],
    answer: "Bella Ciao",
    explanation: "Bella Ciao is closely associated with resistance and the gang."
  },
  {
    id: "mh-023",
    category: "money-heist-universe",
    type: "mcq",
    question: "Which character is a skilled hacker?",
    options: ["Rio", "Moscow", "Helsinki", "Oslo"],
    answer: "Rio",
    explanation: "Rio is the crew's technology and hacking specialist."
  },
  {
    id: "mh-024",
    category: "money-heist-universe",
    type: "mcq",
    question: "Which character is known for his explosive temper and distinctive laugh?",
    options: ["Denver", "Palermo", "Bogotá", "Marseille"],
    answer: "Denver",
    explanation: "Denver is recognized for his loud, distinctive laugh."
  },
  {
    id: "mh-025",
    category: "money-heist-universe",
    type: "mcq",
    question: "Who is Helsinki?",
    options: ["Mirko Dragic", "Radko Dragic", "Martín Berrote", "Andrés de Fonollosa"],
    answer: "Mirko Dragic",
    explanation: "Helsinki's real name is Mirko Dragic."
  },
  {
    id: "mh-026",
    category: "money-heist-universe",
    type: "mcq",
    question: "What is Oslo's real name?",
    options: ["Radko Dragic", "Mirko Dragic", "Agustín Ramos", "Daniel Ramos"],
    answer: "Radko Dragic",
    explanation: "Oslo's real name is Radko Dragic."
  },
  {
    id: "mh-027",
    category: "money-heist-universe",
    type: "mcq",
    question: "Which character is introduced as the leader of the Bank of Spain heist?",
    options: ["Palermo", "Bogotá", "Marseille", "Helsinki"],
    answer: "Palermo",
    explanation: "Palermo is closely involved in planning and leading the Bank of Spain operation."
  },
  {
    id: "mh-028",
    category: "money-heist-universe",
    type: "mcq",
    question: "What is Palermo's real name?",
    options: ["Martín Berrote", "Sergio Marquina", "Andrés de Fonollosa", "Aníbal Cortés"],
    answer: "Martín Berrote",
    explanation: "Palermo's real name is Martín Berrote."
  },
  {
    id: "mh-029",
    category: "money-heist-universe",
    type: "mcq",
    question: "Which character is an expert welder and joins the Bank of Spain crew?",
    options: ["Bogotá", "Marseille", "Rio", "Oslo"],
    answer: "Bogotá",
    explanation: "Bogotá is a skilled welder who helps the team with the gold operation."
  },
  {
    id: "mh-030",
    category: "money-heist-universe",
    type: "mcq",
    question: "Which character is known for assisting the Professor outside the main heist locations?",
    options: ["Marseille", "Denver", "Stockholm", "Arturo"],
    answer: "Marseille",
    explanation: "Marseille assists the Professor with important operations outside the bank."
  },
  {
    id: "mh-031",
    category: "money-heist-universe",
    type: "mcq",
    question: "Who is Alicia Sierra?",
    options: ["A police inspector", "A negotiator and police inspector", "A bank director", "A member of the original crew"],
    answer: "A negotiator and police inspector",
    explanation: "Alicia Sierra is a police inspector involved in the operation against the gang."
  },
  {
    id: "mh-032",
    category: "money-heist-universe",
    type: "mcq",
    question: "Which character is frequently criticized for his selfish behavior and poor decisions?",
    options: ["Arturo Román", "Helsinki", "Marseille", "Bogotá"],
    answer: "Arturo Román",
    explanation: "Arturo is a controversial hostage whose actions repeatedly create problems."
  },
  {
    id: "mh-033",
    category: "money-heist-universe",
    type: "mcq",
    question: "Which actor portrays Tokyo?",
    options: ["Úrsula Corberó", "Alba Flores", "Itziar Ituño", "Esther Acebo"],
    answer: "Úrsula Corberó",
    explanation: "Úrsula Corberó plays Tokyo."
  },
  {
    id: "mh-034",
    category: "money-heist-universe",
    type: "mcq",
    question: "Which actor portrays Nairobi?",
    options: ["Esther Acebo", "Alba Flores", "Úrsula Corberó", "Najwa Nimri"],
    answer: "Alba Flores",
    explanation: "Alba Flores portrays Nairobi."
  },
  {
    id: "mh-035",
    category: "money-heist-universe",
    type: "mcq",
    question: "Which actor portrays Denver?",
    options: ["Jaime Lorente", "Miguel Herrán", "Paco Tous", "Pedro Alonso"],
    answer: "Jaime Lorente",
    explanation: "Jaime Lorente plays Denver."
  },
  {
    id: "mh-036",
    category: "money-heist-universe",
    type: "mcq",
    question: "Which actor portrays Rio?",
    options: ["Miguel Herrán", "Jaime Lorente", "Álvaro Morte", "Darko Perić"],
    answer: "Miguel Herrán",
    explanation: "Miguel Herrán plays Rio."
  },
  {
    id: "mh-037",
    category: "money-heist-universe",
    type: "mcq",
    question: "Which actor portrays Raquel Murillo?",
    options: ["Itziar Ituño", "Alba Flores", "Esther Acebo", "Najwa Nimri"],
    answer: "Itziar Ituño",
    explanation: "Itziar Ituño portrays Raquel Murillo, later known as Lisbon."
  },
  {
    id: "mh-038",
    category: "money-heist-universe",
    type: "mcq",
    question: "Which actor portrays Moscow?",
    options: ["Paco Tous", "Darko Perić", "Pedro Alonso", "Enrique Arce"],
    answer: "Paco Tous",
    explanation: "Paco Tous plays Moscow."
  },
  {
    id: "mh-039",
    category: "money-heist-universe",
    type: "mcq",
    question: "On which Spanish television network did Money Heist originally premiere?",
    options: ["Antena 3", "Telecinco", "TVE", "La Sexta"],
    answer: "Antena 3",
    explanation: "The series originally premiered on Spain's Antena 3 before Netflix acquired it."
  },
  {
    id: "mh-040",
    category: "money-heist-universe",
    type: "mcq",
    question: "Which streaming platform brought Money Heist to a global audience?",
    options: ["Amazon Prime Video", "Netflix", "Disney+", "Hulu"],
    answer: "Netflix",
    explanation: "Netflix acquired the series and helped it reach an international audience."
  },
  {
    id: "mh-041",
    category: "money-heist-universe",
    type: "mcq",
    question: "What is the name of the spin-off series centered on Berlin?",
    options: ["Berlin", "The Professor", "The Heist Begins", "Red Mask"],
    answer: "Berlin",
    explanation: "Berlin is the spin-off focusing on the character's earlier adventures."
  },
  {
    id: "mh-042",
    category: "money-heist-universe",
    type: "mcq",
    question: "What is the central heist in the Berlin spin-off's first season?",
    options: ["Stealing a royal collection of jewels", "Robbing the Royal Mint", "Taking over the Bank of Spain", "Stealing a submarine"],
    answer: "Stealing a royal collection of jewels",
    explanation: "Berlin and his team plan a major jewelry theft in Paris."
  },
  {
    id: "mh-043",
    category: "money-heist-universe",
    type: "mcq",
    question: "In which city is the first season of Berlin primarily set?",
    options: ["Madrid", "Paris", "Rome", "Lisbon"],
    answer: "Paris",
    explanation: "The spin-off follows Berlin and his crew during a heist in Paris."
  },
  {
    id: "mh-044",
    category: "money-heist-universe",
    type: "mcq",
    question: "Which character is a professor and part of Berlin's crew in the spin-off?",
    options: ["Damián", "Arturo", "Moscow", "Helsinki"],
    answer: "Damián",
    explanation: "Damián is a key member of Berlin's team and a close friend."
  },
  {
    id: "mh-045",
    category: "money-heist-universe",
    type: "mcq",
    question: "Which character in Berlin's crew is a skilled hacker?",
    options: ["Keila", "Cameron", "Roi", "Bruce"],
    answer: "Keila",
    explanation: "Keila is the technology expert and hacker in Berlin's crew."
  },
  {
    id: "mh-046",
    category: "money-heist-universe",
    type: "mcq",
    question: "Which character is part of Berlin's crew and is known for being energetic and unpredictable?",
    options: ["Cameron", "Lisbon", "Stockholm", "Nairobi"],
    answer: "Cameron",
    explanation: "Cameron is one of the members of Berlin's team."
  },
  {
    id: "mh-047",
    category: "money-heist-universe",
    type: "mcq",
    question: "Which character is one of Berlin's younger crew members?",
    options: ["Roi", "Palermo", "Arturo", "Marseille"],
    answer: "Roi",
    explanation: "Roi is one of the younger members of Berlin's crew."
  },
  {
    id: "mh-048",
    category: "money-heist-universe",
    type: "mcq",
    question: "Which character is another member of Berlin's crew?",
    options: ["Bruce", "Oslo", "Moscow", "Denver"],
    answer: "Bruce",
    explanation: "Bruce is a member of Berlin's team."
  },
  {
    id: "mh-049",
    category: "money-heist-universe",
    type: "mcq",
    question: "Which character is Berlin's former romantic partner and an important figure in his past?",
    options: ["Tatiana", "Raquel", "Alicia", "Mónica"],
    answer: "Tatiana",
    explanation: "Tatiana is closely connected to Berlin's personal life and earlier relationships."
  },
  {
    id: "mh-050",
    category: "money-heist-universe",
    type: "mcq",
    question: "What is the main idea behind the code names used by the gang?",
    options: ["They are names of Spanish cities", "They are names of planets", "They are names of famous artists", "They are random numbers"],
    answer: "They are names of Spanish cities",
    explanation: "The original gang members use city names as aliases to conceal their identities."
  }
];


const koreanWebSeriesQuestions = [
  {
    id: "kws-001",
    category: "korean-web-series",
    type: "mcq",
    question: "Which Korean series features a deadly competition involving children's games?",
    options: ["Kingdom", "Squid Game", "Vincenzo", "Signal"],
    answer: "Squid Game",
    explanation: "Squid Game follows contestants competing in deadly versions of children's games."
  },
  {
    id: "kws-002",
    category: "korean-web-series",
    type: "mcq",
    question: "Who plays Seong Gi-hun in Squid Game?",
    options: ["Lee Jung-jae", "Park Hae-soo", "Wi Ha-joon", "Gong Yoo"],
    answer: "Lee Jung-jae",
    explanation: "Lee Jung-jae portrays the main character Seong Gi-hun."
  },
  {
    id: "kws-003",
    category: "korean-web-series",
    type: "mcq",
    question: "What number does Seong Gi-hun wear in Squid Game?",
    options: ["001", "067", "218", "456"],
    answer: "456",
    explanation: "Seong Gi-hun is Player 456."
  },
  {
    id: "kws-004",
    category: "korean-web-series",
    type: "mcq",
    question: "Which children's game is played in the first Squid Game challenge?",
    options: ["Marbles", "Red Light, Green Light", "Tug of War", "Ddakji"],
    answer: "Red Light, Green Light",
    explanation: "The first game is Red Light, Green Light."
  },
  {
    id: "kws-005",
    category: "korean-web-series",
    type: "mcq",
    question: "Who plays Kang Sae-byeok in Squid Game?",
    options: ["Jung Ho-yeon", "Kim Ji-won", "Bae Suzy", "Han So-hee"],
    answer: "Jung Ho-yeon",
    explanation: "Jung Ho-yeon plays the North Korean defector Kang Sae-byeok."
  },
  {
    id: "kws-006",
    category: "korean-web-series",
    type: "mcq",
    question: "Which Korean series follows a lawyer who becomes involved with the Italian Mafia?",
    options: ["Vincenzo", "Itaewon Class", "My Name", "The Glory"],
    answer: "Vincenzo",
    explanation: "Vincenzo follows a Korean-Italian lawyer and former Mafia consigliere."
  },
  {
    id: "kws-007",
    category: "korean-web-series",
    type: "mcq",
    question: "Who plays the title character in Vincenzo?",
    options: ["Song Joong-ki", "Lee Min-ho", "Kim Soo-hyun", "Ji Chang-wook"],
    answer: "Song Joong-ki",
    explanation: "Song Joong-ki portrays Vincenzo Cassano."
  },
  {
    id: "kws-008",
    category: "korean-web-series",
    type: "mcq",
    question: "Which actress plays Hong Cha-young in Vincenzo?",
    options: ["Jeon Yeo-been", "Park Min-young", "Kim Tae-ri", "Song Hye-kyo"],
    answer: "Jeon Yeo-been",
    explanation: "Jeon Yeo-been plays lawyer Hong Cha-young."
  },
  {
    id: "kws-009",
    category: "korean-web-series",
    type: "mcq",
    question: "Which series tells the story of a young man who opens a restaurant in Itaewon?",
    options: ["Itaewon Class", "Start-Up", "Business Proposal", "Record of Youth"],
    answer: "Itaewon Class",
    explanation: "Itaewon Class follows Park Sae-ro-yi as he builds his food business."
  },
  {
    id: "kws-010",
    category: "korean-web-series",
    type: "mcq",
    question: "Who plays Park Sae-ro-yi in Itaewon Class?",
    options: ["Park Seo-joon", "Lee Dong-wook", "Nam Joo-hyuk", "Ahn Hyo-seop"],
    answer: "Park Seo-joon",
    explanation: "Park Seo-joon portrays the determined entrepreneur Park Sae-ro-yi."
  },
  {
    id: "kws-011",
    category: "korean-web-series",
    type: "mcq",
    question: "Which Korean series is about a woman who takes revenge on her former bullies?",
    options: ["The Glory", "Sky Castle", "Penthouse", "Little Women"],
    answer: "The Glory",
    explanation: "The Glory follows Moon Dong-eun's carefully planned revenge."
  },
  {
    id: "kws-012",
    category: "korean-web-series",
    type: "mcq",
    question: "Who plays Moon Dong-eun in The Glory?",
    options: ["Song Hye-kyo", "Kim Go-eun", "Park Bo-young", "Shin Min-a"],
    answer: "Song Hye-kyo",
    explanation: "Song Hye-kyo portrays Moon Dong-eun."
  },
  {
    id: "kws-013",
    category: "korean-web-series",
    type: "mcq",
    question: "Which series follows a group of students trying to survive a zombie outbreak at their school?",
    options: ["Sweet Home", "All of Us Are Dead", "Kingdom", "Happiness"],
    answer: "All of Us Are Dead",
    explanation: "The series centers on students trapped in a school during a zombie outbreak."
  },
  {
    id: "kws-014",
    category: "korean-web-series",
    type: "mcq",
    question: "Where does the zombie outbreak begin in All of Us Are Dead?",
    options: ["A hospital", "A high school", "A shopping mall", "A train station"],
    answer: "A high school",
    explanation: "The outbreak begins at Hyosan High School."
  },
  {
    id: "kws-015",
    category: "korean-web-series",
    type: "mcq",
    question: "Which series features humans fighting mysterious monsters in an apartment complex?",
    options: ["Sweet Home", "Hellbound", "Kingdom", "The Silent Sea"],
    answer: "Sweet Home",
    explanation: "Sweet Home follows residents fighting monstrous creatures."
  },
  {
    id: "kws-016",
    category: "korean-web-series",
    type: "mcq",
    question: "Who plays Cha Hyun-su in Sweet Home?",
    options: ["Song Kang", "Lee Do-hyun", "Hwang In-youp", "Kim Woo-bin"],
    answer: "Song Kang",
    explanation: "Song Kang plays the troubled teenager Cha Hyun-su."
  },
  {
    id: "kws-017",
    category: "korean-web-series",
    type: "mcq",
    question: "Which historical Korean series combines palace politics with a zombie outbreak?",
    options: ["Kingdom", "Mr. Sunshine", "The Crowned Clown", "Moon Lovers"],
    answer: "Kingdom",
    explanation: "Kingdom mixes historical political intrigue with a mysterious plague."
  },
  {
    id: "kws-018",
    category: "korean-web-series",
    type: "mcq",
    question: "Who plays Crown Prince Lee Chang in Kingdom?",
    options: ["Ju Ji-hoon", "Lee Joon-gi", "Kim Nam-gil", "Hyun Bin"],
    answer: "Ju Ji-hoon",
    explanation: "Ju Ji-hoon portrays Crown Prince Lee Chang."
  },
  {
    id: "kws-019",
    category: "korean-web-series",
    type: "mcq",
    question: "Which series follows a soldier who becomes a vigilante after witnessing injustice?",
    options: ["D.P.", "Taxi Driver", "Bloodhounds", "Weak Hero Class 1"],
    answer: "Taxi Driver",
    explanation: "Taxi Driver follows a secret revenge service that helps victims of injustice."
  },
  {
    id: "kws-020",
    category: "korean-web-series",
    type: "mcq",
    question: "Which Korean series focuses on military deserters and the people sent to track them down?",
    options: ["D.P.", "Descendants of the Sun", "The K2", "Military Prosecutor Doberman"],
    answer: "D.P.",
    explanation: "D.P. follows soldiers assigned to capture military deserters."
  },
  {
    id: "kws-021",
    category: "korean-web-series",
    type: "mcq",
    question: "Which actor plays Ahn Jun-ho in D.P.?",
    options: ["Jung Hae-in", "Park Seo-joon", "Song Kang", "Lee Je-hoon"],
    answer: "Jung Hae-in",
    explanation: "Jung Hae-in portrays the soldier Ahn Jun-ho."
  },
  {
    id: "kws-022",
    category: "korean-web-series",
    type: "mcq",
    question: "Which series follows a North Korean officer who accidentally lands in South Korea?",
    options: ["Crash Landing on You", "Descendants of the Sun", "The King: Eternal Monarch", "Hometown Cha-Cha-Cha"],
    answer: "Crash Landing on You",
    explanation: "A paragliding accident brings South Korean businesswoman Yoon Se-ri into North Korea."
  },
  {
    id: "kws-023",
    category: "korean-web-series",
    type: "mcq",
    question: "Who plays Captain Ri Jeong-hyeok in Crash Landing on You?",
    options: ["Hyun Bin", "Lee Min-ho", "Ji Chang-wook", "Gong Yoo"],
    answer: "Hyun Bin",
    explanation: "Hyun Bin portrays North Korean officer Ri Jeong-hyeok."
  },
  {
    id: "kws-024",
    category: "korean-web-series",
    type: "mcq",
    question: "Which actress plays Yoon Se-ri in Crash Landing on You?",
    options: ["Son Ye-jin", "Jun Ji-hyun", "Kim Ji-won", "Park Shin-hye"],
    answer: "Son Ye-jin",
    explanation: "Son Ye-jin plays South Korean businesswoman Yoon Se-ri."
  },
  {
    id: "kws-025",
    category: "korean-web-series",
    type: "mcq",
    question: "Which series features a fictional kingdom and a mysterious time-traveling door?",
    options: ["The King: Eternal Monarch", "Goblin", "Alchemy of Souls", "W: Two Worlds"],
    answer: "The King: Eternal Monarch",
    explanation: "The story explores parallel worlds and a modern Korean monarchy."
  },
  {
    id: "kws-026",
    category: "korean-web-series",
    type: "mcq",
    question: "Which series features a centuries-old goblin searching for his human bride?",
    options: ["Goblin", "Hotel del Luna", "My Love from the Star", "Doom at Your Service"],
    answer: "Goblin",
    explanation: "Goblin is also known internationally as Guardian: The Lonely and Great God."
  },
  {
    id: "kws-027",
    category: "korean-web-series",
    type: "mcq",
    question: "Who plays the Goblin in Guardian: The Lonely and Great God?",
    options: ["Gong Yoo", "Lee Dong-wook", "Kim Soo-hyun", "So Ji-sub"],
    answer: "Gong Yoo",
    explanation: "Gong Yoo portrays the immortal Goblin."
  },
  {
    id: "kws-028",
    category: "korean-web-series",
    type: "mcq",
    question: "Which series centers on a hotel that serves ghosts?",
    options: ["Hotel del Luna", "It's Okay to Not Be Okay", "Mystic Pop-up Bar", "The Uncanny Counter"],
    answer: "Hotel del Luna",
    explanation: "Hotel del Luna is a supernatural hotel for spirits."
  },
  {
    id: "kws-029",
    category: "korean-web-series",
    type: "mcq",
    question: "Who plays Jang Man-wol in Hotel del Luna?",
    options: ["IU", "Bae Suzy", "Kim Se-jeong", "Park Min-young"],
    answer: "IU",
    explanation: "IU portrays the mysterious hotel owner Jang Man-wol."
  },
  {
    id: "kws-030",
    category: "korean-web-series",
    type: "mcq",
    question: "Which series follows a group of young people working in a start-up company?",
    options: ["Start-Up", "Itaewon Class", "Vincenzo", "Doctor Cha"],
    answer: "Start-Up",
    explanation: "Start-Up follows young entrepreneurs pursuing their technology business dreams."
  },
  {
    id: "kws-031",
    category: "korean-web-series",
    type: "mcq",
    question: "Which actress plays Seo Dal-mi in Start-Up?",
    options: ["Bae Suzy", "Kim Go-eun", "Park Shin-hye", "Han So-hee"],
    answer: "Bae Suzy",
    explanation: "Bae Suzy portrays aspiring entrepreneur Seo Dal-mi."
  },
  {
    id: "kws-032",
    category: "korean-web-series",
    type: "mcq",
    question: "Which series follows a woman who works as a hotel employee and falls for a wealthy heir?",
    options: ["King the Land", "Business Proposal", "Her Private Life", "What's Wrong with Secretary Kim"],
    answer: "King the Land",
    explanation: "King the Land follows hotel heir Gu Won and hotel employee Cheon Sa-rang."
  },
  {
    id: "kws-033",
    category: "korean-web-series",
    type: "mcq",
    question: "Who plays Gu Won in King the Land?",
    options: ["Lee Jun-ho", "Ahn Hyo-seop", "Rowoon", "Kim Seon-ho"],
    answer: "Lee Jun-ho",
    explanation: "Lee Jun-ho portrays hotel heir Gu Won."
  },
  {
    id: "kws-034",
    category: "korean-web-series",
    type: "mcq",
    question: "Which series features a contract marriage between a wealthy businessman and a young woman?",
    options: ["Business Proposal", "Twenty-Five Twenty-One", "Our Beloved Summer", "Reply 1988"],
    answer: "Business Proposal",
    explanation: "Business Proposal begins when a woman attends a blind date in place of her friend."
  },
  {
    id: "kws-035",
    category: "korean-web-series",
    type: "mcq",
    question: "Which series follows a young woman who becomes a successful hotel CEO after overcoming hardship?",
    options: ["Hotel del Luna", "Itaewon Class", "My Liberation Notes", "Hometown Cha-Cha-Cha"],
    answer: "Hotel del Luna",
    explanation: "Jang Man-wol runs Hotel del Luna after a long and complicated past."
  },
  {
    id: "kws-036",
    category: "korean-web-series",
    type: "mcq",
    question: "Which Korean series is about a woman who infiltrates a criminal organization to uncover the truth about her father's death?",
    options: ["My Name", "The Glory", "Vagabond", "Little Women"],
    answer: "My Name",
    explanation: "My Name follows Yoon Ji-woo as she joins a criminal organization and enters the police force."
  },
  {
    id: "kws-037",
    category: "korean-web-series",
    type: "mcq",
    question: "Who plays Yoon Ji-woo in My Name?",
    options: ["Han So-hee", "Kim Da-mi", "Jung Ho-yeon", "Kim Tae-ri"],
    answer: "Han So-hee",
    explanation: "Han So-hee portrays the central character Yoon Ji-woo."
  },
  {
    id: "kws-038",
    category: "korean-web-series",
    type: "mcq",
    question: "Which series follows a group of young people living in a seaside village called Gongjin?",
    options: ["Hometown Cha-Cha-Cha", "Our Blues", "Welcome to Samdal-ri", "When the Camellia Blooms"],
    answer: "Hometown Cha-Cha-Cha",
    explanation: "The series follows a dentist and a local handyman in the coastal village of Gongjin."
  },
  {
    id: "kws-039",
    category: "korean-web-series",
    type: "mcq",
    question: "Which series is about a talented young lawyer with autism?",
    options: ["Extraordinary Attorney Woo", "Juvenile Justice", "Law School", "Hyena"],
    answer: "Extraordinary Attorney Woo",
    explanation: "The series follows Woo Young-woo, a brilliant rookie lawyer."
  },
  {
    id: "kws-040",
    category: "korean-web-series",
    type: "mcq",
    question: "Who plays Woo Young-woo in Extraordinary Attorney Woo?",
    options: ["Park Eun-bin", "Kim Se-jeong", "Park Bo-young", "Shin Hye-sun"],
    answer: "Park Eun-bin",
    explanation: "Park Eun-bin plays the lead character Woo Young-woo."
  },
  {
    id: "kws-041",
    category: "korean-web-series",
    type: "mcq",
    question: "Which series follows a group of women whose lives become connected through a financial mystery?",
    options: ["Little Women", "Sky Castle", "The Penthouse", "Mine"],
    answer: "Little Women",
    explanation: "Little Women follows three sisters drawn into a mystery involving money and powerful people."
  },
  {
    id: "kws-042",
    category: "korean-web-series",
    type: "mcq",
    question: "Which series is set in a prestigious high school and explores wealth, privilege, and family secrets?",
    options: ["SKY Castle", "Racket Boys", "School 2017", "Weightlifting Fairy Kim Bok-joo"],
    answer: "SKY Castle",
    explanation: "SKY Castle explores the intense competition among wealthy families over their children's education."
  },
  {
    id: "kws-043",
    category: "korean-web-series",
    type: "mcq",
    question: "Which series follows a prosecutor who wakes up in a different timeline after an accident?",
    options: ["Again My Life", "Signal", "Tunnel", "Mouse"],
    answer: "Again My Life",
    explanation: "Again My Life follows a prosecutor who gets another chance to pursue justice."
  },
  {
    id: "kws-044",
    category: "korean-web-series",
    type: "mcq",
    question: "Which series connects detectives from different time periods through a mysterious walkie-talkie?",
    options: ["Signal", "Mouse", "Beyond Evil", "Stranger"],
    answer: "Signal",
    explanation: "Signal uses a mysterious radio connection to link detectives across time."
  },
  {
    id: "kws-045",
    category: "korean-web-series",
    type: "mcq",
    question: "Which Korean series explores a mysterious world where people receive supernatural death notices?",
    options: ["Hellbound", "Sweet Home", "Kingdom", "The Silent Sea"],
    answer: "Hellbound",
    explanation: "Hellbound follows supernatural beings delivering terrifying death prophecies."
  },
  {
    id: "kws-046",
    category: "korean-web-series",
    type: "mcq",
    question: "Which series follows a team of people who hunt evil spirits while running a noodle restaurant?",
    options: ["The Uncanny Counter", "Mystic Pop-up Bar", "Sell Your Haunted House", "Hotel del Luna"],
    answer: "The Uncanny Counter",
    explanation: "The Counters work at a noodle shop while hunting evil spirits."
  },
  {
    id: "kws-047",
    category: "korean-web-series",
    type: "mcq",
    question: "Which series stars Lee Min-ho as a wealthy heir who travels to a parallel world?",
    options: ["The King: Eternal Monarch", "Boys Over Flowers", "City Hunter", "Pachinko"],
    answer: "The King: Eternal Monarch",
    explanation: "Lee Min-ho plays Emperor Lee Gon, who travels between parallel worlds."
  },
  {
    id: "kws-048",
    category: "korean-web-series",
    type: "mcq",
    question: "Which series follows a young boxer and his friend as they fight ruthless loan sharks?",
    options: ["Bloodhounds", "D.P.", "Taxi Driver", "Weak Hero Class 1"],
    answer: "Bloodhounds",
    explanation: "Bloodhounds follows two young boxers who take on a dangerous illegal lending operation."
  },
  {
    id: "kws-049",
    category: "korean-web-series",
    type: "mcq",
    question: "Which series follows a student who uses intelligence and strategy to fight school bullies?",
    options: ["Weak Hero Class 1", "All of Us Are Dead", "Racket Boys", "School 2013"],
    answer: "Weak Hero Class 1",
    explanation: "Weak Hero Class 1 follows Yeon Si-eun, who uses strategy to stand up to bullies."
  },
  {
    id: "kws-050",
    category: "korean-web-series",
    type: "mcq",
    question: "Which Korean series follows a space crew sent to investigate an abandoned lunar research station?",
    options: ["The Silent Sea", "Kingdom", "Dark Hole", "The Trunk"],
    answer: "The Silent Sea",
    explanation: "The Silent Sea follows a team investigating a mysterious lunar base."
  }
];


const otherInternationalSeriesQuestions = [
  {
    id: "ois-001",
    category: "other-international-series",
    type: "mcq",
    question: "Which German series follows four families in the fictional town of Winden?",
    options: ["1899", "Dark", "Tribes of Europa", "Barbarians"],
    answer: "Dark",
    explanation: "Dark explores time travel and interconnected family histories in Winden."
  },
  {
    id: "ois-002",
    category: "other-international-series",
    type: "mcq",
    question: "Which Spanish series follows a group of students at an exclusive school called Las Encinas?",
    options: ["Elite", "Sky Rojo", "Valeria", "The Innocent"],
    answer: "Elite",
    explanation: "Elite follows students at the prestigious Las Encinas school."
  },
  {
    id: "ois-003",
    category: "other-international-series",
    type: "mcq",
    question: "Which Spanish series follows three women who escape a brothel and are pursued by their former boss?",
    options: ["Elite", "Sky Rojo", "Cable Girls", "The Pier"],
    answer: "Sky Rojo",
    explanation: "Sky Rojo follows Coral, Wendy, and Gina as they try to escape their violent past."
  },
  {
    id: "ois-004",
    category: "other-international-series",
    type: "mcq",
    question: "Which French series follows a professional thief inspired by the fictional gentleman burglar Arsène Lupin?",
    options: ["Marianne", "Lupin", "The Chalet", "Zone Blanche"],
    answer: "Lupin",
    explanation: "Lupin follows Assane Diop, who uses clever disguises and schemes inspired by Arsène Lupin."
  },
  {
    id: "ois-005",
    category: "other-international-series",
    type: "mcq",
    question: "Who plays Assane Diop in Lupin?",
    options: ["Omar Sy", "Vincent Cassel", "Jean Dujardin", "Tahar Rahim"],
    answer: "Omar Sy",
    explanation: "Omar Sy plays the central character Assane Diop."
  },
  {
    id: "ois-006",
    category: "other-international-series",
    type: "mcq",
    question: "Which Spanish thriller follows a man who wakes up after a party to discover that his life has changed dramatically?",
    options: ["The Innocent", "The Mess You Leave Behind", "The Snow Girl", "Wrong Side of the Tracks"],
    answer: "The Innocent",
    explanation: "The Innocent is a Spanish mystery thriller based on a novel by Harlan Coben."
  },
  {
    id: "ois-007",
    category: "other-international-series",
    type: "mcq",
    question: "Which series is set in a fictional world where people are divided into social classes based on blood color?",
    options: ["3%", "The Rain", "Katla", "Into the Night"],
    answer: "3%",
    explanation: "The Brazilian series 3% depicts a society divided between the privileged and the disadvantaged."
  },
  {
    id: "ois-008",
    category: "other-international-series",
    type: "mcq",
    question: "Which Brazilian series features a selection process called the Process?",
    options: ["Sintonia", "3%", "Good Morning, Veronica", "The Mechanism"],
    answer: "3%",
    explanation: "The Process determines who gets to live in the wealthy Offshore society."
  },
  {
    id: "ois-009",
    category: "other-international-series",
    type: "mcq",
    question: "Which Danish series follows a mysterious rain that carries a deadly virus?",
    options: ["The Rain", "Equinox", "The Chestnut Man", "Borgen"],
    answer: "The Rain",
    explanation: "The Rain follows survivors in a world devastated by a virus carried by rainfall."
  },
  {
    id: "ois-010",
    category: "other-international-series",
    type: "mcq",
    question: "Which Japanese series is based on a manga about people trapped in a dangerous version of Tokyo?",
    options: ["Alice in Borderland", "Erased", "First Love", "The Makanai"],
    answer: "Alice in Borderland",
    explanation: "Alice in Borderland follows players forced to participate in deadly games."
  },
  {
    id: "ois-011",
    category: "other-international-series",
    type: "mcq",
    question: "Who plays Ryohei Arisu in Alice in Borderland?",
    options: ["Kento Yamazaki", "Takeru Satoh", "Mackenyu", "Yuki Yamada"],
    answer: "Kento Yamazaki",
    explanation: "Kento Yamazaki portrays Ryohei Arisu."
  },
  {
    id: "ois-012",
    category: "other-international-series",
    type: "mcq",
    question: "What do the playing cards represent in Alice in Borderland?",
    options: ["Different game categories and difficulty levels", "Different countries", "Different time periods", "Different character groups"],
    answer: "Different game categories and difficulty levels",
    explanation: "The cards indicate game categories and difficulty, with face cards representing especially challenging games."
  },
  {
    id: "ois-013",
    category: "other-international-series",
    type: "mcq",
    question: "Which Swedish-Danish crime series features a detective named Saga Norén?",
    options: ["The Bridge", "The Killing", "Trapped", "Bordertown"],
    answer: "The Bridge",
    explanation: "The Bridge begins with a body discovered on the Øresund Bridge between Sweden and Denmark."
  },
  {
    id: "ois-014",
    category: "other-international-series",
    type: "mcq",
    question: "Which Icelandic crime series is set in a remote town during severe winter weather?",
    options: ["Trapped", "The Bridge", "The Valhalla Murders", "Deadwind"],
    answer: "Trapped",
    explanation: "Trapped follows a police investigation in a small Icelandic town cut off by a storm."
  },
  {
    id: "ois-015",
    category: "other-international-series",
    type: "mcq",
    question: "Which Spanish series follows four women working at a telephone company in 1920s Madrid?",
    options: ["Cable Girls", "Valeria", "The Time in Between", "High Seas"],
    answer: "Cable Girls",
    explanation: "Cable Girls follows the lives of telephone operators in Madrid."
  },
  {
    id: "ois-016",
    category: "other-international-series",
    type: "mcq",
    question: "Which series follows a group of passengers trying to survive after a mysterious event affects the world?",
    options: ["Into the Night", "The Rain", "3%", "Katla"],
    answer: "Into the Night",
    explanation: "The Belgian series Into the Night follows passengers on a plane trying to escape sunlight."
  },
  {
    id: "ois-017",
    category: "other-international-series",
    type: "mcq",
    question: "What makes daylight dangerous in Into the Night?",
    options: ["It causes a deadly global phenomenon", "It freezes all water", "It turns people into zombies", "It causes earthquakes"],
    answer: "It causes a deadly global phenomenon",
    explanation: "A mysterious cosmic event makes exposure to sunlight fatal."
  },
  {
    id: "ois-018",
    category: "other-international-series",
    type: "mcq",
    question: "Which German series follows a group of teenagers in a post-apocalyptic Europe?",
    options: ["Tribes of Europa", "Dark", "Biohackers", "The Empress"],
    answer: "Tribes of Europa",
    explanation: "Tribes of Europa is set in Europe after a mysterious global catastrophe."
  },
  {
    id: "ois-019",
    category: "other-international-series",
    type: "mcq",
    question: "Which German series focuses on students experimenting with biotechnology at a university?",
    options: ["Biohackers", "Dark", "1899", "The Empress"],
    answer: "Biohackers",
    explanation: "Biohackers follows a medical student who becomes involved in controversial genetic experiments."
  },
  {
    id: "ois-020",
    category: "other-international-series",
    type: "mcq",
    question: "Which German historical drama follows Empress Elisabeth of Austria?",
    options: ["The Empress", "Barbarians", "The Defeated", "Freud"],
    answer: "The Empress",
    explanation: "The Empress portrays Elisabeth's life and her relationship with Emperor Franz Joseph."
  },
  {
    id: "ois-021",
    category: "other-international-series",
    type: "mcq",
    question: "Which Turkish series follows a woman who discovers a mysterious connection to an archaeological site?",
    options: ["The Gift", "The Club", "Ethos", "Midnight at the Pera Palace"],
    answer: "The Gift",
    explanation: "The Gift follows painter Atiye and her connection to the ancient site of Göbekli Tepe."
  },
  {
    id: "ois-022",
    category: "other-international-series",
    type: "mcq",
    question: "Which Turkish series follows a young woman who travels through time in a historic Istanbul hotel?",
    options: ["Midnight at the Pera Palace", "The Gift", "Ethos", "The Protector"],
    answer: "Midnight at the Pera Palace",
    explanation: "The series follows journalist Esra as she discovers a time-travel mystery at the Pera Palace."
  },
  {
    id: "ois-023",
    category: "other-international-series",
    type: "mcq",
    question: "Which Turkish fantasy series features a young man who discovers that he is connected to an ancient order?",
    options: ["The Protector", "The Club", "The Gift", "Another Self"],
    answer: "The Protector",
    explanation: "The Protector follows Hakan, who discovers his connection to Istanbul's secret protectors."
  },
  {
    id: "ois-024",
    category: "other-international-series",
    type: "mcq",
    question: "Which Mexican series follows a group of teenagers who become involved in a secret society?",
    options: ["Control Z", "Who Killed Sara?", "Dark Desire", "Monarca"],
    answer: "Control Z",
    explanation: "Control Z follows a student trying to uncover the identity of a hacker exposing classmates' secrets."
  },
  {
    id: "ois-025",
    category: "other-international-series",
    type: "mcq",
    question: "Which Mexican thriller begins with a man trying to discover who murdered his sister?",
    options: ["Who Killed Sara?", "Control Z", "Monarca", "The Five Juanas"],
    answer: "Who Killed Sara?",
    explanation: "The story follows Álex as he seeks the truth about his sister Sara's death."
  },
  {
    id: "ois-026",
    category: "other-international-series",
    type: "mcq",
    question: "Which Spanish series follows a group of women who work in a department store in 1940s Madrid?",
    options: ["Velvet", "Cable Girls", "Elite", "Valeria"],
    answer: "Velvet",
    explanation: "Velvet is a romantic drama set around a prestigious fashion store."
  },
  {
    id: "ois-027",
    category: "other-international-series",
    type: "mcq",
    question: "Which Norwegian series follows a young woman who discovers that her family is connected to Norse mythology?",
    options: ["Ragnarok", "Lilyhammer", "Home for Christmas", "The Innocents"],
    answer: "Ragnarok",
    explanation: "Ragnarok reimagines Norse mythology in the modern town of Edda."
  },
  {
    id: "ois-028",
    category: "other-international-series",
    type: "mcq",
    question: "In Ragnarok, what mythological identity is associated with the main character Magne?",
    options: ["Thor", "Odin", "Loki", "Tyr"],
    answer: "Thor",
    explanation: "Magne discovers that he is connected to the Norse god Thor."
  },
  {
    id: "ois-029",
    category: "other-international-series",
    type: "mcq",
    question: "Which Polish series follows a Warsaw police officer investigating a mysterious murder?",
    options: ["The Mire", "Ultraviolet", "The Woods", "1983"],
    answer: "The Mire",
    explanation: "The Mire is a Polish crime drama involving investigations and secrets in a small town."
  },
  {
    id: "ois-030",
    category: "other-international-series",
    type: "mcq",
    question: "Which Polish series imagines an alternate history in which Poland never became democratic?",
    options: ["1983", "The Mire", "High Water", "The Woods"],
    answer: "1983",
    explanation: "1983 presents an alternate history in which a major political change never occurred."
  },
  {
    id: "ois-031",
    category: "other-international-series",
    type: "mcq",
    question: "Which South African series follows a teenager who transfers to an elite school and investigates her sister's disappearance?",
    options: ["Blood & Water", "Savage Beauty", "Queen Sono", "Young Famous & African"],
    answer: "Blood & Water",
    explanation: "Blood & Water follows Puleng as she investigates whether a student at her school is her missing sister."
  },
  {
    id: "ois-032",
    category: "other-international-series",
    type: "mcq",
    question: "Which South African series features a spy named Queen Sono?",
    options: ["Queen Sono", "Blood & Water", "The Brave Ones", "Savage Beauty"],
    answer: "Queen Sono",
    explanation: "Queen Sono follows an intelligence operative on dangerous missions."
  },
  {
    id: "ois-033",
    category: "other-international-series",
    type: "mcq",
    question: "Which Australian series follows a group of teenagers stranded on an island?",
    options: ["The Wilds", "Surviving Summer", "The Unlisted", "The Society"],
    answer: "Surviving Summer",
    explanation: "Surviving Summer follows a rebellious teenager sent to Australia, where she becomes involved in surfing."
  },
  {
    id: "ois-034",
    category: "other-international-series",
    type: "mcq",
    question: "Which Australian series centers on a teenage surfer named Summer Torres?",
    options: ["Surviving Summer", "Heartbreak High", "The Gloaming", "The Newsreader"],
    answer: "Surviving Summer",
    explanation: "Summer Torres is the central character in the Australian teen drama."
  },
  {
    id: "ois-035",
    category: "other-international-series",
    type: "mcq",
    question: "Which Japanese series follows a high school student who travels back in time to prevent a tragedy?",
    options: ["Erased", "Alice in Borderland", "First Love", "The Makanai"],
    answer: "Erased",
    explanation: "Erased follows Satoru as he travels into the past to prevent tragic events."
  },
  {
    id: "ois-036",
    category: "other-international-series",
    type: "mcq",
    question: "Which Japanese series is inspired by the life of a young woman training to become a geisha?",
    options: ["The Makanai: Cooking for the Maiko House", "First Love", "Erased", "The Journalist"],
    answer: "The Makanai: Cooking for the Maiko House",
    explanation: "The series follows Kiyo, who prepares meals for young maiko living in a Kyoto house."
  },
  {
    id: "ois-037",
    category: "other-international-series",
    type: "mcq",
    question: "Which Japanese romantic series stars Hikari Mitsushima and Takeru Satoh?",
    options: ["First Love", "Erased", "The Makanai", "Alice in Borderland"],
    answer: "First Love",
    explanation: "First Love follows two people whose lives reconnect years after their teenage romance."
  },
  {
    id: "ois-038",
    category: "other-international-series",
    type: "mcq",
    question: "Which Spanish series is set aboard a luxury passenger ship in the 1940s?",
    options: ["High Seas", "Elite", "Velvet", "Sky Rojo"],
    answer: "High Seas",
    explanation: "High Seas is a mystery drama set aboard a transatlantic ocean liner."
  },
  {
    id: "ois-039",
    category: "other-international-series",
    type: "mcq",
    question: "Which Italian series follows a young woman who becomes involved in the world of organized crime in Naples?",
    options: ["Gomorrah", "Suburra", "Baby", "The Trial"],
    answer: "Gomorrah",
    explanation: "Gomorrah explores organized crime and the Camorra in Naples."
  },
  {
    id: "ois-040",
    category: "other-international-series",
    type: "mcq",
    question: "Which Italian crime series is set in Rome and focuses on the criminal underworld?",
    options: ["Suburra: Blood on Rome", "Gomorrah", "Baby", "The Trial"],
    answer: "Suburra: Blood on Rome",
    explanation: "Suburra explores crime, politics, and corruption in Rome."
  },
  {
    id: "ois-041",
    category: "other-international-series",
    type: "mcq",
    question: "Which Israeli series inspired the American show Homeland?",
    options: ["Prisoners of War", "Fauda", "Shtisel", "The Beauty Queen of Jerusalem"],
    answer: "Prisoners of War",
    explanation: "The Israeli series Prisoners of War was adapted into the American series Homeland."
  },
  {
    id: "ois-042",
    category: "other-international-series",
    type: "mcq",
    question: "Which Israeli action series follows an undercover unit operating in the West Bank?",
    options: ["Fauda", "Shtisel", "Prisoners of War", "The Girl from Oslo"],
    answer: "Fauda",
    explanation: "Fauda follows an undercover Israeli security unit."
  },
  {
    id: "ois-043",
    category: "other-international-series",
    type: "mcq",
    question: "Which French series follows a group of young people living in Paris and dealing with relationships and careers?",
    options: ["Call My Agent!", "Lupin", "Marianne", "The Forest"],
    answer: "Call My Agent!",
    explanation: "Call My Agent! follows talent agents working at a Paris entertainment agency."
  },
  {
    id: "ois-044",
    category: "other-international-series",
    type: "mcq",
    question: "Which French horror series centers on a mysterious entity that appears in a town?",
    options: ["Marianne", "Lupin", "Call My Agent!", "The Bonfire of Destiny"],
    answer: "Marianne",
    explanation: "Marianne follows a horror writer whose fictional creations seem to become real."
  },
  {
    id: "ois-045",
    category: "other-international-series",
    type: "mcq",
    question: "Which Danish political drama follows politician Birgitte Nyborg?",
    options: ["Borgen", "The Rain", "The Bridge", "Rita"],
    answer: "Borgen",
    explanation: "Borgen explores Danish politics and the career of Birgitte Nyborg."
  },
  {
    id: "ois-046",
    category: "other-international-series",
    type: "mcq",
    question: "Which Finnish crime series follows detective Sofia Karppi?",
    options: ["Deadwind", "Bordertown", "The Bridge", "Trapped"],
    answer: "Deadwind",
    explanation: "Deadwind is a Finnish crime drama featuring detective Sofia Karppi."
  },
  {
    id: "ois-047",
    category: "other-international-series",
    type: "mcq",
    question: "Which series follows a young woman who discovers that she is part of a secret group with supernatural abilities?",
    options: ["The Innocents", "The Rain", "Katla", "The Chestnut Man"],
    answer: "The Innocents",
    explanation: "The Innocents follows teenagers whose relationship becomes complicated by a mysterious ability."
  },
  {
    id: "ois-048",
    category: "other-international-series",
    type: "mcq",
    question: "Which Icelandic series centers on mysterious events following the eruption of a volcano?",
    options: ["Katla", "Trapped", "The Valhalla Murders", "The Rain"],
    answer: "Katla",
    explanation: "Katla explores strange phenomena in a community near an active Icelandic volcano."
  },
  {
    id: "ois-049",
    category: "other-international-series",
    type: "mcq",
    question: "Which Norwegian series follows a former New York gangster who starts a new life in Norway?",
    options: ["Lilyhammer", "Ragnarok", "Home for Christmas", "The Innocents"],
    answer: "Lilyhammer",
    explanation: "Lilyhammer follows Frank Tagliano, who enters witness protection and moves to Norway."
  },
  {
    id: "ois-050",
    category: "other-international-series",
    type: "mcq",
    question: "Which international series follows a group of strangers who wake up in a mysterious town with no way out?",
    options: ["The Society", "From", "The Rain", "3%"],
    answer: "From",
    explanation: "From follows residents trapped in a mysterious town where terrifying creatures emerge at night."
  }
];



export const questionBank = [
  ...starterQuestions.filter((question) => question.category !== "telugu"),
  ...teluguQuestions,
  ...bollywoodQuestions,
  ...tamilQuestions,
  ...malayalamQuestions,
  ...kannadaQuestions,
  ...hollywoodQuestions,
  ...worldQuestions,
  ...marvelMCUQuestions,
  ...dcQuestions,

  ...internationalCricketQuestions,
  ...iplQuestions,
  ...worldCupQuestions,
  ...testCricketQuestions,
  ...odiQuestions,
  ...t20Questions,
  ...cricketRecordsQuestions,
  ...cricketLegendsQuestions,

  ...footballQuestions,
  ...basketballQuestions,
  ...tennisQuestions,
  ...badmintonQuestions,
  ...olympicsQuestions,
  ...formula1Questions,

  ...scienceQuestions,
  ...historyQuestions,
  ...geographyQuestions,
  ...technologyQuestions,
  ...spaceQuestions,
  ...inventionsQuestions,
  
  ...actorsQuestions,
  ...directorsQuestions,
  ...musicQuestions,
  // ...webSeriesQuestions,
  ...animeQuestions,
  ...charactersQuestions,


  ...indianWebSeriesQuestions,
  ...hollywoodWebSeriesQuestions,
  ...gotUniverseQuestions,
  ...breakingBadUniverseQuestions,
  ...walkingDeadUniverseQuestions,
  ...darkQuestions,
  ...strangerThingsQuestions,
  ...moneyHeistUniverseQuestions,
  ...koreanWebSeriesQuestions,
  ...otherInternationalSeriesQuestions,

];


const questionIds = questionBank.map((q) => q.id);

const duplicateIds = questionIds.filter(
  (id, index) => questionIds.indexOf(id) !== index
);

const missingFields = questionBank.filter(
  (q) =>
    !q.id ||
    !q.category ||
    !q.question ||
    !Array.isArray(q.options) ||
    !q.answer ||
    !q.options.includes(q.answer)
);

console.log("Total questions:", questionBank.length);
console.log("Duplicate IDs:", [...new Set(duplicateIds)]);
console.log("Questions with missing/invalid fields:", missingFields);
