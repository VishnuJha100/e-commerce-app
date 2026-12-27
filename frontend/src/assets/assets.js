import logo from './TechBox horizontal logo.png'
import l1 from './laptop1.jpg'
import l11 from './laptop11.jpg'
import l12 from './laptop12.jpg'
import l13 from './laptop13.jpg'
import l14 from './laptop14.jpg'
import l15 from './laptop15.jpg'
import l2 from './l2.jpg'
import l21 from './l21.jpg'
import l22 from './l22.jpg'
import l23 from './l23.jpg'
import l24 from './l24.jpg'
import l25 from './l25.jpg'
import l3 from './l3.jpg'
import l31 from './l31.jpg'
import l32 from './l32.jpg'
import l33 from './l33.jpg'
import l34 from './l34.jpg'
import l35 from './l35.jpg'
import l4 from './l4.jpg'
import l41 from './l41.jpg'
import l42 from './l42.jpg'
import l43 from './l43.jpg'
import l44 from './l44.jpg'
import l45 from './l45.jpg'
import l5 from './l5.jpg'
import l51 from './l51.jpg'
import l52 from './l52.jpg'
import l53 from './l53.jpg'
import l54 from './l54.jpg'
import l55 from './l55.jpg'
import m1 from './m1.webp'
import m11 from './m11.jpg'
import m12 from './m12.jpg'
import m13 from './m13.jpg'
import m14 from './m14.jpg'
import m15 from './m15.jpg'
import m2 from './m2.webp'
import m21 from './m21.jpg'
import m22 from './m22.jpg'
import m23 from './m23.jpg'
import m24 from './m24.jpg'
import m25 from './m25.jpg'
import m3 from './m3.webp'
import m31 from './m31.jpg'
import m32 from './m32.jpg'
import m33 from './m33.jpg'
import m34 from './m34.jpg'
import m35 from './m35.jpg'
import k1 from './k1.jpg'
import k11 from './k11.jpg'
import k12 from './k12.jpg'
import k13 from './k13.jpg'
import k14 from './k14.jpg'
import k15 from './k15.jpg'
import k2 from './k2.jpg'
import k21 from './k21.jpg'
import k22 from './k22.jpg'
import k23 from './k23.jpg'
import k24 from './k24.jpg'
import k25 from './k25.jpg'
import k3 from './k3.jpg'
import k31 from './k31.jpg'
import k32 from './k32.jpg'
import k33 from './k33.jpg'
import k34 from './k34.jpg'
import k35 from './k35.jpg'
import search_icon from './search_icon.png'
import profile_icon from './user icon.png'
import shopping_cart_icon from './shopping cart icon.png'
import menu_icon from './menu icon.png'
import back_icon from './back icon.png'
import exchange_icon from './exchange icon.png'
import return_icon from './return icon.png'
import customer_support from './customer support.png'
import cross_icon from './cross icon.png'
import star_icon from './star icon.png'
import bin_icon from './bin.png'
import razorpay_logo from './razorpay.png'
import stripe_logo from './stripe.png'
import upi_logo from './upi.png'
import contact from './contact.png'

export const assets = {
  logo,
  search_icon,
  profile_icon,
  shopping_cart_icon,
  menu_icon,
  back_icon,
  l1,
  l5,
  exchange_icon,
  return_icon,
  customer_support,
  cross_icon,
  star_icon,
  bin_icon,
  razorpay_logo,
  stripe_logo,
  upi_logo,
  contact,
}

export const imageMap = {
  l1, l11, l12, l13, l14, l15,
  l2, l21, l22, l23, l24, l25,
  l3, l31, l32, l33, l34, l35,
  l4, l41, l42, l43, l44, l45,
  l5, l51, l52, l53, l54, l55,
  m1, m11, m12, m13, m14, m15,
  m2, m21, m22, m23, m24, m25,
  m3, m31, m32, m33, m34, m35,
  k1, k11, k12, k13, k14, k15,
  k2, k21, k22, k23, k24, k25,
  k3, k31, k32, k33, k34, k35,
}

export function resolveProductImages(imageKeys = []) {
  const mapped = imageKeys.map((key) => imageMap[key]).filter(Boolean);
  return mapped.length > 0 ? mapped : [l1];
}

