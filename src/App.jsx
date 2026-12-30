import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  SlidersHorizontal, ExternalLink, RefreshCw, Download,
  MessageCircle, MapPin, Clock, Truck, Store, CreditCard,
  KeyRound, Share2, Phone, Navigation, ImageIcon,
  Sparkles, Globe, LayoutDashboard, Edit3, AlertCircle, CheckCircle2,
  Search, Heart, ShoppingBag, Star, Lock, Plus, Trash2, X, LayoutGrid,
  Layers, Eye, FileText, Megaphone, MessageSquareQuote,
  Mail, ShoppingCart, Package, Users, Palette, Shield,   DollarSign, TrendingUp, Wheat, Tag
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';

// ============================================================================
// LAGOS DELIVERY ZONES, TIME FRAMES & INITIAL SEED DATA
// ============================================================================

const LAGOS_ZONES = ['Yaba', 'Ikeja', 'Lekki', 'Ajah', 'Egbeda', 'Mushin', 'Ikoyi'];
const TIME_FRAMES = [
  '7:00 AM - 9:00 AM',
  '10:00 AM - 12:00 PM',
  '1:00 PM - 2:00 PM',
  '2:00 PM - 4:00 PM',
  '5:00 PM'
];
const PICKUP_HUBS = [
  'Ikeja Flagship Hub — 42 Allen Avenue',
  'Lekki Phase 1 Studio — Admiralty Way',
  'Yaba Express Pickup — Herbert Macaulay Way'
];

const INITIAL_SETTINGS = {
  storeName: 'LUMIÈRE',
  storeTagline: 'Haute Beauté & Cosmetics',
  navLinks: ['Home', 'Shop', 'About', 'Contact'],
  announcementText: 'Same-Day Lagos Delivery across Yaba, Ikeja, Lekki, Ajah, Egbeda, Mushin & Ikoyi',
  announcementBg: '#1A1A1A',
  announcementColor: '#FFFFFF',
  accentColor: '#FF1493',
  softBg: '#F8F0EC',
  paystackApiUrl: '/api',
  coupons: [],
  deliveryFee: 0,
  deliveryLabel: 'Delivery',
  footerEmail: 'concierge@lumierebeauty.com',
  footerPhone: '+234 800 123 4567',
  footerAddress: '42 Allen Avenue, Ikeja, Lagos, Nigeria',
  footerNote: '© 2026 Lumière Haute Beauté Lagos. All rights reserved.',
  whatsappNumber: '2348001234567',
  whatsappMessage: 'Hello Lumière Customer Care! I need help with an order.',
  paystackPublicKey: 'pk_test_lumiere_xxxxxxxxxxxxxxxxx',
  paystackSecretKey: 'sk_test_lumiere_xxxxxxxxxxxxxxxxx',
  paystackMode: 'test',
  paystackWebhook: 'https://lumierebeauty.com/api/webhooks/paystack',
  paystackPassword: 'admin123',
};

const INITIAL_PRODUCTS = [
  {
    id: 'p1',
    name: 'Chocolate Chip Bread',
    category: 'Bread',
    tag: 'Bestsellers',
    price: 38,
    stock: 42,
    rating: 4.9,
    reviews: 128,
    badge: 'Bestseller',
    image: `${import.meta.env.BASE_URL}images/bread-chocolate-chip.jpg`,
    description: 'Freshly baked chocolate chip bread with rich chocolate pieces and a soft, tender crumb.',
    shades: []
  },
  {
    id: 'p2',
    name: 'Chocolate Nut Loaf',
    category: 'Loaves',
    tag: 'Bestsellers',
    price: 64,
    stock: 28,
    rating: 4.8,
    reviews: 214,
    badge: 'Top Rated',
    image: `${import.meta.env.BASE_URL}images/bread-nut-loaf.jpg`,
    description: 'A rich chocolate loaf topped with crunchy nuts, baked fresh for every order.',
    shades: []
  },
  {
    id: 'p3',
    name: 'Bread Gift Box',
    category: 'Gift Boxes',
    tag: 'New Arrivals',
    price: 78,
    stock: 19,
    rating: 5.0,
    reviews: 86,
    badge: 'New',
    image: `${import.meta.env.BASE_URL}images/bread-gift-box.jpg`,
    description: 'A carefully packed bread gift box with a selection of freshly baked treats.',
    shades: []
  },
  {
    id: 'p4',
    name: 'Chocolate Chunk Loaf',
    category: 'Loaves',
    tag: 'Bestsellers',
    price: 56,
    stock: 35,
    rating: 4.7,
    reviews: 94,
    badge: 'Limited',
    image: `${import.meta.env.BASE_URL}images/bread-chocolate-loaf.jpg`,
    description: 'A soft chocolate loaf finished with generous chocolate chunks.',
    shades: []
  },
  {
    id: 'p5',
    name: 'Chocolate Cookie Bread',
    category: 'Cookies',
    tag: 'New Arrivals',
    price: 85,
    stock: 15,
    rating: 4.9,
    reviews: 63,
    badge: 'Essential',
    image: `${import.meta.env.BASE_URL}images/bread-cookie-1.jpg`,
    description: 'A chewy chocolate cookie bread made in small batches.',
    shades: []
  },
  {
    id: 'p6',
    name: 'Oreo Chocolate Cookie',
    category: 'Cookies',
    tag: 'New Arrivals',
    price: 125,
    stock: 11,
    rating: 4.9,
    reviews: 47,
    badge: 'New',
    image: `${import.meta.env.BASE_URL}images/bread-cookie-2.jpg`,
    description: 'A soft cookie with chocolate chips and Oreo-style pieces.',
    shades: []
  },
  {
    id: 'p7',
    name: 'Chocolate Chip Cookie',
    category: 'Cookies',
    tag: 'Breads',
    price: 32,
    stock: 60,
    rating: 4.8,
    reviews: 152,
    badge: 'Trending',
    image: `${import.meta.env.BASE_URL}images/bread-cookie-3.jpg`,
    description: 'A golden chocolate chip cookie with a soft centre.',
    shades: []
  },
  {
    id: 'p8',
    name: 'Nut-Topped Cookie Bread',
    category: 'Cookies',
    tag: 'Cookies',
    price: 48,
    stock: 24,
    rating: 4.9,
    reviews: 71,
    badge: '',
    image: `${import.meta.env.BASE_URL}images/bread-cookie-4.jpg`,
    description: 'A crunchy nut-topped cookie bread baked fresh.',
    shades: []
  }
];

const INITIAL_CATEGORIES = [
  { id: 'c1', name: 'Bread', count: '1 Item', image: `${import.meta.env.BASE_URL}images/bread-chocolate-chip.jpg` },
  { id: 'c2', name: 'Loaves', count: '2 Items', image: `${import.meta.env.BASE_URL}images/bread-nut-loaf.jpg` },
  { id: 'c3', name: 'Cookies', count: '4 Items', image: `${import.meta.env.BASE_URL}images/bread-cookie-1.jpg` },
  { id: 'c4', name: 'Gift Boxes', count: '1 Item', image: `${import.meta.env.BASE_URL}images/bread-gift-box.jpg` },
];

const INITIAL_ORDERS = [
  {
    id: 'ORD-1042',
    customerName: 'Sophia Laurent',
    customerEmail: 'sophia.l@example.com',
    customerPhone: '+234 803 555 0142',
    zone: 'Lekki',
    address: '14 Admiralty Way, Lekki Phase 1, Lagos',
    fulfillment: 'Delivery',
    timeFrame: '10:00 AM - 12:00 PM',
    date: '2026-12-28',
    total: 142,
    paymentStatus: 'Paid',
    deliveryStatus: 'Delivered',
    status: 'Delivered',
    items: [
      { name: 'Velvet Matte Lipstick', qty: 1, price: 38 },
      { name: 'Rose Glow Elixir Serum', qty: 1, price: 78 },
      { name: 'Hydra-Plump Lip Oil', qty: 1, price: 32 }
    ]
  },
  {
    id: 'ORD-1043',
    customerName: 'Amara Okafor',
    customerEmail: 'amara.o@example.com',
    customerPhone: '+234 809 555 0198',
    zone: 'Ikeja',
    address: '28 Isaac John Street, GRA, Ikeja',
    fulfillment: 'Delivery',
    timeFrame: '1:00 PM - 2:00 PM',
    date: '2026-12-28',
    total: 189,
    paymentStatus: 'Paid',
    deliveryStatus: 'On Route',
    status: 'Shipped',
    items: [
      { name: 'Luminous Silk Foundation', qty: 1, price: 64 },
      { name: 'Fleur de Nuit Eau de Parfum', qty: 1, price: 125 }
    ]
  },
  {
    id: 'ORD-1044',
    customerName: 'Elena Rostova',
    customerEmail: 'elena.r@example.com',
    customerPhone: '+234 802 555 0111',
    zone: 'Yaba',
    address: '77 Herbert Macaulay Way, Yaba, Lagos',
    fulfillment: 'Delivery',
    timeFrame: '2:00 PM - 4:00 PM',
    date: '2026-12-29',
    total: 94,
    paymentStatus: 'Pending',
    deliveryStatus: 'Not Delivered',
    status: 'Processing',
    items: [
      { name: 'Cashmere Eyeshadow Palette', qty: 1, price: 56 },
      { name: 'Velvet Matte Lipstick', qty: 1, price: 38 }
    ]
  },
  {
    id: 'ORD-1045',
    customerName: 'Chloe Sterling',
    customerEmail: 'chloe.s@example.com',
    customerPhone: '+234 818 555 0175',
    zone: 'Ikoyi',
    address: '9 Bourdillon Road, Old Ikoyi, Lagos',
    fulfillment: 'Pickup',
    timeFrame: '7:00 AM - 9:00 AM',
    date: '2026-12-29',
    total: 85,
    paymentStatus: 'Paid',
    deliveryStatus: 'Not Delivered',
    status: 'Pending',
    items: [
      { name: 'Artisan Kabuki Brush Set', qty: 1, price: 85 }
    ]
  }
];

const INITIAL_CUSTOMERS = [
  { id: 'cust1', name: 'Sophia Laurent', email: 'sophia.l@example.com', phone: '+1 (212) 555-0148', orders: 5, spent: 548, joined: '2026-06-14', location: 'New York, USA' },
  { id: 'cust2', name: 'Amara Okafor', email: 'amara.o@example.com', phone: '+234 803 555 0192', orders: 4, spent: 462, joined: '2026-08-03', location: 'Lagos, Nigeria' },
  { id: 'cust3', name: 'Elena Rostova', email: 'elena.r@example.com', phone: '+44 20 7946 0183', orders: 2, spent: 218, joined: '2026-10-21', location: 'London, UK' },
  { id: 'cust4', name: 'Chloe Sterling', email: 'chloe.s@example.com', phone: '+1 (310) 555-0177', orders: 3, spent: 315, joined: '2026-09-11', location: 'Los Angeles, USA' },
];

const ALL_PERMISSIONS = [
  { key: 'manageProducts', label: 'Manage Products', desc: 'Create, edit, and delete store inventory' },
  { key: 'manageOrders', label: 'Manage Orders', desc: 'View sales and order summaries' },
  { key: 'edit_order_address', label: 'Edit Order Address', desc: 'Modify customer delivery street address' },
  { key: 'edit_order_info', label: 'Edit Customer Info', desc: 'Update customer name and email on orders' },
  { key: 'edit_order_zone', label: 'Edit Delivery Zone', desc: 'Change Lagos delivery zone assignment' },
  { key: 'edit_order_phone', label: 'Edit Delivery Phone', desc: 'Update customer delivery phone number' },
  { key: 'edit_delivery_status', label: 'Edit Delivery Status', desc: 'Switch Not Delivered / On Route / Delivered' },
  { key: 'view_riders_dashboard', label: 'Riders Dashboard', desc: 'Access Riders & Logistics Manager board' },
  { key: 'editPages', label: 'Edit Pages (Builder)', desc: 'Modify layouts in the Visual Page Builder' },
  { key: 'manageUsers', label: 'Manage Users & Roles', desc: 'Invite team members and edit permissions' },
  { key: 'access_paystack', label: 'Access Paystack', desc: 'View/edit password-protected Paystack settings' },
  { key: 'viewAnalytics', label: 'View Analytics', desc: 'Access revenue KPIs and customer insights' },
];

const ROLE_PRESETS = {
  Administrator: {
    manageProducts: true, manageOrders: true, edit_order_address: true, edit_order_info: true,
    edit_order_zone: true, edit_order_phone: true, edit_delivery_status: true,
    view_riders_dashboard: true, editPages: true, manageUsers: true, access_paystack: true, viewAnalytics: true
  },
  'Logistics Manager': {
    manageProducts: false, manageOrders: true, edit_order_address: true, edit_order_info: true,
    edit_order_zone: true, edit_order_phone: true, edit_delivery_status: true,
    view_riders_dashboard: true, editPages: false, manageUsers: false, access_paystack: false, viewAnalytics: true
  },
  'Customer Care': {
    manageProducts: false, manageOrders: true, edit_order_address: true, edit_order_info: true,
    edit_order_zone: true, edit_order_phone: true, edit_delivery_status: true,
    view_riders_dashboard: true, editPages: false, manageUsers: false, access_paystack: false, viewAnalytics: false
  },
  Editor: {
    manageProducts: false, manageOrders: false, edit_order_address: false, edit_order_info: false,
    edit_order_zone: false, edit_order_phone: false, edit_delivery_status: false,
    view_riders_dashboard: false, editPages: true, manageUsers: false, access_paystack: false, viewAnalytics: false
  },
  'Customer / Subscriber': {
    manageProducts: false, manageOrders: false, edit_order_address: false, edit_order_info: false,
    edit_order_zone: false, edit_order_phone: false, edit_delivery_status: false,
    view_riders_dashboard: false, editPages: false, manageUsers: false, access_paystack: false, viewAnalytics: false
  },
};

const INITIAL_USERS = [
  {
    id: 'u1',
    name: 'Camille Moreau',
    email: 'camille@lumierebeauty.com',
    role: 'Administrator',
    avatar: 'CM',
    status: 'Active',
    permissions: { ...ROLE_PRESETS.Administrator }
  },
  {
    id: 'u2',
    name: 'Tunde Bakare',
    email: 'tunde@lumierebeauty.com',
    role: 'Logistics Manager',
    avatar: 'TB',
    status: 'Active',
    permissions: { ...ROLE_PRESETS['Logistics Manager'] }
  },
  {
    id: 'u3',
    name: 'Aisha Bello',
    email: 'aisha@lumierebeauty.com',
    role: 'Customer Care',
    avatar: 'AB',
    status: 'Active',
    permissions: { ...ROLE_PRESETS['Customer Care'] }
  },
  {
    id: 'u4',
    name: 'Daniel Obi',
    email: 'daniel@lumierebeauty.com',
    role: 'Editor',
    avatar: 'DO',
    status: 'Active',
    permissions: { ...ROLE_PRESETS.Editor }
  },
];

