import robotics from '../assets/robotics.asset.json';
import programming from '../assets/programming.asset.json';
import advanced from '../assets/advanced.asset.json';
export const registrationUrl = 'https://forms.gle/eMphbttGnhVBxNRY7';
export const portalUrl = 'https://learnova.sparkacademy.lk/';
export const whatsappUrl = 'https://wa.me/94711542734';
export const academyLocations = ['Apex, Matara', 'Sathra, Tangalle'];
export const categories = ['All Courses', 'Robotics', 'Programming', 'STEM', 'Mathematics'];
export const courses = [
 {slug:'kids-robotics',title:'Kids Robotics',category:'Robotics',level:'Beginner',description:'Little builders. Big possibilities. Discover electronics, coding and the joy of bringing your first robot to life.',image:robotics.url,fee:'LKR 18,000',duration:'Schedule on inquiry',status:'Enquire to join',published:true,modules:['Circuits, electronics & microcontrollers','Scratch & Arduino IDE programming','LEDs, motors & sensors','Build an obstacle-avoiding robot','Final robotics competition'],prerequisite:'No prior experience needed.'},
 {slug:'kids-programming',title:'Kids Programming',category:'Programming',level:'Beginner',description:'Turn imagination into interactive stories, animations and games. A creative first step into the world of code.',image:programming.url,fee:'LKR 18,000',duration:'Schedule on inquiry',status:'Enquire to join',published:true,modules:['Getting started with Scratch','Animations, stories & games','Loops, conditions & variables','Advanced Scratch & introduction to Python','Final project & presentation'],prerequisite:'Beginner-friendly; no prior coding experience needed.'},
 {slug:'advanced-robotics',title:'Advanced Robotics',category:'Robotics',level:'Advanced',description:'Go beyond the basics with microcontrollers, smart systems and engineering projects that solve real-world problems.',image:advanced.url,fee:'LKR 20,000',duration:'12 weeks',status:'Enquire to join',published:true,modules:['Arduino, ESP32 & the Internet of Things','Motor control, sensors & communication protocols','PCB design with EasyEDA','3D modeling with Fusion 360 or SolidWorks','Automation & advanced robotics projects','Line-following robot competition'],prerequisite:'Some prior robotics knowledge is recommended.'},
 {slug:'advanced-programming',title:'Advanced Programming',category:'Programming',level:'Advanced',description:'Explore programming logic, algorithms, web design, databases and application development with HTML, CSS, JavaScript and SQL.',image:programming.url,fee:'Not yet announced',duration:'Not yet announced',status:'Coming soon',published:false,modules:['Detailed syllabus to be announced'],prerequisite:'Prerequisites to be confirmed.'},
 {slug:'intermediate-robotics',title:'Intermediate Robotics',category:'Robotics',level:'Intermediate',description:'A proposed pathway into microcontrollers, embedded programming, motor control and more advanced robotics projects.',image:advanced.url,fee:'Not yet announced',duration:'Not yet announced',status:'Programme in planning',published:false,modules:['Programme details pending confirmation'],prerequisite:'Prerequisites to be confirmed.'},
 {slug:'stem-education',title:'STEM Education Programme',category:'STEM',level:'Exploration',description:'A proposed hands-on exploration of science, technology, engineering and mathematics through experiments and creative projects.',image:robotics.url,fee:'Not yet announced',duration:'Not yet announced',status:'Programme in planning',published:false,modules:['Programme details pending confirmation'],prerequisite:'Eligibility to be confirmed.'},
 {slug:'mathematics-olympiad',title:'Mathematics Olympiad Training',category:'Mathematics',level:'Problem solving',description:'A proposed programme for mathematical reasoning, logical thinking and competitive problem-solving.',image:programming.url,fee:'Not yet announced',duration:'Not yet announced',status:'Programme in planning',published:false,modules:['Programme details pending confirmation'],prerequisite:'Eligibility to be confirmed.'},
];
export type Course = typeof courses[number];
export function filterCourses(category: string, activeOnly = false) { return courses.filter(c => (!activeOnly || c.published) && (category === 'All Courses' || c.category === category)); }
export const faqs = [
  [
    'Do I need any prior experience to join?',
    'Not at all! We have courses for beginners, kids, and advanced learners. Our Kids Robotics and Programming courses are beginner-friendly, and our Advanced Robotics course is designed for those with some prior knowledge.',
  ],
  [
    'Do I need to buy a robotics kit?',
    'We provide all necessary kits during the course. If your child wishes to continue practicing at home, we can recommend affordable kits.',
  ],
  [
    'Will I get a certificate?',
    'Yes! Upon completing the course and final project, you’ll receive a Spark Academy Certificate of Completion.',
  ],
  [
    'Are there any competitions or exhibitions?',
    'Yes! We host internal competitions and prepare students for national and international robotics challenges.',
  ],
  [
    'Will my academic work clash with the course schedule?',
    'No. Our classes are scheduled on Weekends to ensure they do not interfere with regular school or academic commitments.',
  ],
];
export function pageHead(title:string,description:string) { return {meta:[{title:`${title} | Spark Academy`},{name:'description',content:description},{property:'og:title',content:`${title} | Spark Academy`},{property:'og:description',content:description},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}; }
