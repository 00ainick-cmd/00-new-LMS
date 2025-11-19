// CAET Curriculum Data
// Comprehensive training program for Certified Avionics Electronics Technicians

export interface Module {
  id: string
  title: string
  slug: string
  description: string
  estimatedMinutes: number
  hasLab: boolean
  hasPart145Relevance: boolean
  part145Topics?: string[]
  labDescription?: string
  learningObjectives: string[]
  prerequisites?: string[]
  simulatorType?: 'circuit' | 'oscilloscope' | 'multimeter' | 'avionics' | 'documentation' | 'inspection'
}

export interface Course {
  id: string
  title: string
  slug: string
  description: string
  category: string
  icon: string
  colorScheme: string
  modules: Module[]
}

export const caetCurriculum: Course[] = [
  {
    id: 'fundamentals-electricity',
    title: 'Fundamentals of Electricity',
    slug: 'fundamentals-of-electricity',
    description: 'Master the core electrical principles essential for avionics maintenance, from DC theory through digital systems.',
    category: 'Electrical Theory',
    icon: 'Zap',
    colorScheme: 'from-yellow-500 to-orange-500',
    modules: [
      {
        id: 'fe-m1',
        title: 'DC Theory & Ohm\'s Law',
        slug: 'dc-theory-ohms-law',
        description: 'Understand direct current principles, voltage, current, resistance relationships, and practical applications in aircraft systems.',
        estimatedMinutes: 90,
        hasLab: true,
        hasPart145Relevance: true,
        part145Topics: ['Circuit analysis requirements', 'Troubleshooting procedures'],
        labDescription: 'Hands-on circuit building and measurement exercises using resistor networks',
        learningObjectives: [
          'Calculate voltage, current, and resistance using Ohm\'s Law',
          'Analyze series and parallel circuits',
          'Apply Kirchhoff\'s voltage and current laws',
          'Identify common DC sources in aircraft systems'
        ],
        simulatorType: 'circuit'
      },
      {
        id: 'fe-m2',
        title: 'AC Theory & Waveforms',
        slug: 'ac-theory-waveforms',
        description: 'Explore alternating current characteristics, waveform analysis, and AC power in avionics applications.',
        estimatedMinutes: 105,
        hasLab: true,
        hasPart145Relevance: true,
        part145Topics: ['AC power system testing', 'Signal integrity verification'],
        labDescription: 'Waveform analysis using simulated oscilloscope displays',
        learningObjectives: [
          'Describe AC waveform characteristics (frequency, amplitude, phase)',
          'Calculate RMS, peak, and average values',
          'Understand power factor and its implications',
          'Identify AC sources in aircraft electrical systems'
        ],
        simulatorType: 'oscilloscope'
      },
      {
        id: 'fe-m3',
        title: 'Capacitance & Inductance',
        slug: 'capacitance-inductance',
        description: 'Study reactive components and their behavior in AC circuits, including filters and timing circuits.',
        estimatedMinutes: 90,
        hasLab: true,
        hasPart145Relevance: false,
        labDescription: 'RC and RL circuit time constant measurements',
        learningObjectives: [
          'Explain capacitor and inductor operation',
          'Calculate reactance and impedance',
          'Analyze RC and RL circuit responses',
          'Identify applications in avionics filtering'
        ],
        simulatorType: 'circuit'
      },
      {
        id: 'fe-m4',
        title: 'Transformers & Power Supplies',
        slug: 'transformers-power-supplies',
        description: 'Learn transformer principles and power supply design for aviation applications.',
        estimatedMinutes: 75,
        hasLab: true,
        hasPart145Relevance: true,
        part145Topics: ['Power supply testing procedures', 'Transformer inspection requirements'],
        labDescription: 'Power supply output measurement and ripple analysis',
        learningObjectives: [
          'Calculate transformer turns ratios and power transfer',
          'Understand rectification and filtering',
          'Analyze regulated power supply operation',
          'Test aircraft power supply systems'
        ],
        simulatorType: 'oscilloscope'
      },
      {
        id: 'fe-m5',
        title: 'Semiconductor Theory',
        slug: 'semiconductor-theory',
        description: 'Explore diodes, transistors, and integrated circuits used in modern avionics.',
        estimatedMinutes: 120,
        hasLab: true,
        hasPart145Relevance: false,
        labDescription: 'Diode and transistor characteristic curve analysis',
        learningObjectives: [
          'Describe semiconductor material properties',
          'Analyze diode applications and testing',
          'Understand transistor operation modes',
          'Identify IC packages and handling procedures'
        ],
        simulatorType: 'circuit'
      },
      {
        id: 'fe-m6',
        title: 'Digital Logic & Data Buses',
        slug: 'digital-logic-data-buses',
        description: 'Master digital electronics fundamentals and aircraft data bus protocols.',
        estimatedMinutes: 135,
        hasLab: true,
        hasPart145Relevance: true,
        part145Topics: ['ARINC 429 testing', 'Data bus verification procedures'],
        labDescription: 'Logic gate simulation and data bus protocol analysis',
        learningObjectives: [
          'Apply Boolean algebra and logic gates',
          'Understand flip-flops and counters',
          'Analyze ARINC 429 and ARINC 629 protocols',
          'Interpret data bus waveforms'
        ],
        simulatorType: 'circuit'
      },
      {
        id: 'fe-m7',
        title: 'Multimeter Mastery Lab',
        slug: 'multimeter-mastery-lab',
        description: 'Comprehensive hands-on training for professional multimeter usage in avionics troubleshooting.',
        estimatedMinutes: 90,
        hasLab: true,
        hasPart145Relevance: true,
        part145Topics: ['Calibration requirements', 'Approved test equipment usage'],
        labDescription: 'Complete multimeter operation training with realistic scenarios',
        learningObjectives: [
          'Select appropriate measurement ranges',
          'Perform voltage, current, and resistance measurements',
          'Test diodes and continuity',
          'Troubleshoot circuits using systematic approaches'
        ],
        simulatorType: 'multimeter'
      },
      {
        id: 'fe-m8',
        title: 'Oscilloscope Operations',
        slug: 'oscilloscope-operations',
        description: 'Advanced waveform analysis techniques using digital oscilloscopes.',
        estimatedMinutes: 105,
        hasLab: true,
        hasPart145Relevance: true,
        part145Topics: ['Signal verification procedures', 'Test equipment certification'],
        labDescription: 'Interactive oscilloscope simulator with real-world signal scenarios',
        learningObjectives: [
          'Configure oscilloscope settings for optimal display',
          'Measure frequency, amplitude, and phase',
          'Capture and analyze transient signals',
          'Document test results properly'
        ],
        simulatorType: 'oscilloscope'
      }
    ]
  },
  {
    id: 'fundamentals-maintenance',
    title: 'Fundamentals of Maintenance',
    slug: 'fundamentals-of-maintenance',
    description: 'Develop essential maintenance skills including regulatory compliance, documentation, safety, and hands-on repair techniques.',
    category: 'Maintenance Practices',
    icon: 'Wrench',
    colorScheme: 'from-blue-500 to-cyan-500',
    modules: [
      {
        id: 'fm-m1',
        title: 'Part 145 Regulations',
        slug: 'part-145-regulations',
        description: 'Comprehensive overview of FAA Part 145 requirements for repair station operations.',
        estimatedMinutes: 120,
        hasLab: false,
        hasPart145Relevance: true,
        part145Topics: [
          'Organization and personnel requirements',
          'Housing and facilities',
          'Training requirements',
          'Quality control systems'
        ],
        learningObjectives: [
          'Understand Part 145 organizational structure',
          'Identify personnel qualification requirements',
          'Explain quality control system elements',
          'Navigate FAA regulatory documentation'
        ],
        simulatorType: 'documentation'
      },
      {
        id: 'fm-m2',
        title: 'Documentation & Record Keeping',
        slug: 'documentation-record-keeping',
        description: 'Master aviation maintenance documentation requirements and best practices.',
        estimatedMinutes: 90,
        hasLab: true,
        hasPart145Relevance: true,
        part145Topics: [
          'Work order documentation',
          'Technical data requirements',
          'Record retention policies',
          '8130-3 tag procedures'
        ],
        labDescription: 'Complete sample maintenance documentation exercises',
        learningObjectives: [
          'Create compliant maintenance work orders',
          'Document component installations properly',
          'Generate airworthiness approval tags',
          'Maintain accurate training records'
        ],
        simulatorType: 'documentation'
      },
      {
        id: 'fm-m3',
        title: 'Safety Practices & Human Factors',
        slug: 'safety-practices-human-factors',
        description: 'Essential safety protocols and human factors awareness for aviation maintenance.',
        estimatedMinutes: 75,
        hasLab: false,
        hasPart145Relevance: true,
        part145Topics: [
          'ESD protection requirements',
          'Chemical handling procedures',
          'Error prevention systems',
          'Fatigue management'
        ],
        learningObjectives: [
          'Implement ESD protection procedures',
          'Identify human factors in maintenance errors',
          'Apply safety protocols for hazardous materials',
          'Recognize fatigue-related performance issues'
        ]
      },
      {
        id: 'fm-m4',
        title: 'Inspection Techniques',
        slug: 'inspection-techniques',
        description: 'Learn visual and instrument-aided inspection methods for avionics components.',
        estimatedMinutes: 90,
        hasLab: true,
        hasPart145Relevance: true,
        part145Topics: [
          'Incoming inspection requirements',
          'Visual inspection standards',
          'NDT requirements',
          'Inspection documentation'
        ],
        labDescription: 'Virtual inspection exercises with defect identification scenarios',
        learningObjectives: [
          'Perform systematic visual inspections',
          'Use magnification equipment properly',
          'Identify common component defects',
          'Document inspection findings accurately'
        ],
        simulatorType: 'inspection'
      },
      {
        id: 'fm-m5',
        title: 'Tooling & Test Equipment',
        slug: 'tooling-test-equipment',
        description: 'Proper selection, use, and care of avionics maintenance tools and test equipment.',
        estimatedMinutes: 75,
        hasLab: true,
        hasPart145Relevance: true,
        part145Topics: [
          'Tool calibration requirements',
          'Test equipment control',
          'Equipment certification',
          'Calibration intervals'
        ],
        labDescription: 'Tool identification and proper usage exercises',
        learningObjectives: [
          'Select appropriate tools for specific tasks',
          'Understand calibration requirements and intervals',
          'Properly maintain and store tools',
          'Verify test equipment certification status'
        ]
      },
      {
        id: 'fm-m6',
        title: 'Wire Maintenance & Repair',
        slug: 'wire-maintenance-repair',
        description: 'Aircraft wire inspection, repair, and fabrication techniques per industry standards.',
        estimatedMinutes: 120,
        hasLab: true,
        hasPart145Relevance: true,
        part145Topics: [
          'Wire inspection criteria',
          'Approved repair methods',
          'Wire identification systems',
          'Splicing requirements'
        ],
        labDescription: 'Wire stripping, crimping, and splicing practice exercises',
        learningObjectives: [
          'Identify wire types and applications',
          'Perform proper wire stripping and termination',
          'Execute approved splice repairs',
          'Apply wire protection and routing standards'
        ]
      },
      {
        id: 'fm-m7',
        title: 'Connector Technology',
        slug: 'connector-technology',
        description: 'Comprehensive training on aircraft connector types, assembly, and maintenance.',
        estimatedMinutes: 105,
        hasLab: true,
        hasPart145Relevance: true,
        part145Topics: [
          'Connector inspection standards',
          'Contact replacement procedures',
          'Environmental sealing requirements',
          'Connector documentation'
        ],
        labDescription: 'Connector pin insertion/extraction and inspection exercises',
        learningObjectives: [
          'Identify connector families and applications',
          'Perform contact insertion and extraction',
          'Inspect and clean connectors properly',
          'Apply proper torque and safety wire'
        ]
      },
      {
        id: 'fm-m8',
        title: 'Environmental Protection',
        slug: 'environmental-protection',
        description: 'Protecting avionics from moisture, vibration, EMI, and other environmental factors.',
        estimatedMinutes: 60,
        hasLab: false,
        hasPart145Relevance: true,
        part145Topics: [
          'Environmental testing requirements',
          'Sealing and bonding specifications',
          'EMI/RFI protection',
          'Vibration isolation'
        ],
        learningObjectives: [
          'Understand environmental threats to avionics',
          'Apply moisture protection techniques',
          'Implement EMI shielding practices',
          'Ensure proper component mounting'
        ]
      }
    ]
  },
  {
    id: 'fundamentals-avionics',
    title: 'Fundamentals of Avionics Systems',
    slug: 'fundamentals-of-avionics-systems',
    description: 'Comprehensive coverage of flight instruments, navigation, communication, and integrated cockpit systems.',
    category: 'Avionics Systems',
    icon: 'Plane',
    colorScheme: 'from-purple-500 to-pink-500',
    modules: [
      {
        id: 'fa-m1',
        title: 'Pitot-Static Systems',
        slug: 'pitot-static-systems',
        description: 'Understanding air data systems including altimeters, airspeed indicators, and vertical speed indicators.',
        estimatedMinutes: 90,
        hasLab: true,
        hasPart145Relevance: true,
        part145Topics: [
          'Pitot-static leak testing',
          'Altimeter calibration requirements',
          'RVSM compliance testing',
          'Test equipment certification'
        ],
        labDescription: 'Virtual pitot-static system leak check and altimeter calibration',
        learningObjectives: [
          'Explain pitot-static system principles',
          'Interpret altimeter, airspeed, and VSI indications',
          'Perform system leak tests',
          'Understand RVSM requirements'
        ],
        simulatorType: 'avionics'
      },
      {
        id: 'fa-m2',
        title: 'Gyroscopic Instruments',
        slug: 'gyroscopic-instruments',
        description: 'Principles and maintenance of attitude indicators, heading indicators, and turn coordinators.',
        estimatedMinutes: 75,
        hasLab: true,
        hasPart145Relevance: true,
        part145Topics: [
          'Gyro overhaul intervals',
          'Vacuum system testing',
          'Calibration procedures',
          'Installation alignment'
        ],
        labDescription: 'Gyroscopic instrument operation and failure mode simulation',
        learningObjectives: [
          'Describe gyroscopic principles',
          'Identify gyro-driven vs electrically-driven instruments',
          'Recognize instrument failure modes',
          'Perform basic operational tests'
        ],
        simulatorType: 'avionics'
      },
      {
        id: 'fa-m3',
        title: 'Transponder & ADS-B',
        slug: 'transponder-adsb',
        description: 'Secondary surveillance radar systems and Automatic Dependent Surveillance-Broadcast.',
        estimatedMinutes: 105,
        hasLab: true,
        hasPart145Relevance: true,
        part145Topics: [
          'Transponder testing requirements',
          'ADS-B Out compliance testing',
          '91.413 biennial requirements',
          'Test set certification'
        ],
        labDescription: 'Transponder reply analysis and ADS-B message decoding',
        learningObjectives: [
          'Explain Mode A, C, and S operation',
          'Understand ADS-B Out requirements',
          'Perform transponder functional tests',
          'Interpret test equipment readings'
        ],
        simulatorType: 'avionics'
      },
      {
        id: 'fa-m4',
        title: 'Communication Systems',
        slug: 'communication-systems',
        description: 'VHF/UHF communications, intercom systems, and audio management.',
        estimatedMinutes: 90,
        hasLab: true,
        hasPart145Relevance: true,
        part145Topics: [
          'Comm radio testing',
          'Audio panel troubleshooting',
          'Antenna system inspection',
          'VSWR testing'
        ],
        labDescription: 'Communication system testing and audio routing configuration',
        learningObjectives: [
          'Understand VHF/UHF propagation',
          'Analyze communication system architecture',
          'Perform receiver sensitivity tests',
          'Measure transmitter power output'
        ],
        simulatorType: 'avionics'
      },
      {
        id: 'fa-m5',
        title: 'Navigation Systems (VOR/ILS)',
        slug: 'navigation-systems-vor-ils',
        description: 'VHF Omnidirectional Range and Instrument Landing System principles and maintenance.',
        estimatedMinutes: 105,
        hasLab: true,
        hasPart145Relevance: true,
        part145Topics: [
          'VOR receiver testing',
          'ILS receiver certification',
          'Operational flight checks',
          'Documentation requirements'
        ],
        labDescription: 'VOR and ILS signal simulation and receiver testing',
        learningObjectives: [
          'Explain VOR navigation principles',
          'Understand ILS localizer and glideslope',
          'Perform receiver accuracy tests',
          'Interpret navigation displays'
        ],
        simulatorType: 'avionics'
      },
      {
        id: 'fa-m6',
        title: 'GPS & WAAS',
        slug: 'gps-waas',
        description: 'Global Positioning System and Wide Area Augmentation System for precision navigation.',
        estimatedMinutes: 90,
        hasLab: true,
        hasPart145Relevance: true,
        part145Topics: [
          'GPS database updates',
          'WAAS certification requirements',
          'LPV approach capability',
          'Installation verification'
        ],
        labDescription: 'GPS receiver testing and WAAS capability verification',
        learningObjectives: [
          'Understand GPS satellite constellation',
          'Explain WAAS integrity and accuracy',
          'Verify database currency',
          'Test receiver acquisition and tracking'
        ],
        simulatorType: 'avionics'
      },
      {
        id: 'fa-m7',
        title: 'Autopilot Systems',
        slug: 'autopilot-systems',
        description: 'Flight control systems from basic wing levelers to fully integrated flight management.',
        estimatedMinutes: 120,
        hasLab: true,
        hasPart145Relevance: true,
        part145Topics: [
          'Autopilot rigging procedures',
          'Servo testing',
          'Flight control computer testing',
          'Operational checkout requirements'
        ],
        labDescription: 'Autopilot mode selection and servo response simulation',
        learningObjectives: [
          'Describe autopilot system architecture',
          'Understand servo operation',
          'Identify autopilot modes and functions',
          'Perform basic system tests'
        ],
        simulatorType: 'avionics'
      },
      {
        id: 'fa-m8',
        title: 'Glass Cockpit & EFIS',
        slug: 'glass-cockpit-efis',
        description: 'Electronic Flight Instrument Systems and integrated avionics suites.',
        estimatedMinutes: 105,
        hasLab: true,
        hasPart145Relevance: true,
        part145Topics: [
          'Display unit testing',
          'System software updates',
          'Configuration management',
          'MEL considerations'
        ],
        labDescription: 'EFIS display interpretation and system configuration',
        learningObjectives: [
          'Understand PFD and MFD functions',
          'Analyze system architecture',
          'Interpret synthetic vision displays',
          'Perform display unit tests'
        ],
        simulatorType: 'avionics'
      }
    ]
  }
]