const INITIAL_PAGES = {
  Home: [
    {
      id: 'b-hero-1',
      type: 'hero',
      title: 'Radiance, Redefined.',
      subtitle: 'Discover our new Velvet Matte & Rose Glow collection — crafted with clean botanical pigments for effortless, luminous beauty.',
      eyebrow: 'New Collection 2026',
      buttonText: 'Shop The Collection',
      bgColor: '#F8F0EC',
      textColor: '#1A1A1A',
      align: 'left',
      imageUrl: `${import.meta.env.BASE_URL}images/bread-gift-box.jpg`
    },
    {
      id: 'b-cat-1',
      type: 'categories',
      title: 'Why Choose Us',
      subtitle: '',
      affordableTitle: 'Affordable Bread',
      affordableText: 'Our bread is affordable, fresh and delicious.',
      sparklerTitle: 'Freshly Baked',
      sparklerText: 'Every loaf is baked fresh for every order.',
      shippingTitle: 'Fastest Bread Delivery',
      shippingText: 'We deliver fresh bread even at the shortest notice.',
      deliveryFee: '0',
      deliveryFeeLabel: 'Delivery Fee',
      deliveryCount: '5',
      deliveryLabel: 'Successful Bread Deliveries',
      bgColor: '#FFFFFF',
      textColor: '#1A1A1A',
      align: 'center'
    },
    {
      id: 'b-prod-1',
      type: 'products',
      title: 'Popular Bread',
      subtitle: '',
      bgColor: '#FFFFFF',
      textColor: '#1A1A1A',
      align: 'center'
    },
    {
      id: 'b-split-1',
      type: 'editorial',
      title: 'The Art of Clean Luxury',
      subtitle: 'Every formula is dermatologist-tested, cruelty-free, and enriched with cold-pressed plant oils. No compromises between performance and skin wellness.',
      eyebrow: 'Atelier Journal',
      buttonText: 'Explore Our Philosophy',
      bgColor: '#F8F0EC',
      textColor: '#1A1A1A',
      align: 'left',
      imageUrl: `${import.meta.env.BASE_URL}images/bread-nut-loaf.jpg`
    },
    {
      id: 'b-test-1',
      type: 'testimonial',
      title: '“The Luminous Silk Foundation feels like second skin. It gives the softest, most natural bridal glow I have ever worn.”',
      subtitle: '— Vogue Beauty Awards 2026 Winner',
      bgColor: '#1A1A1A',
      textColor: '#FFFFFF',
      align: 'center'
    },
    {
      id: 'b-news-1',
      type: 'newsletter',
      title: 'Join the Lumière Inner Circle',
      subtitle: 'Receive 15% off your first order, early access to limited-edition drops, and personalized beauty notes.',
      buttonText: 'Subscribe',
      bgColor: '#E8D5CC',
      textColor: '#1A1A1A',
      align: 'center'
    }
  ],
  Shop: [
    {
      id: 'b-ann-shop',
      type: 'announcement',
      title: 'Seasonal Atelier Event: Save 20% on Brush & Palette Sets',
      subtitle: 'Applied automatically at checkout.',
      bgColor: '#1A1A1A',
      textColor: '#FFFFFF',
      align: 'center'
    },
    {
      id: 'b-prod-shop',
      type: 'products',
      title: 'All Collections',
      subtitle: 'Explore our complete wardrobe of modern beauty essentials.',
      bgColor: '#FFFFFF',
      textColor: '#1A1A1A',
      align: 'center'
    }
  ],
  About: [
    {
      id: 'b-split-about',
      type: 'editorial',
      title: 'Born in Paris. Made for Every Skin Tone.',
      subtitle: 'Founded in 2021, Lumière unites Parisian artistry with clean botanical science to create timeless, tactile cosmetics that celebrate individuality.',
      buttonText: 'Browse Bestsellers',
      bgColor: '#F8F0EC',
      textColor: '#1A1A1A',
      align: 'left',
      imageUrl: `${import.meta.env.BASE_URL}images/bread-chocolate-loaf.jpg`
    },
    {
      id: 'b-test-about',
      type: 'testimonial',
      title: '“Thoughtful luxury that belongs on every vanity.”',
      subtitle: '— Harper’s Bazaar',
      bgColor: '#FFFFFF',
      textColor: '#1A1A1A',
      align: 'center'
    }
  ],
  Contact: [
    {
      id: 'b-ann-contact',
      type: 'announcement',
      title: 'Beauty Concierge Available Mon–Sat, 9am–7pm EST',
      subtitle: 'concierge@lumierebeauty.com  •  +1 (800) 555-0194',
      bgColor: '#F8F0EC',
      textColor: '#1A1A1A',
      align: 'center'
    },
    {
      id: 'b-news-contact',
      type: 'newsletter',
      title: 'Stay in Touch with Our Atelier',
      subtitle: 'Sign up for private consultations, pop-up invitations, and product previews.',
      buttonText: 'Join List',
      bgColor: '#FFFFFF',
      textColor: '#1A1A1A',
      align: 'center'
    }
  ]
};

const SALES_CHART_DATA = [
  { month: 'Jul', revenue: 12400, orders: 145 },
  { month: 'Aug', revenue: 15800, orders: 182 },
  { month: 'Sep', revenue: 14200, orders: 168 },
  { month: 'Oct', revenue: 19600, orders: 224 },
  { month: 'Nov', revenue: 28400, orders: 318 },
  { month: 'Dec', revenue: 34200, orders: 390 },
];

const WIDGET_LIBRARY = [
  { type: 'hero', label: 'Hero Banner', icon: ImageIcon, defaultData: { title: 'Freshly Baked Bread', subtitle: 'Soft, delicious bread baked fresh for every order.', buttonText: 'Shop Now', bgColor: '#F8F0EC', textColor: '#1A1A1A', align: 'left', imageUrl: `${import.meta.env.BASE_URL}images/bread-gift-box.jpg` } },
  { type: 'products', label: 'Product Grid', icon: LayoutGrid, defaultData: { title: 'Curated Favorites', subtitle: 'Filterable luxury cosmetics grid synced with your inventory.', bgColor: '#FFFFFF', textColor: '#1A1A1A', align: 'center' } },
  { type: 'categories', label: 'Category Strip', icon: Layers, defaultData: { title: 'Explore Categories', subtitle: 'Discover formulas tailored to your routine.', bgColor: '#FFFFFF', textColor: '#1A1A1A', align: 'center' } },
  { type: 'editorial', label: 'Image + Text Split', icon: FileText, defaultData: { title: 'Fresh from the Oven', subtitle: 'Every loaf is baked fresh with care and packed for delivery.', buttonText: 'Learn More', bgColor: '#F8F0EC', textColor: '#1A1A1A', align: 'left', imageUrl: `${import.meta.env.BASE_URL}images/bread-nut-loaf.jpg` } },
  { type: 'announcement', label: 'Announcement Strip', icon: Megaphone, defaultData: { title: 'Limited Time: Free Gift on Orders Over ₦100', subtitle: 'No code required.', bgColor: '#1A1A1A', textColor: '#FFFFFF', align: 'center' } },
  { type: 'testimonial', label: 'Testimonial Block', icon: MessageSquareQuote, defaultData: { title: '“Unmatched elegance and effortless wear from morning to midnight.”', subtitle: '— Allure Beauty Review', bgColor: '#F8F0EC', textColor: '#1A1A1A', align: 'center' } },
  { type: 'newsletter', label: 'Newsletter Section', icon: Mail, defaultData: { title: 'Be the First to Know', subtitle: 'Subscribe for private launches and beauty tips.', buttonText: 'Subscribe', bgColor: '#E8D5CC', textColor: '#1A1A1A', align: 'center' } },
];

// Helper to safely load from localStorage
function loadStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    const parsed = saved ? JSON.parse(saved) : fallback;
    return parsed && typeof parsed === 'object' ? parsed : fallback;
  } catch {
    return fallback;
  }
}

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================

