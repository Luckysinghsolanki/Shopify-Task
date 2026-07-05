import Announcement from "../models/Announcement.js";

export const saveAnnouncement = async (req, res) => {
  try {
    const { text } = req.body;

    if (!text) {
      return res.status(400).json({ 
        success: false, 
        error: "Text is required" 
      });
    }

    // MongoDB mein save karo
    const announcement = new Announcement({ text });
    await announcement.save();

    console.log("✅ Saved to MongoDB:", announcement);

    res.status(200).json({ 
      success: true, 
      announcement 
    });

  } catch (error) {
    console.error("❌ MongoDB Error:", error.message);
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
};