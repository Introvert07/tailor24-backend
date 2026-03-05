const mongoose = require('mongoose');
const dotenv = require('dotenv');

// Load Models
const Product = require('./models/Product');
const Fabric = require('./models/Fabric');
const Showroom = require('./models/Showroom');

dotenv.config();

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('🚀 MongoDB Connected: Seeding Large Dataset...'))
    .catch(err => {
        console.error('❌ Connection Error:', err.message);
        process.exit(1);
    });

const products = [
    // --- WOMENSWEAR (20 Items) ---
    { name: "Designer Blouse", category: "Womenswear", basePrice: 1200, image: "https://images.tailor24.com/women/blouse-1.jpg", customizationOptions: { necklines: ["V-Neck", "Round"], sleeves: ["Full", "Puff"], backs: ["Deep Cut"] } },
    { name: "Anarkali Kurti", category: "Womenswear", basePrice: 2500, image: "https://images.tailor24.com/women/anarkali-1.jpg", customizationOptions: { necklines: ["Mandarin"], sleeves: ["Bell"], backs: ["Dori"] } },
    { name: "Evening Gown", category: "Womenswear", basePrice: 4500, image: "https://images.tailor24.com/women/gown-1.jpg", customizationOptions: { necklines: ["Off-Shoulder"], sleeves: ["Cape"], backs: ["Corset"] } },
    { name: "Banarasi Saree Blouse", category: "Womenswear", basePrice: 1500, image: "https://images.tailor24.com/women/blouse-2.jpg", customizationOptions: { necklines: ["Sweetheart"], sleeves: ["Elbow Length"], backs: ["Buttoned"] } },
    { name: "Palazzo Suit Set", category: "Womenswear", basePrice: 3200, image: "https://images.tailor24.com/women/suit-1.jpg", customizationOptions: { necklines: ["U-Neck"], sleeves: ["Sleeveless"], backs: ["Standard"] } },
    { name: "Chiffon Kaftan", category: "Womenswear", basePrice: 2100, image: "https://images.tailor24.com/women/kaftan-1.jpg", customizationOptions: { necklines: ["V-Neck"], sleeves: ["Batwing"], backs: ["Plain"] } },
    { name: "Patiala Salwar", category: "Womenswear", basePrice: 1800, image: "https://images.tailor24.com/women/salwar-1.jpg", customizationOptions: { necklines: ["Round"], sleeves: ["Short"], backs: ["Keyhole"] } },
    { name: "Lehenga Choli", category: "Womenswear", basePrice: 9500, image: "https://images.tailor24.com/women/lehenga-1.jpg", customizationOptions: { necklines: ["Queen Anne"], sleeves: ["Half"], backs: ["Sheer"] } },
    { name: "Office Blazer", category: "Womenswear", basePrice: 3800, image: "https://images.tailor24.com/women/blazer-1.jpg", customizationOptions: { necklines: ["Lapel"], sleeves: ["Full"], backs: ["Slit"] } },
    { name: "A-Line Skirt", category: "Womenswear", basePrice: 1400, image: "https://images.tailor24.com/women/skirt-1.jpg", customizationOptions: { necklines: ["N/A"], sleeves: ["N/A"], backs: ["Zipper"] } },
    { name: "Sharara Set", category: "Womenswear", basePrice: 4200, image: "https://images.tailor24.com/women/sharara-1.jpg", customizationOptions: { necklines: ["Boat Neck"], sleeves: ["3/4 Sleeve"], backs: ["Draped"] } },
    { name: "Wrap Dress", category: "Womenswear", basePrice: 2800, image: "https://images.tailor24.com/women/dress-1.jpg", customizationOptions: { necklines: ["Surplice"], sleeves: ["Flutter"], backs: ["Tied"] } },
    { name: "Peplum Top", category: "Womenswear", basePrice: 1100, image: "https://images.tailor24.com/women/top-1.jpg", customizationOptions: { necklines: ["Square"], sleeves: ["Petal"], backs: ["Smocked"] } },
    { name: "Silk Tunic", category: "Womenswear", basePrice: 2300, image: "https://images.tailor24.com/women/tunic-1.jpg", customizationOptions: { necklines: ["Cowl"], sleeves: ["Cuffed"], backs: ["Pleated"] } },
    { name: "Maxi Skirt", category: "Womenswear", basePrice: 1900, image: "https://images.tailor24.com/women/skirt-2.jpg", customizationOptions: { necklines: ["N/A"], sleeves: ["N/A"], backs: ["Elastic"] } },
    { name: "Crop Top", category: "Womenswear", basePrice: 900, image: "https://images.tailor24.com/women/top-2.jpg", customizationOptions: { necklines: ["Halter"], sleeves: ["None"], backs: ["Criss-cross"] } },
    { name: "Velvet Kurta", category: "Womenswear", basePrice: 3500, image: "https://images.tailor24.com/women/kurta-2.jpg", customizationOptions: { necklines: ["High Neck"], sleeves: ["Full"], backs: ["Embroidered"] } },
    { name: "Denim Jacket Custom", category: "Womenswear", basePrice: 2600, image: "https://images.tailor24.com/women/jacket-1.jpg", customizationOptions: { necklines: ["Collar"], sleeves: ["Full"], backs: ["Patched"] } },
    { name: "Georgette Saree", category: "Womenswear", basePrice: 5000, image: "https://images.tailor24.com/women/saree-1.jpg", customizationOptions: { necklines: ["N/A"], sleeves: ["N/A"], backs: ["Border Work"] } },
    { name: "Formal Trouser", category: "Womenswear", basePrice: 1600, image: "https://images.tailor24.com/women/pant-1.jpg", customizationOptions: { necklines: ["N/A"], sleeves: ["N/A"], backs: ["Pocket Style"] } },

    // --- MENSWEAR (20 Items) ---
    { name: "Formal Nehru Jacket", category: "Menswear", basePrice: 3500, image: "https://images.tailor24.com/men/nehru-1.jpg", customizationOptions: { necklines: ["Chinese Collar"], sleeves: ["Sleeveless"], backs: ["Plain"] } },
    { name: "Classic Kurta", category: "Menswear", basePrice: 1800, image: "https://images.tailor24.com/men/kurta-1.jpg", customizationOptions: { necklines: ["Collared"], sleeves: ["Full"], backs: ["Standard"] } },
    { name: "Wedding Sherwani", category: "Menswear", basePrice: 8500, image: "https://images.tailor24.com/men/sherwani-1.jpg", customizationOptions: { necklines: ["Royal"], sleeves: ["Full"], backs: ["Embroidered"] } },
    { name: "Slim Fit Shirt", category: "Menswear", basePrice: 1400, image: "https://images.tailor24.com/men/shirt-1.jpg", customizationOptions: { necklines: ["Spread Collar"], sleeves: ["Full"], backs: ["Darts"] } },
    { name: "Tuxedo Suit", category: "Menswear", basePrice: 12000, image: "https://images.tailor24.com/men/suit-1.jpg", customizationOptions: { necklines: ["Shawl Lapel"], sleeves: ["Full"], backs: ["Double Vent"] } },
    { name: "Bandhgala Jacket", category: "Menswear", basePrice: 5500, image: "https://images.tailor24.com/men/bandhgala-1.jpg", customizationOptions: { necklines: ["Closed"], sleeves: ["Full"], backs: ["Structured"] } },
    { name: "Linen Trousers", category: "Menswear", basePrice: 2200, image: "https://images.tailor24.com/men/pant-1.jpg", customizationOptions: { necklines: ["N/A"], sleeves: ["N/A"], backs: ["Welt Pocket"] } },
    { name: "Short Kurta", category: "Menswear", basePrice: 1200, image: "https://images.tailor24.com/men/kurta-2.jpg", customizationOptions: { necklines: ["V-Cut"], sleeves: ["Short"], backs: ["Standard"] } },
    { name: "Pathani Suit", category: "Menswear", basePrice: 3800, image: "https://images.tailor24.com/men/pathani-1.jpg", customizationOptions: { necklines: ["Classic"], sleeves: ["Cuffed"], backs: ["Box Pleat"] } },
    { name: "Safari Suit", category: "Menswear", basePrice: 4500, image: "https://images.tailor24.com/men/safari-1.jpg", customizationOptions: { necklines: ["Shirt Collar"], sleeves: ["Half"], backs: ["Plain"] } },
    { name: "Denim Shirt", category: "Menswear", basePrice: 1700, image: "https://images.tailor24.com/men/shirt-2.jpg", customizationOptions: { necklines: ["Button Down"], sleeves: ["Roll-up"], backs: ["Yoke"] } },
    { name: "Double Breasted Blazer", category: "Menswear", basePrice: 6500, image: "https://images.tailor24.com/men/blazer-1.jpg", customizationOptions: { necklines: ["Peak Lapel"], sleeves: ["Full"], backs: ["Side Vents"] } },
    { name: "Chinos", category: "Menswear", basePrice: 1900, image: "https://images.tailor24.com/men/pant-2.jpg", customizationOptions: { necklines: ["N/A"], sleeves: ["N/A"], backs: ["Flap Pocket"] } },
    { name: "Printed Party Shirt", category: "Menswear", basePrice: 1600, image: "https://images.tailor24.com/men/shirt-3.jpg", customizationOptions: { necklines: ["Cuban Collar"], sleeves: ["Short"], backs: ["Straight"] } },
    { name: "Formal Waistcoat", category: "Menswear", basePrice: 2200, image: "https://images.tailor24.com/men/vest-1.jpg", customizationOptions: { necklines: ["V-Shape"], sleeves: ["None"], backs: ["Adjustable Strap"] } },
    { name: "Dhoti Kurta Set", category: "Menswear", basePrice: 3400, image: "https://images.tailor24.com/men/dhoti-1.jpg", customizationOptions: { necklines: ["Mandarin"], sleeves: ["Full"], backs: ["Traditional"] } },
    { name: "Overcoat", category: "Menswear", basePrice: 7500, image: "https://images.tailor24.com/men/coat-1.jpg", customizationOptions: { necklines: ["Notch"], sleeves: ["Extra Long"], backs: ["Center Vent"] } },
    { name: "Cargo Pants", category: "Menswear", basePrice: 2100, image: "https://images.tailor24.com/men/pant-3.jpg", customizationOptions: { necklines: ["N/A"], sleeves: ["N/A"], backs: ["Multi-pocket"] } },
    { name: "Polo Custom T-Shirt", category: "Menswear", basePrice: 950, image: "https://images.tailor24.com/men/polo-1.jpg", customizationOptions: { necklines: ["Ribbed Collar"], sleeves: ["Short"], backs: ["Standard"] } },
    { name: "Joggers", category: "Menswear", basePrice: 1300, image: "https://images.tailor24.com/men/pant-4.jpg", customizationOptions: { necklines: ["N/A"], sleeves: ["N/A"], backs: ["Cuffed"] } },

    // --- KIDS (10 Items) ---
    { name: "Little Princess Lehenga", category: "Kids", basePrice: 2200, image: "https://images.tailor24.com/kids/girl-lehenga.jpg", customizationOptions: { necklines: ["Round"], sleeves: ["Cap"], backs: ["Elastic"] } },
    { name: "Junior Kurta Pajama", category: "Kids", basePrice: 1500, image: "https://images.tailor24.com/kids/boy-kurta.jpg", customizationOptions: { necklines: ["Simple"], sleeves: ["Full"], backs: ["Standard"] } },
    { name: "Baby Frock", category: "Kids", basePrice: 900, image: "https://images.tailor24.com/kids/girl-frock.jpg", customizationOptions: { necklines: ["Peter Pan"], sleeves: ["Puff"], backs: ["Bow"] } },
    { name: "Tiny Tuxedo", category: "Kids", basePrice: 3500, image: "https://images.tailor24.com/kids/boy-suit.jpg", customizationOptions: { necklines: ["Small Lapel"], sleeves: ["Full"], backs: ["Plain"] } },
    { name: "Superhero Cape Set", category: "Kids", basePrice: 1200, image: "https://images.tailor24.com/kids/costume.jpg", customizationOptions: { necklines: ["Velcro"], sleeves: ["None"], backs: ["Cape Attached"] } },
    { name: "Kids Dungarees", category: "Kids", basePrice: 1800, image: "https://images.tailor24.com/kids/dungaree.jpg", customizationOptions: { necklines: ["Square"], sleeves: ["None"], backs: ["Cross-strap"] } },
    { name: "Birthday Tutu Dress", category: "Kids", basePrice: 2500, image: "https://images.tailor24.com/kids/girl-tutu.jpg", customizationOptions: { necklines: ["Sweetheart"], sleeves: ["Sleeveless"], backs: ["Zipper"] } },
    { name: "Junior Sherwani", category: "Kids", basePrice: 4000, image: "https://images.tailor24.com/kids/boy-sherwani.jpg", customizationOptions: { necklines: ["Mandarin"], sleeves: ["Full"], backs: ["Buttoned"] } },
    { name: "School Uniform Custom", category: "Kids", basePrice: 1100, image: "https://images.tailor24.com/kids/uniform.jpg", customizationOptions: { necklines: ["Collar"], sleeves: ["Half"], backs: ["Plain"] } },
    { name: "Ethnic Vest Set", category: "Kids", basePrice: 1600, image: "https://images.tailor24.com/kids/boy-vest.jpg", customizationOptions: { necklines: ["V-Neck"], sleeves: ["None"], backs: ["Printed"] } }
];

