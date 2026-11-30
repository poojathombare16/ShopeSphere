// ---------- Images ----------
// Unsplash photos. Every <Img> falls back to a tidy placeholder if a photo is missing,
// so you can safely swap in your own product photos (see README → "Using your own images").
const U = (id, w = 800) => `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`

const pools = {
  fashion: ['1598033129183-c4f50c736f10', '1542291026-7eec264c27ff', '1584917865442-de89df76afd3', '1511499767150-a48a237f0083', '1491553895911-0055eca6402d', '1523381210434-271e8be1f52b'],
  grocery: ['1540420773420-3366772f4999', '1560806887-1e4cd0b6cbd6', '1563636619-e9143da7973b', '1517673132405-a56a62b18caf', '1542838132-92c53300491e', '1610832958506-aa56368176cf'],
  electronics: ['1505740420928-5e560c06d30e', '1523275335684-37898b6baf30', '1608043152269-423dbba4e7e1', '1587829741301-dc798b83add3', '1496181133206-80ce9b88a853', '1511707171634-5f897ff02aa9'],
  home: ['1578500494198-246f612d3b3d', '1600369671236-e74521d4b6ad', '1603006905003-be475563bc59', '1518455027359-f3f8164ba6bd', '1600210492486-724fe5c67fb0', '1493663284031-b7e3aefcae8e'],
  beauty: ['1522335789203-aabd1fc54bc9', '1556228720-195a672e8a03', '1596462502278-27bfdc403348', '1571781926291-c477ebfd024b', '1512496015851-a90fb38ba796', '1620916566398-39f1143ab7be'],
  books: ['1512820790803-83ca734da794', '1544947950-fa07a98d237f', '1481627834876-b7833e8f5570', '1495446815901-a7297e633e8d', '1507842217343-583bb7270b66', '1524995997946-a1c2e315a42f'],
  sports: ['1517836357463-d25dfeac3438', '1571019613454-1cb2f99b2d8b', '1461896836934-ffe607ba8211', '1517649763962-0c623066013b', '1534438327276-14e5300c3a48', '1593079831268-3381b0db4a77'],
  toys: ['1558060370-d644479cb6f7', '1596461404969-9ae70f2830c1', '1587654780291-39c9404d746b', '1566576912321-d58ddd7a6088', '1530325553241-4f6e7690cf36', '1515488042361-ee00e0ddd4e4']
}

export const categories = [
  { id: 'fashion', name: 'Fashion', subtitle: 'Clothing, shoes & accessories', icon: 'Shirt', image: U(pools.fashion[5], 900) },
  { id: 'grocery', name: 'Grocery', subtitle: 'Fresh picks for every day', icon: 'Apple', image: U(pools.grocery[4], 900) },
  { id: 'electronics', name: 'Electronics', subtitle: 'Phones, audio & gadgets', icon: 'Smartphone', image: U(pools.electronics[4], 900) },
  { id: 'home', name: 'Home & Living', subtitle: 'Little things, big comfort', icon: 'Sofa', image: U(pools.home[4], 900) },
  { id: 'beauty', name: 'Beauty & Care', subtitle: 'Skincare, makeup, wellness', icon: 'Sparkles', image: U(pools.beauty[0], 900) },
  { id: 'books', name: 'Books', subtitle: 'Stories, ideas & learning', icon: 'BookOpen', image: U(pools.books[0], 900) },
  { id: 'sports', name: 'Sports & Fitness', subtitle: 'Gear up and move', icon: 'Dumbbell', image: U(pools.sports[0], 900) },
  { id: 'toys', name: 'Toys & Games', subtitle: 'Play, build, explore', icon: 'Puzzle', image: U(pools.toys[0], 900) }
]

export const heroSlides = [
  { id: 'h1', eyebrow: 'MEGA SAVINGS', title: 'Up to 40% off\non everyday tech', text: 'Headphones, watches, speakers and more — with free delivery over ₹499.', cta: 'Shop electronics', to: '#/c/electronics', image: U('1468495244123-6c6c332eeece', 1400), tone: 'blue' },
  { id: 'h2', eyebrow: 'NEW SEASON', title: 'Fresh looks,\nfresh prices', text: 'Shirts, sneakers and bags for every day of the week.', cta: 'Shop fashion', to: '#/c/fashion', image: U('1441986300917-64674bd600d8', 1400), tone: 'peach' },
  { id: 'h3', eyebrow: 'DELIVERED FAST', title: 'Groceries at\nyour doorstep', text: 'Farm-fresh produce and pantry staples, delivered the same week you order.', cta: 'Shop grocery', to: '#/c/grocery', image: U('1542838132-92c53300491e', 1400), tone: 'green' }
]

