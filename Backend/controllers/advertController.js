import Advert from "../models/Advert.js";
import Product from "../models/Product.js";
import imagekit from "../configs/imageKit.js";

const uploadToImageKit = async (file) => {
  if (!file) return null;
  const uploadResponse = await imagekit.upload({
    file: file.buffer,
    fileName: `${Date.now()}-${file.originalname}`,
  });
  return uploadResponse.url;
};

// OWNER REQUEST ADVERTISEMENT
export const requestAdvertise = async (req, res) => {
  try {
    const ownerId = req.user._id;
    const { productId, endDate } = req.body;

    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: "Product not found." });

    // Calculate days
    const startDate = new Date();
    const end = new Date(endDate);
    const diffDays = Math.ceil((end - startDate) / (1000 * 60 * 60 * 24));

    if (diffDays <= 0) {
      return res.status(400).json({ message: "End date must be greater than today." });
    }

    // Cost = 2% of product price × days
    const costPerDay = product.price * 0.02;
    const totalCost = costPerDay * diffDays;

    // upload screenshot
    const screenshotUrl = await uploadToImageKit(req.file);

    const advert = new Advert({
      owner: ownerId,
      product: productId,
      startDate,
      endDate,
      days: diffDays,
      totalCost,
      paymentScreenshot: screenshotUrl,
    });

    await advert.save();

    return res.status(201).json({
      success: true,
      message: "Advertisement request submitted. Waiting for admin approval.",
      advert
    });

  } catch (err) {
    console.error("requestAdvertise error:", err);
    res.status(500).json({ message: "Server error." });
  }
};


// FETCH ALL ACTIVE ADS FOR HOMEPAGE
export const getActiveAds = async (req, res) => {
  try {
    const today = new Date();

    // Auto-disable expired ads
    await Advert.updateMany(
      { endDate: { $lt: today } },
      { isActive: false }
    );

    const ads = await Advert.find({ isActive: true })
      .populate("product")
      .populate("owner", "name email");

    res.status(200).json(ads);

  } catch (err) {
    console.error("getActiveAds error:", err);
    res.status(500).json({ message: "Server error." });
  }
};