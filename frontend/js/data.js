// ========== STORE DATA ==========
const STORE_PHONE_DISPLAY = '085550 86222';
const STORE_PHONE_TEL = '08555086222';
const STORE_WHATSAPP = '918555086222';
const STORE_ADDRESS = 'Poole Bomma, Mini Bypass Road, Venkatramapuram, Srinivasa Agraharam, Ramamurthy Nagar, Nellore, Andhra Pradesh 524001';

window.STORE_PHONE_DISPLAY = STORE_PHONE_DISPLAY;
window.STORE_PHONE_TEL = STORE_PHONE_TEL;
window.STORE_WHATSAPP = STORE_WHATSAPP;
window.STORE_ADDRESS = STORE_ADDRESS;

function whatsappUrl(phone, message = '') {
  const digits = String(phone || '').replace(/\D/g, '');
  const normalized = digits.length === 10 ? `91${digits}` : digits.replace(/^0/, '91');
  return `https://wa.me/${normalized}${message ? '?text=' + encodeURIComponent(message) : ''}`;
}

function storeWhatsappUrl(message = '') {
  return whatsappUrl(STORE_WHATSAPP, message);
}

function orderWhatsAppMessage(order, audience = 'store') {
  const itemsList = order.items.map(i => `• ${i.name} x${i.qty} = ₹${i.price * i.qty}`).join('\n');
  if (audience === 'customer') {
    return `Hello ${order.customer.name}, your Alekhya Sweets order is confirmed.\n\nOrder: ${order.orderId}\nItems:\n${itemsList}\n\nTotal: ₹${order.total}\nPayment: ${order.payment}\nDelivery: ${order.customer.address}\n\nFor help call ${STORE_PHONE_DISPLAY}.`;
  }
  return `NEW ORDER RECEIVED - ${order.orderId}
━━━━━━━━━━━━━━━━━━━━━
Customer: ${order.customer.name}
Phone / WhatsApp: ${order.customer.phone}
Email: ${order.customer.email}
Address: ${order.customer.address}
━━━━━━━━━━━━━━━━━━━━━
ITEMS ORDERED:
${itemsList}
━━━━━━━━━━━━━━━━━━━━━
Subtotal: ₹${order.subtotal}
Delivery: ${order.delivery === 0 ? 'FREE' : '₹' + order.delivery}
${order.discount > 0 ? 'Discount: -₹' + order.discount + '\n' : ''}Payment: ${order.payment}
TOTAL: ₹${order.total}
━━━━━━━━━━━━━━━━━━━━━
${order.date}
${order.note ? 'Note: ' + order.note : ''}`;
}

function orderEmailSubject(order) {
  return `Alekhya Sweets order ${order.orderId || ''}`.trim();
}

function orderEmailBody(order) {
  return `${orderWhatsAppMessage(order, 'customer')}\n\nShop Address:\n${STORE_ADDRESS}`;
}

function mailtoUrl(email, subject, body) {
  return `mailto:${encodeURIComponent(email || '')}?subject=${encodeURIComponent(subject || '')}&body=${encodeURIComponent(body || '')}`;
}

// ========== PRODUCTS DATA ==========
function productImg(file) {
  return `assets/products/${file}`;
}

const kajuKatliImg = productImg('kaju-katli.jpg');
const motichoorImg = productImg('motichoor-ladoo.png');
const bobbatluImg = productImg('bobbatlu.jpg');
const sunnundaluImg = productImg('sunnundalu.jpg');
const birthdayCakeImg = productImg('birthday-cake.jpg');
const mixtureImg = productImg('dal-mixture.jpg');
const mysorePakImg = productImg('mysore-pak.jpg');
const palaKovaImg = productImg('pala-kova.jpg');
const samosaImg = productImg('samosa.jpg');
const chikkiImg = productImg('peanut-chikki.jpg');
const giftImg = productImg('festival-gift-box.jpg');
const chipsImg = productImg('potato-chips.jpg');
const dryFruitLadooImg = productImg('dry-fruit-ladoo.jpg');
const plainCakeImg = productImg('plain-cake.jpg');
const jangriImg = productImg('jangri-imarti.jpg');
const gulabJamunImg = productImg('gulab-jamun.jpg');
const murukkuImg = productImg('murukku.jpg');
const iceCreamImg = productImg('ice-cream.svg');
const milkShakeImg = productImg('milk-shake.svg');
const coolDrinksImg = productImg('cool-drinks.svg');
const coolCakeImg = productImg('cool-cake.svg');
const dryFruitsImg = productImg('dry-fruits.svg');
const bakeryAssortmentImg = productImg('bakery-assortment.svg');