// [name, brand, detail, price, oldPrice, rating, reviews, badge, bullets[], specs{}]
const raw = {
  fashion: [
    ['Relaxed cotton shirt', 'Linen & Co', 'Everyday comfort • Unisex', 899, 1199, 4.8, 2341, 'Best seller', ['100% breathable combed cotton', 'Relaxed fit with button-down collar', 'Machine washable, colour-fast', 'Available in S to XXL'], { Fabric: 'Cotton', Fit: 'Relaxed', Care: 'Machine wash' }],
    ['Classic everyday sneakers', 'StrideX', 'Lightweight • All-day wear', 1499, 1899, 4.6, 1822, 'Deal', ['Cushioned insole for long walks', 'Non-slip rubber outsole', 'Breathable mesh upper', 'Easy lace-up closure'], { Sole: 'Rubber', Closure: 'Lace-up', Use: 'Casual' }],
    ['Minimal shoulder bag', 'Urban Loom', 'Roomy • Everyday essential', 1299, 1599, 4.7, 964, '', ['Fits a 13" tablet and daily essentials', 'Water-resistant vegan leather', 'Inner zip pocket + phone slot', 'Adjustable strap'], { Material: 'Vegan leather', Capacity: '12 L', Closure: 'Zip' }],
    ['Everyday sunglasses', 'Shade Studio', 'Classic frame • UV400', 699, 899, 4.5, 1210, '', ['UV400 polarised lenses', 'Lightweight flexible frame', 'Includes hard case and cloth', 'Unisex classic shape'], { Lens: 'Polarised', Protection: 'UV400', Frame: 'Acetate' }],
    ['Canvas low-top trainers', 'StrideX', 'Street style • Unisex', 1199, 1599, 4.4, 702, '', ['Durable stitched canvas upper', 'Cushioned footbed', 'Vulcanised rubber sole'], { Upper: 'Canvas', Sole: 'Rubber', Use: 'Casual' }],
    ['Slim-fit denim jacket', 'Indigo Row', 'Mid-wash • All seasons', 2199, 2999, 4.6, 533, 'Deal', ['Stretch denim for comfort', 'Classic trucker silhouette', 'Four button-flap pockets'], { Fabric: 'Cotton blend', Fit: 'Slim', Care: 'Machine wash' }]
  ],
  grocery: [
    ['Fresh seasonal produce box', 'Farm Basket', 'A colourful mix • 1 box', 349, 399, 4.9, 4120, 'Best seller', ['Hand-picked from local farms', 'Mix of 8+ seasonal vegetables', 'Packed fresh, delivered in 24 hours'], { Weight: '3 kg', Origin: 'India', Storage: 'Cool & dry' }],
    ['Farm fresh apples', 'Orchard Direct', 'Crisp and juicy • 1 kg', 180, 220, 4.7, 3090, '', ['Sweet, crisp and juicy', 'Sorted & graded by hand', 'No wax coating'], { Weight: '1 kg', Origin: 'Kashmir', Storage: 'Refrigerate' }],
    ['Organic milk', 'Pure Pastures', 'Fresh dairy • 1 litre', 75, 85, 4.6, 5510, '', ['From grass-fed cows', 'Pasteurised, no preservatives', 'Rich creamy taste'], { Volume: '1 L', Type: 'Full cream', Storage: 'Refrigerate' }],
    ['Wholegrain breakfast oats', 'Good Morning', 'Goodness in every bowl • 500 g', 145, 170, 4.5, 2870, 'Deal', ['High in fibre and protein', 'No added sugar', 'Cooks in 3 minutes'], { Weight: '500 g', Diet: 'Vegan', Shelf: '9 months' }],
    ['Cold-pressed olive oil', 'Olivia', 'Extra virgin • 500 ml', 549, 699, 4.7, 1640, '', ['First cold-pressed, extra virgin', 'Ideal for salads and light cooking', 'Dark glass bottle protects flavour'], { Volume: '500 ml', Type: 'Extra virgin', Shelf: '18 months' }],
    ['Assorted mixed nuts', 'Nutri Crunch', 'Roasted • 400 g', 429, 549, 4.6, 2210, 'Best seller', ['Almonds, cashews, walnuts & pistachios', 'Lightly roasted, lightly salted', 'Resealable pouch'], { Weight: '400 g', Diet: 'Vegetarian', Shelf: '6 months' }]
  ],
  electronics: [
    ['Wireless headphones', 'SoundArc', 'Clear sound • 30-hour battery', 1999, 2499, 4.8, 8420, 'Best seller', ['Active noise reduction', '30 hours playtime, fast charge', 'Bluetooth 5.3 multipoint', 'Soft memory-foam ear cups'], { Battery: '30 h', Connectivity: 'Bluetooth 5.3', Warranty: '1 year' }],
    ['Smart watch', 'PulseFit', 'Fitness tracking • Daily use', 2499, 2999, 4.5, 6310, 'Deal', ['1.8" AMOLED always-on display', 'Heart rate, SpO₂ & sleep tracking', '100+ sports modes, 5 ATM water resistant', '7-day battery'], { Display: '1.8" AMOLED', Battery: '7 days', Warranty: '1 year' }],
    ['Portable speaker', 'SoundArc', 'Compact • Rich audio', 1599, 1999, 4.6, 3405, '', ['360° room-filling sound', 'IPX7 waterproof', '12 hours playtime'], { Power: '20 W', Battery: '12 h', Rating: 'IPX7' }],
    ['Wireless keyboard', 'KeyCraft', 'Minimal setup • Quiet keys', 1199, 1499, 4.4, 1980, '', ['Low-profile quiet keys', 'Connects to 3 devices', 'Rechargeable, 3 month battery'], { Layout: 'Full size', Connectivity: 'BT + 2.4 GHz', Battery: '3 months' }],
    ['65W fast charger', 'VoltEdge', 'GaN • 3 ports', 1299, 1799, 4.7, 4150, 'Best seller', ['Charges laptop, phone and tablet', 'Compact GaN design', 'Smart power distribution'], { Output: '65 W', Ports: '2×USB-C, 1×USB-A', Warranty: '2 years' }],
    ['4K action camera', 'Trailcam', 'Waterproof • Stabilised', 6999, 8999, 4.3, 910, 'Deal', ['4K at 60 fps with EIS', 'Waterproof to 10 m', 'Wi-Fi app control'], { Video: '4K 60fps', Waterproof: '10 m', Warranty: '1 year' }]
  ],
  home: [
    ['Ceramic table vase', 'Hearth & Co', 'Simple form • Home accent', 599, 799, 4.7, 802, '', ['Hand-finished matte glaze', 'Waterproof interior', 'Works with fresh or dried stems'], { Material: 'Ceramic', Height: '24 cm', Care: 'Hand wash' }],
    ['Soft cotton towels', 'Cloud Weave', 'Set of two • Everyday comfort', 499, 649, 4.6, 3320, 'Best seller', ['500 GSM ultra-absorbent cotton', 'Quick-dry, stays soft after washing', 'Set of 2 bath towels'], { Material: 'Cotton', GSM: '500', Size: '70×140 cm' }],
    ['Scented candle', 'Ember Lane', 'Warm notes • 180 g', 399, 499, 4.8, 2890, '', ['Soy wax with cotton wick', '40+ hours burn time', 'Notes of amber & vanilla'], { Wax: 'Soy', Burn: '40 h', Weight: '180 g' }],
    ['Desk organiser', 'Tidy Co', 'Keep your space tidy', 449, 599, 4.5, 1540, '', ['6 compartments for desk items', 'Sturdy bamboo finish', 'Non-slip base'], { Material: 'Bamboo', Slots: '6', Size: '30×15 cm' }],
    ['LED floor lamp', 'Lumen', 'Dimmable • Warm white', 2299, 2999, 4.6, 760, 'Deal', ['Three colour temperatures', 'Touch dimmer', 'Slim minimal stand'], { Power: '12 W', Height: '150 cm', Warranty: '2 years' }],
    ['Stainless steel bottle', 'HydroLine', 'Insulated • 750 ml', 699, 949, 4.7, 5210, 'Best seller', ['Keeps cold 24 h, hot 12 h', 'Leak-proof lid', 'BPA free'], { Volume: '750 ml', Material: 'Steel 304', Warranty: '1 year' }]
  ],
  beauty: [
    ['Vitamin C face serum', 'Glow Lab', 'Brightening • 30 ml', 599, 899, 4.5, 6230, 'Best seller', ['10% Vitamin C + hyaluronic acid', 'Evens skin tone, adds glow', 'Dermatologically tested'], { Volume: '30 ml', 'Skin type': 'All', Free: 'Paraben free' }],
    ['Hydrating moisturiser', 'Dewy', 'Daily care • 100 g', 449, 599, 4.6, 3770, '', ['24-hour hydration', 'Light non-greasy texture', 'SPF 15 protection'], { Weight: '100 g', 'Skin type': 'Normal/Dry', SPF: '15' }],
    ['Matte lipstick set', 'Hue', '4 shades • Long wear', 799, 1199, 4.4, 2150, 'Deal', ['Four wearable everyday shades', 'Up to 8-hour wear', 'Enriched with vitamin E'], { Shades: '4', Finish: 'Matte', Wear: '8 h' }],
    ['Argan hair oil', 'Silk Root', 'Nourishing • 100 ml', 349, 499, 4.6, 4020, '', ['Tames frizz and adds shine', 'Lightweight, non-sticky', 'Cold-pressed argan'], { Volume: '100 ml', Hair: 'All types', Free: 'Sulphate free' }],
    ['Electric trimmer', 'GroomPro', 'Cordless • 90-min runtime', 1299, 1799, 4.5, 3310, '', ['Self-sharpening steel blades', '20 length settings', 'USB-C fast charge'], { Runtime: '90 min', Settings: '20', Warranty: '2 years' }],
    ['Fragrance gift set', 'Aurelle', 'Set of 3 • 30 ml each', 999, 1499, 4.3, 880, 'Deal', ['Three signature scents', 'Travel-friendly bottles', 'Gift box included'], { Volume: '3×30 ml', Type: 'Eau de parfum', Box: 'Gift' }]
  ],
  books: [
    ['The Everyday Mind', 'Paperback', 'Habits & clarity • Bestselling', 299, 399, 4.7, 9120, 'Best seller', ['Practical ideas for calmer days', '280 pages, paperback', 'Over 1M copies sold'], { Pages: '280', Language: 'English', Format: 'Paperback' }],
    ['Cook Simple', 'Hardcover', '120 recipes • Full colour', 649, 899, 4.8, 2310, '', ['120 easy weeknight recipes', 'Full-colour photography', 'Pantry-based shopping lists'], { Pages: '256', Language: 'English', Format: 'Hardcover' }],
    ['Learn Python in 30 days', 'Paperback', 'Beginner friendly', 499, 699, 4.6, 5410, 'Deal', ['Learn by building small projects', 'Exercises with solutions', 'No prior experience needed'], { Pages: '360', Language: 'English', Format: 'Paperback' }],
    ['Midnight Library Tales', 'Paperback', 'Fiction • Short stories', 249, 349, 4.5, 1860, '', ['Twelve short stories', 'Perfect bedtime reads', 'Award-winning author'], { Pages: '224', Language: 'English', Format: 'Paperback' }],
    ['Atlas of the World', 'Hardcover', 'Illustrated • Large format', 899, 1299, 4.9, 640, '', ['200+ detailed maps', 'Facts, flags and landmarks', 'Perfect for the whole family'], { Pages: '320', Language: 'English', Format: 'Hardcover' }],
    ['Money Made Simple', 'Paperback', 'Personal finance', 349, 449, 4.6, 3920, '', ['Budgeting, saving and investing', 'Clear examples for India', 'Step-by-step worksheets'], { Pages: '240', Language: 'English', Format: 'Paperback' }]
  ],
  sports: [
    ['Non-slip yoga mat', 'FlexFit', '6 mm • Extra cushion', 799, 1199, 4.6, 5120, 'Best seller', ['6 mm thick for joint comfort', 'Textured non-slip surface', 'Carry strap included'], { Thickness: '6 mm', Size: '183×61 cm', Material: 'TPE' }],
    ['Adjustable dumbbell set', 'IronCore', '2 × 5 kg • Neoprene', 1499, 1999, 4.5, 2630, '', ['Comfortable anti-roll shape', 'Neoprene coating', 'Great for home workouts'], { Weight: '2×5 kg', Coating: 'Neoprene', Use: 'Home gym' }],
    ['Running shoes', 'StrideX', 'Lightweight • Breathable', 2299, 3199, 4.6, 7440, 'Deal', ['Responsive foam midsole', 'Breathable knit upper', 'Grippy outsole'], { Drop: '8 mm', Weight: '250 g', Use: 'Road running' }],
    ['Resistance band kit', 'FlexFit', '5 bands • With bag', 449, 699, 4.4, 3320, '', ['Five resistance levels', 'Durable natural latex', 'Carry bag included'], { Bands: '5', Material: 'Latex', Use: 'Strength & rehab' }],
    ['Badminton racket pair', 'SmashPro', 'Graphite • With covers', 1199, 1699, 4.5, 2210, '', ['Lightweight graphite frame', 'Two rackets, 3 shuttles', 'Padded covers included'], { Weight: '85 g', Material: 'Graphite', Pack: '2 rackets' }],
    ['Fitness tracker band', 'PulseFit', 'Slim • 14-day battery', 1599, 2199, 4.3, 4860, '', ['24/7 heart rate tracking', '14-day battery life', 'Water resistant'], { Battery: '14 days', Display: '1.1" OLED', Rating: '5 ATM' }]
  ],
  toys: [
    ['Wooden building blocks', 'Little Oak', '100 pieces • Ages 3+', 799, 1099, 4.8, 3230, 'Best seller', ['100 smooth-finished blocks', 'Non-toxic water-based paint', 'Storage bag included'], { Pieces: '100', Age: '3+ years', Material: 'Wood' }],
    ['Remote control car', 'Zoomer', '2.4 GHz • Rechargeable', 1299, 1799, 4.4, 1890, 'Deal', ['Fast 2.4 GHz remote control', 'Shock-absorbing suspension', 'Rechargeable battery'], { Age: '6+ years', Speed: '20 km/h', Battery: 'Rechargeable' }],
    ['1000-piece jigsaw puzzle', 'PuzzleMint', 'Scenic landscape', 549, 749, 4.7, 1140, '', ['Premium thick cut pieces', 'Poster guide included', 'Perfect family activity'], { Pieces: '1000', Age: '10+ years', Size: '70×50 cm' }],
    ['Family strategy board game', 'GameNest', '2–6 players', 999, 1399, 4.7, 2760, '', ['Easy to learn, hard to master', 'Plays in 45 minutes', 'Great for family nights'], { Players: '2–6', Age: '8+ years', Time: '45 min' }],
    ['Plush teddy bear', 'CuddleCo', 'Super soft • 40 cm', 499, 699, 4.9, 4910, 'Best seller', ['Ultra-soft hypoallergenic fur', 'Safe for newborns', 'Machine washable'], { Height: '40 cm', Age: '0+ years', Fill: 'Poly fibre' }],
    ['Kids art & craft kit', 'Creato', '150+ pieces', 649, 899, 4.6, 2050, '', ['Crayons, paints, stickers and more', 'Non-toxic materials', 'Carry case included'], { Pieces: '150+', Age: '4+ years', Case: 'Included' }]
  ]
}

