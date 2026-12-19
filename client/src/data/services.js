const asset = (path) => `${import.meta.env.BASE_URL}${path}`;

export const OFFICE_INFO = {
  brand: 'Passport Expert',
  phoneDisplay: '+91 90824 14531',
  phoneHref: 'tel:+919082414531',
  whatsappNumber: '919082414531',
  hours: 'Open Daily â€¢ 10:00 AM â€“ 10:00 PM',
  shortLocation: 'Antop Hill, Mumbai 400037',
  address:
    'Shinde House, Barkat Ali Dargah Rd, near Panchavati Bar, Jaikar Wadi, Nandkarni Park, Antop Hill, Mumbai, Maharashtra 400037',
  mapsUrl:
    'https://maps.google.com/maps?udm&fvr=1&pvq=Cg0vZy8xMXp6MHBwY3lqIhUKD3Bhc3Nwb3J0IGV4cGVydBACGAOJATGzd-jkcQSz&lqi=Cg9wYXNzcG9ydCBleHBlcnRIsN_qivi-gIAIWhkQABABGAAYASIPcGFzc3BvcnQgZXhwZXJ0kgENaW50ZXJuZXRfY2FmZQ&vet=10CAAQoqAOahcKEwjwsdXN8tyYAxUAAAAAHQAAAAAQDQ..i&cs=1&um=1&ie=UTF-8&fb=1&gl=in&sa=X&ftid=0x3be7cf005dc7fbdd:0xb30471e4e877b331',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Shinde+House,+Barkat+Ali+Dargah+Rd,+Antop+Hill,+Mumbai,+Maharashtra+400037&t=&z=16&ie=UTF8&iwloc=&output=embed',
  rating: '5.0',
  reviewCount: '6 Google Reviews',
};