const shopCategories = [
  { id:'ghee', label:'Ghee Sweets', icon:'🍯', image:mysorePakImg },
  { id:'traditional', label:'Traditional', icon:'🪔', image:bobbatluImg },
  { id:'bakery', label:'Bakery Items', icon:'🥐', image:bakeryAssortmentImg },
  { id:'coolcake', label:'Cool Cakes', icon:'🎂', image:coolCakeImg },
  { id:'icecream', label:'Ice Creams', icon:'🍨', image:iceCreamImg },
  { id:'shakes', label:'Milk Shakes', icon:'🥤', image:milkShakeImg },
  { id:'drinks', label:'Cool Drinks', icon:'🧊', image:coolDrinksImg },
  { id:'dry', label:'Dry Fruits', icon:'🥜', image:dryFruitsImg },
  { id:'savory', label:'Savories', icon:'🥟', image:samosaImg },
  { id:'gift', label:'Gift Boxes', icon:'🎁', image:giftImg },
];

const products = [
  {id:1, name:'Kaju Katli', category:'ghee', image:kajuKatliImg, fallback:kajuKatliImg, desc:'Premium cashew fudge made with pure ghee and real silver varakh. A festival favourite!', price:320, oldPrice:380, rating:4.8, reviews:142, badge:'bestseller', featured:true, weight:'250g', ingredients:'Cashews, Sugar, Pure Ghee, Silver Varakh', shelf:'5 days'},
  {id:2, name:'Motichoor Ladoo', category:'ghee', image:motichoorImg, fallback:motichoorImg, desc:'Melt-in-mouth gram flour drops fried in pure ghee and bound with sugar syrup.', price:240, oldPrice:null, rating:4.7, reviews:98, badge:'bestseller', featured:true, weight:'500g', ingredients:'Gram Flour, Sugar, Pure Ghee, Cardamom', shelf:'4 days'},
  {id:3, name:'Bobbatlu (Puran Poli)', category:'traditional', image:bobbatluImg, fallback:bobbatluImg, desc:'Traditional Andhra sweet flatbread stuffed with lentil & jaggery filling. A true classic!', price:180, oldPrice:null, rating:4.9, reviews:203, badge:'bestseller', featured:true, weight:'6 pieces', ingredients:'Maida, Chana Dal, Jaggery, Ghee', shelf:'2 days'},
  {id:4, name:'Sunnundalu', category:'traditional', image:sunnundaluImg, fallback:sunnundaluImg, desc:'Classic urad dal and jaggery balls — protein-rich, crispy outside, soft inside.', price:160, oldPrice:null, rating:4.8, reviews:167, badge:'bestseller', featured:true, weight:'500g', ingredients:'Urad Dal, Jaggery, Pure Ghee, Cardamom', shelf:'7 days'},
  {id:5, name:'Birthday Cake', category:'bakery', image:birthdayCakeImg, fallback:birthdayCakeImg, desc:'Custom fresh-baked birthday cakes with your choice of flavour and design. Order 1 day in advance.', price:550, oldPrice:650, rating:4.6, reviews:85, badge:'new', featured:true, weight:'1 kg', ingredients:'Maida, Eggs, Butter, Sugar, Cream', shelf:'2 days'},
  {id:6, name:'Dal Mixture', category:'savory', image:mixtureImg, fallback:mixtureImg, desc:'Crunchy spiced dal mixture — the most famous Alekhya specialty! Perfect tea-time snack.', price:120, oldPrice:null, rating:4.9, reviews:312, badge:'bestseller', featured:true, weight:'250g', ingredients:'Chana Dal, Peanuts, Curry Leaves, Spices, Oil', shelf:'15 days'},
  {id:7, name:'Mysore Pak', category:'ghee', image:mysorePakImg, fallback:mysorePakImg, desc:'Melt-in-mouth gram flour sweet, loaded with pure ghee. Bengaluru\'s gift to sweets!', price:200, oldPrice:null, rating:4.7, reviews:119, badge:null, featured:true, weight:'250g', ingredients:'Gram Flour, Pure Ghee, Sugar', shelf:'5 days'},
  {id:8, name:'Pala Kova', category:'ghee', image:palaKovaImg, fallback:palaKovaImg, desc:'Rich condensed milk fudge cooked slowly in pure ghee — soft, sweet and aromatic.', price:260, oldPrice:null, rating:4.7, reviews:93, badge:null, featured:false, weight:'250g', ingredients:'Full Cream Milk, Sugar, Pure Ghee, Cardamom', shelf:'4 days'},
  {id:9, name:'Samosa (Pack of 6)', category:'savory', image:samosaImg, fallback:samosaImg, desc:'Crispy golden samosas with spiced potato filling. Made fresh every morning!', price:90, oldPrice:null, rating:4.5, reviews:76, badge:null, featured:false, weight:'6 pcs', ingredients:'Maida, Potatoes, Peas, Spices, Oil', shelf:'1 day'},
  {id:10, name:'Peanut Chikki', category:'dry', image:chikkiImg, fallback:chikkiImg, desc:'Crunchy peanut brittle sweetened with jaggery. A classic Indian energy snack!', price:100, oldPrice:null, rating:4.6, reviews:88, badge:null, featured:false, weight:'250g', ingredients:'Peanuts, Jaggery, Cardamom', shelf:'15 days'},
  {id:11, name:'Festival Gift Box', category:'gift', image:giftImg, fallback:giftImg, desc:'Assorted premium sweets gift box — perfect for Diwali, Ugadi, weddings and all festivals.', price:750, oldPrice:900, rating:4.8, reviews:142, badge:'sale', featured:true, weight:'1 kg box', ingredients:'Assorted Sweets & Savories', shelf:'5 days'},
  {id:12, name:'Potato Chips', category:'savory', image:chipsImg, fallback:chipsImg, desc:'Crispy thin-sliced homestyle potato chips — light, addictive and made fresh daily.', price:80, oldPrice:null, rating:4.5, reviews:67, badge:'new', featured:false, weight:'200g', ingredients:'Potatoes, Sunflower Oil, Salt, Spices', shelf:'7 days'},
  {id:13, name:'Dry Fruit Ladoo', category:'dry', image:dryFruitLadooImg, fallback:dryFruitLadooImg, desc:'Wholesome mix of cashews, almonds, pistachios and raisins bound with pure ghee.', price:380, oldPrice:420, rating:4.8, reviews:108, badge:'new', featured:false, weight:'500g', ingredients:'Cashews, Almonds, Raisins, Ghee, Dates', shelf:'10 days'},
  {id:14, name:'Plain Cake', category:'bakery', image:plainCakeImg, fallback:plainCakeImg, desc:'Soft, moist plain sponge cake — great for any occasion. Light and delicious every time.', price:280, oldPrice:320, rating:4.4, reviews:54, badge:'sale', featured:false, weight:'500g', ingredients:'Maida, Eggs, Butter, Vanilla, Sugar', shelf:'3 days'},
  {id:15, name:'Jangri (Imarti)', category:'traditional', image:jangriImg, fallback:jangriImg, desc:'Beautiful spiralled urad dal fritters soaked in saffron sugar syrup. Festive favourite!', price:220, oldPrice:null, rating:4.6, reviews:87, badge:null, featured:false, weight:'500g', ingredients:'Urad Dal, Sugar, Saffron, Cardamom, Oil', shelf:'2 days'},
  {id:16, name:'Gulab Jamun', category:'ghee', image:gulabJamunImg, fallback:gulabJamunImg, desc:'Soft, melt-in-mouth milk solid balls soaked in rose-cardamom sugar syrup. An all-time favourite!', price:140, oldPrice:null, rating:4.8, reviews:198, badge:'bestseller', featured:false, weight:'12 pieces', ingredients:'Khoya, Maida, Sugar, Rose Water, Cardamom', shelf:'3 days'},
  {id:17, name:'Chakli (Murukku)', category:'savory', image:murukkuImg, fallback:murukkuImg, desc:'Crispy spiral-shaped savoury snack made with rice flour and spices. Irresistibly crunchy!', price:110, oldPrice:null, rating:4.5, reviews:64, badge:null, featured:false, weight:'200g', ingredients:'Rice Flour, Urad Dal, Sesame Seeds, Cumin, Oil', shelf:'15 days'},
  {id:18, name:'Cashew Gift Box', category:'gift', image:giftImg, fallback:giftImg, desc:'Premium cashew sweets assortment in an elegant gift box. Perfect for corporate gifting.', price:950, oldPrice:1100, rating:4.9, reviews:76, badge:'new', featured:false, weight:'1.5 kg box', ingredients:'Cashew Varieties, Premium Gift Box', shelf:'7 days'},
  {id:19, name:'Vanilla Ice Cream Cup', category:'icecream', image:iceCreamImg, fallback:iceCreamImg, desc:'Classic vanilla ice cream cup, chilled and creamy for a quick cool treat.', price:70, oldPrice:null, rating:4.5, reviews:52, badge:'new', featured:true, weight:'100 ml', ingredients:'Milk, Cream, Sugar, Vanilla Flavour', shelf:'Serve chilled'},
  {id:20, name:'Chocolate Ice Cream Cup', category:'icecream', image:iceCreamImg, fallback:iceCreamImg, desc:'Smooth chocolate ice cream with a rich cocoa taste and creamy finish.', price:90, oldPrice:null, rating:4.6, reviews:68, badge:null, featured:false, weight:'100 ml', ingredients:'Milk, Cream, Sugar, Cocoa', shelf:'Serve chilled'},
  {id:21, name:'Butterscotch Ice Cream', category:'icecream', image:iceCreamImg, fallback:iceCreamImg, desc:'Butterscotch ice cream with crunchy caramel bites and a mellow buttery flavour.', price:95, oldPrice:null, rating:4.6, reviews:61, badge:null, featured:false, weight:'100 ml', ingredients:'Milk, Cream, Sugar, Butterscotch Crunch', shelf:'Serve chilled'},
  {id:22, name:'Strawberry Ice Cream', category:'icecream', image:iceCreamImg, fallback:iceCreamImg, desc:'Pretty pink strawberry ice cream with a fruity, refreshing taste.', price:90, oldPrice:null, rating:4.4, reviews:44, badge:null, featured:false, weight:'100 ml', ingredients:'Milk, Cream, Sugar, Strawberry Flavour', shelf:'Serve chilled'},
  {id:23, name:'Mango Kulfi', category:'icecream', image:iceCreamImg, fallback:iceCreamImg, desc:'Dense, chilled mango kulfi with a traditional Indian dessert taste.', price:80, oldPrice:null, rating:4.7, reviews:91, badge:'bestseller', featured:true, weight:'1 piece', ingredients:'Milk Solids, Mango, Sugar, Cardamom', shelf:'Serve chilled'},
  {id:24, name:'Cassata Ice Cream Slice', category:'icecream', image:iceCreamImg, fallback:iceCreamImg, desc:'Layered cassata ice cream slice with sponge, nuts and colourful ice cream.', price:120, oldPrice:null, rating:4.6, reviews:57, badge:null, featured:false, weight:'1 slice', ingredients:'Ice Cream, Sponge Cake, Nuts, Sugar', shelf:'Serve chilled'},
  {id:25, name:'Premium Cashews', category:'dry', image:dryFruitsImg, fallback:dryFruitsImg, desc:'Whole premium cashews selected for freshness, crunch and rich taste.', price:320, oldPrice:null, rating:4.7, reviews:73, badge:null, featured:false, weight:'250g', ingredients:'Cashews', shelf:'30 days'},
  {id:26, name:'California Almonds', category:'dry', image:dryFruitsImg, fallback:dryFruitsImg, desc:'Crunchy almonds for gifting, snacking and daily nutrition.', price:280, oldPrice:null, rating:4.6, reviews:64, badge:null, featured:false, weight:'250g', ingredients:'Almonds', shelf:'30 days'},
  {id:27, name:'Pistachios', category:'dry', image:dryFruitsImg, fallback:dryFruitsImg, desc:'Roasted pistachios with a clean nutty flavour and bright festive appeal.', price:420, oldPrice:null, rating:4.7, reviews:59, badge:null, featured:false, weight:'250g', ingredients:'Pistachios, Salt', shelf:'30 days'},
  {id:28, name:'Golden Raisins', category:'dry', image:dryFruitsImg, fallback:dryFruitsImg, desc:'Soft golden raisins for sweets, desserts, snacks and gift trays.', price:160, oldPrice:null, rating:4.5, reviews:41, badge:null, featured:false, weight:'250g', ingredients:'Raisins', shelf:'30 days'},
  {id:29, name:'Mixed Dry Fruits', category:'dry', image:dryFruitsImg, fallback:dryFruitsImg, desc:'Balanced mix of cashews, almonds, pistachios and raisins in one pack.', price:520, oldPrice:null, rating:4.8, reviews:112, badge:'bestseller', featured:true, weight:'500g', ingredients:'Cashews, Almonds, Pistachios, Raisins', shelf:'30 days'},
  {id:30, name:'Dry Fruit Gift Tray', category:'dry', image:dryFruitsImg, fallback:dryFruitsImg, desc:'Premium dry fruit tray packed neatly for festivals, weddings and gifting.', price:680, oldPrice:780, rating:4.8, reviews:86, badge:'sale', featured:false, weight:'750g tray', ingredients:'Assorted Dry Fruits', shelf:'30 days'},
  {id:31, name:'Badam Milk Shake', category:'shakes', image:milkShakeImg, fallback:milkShakeImg, desc:'Chilled badam milk shake with almond flavour and a smooth creamy body.', price:110, oldPrice:null, rating:4.7, reviews:95, badge:'bestseller', featured:true, weight:'300 ml', ingredients:'Milk, Badam, Sugar, Cardamom', shelf:'Same day'},
  {id:32, name:'Chocolate Milk Shake', category:'shakes', image:milkShakeImg, fallback:milkShakeImg, desc:'Thick chocolate milk shake for a cold, sweet bakery-style treat.', price:120, oldPrice:null, rating:4.6, reviews:78, badge:null, featured:false, weight:'300 ml', ingredients:'Milk, Cocoa, Sugar, Ice Cream', shelf:'Same day'},
  {id:33, name:'Mango Milk Shake', category:'shakes', image:milkShakeImg, fallback:milkShakeImg, desc:'Seasonal mango milk shake blended rich, cold and fruity.', price:120, oldPrice:null, rating:4.6, reviews:66, badge:null, featured:false, weight:'300 ml', ingredients:'Milk, Mango, Sugar, Ice Cream', shelf:'Same day'},
  {id:34, name:'Strawberry Milk Shake', category:'shakes', image:milkShakeImg, fallback:milkShakeImg, desc:'Sweet strawberry milk shake with a bright, chilled berry flavour.', price:120, oldPrice:null, rating:4.5, reviews:49, badge:null, featured:false, weight:'300 ml', ingredients:'Milk, Strawberry Flavour, Sugar, Ice Cream', shelf:'Same day'},
  {id:35, name:'Rose Milk', category:'shakes', image:milkShakeImg, fallback:milkShakeImg, desc:'Refreshing rose milk served cold with a classic bakery counter taste.', price:80, oldPrice:null, rating:4.5, reviews:58, badge:null, featured:false, weight:'250 ml', ingredients:'Milk, Rose Syrup, Sugar', shelf:'Same day'},
  {id:36, name:'Cold Coffee', category:'shakes', image:milkShakeImg, fallback:milkShakeImg, desc:'Chilled coffee blended with milk and ice cream for a smooth finish.', price:130, oldPrice:null, rating:4.7, reviews:84, badge:'new', featured:false, weight:'300 ml', ingredients:'Milk, Coffee, Sugar, Ice Cream', shelf:'Same day'},
  {id:37, name:'Fresh Lime Soda', category:'drinks', image:coolDrinksImg, fallback:coolDrinksImg, desc:'Sparkling lime soda served sweet, salt or mixed for instant refreshment.', price:60, oldPrice:null, rating:4.4, reviews:38, badge:null, featured:false, weight:'250 ml', ingredients:'Lime, Soda, Sugar, Salt', shelf:'Same day'},
  {id:38, name:'Sweet Lassi', category:'drinks', image:coolDrinksImg, fallback:coolDrinksImg, desc:'Thick and cooling sweet lassi made with fresh curd.', price:80, oldPrice:null, rating:4.6, reviews:72, badge:null, featured:false, weight:'300 ml', ingredients:'Curd, Sugar, Cardamom', shelf:'Same day'},
  {id:39, name:'Masala Buttermilk', category:'drinks', image:coolDrinksImg, fallback:coolDrinksImg, desc:'Light buttermilk with roasted cumin, curry leaves and mild spices.', price:50, oldPrice:null, rating:4.4, reviews:35, badge:null, featured:false, weight:'250 ml', ingredients:'Curd, Water, Cumin, Spices', shelf:'Same day'},
  {id:40, name:'Soft Drink Bottle', category:'drinks', image:coolDrinksImg, fallback:coolDrinksImg, desc:'Cold soft drink bottle for parties, snacks and bakery orders.', price:45, oldPrice:null, rating:4.3, reviews:29, badge:null, featured:false, weight:'250 ml', ingredients:'Carbonated Beverage', shelf:'Best chilled'},
  {id:41, name:'Mineral Water', category:'drinks', image:coolDrinksImg, fallback:coolDrinksImg, desc:'Sealed drinking water bottle for takeaway and delivery orders.', price:25, oldPrice:null, rating:4.4, reviews:22, badge:null, featured:false, weight:'500 ml', ingredients:'Packaged Drinking Water', shelf:'Best chilled'},
  {id:42, name:'Lemon Iced Tea', category:'drinks', image:coolDrinksImg, fallback:coolDrinksImg, desc:'Cold lemon iced tea with a light tea flavour and citrus finish.', price:80, oldPrice:null, rating:4.5, reviews:33, badge:'new', featured:false, weight:'300 ml', ingredients:'Tea, Lemon, Sugar, Ice', shelf:'Same day'},
  {id:43, name:'Black Forest Cool Cake', category:'coolcake', image:coolCakeImg, fallback:coolCakeImg, desc:'Chilled black forest cake with chocolate sponge, cream and cherry topping.', price:650, oldPrice:null, rating:4.8, reviews:118, badge:'bestseller', featured:true, weight:'1 kg', ingredients:'Chocolate Sponge, Cream, Cherry, Sugar', shelf:'2 days'},
  {id:44, name:'Chocolate Truffle Cool Cake', category:'coolcake', image:coolCakeImg, fallback:coolCakeImg, desc:'Rich cold chocolate truffle cake with smooth ganache layers.', price:720, oldPrice:820, rating:4.8, reviews:103, badge:'sale', featured:false, weight:'1 kg', ingredients:'Chocolate Sponge, Ganache, Cream, Sugar', shelf:'2 days'},
  {id:45, name:'Butterscotch Cool Cake', category:'coolcake', image:coolCakeImg, fallback:coolCakeImg, desc:'Soft chilled butterscotch cake with cream and caramel crunch.', price:680, oldPrice:null, rating:4.7, reviews:89, badge:null, featured:false, weight:'1 kg', ingredients:'Sponge Cake, Cream, Butterscotch Crunch, Sugar', shelf:'2 days'},
  {id:46, name:'Pineapple Cool Cake', category:'coolcake', image:coolCakeImg, fallback:coolCakeImg, desc:'Light pineapple cool cake with fresh cream and fruit flavour.', price:620, oldPrice:null, rating:4.6, reviews:77, badge:null, featured:false, weight:'1 kg', ingredients:'Sponge Cake, Cream, Pineapple, Sugar', shelf:'2 days'},
  {id:47, name:'Fresh Fruit Cool Cake', category:'coolcake', image:coolCakeImg, fallback:coolCakeImg, desc:'Colourful chilled fruit cake topped with fresh fruit and cream.', price:780, oldPrice:null, rating:4.8, reviews:92, badge:'new', featured:false, weight:'1 kg', ingredients:'Sponge Cake, Cream, Seasonal Fruits, Sugar', shelf:'2 days'},
  {id:48, name:'Red Velvet Pastry', category:'coolcake', image:coolCakeImg, fallback:coolCakeImg, desc:'Single-serve red velvet pastry with cool cream cheese style frosting.', price:120, oldPrice:null, rating:4.6, reviews:56, badge:null, featured:false, weight:'1 piece', ingredients:'Red Velvet Sponge, Cream, Sugar', shelf:'2 days'},
  {id:49, name:'Veg Puff', category:'bakery', image:bakeryAssortmentImg, fallback:bakeryAssortmentImg, desc:'Flaky bakery puff filled with mildly spiced vegetable stuffing.', price:35, oldPrice:null, rating:4.5, reviews:83, badge:null, featured:false, weight:'1 piece', ingredients:'Puff Pastry, Vegetables, Spices', shelf:'1 day'},
  {id:50, name:'Egg Puff', category:'bakery', image:bakeryAssortmentImg, fallback:bakeryAssortmentImg, desc:'Crisp egg puff with layered pastry and savoury masala.', price:45, oldPrice:null, rating:4.5, reviews:71, badge:null, featured:false, weight:'1 piece', ingredients:'Puff Pastry, Egg, Onion, Spices', shelf:'1 day'},
  {id:51, name:'Paneer Puff', category:'bakery', image:bakeryAssortmentImg, fallback:bakeryAssortmentImg, desc:'Paneer puff packed with soft paneer filling and bakery-style spice.', price:55, oldPrice:null, rating:4.6, reviews:64, badge:'new', featured:false, weight:'1 piece', ingredients:'Puff Pastry, Paneer, Onion, Spices', shelf:'1 day'},
  {id:52, name:'Cream Bun', category:'bakery', image:bakeryAssortmentImg, fallback:bakeryAssortmentImg, desc:'Soft bun filled with sweet cream - a classic bakery favourite.', price:45, oldPrice:null, rating:4.5, reviews:66, badge:null, featured:false, weight:'1 piece', ingredients:'Bun, Sweet Cream, Sugar', shelf:'1 day'},
  {id:53, name:'Milk Bread', category:'bakery', image:bakeryAssortmentImg, fallback:bakeryAssortmentImg, desc:'Fresh milk bread loaf baked soft for breakfast, sandwiches and toast.', price:60, oldPrice:null, rating:4.4, reviews:42, badge:null, featured:false, weight:'400g loaf', ingredients:'Flour, Milk, Yeast, Sugar, Salt', shelf:'2 days'},
  {id:54, name:'Jeera Cookies', category:'bakery', image:bakeryAssortmentImg, fallback:bakeryAssortmentImg, desc:'Crisp cumin cookies with a light salty-sweet bakery taste.', price:90, oldPrice:null, rating:4.5, reviews:58, badge:null, featured:false, weight:'200g', ingredients:'Flour, Butter, Sugar, Jeera', shelf:'15 days'},
  {id:55, name:'Osmania Biscuits', category:'bakery', image:bakeryAssortmentImg, fallback:bakeryAssortmentImg, desc:'Tea-time Osmania biscuits with a crumbly texture and mild sweetness.', price:100, oldPrice:null, rating:4.6, reviews:74, badge:null, featured:false, weight:'250g', ingredients:'Flour, Butter, Sugar, Milk', shelf:'15 days'},
  {id:56, name:'Rusk Pack', category:'bakery', image:bakeryAssortmentImg, fallback:bakeryAssortmentImg, desc:'Crunchy bakery rusk pack perfect with tea, coffee or milk.', price:80, oldPrice:null, rating:4.4, reviews:37, badge:null, featured:false, weight:'250g', ingredients:'Flour, Sugar, Yeast, Butter', shelf:'20 days'},
  {id:57, name:'Chocolate Cupcake', category:'bakery', image:bakeryAssortmentImg, fallback:bakeryAssortmentImg, desc:'Mini chocolate cupcake with soft sponge and creamy topping.', price:85, oldPrice:null, rating:4.6, reviews:48, badge:'new', featured:false, weight:'1 piece', ingredients:'Flour, Cocoa, Sugar, Butter, Cream', shelf:'2 days'},
  {id:58, name:'Fruit Bread', category:'bakery', image:bakeryAssortmentImg, fallback:bakeryAssortmentImg, desc:'Soft fruit bread loaded with tutti frutti and bakery sweetness.', price:95, oldPrice:null, rating:4.5, reviews:39, badge:null, featured:false, weight:'350g loaf', ingredients:'Flour, Yeast, Sugar, Tutti Frutti', shelf:'3 days'},
];

