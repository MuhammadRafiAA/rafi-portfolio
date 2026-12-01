const certificatePath = (name: string) => `/images/certifications/${name}`;

export const certifications = [
  {
    title: 'Project Management: Creating WBS',
    source: 'Coursera',
    images: [certificatePath('Muhammad Rafi Athallah Aziz - Coursera - Project Management creating WBS.jpg')]
  },
  {
    title: 'Data Science Microsoft Fabric',
    source: 'Dicoding',
    images: [1, 2, 3].map((page) => certificatePath(`Muhammad Rafi Athallah Aziz - Data science Microsoft Fabric Dicoding - Page ${page}.jpg`))
  },
  {
    title: 'English Proficiency Test',
    source: 'Certificate image',
    images: [certificatePath('Muhammad Rafi Athallah Aziz - English Proficiency Test.jpg')]
  },
  {
    title: 'Generative AI with Microsoft Azure',
    source: 'Dicoding',
    images: [1, 2, 3].map((page) => certificatePath(`Muhammad Rafi Athallah Aziz - Gen Ai Microsoft Azure Dicoding - Page ${page}.jpg`))
  },
  {
    title: 'Certificate Programme in Public Procurement (CPPP)',
    source: 'LKPP',
    images: [1, 2].map((page) => certificatePath(`Muhammad Rafi Athallah Aziz - LKPP CPPP - Page ${page}.jpg`))
  },
  {
    title: 'Magang Pertamina',
    source: 'Certificate image',
    images: [certificatePath('Muhammad Rafi Athallah Aziz - Magang Pertamina.jpg')]
  },
  {
    title: 'Prompt Engineering',
    source: 'Dicoding',
    images: [1, 2].map((page) => certificatePath(`Muhammad Rafi Athallah Aziz - Prompt Engineering Dicoding - Page ${page}.jpg`))
  },
  {
    title: 'The Complete Full-Stack Web Development Bootcamp',
    source: 'Udemy',
    images: [certificatePath('Muhammad Rafi Athallah Aziz - The complete Full-Stack Web Development Bootcamp Udemy.jpg')]
  }
];
