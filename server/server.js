import express, { json } from "express";

import { Schema, model, connect, Types } from "mongoose";
import cors from "cors";
import "dotenv/config"; 

const app = express();
const PORT = process.env.PORT || 5000;


const propertySchema = new Schema({
  title: String,
  location: String,
  pricePerNight: Number,
  rating: Number,
  reviewsCount: Number,
  images: [String],
  category: String,
  type: { type: String, default: "Entire home" },
  host: {
    name: String,
    avatar: String,
    joinedDate: String,
  },
  details: {
    guests: Number,
    bedrooms: Number,
    beds: Number,
    baths: Number,
  },
  description: String,
  amenities: [String],
  reviews: Array,
});

const Property = model("Property", propertySchema);


app.use(cors());
app.use(json());


const MONGO_URI = process.env.MONGO_URI;

connect(MONGO_URI)
  .then(() => console.log("MongoDB connected successfully ✅"))
  .catch((err) => console.error("MongoDB connection error:", err));


const seedDatabase = async () => {
 
  const baseProperties = [
   
    {
      title: "Stylish Studio in Gulshan, Dhaka",
      location: "Dhaka District, Dhaka",
      pricePerNight: 85,
      rating: 4.7,
      reviewsCount: 42,
      category: "Popular",
      details: { guests: 2, bedrooms: 1, beds: 1, baths: 1 },
      description: "Chic, minimalist studio in Gulshan.",
      amenities: ["Wifi", "AC", "Kitchen", "Workspace"],
      host: {
        name: "Nabil Hossain",
        avatar: "https://randomuser.me/api/portraits/men/50.jpg",
        joinedDate: "August 2021",
      },
      imagePath: "/images/Stylish Studio in Gulshan.png",
    },
   
    {
      title: "Modern Loft near Petronas Towers",
      location: "Kuala Lumpur, Malaysia",
      pricePerNight: 110,
      rating: 4.88,
      reviewsCount: 61,
      category: "Amazing views",
      details: { guests: 3, bedrooms: 1, beds: 2, baths: 1 },
      description: "Sleek loft apartment with city skyline view.",
      amenities: ["Wifi", "AC", "Kitchen", "Pool", "Gym"],
      host: {
        name: "Lee Ming",
        avatar: "https://randomuser.me/api/portraits/women/60.jpg",
        joinedDate: "April 2020",
      },
      imagePath: "/images/Modern Loft near Petronas Towers.png",
    },
   
    {
      title: "Chic Apartment near London Bridge",
      location: "London, UK",
      pricePerNight: 180,
      rating: 4.9,
      reviewsCount: 98,
      category: "Popular",
      details: { guests: 4, bedrooms: 2, beds: 2, baths: 1 },
      description: "Bright and airy flat in the heart of London.",
      amenities: ["Wifi", "Heating", "Kitchen", "Essentials"],
      host: {
        name: "Emily Smith",
        avatar: "https://randomuser.me/api/portraits/women/10.jpg",
        joinedDate: "January 2019",
      },
      imagePath: "/images/Chic Apartment near London Bridge.png",
    },
   
    {
      title: "Lakeside Cottage with Canoe Access",
      location: "Toronto, Canada",
      pricePerNight: 90,
      rating: 4.75,
      reviewsCount: 55,
      category: "Cabins",
      details: { guests: 6, bedrooms: 3, beds: 4, baths: 2 },
      description: "Cozy cottage just outside Toronto.",
      amenities: ["Wifi", "Heating", "Kitchen", "Fireplace"],
      host: {
        name: "Mark Johnson",
        avatar: "https://randomuser.me/api/portraits/men/5.jpg",
        joinedDate: "June 2023",
      },
      imagePath: "/images/Lakeside Cottage inside view with Canoe Access.png",
    },
    
    {
      title: "Luxury Apartment in Sukhumvit",
      location: "Bangkok, Thailand",
      pricePerNight: 130,
      rating: 4.92,
      reviewsCount: 110,
      category: "Amazing pools",
      details: { guests: 2, bedrooms: 1, beds: 1, baths: 1 },
      description: "Infinity pool with unbeatable view of Bangkok.",
      amenities: ["Wifi", "AC", "Kitchen", "Pool", "Gym"],
      host: {
        name: "Pimchanok",
        avatar: "https://randomuser.me/api/portraits/women/15.jpg",
        joinedDate: "March 2021",
      },
      imagePath: "/images/Luxury Apartment in Sukhumvit.png",
    },
  ];

  const expandedProperties = [];

  
  const locationsToGroup = [
    {
      location: "Dhaka District, Dhaka",
      baseIndex: 0,
      count: 6,
      category: "Popular",
    },
    {
      location: "Kuala Lumpur, Malaysia",
      baseIndex: 1,
      count: 6,
      category: "Amazing views",
    },
    { location: "London, UK", baseIndex: 2, count: 6, category: "Popular" },
    { location: "Toronto, Canada", baseIndex: 3, count: 6, category: "Cabins" },
    {
      location: "Bangkok, Thailand",
      baseIndex: 4,
      count: 6,
      category: "Amazing pools",
    },
  ];

  locationsToGroup.forEach(({ location, baseIndex, count, category }) => {
    for (let i = 0; i < count; i++) {
      const base = baseProperties[baseIndex];
      const newProperty = {
        
        _id: new Types.ObjectId().toHexString(),
        location: location,
        category: category,
        title: `${base.title.replace(/ \(Unit \d+\)/, "")} (Unit ${i + 1})`,
        pricePerNight: base.pricePerNight + i * 5,
        rating: base.rating,
        reviewsCount: base.reviewsCount + i * 2,
        images: Array(5).fill(base.imagePath),
        host: base.host, 
        details: base.details, 
        description: base.description, 
        amenities: base.amenities, 
      };
      delete newProperty.imagePath; 
      expandedProperties.push(newProperty);
    }
  });

  try {
    await Property.deleteMany({}); 
    await Property.insertMany(expandedProperties); 
    console.log(
      `Database successfully seeded with ${expandedProperties.length} mock data points. 🏡`
    );
  } catch (error) {
    console.error("Error seeding database:", error);
  }
};