// ========== CART ==========
function getCart(){ return JSON.parse(localStorage.getItem('alekhya_cart')||'[]'); }
function saveCart(cart){ localStorage.setItem('alekhya_cart',JSON.stringify(cart)); }
function getWishlist(){ return JSON.parse(localStorage.getItem('alekhya_wish')||'[]'); }
function saveWishlist(w){ localStorage.setItem('alekhya_wish',JSON.stringify(w)); }
function getUser(){ return JSON.parse(localStorage.getItem('alekhya_user')||'null'); }

function addToCart(id, qty=1){
  let cart = getCart();
  const p = products.find(x=>x.id===id);
  if(!p) return;
  const ex = cart.find(x=>x.id===id);
  if(ex) ex.qty = (ex.qty||1) + qty;
  else cart.push({id:p.id, name:p.name, price:p.price, image:p.image, fallback:p.fallback, qty:qty, weight:p.weight});
  saveCart(cart);
  updateHeaderCounts();
  showNotif(`🛒 ${p.name} added to cart!`);
}

function toggleWishlist(id){
  let w = getWishlist();
  const p = products.find(x=>x.id===id);
  if(!p) return;
  const idx = w.findIndex(x=>x.id===id);
  if(idx>=0){ w.splice(idx,1); showNotif(`💔 Removed from wishlist`); }
  else { w.push({id:p.id}); showNotif(`❤️ Added to wishlist!`); }
  saveWishlist(w);
  updateHeaderCounts();
  return idx < 0;
}