// Local fallback catalog used only if backend API is temporarily unreachable
export const fallbackProducts = [
  {
    _id: 'laptop-asus-tuf-a15',
    name: 'ASUS TUF Gaming A15',
    description: 'Built for sustained 1080p gaming and heavy multitasking with AMD Ryzen 7 7435HS, 144Hz FHD display, 16GB DDR5 RAM, and NVIDIA GeForce RTX 3050.',
    price: 71990,
    imageKeys: ['l1', 'l11', 'l12', 'l13', 'l14', 'l15'],
    image: [l1, l11, l12, l13, l14, l15],
    category: 'Laptop',
    subCategory: 'Gaming',
    bestSeller: true,
    stock: 14,
    rating: 4.5,
    ratingCount: 2,
    specs: { Processor: 'AMD Ryzen 7 7435HS', Graphics: 'RTX 3050 4GB', Display: '15.6" FHD 144Hz', Memory: '16GB DDR5', Storage: '512GB NVMe SSD' },
    reviews: [],
  },
  {
    _id: 'laptop-asus-tuf-a15-lite',
    name: 'ASUS TUF Gaming A15 SE',
    description: 'Streamlined gaming notebook balancing responsive Ryzen 7 performance, fast NVMe boot times, and a 144Hz anti-glare screen.',
    price: 61990,
    imageKeys: ['l2', 'l21', 'l22', 'l23', 'l24', 'l25'],
    image: [l2, l21, l22, l23, l24, l25],
    category: 'Laptop',
    subCategory: 'Gaming',
    bestSeller: true,
    stock: 10,
    rating: 5,
    ratingCount: 1,
    specs: { Processor: 'AMD Ryzen 7 7435HS', Graphics: 'RTX 2050 4GB', Display: '15.6" FHD 144Hz', Memory: '16GB DDR5', Storage: '512GB NVMe SSD' },
    reviews: [],
  },
  {
    _id: 'laptop-msi-thin-a15',
    name: 'MSI Thin A15',
    description: 'Lightweight Cosmos Gray gaming laptop combining Ryzen 5 7535HS efficiency, RTX 2050 graphics, and a portable 1.86kg chassis.',
    price: 49890,
    imageKeys: ['l3', 'l31', 'l32', 'l33', 'l34', 'l35'],
    image: [l3, l31, l32, l33, l34, l35],
    category: 'Laptop',
    subCategory: 'Gaming',
    bestSeller: true,
    stock: 18,
    rating: 4,
    ratingCount: 1,
    specs: { Processor: 'AMD Ryzen 5 7535HS', Graphics: 'RTX 2050 4GB', Display: '15.6" FHD 144Hz', Memory: '8GB DDR5', Storage: '512GB NVMe SSD' },
    reviews: [],
  },
  {
    _id: 'laptop-msi-thin-15-pro',
    name: 'MSI Thin 15 Creator',
    description: 'Intel Core i5-12450H, 16GB RAM, 1TB NVMe SSD, and RTX 3050 graphics tailored for coding, video editing, and after-hours play.',
    price: 59990,
    imageKeys: ['l4', 'l41', 'l42', 'l43', 'l44', 'l45'],
    image: [l4, l41, l42, l43, l44, l45],
    category: 'Laptop',
    subCategory: 'Professional',
    bestSeller: true,
    stock: 12,
    rating: 5,
    ratingCount: 1,
    specs: { Processor: 'Intel Core i5-12450H', Graphics: 'RTX 3050 4GB', Display: '15.6" FHD 144Hz', Memory: '16GB DDR4', Storage: '1TB NVMe SSD' },
    reviews: [],
  },
  {
    _id: 'laptop-msi-raider-ge78',
    name: 'MSI Raider GE78 HX',
    description: 'Flagship desktop replacement with Intel Core i9-14900HX, RTX 4090 (16GB), 32GB DDR5, 2TB Gen4 SSD, and QHD+ 240Hz display.',
    price: 347290,
    imageKeys: ['l5', 'l51', 'l52', 'l53', 'l54', 'l55'],
    image: [l5, l51, l52, l53, l54, l55],
    category: 'Laptop',
    subCategory: 'Premium',
    bestSeller: true,
    stock: 5,
    rating: 5,
    ratingCount: 1,
    specs: { Processor: 'Intel Core i9-14900HX', Graphics: 'RTX 4090 16GB', Display: '17" QHD+ 240Hz', Memory: '32GB DDR5', Storage: '2TB NVMe SSD' },
    reviews: [],
  },
  {
    _id: 'mouse-portronics-special-xx',
    name: 'Portronics Special XX',
    description: 'Ergonomic wired gaming mouse with adjustable DPI steps, low-latency optical tracking, and RGB edge lighting.',
    price: 399,
    imageKeys: ['m1', 'm11', 'm12', 'm13', 'm14', 'm15'],
    image: [m1, m11, m12, m13, m14, m15],
    category: 'Mouse',
    subCategory: 'Gaming',
    bestSeller: false,
    stock: 40,
    rating: 4,
    ratingCount: 1,
    specs: { Connectivity: 'Braided USB-A', Sensor: '7,200 DPI Optical', Buttons: '6 Programmable', Weight: '92 g' },
    reviews: [],
  },
  {
    _id: 'mouse-portronics-g-pro-x',
    name: 'Portronics G Pro X',
    description: 'Precision productivity and gaming mouse offering silent tactile switches and smooth PTFE skates.',
    price: 499,
    imageKeys: ['m2', 'm21', 'm22', 'm23', 'm24', 'm25'],
    image: [m2, m21, m22, m23, m24, m25],
    category: 'Mouse',
    subCategory: 'Professional',
    bestSeller: false,
    stock: 35,
    rating: 4.5,
    ratingCount: 0,
    specs: { Connectivity: 'USB-A Wired', Sensor: '8,000 DPI Optical', Buttons: '6 Buttons', Weight: '86 g' },
    reviews: [],
  },
  {
    _id: 'mouse-logitech-g502-hero',
    name: 'Logitech G502 Hero',
    description: 'Iconic wired performance mouse with HERO 25K sensor, 11 programmable buttons, and tunable weight system.',
    price: 3499,
    imageKeys: ['m3', 'm31', 'm32', 'm33', 'm34', 'm35'],
    image: [m3, m31, m32, m33, m34, m35],
    category: 'Mouse',
    subCategory: 'Premium',
    bestSeller: true,
    stock: 22,
    rating: 5,
    ratingCount: 1,
    specs: { Connectivity: 'USB-A Wired', Sensor: 'HERO 25K', Buttons: '11 Programmable', Weights: '5 × 3.6g' },
    reviews: [],
  },
  {
    _id: 'keyboard-viper-tkl-rgb',
    name: 'TechBox Viper TKL Mechanical',
    description: 'Compact tenkeyless mechanical keyboard with hot-swappable tactile switches, RGB backlighting, and N-key rollover.',
    price: 1499,
    imageKeys: ['k1', 'k11', 'k12', 'k13', 'k14', 'k15'],
    image: [k1, k11, k12, k13, k14, k15],
    category: 'Keyboard',
    subCategory: 'Gaming',
    bestSeller: false,
    stock: 28,
    rating: 5,
    ratingCount: 1,
    specs: { Layout: 'TKL (87 Keys)', Switches: 'Hot-swap Tactile Brown', Backlight: '18 RGB Modes', Cable: 'Detachable USB-C' },
    reviews: [],
  },
  {
    _id: 'keyboard-apex-work-pro',
    name: 'TechBox Apex 75 Pro',
    description: '75% developer-friendly keyboard with silent linear switches, CNC rotary volume knob, and cushioned gasket mount.',
    price: 2499,
    imageKeys: ['k2', 'k21', 'k22', 'k23', 'k24', 'k25'],
    image: [k2, k21, k22, k23, k24, k25],
    category: 'Keyboard',
    subCategory: 'Professional',
    bestSeller: false,
    stock: 20,
    rating: 4.5,
    ratingCount: 0,
    specs: { Layout: '75% (82 Keys + Knob)', Switches: 'Silent Linear Red', Mount: 'Gasket Mount', Cable: 'USB-C' },
    reviews: [],
  },
  {
    _id: 'keyboard-obsidian-he-ultra',
    name: 'TechBox Obsidian Ultra',
    description: 'Full-aluminum mechanical keyboard featuring rapid-trigger magnetic switches, PBT dye-sub keycaps, and magnetic wrist rest.',
    price: 3499,
    imageKeys: ['k3', 'k31', 'k32', 'k33', 'k34', 'k35'],
    image: [k3, k31, k32, k33, k34, k35],
    category: 'Keyboard',
    subCategory: 'Premium',
    bestSeller: true,
    stock: 15,
    rating: 5,
    ratingCount: 1,
    specs: { Layout: '75% CNC Aluminum', Switches: 'Magnetic Linear', Keycaps: 'PBT Dye-Sub', Polling: '1000Hz' },
    reviews: [],
  },
]
