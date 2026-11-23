export const profile = {
  name: 'AKASH K',
  role: 'FULL STACK DEVELOPER',
  subtitle: 'AI / ML ENTHUSIAST',
  intro:
    'I build intelligent, scalable and engaging digital experiences using modern web technologies and AI.',
  about:
    'I am a B.Tech Information Technology student and Full Stack Developer interested in building modern web applications and exploring AI/ML technologies.',
  focus: ['Full Stack Development', 'Artificial Intelligence', 'Machine Learning', 'Modern Web Technologies', 'Practical Software'],

  education: {
    degree: 'B.Tech Information Technology',
    college: 'Hindusthan College of Engineering and Technology',
    cgpa: '8.9',
    sslc: { school: '10th Government High School', percentage: '78%' },
    hsc: { school: 'Little Flower Matric Hr. Sec. School', percentage: '95%' },
  },

  experience: {
    role: 'Full Stack Web Development Intern',
    company: 'Learnflu',
    duration: '3 Months',
  },

  certification: {
    title: 'Full Stack Web Development Intern Certificate',
  },

  social: {
    github: 'https://github.com/AkashUsumaki',
    linkedin: 'https://www.linkedin.com/in/akashkasiit',
    instagram: 'https://www.instagram.com/_mr_._unique_01/',
    email: 'mailto:akashan54321@gmail.com',
  },

  // Replace /resume.pdf in the public/ folder with the real file — no code change needed.
  resume: '/resume.pdf',
};

export type Profile = typeof profile;