function isWishlisted(id){ return getWishlist().some(x=>x.id===id); }

function updateHeaderCounts(){
  const cart = getCart();
  const wish = getWishlist();
  const cc = document.getElementById('cartCount');
  const wc = document.getElementById('wishCount');
  const ub = document.getElementById('userBtn');
  if(cc) cc.textContent = cart.reduce((s,i)=>s+(i.qty||1),0);
  if(wc) wc.textContent = wish.length;
  const user = getUser();
  if(ub && user) ub.textContent = user.name ? user.name[0].toUpperCase() : '👤';
}

// ========== PRODUCT CARD HTML ==========
function productCard(p){
  const wished = isWishlisted(p.id);
  const badgeHtml = p.badge ? `<div class="prod-badge badge-${p.badge==='bestseller'?'gold':p.badge==='new'?'green':'red'}">${p.badge==='bestseller'?'⭐ Bestseller':p.badge==='new'?'✨ New':'🏷️ Sale'}</div>` : '';
  const oldPriceHtml = p.oldPrice ? `<span class="price-old">₹${p.oldPrice}</span>` : '';
  const discount = p.oldPrice ? `<span class="discount-pct">-${Math.round((1-p.price/p.oldPrice)*100)}%</span>` : '';
  return `<div class="product-card" onclick="window.location='product.html?id=${p.id}'">
    <div class="prod-img-wrap">
      ${badgeHtml}
      <img src="${p.image}" alt="${p.name}" onerror="this.src='${p.fallback}'" loading="lazy">
      <button class="wish-btn ${wished?'wished':''}" onclick="event.stopPropagation();handleWish(this,${p.id})" title="Wishlist">♡</button>
    </div>
    <div class="prod-body">
      <div class="prod-cat">${catLabel(p.category)}</div>
      <div class="prod-name">${p.name}</div>
      <div class="prod-weight">${p.weight}</div>
      <div class="prod-rating">
        <span class="stars">${'★'.repeat(Math.floor(p.rating))}${p.rating%1>=.5?'½':''}</span>
        <span class="rating-num">${p.rating} (${p.reviews})</span>
      </div>
      <div class="prod-footer">
        <div class="price-wrap"><span class="price">₹${p.price}</span>${oldPriceHtml}${discount}</div>
        <button class="add-btn" onclick="event.stopPropagation();addToCart(${p.id})">+ Add</button>
      </div>
    </div>
  </div>`;
}

