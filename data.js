/* ============================================
   StyleVibe — Data File
   File: js/data.js
   All product and review data lives here.
   ============================================ */

const PRODUCTS = [
  {
    id: 1,
    name: "Floral Summer Dress",
    category: "dress",
    price: 1850,
    oldPrice: 2200,
    bg: "pink",
    icon: "👗",
    badge: "new",
    rating: 4.9,
    reviews: 42,
    desc: "A beautiful floral print summer dress made from breathable cotton. Perfect for casual outings and festive occasions."
  },
  {
    id: 2,
    name: "Classic White Shirt",
    category: "shirt",
    price: 1200,
    oldPrice: null,
    bg: "blue",
    icon: "👔",
    badge: "hot",
    rating: 4.8,
    reviews: 65,
    desc: "A timeless white formal shirt crafted from premium Egyptian cotton. Slim-fit design for a modern look."
  },
  {
    id: 3,
    name: "Embroidered Panjabi",
    category: "panjabi",
    price: 2850,
    oldPrice: 3200,
    bg: "green",
    icon: "🧥",
    badge: "sale",
    rating: 4.9,
    reviews: 88,
    desc: "Handcrafted embroidered panjabi with intricate threadwork. Perfect for Eid and special occasions."
  },
  {
    id: 4,
    name: "Slim Fit Chinos",
    category: "pants",
    price: 1650,
    oldPrice: null,
    bg: "yellow",
    icon: "👖",
    badge: "new",
    rating: 4.7,
    reviews: 33,
    desc: "Modern slim-fit chinos in stretch fabric for maximum comfort. Available in multiple colors."
  },
  {
    id: 5,
    name: "Boho Maxi Dress",
    category: "dress",
    price: 2200,
    oldPrice: 2800,
    bg: "purple",
    icon: "👘",
    badge: "sale",
    rating: 4.8,
    reviews: 57,
    desc: "Effortlessly stylish boho maxi dress with beautiful flowy silhouette. Perfect for summer events."
  },
  {
    id: 6,
    name: "Polo Shirt",
    category: "shirt",
    price: 1350,
    oldPrice: null,
    bg: "pink",
    icon: "👕",
    badge: "hot",
    rating: 4.6,
    reviews: 44,
    desc: "Premium pique cotton polo shirt with ribbed collar and cuffs. Casual yet polished look for everyday wear."
  },
  {
    id: 7,
    name: "Denim Jacket",
    category: "accessories",
    price: 3200,
    oldPrice: 3800,
    bg: "blue",
    icon: "🧤",
    badge: "sale",
    rating: 4.9,
    reviews: 29,
    desc: "Classic denim jacket with a modern slim cut. Pairs perfectly with any outfit for that cool casual vibe."
  },
  {
    id: 8,
    name: "Silk Kurta Set",
    category: "panjabi",
    price: 3650,
    oldPrice: 4200,
    bg: "orange",
    icon: "🥻",
    badge: "new",
    rating: 4.9,
    reviews: 71,
    desc: "Luxurious silk kurta set with matching palazzo pants. Elegant and sophisticated for special occasions."
  },
  {
    id: 9,
    name: "Jogger Pants",
    category: "pants",
    price: 1150,
    oldPrice: null,
    bg: "green",
    icon: "🩲",
    badge: "hot",
    rating: 4.5,
    reviews: 38,
    desc: "Comfortable jogger pants with elastic waistband. Perfect for casual outings and lounging at home."
  },
  {
    id: 10,
    name: "Leather Handbag",
    category: "accessories",
    price: 2750,
    oldPrice: 3200,
    bg: "yellow",
    icon: "👜",
    badge: "sale",
    rating: 4.8,
    reviews: 52,
    desc: "Premium faux leather handbag with multiple compartments. Stylish and functional for everyday use."
  },
  {
    id: 11,
    name: "Summer Shorts",
    category: "pants",
    price: 980,
    oldPrice: null,
    bg: "purple",
    icon: "🩳",
    badge: "new",
    rating: 4.6,
    reviews: 26,
    desc: "Breathable cotton summer shorts with elastic waist. Comfortable and stylish for warm weather."
  },
  {
    id: 12,
    name: "Floral Hijab Set",
    category: "accessories",
    price: 750,
    oldPrice: null,
    bg: "pink",
    icon: "🧣",
    badge: "hot",
    rating: 4.9,
    reviews: 93,
    desc: "Premium jersey fabric hijab in beautiful floral print. Soft, breathable, and easy to style."
  }
];

const REVIEWS = [
  {
    name: "Nusrat Jahan",
    avatar: "👩",
    color: "#ff6b6b",
    rating: 5,
    date: "2 days ago",
    text: "Absolutely love my Eid panjabi from StyleVibe! The quality is amazing — soft fabric and the embroidery is so detailed. Got so many compliments.",
    badge: "Verified Buyer"
  },
  {
    name: "Arif Rahman",
    avatar: "👨",
    color: "#6bcb77",
    rating: 5,
    date: "1 week ago",
    text: "The slim-fit chinos fit perfectly! Ordered a size M and it's exactly what I needed. Delivery was super fast too — got it next day.",
    badge: "Fast Delivery"
  },
  {
    name: "Fahmida Begum",
    avatar: "👩",
    color: "#a855f7",
    rating: 5,
    date: "2 weeks ago",
    text: "I was skeptical ordering clothes online but StyleVibe exceeded my expectations! The floral dress looked exactly like the pictures and the fabric is top quality.",
    badge: "Verified Buyer"
  },
  {
    name: "Kabir Hossain",
    avatar: "👦",
    color: "#ffd93d",
    rating: 4,
    date: "3 weeks ago",
    text: "Great collection and affordable prices. The polo shirt I bought is really good quality. Only giving 4 stars because delivery took 2 days instead of 1.",
    badge: "Repeat Customer"
  },
  {
    name: "Sonia Islam",
    avatar: "👩",
    color: "#ff6b6b",
    rating: 5,
    date: "1 month ago",
    text: "The customer service is outstanding! I needed to exchange my size and they handled it within 24 hours. Definitely my go-to fashion store now!",
    badge: "Exchange Handled"
  },
  {
    name: "Tanvir Ahmed",
    avatar: "👨",
    color: "#6bcb77",
    rating: 5,
    date: "1 month ago",
    text: "Bought the silk kurta set for my sister's wedding and she absolutely loved it! The packaging was also beautiful. Will definitely order again.",
    badge: "Gift Purchase"
  }
];
