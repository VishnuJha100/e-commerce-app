import bcrypt from 'bcryptjs';

export const SEED_PRODUCTS = [
  {
    _id: 'laptop-asus-tuf-a15',
    name: 'ASUS TUF Gaming A15',
    description:
      'Built for sustained 1080p gaming and heavy multitasking with an AMD Ryzen 7 7435HS processor, 144Hz FHD adaptive-sync display, 16GB DDR5 memory, and NVIDIA GeForce RTX 3050 graphics.',
    price: 71990,
    imageKeys: ['l1', 'l11', 'l12', 'l13', 'l14', 'l15'],
    category: 'Laptop',
    subCategory: 'Gaming',
    bestSeller: true,
    stock: 14,
    specs: {
      Processor: 'AMD Ryzen 7 7435HS',
      Graphics: 'NVIDIA GeForce RTX 3050 (4GB)',
      Display: '15.6" FHD 144Hz IPS-level',
      Memory: '16GB DDR5 RAM',
      Storage: '512GB PCIe NVMe SSD',
      Weight: '2.3 kg'
    },
    reviews: [
      {
        id: 'rev-1',
        userName: 'Aarav Mehta',
        rating: 5,
        comment: 'Handles Valorant, GTA V, and Premiere Pro effortlessly. Thermals stay steady.',
        createdAt: '2026-10-12T10:30:00.000Z'
      },
      {
        id: 'rev-2',
        userName: 'Sneha Nair',
        rating: 4,
        comment: 'Great 144Hz display and solid build quality for the price.',
        createdAt: '2026-11-03T15:20:00.000Z'
      }
    ]
  },
  {
    _id: 'laptop-asus-tuf-a15-lite',
    name: 'ASUS TUF Gaming A15 SE',
    description:
      'Streamlined military-grade gaming notebook balancing responsive Ryzen 7 performance, fast 512GB NVMe boot times, and a crisp 144Hz display at a friendlier price point.',
    price: 61990,
    imageKeys: ['l2', 'l21', 'l22', 'l23', 'l24', 'l25'],
    category: 'Laptop',
    subCategory: 'Gaming',
    bestSeller: true,
    stock: 10,
    specs: {
      Processor: 'AMD Ryzen 7 7435HS',
      Graphics: 'NVIDIA GeForce RTX 2050 (4GB)',
      Display: '15.6" FHD 144Hz Anti-glare',
      Memory: '16GB DDR5 RAM',
      Storage: '512GB NVMe SSD',
      Weight: '2.25 kg'
    },
    reviews: [
      {
        id: 'rev-3',
        userName: 'Rohan Kapoor',
        rating: 5,
        comment: 'Best mid-range gaming laptop I could find under 65k.',
        createdAt: '2026-11-18T08:10:00.000Z'
      }
    ]
  },
  {
    _id: 'laptop-msi-thin-a15',
    name: 'MSI Thin A15',
    description:
      'Lightweight Cosmos Gray gaming laptop engineered for students and commuters. Combines Ryzen 5 7535HS efficiency, RTX 2050 ray-tracing support, and a portable 1.86kg chassis.',
    price: 49890,
    imageKeys: ['l3', 'l31', 'l32', 'l33', 'l34', 'l35'],
    category: 'Laptop',
    subCategory: 'Gaming',
    bestSeller: true,
    stock: 18,
    specs: {
      Processor: 'AMD Ryzen 5 7535HS',
      Graphics: 'NVIDIA GeForce RTX 2050 (4GB GDDR6)',
      Display: '15.6" FHD 144Hz',
      Memory: '8GB DDR5 RAM (upgradeable)',
      Storage: '512GB NVMe SSD',
      Weight: '1.86 kg'
    },
    reviews: [
      {
        id: 'rev-4',
        userName: 'Priya Sharma',
        rating: 4,
        comment: 'Super easy to carry to college every day. Fast boot and quiet fans on balanced mode.',
        createdAt: '2026-11-24T12:45:00.000Z'
      }
    ]
  },
  {
    _id: 'laptop-msi-thin-15-pro',
    name: 'MSI Thin 15 Creator',
    description:
      'Powered by a 12th Gen Intel Core i5-12450H, 16GB RAM, and spacious 1TB NVMe SSD alongside RTX 3050 graphics—tailored for coding, CAD, video editing, and after-hours play.',
    price: 59990,
    imageKeys: ['l4', 'l41', 'l42', 'l43', 'l44', 'l45'],
    category: 'Laptop',
    subCategory: 'Professional',
    bestSeller: true,
    stock: 12,
    specs: {
      Processor: 'Intel Core i5-12450H',
      Graphics: 'NVIDIA GeForce RTX 3050 (4GB GDDR6)',
      Display: '15.6" FHD 144Hz IPS',
      Memory: '16GB DDR4 RAM',
      Storage: '1TB NVMe SSD',
      Weight: '1.86 kg'
    },
    reviews: [
      {
        id: 'rev-5',
        userName: 'Karan Verma',
        rating: 5,
        comment: 'The 1TB SSD right out of the box saves a huge upgrade headache.',
        createdAt: '2026-12-01T14:00:00.000Z'
      }
    ]
  },
  {
    _id: 'laptop-msi-raider-ge78',
    name: 'MSI Raider GE78 HX',
    description:
      'Flagship desktop-replacement powerhouse featuring Intel Core i9-14900HX, NVIDIA GeForce RTX 4090 (16GB), 32GB DDR5 RAM, 2TB PCIe Gen4 SSD, and a QHD+ 240Hz display.',
    price: 347290,
    imageKeys: ['l5', 'l51', 'l52', 'l53', 'l54', 'l55'],
    category: 'Laptop',
    subCategory: 'Premium',
    bestSeller: true,
    stock: 5,
    specs: {
      Processor: 'Intel Core i9-14900HX',
      Graphics: 'NVIDIA GeForce RTX 4090 (16GB GDDR6)',
      Display: '17" QHD+ 240Hz 100% DCI-P3',
      Memory: '32GB DDR5 RAM',
      Storage: '2TB NVMe Gen4 SSD',
      Weight: '3.1 kg'
    },
    reviews: [
      {
        id: 'rev-6',
        userName: 'Vikram Rao',
        rating: 5,
        comment: 'Absolute beast for Blender renders, local LLMs, and ultra 1440p gaming.',
        createdAt: '2026-12-09T19:15:00.000Z'
      }
    ]
  },
  {
    _id: 'mouse-portronics-special-xx',
    name: 'Portronics Special XX',
    description:
      'Ergonomic wired gaming mouse with adjustable DPI steps, low-latency optical tracking, customizable RGB edge lighting, and durable textured side grips for long sessions.',
    price: 399,
    imageKeys: ['m1', 'm11', 'm12', 'm13', 'm14', 'm15'],
    category: 'Mouse',
    subCategory: 'Gaming',
    bestSeller: false,
    stock: 40,
    specs: {
      Connectivity: 'Braided USB-A',
      Sensor: 'Optical up to 7,200 DPI',
      Buttons: '6 Programmable Buttons',
      Lighting: 'Multi-zone RGB',
      Weight: '92 g'
    },
    reviews: [
      {
        id: 'rev-7',
        userName: 'Nikhil Joshi',
        rating: 4,
        comment: 'Unbeatable comfort for under 500 rupees.',
        createdAt: '2026-10-29T16:40:00.000Z'
      }
    ]
  },
  {
    _id: 'mouse-portronics-g-pro-x',
    name: 'Portronics G Pro X',
    description:
      'Precision-tuned productivity and gaming mouse offering silent tactile switches, crisp scroll detent, plug-and-play Windows/macOS compatibility, and smooth PTFE skates.',
    price: 499,
    imageKeys: ['m2', 'm21', 'm22', 'm23', 'm24', 'm25'],
    category: 'Mouse',
    subCategory: 'Professional',
    bestSeller: false,
    stock: 35,
    specs: {
      Connectivity: 'USB-A Wired',
      Sensor: 'Optical up to 8,000 DPI',
      Buttons: '6 Buttons + DPI Toggle',
      Compatibility: 'Windows, macOS, Linux',
      Weight: '86 g'
    },
    reviews: []
  },
  {
    _id: 'mouse-logitech-g502-hero',
    name: 'Logitech G502 Hero',
    description:
      'Iconic wired performance mouse equipped with the HERO 25K sensor, 11 programmable buttons, tunable weight system, dual-mode hyper-fast scroll wheel, and onboard memory profiles.',
    price: 3499,
    imageKeys: ['m3', 'm31', 'm32', 'm33', 'm34', 'm35'],
    category: 'Mouse',
    subCategory: 'Premium',
    bestSeller: true,
    stock: 22,
    specs: {
      Connectivity: 'USB-A Wired',
      Sensor: 'HERO 25K (25,600 DPI)',
      Buttons: '11 Programmable Buttons',
      Weights: '5 × 3.6g Tunable Weights',
      Weight: '121 g (mouse only)'
    },
    reviews: [
      {
        id: 'rev-8',
        userName: 'Ananya Sen',
        rating: 5,
        comment: 'The infinite scroll wheel and sensor accuracy are unmatched.',
        createdAt: '2026-12-05T11:20:00.000Z'
      }
    ]
  },
  {
    _id: 'keyboard-viper-tkl-rgb',
    name: 'TechBox Viper TKL Mechanical',
    description:
      'Compact tenkeyless mechanical keyboard with hot-swappable tactile switches, per-key RGB backlighting, double-shot PBT keycaps, and full N-key rollover for competitive play.',
    price: 1499,
    imageKeys: ['k1', 'k11', 'k12', 'k13', 'k14', 'k15'],
    category: 'Keyboard',
    subCategory: 'Gaming',
    bestSeller: false,
    stock: 28,
    specs: {
      Layout: 'Tenkeyless (87 Keys)',
      Switches: 'Hot-swap Tactile Brown',
      Keycaps: 'Double-shot ABS',
      Backlight: '18 RGB Modes',
      Cable: 'Detachable USB-C'
    },
    reviews: [
      {
        id: 'rev-9',
        userName: 'Dev Patel',
        rating: 5,
        comment: 'Crisp typing feel and compact footprint leaves plenty of mouse space.',
        createdAt: '2026-11-28T09:50:00.000Z'
      }
    ]
  },
  {
    _id: 'keyboard-apex-work-pro',
    name: 'TechBox Apex 75 Pro',
    description:
      'Engineered for developers and writers with a 75% ergonomic layout, linear quiet switches, CNC rotary volume knob, multi-device USB-C connectivity, and cushioned gasket mount.',
    price: 2499,
    imageKeys: ['k2', 'k21', 'k22', 'k23', 'k24', 'k25'],
    category: 'Keyboard',
    subCategory: 'Professional',
    bestSeller: false,
    stock: 20,
    specs: {
      Layout: '75% Compact (82 Keys + Knob)',
      Switches: 'Lubed Silent Linear Red',
      Mount: 'Gasket Mount',
      Connectivity: 'Wired USB-C',
      Compatibility: 'Windows & macOS Legend'
    },
    reviews: []
  },
  {
    _id: 'keyboard-obsidian-he-ultra',
    name: 'TechBox Obsidian Ultra',
    description:
      'Flagship full-aluminum mechanical keyboard featuring rapid-trigger magnetic switches, PBT dye-sub keycaps, braided coiled cable, acoustic foam layers, and magnetic wrist rest.',
    price: 3499,
    imageKeys: ['k3', 'k31', 'k32', 'k33', 'k34', 'k35'],
    category: 'Keyboard',
    subCategory: 'Premium',
    bestSeller: true,
    stock: 15,
    specs: {
      Layout: '75% CNC Aluminum Frame',
      Switches: 'Adjustable Magnetic Linear',
      Keycaps: 'PBT Dye-Sublimated',
      Polling: '1000Hz Ultra-Low Latency',
      Extras: 'Magnetic Wrist Rest Included'
    },
    reviews: [
      {
        id: 'rev-10',
        userName: 'Siddharth Gupta',
        rating: 5,
        comment: 'Feels like a custom 10k board. Incredible acoustics straight out of the box.',
        createdAt: '2026-12-14T18:05:00.000Z'
      }
    ]
  }
];