function catLabel(c){
  const cat = shopCategories.find(x => x.id === c);
  return cat ? cat.label : c;
}

function categoryCount(catId) {
  return products.filter(p => p.category === catId).length;
}

function renderCategoryCards(containerId) {
  const grid = document.getElementById(containerId);
  if (!grid) return;
  grid.innerHTML = shopCategories.map(cat => `
    <a href="products.html?cat=${cat.id}" class="cat-card">
      <img src="${cat.image}" alt="${cat.label}">
      <div class="cat-overlay"><span class="cat-icon">${cat.icon}</span><div class="cat-name">${cat.label}</div><div class="cat-count">${categoryCount(cat.id)} Items</div></div>
    </a>`).join('');
}

function renderCategoryFilters(containerId) {
  const wrap = document.getElementById(containerId);
  if (!wrap) return;
  wrap.innerHTML = [
    `<label class="filter-option"><input type="radio" name="cat" value="all" checked onchange="applyFilters()"><span>All Items</span></label>`,
    ...shopCategories.map(cat => `<label class="filter-option"><input type="radio" name="cat" value="${cat.id}" onchange="applyFilters()"><span>${cat.label} (${categoryCount(cat.id)})</span></label>`)
  ].join('');
}

function handleWish(btn, id){
  const added = toggleWishlist(id);
  btn.classList.toggle('wished', added);
  btn.textContent = added ? '♥' : '♡';
}