export const SERVICES = [
  {
    id: 'passport',
    number: '01',
    title: 'Passport Services',
    shortTitle: 'Passport & Tatkaal',
    tagline: 'Fresh, Renewal, Tatkaal & Damaged Re-issue',
    description:
      'Complete Passport Seva form preparation, PSK / POPSK appointment slot booking, Tatkaal Annexure-F review, and pre-visit document checks.',
    timeline: 'Normal: 15â€“25 Days | Tatkaal: 3â€“7 Working Days',
    appointmentNote:
      'Applicants visit the nearest PSK or POPSK once for biometrics; we prepare your entire file and schedule the slot.',
    iconName: 'BookOpenCheck',
    image: asset('images/service-passport.webp'),
    subServices: [
      'Fresh Passport (Adult & Minor)',
      'Renewal / Pages Exhausted / Validity Expiry',
      'Tatkaal Priority Processing',
      'Lost, Stolen, or Damaged Re-issue',
      'Spouse Name, Address & ECNR Updates',
    ],
    checklist: [
      {
        category: 'Identity & Date of Birth Proof',
        items: [
          'Aadhaar Card / e-Aadhaar (required for Tatkaal)',
          'PAN Card or Voter ID (EPIC)',
          'Birth Certificate or 10th Marksheet (for DOB)',
        ],
      },
      {
        category: 'Current Address Proof',
        items: [
          'Aadhaar Card, Electricity/Water Bill, or Registered Rent Agreement (>1 year)',
          'Nationalised Bank Passbook with photo and latest branch stamp',
        ],
      },
      {
        category: 'Renewal, Minor & Lost Cases',
        items: [
          'Original Old Passport + self-attested copy of first & last two pages',
          'Police FIR Copy + Annexure-F Affidavit (Lost / Damaged)',
          'Annexure-D & both parentsâ€™ passports (Minor applications)',
        ],
      },
    ],
    steps: [
      'Audit proofs for name/spelling consistency across Aadhaar & 10th certificate',
      'Submit error-free application on Passport Seva & pay govt challan',
      'Book nearest PSK / POPSK slot and share your pre-arranged folder checklist',
    ],
  },
  {
    id: 'aadhaar',
    number: '02',
    title: 'Aadhaar Card Services',
    shortTitle: 'Aadhaar Updates',
    tagline: 'New Enrolment, Biometric & Address Updates',
    description:
      'UIDAI-compliant document verification, address update filing, Seva Kendra appointment scheduling, and PVC card or e-Aadhaar support.',
    timeline: 'Demographic: 5â€“15 Days | Biometric: 15â€“30 Days',
    appointmentNote:
      'Biometric & mobile-linking updates require an in-person Aadhaar Seva Kendra visit; address updates can be filed online.',
    iconName: 'Fingerprint',
    image: asset('images/service-civic.webp'),
    subServices: [
      'Name, DOB, Gender & Address Correction',
      'Mobile Number & Email Update Slot Prep',
      'Bal Aadhaar & 5/15-Year Biometric Update',
      '10-Year Document Update (PoI / PoA Compliance)',
      'Aadhaar PVC Card Order & SRN Tracking',
    ],
    checklist: [
      {
        category: 'Proof of Identity (PoI)',
        items: [
          'Valid Indian Passport, PAN Card, Voter ID, or Driving Licence',
          'Gazette Notification (if changing full name after marriage or legally)',
        ],
      },
      {
        category: 'Proof of Address (PoA)',
        items: [
          'Passport, Bank Statement (<3 months), or Electricity/Gas Bill (<3 months)',
          'Registered Rent Agreement or Head of Family (HoF) Declaration',
        ],
      },
    ],
    steps: [
      'Verify document against the latest UIDAI accepted PoI/PoA list',
      'File online address update or book an Aadhaar Seva Kendra slot',
      'Track SRN until updated e-Aadhaar & PVC card are delivered',
    ],
  },
  {
    id: 'pan',
    number: '03',
    title: 'PAN Card Services',
    shortTitle: 'PAN Card Services',
    tagline: 'New PAN (49A/49AA), Corrections & Reprint',
    description:
      'NSDL & UTIITSL filing for fresh resident or NRI PAN cards, spelling or father-name corrections, Aadhaar linking, and duplicate card reprints.',
    timeline: 'e-PAN: 3â€“5 Working Days | Physical Card: 10â€“15 Days',
    appointmentNote:
      'Handled completely online via Aadhaar e-KYC or neat physical form submission without office queues.',
    iconName: 'CreditCard',
    image: asset('images/service-passport.webp'),
    subServices: [
      'New PAN (Form 49A Resident / 49AA NRI)',
      'Name, Fatherâ€™s Name, DOB & Signature Updates',
      'Lost / Damaged PAN Physical Card Reprint',
      'Aadhaarâ€“PAN Linking & Inoperative PAN Fix',
    ],
    checklist: [
      {
        category: 'Identity & DOB Documents',
        items: [
          'Aadhaar Card (linked mobile OTP for paperless e-Sign)',
          'Passport, Birth Certificate, or 10th Certificate (for DOB proof)',
        ],
      },
      {
        category: 'For Corrections / NRI Applicants',
        items: [
          'Copy of existing PAN Card or Allotment Letter',
          'Two passport-size white-background photographs',
          'Passport + Overseas Address Proof (Form 49AA)',
        ],
      },
    ],
    steps: [
      'Cross-check Aadhaar & Income Tax database spelling before filing',
      'Submit Form 49A or CSF correction with clean scanned attachments',
      'Track NSDL/UTIITSL acknowledgement until e-PAN & card dispatch',
    ],
  },
  {
    id: 'birth',
    number: '04',
    title: 'Birth Certificate Assistance',
    shortTitle: 'Birth Certificate',
    tagline: 'New Registration, Corrections & Delayed Entry',
    description:
      'Municipal Corporation & CRS portal filing, clerical name or date spelling corrections, NABC procurement, and SDM-ordered delayed registrations.',
    timeline: 'Correction: 10â€“21 Days | Delayed Entry: 25â€“45 Days',
    appointmentNote:
      'Rules differ across MCD, NDMC, BMC, and State CRS offices; we prepare the complete affidavit and SDM file.',
    iconName: 'Baby',
    image: asset('images/service-civic.webp'),
    subServices: [
      'Newborn Registration & Child Name Addition',
      'Child or Parentsâ€™ Name Spelling Corrections',
      'Delayed Birth Registration (>1 Year) via SDM Order',
      'Non-Availability Certificate (NABC) for PR / Visas',
    ],
    checklist: [
      {
        category: 'Standard Registration / Correction',
        items: [
          'Hospital Discharge Slip / Birth Summary',
          'Parentsâ€™ Aadhaar Cards & Marriage Proof',
          'School Leaving / 10th Certificate (for adult corrections)',
        ],
      },
      {
        category: 'Delayed Entry (>1 Year)',
        items: [
          'Notarized Affidavit stating exact date & place of birth',
          'Municipal Non-Availability of Birth Certificate (NABC)',
          'Two local witness ID proofs (where mandated)',
        ],
      },
    ],
    steps: [
      'Check municipal jurisdiction and existing CRS record status',
      'Draft notarized affidavits and submit Registrar / SDM application pack',
      'Follow up until QR-verified digital Birth Certificate is issued',
    ],
  },
  {
    id: 'marriage',
    number: '05',
    title: 'Marriage Certificate Assistance',
    shortTitle: 'Marriage Certificate',
    tagline: 'SDM Registration, Gazette Name Change & Apostille',
    description:
      'Hindu & Special Marriage Act registration at the SDM office, official Gazette name-change filing, and MEA Apostille for dependent visas.',
    timeline: 'SDM Certificate: 7â€“15 Days | Gazette: 20â€“35 Days',
    appointmentNote:
      'Both spouses and two witnesses visit the SDM office once on the confirmed appointment date.',
    iconName: 'HeartHandshake',
    image: asset('images/about-consultation.webp'),
    subServices: [
      'SDM / Court Marriage Registration (Hindu & Special Act)',
      'Post-Marriage Name Change & Official Gazette',
      'MEA Apostille & Embassy Attestation for Visas',
      'Tatkaal Marriage Registration File Preparation',
    ],
    checklist: [
      {
        category: 'Bride & Groom Proofs',
        items: [
          'Age Proof (Passport, 10th Marksheet, or Birth Certificate)',
          'Address Proof (Aadhaar, Voter ID, or Passport)',
          'Wedding Invitation Card + 4 Joint Marriage Photographs',
          'Priest / Temple / Arya Samaj Certificate (if already married)',
        ],
      },
      {
        category: 'Witnesses & Special Cases',
        items: [
          'Aadhaar & PAN Card copies of 2 Witnesses (present at SDM)',
          'Divorce Decree or Death Certificate (if previously married)',
        ],
      },
    ],
    steps: [
      'Verify eligibility under Hindu Marriage Act or Special Marriage Act',
      'File SDM portal application, prepare affidavits, and lock appointment date',
      'Collect registered certificate and complete Gazette / Apostille if needed',
    ],
  },
  {
    id: 'pcc',
    number: '06',
    title: 'Police Verification & PCC',
    shortTitle: 'Police Verification & PCC',
    tagline: 'Passport PCC, Clearance & Legal Affidavits',
    description:
      'Police Clearance Certificate (PCC) filing for overseas jobs, PR, or study permits, plus pending police verification resolution and legal affidavits.',
    timeline: 'PSK PCC: 7â€“18 Working Days (Depends on Police Report)',
    appointmentNote:
      'Includes complete SHO/SP verification document preparation to prevent address or tenant objections.',
    iconName: 'ShieldCheck',
    image: asset('images/service-passport.webp'),
    subServices: [
      'Passport Seva PCC (Work Permit, PR, Employment)',
      'Pending / Adverse Police Verification Resolution',
      'Legal Affidavits (Annexure-E, F, G, One & Same Person)',
      'Tenant Address & Landlord NOC Compliance File',
    ],
    checklist: [
      {
        category: 'Core PCC Requirements',
        items: [
          'Original Valid Passport + Self-attested Copy',
          'Current Residence Proof (if living away from passport address)',
          'Job Offer Letter, Visa Invitation, or PR File Reference',
        ],
      },
      {
        category: 'Police Station Verification Kit',
        items: [
          'Registered Rent Agreement & Landlord NOC (for rented homes)',
          'Notarized / Magistrate Annexures as required by RPO',
        ],
      },
    ],
    steps: [
      'Check passport address vs. current stay jurisdiction',
      'Book PSK PCC appointment and assemble police verification kit',
      'Track RPO & local police clearance status until PCC issuance',
    ],
  },
];