export function createInitialStore() {
  const demoPasswordHash = bcrypt.hashSync('demo1234', 10);
  return {
    products: SEED_PRODUCTS,
    users: [
      {
        id: 'user-demo-1',
        name: 'Demo Shopper',
        email: 'demo@techbox.store',
        passwordHash: demoPasswordHash,
        cart: {},
        createdAt: '2026-12-01T00:00:00.000Z'
      }
    ],
    orders: [
      {
        id: 'TBX-10042',
        userId: 'user-demo-1',
        items: [
          {
            productId: 'mouse-logitech-g502-hero',
            name: 'Logitech G502 Hero',
            price: 3499,
            quantity: 1,
            imageKeys: ['m3']
          }
        ],
        subtotal: 3499,
        deliveryFee: 100,
        totalAmount: 3599,
        paymentMethod: 'cod',
        paymentStatus: 'Pending on Delivery',
        status: 'Shipped',
        address: {
          firstName: 'Demo',
          lastName: 'Shopper',
          email: 'demo@techbox.store',
          street: '24 MG Road, Indiranagar',
          city: 'Bengaluru',
          state: 'Karnataka',
          zipCode: '560038',
          country: 'India',
          phone: '9876543210'
        },
        createdAt: '2026-12-20T09:15:00.000Z'
      }
    ],
    newsletter: [],
    contacts: []
  };
}
