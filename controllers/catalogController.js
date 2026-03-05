const Product = require('../models/Product');
const Fabric = require('../models/Fabric');

// Screen 3: Get Products by Category (e.g., "Womenswear" -> [Blouse, Kurti])
exports.getProductsByCategory = async (req, res) => {
    try {
        const { category } = req.params;
        const products = await Product.find({ category, isActive: true });
        res.json(products);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Screen 10: Get Fabrics (Filtered by Region)
exports.getFabrics = async (req, res) => {
    try {
        const { city } = req.query; // Passed from Screen 1 context
        
        // Find fabrics that are either available globally ("ALL") or specifically in this city
        const query = { 
            isActive: true,
            $or: [{ availableCities: 'ALL' }, { availableCities: city }]
        };

        const fabrics = await Fabric.find(query);
        res.json(fabrics);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Get single product details for customization screens
exports.getProductDetails = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) return res.status(404).json({ msg: 'Product not found' });
        res.json(product);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};