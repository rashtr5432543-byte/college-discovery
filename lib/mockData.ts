import { College, CollegeType, Course, Review } from "@/types";

const iitCourses: Pick<Course, "duration">[] = [
  { duration: "4 Years" },
  { duration: "4 Years" },
  { duration: "4 Years" },
];

const privateCourses: Pick<Course, "duration">[] = [
  { duration: "4 Years" },
  { duration: "4 Years" },
  { duration: "4 Years" },
];

function makeCourses(
  base: Pick<Course, "duration">[],
  names: string[],
  fees: number[]
): Course[] {
  return names.map((name, i) => ({
    id: name.toLowerCase().replace(/\s+/g, "-"),
    name,
    duration: base[i].duration,
    fees: fees[i],
  }));
}

const courseNames = ["B.Tech Computer Science & Engineering", "B.Tech Electronics & Communication Engineering", "B.Tech Mechanical Engineering"];

const iitFees = [230000, 220000, 215000];
const nitFees = [175000, 165000, 160000];
const iiitFees = [280000, 260000, 250000];
const bitsFees = [550000, 530000, 520000];
const vitFees = [380000, 360000, 350000];
const manipalFees = [420000, 400000, 390000];
const srmFees = [350000, 330000, 320000];
const thaparFees = [370000, 350000, 340000];
const amityFees = [340000, 320000, 310000];
const bennettFees = [400000, 380000, 370000];
const shivNadarFees = [410000, 390000, 380000];
const ashokaFees = [800000, 780000, 770000];
const deemedFees = [250000, 240000, 230000];