export default function App({ initialMode = 'storefront' }) {
  // Primary Mode: 'storefront' | 'admin' | 'builder' | 'shared_cc' | 'shared_riders'
  const [mode, setMode] = useState(initialMode);

  // Persisted State
  const [settings, setSettings] = useState(() => loadStorage('lumiere_settings_v3', INITIAL_SETTINGS));
  const [products, setProducts] = useState(() => loadStorage('lumiere_products_v3', INITIAL_PRODUCTS));
  const [orders, setOrders] = useState(() => loadStorage('lumiere_orders_v2', INITIAL_ORDERS));
  const [customers, setCustomers] = useState(() => loadStorage('lumiere_customers_v2', INITIAL_CUSTOMERS));
  const [users, setUsers] = useState(() => loadStorage('lumiere_users_v2', INITIAL_USERS));
  const [pages, setPages] = useState(() => loadStorage('lumiere_pages_v3', INITIAL_PAGES));

  // Active User for Role Simulator
  const [activeUserId, setActiveUserId] = useState('u1');
  const activeUser = useMemo(() => users.find(u => u.id === activeUserId) || users[0], [users, activeUserId]);

  // Storefront UI State
  const [activePage, setActivePage] = useState('Home');
  const [selectedStoreZone, setSelectedStoreZone] = useState('All Zones');
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [pendingPayment, setPendingPayment] = useState(null);
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [productFilter, setProductFilter] = useState('All');
  const [newsletterEmail, setNewsletterEmail] = useState('');

  // Admin UI State
  const [adminTab, setAdminTab] = useState('overview');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [editingProduct, setEditingProduct] = useState(null);
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [paystackUnlocked, setPaystackUnlocked] = useState(false);

  // Builder UI State
  const [builderPage, setBuilderPage] = useState('Home');
  const [draftBlocks, setDraftBlocks] = useState(pages['Home'] || []);
  const [builderHistory, setBuilderHistory] = useState([]);
  const [selectedBlockId, setSelectedBlockId] = useState(null);
  const [builderLeftTab, setBuilderLeftTab] = useState('widgets'); // 'widgets' | 'inspector'
  const [builderDevice, setBuilderDevice] = useState('desktop'); // 'desktop' | 'tablet' | 'mobile'

  // Global Toast Notification
  const [toast, setToast] = useState(null);
  const notify = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3200);
  };

  // Persist to localStorage
  useEffect(() => { localStorage.setItem('lumiere_settings_v3', JSON.stringify(settings)); }, [settings]);
  useEffect(() => { localStorage.setItem('lumiere_products_v3', JSON.stringify(products)); }, [products]);
  useEffect(() => { localStorage.setItem('lumiere_orders_v2', JSON.stringify(orders)); }, [orders]);
  useEffect(() => { localStorage.setItem('lumiere_customers_v2', JSON.stringify(customers)); }, [customers]);
  useEffect(() => { localStorage.setItem('lumiere_users_v2', JSON.stringify(users)); }, [users]);
  useEffect(() => { localStorage.setItem('lumiere_pages_v3', JSON.stringify(pages)); }, [pages]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const reference = params.get('paystack_reference') || params.get('reference') || params.get('trxref');
    if (!reference) return;

    const apiUrl = (settings.paystackApiUrl || '/api').replace(/\/$/, '');
    fetch(`${apiUrl}/paystack/verify/${encodeURIComponent(reference)}`)
      .then(response => response.json())
      .then(result => {
        if (result.data?.status === 'success') {
          setOrders(current => current.map(order =>
            order.paystackReference === reference ? { ...order, paymentStatus: 'Paid', status: 'Confirmed' } : order
          ));
          setCustomers(current => current.map(customer =>
            current.some(order => order.paystackReference === reference && order.customerEmail === customer.email)
              ? { ...customer, paid: true }
              : customer
          ));
          notify('Payment verified successfully.');
          window.history.replaceState({}, document.title, window.location.pathname);
        }
      })
      .catch(() => notify('Could not verify the payment yet.', 'error'));
  }, [settings.paystackApiUrl]);

  useEffect(() => {
    let scrollTimer;
    const handleScroll = () => {
      const buttons = document.querySelectorAll('.buy-now-scroll-bounce');
      buttons.forEach(button => button.classList.add('is-scrolling'));
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => {
        buttons.forEach(button => button.classList.remove('is-scrolling'));
      }, 220);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(scrollTimer);
    };
  }, []);

  // Sync draft blocks when switching builder page
  useEffect(() => {
    setDraftBlocks(pages[builderPage] || []);
    setSelectedBlockId(null);
    setBuilderHistory([]);
  }, [builderPage]);

  // Buy Now -> replaces Add to Cart, adds item & opens Checkout immediately
  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === product.id);
      if (existing) {
        return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...prev, { ...product, qty: 1 }];
    });
    notify(`Proceeding to checkout for ${product.name}`);
    setIsCartOpen(true);
  };

  // Simulated Lagos Checkout -> Creates real order categorized by Lagos Zone
  const handleCheckout = async (checkoutData) => {
    if (cart.length === 0) return;
    const newOrderId = `ORD-${1046 + orders.length}`;
    const paystackReference = `JB-${Date.now()}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
    const newOrder = {
      id: newOrderId,
      customerName: checkoutData.name || 'Guest Customer',
      customerEmail: checkoutData.email || 'guest@lumierebeauty.com',
      customerPhone: checkoutData.phone || 'Not provided',
      zone: checkoutData.zone || 'Ikeja',
      address: checkoutData.fulfillment === 'Delivery'
        ? checkoutData.address
        : `PICKUP: ${checkoutData.pickupHub}`,
      fulfillment: checkoutData.fulfillment,
      timeFrame: checkoutData.timeFrame,
      date: new Date().toISOString().split('T')[0],
      total: checkoutData.total ?? cartSubtotal,
      paymentStatus: checkoutData.paymentStatus || 'Pending',
      paystackReference,
      deliveryStatus: 'Not Delivered',
      status: 'Pending',
      items: cart.map(i => ({ name: i.name, qty: i.qty, price: i.price }))
    };
    setOrders(prev => [newOrder, ...prev]);

    // Update or add customer record
    setCustomers(prev => {
      const exists = prev.find(c => c.email.toLowerCase() === newOrder.customerEmail.toLowerCase());
      if (exists) {
        return prev.map(c => c.id === exists.id ? { ...c, orders: c.orders + 1, spent: c.spent + cartSubtotal, phone: newOrder.customerPhone } : c);
      }
      return [{
        id: `cust-${Date.now()}`,
        name: newOrder.customerName,
        email: newOrder.customerEmail,
        phone: newOrder.customerPhone,
        orders: 1,
        spent: cartSubtotal,
        joined: newOrder.date,
        location: `${newOrder.zone}, Lagos`
      }, ...prev];
    });

    try {
      const apiUrl = (settings.paystackApiUrl || '/api').replace(/\/$/, '');
      const callbackUrl = `${window.location.origin}${window.location.pathname}`;
      const response = await fetch(`${apiUrl}/paystack/initialize`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: checkoutData.email,
          amount: checkoutData.total ?? cartSubtotal,
          reference: paystackReference,
          callbackUrl,
          channels: checkoutData.channels,
          metadata: {
            order_id: newOrderId,
            customer_name: checkoutData.name,
            customer_phone: checkoutData.phone,
          },
        }),
      });
      const result = await response.json();
      if (!response.ok || !result.data?.authorization_url) {
        throw new Error(result.error || 'Could not start Paystack payment.');
      }
      setCart([]);
      setIsCartOpen(false);
      setPendingPayment({
        orderId: newOrderId,
        date: newOrder.date,
        total: checkoutData.total ?? cartSubtotal,
        authorizationUrl: result.data.authorization_url,
        reference: paystackReference,
      });
    } catch (error) {
      notify(error.message, 'error');
    }
  };

  // Update an existing order (used by Customer Care, Logistics Manager, Admin)
  const updateOrderDetails = (orderId, updatedFields) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, ...updatedFields } : o));
    if (selectedOrder && selectedOrder.id === orderId) {
      setSelectedOrder(prev => ({ ...prev, ...updatedFields }));
    }
    notify(`Order ${orderId} updated successfully`);
  };

  const toggleWishlist = (id) => {
    setWishlist(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const updateCartQty = (id, quantity) => {
    setCart(prev => quantity <= 0
      ? prev.filter(item => item.id !== id)
      : prev.map(item => item.id === id ? { ...item, qty: quantity } : item));
  };

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const cartSubtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);

  // Builder Actions
  const pushHistory = () => setBuilderHistory(prev => [...prev.slice(-15), draftBlocks]);

  const addBlock = (widget) => {
    pushHistory();
    const newBlock = {
      id: `b-${Date.now()}`,
      type: widget.type,
      ...widget.defaultData
    };
    setDraftBlocks(prev => [...prev, newBlock]);
    setSelectedBlockId(newBlock.id);
    setBuilderLeftTab('inspector');
    notify(`Added ${widget.label}`);
  };

  const updateBlock = (id, patch) => {
    setDraftBlocks(prev => prev.map(b => b.id === id ? { ...b, ...patch } : b));
  };

  const moveBlock = (index, direction) => {
    const target = index + direction;
    if (target < 0 || target >= draftBlocks.length) return;
    pushHistory();
    const next = [...draftBlocks];
    [next[index], next[target]] = [next[target], next[index]];
    setDraftBlocks(next);
  };

  const duplicateBlock = (index) => {
    pushHistory();
    const copy = { ...draftBlocks[index], id: `b-${Date.now()}` };
    const next = [...draftBlocks];
    next.splice(index + 1, 0, copy);
    setDraftBlocks(next);
    setSelectedBlockId(copy.id);
  };

  const deleteBlock = (id) => {
    pushHistory();
    setDraftBlocks(prev => prev.filter(b => b.id !== id));
    if (selectedBlockId === id) {
      setSelectedBlockId(null);
      setBuilderLeftTab('widgets');
    }
  };

  const undoBuilder = () => {
    if (builderHistory.length === 0) return;
    const prev = builderHistory[builderHistory.length - 1];
    setDraftBlocks(prev);
    setBuilderHistory(h => h.slice(0, -1));
    notify('Undid last change');
  };

  const publishPage = () => {
    setPages(prev => ({ ...prev, [builderPage]: draftBlocks }));
    setActivePage(builderPage);
    notify(`Published "${builderPage}" to Live Storefront!`);
  };

  const openBuilderForPage = (pageName) => {
    if (!activeUser?.permissions?.editPages) {
      notify(`Access denied: ${activeUser.role} cannot edit pages.`, 'error');
      return;
    }
    setBuilderPage(pageName);
    setDraftBlocks(pages[pageName] || []);
    setSelectedBlockId(null);
    setMode('builder');
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1A1A1A] font-sans antialiased selection:bg-[#E8D5CC] selection:text-[#1A1A1A]">
      {/* Load Playfair Display serif font for luxury beauty typography */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Inter:wght@300;400;500;600;700&display=swap');
        .font-serif-luxury { font-family: 'Playfair Display', Georgia, serif; }
        .font-sans { font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif; }
      `}</style>

      {initialMode !== 'storefront' && (
      <div className="sticky top-0 z-50 bg-[#141414] text-white border-b border-white/10 px-4 h-11 flex items-center justify-between text-xs">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 font-semibold tracking-wider uppercase text-[#E8D5CC]">
            <Sparkles className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{settings.storeName} CMS</span>
          </div>
          <span className="hidden md:inline text-white/20">|</span>
          <div className="flex items-center bg-white/10 p-0.5 rounded-md">
            <button
              onClick={() => setMode('storefront')}
              className={`px-2.5 py-1 rounded transition flex items-center gap-1.5 ${mode === 'storefront' ? 'bg-white text-[#1A1A1A] font-medium shadow-sm' : 'text-white/75 hover:text-white'}`}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>Storefront</span>
            </button>
            <button
              onClick={() => setMode('admin')}
              className={`px-2.5 py-1 rounded transition flex items-center gap-1.5 ${mode === 'admin' ? 'bg-white text-[#1A1A1A] font-medium shadow-sm' : 'text-white/75 hover:text-white'}`}
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              <span>Admin</span>
            </button>
            <button
              onClick={() => openBuilderForPage(activePage)}
              className={`px-2.5 py-1 rounded transition flex items-center gap-1.5 ${mode === 'builder' ? 'bg-[#C49A83] text-white font-medium shadow-sm' : 'text-white/75 hover:text-white'}`}
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>Visual Builder</span>
            </button>
          </div>
        </div>

        {/* Active Role Simulator Indicator */}
        <div className="flex items-center gap-2">
          <span className="hidden sm:inline text-white/50">Active User:</span>
          <select
            value={activeUserId}
            onChange={(e) => {
              setActiveUserId(e.target.value);
              const u = users.find(x => x.id === e.target.value);
              if (u) notify(`Switched active user to ${u.name} (${u.role})`);
            }}
            className="bg-white/10 hover:bg-white/15 border border-white/15 text-white rounded px-2 py-1 text-xs outline-none cursor-pointer"
          >
            {users.map(u => (
              <option key={u.id} value={u.id} className="text-[#1A1A1A]">
                {u.name} ({u.role})
              </option>
            ))}
          </select>
        </div>
      </div>
      )}

      {/* =====================================================================
          MODE 1: LIVE STOREFRONT
         ===================================================================== */}
      {mode === 'storefront' && (
        <StorefrontView
          settings={settings}
          products={products}
          pages={pages}
          activePage={activePage}
          setActivePage={setActivePage}
          selectedStoreZone={selectedStoreZone}
          setSelectedStoreZone={setSelectedStoreZone}
          cartCount={cartCount}
          wishlist={wishlist}
          toggleWishlist={toggleWishlist}
          addToCart={addToCart}
          onOpenCart={() => setIsCartOpen(true)}
          onQuickView={(p) => setQuickViewProduct(p)}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          isSearchOpen={isSearchOpen}
          setIsSearchOpen={setIsSearchOpen}
          productFilter={productFilter}
          setProductFilter={setProductFilter}
          newsletterEmail={newsletterEmail}
          setNewsletterEmail={setNewsletterEmail}
          notify={notify}
          deliveredOrders={orders.filter(order => order.deliveryStatus === 'Delivered').length}
        />
      )}

      {/* =====================================================================
          MODE 2: WORDPRESS-STYLE ADMIN DASHBOARD
         ===================================================================== */}
      {mode === 'admin' && (
        <AdminDashboard
          adminTab={adminTab}
          setAdminTab={setAdminTab}
          settings={settings}
          setSettings={setSettings}
          products={products}
          setProducts={setProducts}
          orders={orders}
          setOrders={setOrders}
          updateOrderDetails={updateOrderDetails}
          customers={customers}
          users={users}
          setUsers={setUsers}
          activeUser={activeUser}
          pages={pages}
          openBuilderForPage={openBuilderForPage}
          selectedOrder={selectedOrder}
          setSelectedOrder={setSelectedOrder}
          editingProduct={editingProduct}
          setEditingProduct={setEditingProduct}
          isProductModalOpen={isProductModalOpen}
          setIsProductModalOpen={setIsProductModalOpen}
          isUserModalOpen={isUserModalOpen}
          setIsUserModalOpen={setIsUserModalOpen}
          paystackUnlocked={paystackUnlocked}
          setPaystackUnlocked={setPaystackUnlocked}
          onOpenSharedPage={(sharedMode) => setMode(sharedMode)}
          notify={notify}
        />
      )}

      {/* =====================================================================
          MODE 3: ELEMENTOR-STYLE VISUAL PAGE BUILDER
         ===================================================================== */}
      {mode === 'builder' && (
        <VisualBuilder
          settings={settings}
          setSettings={setSettings}
          products={products}
          pages={pages}
          builderPage={builderPage}
          setBuilderPage={setBuilderPage}
          draftBlocks={draftBlocks}
          selectedBlockId={selectedBlockId}
          setSelectedBlockId={setSelectedBlockId}
          builderLeftTab={builderLeftTab}
          setBuilderLeftTab={setBuilderLeftTab}
          builderDevice={builderDevice}
          setBuilderDevice={setBuilderDevice}
          addBlock={addBlock}
          updateBlock={updateBlock}
          moveBlock={moveBlock}
          duplicateBlock={duplicateBlock}
          deleteBlock={deleteBlock}
          undoBuilder={undoBuilder}
          canUndo={builderHistory.length > 0}
          publishPage={publishPage}
          onExit={() => setMode('admin')}
        />
      )}

      {/* =====================================================================
          SHARED PAGE: CUSTOMER CARE ORDER TRACKER
         ===================================================================== */}
      {mode === 'shared_cc' && (
        <SharedOrderPage
          title="Customer Care Order Tracker"
          subtitle="Shared live view showing customer payment status (Paid / Pending), Lagos zones, and 2-hour delivery windows."
          orders={orders}
          updateOrderDetails={updateOrderDetails}
          onSelectOrder={(o) => setSelectedOrder(o)}
          onBack={() => setMode('admin')}
        />
      )}

      {/* =====================================================================
          SHARED PAGE: RIDER DELIVERY BOARD
         ===================================================================== */}
      {mode === 'shared_riders' && (
        <SharedOrderPage
          title="Rider Delivery Board (Lagos Zones)"
          subtitle="Shared dispatch view showing addresses, delivery phone numbers, time frames, and live delivery status."
          orders={orders}
          updateOrderDetails={updateOrderDetails}
          onSelectOrder={(o) => setSelectedOrder(o)}
          onBack={() => setMode('admin')}
          isRiderView
        />
      )}

      {/* Buy Now Checkout Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        updateQty={updateCartQty}
        subtotal={cartSubtotal}
        coupons={settings.coupons || []}
        deliveryFee={Number(settings.deliveryFee || 0)}
        accentColor={settings.accentColor}
        paystackApiUrl={settings.paystackApiUrl}
        defaultZone={selectedStoreZone !== 'All Zones' ? selectedStoreZone : 'Lekki'}
        onCheckout={handleCheckout}
      />

      {pendingPayment && (
        <PaymentStage
          payment={pendingPayment}
          accentColor={settings.accentColor}
          onCancel={() => {
            setPendingPayment(null);
            notify('Payment cancelled. Your checkout was not completed.');
          }}
          onPay={() => window.location.assign(pendingPayment.authorizationUrl)}
        />
      )}

      {/* Order Detail & Role-Based Inline Edit Modal */}
      {selectedOrder && (
        <OrderDetailModal
          order={selectedOrder}
          permissions={activeUser?.permissions || {}}
          role={activeUser?.role || 'Viewer'}
          onClose={() => setSelectedOrder(null)}
          onSave={(updatedFields) => updateOrderDetails(selectedOrder.id, updatedFields)}
        />
      )}

      {/* Floating WhatsApp Customer Care Button (Storefront) */}
      {mode === 'storefront' && (
        <a
          href={`https://wa.me/${(settings.whatsappNumber || '2348001234567').replace(/[^0-9]/g, '')}?text=${encodeURIComponent(settings.whatsappMessage || 'Hello Customer Care!')}`}
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-6 right-6 z-40 flex items-center gap-2 bg-[#25D366] hover:bg-[#20BA5A] text-white pl-3.5 pr-4 py-3 rounded-full shadow-2xl transition transform hover:scale-105"
          title="Chat with Customer Care on WhatsApp"
        >
          <MessageCircle className="w-5 h-5 fill-white" />
          <span className="text-xs font-semibold tracking-wide hidden sm:inline">WhatsApp Care</span>
        </a>
      )}

      {/* Product Quick View Modal */}
      {quickViewProduct && (
        <QuickViewModal
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
          onAddToCart={(p) => { addToCart(p); setQuickViewProduct(null); }}
          isWishlisted={wishlist.includes(quickViewProduct.id)}
          toggleWishlist={toggleWishlist}
          accentColor={settings.accentColor}
        />
      )}

      {isProductModalOpen && (
        <ProductModal
          product={editingProduct}
          onClose={() => { setIsProductModalOpen(false); setEditingProduct(null); }}
          onSave={(product) => {
            if (editingProduct) {
              setProducts(current => current.map(item => item.id === editingProduct.id ? { ...item, ...product } : item));
              notify(`Updated "${product.name}"`);
            } else {
              setProducts(current => [{ id: `p-${Date.now()}`, rating: 5, reviews: 0, shades: [], ...product }, ...current]);
              notify(`Created "${product.name}"`);
            }
            setIsProductModalOpen(false);
            setEditingProduct(null);
          }}
        />
      )}

      {isUserModalOpen && (
        <UserModal
          onClose={() => setIsUserModalOpen(false)}
          onAdd={(user) => {
            setUsers(current => [...current, user]);
            setIsUserModalOpen(false);
            notify(`Invited ${user.name}`);
          }}
        />
      )}

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-[100] flex items-center gap-2.5 bg-[#1A1A1A] text-white px-4 py-3 rounded-lg shadow-2xl border border-white/10 animate-fade-in text-sm">
          {toast.type === 'error'
            ? <AlertCircle className="w-4 h-4 text-rose-400" />
            : <CheckCircle2 className="w-4 h-4 text-[#C49A83]" />}
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// STOREFRONT VIEW
// ============================================================================

function StorefrontView({
  settings, products, pages, activePage, setActivePage,
  selectedStoreZone, setSelectedStoreZone,
  cartCount, wishlist, toggleWishlist, addToCart, onOpenCart,
  onQuickView, searchQuery, setSearchQuery, isSearchOpen, setIsSearchOpen,
  productFilter, setProductFilter, newsletterEmail, setNewsletterEmail, notify
}) {
  const blocks = pages[activePage] || pages['Home'];
  const navLinks = settings.navLinks?.length ? settings.navLinks : Object.keys(pages);

  const filteredProducts = useMemo(() => {
    let list = products;
    if (productFilter !== 'All') {
      list = list.filter(p => p.tag === productFilter || p.category === productFilter);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(p => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
    }
    return list;
  }, [products, productFilter, searchQuery]);

  return (
    <div className="flex flex-col flex-1 bg-white">
      {/* Editable Announcement Bar */}
      <div
        className="w-full py-2.5 px-4 text-center text-[11px] sm:text-xs tracking-[0.12em] uppercase font-medium"
        style={{ backgroundColor: settings.announcementBg, color: settings.announcementColor }}
      >
        {settings.announcementText}
      </div>

      {/* Storefront Header */}
      <header className="sticky top-11 z-40 bg-white/95 backdrop-blur-md border-b border-[#E8D5CC]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          {/* Logo */}
          <button
            onClick={() => setActivePage('Home')}
            className="text-left group"
          >
            <div className="font-serif-luxury text-2xl sm:text-3xl tracking-[0.18em] text-[#1A1A1A] leading-none">
              {settings.storeName}
            </div>
            <div className="text-[10px] tracking-[0.25em] uppercase text-[#C49A83] mt-1">
              {settings.storeTagline}
            </div>
          </button>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map(link => (
              <button
                key={link}
                onClick={() => { setActivePage(link); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className={`text-xs uppercase tracking-[0.16em] transition pb-1 border-b ${activePage === link ? 'border-[#C49A83] text-[#1A1A1A] font-semibold' : 'border-transparent text-[#555] hover:text-[#1A1A1A]'}`}
              >
                {link}
              </button>
            ))}
          </nav>

          {/* Right Utilities */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="p-2 text-[#1A1A1A] hover:text-[#C49A83] transition"
              title="Search"
            >
              <Search className="w-5 h-5 stroke-[1.5]" />
            </button>
            <button
              onClick={() => notify(`${wishlist.length} item(s) in your wishlist`)}
              className="relative p-2 text-[#1A1A1A] hover:text-[#C49A83] transition"
              title="Wishlist"
            >
              <Heart className="w-5 h-5 stroke-[1.5]" />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-0.5 w-4 h-4 rounded-full text-[10px] font-semibold text-white flex items-center justify-center" style={{ backgroundColor: settings.accentColor }}>
                  {wishlist.length}
                </span>
              )}
            </button>
            <button
              onClick={onOpenCart}
              className="relative p-2 flex items-center gap-2 text-[#1A1A1A] hover:text-[#C49A83] transition"
              title="Shopping Bag"
            >
              <ShoppingBag className="w-5 h-5 stroke-[1.5]" />
              <span className="w-5 h-5 rounded-full text-[11px] font-semibold text-white flex items-center justify-center" style={{ backgroundColor: '#1A1A1A' }}>
                {cartCount}
              </span>
            </button>
          </div>
        </div>

        {/* Expandable Search Bar */}
        {isSearchOpen && (
          <div className="border-t border-[#E8D5CC]/60 bg-[#FAF6F4] px-4 py-3">
            <div className="max-w-xl mx-auto flex items-center gap-3 bg-white px-4 py-2 rounded-full border border-[#E8D5CC]">
              <Search className="w-4 h-4 text-[#888]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => { setSearchQuery(e.target.value); if (activePage !== 'Shop') setActivePage('Shop'); }}
                placeholder="Search bread, cookies, loaves..."
                className="flex-1 text-sm outline-none bg-transparent"
                autoFocus
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery('')} className="text-xs text-[#888] hover:text-[#1A1A1A]">Clear</button>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Render Dynamic Page Builder Blocks */}
      <main className="flex-1">
        {blocks.map(block => (
          <PageBlockRenderer
            key={block.id}
            block={block}
            settings={settings}
            products={filteredProducts}
            productFilter={productFilter}
            setProductFilter={setProductFilter}
            wishlist={wishlist}
            toggleWishlist={toggleWishlist}
            addToCart={addToCart}
            onQuickView={onQuickView}
            setActivePage={setActivePage}
            newsletterEmail={newsletterEmail}
            setNewsletterEmail={setNewsletterEmail}
            notify={notify}
            deliveredOrders={orders.filter(order => order.deliveryStatus === 'Delivered').length}
          />
        ))}
      </main>

      {/* Clean Multi-Column Footer */}
      <footer className="bg-[#1A1A1A] text-white/80 pt-16 pb-10 px-4 sm:px-6 lg:px-8 border-t border-white/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          <div className="space-y-4">
            <div className="font-serif-luxury text-2xl tracking-[0.2em] text-white">{settings.storeName}</div>
            <p className="text-sm text-white/60 leading-relaxed">
              Freshly baked bread and sweet treats, carefully prepared and delivered with care.
            </p>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-[0.18em] text-[#E8D5CC] font-semibold mb-4">Boutique</h4>
            <ul className="space-y-2.5 text-sm">
              {['Bread', 'Loaves', 'Cookies', 'Gift Boxes'].map(cat => (
                <li key={cat}>
                  <button
                    onClick={() => { setProductFilter(cat); setActivePage('Shop'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                    className="hover:text-white transition"
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-[0.18em] text-[#E8D5CC] font-semibold mb-4">Information</h4>
            <ul className="space-y-2.5 text-sm">
              {navLinks.map(link => (
                <li key={link}>
                  <button onClick={() => { setActivePage(link); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-white transition">
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-[0.18em] text-[#E8D5CC] font-semibold mb-4">Concierge</h4>
            <div className="space-y-2 text-sm text-white/70">
              <p>{settings.footerAddress}</p>
              <p>{settings.footerPhone}</p>
              <p>{settings.footerEmail}</p>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <p>{settings.footerNote}</p>
          <p>Crafted with {settings.storeName} Visual Commerce Suite</p>
        </div>
      </footer>
    </div>
  );
}

// Shared Block Renderer (used by BOTH Storefront and Visual Builder)
function PageBlockRenderer({
  block, settings, products, productFilter = 'All', setProductFilter = () => {},
  wishlist = [], toggleWishlist = () => {}, addToCart = () => {}, onQuickView = () => {},
  setActivePage = () => {}, newsletterEmail = '', setNewsletterEmail = () => {},
  notify = () => {}, isBuilderPreview = false, deliveredOrders = 0
}) {
  const alignClass = block.align === 'center' ? 'text-center items-center' : block.align === 'right' ? 'text-right items-end' : 'text-left items-start';

  switch (block.type) {
    case 'hero':
      return (
        <section style={{ backgroundColor: block.bgColor, color: block.textColor }} className="relative overflow-hidden">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 min-h-[520px] items-center">
            <div className={`px-6 sm:px-12 lg:px-16 py-16 flex flex-col justify-center gap-6 ${alignClass}`}>
              <span className="text-[11px] uppercase tracking-[0.25em] font-semibold" style={{ color: settings.accentColor }}>
                {block.eyebrow || 'New Collection 2026'}
              </span>
              <h1 className="font-serif-luxury text-4xl sm:text-5xl lg:text-6xl leading-[1.1] font-medium">
                {block.title}
              </h1>
              <p className="text-sm sm:text-base opacity-80 max-w-md leading-relaxed">
                {block.subtitle}
              </p>
              {block.buttonText && (
                <button
                  onClick={() => !isBuilderPreview && setActivePage('Shop')}
                  className="mt-2 px-8 py-3.5 text-xs uppercase tracking-[0.18em] font-semibold text-white transition hover:opacity-90"
                  style={{ backgroundColor: '#1A1A1A' }}
                >
                  {block.buttonText}
                </button>
              )}
            </div>
            <div className="h-[360px] lg:h-full w-full relative overflow-hidden">
              <img
                src={block.imageUrl || `${import.meta.env.BASE_URL}images/bread-gift-box.jpg`}
                alt={block.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>
      );

    case 'categories':
      return (
        <section style={{ backgroundColor: block.bgColor, color: block.textColor }} className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-16 text-center">
              {[
                { icon: Wheat, title: block.affordableTitle || 'Affordable Bread', text: block.affordableText || 'Our bread is affordable, fresh and delicious.' },
                { icon: Sparkles, title: block.sparklerTitle || 'Freshly Baked', text: block.sparklerText || 'Every loaf is baked fresh for every order.' },
                { icon: Truck, title: block.shippingTitle || 'Fastest Bread Delivery', text: block.shippingText || 'We deliver fresh bread even at the shortest notice.' },
              ].map(({ icon: Icon, title, text }) => (
                <div key={title} className="flex flex-col items-center">
                  <div className="mb-4" style={{ color: settings.accentColor }}><Icon className="w-12 h-12" strokeWidth={1.7} /></div>
                  <h3 className="font-bold text-lg sm:text-xl" style={{ color: settings.accentColor }}>{title}</h3>
                  <p className="mt-3 text-sm sm:text-base leading-7 text-gray-500 max-w-sm">{text}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 text-center text-sm font-medium" style={{ color: settings.accentColor }}>
              {block.deliveryFeeLabel || 'Delivery'}: ₦{Number(block.deliveryFee || settings.deliveryFee || 0).toLocaleString()}
            </div>
            <div className="mt-14 sm:mt-20 text-center">
              <div className="text-5xl sm:text-6xl font-semibold tracking-wide" style={{ color: settings.accentColor }}>{(Number(String(block.deliveryCount || '5').replace(/,/g, '')) || 5) + deliveredOrders}</div>
              <div className="mt-2 font-semibold text-lg sm:text-xl" style={{ color: settings.accentColor }}>{block.deliveryLabel || 'Successful Bread Deliveries'}</div>
            </div>
          </div>
        </section>
      );

    case 'products':
      const filterTabs = ['All', 'Bestsellers', 'New Arrivals', 'Bread', 'Cookies'];
      return (
        <section style={{ backgroundColor: block.bgColor, color: block.textColor }} className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className={`flex flex-col mb-8 ${alignClass}`}>
              <h2 className="font-serif-luxury text-3xl sm:text-4xl mb-2">
                {block.title === 'Iconic Bestsellers' ? 'Popular Bread' : block.title}
              </h2>
              <p className="text-sm opacity-70">{block.subtitle}</p>
            </div>

            {/* Filter Tabs */}
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10">
              {filterTabs.map(tab => (
                <button
                  key={tab}
                  onClick={() => !isBuilderPreview && setProductFilter(tab)}
                  className={`px-4 py-1.5 rounded-full text-xs uppercase tracking-[0.12em] transition border ${productFilter === tab ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]' : 'bg-white text-[#555] border-[#E8D5CC] hover:border-[#C49A83]'}`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {products.map(product => {
                const isWish = wishlist.includes(product.id);
                return (
                  <div key={product.id} className="group flex flex-col bg-white border border-[#ECECEC] p-3 hover:shadow-lg transition-shadow duration-300">
                    <div className="relative mx-auto w-full aspect-square bg-[#F8F0EC] overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover transition duration-700 group-hover:scale-105"
                      />
                      {product.badge && (
                        <span className="absolute top-3 left-3 bg-white/90 text-[#1A1A1A] text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 font-semibold">
                          {product.badge}
                        </span>
                      )}
                      {/* Hover Actions */}
                      <div className="absolute top-3 right-3 flex flex-col gap-2">
                        <button
                          onClick={() => !isBuilderPreview && toggleWishlist(product.id)}
                          className="w-8 h-8 rounded-full bg-white/90 flex items-center justify-center shadow-sm hover:bg-white transition"
                          title="Wishlist"
                        >
                          <Heart className={`w-4 h-4 ${isWish ? 'fill-[#C49A83] text-[#C49A83]' : 'text-[#1A1A1A]'}`} />
                        </button>
                        <button
                          onClick={() => !isBuilderPreview && onQuickView(product)}
                          className="w-8 h-8 rounded-full bg-white/90 flex items-center justify-center shadow-sm hover:bg-white transition"
                          title="Quick View"
                        >
                          <Eye className="w-4 h-4 text-[#1A1A1A]" />
                        </button>
                      </div>
                    </div>
                    <div className="pt-3">
                      <div className="text-[10px] uppercase tracking-[0.12em] text-[#888]">{product.category}</div>
                      <h3 className="text-sm font-medium mt-1 min-h-10">{product.name}</h3>
                      <div className="text-sm font-semibold mt-1">₦{product.price}</div>
                    </div>
                    <button
                      onClick={() => !isBuilderPreview && onQuickView(product)}
                      className="buy-now-scroll-bounce mt-3 w-full px-5 py-2.5 text-white text-[11px] uppercase tracking-[0.18em] font-medium transition"
                      style={{ backgroundColor: settings.accentColor }}
                    >
                      Buy Now
                    </button>
                    {product.shades && product.shades.length > 0 && (
                      <div className="flex items-center gap-1.5 mt-2">
                        {product.shades.map((s, idx) => (
                          <span key={idx} className="w-3.5 h-3.5 rounded-full border border-black/15" style={{ backgroundColor: s }} />
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      );

    case 'editorial':
      return (
        <section style={{ backgroundColor: block.bgColor, color: block.textColor }} className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="aspect-[4/3] overflow-hidden bg-white shadow-sm">
              <img
                src={block.imageUrl || `${import.meta.env.BASE_URL}images/bread-nut-loaf.jpg`}
                alt={block.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className={`flex flex-col gap-5 ${alignClass}`}>
              <span className="text-[11px] uppercase tracking-[0.22em] font-semibold" style={{ color: settings.accentColor }}>
                {block.eyebrow || 'Atelier Journal'}
              </span>
              <h2 className="font-serif-luxury text-3xl sm:text-4xl leading-tight">{block.title}</h2>
              <p className="text-sm sm:text-base opacity-80 leading-relaxed max-w-lg">{block.subtitle}</p>
              {block.buttonText && (
                <button
                  onClick={() => !isBuilderPreview && setActivePage('Shop')}
                  className="mt-2 px-7 py-3 text-xs uppercase tracking-[0.16em] font-semibold border border-current transition hover:opacity-75"
                >
                  {block.buttonText}
                </button>
              )}
            </div>
          </div>
        </section>
      );

    case 'announcement':
      return (
        <section style={{ backgroundColor: block.bgColor, color: block.textColor }} className="py-10 px-4 text-center">
          <div className="max-w-4xl mx-auto space-y-2">
            <h3 className="font-serif-luxury text-2xl sm:text-3xl">{block.title}</h3>
            {block.subtitle && <p className="text-xs sm:text-sm uppercase tracking-[0.16em] opacity-80">{block.subtitle}</p>}
          </div>
        </section>
      );

    case 'testimonial':
      return (
        <section style={{ backgroundColor: block.bgColor, color: block.textColor }} className="py-20 px-4 sm:px-6 text-center">
          <div className="max-w-3xl mx-auto space-y-5">
            <div className="flex justify-center gap-1" style={{ color: settings.accentColor }}>
              {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-current" />)}
            </div>
            <blockquote className="font-serif-luxury italic text-2xl sm:text-3xl lg:text-4xl leading-snug">
              {block.title}
            </blockquote>
            <div className="text-xs uppercase tracking-[0.2em] opacity-75">{block.subtitle}</div>
          </div>
        </section>
      );

    case 'newsletter':
      return (
        <section style={{ backgroundColor: block.bgColor, color: block.textColor }} className="py-16 sm:py-20 px-4 sm:px-6 text-center">
          <div className="max-w-xl mx-auto space-y-4">
            <h2 className="font-serif-luxury text-3xl sm:text-4xl">{block.title}</h2>
            <p className="text-sm opacity-80">{block.subtitle}</p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!newsletterEmail.trim()) return;
                notify(`Welcome to the Inner Circle! Check ${newsletterEmail} for 15% off.`);
                setNewsletterEmail('');
              }}
              className="mt-6 flex flex-col sm:flex-row gap-3 justify-center"
            >
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 text-sm bg-white text-[#1A1A1A] outline-none border border-black/10"
              />
              <button
                type="submit"
                className="px-7 py-3 text-xs uppercase tracking-[0.16em] font-semibold bg-[#1A1A1A] text-white hover:opacity-90 transition"
              >
                {block.buttonText || 'Subscribe'}
              </button>
            </form>
          </div>
        </section>
      );

    default:
      return null;
  }
}

// ============================================================================
// WORDPRESS-STYLE ADMIN DASHBOARD
// ============================================================================

function AdminDashboard({
  adminTab, setAdminTab, settings, setSettings, products, setProducts,
  orders, setOrders, updateOrderDetails, customers, users, setUsers, activeUser, pages,
  openBuilderForPage, selectedOrder, setSelectedOrder,
  editingProduct, setEditingProduct, isProductModalOpen, setIsProductModalOpen,
  isUserModalOpen, setIsUserModalOpen, paystackUnlocked, setPaystackUnlocked,
  onOpenSharedPage, notify
}) {
  const perms = activeUser?.permissions || {};
  const totalRevenue = orders.reduce((s, o) => s + o.total, 0);
  const [zoneFilter, setZoneFilter] = useState('All');
  const [paystackInputPwd, setPaystackInputPwd] = useState('');

  const navItems = [
    { id: 'overview', label: 'Dashboard', icon: LayoutDashboard, allowed: true },
    { id: 'orders', label: 'Orders / Sales', icon: ShoppingCart, allowed: perms.manageOrders },
    { id: 'riders', label: 'Riders & Logistics', icon: Truck, allowed: perms.view_riders_dashboard },
    { id: 'products', label: 'Products', icon: Package, allowed: perms.manageProducts },
    { id: 'delivery', label: 'Delivery Settings', icon: Truck, allowed: perms.manageProducts },
    { id: 'coupons', label: 'Coupons', icon: Tag, allowed: perms.manageProducts },
    { id: 'customers', label: 'Customers', icon: Users, allowed: perms.viewAnalytics || perms.manageOrders },
    { id: 'pages', label: 'Pages & Shareable', icon: FileText, allowed: perms.editPages || perms.manageOrders },
    { id: 'appearance', label: 'Appearance & WhatsApp', icon: Palette, allowed: perms.editPages || perms.manageProducts },
    { id: 'paystack', label: 'Paystack Payments', icon: CreditCard, allowed: activeUser?.role === 'Administrator' && perms.access_paystack },
    { id: 'users', label: 'Users & Roles', icon: Shield, allowed: perms.manageUsers },
  ];

  const handleSaveProduct = (prodData) => {
    if (editingProduct) {
      setProducts(prev => prev.map(p => p.id === editingProduct.id ? { ...p, ...prodData } : p));
      notify(`Updated "${prodData.name}"`);
    } else {
      setProducts(prev => [{ id: `p-${Date.now()}`, rating: 5.0, reviews: 0, shades: [], ...prodData }, ...prev]);
      notify(`Created "${prodData.name}"`);
    }
    setIsProductModalOpen(false);
    setEditingProduct(null);
  };

  const handleDeleteProduct = (id) => {
    setProducts(prev => prev.filter(p => p.id !== id));
    notify('Product removed from store');
  };

  const updateOrderStatus = (id, status) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
    notify(`Order ${id} marked as ${status}`);
  };

  const toggleUserPermission = (userId, permKey) => {
    setUsers(prev => prev.map(u => {
      if (u.id !== userId) return u;
      return { ...u, permissions: { ...u.permissions, [permKey]: !u.permissions[permKey] } };
    }));
  };

  const updateUserRole = (userId, role) => {
    setUsers(prev => prev.map(u => u.id === userId ? { ...u, role, permissions: { ...ROLE_PRESETS[role] } } : u));
    notify(`Updated user role to ${role}`);
  };

  return (
    <div className="flex flex-1 min-h-[calc(100vh-44px)] bg-[#F4F5F7] overflow-visible">
      {/* WordPress-style Dark Sidebar */}
      <aside className="w-60 shrink-0 bg-[#1D2327] text-[#F0F0F1] flex flex-col justify-between h-[calc(100vh-44px)] sticky top-11">
        <div>
          <div className="px-5 py-5 border-b border-white/10">
            <div className="font-serif-luxury text-lg tracking-[0.14em] text-white">{settings.storeName}</div>
            <div className="text-[11px] text-white/50 mt-0.5">WP-Style Commerce Admin</div>
          </div>
          <nav className="py-3 space-y-0.5">
            {navItems.map(item => {
              const Icon = item.icon;
              const isActive = adminTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setAdminTab(item.id)}
                  className={`w-full flex items-center justify-between px-5 py-2.5 text-sm transition ${isActive ? 'bg-[#C49A83] text-white font-medium' : 'text-[#C3C4C7] hover:bg-white/5 hover:text-white'}`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </div>
                  {!item.allowed && <Lock className="w-3.5 h-3.5 opacity-50" />}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-white/10 text-xs text-white/60">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-[#C49A83] text-white font-semibold flex items-center justify-center">
              {activeUser?.avatar}
            </div>
            <div className="overflow-hidden">
              <div className="text-white font-medium truncate">{activeUser?.name}</div>
              <div className="text-[11px] text-[#E8D5CC] truncate">{activeUser?.role}</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Light Main Content Area */}
      <main className="flex-1 min-w-0 p-6 sm:p-8 overflow-visible">
        {/* Check Permission */}
        {(() => {
          const currentNav = navItems.find(n => n.id === adminTab);
          if (currentNav && !currentNav.allowed) {
            return (
              <div className="max-w-lg mx-auto mt-20 bg-white border border-rose-200 rounded-xl p-8 text-center shadow-sm">
                <Lock className="w-10 h-10 text-rose-500 mx-auto mb-3" />
                <h2 className="text-xl font-semibold text-[#1A1A1A]">Access Restricted</h2>
                <p className="text-sm text-gray-600 mt-2">
                  Your current role (<strong>{activeUser?.role}</strong>) does not have permission to view <strong>{currentNav.label}</strong>.
                </p>
                <p className="text-xs text-gray-400 mt-3">
                  Switch to an Administrator in the top bar or ask an admin to grant access in Users &amp; Roles.
                </p>
              </div>
            );
          }

          switch (adminTab) {
            case 'overview':
              return (
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h1 className="text-2xl font-semibold text-[#1A1A1A]">Dashboard Overview</h1>
                      <p className="text-sm text-gray-500">Welcome back, {activeUser?.name}. Here is your store performance.</p>
                    </div>
                    <button
                      onClick={() => openBuilderForPage('Home')}
                      className="px-4 py-2 bg-[#1A1A1A] text-white text-sm rounded-lg hover:opacity-90 flex items-center gap-2 self-start"
                    >
                      <Edit3 className="w-4 h-4" />
                      Edit Homepage with Builder
                    </button>
                  </div>

                  {/* KPI Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {[
                      { label: 'Total Revenue', value: `₦${totalRevenue.toLocaleString()}`, trend: '+18.4%', icon: DollarSign, color: 'text-emerald-600 bg-emerald-50' },
                      { label: 'Total Orders', value: orders.length, trend: '+12.1%', icon: ShoppingCart, color: 'text-[#C49A83] bg-[#F8F0EC]' },
                      { label: 'Total Customers', value: customers.length, trend: '+9.3%', icon: Users, color: 'text-indigo-600 bg-indigo-50' },
                      { label: 'Conversion Rate', value: '3.84%', trend: '+0.6%', icon: TrendingUp, color: 'text-amber-600 bg-amber-50' },
                    ].map((kpi, i) => {
                      const Icon = kpi.icon;
                      return (
                        <div key={i} className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
                          <div className="flex items-center justify-between mb-3">
                            <span className="text-xs font-medium uppercase tracking-wider text-gray-500">{kpi.label}</span>
                            <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${kpi.color}`}>
                              <Icon className="w-4 h-4" />
                            </div>
                          </div>
                          <div className="text-2xl font-bold text-[#1A1A1A]">{kpi.value}</div>
                          <div className="text-xs text-emerald-600 font-medium mt-1">{kpi.trend} vs last month</div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Recent Orders Quick Click */}
                  <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-base font-semibold text-[#1A1A1A]">Recent Orders (Click to inspect &amp; edit)</h2>
                      <button onClick={() => setAdminTab('orders')} className="text-xs font-medium text-[#C49A83] hover:underline">View All</button>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm text-left">
                        <thead className="bg-gray-50 text-gray-500 text-xs uppercase border-b">
                          <tr>
                            <th className="px-4 py-2.5">Order</th>
                            <th className="px-4 py-2.5">Customer</th>
                            <th className="px-4 py-2.5">Zone</th>
                            <th className="px-4 py-2.5">Payment</th>
                            <th className="px-4 py-2.5">Delivery</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y">
                          {orders.slice(0, 5).map(o => (
                            <tr key={o.id} onClick={() => setSelectedOrder(o)} className="hover:bg-[#FAF6F4] cursor-pointer">
                              <td className="px-4 py-2.5 font-semibold">{o.id}</td>
                              <td className="px-4 py-2.5">{o.customerName} <span className="text-xs text-gray-400">({o.customerPhone})</span></td>
                              <td className="px-4 py-2.5"><span className="px-2 py-0.5 bg-[#F8F0EC] text-[#1A1A1A] rounded text-xs font-medium">{o.zone}</span></td>
                              <td className="px-4 py-2.5">
                                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${o.paymentStatus === 'Paid' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                                  {o.paymentStatus || 'Pending'}
                                </span>
                              </td>
                              <td className="px-4 py-2.5 text-xs font-medium">{o.deliveryStatus || 'Not Delivered'}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              );

            case 'orders':
              const filteredOrders = zoneFilter === 'All' ? orders : orders.filter(o => o.zone === zoneFilter);
              return (
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h1 className="text-2xl font-semibold text-[#1A1A1A]">Orders &amp; Sales</h1>
                      <p className="text-sm text-gray-500">Click any order row to view phone, email, address, zone &amp; edit details.</p>
                    </div>
                    <select
                      value={zoneFilter}
                      onChange={(e) => setZoneFilter(e.target.value)}
                      className="text-xs font-medium border rounded-lg px-3 py-2 bg-white"
                    >
                      <option value="All">All Lagos Zones</option>
                      {LAGOS_ZONES.map(z => <option key={z} value={z}>{z}</option>)}
                    </select>
                  </div>
                  <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-x-auto">
                    <table className="w-full text-sm text-left">
                      <thead className="bg-gray-50 text-gray-600 text-xs uppercase tracking-wider border-b">
                        <tr>
                          <th className="px-5 py-3.5">Order ID</th>
                          <th className="px-5 py-3.5">Customer &amp; Phone</th>
                          <th className="px-5 py-3.5">Zone / Time</th>
                          <th className="px-5 py-3.5">Total</th>
                          <th className="px-5 py-3.5">Payment</th>
                          <th className="px-5 py-3.5">Delivery Status</th>
                          <th className="px-5 py-3.5 text-right">Actions</th>
                          <th className="px-5 py-3.5 text-right">Actions</th>
                          <th className="px-5 py-3.5 text-right">Actions</th>
                          <th className="px-5 py-3.5 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {filteredOrders.map(o => (
                          <tr key={o.id} onClick={() => setSelectedOrder(o)} className="hover:bg-[#FAF6F4] cursor-pointer">
                            <td className="px-5 py-3.5 font-semibold text-[#1A1A1A]">{o.id}</td>
                            <td className="px-5 py-3.5">
                              <div className="font-medium">{o.customerName}</div>
                              <div className="text-xs text-gray-500">{o.customerPhone} • {o.customerEmail}</div>
                            </td>
                            <td className="px-5 py-3.5">
                              <div className="text-xs font-semibold text-[#1A1A1A]">{o.zone} ({o.fulfillment || 'Delivery'})</div>
                              <div className="text-xs text-gray-400">{o.timeFrame || 'Standard'}</div>
                            </td>
                            <td className="px-5 py-3.5 font-semibold">₦{o.total}</td>
                            <td className="px-5 py-3.5">
                              <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${o.paymentStatus === 'Paid' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                                {o.paymentStatus || 'Pending'}
                              </span>
                            </td>
                            <td className="px-5 py-3.5">
                              <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                o.deliveryStatus === 'Delivered' ? 'bg-emerald-100 text-emerald-700' :
                                o.deliveryStatus === 'On Route' ? 'bg-blue-100 text-blue-700' :
                                'bg-rose-100 text-rose-700'
                              }`}>
                                {o.deliveryStatus || 'Not Delivered'}
                              </span>
                            </td>
                            <td className="px-5 py-3.5 text-right">
                              <button
                                onClick={(e) => { e.stopPropagation(); setSelectedOrder(o); }}
                                className="text-xs font-medium text-[#C49A83] hover:underline"
                              >
                                Inspect / Edit
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              );

            case 'riders':
              const riderOrders = zoneFilter === 'All' ? orders : orders.filter(o => o.zone === zoneFilter);
              return (
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h1 className="text-2xl font-semibold text-[#1A1A1A]">Riders &amp; Logistics Dashboard</h1>
                      <p className="text-sm text-gray-500">Dispatch view grouped by Lagos zones with addresses, phones, and live delivery statuses.</p>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {['All', ...LAGOS_ZONES].map(z => (
                        <button
                          key={z}
                          onClick={() => setZoneFilter(z)}
                          className={`px-3 py-1 rounded-full text-xs font-medium border transition ${zoneFilter === z ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]' : 'bg-white text-gray-600 border-gray-200 hover:border-[#C49A83]'}`}
                        >
                          {z}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-x-auto">
                    <table className="w-full text-sm text-left">
                      <thead className="bg-[#1D2327] text-white text-xs uppercase tracking-wider">
                        <tr>
                          <th className="px-5 py-3.5">Order / Zone</th>
                          <th className="px-5 py-3.5">Customer &amp; Phone</th>
                          <th className="px-5 py-3.5">Full Delivery Address</th>
                          <th className="px-5 py-3.5">Time Frame</th>
                          <th className="px-5 py-3.5">Payment</th>
                          <th className="px-5 py-3.5">Delivery Status</th>
                          <th className="px-5 py-3.5 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {riderOrders.map(o => (
                          <tr key={o.id} className="hover:bg-gray-50">
                            <td className="px-5 py-3.5">
                              <button onClick={() => setSelectedOrder(o)} className="font-semibold text-[#1A1A1A] hover:underline">{o.id}</button>
                              <div className="text-xs font-medium text-[#C49A83]">{o.zone}</div>
                            </td>
                            <td className="px-5 py-3.5">
                              <div className="font-medium">{o.customerName}</div>
                              <div className="text-xs text-gray-500 flex items-center gap-1 mt-0.5"><Phone className="w-3 h-3" /> {o.customerPhone}</div>
                            </td>
                            <td className="px-5 py-3.5 text-xs text-gray-700 max-w-xs">{o.address}</td>
                            <td className="px-5 py-3.5 text-xs font-medium text-gray-600">{o.timeFrame}</td>
                            <td className="px-5 py-3.5">
                              <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${o.paymentStatus === 'Paid' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                                {o.paymentStatus || 'Pending'}
                              </span>
                            </td>
                            <td className="px-5 py-3.5">
                              <select
                                value={o.deliveryStatus || 'Not Delivered'}
                                onChange={(e) => updateOrderDetails(o.id, { deliveryStatus: e.target.value })}
                                disabled={!perms.edit_delivery_status}
                                className="text-xs font-semibold border rounded-lg px-2.5 py-1.5 bg-white outline-none cursor-pointer"
                              >
                                <option value="Not Delivered">Not Delivered</option>
                                <option value="On Route">On Route</option>
                                <option value="Delivered">Delivered</option>
                              </select>
                            </td>
                            <td className="px-5 py-3.5 text-right">
                              <button
                                type="button"
                                onClick={(event) => {
                                  event.stopPropagation();
                                  setSelectedOrder(o);
                                }}
                                className="text-xs font-medium text-[#C49A83] hover:underline"
                              >
                                Edit Order
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              );

            case 'products':
              return (
                <div className="space-y-6">
                  <div className="flex items-center justify-between gap-4">
                    <div><h1 className="text-2xl font-semibold">Products</h1><p className="text-sm text-gray-500">Add, edit and remove storefront products.</p></div>
                    <button onClick={() => { setEditingProduct(null); setIsProductModalOpen(true); }} className="px-4 py-2 bg-[#1A1A1A] text-white text-sm rounded-lg">Add Product</button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                    {products.map(product => (
                      <article key={product.id} className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
                        <img src={product.image} alt={product.name} className="w-full h-52 object-cover" />
                        <div className="p-5">
                          <div className="flex justify-between gap-3"><h2 className="font-semibold">{product.name}</h2><strong>₦{product.price}</strong></div>
                          <p className="text-sm text-gray-500 mt-2 line-clamp-2">{product.description}</p>
                          <div className="flex gap-2 mt-4">
                            <button onClick={() => { setEditingProduct(product); setIsProductModalOpen(true); }} className="px-3 py-2 border rounded-lg text-xs">Edit</button>
                            <button onClick={() => handleDeleteProduct(product.id)} className="px-3 py-2 border border-rose-200 text-rose-600 rounded-lg text-xs">Delete</button>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                  {products.length === 0 && <div className="bg-white border rounded-xl p-10 text-center text-gray-500">No products yet.</div>}
                </div>
              );

            case 'customers':
              return (
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div><h1 className="text-2xl font-semibold">Customers</h1><p className="text-sm text-gray-500">Customer details and order history.</p></div>
                    <button
                      onClick={() => {
                        const rows = [['Name', 'Email', 'Phone'], ...customers.map(customer => [customer.name, customer.email, customer.phone])];
                        const csv = rows.map(row => row.map(value => `"${String(value || '').replaceAll('"', '""')}"`).join(',')).join('\n');
                        const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
                        const link = document.createElement('a');
                        link.href = url;
                        link.download = 'customers.csv';
                        link.click();
                        URL.revokeObjectURL(url);
                      }}
                      className="px-4 py-2 bg-[#1A1A1A] text-white text-sm rounded-lg flex items-center gap-2 self-start"
                    >
                      <Download className="w-4 h-4" /> Download customers
                    </button>
                  </div>
                  <div className="bg-white border border-gray-200 rounded-xl overflow-x-auto shadow-sm">
                    <table className="w-full text-sm text-left">
                      <thead className="bg-gray-50 text-gray-500 text-xs uppercase"><tr><th className="px-5 py-3.5">Customer</th><th className="px-5 py-3.5">Contact</th><th className="px-5 py-3.5">Location</th><th className="px-5 py-3.5">Orders</th><th className="px-5 py-3.5">Spent</th></tr></thead>
                      <tbody className="divide-y">{customers.map(customer => (
                        <tr key={customer.id}><td className="px-5 py-3.5 font-medium">{customer.name}</td><td className="px-5 py-3.5"><div>{customer.email}</div><div className="text-xs text-gray-500">{customer.phone}</div></td><td className="px-5 py-3.5">{customer.location || 'Not provided'}</td><td className="px-5 py-3.5">{customer.orders}</td><td className="px-5 py-3.5">₦{customer.spent}</td></tr>
                      ))}</tbody>
                    </table>
                  </div>
                  {customers.length === 0 && <div className="bg-white border rounded-xl p-10 text-center text-gray-500">No customers yet.</div>}
                </div>
              );

            case 'pages':
              return (
                <div className="space-y-8">
                  <div>
                    <h1 className="text-2xl font-semibold text-[#1A1A1A]">Pages</h1>
                    <p className="text-sm text-gray-500">Launch the Elementor-style Visual Builder on any page.</p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {Object.keys(pages).map(pageName => (
                      <div key={pageName} className="bg-white border border-gray-200 rounded-xl p-5 flex items-center justify-between shadow-sm">
                        <div>
                          <h3 className="font-semibold text-lg text-[#1A1A1A]">{pageName}</h3>
                          <p className="text-xs text-gray-500 mt-0.5">{pages[pageName].length} visual blocks configured</p>
                        </div>
                        <button
                          onClick={() => openBuilderForPage(pageName)}
                          className="px-4 py-2 bg-[#C49A83] text-white text-xs font-semibold uppercase tracking-wider rounded-lg hover:opacity-90 flex items-center gap-1.5"
                        >
                          <Edit3 className="w-3.5 h-3.5" /> Edit with Builder
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* Shareable Customer Care & Rider Pages */}
                  <div className="pt-4 border-t border-gray-200 space-y-4">
                    <div>
                      <h2 className="text-xl font-semibold text-[#1A1A1A] flex items-center gap-2">
                        <Share2 className="w-5 h-5 text-[#C49A83]" /> Shareable Operational Pages
                      </h2>
                      <p className="text-sm text-gray-500">Select a page to preview or copy a link to share with Customer Care or Dispatch Riders.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div className="bg-white border border-[#E8D5CC] rounded-xl p-5 space-y-3 shadow-sm">
                        <h3 className="font-semibold text-[#1A1A1A]">Customer Care Order Tracker</h3>
                        <p className="text-xs text-gray-500">Shows all orders, Lagos zones, time frames, and whether payment is <strong>Paid</strong> or <strong>Pending</strong>.</p>
                        <div className="flex gap-2">
                          <button
                            onClick={() => onOpenSharedPage('shared_cc')}
                            className="px-4 py-2 bg-[#1A1A1A] text-white text-xs font-medium rounded-lg hover:opacity-90"
                          >
                            Open Shared View
                          </button>
                          <button
                            onClick={() => { navigator.clipboard?.writeText(window.location.href + '#customer-care-tracker'); notify('Customer Care link copied!'); }}
                            className="px-4 py-2 border text-xs font-medium rounded-lg hover:bg-gray-50"
                          >
                            Copy Share Link
                          </button>
                        </div>
                      </div>
                      <div className="bg-white border border-[#E8D5CC] rounded-xl p-5 space-y-3 shadow-sm">
                        <h3 className="font-semibold text-[#1A1A1A]">Rider Delivery Board</h3>
                        <p className="text-xs text-gray-500">Focused dispatch view with street addresses, phone numbers, and <strong>Delivered / On Route / Not Delivered</strong> statuses.</p>
                        <div className="flex gap-2">
                          <button
                            onClick={() => onOpenSharedPage('shared_riders')}
                            className="px-4 py-2 bg-[#1A1A1A] text-white text-xs font-medium rounded-lg hover:opacity-90"
                          >
                            Open Shared View
                          </button>
                          <button
                            onClick={() => { navigator.clipboard?.writeText(window.location.href + '#rider-delivery-board'); notify('Rider Delivery Board link copied!'); }}
                            className="px-4 py-2 border text-xs font-medium rounded-lg hover:bg-gray-50"
                          >
                            Copy Share Link
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );

            case 'delivery':
              return (
                <div className="max-w-2xl space-y-6">
                  <div>
                    <h1 className="text-2xl font-semibold">Delivery Settings</h1>
                    <p className="text-sm text-gray-500">Set the delivery fee and choose which products qualify for free delivery.</p>
                  </div>
                  <div className="bg-white border rounded-xl p-6 space-y-5">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">Delivery Cost (₦)</label>
                      <input type="number" min="0" value={settings.deliveryFee || 0} onChange={e => setSettings({ ...settings, deliveryFee: Number(e.target.value) })} className="w-full border rounded-lg px-3 py-2 text-sm" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">Delivery Label</label>
                      <input value={settings.deliveryLabel || 'Delivery'} onChange={e => setSettings({ ...settings, deliveryLabel: e.target.value })} className="w-full border rounded-lg px-3 py-2 text-sm" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">Free Delivery Products</label>
                      <div className="space-y-2">
                        {products.map(product => (
                          <label key={product.id} className="flex items-center gap-2 text-sm border rounded-lg px-3 py-2">
                            <input type="checkbox" checked={!!product.freeDelivery} onChange={e => setProducts(current => current.map(item => item.id === product.id ? { ...item, freeDelivery: e.target.checked } : item))} />
                            <span>{product.name}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                    <button onClick={() => notify('Delivery settings saved!')} className="px-5 py-2.5 bg-[#1A1A1A] text-white rounded-lg text-sm">Save Delivery Settings</button>
                  </div>
                </div>
              );

            case 'coupons':
              return (
                <div className="max-w-3xl space-y-6">
                  <div>
                    <h1 className="text-2xl font-semibold">Coupon Dashboard</h1>
                    <p className="text-sm text-gray-500">Create coupon names and discounts for the storefront checkout.</p>
                  </div>
                  <div className="bg-white border rounded-xl p-6 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <input
                        id="new-coupon-code"
                        placeholder="Coupon name (e.g. BREAD10)"
                        className="border rounded-lg px-3 py-2 text-sm"
                      />
                      <select id="new-coupon-type" className="border rounded-lg px-3 py-2 text-sm">
                        <option value="percent">Percentage (%)</option>
                        <option value="fixed">Fixed amount (₦)</option>
                      </select>
                      <input id="new-coupon-value" type="number" min="0" placeholder="Value" className="border rounded-lg px-3 py-2 text-sm" />
                    </div>
                    <select id="new-coupon-product" className="w-full border rounded-lg px-3 py-2 text-sm">
                      <option value="">All products</option>
                      {products.map(product => <option key={product.id} value={product.id}>{product.name}</option>)}
                    </select>
                    <button
                      onClick={() => {
                        const code = document.getElementById('new-coupon-code').value.trim().toUpperCase();
                        const type = document.getElementById('new-coupon-type').value;
                        const value = Number(document.getElementById('new-coupon-value').value);
                        const productId = document.getElementById('new-coupon-product').value;
                        if (!code || value <= 0) {
                          notify('Enter a coupon name and value.', 'error');
                          return;
                        }
                        setSettings(current => ({
                          ...current,
                          coupons: [...(current.coupons || []).filter(coupon => coupon.code !== code), { code, type, value, productId, active: true }],
                        }));
                        document.getElementById('new-coupon-code').value = '';
                        document.getElementById('new-coupon-value').value = '';
                        notify(`Coupon ${code} added.`);
                      }}
                      className="px-5 py-2.5 bg-[#1A1A1A] text-white rounded-lg text-sm"
                    >
                      Add Coupon
                    </button>
                  </div>
                  <div className="bg-white border rounded-xl overflow-hidden">
                    {(settings.coupons || []).map(coupon => (
                      <div key={coupon.code} className="p-4 border-b last:border-b-0 grid grid-cols-1 sm:grid-cols-[1fr_140px_100px_1fr_auto] gap-2 items-end">
                        <label className="text-xs text-gray-500">Coupon name
                          <input value={coupon.code} onChange={e => setSettings(current => ({ ...current, coupons: current.coupons.map(item => item.code === coupon.code ? { ...item, code: e.target.value.toUpperCase() } : item) }))} className="mt-1 w-full border rounded px-2 py-1.5 text-sm text-gray-900" />
                        </label>
                        <label className="text-xs text-gray-500">Discount
                          <input type="number" min="0" value={coupon.value} onChange={e => setSettings(current => ({ ...current, coupons: current.coupons.map(item => item.code === coupon.code ? { ...item, value: Number(e.target.value) } : item) }))} className="mt-1 w-full border rounded px-2 py-1.5 text-sm text-gray-900" />
                        </label>
                        <label className="text-xs text-gray-500">Type
                          <select value={coupon.type} onChange={e => setSettings(current => ({ ...current, coupons: current.coupons.map(item => item.code === coupon.code ? { ...item, type: e.target.value } : item) }))} className="mt-1 w-full border rounded px-2 py-1.5 text-sm text-gray-900">
                            <option value="percent">%</option>
                            <option value="fixed">₦</option>
                          </select>
                        </label>
                        <label className="text-xs text-gray-500">Applies to
                          <select value={coupon.productId || ''} onChange={e => setSettings(current => ({ ...current, coupons: current.coupons.map(item => item.code === coupon.code ? { ...item, productId: e.target.value } : item) }))} className="mt-1 w-full border rounded px-2 py-1.5 text-sm text-gray-900">
                            <option value="">All products</option>
                            {products.map(product => <option key={product.id} value={product.id}>{product.name}</option>)}
                          </select>
                        </label>
                        <div className="flex gap-2">
                          <button onClick={() => setSettings(current => ({ ...current, coupons: current.coupons.map(item => item.code === coupon.code ? { ...item, active: !item.active } : item) }))} className={`px-3 py-1.5 rounded text-xs ${coupon.active ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-600'}`}>
                            {coupon.active ? 'Active' : 'Inactive'}
                          </button>
                          <button onClick={() => setSettings(current => ({ ...current, coupons: current.coupons.filter(item => item.code !== coupon.code) }))} className="px-3 py-1.5 rounded text-xs text-red-600 border border-red-200">
                            Delete
                          </button>
                        </div>
                      </div>
                    ))}
                    {!(settings.coupons || []).length && <p className="p-6 text-sm text-gray-500">No coupons added yet.</p>}
                  </div>
                </div>
              );

            case 'appearance':
              return (
                <div className="max-w-2xl space-y-6">
                  <div>
                    <h1 className="text-2xl font-semibold text-[#1A1A1A]">Appearance &amp; WhatsApp Care Settings</h1>
                    <p className="text-sm text-gray-500">Updates reflect instantaneously on the live storefront.</p>
                  </div>
                  <div className="bg-white border border-gray-200 rounded-xl p-6 space-y-4 shadow-sm">
                    <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-lg space-y-3">
                      <div className="flex items-center gap-2 text-emerald-800 font-semibold text-sm">
                        <MessageCircle className="w-4 h-4" /> Floating WhatsApp Customer Care Button
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1">WhatsApp Number (with country code)</label>
                        <input
                          type="text"
                          value={settings.whatsappNumber || ''}
                          onChange={e => setSettings({ ...settings, whatsappNumber: e.target.value })}
                          placeholder="+2348001234567"
                          className="w-full border rounded-lg px-3 py-2 text-sm bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1">Pre-filled Greeting Message</label>
                        <input
                          type="text"
                          value={settings.whatsappMessage || ''}
                          onChange={e => setSettings({ ...settings, whatsappMessage: e.target.value })}
                          className="w-full border rounded-lg px-3 py-2 text-sm bg-white"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">Store Logo Text</label>
                      <input type="text" value={settings.storeName} onChange={e => setSettings({ ...settings, storeName: e.target.value })} className="w-full border rounded-lg px-3 py-2 text-sm" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">Delivery Fee (₦)</label>
                      <input type="number" min="0" value={settings.deliveryFee || 0} onChange={e => setSettings({ ...settings, deliveryFee: Number(e.target.value) })} className="w-full border rounded-lg px-3 py-2 text-sm" />
                    </div>
                    <button onClick={() => notify('Store & WhatsApp settings saved live!')} className="px-5 py-2.5 bg-[#1A1A1A] text-white text-sm rounded-lg font-medium">
                      Save Changes
                    </button>
                  </div>
                </div>
              );

            case 'paystack':
              if (!paystackUnlocked) {
                return (
                  <div className="max-w-md mx-auto mt-16 bg-white border border-gray-200 rounded-xl p-8 text-center shadow-sm space-y-4">
                    <div className="w-12 h-12 rounded-full bg-[#F8F0EC] text-[#C49A83] flex items-center justify-center mx-auto">
                      <KeyRound className="w-6 h-6" />
                    </div>
                    <h2 className="text-xl font-semibold text-[#1A1A1A]">Paystack Vault Locked</h2>
                    <p className="text-xs text-gray-500">Strictly Admin only. Enter the security password to view or edit Paystack API keys.</p>
                    <input
                      type="password"
                      value={paystackInputPwd}
                      onChange={e => setPaystackInputPwd(e.target.value)}
                      placeholder="Enter Admin Password"
                      className="w-full border rounded-lg px-3 py-2.5 text-sm text-center"
                    />
                    <button
                      onClick={() => {
                        if (paystackInputPwd === (settings.paystackPassword || 'admin123')) {
                          setPaystackUnlocked(true);
                          setPaystackInputPwd('');
                          notify('Paystack settings unlocked');
                        } else {
                          notify('Incorrect password. Default hint: admin123', 'error');
                        }
                      }}
                      className="w-full py-2.5 bg-[#1A1A1A] text-white text-sm font-medium rounded-lg hover:opacity-90"
                    >
                      Unlock Paystack Settings
                    </button>
                    <p className="text-[11px] text-gray-400">Default demo password: <code>admin123</code></p>
                  </div>
                );
              }
              return (
                <div className="max-w-2xl space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h1 className="text-2xl font-semibold text-[#1A1A1A]">Paystack Payment Settings</h1>
                      <p className="text-sm text-gray-500">Configure your live or test Paystack gateway keys (Admin Only).</p>
                    </div>
                    <button
                      onClick={() => { setPaystackUnlocked(false); notify('Paystack vault locked'); }}
                      className="px-3.5 py-2 border rounded-lg text-xs font-medium flex items-center gap-1.5 hover:bg-gray-100"
                    >
                      <Lock className="w-3.5 h-3.5" /> Re-lock Vault
                    </button>
                  </div>
                  <div className="bg-white border border-gray-200 rounded-xl p-6 space-y-4 shadow-sm">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">Environment Mode</label>
                      <select
                        value={settings.paystackMode || 'test'}
                        onChange={e => setSettings({ ...settings, paystackMode: e.target.value })}
                        className="w-full border rounded-lg px-3 py-2 text-sm"
                      >
                        <option value="test">Test Mode (Sandbox)</option>
                        <option value="live">Live Mode (Production)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">Paystack Public Key</label>
                      <input type="text" value={settings.paystackPublicKey || ''} onChange={e => setSettings({ ...settings, paystackPublicKey: e.target.value })} className="w-full border rounded-lg px-3 py-2 text-sm font-mono" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">Payment API URL</label>
                      <input type="text" value={settings.paystackApiUrl || '/api'} onChange={e => setSettings({ ...settings, paystackApiUrl: e.target.value })} className="w-full border rounded-lg px-3 py-2 text-sm font-mono" />
                      <p className="mt-1 text-[11px] text-gray-500">Use the secure Node.js API URL. Never enter the secret key here.</p>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">Webhook URL</label>
                      <input type="text" value={settings.paystackWebhook || ''} onChange={e => setSettings({ ...settings, paystackWebhook: e.target.value })} className="w-full border rounded-lg px-3 py-2 text-sm font-mono" />
                    </div>
                    <button onClick={() => notify('Paystack configuration saved!')} className="px-5 py-2.5 bg-[#1A1A1A] text-white text-sm rounded-lg font-medium">
                      Save Paystack Settings
                    </button>
                  </div>
                </div>
              );

            case 'users':
              return (
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h1 className="text-2xl font-semibold text-[#1A1A1A]">Users &amp; Roles (Access Control)</h1>
                      <p className="text-sm text-gray-500">WordPress-style role permissions. Toggle checkboxes to customize exact access.</p>
                    </div>
                    <button
                      onClick={() => setIsUserModalOpen(true)}
                      className="px-4 py-2 bg-[#1A1A1A] text-white text-sm rounded-lg flex items-center gap-2 self-start"
                    >
                      <Plus className="w-4 h-4" /> Invite User
                    </button>
                  </div>
                  <div className="space-y-4">
                    {users.map(u => (
                      <div key={u.id} className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-gray-100">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-[#F8F0EC] text-[#1A1A1A] font-semibold flex items-center justify-center border border-[#E8D5CC]">
                              {u.avatar}
                            </div>
                            <div>
                              <div className="font-semibold text-[#1A1A1A]">{u.name}</div>
                              <div className="text-xs text-gray-500">{u.email}</div>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <select
                              value={u.role}
                              onChange={e => updateUserRole(u.id, e.target.value)}
                              className="text-xs font-medium border rounded-lg px-3 py-1.5 bg-gray-50 outline-none"
                            >
                              {Object.keys(ROLE_PRESETS).map(r => (
                                <option key={r} value={r}>{r}</option>
                              ))}
                            </select>
                            {u.id !== 'u1' && (
                              <button
                                onClick={() => { setUsers(prev => prev.filter(x => x.id !== u.id)); notify(`Removed ${u.name}`); }}
                                className="text-rose-500 hover:bg-rose-50 p-1.5 rounded-lg"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-4">
                          {ALL_PERMISSIONS.map(perm => (
                            <label key={perm.key} className="flex items-start gap-2 text-xs cursor-pointer">
                              <input
                                type="checkbox"
                                checked={!!u.permissions[perm.key]}
                                onChange={() => toggleUserPermission(u.id, perm.key)}
                                className="mt-0.5 accent-[#C49A83]"
                              />
                              <div>
                                <div className="font-medium text-[#1A1A1A]">{perm.label}</div>
                              </div>
                            </label>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );

            default:
              return null;
          }
        })()}
      </main>
    </div>
  );
}

function VisualBuilder({
  settings, setSettings, products, pages, builderPage, setBuilderPage, draftBlocks, selectedBlockId,
  setSelectedBlockId, builderLeftTab, setBuilderLeftTab, builderDevice, setBuilderDevice,
  addBlock, updateBlock, moveBlock, duplicateBlock, deleteBlock, undoBuilder,
  canUndo, publishPage, onExit
}) {
  const selectedBlock = draftBlocks.find(block => block.id === selectedBlockId);
  const previewWidth = builderDevice === 'mobile' ? 'max-w-sm' : builderDevice === 'tablet' ? 'max-w-2xl' : 'max-w-7xl';

  return (
    <div className="flex min-h-[calc(100vh-44px)] bg-[#F4F5F7] overflow-visible">
      <aside className="w-72 shrink-0 bg-white border-r overflow-y-auto">
        <div className="p-4 border-b"><div className="font-semibold">Visual Builder</div><div className="text-xs text-gray-500">Edit page blocks and publish changes.</div></div>
        <div className="p-4 border-b space-y-2">
          <div className="text-xs font-semibold uppercase tracking-wider text-gray-500">Navbar</div>
          {(settings.navLinks || Object.keys(pages)).map((link, index) => (
            <div key={`${link}-${index}`} className="flex gap-2">
              <input value={link} onChange={event => setSettings(current => ({ ...current, navLinks: (current.navLinks || Object.keys(pages)).map((item, itemIndex) => itemIndex === index ? event.target.value : item) }))} className="min-w-0 flex-1 border rounded px-2 py-1.5 text-sm" aria-label={`Navbar link ${index + 1}`} />
              <button onClick={() => setSettings(current => ({ ...current, navLinks: (current.navLinks || Object.keys(pages)).filter((_, itemIndex) => itemIndex !== index) }))} className="px-2 border rounded text-rose-600" aria-label={`Remove navbar link ${link}`}>×</button>
            </div>
          ))}
          <button onClick={() => setSettings(current => ({ ...current, navLinks: [...(current.navLinks || Object.keys(pages)), 'New Page'] }))} className="w-full px-3 py-2 border border-dashed rounded text-xs">Add navigation link</button>
        </div>
        <div className="flex border-b">
          <button onClick={() => setBuilderLeftTab('widgets')} className={`flex-1 py-3 text-xs ${builderLeftTab === 'widgets' ? 'border-b-2 border-[#C49A83] font-semibold' : ''}`}>Widgets</button>
          <button onClick={() => setBuilderLeftTab('inspector')} className={`flex-1 py-3 text-xs ${builderLeftTab === 'inspector' ? 'border-b-2 border-[#C49A83] font-semibold' : ''}`}>Inspector</button>
        </div>
        {builderLeftTab === 'widgets' ? (
          <div className="p-3 grid grid-cols-2 gap-2">
            {WIDGET_LIBRARY.map(widget => {
              const Icon = widget.icon;
              return <button key={widget.type} onClick={() => addBlock(widget)} className="p-3 border rounded-lg text-left hover:border-[#C49A83]"><Icon className="w-4 h-4 mb-2" /><span className="text-xs">{widget.label}</span></button>;
            })}
          </div>
        ) : selectedBlock ? (
          <div className="p-4 space-y-3">
            {['title', 'subtitle', 'buttonText'].map(field => field in selectedBlock && (
              <label key={field} className="block text-xs text-gray-500">
                {field === 'buttonText' ? 'Button Text' : field === 'subtitle' ? 'Description Text' : 'Section Title'}
                <textarea
                  value={selectedBlock[field] || ''}
                  onChange={event => updateBlock(selectedBlock.id, { [field]: event.target.value })}
                  className="w-full border rounded px-2 py-2 mt-1 text-sm"
                  rows={field === 'title' ? 2 : 3}
                />
              </label>
            ))}
            {['hero', 'editorial'].includes(selectedBlock.type) && (
              <>
                <label className="block text-xs text-gray-500">
                  Section Label
                  <input
                    value={selectedBlock.eyebrow || ''}
                    onChange={event => updateBlock(selectedBlock.id, { eyebrow: event.target.value })}
                    className="w-full border rounded px-2 py-2 mt-1 text-sm"
                  />
                </label>
                <label className="block text-xs text-gray-500">
                  Section Image URL
                  <input
                    value={selectedBlock.imageUrl || ''}
                    onChange={event => updateBlock(selectedBlock.id, { imageUrl: event.target.value })}
                    className="w-full border rounded px-2 py-2 mt-1 text-sm"
                    placeholder="https://example.com/image.jpg"
                  />
                  {selectedBlock.imageUrl && (
                    <img src={selectedBlock.imageUrl} alt="Section preview" className="mt-2 w-full h-32 object-cover rounded border" />
                  )}
                </label>
              </>
            )}
            {selectedBlock.type === 'categories' && (
              <>
                {[
                  ['affordableTitle', 'Affordable Bread title'],
                  ['affordableText', 'Affordable Bread text'],
                  ['sparklerTitle', 'Freshly Baked title'],
                  ['sparklerText', 'Freshly Baked text'],
                  ['shippingTitle', 'Fastest Bread Delivery title'],
                  ['shippingText', 'Fastest Bread Delivery text'],
                  ['deliveryFeeLabel', 'Delivery label'],
                  ['deliveryFee', 'Delivery fee (₦)'],
                  ['deliveryCount', 'Starting delivery count'],
                  ['deliveryLabel', 'Delivery label'],
                ].map(([field, label]) => (
                  <label key={field} className="block text-xs text-gray-500">
                    {label}
                    <textarea
                      value={selectedBlock[field] || ''}
                      onChange={event => updateBlock(selectedBlock.id, { [field]: event.target.value })}
                      className="w-full border rounded px-2 py-2 mt-1 text-sm"
                      rows={field.endsWith('Text') ? 3 : 1}
                    />
                  </label>
                ))}
              </>
            )}
            <label className="block text-xs text-gray-500">Background<input type="color" value={selectedBlock.bgColor || '#FFFFFF'} onChange={event => updateBlock(selectedBlock.id, { bgColor: event.target.value })} className="w-full h-10 mt-1" /></label>
          </div>
        ) : <p className="p-4 text-sm text-gray-500">Select a block to edit it.</p>}
      </aside>
      <div className="flex-1 flex flex-col min-w-0">
        <div className="h-14 px-4 bg-white border-b flex items-center justify-between gap-3">
          <select value={builderPage} onChange={event => setBuilderPage(event.target.value)} className="border rounded px-3 py-2 text-sm">{Object.keys(pages).map(page => <option key={page}>{page}</option>)}</select>
          <div className="flex gap-1">{['desktop', 'tablet', 'mobile'].map(device => <button key={device} onClick={() => setBuilderDevice(device)} className={`px-3 py-1.5 text-xs border rounded ${builderDevice === device ? 'bg-[#1A1A1A] text-white' : 'bg-white'}`}>{device}</button>)}</div>
          <div className="flex gap-2"><button onClick={undoBuilder} disabled={!canUndo} className="px-3 py-2 border rounded text-xs disabled:opacity-40">Undo</button><button onClick={publishPage} className="px-3 py-2 bg-[#C49A83] text-white rounded text-xs">Publish</button><button onClick={onExit} className="px-3 py-2 border rounded text-xs">Exit</button></div>
        </div>
        <div className="flex-1 overflow-auto p-6">
          <div className={`mx-auto bg-white shadow-sm transition-all ${previewWidth}`}>
            {draftBlocks.map((block, index) => (
              <div key={block.id} onClick={() => setSelectedBlockId(block.id)} className={`relative ${selectedBlockId === block.id ? 'ring-2 ring-[#C49A83]' : ''}`}>
                <PageBlockRenderer block={block} settings={settings} products={products} isBuilderPreview />
                {selectedBlockId === block.id && <div className="absolute top-2 right-2 flex gap-1 bg-white border rounded shadow">
                  <button onClick={event => { event.stopPropagation(); moveBlock(index, -1); }} className="px-2 py-1 text-xs">↑</button>
                  <button onClick={event => { event.stopPropagation(); moveBlock(index, 1); }} className="px-2 py-1 text-xs">↓</button>
                  <button onClick={event => { event.stopPropagation(); duplicateBlock(index); }} className="px-2 py-1 text-xs">Copy</button>
                  <button onClick={event => { event.stopPropagation(); deleteBlock(index); }} className="px-2 py-1 text-xs text-rose-600">Delete</button>
                </div>}
              </div>
            ))}
            {draftBlocks.length === 0 && <div className="p-16 text-center text-gray-500">Add a widget to start building this page.</div>}
          </div>
        </div>
      </div>
    </div>
  );
}

function CartDrawer({ isOpen, onClose, cart, updateQty, subtotal, coupons = [], deliveryFee = 0, accentColor, paystackApiUrl, defaultZone = 'Lekki', onCheckout }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [fulfillment, setFulfillment] = useState('Delivery');
  const [zone, setZone] = useState(defaultZone);
  const [address, setAddress] = useState('');
  const [pickupHub, setPickupHub] = useState(PICKUP_HUBS[0]);
  const [timeFrame, setTimeFrame] = useState(TIME_FRAMES[1]);
  const [paymentStatus, setPaymentStatus] = useState('Pending');
  const [couponCode, setCouponCode] = useState('');
  const [couponError, setCouponError] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const effectiveDeliveryFee = cart.some(item => item.freeDelivery) ? 0 : deliveryFee;
  const discount = appliedCoupon?.type === 'percent'
    ? subtotal * (Number(appliedCoupon.value) / 100)
    : Number(appliedCoupon?.value || 0);
  const checkoutTotal = Math.max(0, subtotal - discount) + effectiveDeliveryFee;
  const [step, setStep] = useState('checkout'); // Start cleanly on Buy Now checkout view

  useEffect(() => {
    if (defaultZone && LAGOS_ZONES.includes(defaultZone)) setZone(defaultZone);
  }, [defaultZone]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[80] bg-white overflow-y-auto">
      <div className="min-h-full flex flex-col">
        <div className="px-6 sm:px-10 py-5 border-b flex items-center justify-between">
          <h3 className="font-serif-luxury text-xl">
            {step === 'cart' ? `Your Items (${cart.reduce((s,i) => s + i.qty, 0)})` : 'Buy Now — Lagos Checkout'}
          </h3>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-full">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_380px]">
        <div className="p-6 sm:p-10">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center text-gray-400 gap-3">
              <ShoppingBag className="w-10 h-10 stroke-[1.2]" />
              <p className="text-sm">Click "Buy Now" on any product to start checkout.</p>
            </div>
          ) : (
            <form
              id="checkout-form"
              onSubmit={(e) => {
                e.preventDefault();
                onCheckout({
                  name, email, phone, fulfillment, zone, address, pickupHub, timeFrame, paymentStatus,
                  channels: ['card', 'bank', 'ussd', 'bank_transfer', 'mobile_money'],
                  total: checkoutTotal,
                  couponCode: appliedCoupon?.code,
                });
                setName(''); setEmail(''); setPhone(''); setAddress('');
              }}
              className="space-y-4 text-sm"
            >
              {/* Compact Order Summary */}
              <div className="bg-[#FAF6F4] p-3 rounded-lg space-y-2 border border-[#E8D5CC]">
                {cart.map(item => (
                  <div key={item.id} className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-medium truncate">{item.name} × {item.qty}</span>
                    <div className="flex items-center gap-2 shrink-0">
                      <button type="button" onClick={() => updateQty(item.id, -1)} className="px-1.5 border bg-white rounded">-</button>
                      <button type="button" onClick={() => updateQty(item.id, 1)} className="px-1.5 border bg-white rounded">+</button>
                      <span className="font-semibold w-12 text-right">₦{item.price * item.qty}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-gray-500 mb-1">Full Name</label>
                <input required type="text" value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Nadia Williams" className="w-full border rounded-lg px-3 py-2 text-sm" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-gray-500 mb-1">Email Address</label>
                  <input required type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="nadia@example.com" className="w-full border rounded-lg px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-gray-500 mb-1">Phone Number</label>
                  <input required type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="+234 800 000 0000" className="w-full border rounded-lg px-3 py-2 text-sm" />
                </div>
              </div>

              {/* Fulfillment Method: Delivery vs Pickup */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-gray-500 mb-1.5">Delivery or Pickup?</label>
                <div className="grid grid-cols-2 gap-2">
                  {['Delivery', 'Pickup'].map(method => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setFulfillment(method)}
                      className={`py-2.5 rounded-lg text-xs font-semibold border transition ${fulfillment === method ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]' : 'bg-white text-gray-600 border-gray-200'}`}
                    >
                      {method}
                    </button>
                  ))}
                </div>
              </div>

              {fulfillment === 'Delivery' ? (
                <>
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-gray-500 mb-1">Lagos Location / Zone</label>
                    <select value={zone} onChange={e => setZone(e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm bg-white">
                      {LAGOS_ZONES.map(z => <option key={z} value={z}>{z}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-gray-500 mb-1">Street Address</label>
                    <input required type="text" value={address} onChange={e => setAddress(e.target.value)} placeholder={`House no., street name in ${zone}`} className="w-full border rounded-lg px-3 py-2 text-sm" />
                  </div>
                </>
              ) : (
                <div>
                  <label className="block text-xs uppercase tracking-wider text-gray-500 mb-1">Select Pickup Hub</label>
                  <select value={pickupHub} onChange={e => setPickupHub(e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm bg-white">
                    {PICKUP_HUBS.map(h => <option key={h} value={h}>{h}</option>)}
                  </select>
                </div>
              )}

              {/* 2-Hour Time Frame Selector */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-gray-500 mb-1">2-Hour Delivery Time Frame</label>
                <select value={timeFrame} onChange={e => setTimeFrame(e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm bg-white">
                  {TIME_FRAMES.map(tf => <option key={tf} value={tf}>{tf}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-gray-500 mb-1">Coupon Code</label>
                <div className="flex gap-2">
                  <input value={couponCode} onChange={e => setCouponCode(e.target.value.toUpperCase())} placeholder="Enter coupon" className="min-w-0 flex-1 border rounded-lg px-3 py-2 text-sm" />
                  <button
                    type="button"
                    onClick={() => {
                      const coupon = coupons.find(item =>
                        item.code?.toUpperCase() === couponCode.trim().toUpperCase()
                        && item.active
                        && (!item.productId || cart.some(product => product.id === item.productId))
                      );
                      if (!coupon) {
                        setAppliedCoupon(null);
                        setCouponError('Invalid or inactive coupon.');
                        return;
                      }
                      setAppliedCoupon(coupon);
                      setCouponError('');
                    }}
                    className="px-4 border rounded-lg text-xs font-semibold"
                  >
                    Apply
                  </button>
                </div>
                {couponError && <p className="mt-1 text-xs text-red-600">{couponError}</p>}
                {appliedCoupon && <p className="mt-1 text-xs text-emerald-700">{appliedCoupon.code} applied</p>}
              </div>

            </form>
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-6 sm:p-10 border-l bg-[#FAF6F4] space-y-4 lg:sticky lg:top-0 lg:h-fit">
            <h4 className="text-sm font-semibold uppercase tracking-[0.12em]">Order Summary</h4>
            <div className="divide-y divide-gray-200 border-y border-gray-200">
              {cart.map(item => (
                <div key={item.id} className="py-3 flex gap-3">
                  <img src={item.image} alt={item.name} className="w-16 h-16 object-cover border" />
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-medium truncate">{item.name}</div>
                    <div className="text-xs text-gray-500 mt-1">Qty: {item.qty}</div>
                  </div>
                  <div className="text-sm font-semibold">₦{item.price * item.qty}</div>
                </div>
              ))}
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Order Total</span>
              <span className="font-semibold text-base">₦{checkoutTotal.toLocaleString()}</span>
            </div>
            {appliedCoupon && <div className="flex justify-between text-xs text-emerald-700"><span>Coupon discount</span><span>-₦{discount.toLocaleString()}</span></div>}
            {effectiveDeliveryFee > 0 && <div className="flex justify-between text-xs text-gray-500"><span>Delivery</span><span>₦{effectiveDeliveryFee.toLocaleString()}</span></div>}
            {cart.some(item => item.freeDelivery) && <div className="text-xs text-emerald-700">Free delivery applies to this order.</div>}
            <button
              type="submit"
              form="checkout-form"
              className="w-full py-3.5 text-xs uppercase tracking-[0.18em] font-semibold text-white hover:opacity-90 transition"
              style={{ backgroundColor: accentColor }}
            >
              Checkout &amp; Place Order — ₦{checkoutTotal.toLocaleString()}
            </button>
          </div>
        )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// ORDER DETAIL & ROLE-BASED INLINE EDIT MODAL
// ============================================================================

function OrderDetailModal({ order, permissions, role, onClose, onSave }) {
  const [form, setForm] = useState({
    customerName: order.customerName || '',
    customerEmail: order.customerEmail || '',
    customerPhone: order.customerPhone || '',
    zone: order.zone || 'Ikeja',
    address: order.address || '',
    timeFrame: order.timeFrame || TIME_FRAMES[1],
    paymentStatus: order.paymentStatus || 'Pending',
    deliveryStatus: order.deliveryStatus || 'Not Delivered',
  });

  const canEditInfo = !!permissions.edit_order_info;
  const canEditPhone = !!permissions.edit_order_phone;
  const canEditZone = !!permissions.edit_order_zone;
  const canEditAddress = !!permissions.edit_order_address;
  const canEditDelivery = !!permissions.edit_delivery_status;
  const canSaveAnything = canEditInfo || canEditPhone || canEditZone || canEditAddress || canEditDelivery;

  return (
    <div className="fixed inset-0 z-[95] flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white rounded-xl max-w-xl w-full p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center border-b pb-3">
          <div>
            <h3 className="font-semibold text-lg text-[#1A1A1A]">Order Details — {order.id}</h3>
            <p className="text-xs text-gray-500">Editing as <strong>{role}</strong> • Placed {order.date}</p>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-full"><X className="w-5 h-5" /></button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
          <div>
            <label className="text-xs text-gray-500 font-medium">Customer Name</label>
            <input disabled={!canEditInfo} value={form.customerName} onChange={e => setForm({ ...form, customerName: e.target.value })} className="w-full border rounded-lg px-3 py-2 mt-1 disabled:bg-gray-50" />
          </div>
          <div>
            <label className="text-xs text-gray-500 font-medium">Customer Email</label>
            <input disabled={!canEditInfo} value={form.customerEmail} onChange={e => setForm({ ...form, customerEmail: e.target.value })} className="w-full border rounded-lg px-3 py-2 mt-1 disabled:bg-gray-50" />
          </div>
          <div>
            <label className="text-xs text-gray-500 font-medium">Delivery Phone Number</label>
            <input disabled={!canEditPhone} value={form.customerPhone} onChange={e => setForm({ ...form, customerPhone: e.target.value })} className="w-full border rounded-lg px-3 py-2 mt-1 disabled:bg-gray-50" />
          </div>
          <div>
            <label className="text-xs text-gray-500 font-medium">Lagos Zone</label>
            <select disabled={!canEditZone} value={form.zone} onChange={e => setForm({ ...form, zone: e.target.value })} className="w-full border rounded-lg px-3 py-2 mt-1 bg-white disabled:bg-gray-50">
              {LAGOS_ZONES.map(z => <option key={z} value={z}>{z}</option>)}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="text-xs text-gray-500 font-medium">Delivery Street Address / Pickup Hub</label>
            <input disabled={!canEditAddress} value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} className="w-full border rounded-lg px-3 py-2 mt-1 disabled:bg-gray-50" />
          </div>
          <div>
            <label className="text-xs text-gray-500 font-medium">2-Hour Time Frame</label>
            <select disabled={!canEditDelivery} value={form.timeFrame} onChange={e => setForm({ ...form, timeFrame: e.target.value })} className="w-full border rounded-lg px-3 py-2 mt-1 bg-white disabled:bg-gray-50">
              {TIME_FRAMES.map(tf => <option key={tf} value={tf}>{tf}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs text-gray-500 font-medium">Payment Status</label>
            <select disabled={!canEditInfo} value={form.paymentStatus} onChange={e => setForm({ ...form, paymentStatus: e.target.value })} className="w-full border rounded-lg px-3 py-2 mt-1 bg-white disabled:bg-gray-50">
              <option value="Paid">Paid</option>
              <option value="Pending">Pending</option>
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="text-xs text-gray-500 font-medium">Delivery Status</label>
            <select disabled={!canEditDelivery} value={form.deliveryStatus} onChange={e => setForm({ ...form, deliveryStatus: e.target.value })} className="w-full border rounded-lg px-3 py-2 mt-1 bg-white font-semibold disabled:bg-gray-50">
              <option value="Not Delivered">Not Delivered</option>
              <option value="On Route">On Route</option>
              <option value="Delivered">Delivered</option>
            </select>
          </div>
        </div>

        {/* Ordered Items */}
        <div className="border-t pt-3">
          <div className="text-xs uppercase tracking-wider text-gray-400 font-semibold mb-2">Ordered Items (₦{order.total})</div>
          <ul className="divide-y text-sm">
            {(order.items || []).map((item, i) => (
              <li key={i} className="py-1.5 flex justify-between">
                <span>{item.name} × {item.qty}</span>
                <span className="font-medium">₦{item.price * item.qty}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex justify-end gap-2 pt-2 border-t">
          <button onClick={onClose} className="px-4 py-2 text-xs border rounded-lg">Close</button>
          {canSaveAnything && (
            <button onClick={() => { onSave(form); onClose(); }} className="px-5 py-2 text-xs bg-[#1A1A1A] text-white rounded-lg font-medium">
              Save Changes
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// SHAREABLE CUSTOMER CARE & RIDER VIEW
// ============================================================================

function SharedOrderPage({ title, subtitle, orders, updateOrderDetails, onSelectOrder, onBack, isRiderView = false }) {
  return (
    <div className="flex-1 bg-[#F4F5F7] p-6 sm:p-10 min-h-[calc(100vh-44px)]">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-[11px] uppercase tracking-widest text-[#C49A83] font-semibold">Shared Operational View</span>
            <h1 className="text-2xl font-bold text-[#1A1A1A]">{title}</h1>
            <p className="text-sm text-gray-500">{subtitle}</p>
          </div>
          <button onClick={onBack} className="px-4 py-2 bg-[#1A1A1A] text-white text-xs rounded-lg self-start">
            Back to Admin
          </button>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-[#1D2327] text-white text-xs uppercase">
              <tr>
                <th className="px-5 py-3.5">Order</th>
                <th className="px-5 py-3.5">Customer &amp; Phone</th>
                <th className="px-5 py-3.5">Zone &amp; Address</th>
                <th className="px-5 py-3.5">Time Frame</th>
                <th className="px-5 py-3.5">Payment</th>
                <th className="px-5 py-3.5">Delivery Status</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {orders.map(o => (
                <tr key={o.id} onClick={() => onSelectOrder(o)} className="hover:bg-[#FAF6F4] cursor-pointer">
                  <td className="px-5 py-3.5 font-semibold">{o.id}</td>
                  <td className="px-5 py-3.5">
                    <div className="font-medium">{o.customerName}</div>
                    <div className="text-xs text-gray-500">{o.customerPhone}</div>
                  </td>
                  <td className="px-5 py-3.5 text-xs">
                    <span className="font-semibold text-[#C49A83]">{o.zone}</span> — {o.address}
                  </td>
                  <td className="px-5 py-3.5 text-xs">{o.timeFrame}</td>
                  <td className="px-5 py-3.5">
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${o.paymentStatus === 'Paid' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                      {o.paymentStatus || 'Pending'}
                    </span>
                  </td>
                  <td className="px-5 py-3.5" onClick={e => e.stopPropagation()}>
                    <select
                      value={o.deliveryStatus || 'Not Delivered'}
                      onChange={e => updateOrderDetails(o.id, { deliveryStatus: e.target.value })}
                      className="text-xs border rounded px-2 py-1 bg-white"
                    >
                      <option value="Not Delivered">Not Delivered</option>
                      <option value="On Route">On Route</option>
                      <option value="Delivered">Delivered</option>
                    </select>
                  </td>
                  <td className="px-5 py-3.5 text-right" onClick={e => e.stopPropagation()}>
                    <button
                      type="button"
                      onClick={() => onSelectOrder(o)}
                      className="text-xs font-medium text-[#C49A83] hover:underline"
                    >
                      Edit order
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// MODALS & DRAWERS
// ============================================================================

function QuickViewModal({ product, onClose, onAddToCart, isWishlisted, toggleWishlist, accentColor }) {
  const [selectedImage, setSelectedImage] = useState(product.image);
  const productImages = [product.image, ...(product.additionalImages || [])].filter(Boolean).slice(0, 3);

  return (
    <div className="fixed inset-0 z-[90] bg-white overflow-y-auto">
      <div className="sticky top-0 z-20 h-14 bg-white border-b flex items-center justify-between px-4 sm:px-8">
        <button onClick={onClose} className="flex items-center gap-2 text-sm font-medium">
          <X className="w-5 h-5" /> Close
        </button>
        <div className="font-semibold" style={{ color: accentColor }}>{product.name}</div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <div>
            <div className="bg-[#F8F0EC] aspect-square w-full max-w-[520px] mx-auto overflow-hidden">
              <img src={selectedImage} alt={product.name} className="w-full h-full object-cover" />
            </div>
            {productImages.length > 1 && (
              <div className="flex justify-center gap-3 mt-3">
                {productImages.map((image, index) => (
                  <button
                    key={`${image}-${index}`}
                    onClick={() => setSelectedImage(image)}
                    className={`w-16 h-16 sm:w-20 sm:h-20 border-2 overflow-hidden ${selectedImage === image ? 'border-pink-500' : 'border-transparent'}`}
                  >
                    <img src={image} alt={`${product.name} ${index + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="flex flex-col gap-5">
            <div className="text-xs uppercase tracking-[0.2em]" style={{ color: accentColor }}>{product.category}</div>
            <h1 className="text-4xl sm:text-5xl font-semibold" style={{ color: accentColor }}>{product.name}</h1>
            <div className="text-2xl font-semibold">₦{product.price}</div>
            <p className="text-sm sm:text-base text-gray-600 leading-7">{product.description || 'Freshly made and carefully prepared for you.'}</p>
            <label className="text-sm text-gray-600">Choose an option
              <select className="mt-2 w-full border border-gray-300 px-3 py-3 text-sm bg-white">
                <option value="">Choose an option</option>
                {(product.options?.length ? product.options : ['Standard']).map(option => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </label>
            <label className="text-sm text-gray-600">Special instructions
              <textarea rows="3" placeholder="Add a message or special request..." className="mt-2 w-full border border-gray-300 px-3 py-3 text-sm" />
            </label>
            <div className="flex gap-3">
              <button
                onClick={() => onAddToCart(product)}
                className="flex-1 py-3.5 text-sm uppercase tracking-[0.16em] font-semibold text-white"
                style={{ backgroundColor: accentColor }}
              >
                Buy Now
              </button>
              <button
                onClick={() => toggleWishlist(product.id)}
                className="px-5 border border-gray-300"
              >
                <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} style={{ color: accentColor }} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PaymentStage({ payment, accentColor, onCancel, onPay }) {
  return (
    <div className="fixed inset-0 z-[95] bg-white overflow-y-auto">
      <div className="min-h-screen flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-xl border border-gray-200 bg-white shadow-sm p-6 sm:p-10">
          <h1 className="text-3xl font-semibold" style={{ color: accentColor }}>Checkout</h1>
          <div className="mt-6 space-y-3 text-sm border-y border-gray-200 py-5">
            <div className="flex justify-between gap-4">
              <span className="text-gray-500">Order number:</span>
              <strong>{payment.orderId}</strong>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-gray-500">Date:</span>
              <strong>{payment.date}</strong>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-gray-500">Total:</span>
              <strong>NGN{payment.total.toLocaleString()}</strong>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-gray-500">Payment method:</span>
              <strong className="text-right">Card, Bank Transfer and Nigeria Payment Options secured by Paystack</strong>
            </div>
          </div>
          <p className="mt-6 text-sm text-gray-600 leading-7">
            Thank you for your order. Click the button below to complete payment securely with Paystack.
          </p>
          <button
            onClick={onPay}
            className="mt-6 w-full py-3.5 text-sm font-semibold text-white"
            style={{ backgroundColor: accentColor }}
          >
            Pay with Paystack
          </button>
          <button onClick={onCancel} className="mt-4 text-sm underline text-gray-500 hover:text-gray-800">
            Cancel order
          </button>
        </div>
      </div>
    </div>
  );
}

function ProductModal({ product, onClose, onSave }) {
  const [form, setForm] = useState(product || {
    name: '', category: 'Bread', tag: 'New Arrivals', price: 45, stock: 20, badge: 'New',
    image: `${import.meta.env.BASE_URL}images/bread-chocolate-chip.jpg`,
    description: '',
    options: ['Standard'],
    additionalImages: []
  });

  const handleImageUpload = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => setForm(current => ({ ...current, image: String(reader.result) }));
    reader.readAsDataURL(file);
  };

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white rounded-xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 shadow-2xl space-y-4">
        <div className="sticky top-0 z-10 bg-white flex justify-between items-center border-b pb-3">
          <h3 className="font-semibold text-lg">{product ? 'Edit Product' : 'Add New Product'}</h3>
          <button onClick={onClose}><X className="w-4 h-4" /></button>
        </div>
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="col-span-2">
            <label className="text-xs text-gray-500">Product Name</label>
            <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="w-full border rounded-lg px-3 py-2 mt-1" />
          </div>
          <div>
            <label className="text-xs text-gray-500">Product Price (₦)</label>
            <input
              type="number"
              min="0"
              step="0.01"
              required
              value={form.price}
              onChange={e => setForm({ ...form, price: Number(e.target.value) })}
              className="w-full border rounded-lg px-3 py-2 mt-1"
            />
          </div>
          <div>
            <label className="text-xs text-gray-500">Stock</label>
            <input type="number" value={form.stock} onChange={e => setForm({ ...form, stock: Number(e.target.value) })} className="w-full border rounded-lg px-3 py-2 mt-1" />
          </div>
          <div>
            <label className="text-xs text-gray-500">Category</label>
            <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} className="w-full border rounded-lg px-3 py-2 mt-1">
              {['Bread', 'Loaves', 'Cookies', 'Gift Boxes'].map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs text-gray-500">Badge</label>
            <input value={form.badge} onChange={e => setForm({ ...form, badge: e.target.value })} className="w-full border rounded-lg px-3 py-2 mt-1" />
          </div>
          <div className="col-span-2">
            <label className="text-xs text-gray-500">Image URL</label>
            <input value={form.image} onChange={e => setForm({ ...form, image: e.target.value })} className="w-full border rounded-lg px-3 py-2 mt-1" />
          </div>
          <div className="col-span-2">
            <label className="text-xs text-gray-500">Upload Product Image</label>
            <input type="file" accept="image/*" onChange={handleImageUpload} className="w-full border rounded-lg px-3 py-2 mt-1 text-xs" />
            {form.image && <img src={form.image} alt="Product preview" className="mt-3 w-full h-40 object-cover rounded-lg border" />}
          </div>
          <div className="col-span-2">
            <label className="text-xs text-gray-500">Additional Image URLs (up to 2)</label>
            <textarea
              rows={2}
              value={(form.additionalImages || []).join('\n')}
              onChange={e => setForm({ ...form, additionalImages: e.target.value.split('\n').map(url => url.trim()).filter(Boolean).slice(0, 2) })}
              className="w-full border rounded-lg px-3 py-2 mt-1"
              placeholder={'https://example.com/photo-2.jpg\nhttps://example.com/photo-3.jpg'}
            />
          </div>
          <div className="col-span-2">
            <label className="text-xs text-gray-500">Description</label>
            <textarea rows={2} value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} className="w-full border rounded-lg px-3 py-2 mt-1" />
          </div>
          <div className="col-span-2">
            <label className="text-xs text-gray-500">Product Options</label>
            <input
              value={(form.options || []).join(', ')}
              onChange={e => setForm({ ...form, options: e.target.value.split(',').map(option => option.trim()).filter(Boolean) })}
              className="w-full border rounded-lg px-3 py-2 mt-1"
              placeholder="Standard, Large, Premium"
            />
            <p className="mt-1 text-[11px] text-gray-500">Separate options with commas.</p>
          </div>
          <label className="col-span-2 flex items-center gap-2 text-sm">
            <input type="checkbox" checked={!!form.freeDelivery} onChange={e => setForm({ ...form, freeDelivery: e.target.checked })} />
            Free delivery for this product
          </label>
        </div>
        <div className="flex justify-end gap-2 pt-2">
          <button onClick={onClose} className="px-4 py-2 text-xs border rounded-lg">Cancel</button>
          <button onClick={() => onSave(form)} className="px-5 py-2 text-xs bg-[#1A1A1A] text-white rounded-lg font-medium">Save Product</button>
        </div>
      </div>
    </div>
  );
}

function UserModal({ onClose, onAdd }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('Editor');

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white rounded-xl max-w-md w-full p-6 shadow-2xl space-y-4">
        <div className="flex justify-between items-center border-b pb-3">
          <h3 className="font-semibold text-lg">Invite Team Member</h3>
          <button onClick={onClose}><X className="w-4 h-4" /></button>
        </div>
        <div className="space-y-3 text-sm">
          <div>
            <label className="text-xs text-gray-500">Full Name</label>
            <input value={name} onChange={e => setName(e.target.value)} className="w-full border rounded-lg px-3 py-2 mt-1" placeholder="e.g. Jordan Lee" />
          </div>
          <div>
            <label className="text-xs text-gray-500">Email</label>
            <input value={email} onChange={e => setEmail(e.target.value)} className="w-full border rounded-lg px-3 py-2 mt-1" placeholder="jordan@lumierebeauty.com" />
          </div>
          <div>
            <label className="text-xs text-gray-500">WordPress Role</label>
            <select value={role} onChange={e => setRole(e.target.value)} className="w-full border rounded-lg px-3 py-2 mt-1">
              {Object.keys(ROLE_PRESETS).map(r => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>
        </div>
        <div className="flex justify-end gap-2 pt-2">
          <button onClick={onClose} className="px-4 py-2 text-xs border rounded-lg">Cancel</button>
          <button
            onClick={() => {
              if (!name.trim() || !email.trim()) return;
              const initials = name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
              onAdd({ id: `u-${Date.now()}`, name, email, role, avatar: initials, status: 'Active', permissions: { ...ROLE_PRESETS[role] } });
            }}
            className="px-5 py-2 text-xs bg-[#1A1A1A] text-white rounded-lg font-medium"
          >
            Send Invite
          </button>
        </div>
      </div>
    </div>
  );
}