let nextId = 1
export const products = Object.entries(raw).flatMap(([category, list]) => list.map((r, i) => {
  const [name, brand, detail, price, oldPrice, rating, reviews, badge, bullets, specs] = r
  const pool = pools[category], n = pool.length
  const id = nextId++
  return {
    id, category, name, brand, detail, price, oldPrice, rating, reviews, badge, bullets, specs,
    image: U(pool[i % n], 700),
    images: [U(pool[i % n], 1000), U(pool[(i + 2) % n], 1000), U(pool[(i + 4) % n], 1000)],
    stock: (id * 7) % 11 === 0 ? 0 : (id * 5) % 13 === 0 ? 4 : 20 + (id % 30),
    prime: id % 3 !== 0,
    description: `${name} by ${brand}. ${bullets.join('. ')}.`
  }
}))

export const discountOf = p => Math.round((1 - p.price / p.oldPrice) * 100)

export const coupons = {
  SAVE10: { label: '10% off (max ₹500) on orders above ₹999', type: 'percent', value: 10, max: 500, min: 999 },
  WELCOME200: { label: '₹200 off on orders above ₹799', type: 'flat', value: 200, min: 799 },
  FREESHIP: { label: 'Free delivery on any order', type: 'ship', value: 0, min: 0 }
}

export const sampleReviews = [
  { name: 'Aarav S.', rating: 5, title: 'Worth every rupee', body: 'Quality is excellent and it arrived a day early. Packaging was great too.', days: 6 },
  { name: 'Meera K.', rating: 4, title: 'Very good overall', body: 'Looks just like the pictures. Would have liked slightly faster delivery, but happy.', days: 19 },
  { name: 'Rohit P.', rating: 5, title: 'Highly recommended', body: 'Bought this for my family and everyone loves it. Great value at this price.', days: 33 },
  { name: 'Sana M.', rating: 3, title: 'Decent', body: 'Does the job. Build quality is okay for the price.', days: 51 }
]
