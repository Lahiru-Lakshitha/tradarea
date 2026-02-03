export interface Job {
  id: string;
  title: string;
  department: string;
  location: string;
  type: 'Full-time' | 'Part-time' | 'Contract';
  description: string;
  responsibilities: string[];
  requirements: string[];
  benefits: string[];
  postedDate: string;
}

export const jobs: Job[] = [
  {
    id: 'sales-executive-1',
    title: 'Sales Executive',
    department: 'Sales & Marketing',
    location: 'Colombo, Sri Lanka',
    type: 'Full-time',
    description: 'We are looking for a dynamic Sales Executive to join our team and drive business growth in the security seals and office supplies sector.',
    responsibilities: [
      'Develop and maintain relationships with B2B clients',
      'Identify new business opportunities in logistics, manufacturing, and corporate sectors',
      'Present and demonstrate our product range to potential clients',
      'Negotiate contracts and close deals',
      'Achieve monthly and quarterly sales targets',
      'Prepare sales reports and market analysis'
    ],
    requirements: [
      'Bachelor\'s degree in Business, Marketing, or related field',
      '2+ years of B2B sales experience',
      'Strong communication and negotiation skills',
      'Knowledge of logistics or manufacturing industry is a plus',
      'Valid driver\'s license',
      'Proficiency in English and Sinhala'
    ],
    benefits: [
      'Competitive salary with commission',
      'Health insurance',
      'Professional development opportunities',
      'Company vehicle for field work',
      'Performance bonuses'
    ],
    postedDate: '2024-01-15'
  },
  {
    id: 'warehouse-supervisor-1',
    title: 'Warehouse Supervisor',
    department: 'Operations',
    location: 'Colombo, Sri Lanka',
    type: 'Full-time',
    description: 'Seeking an experienced Warehouse Supervisor to oversee our inventory management and ensure efficient warehouse operations.',
    responsibilities: [
      'Supervise daily warehouse operations and staff',
      'Manage inventory levels and stock accuracy',
      'Coordinate with sales and procurement teams',
      'Ensure proper handling and storage of security seals',
      'Implement safety protocols and procedures',
      'Optimize warehouse layout and processes'
    ],
    requirements: [
      'Diploma or degree in Supply Chain Management or related field',
      '3+ years of warehouse management experience',
      'Experience with inventory management systems',
      'Strong leadership and organizational skills',
      'Knowledge of health and safety regulations',
      'Ability to work flexible hours when required'
    ],
    benefits: [
      'Competitive salary package',
      'Health and life insurance',
      'Annual performance bonus',
      'Career advancement opportunities',
      'Training and certification support'
    ],
    postedDate: '2024-01-10'
  },
  {
    id: 'customer-service-1',
    title: 'Customer Service Representative',
    department: 'Customer Support',
    location: 'Colombo, Sri Lanka',
    type: 'Full-time',
    description: 'Join our customer service team to provide exceptional support to our valued B2B clients across various industries.',
    responsibilities: [
      'Handle customer inquiries via phone, email, and chat',
      'Process orders and track shipments',
      'Resolve customer complaints professionally',
      'Provide product information and recommendations',
      'Maintain accurate customer records',
      'Coordinate with sales and operations teams'
    ],
    requirements: [
      'Bachelor\'s degree or equivalent experience',
      '1+ years of customer service experience',
      'Excellent communication skills in English and Sinhala',
      'Proficiency in MS Office and CRM systems',
      'Problem-solving attitude',
      'Ability to work in a fast-paced environment'
    ],
    benefits: [
      'Competitive salary',
      'Health insurance coverage',
      'Paid training programs',
      'Friendly work environment',
      'Growth opportunities'
    ],
    postedDate: '2024-01-20'
  },
  {
    id: 'accountant-1',
    title: 'Accounts Executive',
    department: 'Finance',
    location: 'Colombo, Sri Lanka',
    type: 'Full-time',
    description: 'We are seeking a detail-oriented Accounts Executive to manage our financial records and support business operations.',
    responsibilities: [
      'Manage accounts payable and receivable',
      'Prepare financial statements and reports',
      'Handle bank reconciliations',
      'Process invoices and payments',
      'Assist with audit preparations',
      'Maintain accurate financial records'
    ],
    requirements: [
      'Bachelor\'s degree in Accounting or Finance',
      'Part qualification in CIMA, ACCA, or CA preferred',
      '2+ years of accounting experience',
      'Proficiency in accounting software',
      'Strong analytical and numerical skills',
      'Attention to detail'
    ],
    benefits: [
      'Attractive salary package',
      'Professional development support',
      'Health insurance',
      'Study leave for professional exams',
      'Performance incentives'
    ],
    postedDate: '2024-01-18'
  }
];

export const departments = [
  'All Departments',
  'Sales & Marketing',
  'Operations',
  'Customer Support',
  'Finance',
  'IT & Technology'
];

export const employmentTypes = [
  'All Types',
  'Full-time',
  'Part-time',
  'Contract'
];