const reviewsData: { text: string; rating: number; author: string }[][] = [
  // IIT Bombay
  [
    { text: "World-class faculty and amazing campus life. The coding culture here is unmatched.", rating: 4.8, author: "Ankit Sharma" },
    { text: "Excellent research opportunities and strong industry connections. Proud to be an IITian.", rating: 4.7, author: "Priya Patel" },
    { text: "Hostels are decent and the mess food could be better, but academics are top notch.", rating: 4.5, author: "Rahul Verma" },
  ],
  // IIT Delhi
  [
    { text: "One of the best engineering colleges in India. The peer group is incredibly talented.", rating: 4.8, author: "Sneha Gupta" },
    { text: "Great placements and excellent faculty. The campus has a vibrant startup ecosystem.", rating: 4.7, author: "Arjun Singh" },
    { text: "Rigorous curriculum but totally worth it. The innovation culture here is inspiring.", rating: 4.6, author: "Neha Jain" },
  ],
  // IIT Madras
  [
    { text: "Beautiful campus near the beach! Very supportive faculty and great lab facilities.", rating: 4.7, author: "Vikram Reddy" },
    { text: "Strong focus on research and entrepreneurship. The alumni network is fantastic.", rating: 4.6, author: "Divya Nair" },
    { text: "Good balance of academics and extracurriculars. Placements are consistently excellent.", rating: 4.5, author: "Karthik Iyer" },
  ],
  // IIT Kanpur
  [
    { text: "Legacy of excellence in computer science. The coding contests and tech fests are legendary.", rating: 4.6, author: "Rohit Mishra" },
    { text: "Excellent faculty and great campus life. The sports facilities are world class.", rating: 4.5, author: "Anjali Deshmukh" },
    { text: "The semester exchange programs are amazing. Great opportunities for higher studies.", rating: 4.4, author: "Shubham Agarwal" },
  ],
  // IIT Kharagpur
  [
    { text: "Largest IIT campus with great infrastructure. The legal aid and tech incubator are unique.", rating: 4.6, author: "Sourav Das" },
    { text: "Strong emphasis on holistic development. The spring fest is one of India's largest.", rating: 4.5, author: "Pooja Banerjee" },
    { text: "Good industry connections and excellent placement record. Proud of the alumni network.", rating: 4.4, author: "Amit Kumar" },
  ],
  // NIT Trichy
  [
    { text: "Best NIT in India with outstanding placements. The campus is very green and peaceful.", rating: 4.5, author: "Manoj Srinivasan" },
    { text: "Dedicated professors and a rigorous curriculum. The coding culture is growing rapidly.", rating: 4.4, author: "Keerthi Vasan" },
    { text: "Hostel facilities are good and the mess food is decent. The gymkhana is very active.", rating: 4.3, author: "Harish Kumar" },
  ],
  // NIT Warangal
  [
    { text: "Heritage campus with excellent academic standards. The faculty is very knowledgeable.", rating: 4.4, author: "Sai Kiran" },
    { text: "Great placements with top companies visiting. The labs are well equipped.", rating: 4.3, author: "Navya Reddy" },
    { text: "Decent hostels and good sports culture. The Technozion fest is very popular.", rating: 4.2, author: "Ravi Teja" },
  ],
  // NIT Surathkal
  [
    { text: "Beautiful campus near the beach. Excellent computer science department.", rating: 4.4, author: "Aditya Shetty" },
    { text: "Good faculty and great placement opportunities. The infrastructure is constantly improving.", rating: 4.3, author: "Bhavika Hegde" },
    { text: "Active student clubs and a lively campus. The mess food varies but is generally okay.", rating: 4.2, author: "Prakash Rao" },
  ],
  // NIT Calicut
  [
    { text: "Scenic campus in the hills with good academic environment. Faculty is supportive.", rating: 4.3, author: "Faisal Mohammed" },
    { text: "Decent placements and good industry connections. The campus life is very vibrant.", rating: 4.2, author: "Jasmine Thomas" },
    { text: "Hostels are clean and well maintained. The mess food is one of the better ones among NITs.", rating: 4.1, author: "Vivek Nair" },
  ],
  // IIIT Hyderabad
  [
    { text: "Outstanding computer science program with a strong focus on research and innovation.", rating: 4.6, author: "Harshita Gupta" },
    { text: "Excellent placement record with top tech companies. The peer learning is incredible.", rating: 4.5, author: "Likhith Reddy" },
    { text: "Challenging curriculum but highly rewarding. The faculty to student ratio is excellent.", rating: 4.4, author: "Sanya Kapoor" },
  ],
  // IIIT Delhi
  [
    { text: "Modern campus with state of the art facilities. Great focus on interdisciplinary learning.", rating: 4.5, author: "Tanmay Bhat" },
    { text: "Excellent faculty and very good placements. The research opportunities are abundant.", rating: 4.4, author: "Isha Mehra" },
    { text: "Industry oriented curriculum with lots of internships. The campus life is very engaging.", rating: 4.3, author: "Devendra Singh" },
  ],
  // BITS Pilani
  [
    { text: "Prestigious institute with a unique academic freedom. The PS program is a game changer.", rating: 4.5, author: "Aryan Mehta" },
    { text: "Great campus life with amazing fests. The alumni network is very strong worldwide.", rating: 4.4, author: "Kritika Sharma" },
    { text: "Excellent placements and good industry connections. The hostels are very comfortable.", rating: 4.3, author: "Vivaan Khanna" },
  ],
  // VIT Vellore
  [
    { text: "Very good infrastructure with modern classrooms and labs. The placement training is excellent.", rating: 4.2, author: "Deepika Rao" },
    { text: "Large campus with diverse student crowd. The industry partnerships are impressive.", rating: 4.1, author: "Siddharth Rao" },
    { text: "The semester system and flexible credits are great. Hostel facilities are above average.", rating: 4.0, author: "Shreya Patel" },
  ],
  // Manipal Institute of Technology
  [
    { text: "Beautiful campus with excellent infrastructure. The international exposure is great.", rating: 4.3, author: "Ananya Shetty" },
    { text: "Good faculty and decent placements. The campus life is vibrant with many clubs.", rating: 4.2, author: "Rohan Pai" },
    { text: "High fees but the overall experience is worth it. The labs are well equipped.", rating: 4.1, author: "Meera Kulkarni" },
  ],
  // SRM Chennai
  [
    { text: "Modern campus with great facilities. The R&D department is very active.", rating: 3.9, author: "Kavin Raj" },
    { text: "Decent faculty and good placement training. The hostel amenities are good.", rating: 3.8, author: "Swetha Lakshmi" },
    { text: "Large student community with many cultural events. The campus is very lively.", rating: 3.7, author: "Arun Prakash" },
  ],
  // Thapar Institute
  [
    { text: "One of the oldest and most respected private engineering colleges. Good placements.", rating: 4.1, author: "Gurpreet Singh" },
    { text: "Experienced faculty and a strong curriculum. The campus is well maintained.", rating: 4.0, author: "Jasleen Kaur" },
    { text: "Good industry connections and decent hostel facilities. The coding culture is improving.", rating: 3.9, author: "Manpreet Sidhu" },
  ],
  // Amity University
  [
    { text: "Huge campus with world class infrastructure. Many clubs and student activities.", rating: 3.8, author: "Aisha Kapoor" },
    { text: "Good placement support and industry exposure. The faculty is helpful and supportive.", rating: 3.7, author: "Varun Malhotra" },
    { text: "High fees but the overall exposure is good. Lots of international collaborations.", rating: 3.6, author: "Karan Arora" },
  ],
  // Bennett University
  [
    { text: "Modern campus with excellent infrastructure. Good industry partnerships through Times Group.", rating: 4.0, author: "Priyanshu Jha" },
    { text: "Focus on research and innovation. The faculty from IITs and foreign universities is a plus.", rating: 3.9, author: "Shivani Saxena" },
    { text: "Decent placements in top tech companies. The hostel facilities are very comfortable.", rating: 3.8, author: "Yash Agarwal" },
  ],
  // Shiv Nadar University
  [
    { text: "Excellent interdisciplinary programs and great faculty. Strong focus on research.", rating: 4.2, author: "Tanya Malhotra" },
    { text: "Beautiful campus with good infrastructure. The liberal arts approach is very refreshing.", rating: 4.1, author: "Aditya Chauhan" },
    { text: "Good placement opportunities with emerging companies. The student to faculty ratio is excellent.", rating: 4.0, author: "Nisha Singh" },
  ],
  // Ashoka University
  [
    { text: "Excellent liberal arts education with world class faculty. The campus is stunning.", rating: 4.4, author: "Riya Oberoi" },
    { text: "Great focus on critical thinking and interdisciplinary learning. The peer group is amazing.", rating: 4.3, author: "Kabir Sinha" },
    { text: "High fees but the quality of education is exceptional. Lots of global exchange opportunities.", rating: 4.2, author: "Aarav Mehta" },
  ],
];