// Helper functions
export function getCourseBySlug(slug: string): Course | undefined {
  return caetCurriculum.find(course => course.slug === slug)
}

export function getModuleBySlug(courseSlug: string, moduleSlug: string): Module | undefined {
  const course = getCourseBySlug(courseSlug)
  return course?.modules.find(module => module.slug === moduleSlug)
}

export function getNextModule(courseSlug: string, currentModuleSlug: string): { course: Course; module: Module } | null {
  const courseIndex = caetCurriculum.findIndex(c => c.slug === courseSlug)
  if (courseIndex === -1) return null

  const course = caetCurriculum[courseIndex]
  const moduleIndex = course.modules.findIndex(m => m.slug === currentModuleSlug)

  if (moduleIndex === -1) return null

  // Check if there's a next module in the same course
  if (moduleIndex < course.modules.length - 1) {
    return {
      course,
      module: course.modules[moduleIndex + 1]
    }
  }

  // Check if there's a next course
  if (courseIndex < caetCurriculum.length - 1) {
    const nextCourse = caetCurriculum[courseIndex + 1]
    return {
      course: nextCourse,
      module: nextCourse.modules[0]
    }
  }

  return null
}

export function getPreviousModule(courseSlug: string, currentModuleSlug: string): { course: Course; module: Module } | null {
  const courseIndex = caetCurriculum.findIndex(c => c.slug === courseSlug)
  if (courseIndex === -1) return null

  const course = caetCurriculum[courseIndex]
  const moduleIndex = course.modules.findIndex(m => m.slug === currentModuleSlug)

  if (moduleIndex === -1) return null

  // Check if there's a previous module in the same course
  if (moduleIndex > 0) {
    return {
      course,
      module: course.modules[moduleIndex - 1]
    }
  }

  // Check if there's a previous course
  if (courseIndex > 0) {
    const prevCourse = caetCurriculum[courseIndex - 1]
    return {
      course: prevCourse,
      module: prevCourse.modules[prevCourse.modules.length - 1]
    }
  }

  return null
}

export function getTotalCurriculumStats() {
  let totalModules = 0
  let totalMinutes = 0
  let totalLabs = 0

  caetCurriculum.forEach(course => {
    totalModules += course.modules.length
    course.modules.forEach(module => {
      totalMinutes += module.estimatedMinutes
      if (module.hasLab) totalLabs++
    })
  })

  return {
    totalCourses: caetCurriculum.length,
    totalModules,
    totalMinutes,
    totalLabs,
    totalHours: Math.round(totalMinutes / 60)
  }
}