// ========== SEARCH ==========
function searchProducts(q){
  const dd = document.getElementById('searchDropdown');
  if(!dd) return;
  if(!q || q.length < 2){ dd.style.display='none'; return; }
  const term = q.toLowerCase();
  const results = products.filter(p=>p.name.toLowerCase().includes(term)||p.desc.toLowerCase().includes(term)||catLabel(p.category).toLowerCase().includes(term)).slice(0,6);
  if(!results.length){ dd.style.display='none'; return; }
  dd.innerHTML = results.map(p=>`<a href="product.html?id=${p.id}" class="search-item"><img src="${p.image}" onerror="this.src='${p.fallback}'" alt="${p.name}"><div><strong>${p.name}</strong><span>₹${p.price}</span></div></a>`).join('');
  dd.style.display='block';
}

document.addEventListener('click', e=>{
  const dd = document.getElementById('searchDropdown');
  if(dd && !e.target.closest('.search-wrap')) dd.style.display='none';
});

// ========== NOTIF ==========
function showNotif(msg, type='success'){
  const n = document.getElementById('notif');
  if(!n) return;
  n.textContent = msg;
  n.className = `notif show ${type}`;
  setTimeout(()=>n.className='notif', 3000);
}

// ========== MOBILE MENU ==========
function toggleMobileMenu(){
  document.getElementById('mobileNav').classList.toggle('open');
}

// ========== PROMO CODE ==========
const PROMO_CODES = { 'ALEKHYA15': 15, 'WELCOME10': 10, 'SWEET20': 20 };
function applyPromo(code, subtotal){
  const pct = PROMO_CODES[code.toUpperCase()];
  if(!pct) return {valid:false, discount:0, msg:'Invalid promo code'};
  if(subtotal < 800 && pct === 15) return {valid:false, discount:0, msg:'Minimum order ₹800 for ALEKHYA15'};
  const discount = Math.round(subtotal * pct / 100);
  return {valid:true, discount, msg:`${pct}% discount applied! You save ₹${discount}`};
}
