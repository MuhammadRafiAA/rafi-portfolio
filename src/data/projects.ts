import { institutionAssets } from './institutions';

export const projects = [
  {
    number: '01',
    title: 'ZnO/Au–PVP Nanocomposites for SERS Detection',
    category: 'Materials science · Undergraduate thesis',
    organization: 'National Research and Innovation Agency (BRIN)',
    period: 'Oct 2025 — June 2026',
    featured: true,
    watermark: 'Research / BRIN',
    logo: institutionAssets.brin.path,
    logoVersion: institutionAssets.brin.version,
    documentationUrl: '',
    overview: 'A materials research project developing a SERS substrate for Methylene Blue detection using ZnO/Au–PVP nanocomposites.',
    methodology: [
      'Synthesized ZnO/Au–PVP nanocomposites through biosynthesis and Pulsed Laser Ablation in Liquid (PLAL) methods.',
      'Compared three different PVP concentrations.',
      'Characterized material properties using UV–Vis spectroscopy, XRD, FESEM, and Raman spectroscopy.'
    ],
    technologies: ['Biosynthesis', 'PLAL', 'UV–Vis', 'XRD', 'FESEM', 'Raman spectroscopy', 'SERS'],
    result: 'The resulting SERS substrate achieved a minimum detection limit of 0.7780 × 10⁻³ ppm and a maximum enhancement factor of 1.59 × 10⁶.'
  },
  {
    number: '02',
    title: 'Excel Procurement Evaluation Automation System',
    category: 'Software prototype · Procurement operations',
    organization: 'PT Pertamina Gas',
    period: 'Mar 2025 — June 2025',
    featured: false,
    watermark: 'Operations / PG',
    logo: institutionAssets.pertaminaGas.path,
    logoVersion: institutionAssets.pertaminaGas.version,
    documentationUrl: 'https://github.com/MuhammadRafiAA/Project_Magang_PT-Pertamina-Gas',
    documentationLabel: { en: 'GitHub Repository', id: 'Repositori GitHub' },
    overview: 'A prototype for streamlining procurement price evaluation workflows based on practical Supply Chain Management processes.',
    methodology: [
      'Developed a C#/.NET prototype using ClosedXML.',
      'Programmatically modified existing Excel workbooks while preserving formulas, merged cells, formatting, images, print areas, and cross-sheet references.',
      'Applied the prototype to vendor quotation evaluation and Excel-based procurement data processing.'
    ],
    technologies: ['C# / .NET', 'ClosedXML', 'Microsoft Excel', 'Procurement workflow'],
    result: 'Designed to reduce manual processing in price evaluation while keeping the structure and operational details of existing workbooks intact.'
  }
];

export const publication = {
  title: 'Understanding Cyclotron Motion: A Visual Approach to Electron Dynamics in Electric and Magnetic Fields',
  venue: 'STEAM and Education Research',
  year: '2024'
};
