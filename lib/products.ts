// Real products from Tradarea

export interface Product {
  id: string;
  name: string;
  category: 'security-seals' | 'office-it' | 'air-fresheners';
  subcategory?: string;
  description: string;
  image: string;
  images?: string[];
  features: string[];
  specifications?: Record<string, string>;
  dimensions?: string;
  applications?: string[];
  packaging?: string;
  colors?: string[];
}

export const securitySeals: Product[] = [
  {
    id: 'ball-lock-plastic-seal',
    name: 'Ball lock plastic strap double lock security seals',
    category: 'security-seals',


    description:
      'This is with standard number of 06 digits with an English alphabetic letter, made out of Polypropylene body and Acrylonitrile Butadiene Styrene lock bush with the length of 200mm. It is a fixed length seal and made of high-quality plastic material incorporating an engineered plastic jaw as the locking mechanism. The strap is smooth for easy handling and flexible yet durable. The locking mechanism is strong and weather resistant.Available Colours – Yellow, Blue, Green, Pink, white and any customizable colour',

    image: '/images/products/ball-lock-plastic-seal.jpg',
    images: [
      '/images/products/a-1.jpg',
      '/images/products/a-2.jpg',
      '/images/products/a-3.jpg',
      '/images/products/a-4.jpg'
    ],
    features: [
      'Tamper Evident',
      'Sequential Numbering',
      'Custom Logo & Name Printing',
      'Weather Resistant',
      'Fixed Length Seal'
    ],

    specifications: {
      Material: 'Body – Polypropylene (PP), Jaw – Engineered Plastic',
      Marking:
        'Laser Marking / Hot Stamping, Customize Name / Logo, Sequential Numbering, Laser Bar-coding',
      Locking: 'Double Lock Ball Mechanism'
    },

    dimensions:
      'Total Length: 200–212mm, Working Length: Approx. 180mm, Strap Width: Approx. 8mm, Strap Thickness: Approx. 1.2mm',

    applications: [
      'Container / Trucks',
      'Logistics & Transportation',
      'Warehouses',
      'Fire Door',
      'Cargo Handling'
    ],

    packaging:
      '1000 pieces per box (approx.), export carton packing',

    colors: ['Yellow', 'Blue', 'Green', 'Pink', 'White', 'Custom Colours Available']
  },
  //--------------------------------------------------------------------------------
  {
    id: 'bolt-container-seal-1',
    name: 'High Security Plastic Coated Bolt Seals',
    category: 'security-seals',

    description: 'This is with standard serial numbers of 06 digits with a letter "B", both steel PIN and CYLINDER are covered with Acrylonitrile Butadiene Styrene plastic with Bolt 70mm and cylinder 34mm in length. ISO/PAS 17712 Certified.',
    image: '/images/products/1.jpg', // replace with your local image
    images: [
      '/images/products/1.jpg',
      '/images/products/2.jpg',
      '/images/products/3.jpg',
      '/images/products/4.jpg'
    ],
    features: [
      'ISO/PAS 17712 Certified',
      'Steel PIN & Cylinder',
      'ABS Plastic Coated',
      'High Breaking Strength'
    ],
    specifications: {
      'Material': 'Bolt - Steel, Silver Zinc Plated Body & Spring, Steel Coating - ABS (Acrylonitrile Butadiene Styrene)',
      'Locking System': 'Metal Locking With Spring System',
      'Marking': 'Laser Printing - Consecutively numbers, Customer name, Logo, Barcoding'
    },
    dimensions: 'Length: Bolt - 70mm & Nut - 35mm',
    applications: [
      'Marine Container',
      'Transportation Lorries',
      'Warehousing doors',
      'Vehicles fuel tanks etc'
    ],
    packaging: '10 Pieces per carton, 250 Seals per box',
    colors: ['White', 'Yellow', 'Red', 'Blue']
  },
  //--------------------------------------------------------------------------------
  {
    id: 'metal-seal-2',
    name: 'High Security Metal Seal',
    category: 'security-seals',

    description: 'This is with standard number of 07 digits with a letter "D", made of Polypropylene body and Acrylonitrile Butadiene Styrene lock bush with a length of 300mm. It is a variable length seal made of high-quality plastic polypropylene incorporating a strong and durable stainless steel locking mechanism. The modified design improves the strength of the seal and the seal cover is made of translucent plastic to reveal evidence of tampering to the metal jaw of the seal.',
    image: '/images/products/8.jpg',
    images: [
      '/images/products/8.jpg',
      '/images/products/9.jpg',
      '/images/products/10.jpg',
      '/images/products/11.jpg'
    ],
    features: [
      'Tamper Evident',
      'Stainless Steel Locking Mechanism',
      'Sequential Numbering',
      'Variable Length Seal'
    ],
    specifications: {
      'Material': 'Tin-plated metal strip, plastic casing',
      'Marking': 'Laser Marking / Hot Stamping, Customize Name / Logo, Sequential Numbering, Laser Bar-coding'
    },
    dimensions: 'Total Length TOL: 240mm, Working Length WL: 200mm, Strap Thickness T: 0.1mm, Strap Width W: 10mm, Tag Length TL: 40mm, Tag Width TW: 20mm',
    applications: [
      'Postal Bags',
      'Cash Bags',
      'Oil Tankers'
    ],
    packaging: 'Quantity per box: 1000 pieces, Weight per box: 7.2kg, Box Dimension: 580 x 280 x 185',
    colors: ['White', 'Yellow', 'Green', 'Pink']
  },
  //--------------------------------------------------------------------------------
  {
    id: 'plastic-seal-slim-bag-1',
    name: 'Slim Bag Pull Tight Plastic Security Seals',
    category: 'security-seals',

    description: 'This is with standard number of 07 digits with a letter "D", made of Polypropylene body and Acrylonitrile Butadiene Styrene lock bush with a length of 330mm and width of 3mm. It is a variable length seal made of high quality plastic polypropylene incorporating a strong and durable stainless steel locking mechanism. The modified design improves the strength of the seal, while the seal cover is made of translucent plastic to reveal evidence of tampering to the metal jaw of the seal.',
    image: '/images/products/1s.jpg',
    images: [
      '/images/products/1s.jpg',
      '/images/products/2s.jpg',
      '/images/products/3s.jpg',
      '/images/products/4s.jpg'
    ],
    features: [
      'Tamper Evident',
      'Sequential Numbering',
      'Variable Length Seal',
      'Pull Tight Design'
    ],
    specifications: {
      'Material': 'Body – Polypropylene (PP), Jaw – Polyacetal',
      'Marking': 'Laser Marking / Hot Stamping, Customize Name / Logo, Sequential Numbering, Laser Bar-coding'
    },
    dimensions: 'Total Length TOL: 212mm, Working Length WL: 180mm, Strap Thickness T: 1.2mm, Strap Width W: 8mm, Tag Length TL: 110mm, Tag Width TW: 8mm',
    applications: [
      'Container / Trucks',
      'Refineries',
      'Fire Door'
    ],
    packaging: 'Quantity per box: 1000 pieces, Weight per box: 3.5kg, Box Dimension: 400 x 215 x 150',
    colors: ['Yellow']
  },
  //--------------------------------------------------------------------------------
  {
    id: 'plastic-seal-small-fang-1',
    name: 'Small Fang Plastic Strap Security Seals',
    category: 'security-seals',

    description: 'This is with standard number of 06 digits with a letter "M", made of Polypropylene body and metal locking bush with a length of 300mm and thickness of 2.04mm. It is of variable length tightening and made of high quality plastic incorporating stainless steel locking mechanism. The strap is smooth and flexible for easier handling and tightening. Meanwhile the locking mechanism is strong and weather resistant.',
    image: '/images/products/23.jpg',
    images: [
      '/images/products/23.jpg',
      '/images/products/22.jpg',
      '/images/products/21.jpg',
      '/images/products/20.jpg'
    ],
    features: [
      'Tamper Evident',
      'Sequential Numbering',
      'Variable Length Tightening',
      'Weather Resistant'
    ],
    specifications: {
      'Material': 'Body – Polypropylene (PP), Jaw – Stainless Steel',
      'Marking': 'Laser Marking / Hot Stamping, Customize Name / Logo, Sequential Numbering, Laser Bar-coding'
    },
    dimensions: 'Total Length TOL: 212mm, Working Length WL: 180mm, Strap Thickness T: 1.2mm, Strap Width W: 8mm, Tag Length TL: 110mm, Tag Width TW: 8mm',
    applications: [
      'Food Trolleys',
      'Automatic Cash Dispensers',
      'Oil Tankers',
      'Chemical Drums'
    ],
    packaging: 'Quantity per box: 1000 pieces, Weight per box: 3.5kg, Box Dimension: 400 x 215 x 150',
    colors: ['Light Green', 'Yellow', 'Pink', 'White']
    ,
  },
  //--------------------------------------------------------------------------------
  {
    id: 'cable-seal-lock-1',
    name: 'Cable Lock Security Seals',
    category: 'security-seals',

    description: 'Cable security seal is a cable seal with higher security level. The body is made of aluminum and the cable is made of galvanized steel with welded tip for easy locking. One of the security features of this cable seal is that the cable strands fray when the cable is cut for removal. Length 30cm without locking bush.',
    image: '/images/products/27.jpg',
    images: [
      '/images/products/25.jpg',
      '/images/products/26.jpg',
      '/images/products/27.jpg',
      '/images/products/28.jpg'
    ],
    features: [
      'Tamper Evident',
      'High Security Cable Seal',
      'Fray-on-Cut Protection',
      'Weather Resistant'
    ],
    specifications: {
      'Material': 'Inner steel head wrapped with ABS plastic outside',
      'Marking': 'Laser Marking / Hot Stamping, Customize Name / Logo, Sequential Numbering, Laser Bar-coding'
    },
    dimensions: 'Total Length TOL: 326mm, Working Length WL: 300mm, Strap Diameter Ø: 2.0mm, 4.0mm, Tag Length TL: 26mm, Tag Width TW: 21.8mm',
    applications: [
      'All kinds of ISO Containers',
      'Container trucks',
      'Doors',
      'Post packages',
      'Trucks',
      'Tanker trucks'
    ],
    packaging: 'Quantity per box: 500 pieces, Weight per box: 8.5kg, Box Dimension: 480 x 187 x 134',
    colors: ['Blue', 'Yellow', 'White']
  },
  //--------------------------------------------------------------------------------
  {
    id: 'meter-seal-1',
    name: 'Meter Security Seals',
    category: 'security-seals',

    description: 'Meter seal is made of a transparent plastic body with a rotating core. Inserted wire rotates around the core for sealing. Once sealed, the tab is broken to secure asset.',
    image: '/images/products/29.jpg',
    images: [
      '/images/products/29.jpg',
      '/images/products/30.jpg',
      '/images/products/31.jpg',
      '/images/products/32.jpg'
    ],
    features: [
      'Tamper Evident',
      'Transparent Body',
      'Rotating Core',
      'Wire Seal Mechanism'
    ],
    specifications: {
      'Material': 'ABS & galvanized cable wire',
      'Marking': 'Laser Marking / Hot Stamping, Customize Name / Logo, Sequential Numbering, Laser Bar-coding'
    },
    dimensions: 'Total Length TOL: 212mm, Working Length WL: 180mm, Strap Thickness T: 1.2mm, Strap Width W: 8mm, Tag Length TL: 110mm, Tag Width TW: 8mm',
    applications: [
      'Courier bags',
      'Fuel Tanks',
      'Sample bags',
      'Water Meter',
      'Electricity meter',
      'Vehicle fuel tanks',
      'Bottle cap',
      'Tanks & Bowsers inlet and outlets',
      'Travelling Bags'
    ],
    packaging: 'Quantity per box: 1000 pieces, Weight per box: 21.5kg, Box Dimension: 55cm x 42cm x 42cm',
    colors: ['White', 'Yellow', 'Red', 'Blue']
  },
  //--------------------------------------------------------------------------------
  {
    id: 'plastic-seal-metal-pull-tight',
    name: 'Metal Pull Tight Plastic Strap Security Seals',
    category: 'security-seals',

    description: 'This is made of Polypropylene body and metal locking bush with length of 300mm and thickness is of variable length tightening made of high-quality plastic incorporating stainless steel locking mechanism. The strap is smooth and flexible for easier handling and tightening. Meanwhile, the locking mechanism is strong and weather resistant.',
    image: '/images/products/33.jpg',
    images: [
      '/images/products/34.jpg',
      '/images/products/33.jpg',
      '/images/products/35.jpg',
      '/images/products/36.jpg'
    ],
    features: [
      'Metal Locking Bush',
      'Variable Length Tightening',
      'Tamper Evident',
      'Weather Resistant'
    ],
    specifications: {
      'Material': 'Body - Polypropylene (PP), Jaw - Stainless Steel',
      'Marking': 'Laser Marking / Hot Stamping, Customize Name / Logo, Sequential Numbering, Laser Bar-coding'
    },
    dimensions: 'Total Length TOL: 212mm, Working Length WL: 180mm, Strap Thickness T: 1.2mm, Strap Width W: 8mm, Tag Length TL: 110mm, Tag Width TW: 8mm',
    applications: [
      'Food Trolleys',
      'Automation Cash Dispensers',
      'Oil Tankers',
      'Chemical Drums'
    ],
    packaging: 'Quantity per box: 1000 pieces, Weight per box: 3.5kg, Box Dimension: 400 x 215 x 150 mm',
    colors: ['Yellow', 'Blue', 'Green', 'Pink', 'White']
  },
  //--------------------------------------------------------------------------------
  {
    id: 'fang-model-seal',
    name: 'Fang Model Seal',
    category: 'security-seals',

    description: 'This is with standard number of 06 digits with an English alphabetic letter, made out of Polypropylene body and Acrylonitrile Butadiene Styrene lock bush with the length of 200mm. It is a fixed length seal and made of high-quality plastic material incorporating an engineered plastic jaw as the locking mechanism. The strap is smooth for easy handling and flexible yet durable. The locking mechanism is strong and weather resistant.',
    image: '/images/products/37.jpg',
    images: [
      '/images/products/37.jpg',
      '/images/products/38.jpg',
      '/images/products/39.jpg',
      '/images/products/40.jpg',
    ],
    features: [
      'Fixed Length Seal',
      'Tamper Evident',
      'Engineered Plastic Jaw',
      'Weather Resistant'
    ],
    specifications: {
      'Material': 'Body - Polypropylene (PP)',
      'Marking': 'Laser Marking / Hot Stamping, Customize Name / Logo, Sequential Numbering, Laser Bar-coding'
    },
    dimensions: 'Total Length TOL: 296mm, Working Length WL: 240mm, Strap Thickness T: 2.25mm, Strap Width W: 5mm, Tag Length TL: 55mm, Tag Width TW: 17mm',
    applications: [
      'Container / Trucks',
      'Refineries',
      'Fire Door'
    ],
    packaging: 'Quantity per box: 1000 pieces, Weight per box: 4.2kg, Box Dimension: 423 x 32 x 22 mm',
    colors: ['Blue', 'Light Brown']
  },
  //--------------------------------------------------------------------------------
];