const colleges: Omit<College, "courses" | "reviews">[] = [
  {
    id: "iit-bombay",
    name: "IIT Bombay",
    location: "Powai, Mumbai",
    state: "Maharashtra",
    fees: 230000,
    rating: 4.8,
    type: "IIT" as CollegeType,
    established: 1958,
    overview: "Indian Institute of Technology Bombay is a globally renowned institution known for its cutting-edge research, outstanding faculty, and vibrant campus life. Located in Powai, Mumbai, it offers a diverse range of programs and has consistently been ranked among the top engineering institutes in India and Asia.",
    placements: "IIT Bombay has an exceptional placement record with average package exceeding INR 25 LPA. Top recruiters include Google, Microsoft, Amazon, Goldman Sachs, and McKinsey. Over 95% of students get placed every year with international offers from top global firms.",
    nirf_rank: 1,
    total_seats: 1200,
  },
  {
    id: "iit-delhi",
    name: "IIT Delhi",
    location: "Hauz Khas, New Delhi",
    state: "Delhi",
    fees: 235000,
    rating: 4.8,
    type: "IIT" as CollegeType,
    established: 1961,
    overview: "Indian Institute of Technology Delhi is a premier engineering institute with a rich history of academic excellence and innovation. Situated in the heart of Delhi, it offers world-class education and research facilities across engineering, sciences, and humanities.",
    placements: "IIT Delhi achieves outstanding placements with average package around INR 24 LPA. Major recruiters include Microsoft, Amazon, Bain & Company, Boston Consulting Group, and Qualcomm. The institute also has a strong startup ecosystem.",
    nirf_rank: 2,
    total_seats: 1100,
  },
  {
    id: "iit-madras",
    name: "IIT Madras",
    location: "Guindy, Chennai",
    state: "Tamil Nadu",
    fees: 225000,
    rating: 4.7,
    type: "IIT" as CollegeType,
    established: 1959,
    overview: "IIT Madras is a premier institute located in Chennai with a sprawling campus near the Bay of Bengal. It is renowned for its strong research output, excellent faculty, and vibrant student community. The institute has been leading in innovation and entrepreneurship.",
    placements: "IIT Madras has outstanding placements with average package exceeding INR 23 LPA. Top recruiters include Google, Microsoft, Intel, Texas Instruments, and ISRO. The institute has a dedicated incubation cell for startups.",
    nirf_rank: 3,
    total_seats: 1050,
  },
  {
    id: "iit-kanpur",
    name: "IIT Kanpur",
    location: "Kalyanpur, Kanpur",
    state: "Uttar Pradesh",
    fees: 220000,
    rating: 4.6,
    type: "IIT" as CollegeType,
    established: 1959,
    overview: "IIT Kanpur is renowned for its strong computer science program and pioneering research. The institute has a beautiful campus with excellent sports facilities and a vibrant academic environment. It has produced numerous successful entrepreneurs and leaders.",
    placements: "IIT Kanpur achieves excellent placements with average package around INR 22 LPA. Major recruiters include Google, Microsoft, Amazon, Flipkart, and Uber. The institute has strong ties with global universities for research collaborations.",
    nirf_rank: 4,
    total_seats: 1000,
  },
  {
    id: "iit-kharagpur",
    name: "IIT Kharagpur",
    location: "Kharagpur, West Bengal",
    state: "West Bengal",
    fees: 215000,
    rating: 4.6,
    type: "IIT" as CollegeType,
    established: 1951,
    overview: "IIT Kharagpur is the oldest IIT in India with the largest campus. It has a rich legacy of academic excellence and innovation. The institute offers a wide range of programs and has a vibrant research culture with numerous national and international collaborations.",
    placements: "IIT Kharagpur has excellent placements with average package around INR 21 LPA. Top recruiters include Google, Microsoft, Amazon, Goldman Sachs, and Tata Group. The institute has a strong alumni network globally.",
    nirf_rank: 5,
    total_seats: 1150,
  },
  {
    id: "nit-trichy",
    name: "NIT Trichy",
    location: "Thuvakudi, Tiruchirappalli",
    state: "Tamil Nadu",
    fees: 175000,
    type: "NIT" as CollegeType,
    established: 1964,
    overview: "National Institute of Technology Tiruchirappalli is the top-ranked NIT in India. Known for its academic rigor, excellent faculty, and beautiful campus, NIT Trichy offers a world-class engineering education with strong industry connections.",
    placements: "NIT Trichy has outstanding placements among NITs with average package around INR 18 LPA. Major recruiters include Amazon, Microsoft, Intel, Qualcomm, and Saint Gobain. The institute has a dedicated placement cell ensuring high placement rates.",
    nirf_rank: 23,
    total_seats: 950,
    rating: 4.5,
  },
  {
    id: "nit-warangal",
    name: "NIT Warangal",
    location: "Hanamkonda, Warangal",
    state: "Telangana",
    fees: 170000,
    type: "NIT" as CollegeType,
    established: 1959,
    overview: "National Institute of Technology Warangal is one of the oldest and most prestigious NITs. With a heritage campus and a strong focus on research and development, it has consistently been ranked among the top engineering institutions in India.",
    placements: "NIT Warangal achieves excellent placements with average package around INR 17 LPA. Top recruiters include Google, Microsoft, Amazon, Adobe, and Texas Instruments. The institute has a strong track record of placements across all branches.",
    nirf_rank: 27,
    total_seats: 900,
    rating: 4.4,
  },
  {
    id: "nit-surathkal",
    name: "NIT Surathkal",
    location: "Surathkal, Mangalore",
    state: "Karnataka",
    fees: 168000,
    type: "NIT" as CollegeType,
    established: 1960,
    overview: "National Institute of Technology Karnataka Surathkal is located near the Arabian Sea coast. Known for its excellent infrastructure, dedicated faculty, and strong industry partnerships, it offers a superb learning environment.",
    placements: "NIT Surathkal has very good placements with average package around INR 16 LPA. Major recruiters include Amazon, Microsoft, Google, Bosch, and L&T. The institute has a proactive placement cell with strong corporate relations.",
    nirf_rank: 32,
    total_seats: 880,
    rating: 4.4,
  },
  {
    id: "nit-calicut",
    name: "NIT Calicut",
    location: "Kozhikode, Kerala",
    state: "Kerala",
    fees: 165000,
    type: "NIT" as CollegeType,
    established: 1961,
    overview: "National Institute of Technology Calicut is situated on a scenic hilltop campus in Kerala. It offers a serene academic environment with excellent faculty and modern facilities. The institute is known for its strong emphasis on innovation and research.",
    placements: "NIT Calicut achieves solid placements with average package around INR 15 LPA. Top recruiters include Amazon, Microsoft, Infosys, Wipro, and Tata Consultancy Services. The placement cell actively works to bring diverse opportunities.",
    nirf_rank: 38,
    total_seats: 850,
    rating: 4.3,
  },
  {
    id: "iiit-hyderabad",
    name: "IIIT Hyderabad",
    location: "Gachibowli, Hyderabad",
    state: "Telangana",
    fees: 280000,
    type: "IIIT" as CollegeType,
    established: 1998,
    overview: "International Institute of Information Technology Hyderabad is a premier research university known for its strong computer science program. It has a unique curriculum that emphasizes research from the undergraduate level and close industry collaborations.",
    placements: "IIIT Hyderabad has exceptional placements with average package around INR 22 LPA. Top recruiters include Google, Microsoft, Amazon, Facebook, and Microsoft Research. The institute is known for producing top quality research publications.",
    nirf_rank: 65,
    total_seats: 600,
    rating: 4.6,
  },
  {
    id: "iiit-delhi",
    name: "IIIT Delhi",
    location: "Okhla, New Delhi",
    state: "Delhi",
    fees: 260000,
    type: "IIIT" as CollegeType,
    established: 2008,
    overview: "Indraprastha Institute of Information Technology Delhi is a young and dynamic university focused on information technology. It has quickly established itself as a top choice for computer science aspirants with its industry-oriented curriculum and excellent faculty.",
    placements: "IIIT Delhi has outstanding placements with average package around INR 20 LPA. Major recruiters include Google, Microsoft, Amazon, Uber, and MakeMyTrip. The institute has strong industry partnerships ensuring excellent internship opportunities.",
    nirf_rank: 72,
    total_seats: 550,
    rating: 4.5,
  },
  {
    id: "bits-pilani",
    name: "BITS Pilani",
    location: "Pilani, Rajasthan",
    state: "Rajasthan",
    fees: 550000,
    type: "PRIVATE" as CollegeType,
    established: 1964,
    overview: "Birla Institute of Technology and Science Pilani is a premier private engineering institution with a rich heritage. Known for its academic freedom, excellent faculty, and innovative Practice School program, BITS Pilani offers a unique educational experience.",
    placements: "BITS Pilani has outstanding placements with average package around INR 20 LPA. Top recruiters include Google, Microsoft, Amazon, Goldman Sachs, and McKinsey. The Practice School program gives students valuable industry experience.",
    nirf_rank: 25,
    total_seats: 800,
    rating: 4.5,
  },
  {
    id: "vit-vellore",
    name: "VIT Vellore",
    location: "Vellore, Tamil Nadu",
    state: "Tamil Nadu",
    fees: 380000,
    type: "PRIVATE" as CollegeType,
    established: 1984,
    overview: "Vellore Institute of Technology is one of India's largest and most respected private engineering colleges. With world-class infrastructure, a vast alumni network, and strong industry partnerships, VIT offers excellent educational opportunities.",
    placements: "VIT Vellore has very good placements with average package around INR 12 LPA. Major recruiters include Amazon, Microsoft, Cognizant, Infosys, and TCS. The institute has a dedicated placement training program from the first year.",
    nirf_rank: 61,
    total_seats: 4500,
    rating: 4.2,
  },
  {
    id: "manipal-institute-of-technology",
    name: "Manipal Institute of Technology",
    location: "Manipal, Karnataka",
    state: "Karnataka",
    fees: 420000,
    type: "PRIVATE" as CollegeType,
    established: 1957,
    overview: "Manipal Institute of Technology is a premier private engineering college located in the university town of Manipal. Known for its excellent infrastructure, international exposure, and innovative curriculum, MIT offers a holistic educational experience.",
    placements: "MIT Manipal achieves good placements with average package around INR 14 LPA. Top recruiters include Google, Microsoft, Amazon, Deloitte, and KPMG. The institute has strong international collaborations for student exchange programs.",
    nirf_rank: 78,
    total_seats: 2500,
    rating: 4.3,
  },
  {
    id: "srm-chennai",
    name: "SRM Institute of Science and Technology",
    location: "Kattankulathur, Chennai",
    state: "Tamil Nadu",
    fees: 350000,
    type: "PRIVATE" as CollegeType,
    established: 1985,
    overview: "SRM Institute of Science and Technology is one of the largest private universities in India with a modern campus near Chennai. It offers a wide range of engineering programs with strong emphasis on research and industry collaboration.",
    placements: "SRM Chennai has decent placements with average package around INR 8 LPA. Major recruiters include Amazon, Microsoft, Cognizant, Wipro, and TCS. The institute has a robust placement training cell and many multinational recruiters visit annually.",
    nirf_rank: 89,
    total_seats: 5000,
    rating: 3.9,
  },
  {
    id: "thapar-institute",
    name: "Thapar Institute of Engineering and Technology",
    location: "Patiala, Punjab",
    state: "Punjab",
    fees: 370000,
    type: "PRIVATE" as CollegeType,
    established: 1956,
    overview: "Thapar Institute is one of India's oldest and most prestigious private engineering colleges. Located in Patiala, it offers a rigorous academic program with excellent faculty and strong industry ties. The campus combines heritage with modernity.",
    placements: "Thapar Institute has good placements with average package around INR 11 LPA. Top recruiters include Amazon, Microsoft, Intel, L&T, and Saint Gobain. The institute has a strong alumni network and dedicated corporate relations cell.",
    nirf_rank: 82,
    total_seats: 2000,
    rating: 4.1,
  },
  {
    id: "amity-university",
    name: "Amity University",
    location: "Noida, Uttar Pradesh",
    state: "Uttar Pradesh",
    fees: 340000,
    type: "PRIVATE" as CollegeType,
    established: 2003,
    overview: "Amity University is a large private university with a sprawling campus in Noida. Known for its excellent infrastructure, global collaborations, and diverse student community, Amity offers a comprehensive educational experience with a focus on holistic development.",
    placements: "Amity University has good placements with average package around INR 7 LPA. Major recruiters include Amazon, Microsoft, Deloitte, EY, and KPMG. The institute has a strong placement cell with extensive corporate training programs.",
    nirf_rank: 35,
    total_seats: 6000,
    rating: 3.8,
  },
  {
    id: "bennett-university",
    name: "Bennett University",
    location: "Greater Noida, Uttar Pradesh",
    state: "Uttar Pradesh",
    fees: 400000,
    type: "PRIVATE" as CollegeType,
    established: 2016,
    overview: "Bennett University is a modern private university established by the Times Group. With state-of-the-art infrastructure, industry-driven curriculum, and strong corporate connections, Bennett has quickly emerged as a promising engineering destination.",
    placements: "Bennett University has good placements with average package around INR 10 LPA. Top recruiters include Microsoft, Amazon, IBM, Deloitte, and Adobe. The university benefits from the Times Group's extensive industry network.",
    nirf_rank: 110,
    total_seats: 1500,
    rating: 4.0,
  },
  {
    id: "shiv-nadar-university",
    name: "Shiv Nadar University",
    location: "Dadri, Uttar Pradesh",
    state: "Uttar Pradesh",
    fees: 410000,
    type: "PRIVATE" as CollegeType,
    established: 2011,
    overview: "Shiv Nadar University is a private research university offering interdisciplinary programs. With world-class faculty, excellent research facilities, and a beautiful campus, it provides a holistic education that emphasizes critical thinking and innovation.",
    placements: "Shiv Nadar University achieves good placements with average package around INR 12 LPA. Major recruiters include Microsoft, Amazon, Deloitte, EY, and PwC. The university focuses on quality placements over quantity.",
    nirf_rank: 95,
    total_seats: 800,
    rating: 4.2,
  },
  {
    id: "ashoka-university",
    name: "Ashoka University",
    location: "Sonipat, Haryana",
    state: "Haryana",
    fees: 800000,
    type: "PRIVATE" as CollegeType,
    established: 2014,
    overview: "Ashoka University is India's premier liberal arts university with a world-class faculty and a stunning campus. It offers an interdisciplinary education modeled on the best global liberal arts colleges, emphasizing critical thinking, writing, and holistic learning.",
    placements: "Ashoka University has strong placement outcomes with average package around INR 15 LPA. Top recruiters include McKinsey, BCG, Goldman Sachs, Google, and Amazon. The university has outstanding graduate school placements worldwide.",
    nirf_rank: 120,
    total_seats: 700,
    rating: 4.4,
  },
];

