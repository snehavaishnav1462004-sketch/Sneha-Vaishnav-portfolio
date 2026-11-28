/* =====================================================
   SIRF YEH FILE EDIT KARNI HAI
   - Quotes " " ke andar apni details likhein.
   - Comma , aur brackets [ ] { } mat hatayein.
   - Photo / marksheet / certificate ki file isi jagah upload karein
     jahan index.html hai. File ka naam BILKUL same likhein
     (capital/small letters ka bhi farak padta hai).
   - Koi cheez nahi chahiye to usko "" (khali) chhod dein.
   ===================================================== */
const PORTFOLIO = {
  name: "Sneha Vaishnav",
  roles: ["MBA Student", "Aspiring HR Professional", "Finance Enthusiast", "Job Seeker"],
  intro: "MBA 1st year student looking for opportunities in Human Resources and Finance.",
  photo: "photo.jpg",
  resume: "",               // jaise "resume.pdf"

  about: "I am an MBA first year student and completed my BBA in 2026. I want to build my career in Human Resources and Finance. I am hardworking, adaptable and a quick learner who enjoys teamwork, presentations and public speaking. I have taken part in college anchoring, stage activities and group presentations.",

  // Sabse nayi padhai sabse upar
  education: [
    { course: "MBA (1st Year)", school: "Maharshi Dayanand University", year: "2026 - Present", score: "Pursuing" },
    { course: "BBA", school: "Rawal Institution of Management, Maharshi Dayanand University", year: "2023 - 2026", score: "66.61% (2531/3800)" },
    { course: "Class 12th", school: "Rawal Convent School, CBSE", year: "2023", score: "70%" },
    { course: "Class 10th", school: "Rawal Convent School, CBSE", year: "", score: "65%" }
  ],

  // file: image (.jpg .png) ya .pdf
  marksheets: [
    { title: "BBA 1st Semester", detail: "MDU Rohtak, 336/600 marks", file: "marksheet-bba-sem1.jpg" },
    { title: "BBA 2nd Semester", detail: "MDU Rohtak, 394/600 marks", file: "marksheet-bba-sem2.jpg" },
    { title: "BBA 3rd Semester", detail: "MDU Rohtak, 393/600 marks", file: "marksheet-bba-sem3.jpg" },
    { title: "BBA 4th Semester", detail: "MDU Rohtak, 430/600 marks", file: "marksheet-bba-sem4.jpg" },
    { title: "BBA 5th Semester", detail: "MDU Rohtak, 481/700 marks", file: "marksheet-bba-sem5.jpg" },
    { title: "BBA 6th Semester", detail: "MDU Rohtak, 497/700 marks", file: "marksheet-bba-sem6.jpg" },
    { title: "Class 12th Marksheet", detail: "CBSE, 2023", file: "marksheet-12.jpg" }
  ],

  // Certificate jodne ke liye [ ] ke andar aisi line likhein:
  // { title: "Certificate ka naam", detail: "Institute, Year", file: "certificate-1.jpg" },
  certificates: [
  ],

  skills: ["MS Excel", "VLOOKUP and HLOOKUP", "Excel Formulas", "Conditional Formatting", "MS Word", "MS PowerPoint", "Communication", "Teamwork", "Presentation", "Public Speaking", "Anchoring", "Time Management"],
  languages: ["Hindi", "English"],

  contact: {
    email: "snehavaishnav1462004@gmail.com",
    phone: "",
    location: "Faridabad and Palwal, Haryana",
    github: "",             // poora link, https:// ke saath
    linkedin: "https://www.linkedin.com/in/sneha-vaishnav-43aa94414"
  }
};