export const APPLICATION_STAGES = [
  {
    key: 'received',
    label: 'Received',
    shortLabel: 'Received',
    description: 'Inquiry and basic case details logged at our desk.',
  },
  {
    key: 'verification',
    label: 'Under Verification',
    shortLabel: 'Verification',
    description: 'Document proofs checked against RPO / UIDAI / SDM rules.',
  },
  {
    key: 'submitted',
    label: 'Submitted to Govt Portal',
    shortLabel: 'Filed',
    description: 'Application filed cleanly and government fee receipt generated.',
  },
  {
    key: 'appointment',
    label: 'Appointment Scheduled',
    shortLabel: 'Appointment',
    description: 'PSK / SDM / Seva Kendra visit slot confirmed with folder guide.',
  },
  {
    key: 'completed',
    label: 'Dispatched / Completed',
    shortLabel: 'Completed',
    description: 'Process completed and final document / certificate issued.',
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Share Requirement',
    description:
      'Pick a service from the Document Advisor or request a callback. You never have to enter raw Aadhaar or PAN numbers on our public form.',
  },
  {
    number: '02',
    title: 'Document Audit & Filing',
    description:
      'A case specialist checks your name, DOB, and address proofs for mismatches, prepares affidavits if needed, and files your portal form.',
  },
  {
    number: '03',
    title: 'Visit Slot & Delivery',
    description:
      'You receive a confirmed appointment date, an ordered checklist folder for the counter, and live updates until delivery.',
  },
];