const fabrics = [
    { name: "Premium Cotton", pricePerMeter: 300, availableCities: ["ALL"], isActive: true },
    { name: "Chanderi Silk", pricePerMeter: 850, availableCities: ["Indore", "Bhopal", "Vidisha"], isActive: true },
    { name: "Linen Pro", pricePerMeter: 600, availableCities: ["Mumbai", "Delhi", "Indore"], isActive: true },
    { name: "Banarasi Brocade", pricePerMeter: 1200, availableCities: ["Indore", "Varanasi", "Bhopal"], isActive: true },
    { name: "Soft Velvet", pricePerMeter: 950, availableCities: ["ALL"], isActive: true }
];

const showrooms = [
    { name: "Tailor24 Flagship - Indore", address: "12, Vijay Nagar Square", city: "Indore", contactNumber: "9876543210", managerName: "Rahul Sharma", isActive: true },
    { name: "Tailor24 Studio - Bhopal", address: "45, New Market", city: "Bhopal", contactNumber: "9123456789", managerName: "Priya Singh", isActive: true },
    { name: "Tailor24 Hub - Vidisha", address: "Shop 5, Main Market", city: "Vidisha", contactNumber: "8899776655", managerName: "Amit Verma", isActive: true }
];

const seedDatabase = async () => {
    try {
        await Product.deleteMany();
        await Fabric.deleteMany();
        await Showroom.deleteMany();
        
        await Product.insertMany(products);
        await Fabric.insertMany(fabrics);
        await Showroom.insertMany(showrooms);

        console.log('--- SEEDING COMPLETE ---');
        console.log(`✅ Womenswear: 20`);
        console.log(`✅ Menswear:   20`);
        console.log(`✅ Kids:       10`);
        console.log(`✅ Total:      ${products.length} Products`);
        console.log('------------------------');
        process.exit();
    } catch (error) {
        console.error('❌ Error:', error.message);
        process.exit(1);
    }
};

seedDatabase();