app.post("/api/seed", async (req, res) => {
  await seedDatabase();
  res.status(200).json({ message: "Database seeded successfully." });
});

app.get("/api/properties", async (req, res) => {
  try {
    const { category } = req.query;
    
    const query = category && category !== "All" ? { category: category } : {};

    let properties = await Property.find(query).lean();

   
    if (category === "All" && properties.length > 0) {
      const dhaka = properties.filter((p) => p.location.includes("Dhaka"));
      const kl = properties.filter((p) => p.location.includes("Kuala Lumpur"));
      const london = properties.filter((p) => p.location.includes("London"));
      const toronto = properties.filter((p) => p.location.includes("Toronto"));
      const bangkok = properties.filter((p) => p.location.includes("Bangkok"));

      let combinedList = [...dhaka, ...kl, ...london, ...toronto, ...bangkok];

      const uniqueMap = new Map();
      for (const prop of combinedList) {
        if (!uniqueMap.has(prop._id.toString())) {
          uniqueMap.set(prop._id.toString(), prop);
        }
      }

      properties = Array.from(uniqueMap.values());
    }

    res.json(properties);
  } catch (error) {
    res.status(500).json({ message: "Error fetching properties", error });
  }
});

app.get("/api/properties/:id", async (req, res) => {
  try {
    const property = await Property.findById(req.params.id).lean();
    if (!property) {
      return res.status(404).json({ message: "Property not found" });
    }
    res.json(property);
  } catch (error) {
    res.status(500).json({ message: "Error fetching property details", error });
  }
});


app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