export const airFresheners: Product[] = [
  {
    id: 'air-freshener-lcd-dispenser',
    name: 'LCD Dispenser',
    category: 'air-fresheners',
    description:
      'Automatic Air Freshener is made of high-quality ABS material, with modern and simple design. It is used for spraying fragrance automatically according to your setting. Since there is no need to spray manually, it is more convenient and labor saving. Easy to use, purify the indoor air and create a comfortable environment.',
    image: '/images/air-fresheners/a-4.jpg',
    images: [
      '/images/air-fresheners/a-4.jpg',
      '/images/air-fresheners/a-5.jpg'
    ],
    features: [
      'Automatically spray fragrance into room to purify air and remove smelly odor',
      'With light sensor for day & night detection',
      'Adjustable spray interval',
      'Easy wall mount installation',
      'Suitable for home, hotel, gym, restaurant & public restrooms'
    ],
    specifications: {
      Material: 'ABS',
      Power: '02 "D" 1.5V Size Battery',
      'Time Interval': '1–60 Minutes',
      'Spray Sequence': '1 to 3 times',
      'Phase Induction': 'Any preferred time, Any preferred day',
      Remote: 'No',
      Indicator: 'Yes',
      Certificate: 'CE',
      Warranty: '01 Year',
      'Can Capacity': '300 & 320 ml'
    },
    dimensions: 'Coverage: Approximately 2000 cubic feet',
    applications: [
      'Home Bathroom',
      'Public Restroom',
      'Hotel',
      'Gym',
      'Restaurant',
      'Office Spaces'
    ],
    packaging:
      'One unit per box. One fragrance can approx. 290ml volume. Suitable for approx. 2000 cubic feet.',
    colors: ['White']
  },
  //--------------------------------------------------------------------------------
  {
    id: 'led-dispenser-1',
    name: 'LED Dispenser',
    category: 'air-fresheners',

    description:
      'Automatic Air freshener is made of high-quality ABS material, with modern and simple design. It is used for spraying fragrance automatically according to your setting. Since there is no need to spray manually, it is more convenient and labor saving. Easy to use, purify the indoor air and create a comfortable environment.',

    image: '/images/air-fresheners/a-6.jpg',
    images: [
      '/images/air-fresheners/a-6.jpg',
      '/images/air-fresheners/a-7.jpg'
    ],

    features: [
      'Automatically spray fragrance into room',
      'Light sensor (Day & Night)',
      '24 Hours ON/OFF spray option',
      'Wall Mounted Style',
      'Suitable for home, bathroom, public restroom, hotel, gym & restaurant'
    ],

    specifications: {
      Material: 'ABS',
      Power: '02 x D (1.5V) Size Battery',
      'Time Interval': '7.5 / 10 / 15 / 30 Minutes',
      'Spray Sequence': 'Once',
      'Phase Induction': 'DAY / NIGHT / 24HRS',
      Remote: 'No',
      Indicator: 'Yes',
      Certificate: 'CE',
      Warranty: 'Life time',
      'Can Capacity': '290 ml',
      'Price per Set': 'Rs. 5500.00 + VAT',
      Can: 'LKR 2200.00 + VAT',
      'Available fragrance': 'Apple Cinnamon, Mix fruits, Lavender'
    },

    applications: [
      'Home',
      'Bathroom',
      'Public Restroom',
      'Hotel',
      'Gym',
      'Restaurant',
      'Office'
    ],

    packaging: 'Supply according to availability of stock',

    colors: ['White']
  },
  //--------------------------------------------------------------------------------
  {
    id: 'air-freshener-fragrance-1',
    name: 'Air Freshener Fragrance',
    category: 'air-fresheners',

    description:
      'A variety of fragrances are available to suit your requirement. A single can will spray approximately 2500 shots through the automatic air freshener dispenser and is non-toxic/not-harmful if sprayed upon.',

    image: '/images/air-fresheners/a-1.jpg',
    images: [
      '/images/air-fresheners/a-2.jpg',
      '/images/air-fresheners/a-3.jpg',
      '/images/air-fresheners/a-1.jpg'
    ],

    features: [
      'Approximately 2500 sprays per can',
      'Non-toxic and safe to use',
      'Compatible with automatic dispensers',
      'Long-lasting fragrance',
      'Multiple fragrance options'
    ],

    specifications: {
      'Can Type': 'Automatic Air Freshener Refill',
      'Shots per Can': 'Approx. 2500 sprays',
      Safety: 'Non-toxic / Not harmful',
      Compatibility: 'Automatic Air Freshener Dispensers'
    },

    applications: [
      'Home',
      'Office',
      'Hotel',
      'Restroom',
      'Gym',
      'Restaurant',
      'Public Areas'
    ],

    packaging: 'Standard aerosol can packaging',

    colors: ['Apple Cinnamon', 'Mix Fruits', 'Lavender']
  },
];

