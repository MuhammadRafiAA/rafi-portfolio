export type Language = 'en' | 'id';

export type Localized = {
  en: string;
  id: string;
};

export type ArchiveDocumentation = {
  type: 'markdown' | 'pdf' | 'pdf-preview' | 'notebook' | 'github';
  label: Localized;
  path?: string;
  previewImages?: string[];
  pageLabels?: Localized[];
};

export type ArchiveSection = {
  id: string;
  eyebrow: Localized;
  heading: Localized;
  body?: Localized;
  bullets?: Localized[];
};

export type ProjectArchiveItem = {
  slug: string;
  title: Localized;
  category: Localized;
  projectType: Localized;
  status: Localized;
  summary: Localized;
  topic: string[];
  software: string[];
  programmingLanguages: string[];
  hardware: string[];
  methods: string[];
  keywords: string[];
  background: Localized;
  objectives: Localized;
  methodology: Localized;
  findings: Localized[];
  technicalDiscussion: Localized;
  limitations: Localized[];
  sections?: ArchiveSection[];
  documentation: ArchiveDocumentation[];
};

const text = (en: string, id: string): Localized => ({ en, id });

export const archiveProjects: ProjectArchiveItem[] = [
  {
    slug: 'aluminium-nanoparticle-molecular-dynamics',
    title: text(
      'Structural Evolution of Aluminium Nanoparticles under Sudden Thermal Energization',
      'Evolusi Struktural Nanopartikel Aluminium akibat Pemberian Energi Termal Mendadak'
    ),
    category: text('Computational physics · Materials science', 'Fisika komputasi · Sains material'),
    projectType: text('Molecular dynamics study', 'Studi dinamika molekuler'),
    status: text('Completed academic report', 'Laporan akademik selesai'),
    summary: text(
      'A LAMMPS study of how 5, 10, and 15 nm aluminium nanoparticles respond structurally to sudden energization.',
      'Studi LAMMPS tentang respons struktural nanopartikel aluminium berukuran 5, 10, dan 15 nm terhadap pemberian energi mendadak.'
    ),
    topic: ['Computational Physics', 'Materials Science'],
    software: ['LAMMPS'],
    programmingLanguages: [],
    hardware: [],
    methods: ['Molecular dynamics', 'EAM/FS potential', 'FIRE minimization', 'NVT relaxation', 'NVE evolution', 'CNA', 'RDF'],
    keywords: ['Aluminium nanoparticles', 'Thermal shock', 'FCC', 'Radial distribution function', 'Peak broadening'],
    background: text(
      'The report studies the atom-scale response of aluminium nanoparticles to rapid heating, where surface-to-volume ratio can strongly affect structural stability.',
      'Laporan ini mengkaji respons nanopartikel aluminium pada skala atom terhadap pemanasan cepat, ketika rasio luas permukaan terhadap volume dapat memengaruhi kestabilan struktur.'
    ),
    objectives: text(
      'To compare pressure, temperature, local crystal structure, and atomic ordering across three nanoparticle sizes during sudden energization.',
      'Membandingkan tekanan, temperatur, struktur kristal lokal, dan keteraturan atom pada tiga ukuran nanopartikel selama pemberian energi mendadak.'
    ),
    methodology: text(
      'The documented workflow builds FCC aluminium spheres, minimizes them with FIRE, relaxes them with NVT, initializes sudden thermal energy, and evolves the systems with NVE for 10 ps using a 1 fs timestep.',
      'Alur yang terdokumentasi membangun bola aluminium FCC, melakukan minimisasi dengan FIRE, relaksasi menggunakan NVT, memberikan energi termal mendadak, lalu menjalankan evolusi NVE selama 10 ps dengan timestep 1 fs.'
    ),
    findings: [
      text('The reported initial FCC fractions are approximately 71.3%, 85.1%, and 89.6% for 5, 10, and 15 nm particles.', 'Fraksi FCC awal yang dilaporkan sekitar 71,3%, 85,1%, dan 89,6% untuk partikel 5, 10, dan 15 nm.'),
      text('RDF peaks broaden and lose intensity after energization, indicating increased thermal disorder.', 'Puncak RDF melebar dan menurun setelah pemberian energi, yang menunjukkan peningkatan disorder termal.'),
      text('The smallest particle changes most rapidly, while the largest retains crystalline order longer.', 'Partikel terkecil berubah paling cepat, sedangkan partikel terbesar mempertahankan keteraturan kristal lebih lama.')
    ],
    technicalDiscussion: text(
      'The report connects faster disordering in smaller particles with their larger proportion of surface atoms. It uses CNA and RDF as complementary structural indicators.',
      'Laporan menghubungkan disorder yang lebih cepat pada partikel kecil dengan proporsi atom permukaan yang lebih besar. CNA dan RDF digunakan sebagai indikator struktur yang saling melengkapi.'
    ),
    limitations: [
      text('LAMMPS input files, trajectories, potential files, and raw thermodynamic logs are not included.', 'File input LAMMPS, trajectory, file potensial, dan log termodinamika mentah tidak tersedia.'),
      text('The report describes a 5000 K initialization while its plotted initial temperature is around 2300 K; this should be reconciled before treating the result as reproducible.', 'Laporan menyebut inisialisasi 5000 K, sementara temperatur awal pada grafik sekitar 2300 K; hal ini perlu direkonsiliasi sebelum hasil dianggap dapat direproduksi.')
    ],
    documentation: [
      {
        type: 'pdf',
        label: text('Final Project Komputasi Material 124 — original report', 'Final Project Komputasi Material 124 — laporan asli'),
        path: 'previous_project/pdf/Final Project Komputasi Material 124.pdf'
      }
    ]
  },
  {
    slug: 'silica-rice-husk',
    title: text(
      'Silica from Rice Husk Ash under Controlled Burning Time',
      'Silika dari Abu Sekam Padi dengan Variasi Waktu Pembakaran'
    ),
    category: text('Materials science · Experimental study', 'Sains material · Studi eksperimental'),
    projectType: text('Academic research report', 'Laporan riset akademik'),
    status: text('Completed report; experimental evidence is limited in the archive', 'Laporan selesai; bukti eksperimen terbatas di arsip'),
    summary: text(
      'An academic report on how calcination time at 750°C and 800°C may affect rice-husk silica structure, morphology, and composition.',
      'Laporan akademik tentang pengaruh waktu kalsinasi pada 750°C dan 800°C terhadap struktur, morfologi, dan komposisi silika sekam padi.'
    ),
    topic: ['Materials Science', 'Sustainable Materials'],
    software: [],
    programmingLanguages: [],
    hardware: ['Furnace', 'Digital scale', 'Mortar and pestle', 'Sieve', 'Porcelain crucible', 'XRD', 'SEM-EDS'],
    methods: ['Calcination', 'XRD characterization', 'SEM morphology analysis', 'EDS composition analysis'],
    keywords: ['Rice husk ash', 'Silica', 'SiO₂', 'Amorphous silica', 'Calcination'],
    background: text(
      'Rice husk ash is presented as an agricultural-waste source of silica whose phase, purity, and morphology depend on thermal treatment.',
      'Abu sekam padi dipaparkan sebagai sumber silika dari limbah pertanian yang fase, kemurnian, dan morfologinya dipengaruhi perlakuan termal.'
    ),
    objectives: text(
      'To compare material characteristics after burning at two temperatures with varied burning durations.',
      'Membandingkan karakteristik material setelah pembakaran pada dua temperatur dengan variasi durasi.'
    ),
    methodology: text(
      'The documented workflow dries, grinds, and sieves rice-husk ash, calcines samples at 750°C and 800°C, then uses XRD, SEM, and EDS for characterization.',
      'Alur yang terdokumentasi mengeringkan, menghaluskan, dan mengayak abu sekam padi, mengalsinasikan sampel pada 750°C dan 800°C, lalu menggunakan XRD, SEM, dan EDS.'
    ),
    findings: [
      text('The report establishes the intended comparison and characterization plan, but does not provide a complete results dataset in the archived document.', 'Laporan menetapkan rencana perbandingan dan karakterisasi, tetapi tidak menyediakan dataset hasil lengkap dalam dokumen arsip.')
    ],
    technicalDiscussion: text(
      'The source discusses the expected relationship between calcination conditions, amorphous/crystalline phase development, surface morphology, and elemental composition.',
      'Sumber membahas hubungan yang diharapkan antara kondisi kalsinasi, perkembangan fase amorf/kristalin, morfologi permukaan, dan komposisi unsur.'
    ),
    limitations: [
      text('The observation table is incomplete and raw XRD, SEM, and EDS files are not archived.', 'Tabel pengamatan belum lengkap dan file mentah XRD, SEM, serta EDS tidak tersedia di arsip.'),
      text('The page is presented as a completed academic report, not as proof that every planned measurement is independently validated.', 'Halaman ini disajikan sebagai laporan akademik selesai, bukan bukti bahwa semua pengukuran yang direncanakan telah tervalidasi secara independen.')
    ],
    documentation: [
      {
        type: 'pdf-preview',
        label: text('Report page previews', 'Pratinjau halaman laporan'),
        previewImages: ['images/archive/silica-rice-husk/page-01.jpg', 'images/archive/silica-rice-husk/page-31.jpg'],
        pageLabels: [text('Cover and scope', 'Sampul dan ruang lingkup'), text('Final report page', 'Halaman akhir laporan')]
      }
    ]
  },
  {
    slug: 'composite-eis-sem',
    title: text(
      'Ni–TiN–Al₂O₃–Si₃N₄ Composite Coating: EIS and SEM Analysis',
      'Lapisan Komposit Ni–TiN–Al₂O₃–Si₃N₄: Analisis EIS dan SEM'
    ),
    category: text('Materials science · Electrochemical analysis', 'Sains material · Analisis elektrokimia'),
    projectType: text('Academic research report', 'Laporan riset akademik'),
    status: text('Completed report with disclosed evidence gaps', 'Laporan selesai dengan celah bukti yang dijelaskan'),
    summary: text(
      'An analysis of electrochemical impedance and surface morphology for a nickel-based ceramic composite coating.',
      'Analisis impedansi elektrokimia dan morfologi permukaan lapisan komposit keramik berbasis nikel.'
    ),
    topic: ['Materials Science', 'Electrochemistry'],
    software: ['ZView4', 'ImageJ'],
    programmingLanguages: [],
    hardware: ['Scanning Electron Microscope (SEM)'],
    methods: ['Pulse electrodeposition', 'Electrochemical impedance spectroscopy', 'Equivalent-circuit fitting', 'SEM secondary-electron analysis', 'ROI statistics', 'Line profile'],
    keywords: ['EIS', 'Warburg diffusion', 'Barrier coating', 'SEM', 'ImageJ', 'Pulse current'],
    background: text(
      'The report examines whether a nickel matrix reinforced with TiN, Al₂O₃, and Si₃N₄ can provide a dense, protective surface with limited ion transport.',
      'Laporan mengkaji apakah matriks nikel yang diperkuat TiN, Al₂O₃, dan Si₃N₄ dapat membentuk permukaan pelindung yang rapat dengan transport ion terbatas.'
    ),
    objectives: text(
      'To relate impedance response and SEM surface characteristics to the protective behavior of the composite coating.',
      'Menghubungkan respons impedansi dan karakteristik permukaan SEM dengan perilaku perlindungan lapisan komposit.'
    ),
    methodology: text(
      'The documented analysis imports EIS data into ZView4 for equivalent-circuit comparison and processes SEM secondary-electron images in ImageJ using background correction, intensity statistics, ROI analysis, and line profiles.',
      'Analisis yang terdokumentasi mengimpor data EIS ke ZView4 untuk membandingkan rangkaian ekuivalen dan mengolah citra SEM secondary-electron di ImageJ melalui koreksi latar, statistik intensitas, analisis ROI, dan line profile.'
    ),
    findings: [
      text('The report identifies an Rs–Warburg model as the lowest-error fit among the compared circuits.', 'Laporan mengidentifikasi model Rs–Warburg sebagai fitting dengan error terendah di antara rangkaian yang dibandingkan.'),
      text('The archived discussion describes diffusion-dominated impedance and relatively homogeneous grayscale/topographic statistics.', 'Pembahasan arsip menggambarkan impedansi yang didominasi difusi serta statistik grayscale/topografi yang relatif homogen.')
    ],
    technicalDiscussion: text(
      'The source interprets the absence of a clear Nyquist semicircle and the phase range around −50° to −70° as evidence of constrained, non-ideal diffusion. It also acknowledges that the simple model does not fit every phase feature.',
      'Sumber menafsirkan tidak tampaknya semicircle Nyquist yang jelas dan rentang fase sekitar −50° hingga −70° sebagai difusi terbatas yang tidak ideal. Sumber juga mengakui bahwa model sederhana tidak mengikuti semua fitur fase.'
    ),
    limitations: [
      text('The source uses inconsistent substrate descriptions, including HSS and WC, which require editorial reconciliation.', 'Sumber menggunakan deskripsi substrat yang tidak konsisten, termasuk HSS dan WC, sehingga perlu direkonsiliasi secara editorial.'),
      text('Raw EIS files, complete fitting tables, and original SEM images are not included.', 'File mentah EIS, tabel fitting lengkap, dan citra SEM asli tidak tersedia.'),
      text('The report is evidence of documented analysis, not independent corrosion validation.', 'Laporan merupakan bukti analisis yang terdokumentasi, bukan validasi korosi independen.')
    ],
    documentation: [
      {
        type: 'pdf-preview',
        label: text('Report page previews', 'Pratinjau halaman laporan'),
        previewImages: ['images/archive/composite-eis-sem/page-01.jpg', 'images/archive/composite-eis-sem/page-41.jpg'],
        pageLabels: [text('Cover and scope', 'Sampul dan ruang lingkup'), text('Final report page', 'Halaman akhir laporan')]
      }
    ]
  },
  {
    slug: 'composite-mechanical-xrd',
    title: text(
      'Pulse-Current Ni–TiN–Al₂O₃–Si₃N₄ Coatings: XRD and Hardness',
      'Lapisan Ni–TiN–Al₂O₃–Si₃N₄ Arus Pulsa: XRD dan Kekerasan'
    ),
    category: text('Materials science · Mechanical properties', 'Sains material · Sifat mekanik'),
    projectType: text('Academic research report', 'Laporan riset akademik'),
    status: text('Completed academic report', 'Laporan akademik selesai'),
    summary: text(
      'A pulse-current electrodeposition study connecting composite-coating crystal structure, microstrain, residual stress, and Vickers hardness.',
      'Studi elektrodeposisi arus pulsa yang menghubungkan struktur kristal, microstrain, tegangan sisa, dan kekerasan Vickers lapisan komposit.'
    ),
    topic: ['Materials Science', 'Mechanical Characterization'],
    software: ['OriginPro 2017', 'Microsoft Excel', 'ImageJ'],
    programmingLanguages: [],
    hardware: ['X-ray diffractometer', 'Vickers hardness tester'],
    methods: ['Pulse electrodeposition', 'XRD peak analysis', 'Scherrer crystallite-size estimation', 'Microstrain calculation', 'Residual-stress analysis', 'Vickers hardness testing'],
    keywords: ['XRD', 'Vickers hardness', 'Microstrain', 'Residual stress', 'Grain refinement', 'Ni composite coating'],
    background: text(
      'The report evaluates a nickel-based composite coating reinforced by ceramic particles on a hard substrate, with pulse-current density as the main process variable.',
      'Laporan mengevaluasi lapisan komposit berbasis nikel yang diperkuat partikel keramik pada substrat keras, dengan rapat arus pulsa sebagai variabel proses utama.'
    ),
    objectives: text(
      'To analyze how pulse-current density relates to phase structure, crystallite-scale indicators, and coating hardness.',
      'Menganalisis hubungan rapat arus pulsa dengan struktur fase, indikator skala kristalit, dan kekerasan lapisan.'
    ),
    methodology: text(
      'The documented workflow processes secondary XRD and Vickers data, identifies diffraction peaks, estimates crystallite size and microstrain, evaluates residual stress, and compares hardness values across the coating conditions.',
      'Alur yang terdokumentasi mengolah data sekunder XRD dan Vickers, mengidentifikasi puncak difraksi, mengestimasi ukuran kristalit dan microstrain, mengevaluasi tegangan sisa, lalu membandingkan nilai kekerasan antar kondisi lapisan.'
    ),
    findings: [
      text('The report highlights Ni(111)-related texture and pulse-density-dependent changes in crystallite-scale indicators.', 'Laporan menyoroti tekstur terkait Ni(111) dan perubahan indikator skala kristalit yang bergantung pada rapat arus pulsa.'),
      text('The highest documented Vickers hardness is approximately 1609.83 kg/mm².', 'Kekerasan Vickers tertinggi yang terdokumentasi sekitar 1609,83 kg/mm².')
    ],
    technicalDiscussion: text(
      'The discussion relates hardness to grain refinement, dispersion strengthening from ceramic particles, and internal or residual stress. These are report interpretations and should be read alongside the missing raw measurements.',
      'Pembahasan menghubungkan kekerasan dengan grain refinement, penguatan dispersi oleh partikel keramik, serta tegangan internal atau tegangan sisa. Interpretasi ini berasal dari laporan dan perlu dibaca bersama keterbatasan data mentah.'
    ),
    limitations: [
      text('Raw XRD scans, indentation measurements, Origin projects, and calculation workbooks are not included.', 'Data mentah XRD, pengukuran indentasi, proyek Origin, dan workbook perhitungan tidak tersedia.'),
      text('Equation extraction and some units are damaged in the converted source and should be checked against the PDF preview.', 'Ekstraksi persamaan dan sebagian satuan rusak pada sumber terkonversi dan perlu diperiksa melalui pratinjau PDF.')
    ],
    documentation: [
      {
        type: 'pdf-preview',
        label: text('Report page previews', 'Pratinjau halaman laporan'),
        previewImages: ['images/archive/composite-mechanical-xrd/page-01.jpg', 'images/archive/composite-mechanical-xrd/page-57.jpg'],
        pageLabels: [text('Cover and scope', 'Sampul dan ruang lingkup'), text('Final report page', 'Halaman akhir laporan')]
      }
    ]
  },
  {
    slug: 'sulawesi-weather-analysis',
    title: text(
      'Sulawesi Weather, Rainfall, Sunlight, and Wind Analysis',
      'Analisis Cuaca, Curah Hujan, Penyinaran Matahari, dan Angin Sulawesi'
    ),
    category: text('Data analysis · Meteorology', 'Analisis data · Meteorologi'),
    projectType: text('Notebook project family', 'Keluarga proyek notebook'),
    status: text('Exploratory notebook archive', 'Arsip notebook eksploratif'),
    summary: text(
      'Google Colab notebooks that aggregate station observations into daily, monthly, quarterly, spatial, and regression-oriented views.',
      'Notebook Google Colab yang menggabungkan observasi stasiun menjadi tampilan harian, bulanan, triwulanan, spasial, dan regresi.'
    ),
    topic: ['Data Analytics', 'Meteorology'],
    software: ['Google Colab', 'pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'SciPy', 'Cartopy'],
    programmingLanguages: ['Python'],
    hardware: [],
    methods: ['Excel ingestion', 'Data cleaning', 'Monthly aggregation', 'Quarterly aggregation', 'Linear regression', 'Spatial interpolation', 'Wind-vector visualization'],
    keywords: ['Rainfall', 'Sunshine duration', 'Temperature', 'Humidity', 'Wind direction', 'Station data'],
    background: text(
      'The notebooks explore 2023 observations from meteorological stations across Sulawesi and turn wide spreadsheet data into analysis-ready summaries and maps.',
      'Notebook mengeksplorasi observasi tahun 2023 dari stasiun meteorologi di Sulawesi dan mengubah spreadsheet berformat lebar menjadi ringkasan serta peta analisis.'
    ),
    objectives: text(
      'To summarize weather variables over time and visualize spatial patterns and simple relationships among temperature, rain, and sunshine duration.',
      'Merangkum variabel cuaca dari waktu ke waktu serta memvisualisasikan pola spasial dan hubungan sederhana antara temperatur, hujan, dan lama penyinaran.'
    ),
    methodology: text(
      'The documented workflow reads Google Drive Excel files, extracts station metadata and daily sheets, replaces selected sentinel values, computes monthly and quarterly summaries, applies simple regression, and creates interpolation and wind-vector plots.',
      'Alur yang terdokumentasi membaca file Excel dari Google Drive, mengambil metadata stasiun dan sheet harian, mengganti beberapa nilai sentinel, menghitung ringkasan bulanan dan triwulanan, menerapkan regresi sederhana, serta membuat plot interpolasi dan vektor angin.'
    ),
    findings: [
      text('Stored outputs include station summaries, monthly time-series plots, quarterly summaries, regression plots, and spatial visualizations.', 'Output tersimpan mencakup ringkasan stasiun, plot deret waktu bulanan, ringkasan triwulanan, plot regresi, dan visualisasi spasial.')
    ],
    technicalDiscussion: text(
      'The notebooks are useful evidence of an exploratory workflow, but interpolation from a small station set and the handling of missing or sentinel values materially affect interpretation.',
      'Notebook berguna sebagai bukti alur eksplorasi, tetapi interpolasi dari sedikit stasiun serta penanganan nilai hilang atau sentinel sangat memengaruhi interpretasi.'
    ),
    limitations: [
      text('The source Excel files are not included and the notebooks use hard-coded Google Drive paths.', 'File Excel sumber tidak tersedia dan notebook menggunakan path Google Drive yang ditulis langsung.'),
      text('Stored outputs were not independently reproduced; one notebook retains a sentinel value after cleaning and includes apparent code inconsistencies.', 'Output tersimpan tidak direproduksi secara independen; salah satu notebook masih menyimpan nilai sentinel setelah pembersihan dan memiliki ketidakkonsistenan kode.')
    ],
    documentation: [
      { type: 'notebook', label: text('Weather aggregation notebook', 'Notebook agregasi cuaca'), path: 'previous_project/ipnynb/Kapsel3_1.ipynb' },
      { type: 'notebook', label: text('Rainfall and sunlight notebook', 'Notebook hujan dan penyinaran'), path: 'previous_project/ipnynb/Kapsel Lama_paparan_matahari_&_Curah_Hujan.ipynb' }
    ]
  },
  {
    slug: 'heat-diffusion-equations',
    title: text('Heat and Diffusion Equation Visualizations', 'Visualisasi Persamaan Panas dan Difusi'),
    category: text('Computational physics · Numerical methods', 'Fisika komputasi · Metode numerik'),
    projectType: text('Notebook exercise', 'Latihan notebook'),
    status: text('Completed computational exercise', 'Latihan komputasi selesai'),
    summary: text(
      'A compact Python notebook visualizing Fourier-series solutions for several heat and diffusion boundary-condition examples.',
      'Notebook Python ringkas yang memvisualisasikan solusi deret Fourier untuk beberapa contoh kondisi batas panas dan difusi.'
    ),
    topic: ['Computational Physics', 'Numerical Methods'],
    software: ['Jupyter / Google Colab', 'NumPy', 'Matplotlib'],
    programmingLanguages: ['Python'],
    hardware: [],
    methods: ['Fourier series', 'Finite truncation', '3D surface plotting'],
    keywords: ['Heat equation', 'Diffusion equation', 'Boundary conditions', 'Fourier series'],
    background: text('The exercise uses analytical series expressions to visualize how temperature-like fields vary across space and time.', 'Latihan ini menggunakan ekspresi deret analitik untuk memvisualisasikan perubahan medan bertipe temperatur terhadap ruang dan waktu.'),
    objectives: text('To visualize several boundary-condition solutions and compare their spatial or temporal behavior.', 'Memvisualisasikan beberapa solusi kondisi batas dan membandingkan perilaku ruang atau waktunya.'),
    methodology: text('Python functions construct truncated Fourier sums on NumPy grids, then Matplotlib renders 3D surfaces with labeled axes and color bars.', 'Fungsi Python membangun jumlah Fourier terpotong pada grid NumPy, lalu Matplotlib merender permukaan 3D dengan sumbu dan color bar.'),
    findings: [text('The notebook contains seven stored 3D visualizations for different series and boundary-condition examples.', 'Notebook memuat tujuh visualisasi 3D tersimpan untuk beberapa contoh deret dan kondisi batas.')],
    technicalDiscussion: text('The artifact demonstrates computational visualization rather than a full numerical validation study; convergence and derivations are not documented in the notebook.', 'Artefak ini menunjukkan visualisasi komputasi, bukan studi validasi numerik lengkap; konvergensi dan penurunan persamaan tidak didokumentasikan.'),
    limitations: [text('The notebook has little explanatory Markdown and does not include convergence checks or independent reference solutions.', 'Notebook memiliki sedikit Markdown penjelas dan tidak menyertakan pemeriksaan konvergensi atau solusi pembanding independen.')],
    documentation: [{ type: 'notebook', label: text('Original Notebook', 'Notebook Asli'), path: 'previous_project/ipnynb/Persamaan_difusi_(1).ipynb' }]
  },
  {
    slug: 'electric-vehicle-eda-clustering',
    title: text('Electric-Vehicle Exploratory Analysis and Clustering', 'Eksplorasi Data dan Clustering Kendaraan Listrik'),
    category: text('Data analytics · Machine learning', 'Analisis data · Machine learning'),
    projectType: text('Notebook project', 'Proyek notebook'),
    status: text('Exploratory notebook archive', 'Arsip notebook eksploratif'),
    summary: text('An exploratory notebook covering electric-vehicle distributions, relationships, outlier handling, and K-Means clustering.', 'Notebook eksploratif tentang distribusi, hubungan, penanganan outlier, dan clustering K-Means kendaraan listrik.'),
    topic: ['Data Analytics', 'Machine Learning'],
    software: ['Jupyter / Google Colab', 'pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'SciPy', 'scikit-learn'],
    programmingLanguages: ['Python'],
    hardware: [],
    methods: ['Descriptive statistics', 'Histogram and boxplot analysis', 'IQR filtering', 'K-Means clustering', 'Elbow method'],
    keywords: ['Electric vehicles', 'Battery', 'Efficiency', 'Range', 'K-Means', 'Clustering'],
    background: text('The notebook uses vehicle specifications to explore distributions and group vehicles using battery capacity and efficiency.', 'Notebook menggunakan spesifikasi kendaraan untuk mengeksplorasi distribusi dan mengelompokkan kendaraan berdasarkan kapasitas baterai serta efisiensi.'),
    objectives: text('To summarize the dataset, visualize important vehicle variables, and investigate possible groups with K-Means.', 'Merangkum dataset, memvisualisasikan variabel kendaraan penting, dan mengkaji kelompok dengan K-Means.'),
    methodology: text('The documented workflow reads `ev.csv`, produces descriptive plots, applies an IQR-based filtering function, and compares K-Means inertia across candidate cluster counts.', 'Alur yang terdokumentasi membaca `ev.csv`, membuat plot deskriptif, menerapkan fungsi filter berbasis IQR, dan membandingkan inertia K-Means pada beberapa jumlah cluster.'),
    findings: [text('Stored narrative outputs discuss distributions of battery capacity, efficiency, fast charging, price, range, top speed, and acceleration.', 'Narasi output tersimpan membahas distribusi kapasitas baterai, efisiensi, fast charging, harga, jarak tempuh, top speed, dan akselerasi.')],
    technicalDiscussion: text('The artifact is best read as exploratory analysis. Its cluster workflow is a starting point for investigation rather than a validated segmentation model.', 'Artefak ini paling tepat dibaca sebagai analisis eksploratif. Alur clustering merupakan titik awal investigasi, bukan model segmentasi tervalidasi.'),
    limitations: [
      text('The referenced `ev.csv` dataset is not included.', 'Dataset `ev.csv` yang dirujuk tidak tersedia.'),
      text('The scaling and outlier rules require review, and no cluster-quality metric is documented.', 'Aturan scaling dan outlier perlu ditinjau, serta tidak ada metrik kualitas cluster yang didokumentasikan.')
    ],
    documentation: [{ type: 'notebook', label: text('Original Notebook', 'Notebook Asli'), path: 'previous_project/ipnynb/Project_DRP_Kel_8.ipynb' }]
  },
  {
    slug: 'vehicle-image-classification',
    title: text('Vehicle Image Classification with CNN and MobileNetV2', 'Klasifikasi Citra Kendaraan dengan CNN dan MobileNetV2'),
    category: text('Machine learning · Computer vision', 'Machine learning · Computer vision'),
    projectType: text('Notebook project', 'Proyek notebook'),
    status: text('Completed experiment with validation limitations', 'Eksperimen selesai dengan keterbatasan validasi'),
    summary: text('A five-class vehicle image-classification experiment comparing a basic CNN with MobileNetV2 transfer learning and fine-tuning.', 'Eksperimen klasifikasi citra lima kelas kendaraan yang membandingkan CNN dasar dengan transfer learning dan fine-tuning MobileNetV2.'),
    topic: ['Machine Learning', 'Computer Vision'],
    software: ['Google Colab', 'TensorFlow', 'Keras', 'Pillow', 'scikit-learn', 'Seaborn'],
    programmingLanguages: ['Python'],
    hardware: [],
    methods: ['Image preprocessing', 'Train/validation split', 'Basic CNN', 'Transfer learning', 'MobileNetV2', 'Fine-tuning', 'Confusion matrix', 'Classification report'],
    keywords: ['CNN', 'MobileNetV2', 'Transfer learning', 'Image classification', 'Bus', 'Minibus', 'Mobil', 'Motor', 'Truck'],
    background: text('The notebook builds a five-class classifier for bus, minibus, car, motorcycle, and truck images using a cleaned and resized image collection.', 'Notebook membangun classifier lima kelas untuk citra bus, minibus, mobil, motor, dan truk menggunakan koleksi citra yang dibersihkan dan diubah ukurannya.'),
    objectives: text('To compare a basic convolutional model with a pretrained visual backbone and assess classification errors by class.', 'Membandingkan model konvolusional dasar dengan backbone visual pretrained serta menilai kesalahan klasifikasi per kelas.'),
    methodology: text('The stored workflow reorganizes folders, validates and converts images to 224×224 RGB JPEGs, trains a basic CNN, freezes MobileNetV2 for transfer learning, then fine-tunes a later model.', 'Alur tersimpan menata ulang folder, memvalidasi dan mengubah citra menjadi JPEG RGB 224×224, melatih CNN dasar, membekukan MobileNetV2 untuk transfer learning, lalu melakukan fine-tuning pada model berikutnya.'),
    findings: [
      text('Stored validation accuracy is 58.66% for the basic CNN, 86.93% for MobileNetV2, and 87.46% after fine-tuning.', 'Akurasi validasi tersimpan adalah 58,66% untuk CNN dasar, 86,93% untuk MobileNetV2, dan 87,46% setelah fine-tuning.'),
      text('The stored reports show the strongest class-level performance for motor and weaker performance for several minibus/truck cases.', 'Laporan tersimpan menunjukkan performa kelas motor yang kuat dan performa yang lebih lemah pada beberapa kasus minibus/truk.')
    ],
    technicalDiscussion: text('The result supports the documented benefit of transfer learning for this experiment, but the reported values are validation-split metrics from stored notebook output, not independently reproduced test-set metrics.', 'Hasil mendukung manfaat transfer learning yang didokumentasikan dalam eksperimen ini, tetapi nilainya adalah metrik validation split dari output notebook tersimpan, bukan metrik test set yang direproduksi secara independen.'),
    limitations: [
      text('The separate test set is loaded but the highlighted metrics come from a validation split of the training directory.', 'Test set terpisah dimuat, tetapi metrik utama berasal dari validation split pada direktori training.'),
      text('The final inference cell uses a class-name order that differs from the training order and should be corrected before reuse.', 'Cell inferensi akhir menggunakan urutan nama kelas yang berbeda dari urutan training dan perlu diperbaiki sebelum digunakan kembali.'),
      text('The image dataset, trained models, and downloaded pretrained weights are not included.', 'Dataset citra, model terlatih, dan bobot pretrained yang diunduh tidak tersedia.')
    ],
    documentation: [{ type: 'notebook', label: text('Original Notebook', 'Notebook Asli'), path: 'previous_project/ipnynb/Tugas_Project_Pengantar_Pembelajaran_Mesin (3).ipynb' }]
  },
  {
    slug: 'otp-gated-decryption-service',
    title: text('OTP-Gated Decryption Service', 'Layanan Dekripsi dengan Gerbang OTP'),
    category: text('Software engineering · Applied cryptography', 'Rekayasa perangkat lunak · Kriptografi terapan'),
    projectType: text('Final Project — C/C++ Programming', 'Proyek Akhir — Pemrograman Bahasa C/C++'),
    status: text('Completed academic project; security claims remain limited to the documented implementation', 'Proyek akademik selesai; klaim keamanan dibatasi pada implementasi yang terdokumentasi'),
    summary: text('A full-stack encryption and decryption service combining browser-side AES-256-GCM, PBKDF2 key derivation, C17/OpenSSL backend decryption, and OTP verification.', 'Layanan enkripsi dan dekripsi full-stack yang menggabungkan AES-256-GCM di browser, derivasi kunci PBKDF2, dekripsi backend C17/OpenSSL, dan verifikasi OTP.'),
    topic: ['Applied Cryptography', 'Secure Communication', 'Authentication'],
    software: ['Mongoose', 'OpenSSL', 'libcurl', 'cJSON', 'CMake', 'SvelteKit', 'Web Crypto API'],
    programmingLanguages: ['C17', 'C++'],
    hardware: [],
    methods: ['AES-256-GCM', 'PBKDF2', 'Binary package encoding', 'OTP generation', 'Email delivery', 'HTTP API'],
    keywords: ['AES-256-GCM', 'PBKDF2', 'OTP', 'Server-side decryption', 'Email verification'],
    background: text('The academic report and repository describe a workflow in which sensitive plaintext is encrypted locally before a server-side decryption request is gated by a one-time password.', 'Laporan akademik dan repositori menjelaskan alur ketika plaintext sensitif dienkripsi secara lokal sebelum permintaan dekripsi di server dibatasi oleh kata sandi sekali pakai.'),
    objectives: text('To implement AES-256-GCM encryption and decryption, derive an AES key from a password with PBKDF2, and add OTP verification before plaintext is returned.', 'Mengimplementasikan enkripsi dan dekripsi AES-256-GCM, membangkitkan kunci AES dari password dengan PBKDF2, serta menambahkan verifikasi OTP sebelum plaintext dikembalikan.'),
    methodology: text('The documented implementation uses a SvelteKit/Vite frontend with Web Crypto API operations and a C17 CMake backend built around Mongoose, OpenSSL, libcurl, and cJSON.', 'Implementasi yang terdokumentasi menggunakan frontend SvelteKit/Vite dengan Web Crypto API dan backend C17 berbasis CMake yang menggunakan Mongoose, OpenSSL, libcurl, dan cJSON.'),
    findings: [
      text('The repository documents GET /health, POST /decrypt, and POST /otp/verify endpoints.', 'Repositori mendokumentasikan endpoint GET /health, POST /decrypt, dan POST /otp/verify.'),
      text('The report documents a binary encrypted package containing salt, nonce, authentication tag, and ciphertext before Base64 transport.', 'Laporan mendokumentasikan paket terenkripsi biner yang berisi salt, nonce, authentication tag, dan ciphertext sebelum ditransmisikan sebagai Base64.')
    ],
    technicalDiscussion: text('The documented flow separates local encryption from server-side decryption and uses OTP delivery and verification as an additional gate. This page describes the implementation evidence, not a production-security certification or independent cryptographic audit.', 'Alur yang terdokumentasi memisahkan enkripsi lokal dari dekripsi server dan menggunakan pengiriman serta verifikasi OTP sebagai gerbang tambahan. Halaman ini menjelaskan bukti implementasi, bukan sertifikasi keamanan produksi atau audit kriptografi independen.'),
    limitations: [
      text('The portfolio does not claim production readiness, independent security certification, or formal cryptographic auditing for this academic project.', 'Portofolio tidak mengklaim kesiapan produksi, sertifikasi keamanan independen, atau audit kriptografi formal untuk proyek akademik ini.'),
      text('The documented repository workflow depends on local configuration for SMTP, secrets, and backend/frontend setup; runtime deployment behavior is not independently verified here.', 'Alur repositori bergantung pada konfigurasi lokal untuk SMTP, secret, serta setup backend/frontend; perilaku deployment runtime tidak diverifikasi secara independen di sini.')
    ],
    sections: [
      { id: 'security-architecture', eyebrow: text('05 / Security architecture', '05 / Arsitektur keamanan'), heading: text('Layered access to plaintext', 'Akses berlapis menuju plaintext'), body: text('The repository describes local encryption first, encrypted-package transport second, and OTP-gated server-side decryption last. The sequence is an implementation description, not a guarantee against every threat model.', 'Repositori menjelaskan urutan enkripsi lokal, transport paket terenkripsi, lalu dekripsi server yang dibatasi OTP. Urutan ini adalah deskripsi implementasi, bukan jaminan terhadap setiap model ancaman.') },
      { id: 'encryption-workflow', eyebrow: text('06 / Encryption workflow', '06 / Alur enkripsi'), heading: text('AES-256-GCM with PBKDF2', 'AES-256-GCM dengan PBKDF2'), body: text('The frontend derives an AES key from a password with PBKDF2, encrypts the payload with AES-256-GCM, and packages salt, nonce, authentication tag, and ciphertext for transport. The backend repeats key derivation and decryption from the submitted package.', 'Frontend membangkitkan kunci AES dari password dengan PBKDF2, mengenkripsi payload dengan AES-256-GCM, lalu mengemas salt, nonce, authentication tag, dan ciphertext untuk transport. Backend mengulangi derivasi kunci dan dekripsi dari paket yang dikirim.') },
      { id: 'otp-verification', eyebrow: text('07 / OTP verification', '07 / Verifikasi OTP'), heading: text('Verification before plaintext return', 'Verifikasi sebelum plaintext dikembalikan'), body: text('The documented backend creates a time-sensitive OTP session, sends the code to the recipient through SMTP over SMTPS, and returns decrypted plaintext only after POST /otp/verify succeeds.', 'Backend yang terdokumentasi membuat sesi OTP yang memiliki batas waktu, mengirim kode kepada penerima melalui SMTP over SMTPS, dan hanya mengembalikan plaintext setelah POST /otp/verify berhasil.') },
      { id: 'technology-stack', eyebrow: text('08 / Technology stack', '08 / Stack teknologi'), heading: text('C17 backend, SvelteKit frontend', 'Backend C17, frontend SvelteKit'), body: text('Backend technologies documented in the repository are C17, Mongoose HTTP Server, OpenSSL, libcurl, cJSON, and CMake. The frontend uses Svelte 5, SvelteKit, Vite, and the Web Crypto API.', 'Teknologi backend yang didokumentasikan adalah C17, Mongoose HTTP Server, OpenSSL, libcurl, cJSON, dan CMake. Frontend menggunakan Svelte 5, SvelteKit, Vite, dan Web Crypto API.') }
    ],
    documentation: [
      { type: 'github', label: text('GitHub Repository', 'Repositori GitHub'), path: 'https://github.com/fikrul412/otp-gated-decryption-service' },
      {
        type: 'pdf',
        label: text('Implementation of AES-256-GCM Encryption and Decryption with PBKDF2 Key Derivation and OTP Verification', 'Implementasi Enkripsi dan Dekripsi AES-256-GCM dengan Pembangkitan Kunci PBKDF2 dan Verifikasi OTP'),
        path: 'previous_project/pdf/Final Project Pemrograman Bahasa C_C++ (1).pdf'
      }
    ]
  },
  {
    slug: 'laboratory-management-tool-monitoring-interface',
    title: text('Laboratory Management and Tool Monitoring Interface', 'Antarmuka Manajemen Laboratorium dan Pemantauan Alat'),
    category: text('Frontend design · Laboratory systems', 'Desain frontend · Sistem laboratorium'),
    projectType: text('Laboratory Frontend Design', 'Desain Frontend Laboratorium'),
    status: text('Interface prototype; backend workflows are not established by the inspected source', 'Prototipe antarmuka; alur backend tidak dibuktikan oleh sumber yang diperiksa'),
    summary: text('A Next.js interface concept for laboratory research management, equipment, materials, reservations, attendance, and borrowing activities.', 'Konsep antarmuka Next.js untuk manajemen riset laboratorium, peralatan, bahan, reservasi, kehadiran, dan aktivitas peminjaman.'),
    topic: ['Laboratory Management', 'Attendance Interface', 'Frontend Development'],
    software: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'TanStack Query', 'React Hook Form', 'Zod', 'Zustand'],
    programmingLanguages: ['TypeScript'],
    hardware: [],
    methods: ['Responsive interface composition', 'Route-based UI design', 'Form validation', 'Client-state organization'],
    keywords: ['Laboratory dashboard', 'Tool monitoring', 'Attendance', 'Equipment management', 'User interface'],
    background: text('The repository presents a Laboratory Management System for students, lecturers, and laboratory personnel, with a landing page that introduces research, equipment, materials, reservations, attendance, and borrowing contexts.', 'Repositori menyajikan Sistem Manajemen Laboratorium untuk mahasiswa, dosen, dan personel laboratorium, dengan halaman awal yang memperkenalkan konteks riset, peralatan, bahan, reservasi, kehadiran, dan peminjaman.'),
    objectives: text('To design a clear frontend entry point and application structure for laboratory management activities.', 'Merancang titik masuk frontend dan struktur aplikasi yang jelas untuk aktivitas manajemen laboratorium.'),
    methodology: text('The inspected repository uses Next.js 16, React 19, TypeScript, Tailwind CSS 4, Base UI, React Hook Form, Zod, TanStack Query, Zustand, and QRCode React. The homepage routes users toward login and registration actions.', 'Repositori yang diperiksa menggunakan Next.js 16, React 19, TypeScript, Tailwind CSS 4, Base UI, React Hook Form, Zod, TanStack Query, Zustand, dan QRCode React. Halaman awal mengarahkan pengguna ke aksi login dan registrasi.'),
    findings: [
      text('The homepage implements a Laboratory Management System introduction, an Access Tool Monitor action, login and sign-up navigation, and a 2026 footer.', 'Homepage mengimplementasikan pengantar Sistem Manajemen Laboratorium, aksi Access Tool Monitor, navigasi login dan pendaftaran, serta footer 2026.'),
      text('The repository contains application routes and UI dependencies, but the inspected evidence does not establish backend integration or completed operational workflows.', 'Repositori memiliki route aplikasi dan dependensi UI, tetapi bukti yang diperiksa tidak menetapkan integrasi backend atau alur operasional yang selesai.')
    ],
    technicalDiscussion: text('This archive entry treats the project as an interface-design and frontend-structure artifact. It does not infer that attendance scanning, equipment borrowing, reservations, or database operations are functional without implementation evidence.', 'Entri arsip ini memperlakukan proyek sebagai artefak desain antarmuka dan struktur frontend. Entri ini tidak menyimpulkan bahwa pemindaian kehadiran, peminjaman alat, reservasi, atau operasi database telah berfungsi tanpa bukti implementasi.'),
    limitations: [
      text('The inspected README is the standard Next.js starter document and does not provide a complete product specification.', 'README yang diperiksa masih berupa dokumen starter Next.js dan tidak menyediakan spesifikasi produk yang lengkap.'),
      text('Backend services, API contracts, persistence, and end-to-end laboratory workflows are not established by the inspected frontend source.', 'Layanan backend, kontrak API, persistence, dan alur laboratorium end-to-end tidak dibuktikan oleh sumber frontend yang diperiksa.')
    ],
    sections: [
      { id: 'interface-design', eyebrow: text('05 / Interface design', '05 / Desain antarmuka'), heading: text('A focused laboratory entry point', 'Titik masuk laboratorium yang terarah'), body: text('The implemented homepage centers a Laboratory Management System title, a microscope visual, a concise scope statement, and an Access Tool Monitor action, with login and sign-up links in the navigation.', 'Homepage yang diimplementasikan menempatkan judul Sistem Manajemen Laboratorium, visual mikroskop, ringkasan cakupan, dan aksi Access Tool Monitor, dengan tautan login dan pendaftaran pada navigasi.') },
      { id: 'application-structure', eyebrow: text('06 / Application structure', '06 / Struktur aplikasi'), heading: text('Route-oriented frontend composition', 'Komposisi frontend berbasis route'), body: text('The repository is organized as a Next.js application with app routes and reusable UI components. The inspected source demonstrates homepage navigation to login and registration routes; it does not by itself establish authenticated workflow completion.', 'Repositori disusun sebagai aplikasi Next.js dengan route app dan komponen UI yang dapat digunakan kembali. Sumber yang diperiksa menunjukkan navigasi homepage menuju route login dan registrasi; hal ini belum membuktikan penyelesaian alur terautentikasi.') },
      { id: 'technology-stack', eyebrow: text('07 / Technology stack', '07 / Stack teknologi'), heading: text('Modern React tooling', 'Tooling React modern'), body: text('The repository package manifest declares Next.js 16, React 19, TypeScript, Tailwind CSS 4, Base UI, React Hook Form, Zod, TanStack Query, Zustand, and QRCode React.', 'Manifest package repositori mendeklarasikan Next.js 16, React 19, TypeScript, Tailwind CSS 4, Base UI, React Hook Form, Zod, TanStack Query, Zustand, dan QRCode React.') },
      { id: 'implementation-scope', eyebrow: text('08 / Implementation scope', '08 / Ruang lingkup implementasi'), heading: text('Interface evidence, not backend proof', 'Bukti antarmuka, bukan bukti backend'), body: text('The available evidence supports describing a frontend interface and route scaffold. Attendance scanning, equipment borrowing, reservations, database operations, and backend APIs remain unestablished unless demonstrated by additional source or runtime evidence.', 'Bukti yang tersedia mendukung deskripsi antarmuka frontend dan kerangka route. Pemindaian kehadiran, peminjaman alat, reservasi, operasi database, dan API backend belum ditetapkan tanpa sumber atau bukti runtime tambahan.') }
    ],
    documentation: [
      { type: 'github', label: text('GitHub Repository', 'Repositori GitHub'), path: 'https://github.com/fikrul412/tool-monitoring-front-end' }
    ]
  }
];

export const getArchiveProject = (slug: string) => archiveProjects.find((project) => project.slug === slug);
