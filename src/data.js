// ====== EDIT DATA DI SINI ======
export const CONFIG = {
  name: 'Februwati Silalahi',
  email: 'februwati13@gmail.com',
  whatsapp: '6282267879212',
  whatsappLabel: '0822-6787-9212',
  cvUrl: 'https://drive.google.com/file/d/1c1xrmjwzo0w_CNW2kTY12P8A-WtCKGJO/view?usp=drive_link',        // link PDF CV (Google Drive / file di /public/cv.pdf -> './cv.pdf')
  linkedin: 'https://www.linkedin.com/in/februwatisilalahi/',     // https://www.linkedin.com/in/...
  github: 'https://github.com/Februuuuuu',       // https://github.com/...
  figma: 'https://www.figma.com/design/QQltCZZLYH2HPFPFrKI3fU',
  apiUrl: 'https://Februwati.com',       // URL PHP, contoh: https://domainmu.com/contact.php  (kosong = pakai mailto)
}

export const NAV = [
  ['home', 'Home'], ['about', 'About'], ['skills', 'Skills'], ['projects', 'Projects'],
  ['experience', 'Experience'], ['certificates', 'Certificates'], ['contact', 'Contact'],
]

export const SKILLS = [
  { c: 'pk', t: 'UI/UX Design', d: 'Figma, Canva, high-fidelity prototypes, user flows' },
  { c: 'lv', t: 'Quality Assurance', d: 'Manual Testing, Test Case Design, Test Execution, Bug Reporting, REST API Testing, Katalon Studio, Selenium, Appium' },
  { c: 'lm', t: 'Data & Tools', d: 'Data Analysis, Python, Microsoft Excel, Microsoft Word' },
  { c: 'bl', t: 'Interpersonal', d: 'Problem Solving, Teamwork & Collaboration, Communication' },
]

// links: tambahkan banyak link pekerjaan per proyek -> { label: 'Prototype Figma', url: 'https://...' }
export const PROJECTS = [
  { c: 'pk', t: 'Website Café & Resto Quality Time', s: 'Final Project 1', links: [],
    l: ['Led the interface design in Figma: high-fidelity prototypes and user flows', 'Managed and analyzed product data', 'Tested website functionality and identified bugs'] },
  { c: 'lv', t: 'Caldera Resto and Pool', s: 'Final Project 2 · Web and mobile information system', links: [],
    l: ['Data Analysis, Automation and Black Box Testing', 'Developed detailed test cases', 'Mapped business processes (BPMN), DFD, and ERD'] },
]

export const EXPERIENCE = [
  { c: 'pk', t: 'Member, Department of Religion and Social Affairs', d: 'Student Executive Board (BEM) IT Del' },
  { c: 'lv', t: 'Examination Supervisor', d: 'ESC Olympiad at IT Del' },
]

// image: opsional, taruh gambar di /public lalu isi './namafile.jpg'
export const CERTS = [
  { c: 'pk', t: 'AWS Certified AI Practitioner', d: 'Amazon Web Services · November 2026', image: './photo1.jpg', link: 'https://drive.google.com/file/d/1DuTpgj_iznwftwk8XvkGRFYSWUOrq1tw/view?usp=drive_link' },
  { c: 'lv', t: 'OCI AI Foundations Associate', d: 'Oracle · September 2026', image: './photo2.jpg', link: 'https://drive.google.com/file/d/1TifxDn1dGClfVz8Fd5glXyuDuPhUJHRS/view?usp=drive_link' },
  { c: 'lm', t: 'Python Course', d: 'Kaggle · December 2026', image: './photo3.jpg', link: 'https://drive.google.com/file/d/1Q5c3EoIvZCC5ILmWurEAX3DOyAN8hZj7/view?usp=drive_link' },
  { c: 'bl', t: 'REST API Testing', d: 'Science Of Apps · December 2026', image: './photo4.jpg', link: 'https://drive.google.com/file/d/1aCclb7CB7DvoQSdPcjxOJd6vJWloTvpG/view?usp=drive_link' },
]