//--------------------------------------------------------------------------------

export const officeProducts: Product[] = [
  {
    id: 'gaffa-toner-cartridge-1',
    name: 'Gaffa Premium Quality Printer Toner Cartridges',
    category: 'office-it',
    subcategory: 'Toner Cartridges',

    description:
      'GAFFA is a compatible printer toner brand inclusive of large number of toner models suitable for different printer brands. Ensuring the maximum page yield for half the cost of the printer brand toners, six months warranty has been provided for "GAFFA" printer toners & one to one product replacement will be given in the event of manufactory defects. Tradarea (Pvt) Ltd will do the service free of charge upon inspection by our technicians. Therefore, this is recommended as a solution to save cost of anyone using the same printer brand toners currently.',

    image: '/images/products/c-4.jpg',
    images: [
      '/images/products/c-1.jpg',
      '/images/products/c-2.jpg',
      '/images/products/c-3.jpg',
      '/images/products/c-4.jpg'
    ],

    features: [
      'High Quality printing solutions',
      'Free of charge technical services and guidance for toners',
      'Delivery of the goods is available (T & C apply)',
      '100% matching OEM page yield',
      'Supply of toners for the exact printer model',
      '06 Months Warranty',
      'Saving up to 60% of the cost compared to same printer brand toners'
    ],

    specifications: {
      Brand: 'GAFFA',
      Type: 'Compatible Printer Toner Cartridges',
      Warranty: '6 Months',
      PageYield: 'Equivalent to OEM',
      Support: 'Free technical inspection & support'
    },

    applications: [
      'Office Printing',
      'Corporate Use',
      'Commercial Printing',
      'Home Office',
      'Print Shops'
    ],

    packaging: 'Individual retail box packing',

    colors: ['Black', 'Cyan', 'Magenta', 'Yellow']
  },
  //--------------------------------------------------------------------------------
  {
    id: 'ayyu-toner-1',
    name: 'Ayyu Toner',
    category: 'office-it',
    subcategory: 'Toner Cartridges',

    description:
      'AYYU is a high-quality compatible toner cartridge for various printer brands and models. Purchasing high-quality AYYU compatible toners allows you to save 20%–50% on your original toner’s costs. AYYU is standardized with international quality, customized printer toners which satisfy customers optimally. AYYU toner cartridges are specially designed to work with your printer for delivering professional results and minimize wasted prints. Also a single toner is compatible to several models and brands at a time.',

    image: '/images/products/c-7.jpg',
    images: [
      '/images/products/c-7.jpg',
      '/images/products/c-8.jpg',
      '/images/products/c-9.jpg'
    ],

    features: [
      'High Quality Print Outs',
      'Specially designed and customized printer toner',
      'Cost effective',
      '100% satisfaction guaranteed',
      'High Page Yield',
      'Ensure optimum Performance',
      'Island wide delivery (T & C applied)'
    ],

    specifications: {
      Brand: 'AYYU',
      Type: 'Compatible Laser Toner Cartridge',
      Quality: 'International Quality Standard',
      Compatibility: 'Multiple printer brands & models',
      Performance: 'Optimized for professional printing'
    },

    applications: [
      'Office Printing',
      'Corporate Use',
      'Commercial Printing',
      'Home Office',
      'Print & Copy Shops'
    ],

    packaging: 'Individual retail box packing',

    colors: ['Black']
  },
  //--------------------------------------------------------------------------------
  {
    id: 'gaffa-toner-1',
    name: 'Gaffa Premium Quality Printer Toner Cartridges',
    category: 'office-it',
    subcategory: 'Toner Cartridges',

    description:
      'GAFFA is a compatible printer toner brand inclusive of a large number of toner models suitable for different printer brands. Ensuring the maximum page yield for half the cost of the printer brand toners, six months warranty has been provided for “GAFFA” printer toners & one to one product replacement will be given in the event of manufactory defects. We are 100% confident on the quality of “GAFFA” compatible printer toners and ensure the full protection of your printers. Hence, in the event the printer is damaged due to a fault of our toner, Tradarea (Pvt) Ltd will do the service free of charge upon inspection by our technicians. Therefore, this is recommended as a solution to save cost of anyone using the same printer brand toners currently.',

    image: '/images/products/c-10.jpg',
    images: [
      '/images/products/c-10.jpg',
      '/images/products/c-11.jpg'
    ],

    features: [
      'High Quality printing solutions',
      'Free of charge technical services and guidance for toners',
      'Delivery of the goods is available (T & C apply)',
      '100% matching OEM page yield',
      'Supply of toners for the exact printer model',
      '06 Months Warranty',
      'Saving up to 60% of the cost compared to same printer brand toners'
    ],

    specifications: {
      Brand: 'GAFFA',
      Type: 'Compatible Laser Toner Cartridge',
      Warranty: '06 Months',
      PageYield: 'OEM Equivalent',
      Replacement: 'One-to-one replacement for defects'
    },

    applications: [
      'Office Printing',
      'Corporate Use',
      'Commercial Printing',
      'Print Shops',
      'Bulk Printing'
    ],

    packaging: 'Branded retail box packing',

    colors: ['Black']
  },
  //------------------------thermal papers--------------------------------------------------------
  {
    id: 'thermal-paper-1',
    name: 'Thermal Paper',
    category: 'office-it',
    subcategory: 'Thermal Paper',

    description:
      'Thermal paper is a type of specialty paper that can change color when exposed to heat, without the use of traditional ink. It is usually used in thermal printers specifically for devices such as cash registers, credit card terminals, and adding machines. Thermal paper is manufactured by the application of special heat-sensitive chemical materials to a base paper. You need quality paper when you want to print clear, sharp receipts for your customers. Thermal paper rolls are coming in different sizes as per the usage.',

    image: '/images/products/t-1.jpg',
    images: [
      '/images/products/t-1.jpg',
      '/images/products/t-2.jpg',
      '/images/products/t-3.jpg',
      '/images/products/t-4.jpg'
    ],

    features: [
      'High quality thermal coating',
      'Sharp and clear printing',
      'Ink-free thermal printing',
      'Compatible with POS systems',
      'Available in multiple sizes'
    ],

    specifications: {
      Type: 'Thermal Paper Rolls',
      Usage: 'POS Machines, Cash Registers, Credit Card Terminals',
      PrintType: 'Thermal Printing (No Ink Required)',
      Quality: 'High sensitivity thermal coating'
    },

    applications: [
      'Retail POS Systems',
      'Supermarkets',
      'Restaurants',
      'Banks',
      'ATM Machines',
      'Billing Counters'
    ],

    colors: ['White']
  },
  //------------------------rubber stamps--------------------------------------------------------
  {
    id: 'pre-ink-rubber-stamp-1',
    name: 'Pre-Ink Rubber Stamp',
    category: 'office-it',
    subcategory: 'Pre-Ink Rubber Stamp',

    description:
      'Rubber stamps are a mandatory tool for any business or individual to command authenticity and authority over their documents. Now you can effortlessly design your own stamps at the best price. Choose Pre-ink rubber stamps starting at a reasonable price with high quality. We will customize your stamp with required fonts and sizes.',

    image: '/images/products/r-4.jpg',
    images: [
      '/images/products/r-4.jpg',
      '/images/products/r-2.jpg',
      '/images/products/r-3.jpg',
    ],

    features: [
      'Quality Guaranteed',
      'Fastest Drying Time',
      'Clean Imprint',
      'Color Ink Options',
      'Fully Customizable'
    ],

    specifications: {
      Type: 'Pre-Ink Rubber Stamp',
      PrintQuality: 'Sharp & Clean Imprint',
      InkType: 'Built-in Pre-Ink System',
      Customization: 'Fonts, Sizes & Logo'
    },

    applications: [
      'Office Documentation',
      'Company Seals',
      'Invoice & Billing',
      'Banking Documents',
      'Personal & Business Use'
    ],
  },
  //------------------------ups--------------------------------------------------------
  {
    id: 'ups-1',
    name: 'UPS (Uninterruptible Power Supply)',
    category: 'office-it',
    subcategory: 'UPS',

    description:
      'Gaffa UPS power supply adopts online double conversion design and digital control technology, and it features high input and output power factor (0.9). With ECO mode for energy-saving, intelligent battery management and excellent network management, it is a cost-effective power solution for your critical devices. When UPS is on battery mode, it can shut down unnecessary load and extend the backup time of the critical load.',

    image: '/images/products/u-1.jpg',
    images: [
      '/images/products/u-1.jpg'
    ],

    features: [
      'Online Double Conversion',
      'High Power Factor (0.9)',
      'ECO Energy Saving Mode',
      'Intelligent Battery Management',
      'Network Management Support'
    ],

    specifications: {
      Type: 'Online UPS',
      Control: 'Digital Control Technology',

      Application: 'Critical Power Backup'
    },

    applications: [
      'Servers & Data Centers',
      'Office Computers',
      'POS Systems',
      'Networking Equipment',
      'Security Systems'
    ],



  },
  //------------------------ups--------------------------------------------------------
  {
    id: 'wrist-bands-1',
    name: 'Custom Printed Wrist Bands',
    category: 'office-it',
    subcategory: 'Wrist Bands',

    description:
      'At Tradarea (Pvt) Ltd, we have custom printed wrist bands for your company events, promotions, night clubs & hospitals which are durable, adjustable, comfortable & waterproof.',

    image: '/images/products/r-5.jpg',
    images: [
      '/images/products/r-5.jpg',
      '/images/products/r-6.jpg',
      '/images/products/r-7.jpg',
      '/images/products/r-8.jpg'
    ],

    features: [
      'Custom Printed',
      'Durable & Waterproof',
      'Adjustable Fit',
      'Comfortable to Wear',
      'Multiple Color Options'
    ],

    specifications: {
      Material: 'PVC / Silicone',
      Printing: 'Custom Logo & Text Printing',
      Usage: 'Events, Promotions, Hospitals, Night Clubs',
      Waterproof: 'Yes'
    },

    applications: [
      'Events & Promotions',
      'Night Clubs',
      'Hospitals',
      'Concerts',
      'Access Control'
    ],
  },

];

