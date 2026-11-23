export interface EducationStage {
  id: string;
  level: string;
  institution: string;
  score: string;
  scoreLabel: string;
  type: 'school' | 'college';
  current?: boolean;
}

export const education: EducationStage[] = [
  {
    id: 'sslc',
    level: '10th / SSLC',
    institution: 'Government High School',
    score: '78%',
    scoreLabel: 'Score',
    type: 'school',
  },
  {
    id: 'hsc',
    level: '12th / HSC',
    institution: 'Little Flower Matric Hr. Sec. School',
    score: '95%',
    scoreLabel: 'Score',
    type: 'school',
  },
  {
    id: 'btech',
    level: 'B.Tech Information Technology',
    institution: 'Hindusthan College of Engineering and Technology',
    score: '8.9',
    scoreLabel: 'CGPA',
    type: 'college',
    current: true,
  },
];