function buildCollege(index: number): College {
  const base = colleges[index];
  let courseFees: number[];
  let cType: CollegeType;

  switch (base.type) {
    case "IIT":
      courseFees = iitFees;
      break;
    case "NIT":
      courseFees = nitFees;
      break;
    case "IIIT":
      courseFees = iiitFees;
      break;
    case "PRIVATE": {
      const map: Record<string, number[]> = {
        "bits-pilani": bitsFees,
        "vit-vellore": vitFees,
        "manipal-institute-of-technology": manipalFees,
        "srm-chennai": srmFees,
        "thapar-institute": thaparFees,
        "amity-university": amityFees,
        "bennett-university": bennettFees,
        "shiv-nadar-university": shivNadarFees,
      };
      courseFees = map[base.id] || [400000, 380000, 370000];
      break;
    }
    default:
      courseFees = deemedFees;
  }

  return {
    ...base,
    courses: makeCourses(iitCourses, courseNames, courseFees),
    reviews: reviewsData[index].map((r, i) => ({
      id: `${base.id}-review-${i + 1}`,
      ...r,
    })),
  };
}

export const COLLEGES: College[] = colleges.map((_, i) => buildCollege(i));

export interface PredictorEntry {
  collegeId: string;
  collegeName: string;
  type: CollegeType;
  courseName: string;
  exam: "JEE_MAIN" | "JEE_ADVANCED";
  closingRanks: Record<"GENERAL" | "OBC" | "SC" | "ST", number>;
}