export const allProducts = [...securitySeals, ...airFresheners, ...officeProducts];

export const categories = [
  { id: 'security-seals', name: 'Security Seals', type: 'security-seals' },
  { id: 'toner', name: 'Toner Cartridges', type: 'office-it' },
  { id: 'accessories', name: 'Computer Accessories', type: 'office-it' },
  { id: 'supplies', name: 'Office Supplies', type: 'office-it' },
  { id: 'air-fresheners', name: 'Automatic Air Fresheners', type: 'air-fresheners' },
];

export const industries = [
  {
    id: 'logistics',
    name: 'Logistics & Shipping',
    description: 'End-to-end security solutions for freight, containers, and supply chain integrity.',
    icon: 'Truck',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&h=600&fit=crop',
  },
  {
    id: 'export-import',
    name: 'Export & Import',
    description: 'ISO-compliant seals meeting international trade and customs requirements.',
    icon: 'Ship',
    image: 'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=800&h=600&fit=crop',
  },
  {
    id: 'manufacturing',
    name: 'Manufacturing',
    description: 'Quality control seals for production lines and inventory management.',
    icon: 'Factory',
    image: 'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=800&h=600&fit=crop',
  },
  {
    id: 'warehousing',
    name: 'Warehousing',
    description: 'Secure storage solutions with comprehensive seal tracking systems.',
    icon: 'Warehouse',
    image: 'https://images.unsplash.com/photo-1553413077-190dd305871c?w=800&h=600&fit=crop',
  },
  {
    id: 'petroleum',
    name: 'Petroleum & Energy',
    description: 'Specialized seals for fuel tanks, pipelines, and energy infrastructure.',
    icon: 'Fuel',
    image: 'https://images.unsplash.com/photo-1513828583688-c52646db42da?w=800&h=600&fit=crop',
  },
  {
    id: 'banking',
    name: 'Banking & Cash Handling',
    description: 'High-security seals for cash bags, ATMs, and financial logistics.',
    icon: 'Landmark',
    image: 'https://images.unsplash.com/photo-1541354329998-f4d9a9f9297f?w=800&h=600&fit=crop',
  },
  {
    id: 'corporate',
    name: 'Corporate Offices',
    description: 'Complete office and IT supply solutions for modern enterprises.',
    icon: 'Building2',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop',
  },
];