export const TRUST_METRICS = [
  { value: '15,000+', label: 'Files Processed' },
  { value: '99.4%', label: 'First-Visit Approval' },
  { value: '10+ Yrs', label: 'Field Experience' },
];

export const TESTIMONIALS = [
  {
    name: 'Vikramaditya Mehta',
    location: 'South Delhi â€¢ Tatkaal Passport',
    quote:
      'My passport got water-damaged five days before a work trip to Dubai. Their desk spotted the exact Annexure-F requirement, booked a next-morning PSK slot, and I received the new booklet in four working days.',
  },
  {
    name: 'Ananya Krishnan',
    location: 'Bengaluru â€¢ Marriage Certificate & Apostille',
    quote:
      'We needed an SDM marriage certificate and MEA Apostille for a German dependent visa. Every witness affidavit and photo size was checked beforehandâ€”one visit to the SDM office and done.',
  },
  {
    name: 'Harpreet Singh Gill',
    location: 'Chandigarh â€¢ Birth Correction & PCC',
    quote:
      'A one-letter spelling mismatch between my birth certificate and passport held up my PR file. They handled the Gazette notification, corrected the record, and saw my PCC through cleanly.',
  },
];

export const GUIDES = [
  {
    tag: 'Passport Guide',
    title: 'Tatkaal vs. Normal Passport: Which One Fits Your Travel Date?',
    summary:
      'Understand the 3 mandatory ID proofs required for Tatkaal, when Annexure-F applies, and how post-police verification works.',
    image: asset('images/service-passport.webp'),
    serviceId: 'passport',
  },
  {
    tag: 'Verification Tips',
    title: 'How to Clear Police Verification Without Objections or Delays',
    summary:
      'Living in a rented flat or recently moved cities? Here are the exact landlord NOC and rent agreement rules SHO offices look for.',
    image: asset('images/about-consultation.webp'),
    serviceId: 'pcc',
  },
  {
    tag: 'Civic Records',
    title: 'Fixing Name & Date of Birth Mismatches Before Applying',
    summary:
      'A mismatch between Aadhaar, PAN, and 10th certificates is the #1 reason PSK counters put files on hold. Learn the clean fix order.',
    image: asset('images/service-civic.webp'),
    serviceId: 'aadhaar',
  },
];

export const FAQS = [
  {
    q: 'Are you affiliated with Passport Seva or any Government of India portal?',
    a: 'No. Passport Expert is an independent private documentation consultancy. We assist citizens with document audits, form preparation, legal affidavits, and appointment scheduling so applications are not rejected for clerical errors.',
  },
  {
    q: 'What is the difference between Normal and Tatkaal Passport processing?',
    a: 'Normal applications usually take 15â€“25 working days including standard police verification. Tatkaal is meant for urgent travel (typically 3â€“7 working days after your PSK visit) and requires 3 prescribed identity proofs including Aadhaar, plus Annexure-F where applicable.',
  },
  {
    q: 'Do I have to visit the PSK, Aadhaar Kendra, or SDM office in person?',
    a: 'Yes, biometric capture (photo and fingerprints) and SDM marriage registration require your in-person attendance. Our job is to book your earliest suitable slot and hand you an exact, counter-ready folder so you finish in one visit.',
  },
  {
    q: 'Is my personal information safe when submitting an inquiry?',
    a: 'Yes. Our public callback form intentionally does not ask for raw Aadhaar, PAN, or Passport numbers. You only share your contact details and service type; document checks happen directly with your assigned specialist.',
  },
  {
    q: 'How do I get updates on my application after visiting your office?',
    a: 'You can call or WhatsApp our Mumbai desk directly on +91 90824 14531 anytime between 10:00 AM and 10:00 PM, or log into your Client Portal for checklist updates and specialist remarks.',
  },
];

export const SERVICE_DROPDOWN_OPTIONS = SERVICES.map((s) => s.title);