export const PREDICTOR_DATA: PredictorEntry[] = [
  // IITs - JEE Advanced ranks
  { collegeId: "iit-bombay", collegeName: "IIT Bombay", type: "IIT", courseName: "B.Tech Computer Science & Engineering", exam: "JEE_ADVANCED", closingRanks: { GENERAL: 120, OBC: 65, SC: 18, ST: 8 } },
  { collegeId: "iit-bombay", collegeName: "IIT Bombay", type: "IIT", courseName: "B.Tech Electronics & Communication Engineering", exam: "JEE_ADVANCED", closingRanks: { GENERAL: 400, OBC: 200, SC: 50, ST: 20 } },
  { collegeId: "iit-bombay", collegeName: "IIT Bombay", type: "IIT", courseName: "B.Tech Mechanical Engineering", exam: "JEE_ADVANCED", closingRanks: { GENERAL: 1800, OBC: 900, SC: 200, ST: 80 } },
  { collegeId: "iit-delhi", collegeName: "IIT Delhi", type: "IIT", courseName: "B.Tech Computer Science & Engineering", exam: "JEE_ADVANCED", closingRanks: { GENERAL: 140, OBC: 75, SC: 20, ST: 10 } },
  { collegeId: "iit-delhi", collegeName: "IIT Delhi", type: "IIT", courseName: "B.Tech Electronics & Communication Engineering", exam: "JEE_ADVANCED", closingRanks: { GENERAL: 450, OBC: 220, SC: 55, ST: 25 } },
  { collegeId: "iit-delhi", collegeName: "IIT Delhi", type: "IIT", courseName: "B.Tech Mechanical Engineering", exam: "JEE_ADVANCED", closingRanks: { GENERAL: 2000, OBC: 950, SC: 220, ST: 90 } },
  { collegeId: "iit-madras", collegeName: "IIT Madras", type: "IIT", courseName: "B.Tech Computer Science & Engineering", exam: "JEE_ADVANCED", closingRanks: { GENERAL: 180, OBC: 90, SC: 25, ST: 12 } },
  { collegeId: "iit-madras", collegeName: "IIT Madras", type: "IIT", courseName: "B.Tech Electronics & Communication Engineering", exam: "JEE_ADVANCED", closingRanks: { GENERAL: 550, OBC: 280, SC: 70, ST: 30 } },
  { collegeId: "iit-madras", collegeName: "IIT Madras", type: "IIT", courseName: "B.Tech Mechanical Engineering", exam: "JEE_ADVANCED", closingRanks: { GENERAL: 2500, OBC: 1200, SC: 300, ST: 120 } },
  { collegeId: "iit-kanpur", collegeName: "IIT Kanpur", type: "IIT", courseName: "B.Tech Computer Science & Engineering", exam: "JEE_ADVANCED", closingRanks: { GENERAL: 250, OBC: 120, SC: 35, ST: 15 } },
  { collegeId: "iit-kanpur", collegeName: "IIT Kanpur", type: "IIT", courseName: "B.Tech Electronics & Communication Engineering", exam: "JEE_ADVANCED", closingRanks: { GENERAL: 700, OBC: 350, SC: 90, ST: 40 } },
  { collegeId: "iit-kanpur", collegeName: "IIT Kanpur", type: "IIT", courseName: "B.Tech Mechanical Engineering", exam: "JEE_ADVANCED", closingRanks: { GENERAL: 3000, OBC: 1400, SC: 400, ST: 150 } },
  { collegeId: "iit-kharagpur", collegeName: "IIT Kharagpur", type: "IIT", courseName: "B.Tech Computer Science & Engineering", exam: "JEE_ADVANCED", closingRanks: { GENERAL: 350, OBC: 160, SC: 45, ST: 20 } },
  { collegeId: "iit-kharagpur", collegeName: "IIT Kharagpur", type: "IIT", courseName: "B.Tech Electronics & Communication Engineering", exam: "JEE_ADVANCED", closingRanks: { GENERAL: 900, OBC: 450, SC: 120, ST: 50 } },
  { collegeId: "iit-kharagpur", collegeName: "IIT Kharagpur", type: "IIT", courseName: "B.Tech Mechanical Engineering", exam: "JEE_ADVANCED", closingRanks: { GENERAL: 3500, OBC: 1700, SC: 450, ST: 180 } },
  // NITs - JEE Main ranks
  { collegeId: "nit-trichy", collegeName: "NIT Trichy", type: "NIT", courseName: "B.Tech Computer Science & Engineering", exam: "JEE_MAIN", closingRanks: { GENERAL: 1200, OBC: 600, SC: 150, ST: 60 } },
  { collegeId: "nit-trichy", collegeName: "NIT Trichy", type: "NIT", courseName: "B.Tech Electronics & Communication Engineering", exam: "JEE_MAIN", closingRanks: { GENERAL: 3500, OBC: 1700, SC: 400, ST: 180 } },
  { collegeId: "nit-trichy", collegeName: "NIT Trichy", type: "NIT", courseName: "B.Tech Mechanical Engineering", exam: "JEE_MAIN", closingRanks: { GENERAL: 8000, OBC: 4000, SC: 1000, ST: 400 } },
  { collegeId: "nit-warangal", collegeName: "NIT Warangal", type: "NIT", courseName: "B.Tech Computer Science & Engineering", exam: "JEE_MAIN", closingRanks: { GENERAL: 1500, OBC: 750, SC: 180, ST: 80 } },
  { collegeId: "nit-warangal", collegeName: "NIT Warangal", type: "NIT", courseName: "B.Tech Electronics & Communication Engineering", exam: "JEE_MAIN", closingRanks: { GENERAL: 4000, OBC: 2000, SC: 500, ST: 220 } },
  { collegeId: "nit-warangal", collegeName: "NIT Warangal", type: "NIT", courseName: "B.Tech Mechanical Engineering", exam: "JEE_MAIN", closingRanks: { GENERAL: 9000, OBC: 4500, SC: 1100, ST: 450 } },
  { collegeId: "nit-surathkal", collegeName: "NIT Surathkal", type: "NIT", courseName: "B.Tech Computer Science & Engineering", exam: "JEE_MAIN", closingRanks: { GENERAL: 1800, OBC: 900, SC: 220, ST: 90 } },
  { collegeId: "nit-surathkal", collegeName: "NIT Surathkal", type: "NIT", courseName: "B.Tech Electronics & Communication Engineering", exam: "JEE_MAIN", closingRanks: { GENERAL: 5000, OBC: 2500, SC: 600, ST: 260 } },
  { collegeId: "nit-surathkal", collegeName: "NIT Surathkal", type: "NIT", courseName: "B.Tech Mechanical Engineering", exam: "JEE_MAIN", closingRanks: { GENERAL: 11000, OBC: 5500, SC: 1400, ST: 550 } },
  { collegeId: "nit-calicut", collegeName: "NIT Calicut", type: "NIT", courseName: "B.Tech Computer Science & Engineering", exam: "JEE_MAIN", closingRanks: { GENERAL: 2500, OBC: 1200, SC: 300, ST: 130 } },
  { collegeId: "nit-calicut", collegeName: "NIT Calicut", type: "NIT", courseName: "B.Tech Electronics & Communication Engineering", exam: "JEE_MAIN", closingRanks: { GENERAL: 6000, OBC: 3000, SC: 750, ST: 320 } },
  { collegeId: "nit-calicut", collegeName: "NIT Calicut", type: "NIT", courseName: "B.Tech Mechanical Engineering", exam: "JEE_MAIN", closingRanks: { GENERAL: 13000, OBC: 6500, SC: 1600, ST: 650 } },
  // IIITs - JEE Main ranks
  { collegeId: "iiit-hyderabad", collegeName: "IIIT Hyderabad", type: "IIIT", courseName: "B.Tech Computer Science & Engineering", exam: "JEE_MAIN", closingRanks: { GENERAL: 3500, OBC: 1700, SC: 450, ST: 200 } },
  { collegeId: "iiit-hyderabad", collegeName: "IIIT Hyderabad", type: "IIIT", courseName: "B.Tech Electronics & Communication Engineering", exam: "JEE_MAIN", closingRanks: { GENERAL: 8000, OBC: 4000, SC: 1000, ST: 450 } },
  { collegeId: "iiit-hyderabad", collegeName: "IIIT Hyderabad", type: "IIIT", courseName: "B.Tech Mechanical Engineering", exam: "JEE_MAIN", closingRanks: { GENERAL: 15000, OBC: 7500, SC: 1800, ST: 800 } },
  { collegeId: "iiit-delhi", collegeName: "IIIT Delhi", type: "IIIT", courseName: "B.Tech Computer Science & Engineering", exam: "JEE_MAIN", closingRanks: { GENERAL: 4500, OBC: 2200, SC: 550, ST: 250 } },
  { collegeId: "iiit-delhi", collegeName: "IIIT Delhi", type: "IIIT", courseName: "B.Tech Electronics & Communication Engineering", exam: "JEE_MAIN", closingRanks: { GENERAL: 10000, OBC: 5000, SC: 1300, ST: 550 } },
  { collegeId: "iiit-delhi", collegeName: "IIIT Delhi", type: "IIIT", courseName: "B.Tech Mechanical Engineering", exam: "JEE_MAIN", closingRanks: { GENERAL: 18000, OBC: 9000, SC: 2200, ST: 950 } },
  // Private colleges - JEE Main ranks
  { collegeId: "bits-pilani", collegeName: "BITS Pilani", type: "PRIVATE", courseName: "B.Tech Computer Science & Engineering", exam: "JEE_MAIN", closingRanks: { GENERAL: 6000, OBC: 3000, SC: 800, ST: 350 } },
  { collegeId: "bits-pilani", collegeName: "BITS Pilani", type: "PRIVATE", courseName: "B.Tech Electronics & Communication Engineering", exam: "JEE_MAIN", closingRanks: { GENERAL: 12000, OBC: 6000, SC: 1500, ST: 650 } },
  { collegeId: "bits-pilani", collegeName: "BITS Pilani", type: "PRIVATE", courseName: "B.Tech Mechanical Engineering", exam: "JEE_MAIN", closingRanks: { GENERAL: 22000, OBC: 11000, SC: 2800, ST: 1200 } },
  { collegeId: "vit-vellore", collegeName: "VIT Vellore", type: "PRIVATE", courseName: "B.Tech Computer Science & Engineering", exam: "JEE_MAIN", closingRanks: { GENERAL: 25000, OBC: 13000, SC: 3500, ST: 1500 } },
  { collegeId: "vit-vellore", collegeName: "VIT Vellore", type: "PRIVATE", courseName: "B.Tech Electronics & Communication Engineering", exam: "JEE_MAIN", closingRanks: { GENERAL: 40000, OBC: 20000, SC: 5000, ST: 2200 } },
  { collegeId: "vit-vellore", collegeName: "VIT Vellore", type: "PRIVATE", courseName: "B.Tech Mechanical Engineering", exam: "JEE_MAIN", closingRanks: { GENERAL: 60000, OBC: 30000, SC: 7500, ST: 3200 } },
  { collegeId: "manipal-institute-of-technology", collegeName: "Manipal Institute of Technology", type: "PRIVATE", courseName: "B.Tech Computer Science & Engineering", exam: "JEE_MAIN", closingRanks: { GENERAL: 35000, OBC: 18000, SC: 4500, ST: 2000 } },
  { collegeId: "manipal-institute-of-technology", collegeName: "Manipal Institute of Technology", type: "PRIVATE", courseName: "B.Tech Electronics & Communication Engineering", exam: "JEE_MAIN", closingRanks: { GENERAL: 55000, OBC: 28000, SC: 7000, ST: 3000 } },
  { collegeId: "manipal-institute-of-technology", collegeName: "Manipal Institute of Technology", type: "PRIVATE", courseName: "B.Tech Mechanical Engineering", exam: "JEE_MAIN", closingRanks: { GENERAL: 75000, OBC: 38000, SC: 9500, ST: 4000 } },
  { collegeId: "srm-chennai", collegeName: "SRM Institute of Science and Technology", type: "PRIVATE", courseName: "B.Tech Computer Science & Engineering", exam: "JEE_MAIN", closingRanks: { GENERAL: 45000, OBC: 23000, SC: 5800, ST: 2500 } },
  { collegeId: "srm-chennai", collegeName: "SRM Institute of Science and Technology", type: "PRIVATE", courseName: "B.Tech Electronics & Communication Engineering", exam: "JEE_MAIN", closingRanks: { GENERAL: 70000, OBC: 35000, SC: 8800, ST: 3800 } },
  { collegeId: "srm-chennai", collegeName: "SRM Institute of Science and Technology", type: "PRIVATE", courseName: "B.Tech Mechanical Engineering", exam: "JEE_MAIN", closingRanks: { GENERAL: 95000, OBC: 48000, SC: 12000, ST: 5000 } },
  { collegeId: "thapar-institute", collegeName: "Thapar Institute of Engineering and Technology", type: "PRIVATE", courseName: "B.Tech Computer Science & Engineering", exam: "JEE_MAIN", closingRanks: { GENERAL: 30000, OBC: 15000, SC: 3800, ST: 1600 } },
  { collegeId: "thapar-institute", collegeName: "Thapar Institute of Engineering and Technology", type: "PRIVATE", courseName: "B.Tech Electronics & Communication Engineering", exam: "JEE_MAIN", closingRanks: { GENERAL: 50000, OBC: 25000, SC: 6200, ST: 2600 } },
  { collegeId: "thapar-institute", collegeName: "Thapar Institute of Engineering and Technology", type: "PRIVATE", courseName: "B.Tech Mechanical Engineering", exam: "JEE_MAIN", closingRanks: { GENERAL: 70000, OBC: 35000, SC: 8800, ST: 3800 } },
  { collegeId: "amity-university", collegeName: "Amity University", type: "PRIVATE", courseName: "B.Tech Computer Science & Engineering", exam: "JEE_MAIN", closingRanks: { GENERAL: 80000, OBC: 40000, SC: 10000, ST: 4500 } },
  { collegeId: "amity-university", collegeName: "Amity University", type: "PRIVATE", courseName: "B.Tech Electronics & Communication Engineering", exam: "JEE_MAIN", closingRanks: { GENERAL: 100000, OBC: 50000, SC: 13000, ST: 5500 } },
  { collegeId: "amity-university", collegeName: "Amity University", type: "PRIVATE", courseName: "B.Tech Mechanical Engineering", exam: "JEE_MAIN", closingRanks: { GENERAL: 120000, OBC: 60000, SC: 15000, ST: 6500 } },
  { collegeId: "bennett-university", collegeName: "Bennett University", type: "PRIVATE", courseName: "B.Tech Computer Science & Engineering", exam: "JEE_MAIN", closingRanks: { GENERAL: 55000, OBC: 28000, SC: 7000, ST: 3000 } },
  { collegeId: "bennett-university", collegeName: "Bennett University", type: "PRIVATE", courseName: "B.Tech Electronics & Communication Engineering", exam: "JEE_MAIN", closingRanks: { GENERAL: 85000, OBC: 42000, SC: 10500, ST: 4500 } },
  { collegeId: "bennett-university", collegeName: "Bennett University", type: "PRIVATE", courseName: "B.Tech Mechanical Engineering", exam: "JEE_MAIN", closingRanks: { GENERAL: 110000, OBC: 55000, SC: 14000, ST: 6000 } },
  { collegeId: "shiv-nadar-university", collegeName: "Shiv Nadar University", type: "PRIVATE", courseName: "B.Tech Computer Science & Engineering", exam: "JEE_MAIN", closingRanks: { GENERAL: 50000, OBC: 25000, SC: 6500, ST: 2800 } },
  { collegeId: "shiv-nadar-university", collegeName: "Shiv Nadar University", type: "PRIVATE", courseName: "B.Tech Electronics & Communication Engineering", exam: "JEE_MAIN", closingRanks: { GENERAL: 75000, OBC: 38000, SC: 9500, ST: 4000 } },
  { collegeId: "shiv-nadar-university", collegeName: "Shiv Nadar University", type: "PRIVATE", courseName: "B.Tech Mechanical Engineering", exam: "JEE_MAIN", closingRanks: { GENERAL: 100000, OBC: 50000, SC: 13000, ST: 5500 } },
  { collegeId: "ashoka-university", collegeName: "Ashoka University", type: "PRIVATE", courseName: "B.Tech Computer Science & Engineering", exam: "JEE_MAIN", closingRanks: { GENERAL: 65000, OBC: 32000, SC: 8000, ST: 3500 } },
  { collegeId: "ashoka-university", collegeName: "Ashoka University", type: "PRIVATE", courseName: "B.Tech Electronics & Communication Engineering", exam: "JEE_MAIN", closingRanks: { GENERAL: 95000, OBC: 48000, SC: 12000, ST: 5000 } },
  { collegeId: "ashoka-university", collegeName: "Ashoka University", type: "PRIVATE", courseName: "B.Tech Mechanical Engineering", exam: "JEE_MAIN", closingRanks: { GENERAL: 125000, OBC: 62000, SC: 16000, ST: 7000 } },
];
