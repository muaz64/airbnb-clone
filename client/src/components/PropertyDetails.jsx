import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Header from './Header';
import { 
    StarIcon, Wifi, AirVent, CookingPot, 
    Home, Car, Waves,  Heart, Dumbbell, DoorOpen, 
    Lightbulb, Factory, UtilityPole, Monitor, 
    ShowerHead, Tally5, Tent, Shield, Camera, X
} from 'lucide-react';
import Footer from './Footer';



const API_BASE_URL = 'http://localhost:5000/api';

const fetchPropertyById = async (id) => {
    const response = await fetch(`${API_BASE_URL}/properties/${id}`);
    if (!response.ok) throw new Error('Failed to fetch property details');
    const data = await response.json();
    
    // Fallback/Mock for reviews if not present in the main property object
    if (!data.reviews || data.reviews.length === 0) {
        data.reviews = [
            { id: 'r1', reviewer: { name: 'Sajib', avatar: 'https://randomuser.me/api/portraits/men/32.jpg' }, rating: 4.8, date: 'December 2023', comment: 'A wonderful stay! The place was spotless and the host was very responsive.' },
            { id: 'r2', reviewer: { name: 'Jane', avatar: 'https://randomuser.me/api/portraits/women/44.jpg' }, rating: 4.5, date: 'November 2023', comment: 'Great location and good value for money. Minor issue with the Wi-Fi but overall positive experience.' },
        ];
        // Ensure reviewsCount is also updated if using mock reviews
        if (!data.reviewsCount) {
             data.reviewsCount = data.reviews.length;
        }
    }
    return data;
};

// --- Icon Mapping Function (Kept as is) ---
const getAmenityIcon = (amenity) => {
    const lowerCaseAmenity = amenity.toLowerCase();
    
    if (lowerCaseAmenity.includes('wifi')) return <Wifi className="h-6 w-6 mr-4" />;
    if (lowerCaseAmenity.includes('air conditioning') || lowerCaseAmenity.includes('ac')) return <AirVent className="h-6 w-6 mr-4" />;
    if (lowerCaseAmenity.includes('kitchen')) return <CookingPot className="h-6 w-6 mr-4" />;
    if (lowerCaseAmenity.includes('pool')) return <Waves className="h-6 w-6 mr-4" />;
    if (lowerCaseAmenity.includes('gym')) return <Dumbbell className="h-6 w-6 mr-4" />;
    if (lowerCaseAmenity.includes('parking') || lowerCaseAmenity.includes('free parking')) return <Car className="h-6 w-6 mr-4" />;
    if (lowerCaseAmenity.includes('beach access')) return <Tent className="h-6 w-6 mr-4" />;
    if (lowerCaseAmenity.includes('dedicated workspace')) return <Monitor className="h-6 w-6 mr-4" />;
    if (lowerCaseAmenity.includes('washer')) return <Tally5 className="h-6 w-6 mr-4" />; 
    if (lowerCaseAmenity.includes('elevator')) return <UtilityPole className="h-6 w-6 mr-4" />; 
    if (lowerCaseAmenity.includes('heating')) return <Factory className="h-6 w-6 mr-4" />;
    if (lowerCaseAmenity.includes('fireplace')) return <Lightbulb className="h-6 w-6 mr-4" />; 
    if (lowerCaseAmenity.includes('doorman')) return <DoorOpen className="h-6 w-6 mr-4" />;
    if (lowerCaseAmenity.includes('hot water') || lowerCaseAmenity.includes('shower')) return <ShowerHead className="h-6 w-6 mr-4" />;
    if (lowerCaseAmenity.includes('security camera')) return <Camera className="h-6 w-6 mr-4" />;
    
    return <Home className="h-6 w-6 mr-4" />;
};


const PropertyDetailsPage = () => {
    const { id } = useParams();
    const [property, setProperty] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const loadProperty = async () => {
            setLoading(true);
            try {
                const data = await fetchPropertyById(id);
                setProperty(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        loadProperty();
    }, [id]);

    if (loading) return <div className="p-10 text-center">Loading property details...</div>;
    if (error) return <div className="text-red-500 p-10 text-center">Error: {error}</div>;
    if (!property) return <div className="p-10 text-center">Property not found.</div>;

    const { title, location, rating, reviewsCount, images, host, details, description, amenities, reviews, pricePerNight } = property;

    return (
        <div>
            <Header /> 
            <main className="max-w-7xl mx-auto px-6 md:px-10">
                
                {/* 1. Title and Info (Matches layout) */}
                <section className="mb-4">
                    <h1 className="text-2xl md:text-3xl font-semibold mb-1">{title}</h1>
                    <div className="flex items-center justify-between text-sm text-gray-700">
                        <div className="flex items-center space-x-2">
                            <div className="flex items-center">
                                <StarIcon className="w-3 h-3 text-black fill-black" /> 
                                <span className="font-semibold ml-1">{rating}</span>
                            </div>
                            <span className="text-gray-400">·</span>
                            <a href="#reviews" className="underline hover:text-gray-900 font-medium">{reviewsCount || reviews.length} reviews</a>
                            <span className="text-gray-400">·</span>
                            <p className="underline hover:text-gray-900 font-medium">{location}</p>
                        </div>
                        {/* Share and Save Icons (Placeholder for UI consistency) */}
                        <div className="hidden sm:flex items-center space-x-3 text-sm font-medium">
                             <button className="flex items-center space-x-1 hover:bg-gray-100 p-2 rounded-lg">
                                 <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" className="w-4 h-4"><path d="M27 18.5a1.5 1.5 0 0 0 2.998.057L30 18.5v-1a1.5 1.5 0 0 0-2.992-.123L27 17.5v1zM19.5 7a1.5 1.5 0 0 0 0-3h-7a1.5 1.5 0 0 0 0 3h7zM16 11.5a1.5 1.5 0 0 0 0-3h-7a1.5 1.5 0 0 0 0 3h7zM16 15.5a1.5 1.5 0 0 0 0-3h-7a1.5 1.5 0 0 0 0 3h7zM16 19.5a1.5 1.5 0 0 0 0-3h-7a1.5 1.5 0 0 0 0 3h7zM16 23.5a1.5 1.5 0 0 0 0-3h-7a1.5 1.5 0 0 0 0 3h7zM16 27.5a1.5 1.5 0 0 0 0-3h-7a1.5 1.5 0 0 0 0 3h7zM29 9a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H3a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h2v19a2 2 0 0 0 2 2h20a2 2 0 0 0 2-2V9h-2zm-3-5a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h22zm3 26H7V10h22v19z" fill="currentColor"></path></svg>
                                 <span className="underline">Share</span>
                             </button>
                             <button className="flex items-center space-x-1 hover:bg-gray-100 p-2 rounded-lg">
                                 <Heart className="w-4 h-4" />
                                 <span className="underline">Save</span>
                             </button>
                        </div>
                    </div>
                </section>

                {/* 2. Image Gallery (Replicates 5-image grid) */}
                <section className="mt-4">
                    <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-2 h-[450px] rounded-xl overflow-hidden">
                        {/* Main Image (1st Image) */}
                        <div className="md:col-span-2 md:row-span-2 relative">
                            <img 
                                src={images[0]} 
                                alt={`${title} - Main view`} 
                                className="w-full h-full object-cover cursor-pointer hover:brightness-95 transition duration-300" 
                            />
                        </div>
                        {/* Secondary Images (2nd, 3rd) */}
                        <div className="hidden md:block relative">
                            <img src={images[1]} alt={`${title} - View 2`} className="w-full h-full object-cover cursor-pointer hover:brightness-95 transition duration-300" />
                        </div>
                        <div className="hidden md:block relative">
                            <img src={images[2]} alt={`${title} - View 3`} className="w-full h-full object-cover cursor-pointer hover:brightness-95 transition duration-300 rounded-tr-xl" />
                        </div>
                        {/* Tertiary Images (4th, 5th) */}
                        <div className="hidden md:block relative">
                            <img src={images[3]} alt={`${title} - View 4`} className="w-full h-full object-cover cursor-pointer hover:brightness-95 transition duration-300" />
                        </div>
                        <div className="hidden md:block relative">
                            <img src={images[4]} alt={`${title} - View 5`} className="w-full h-full object-cover cursor-pointer hover:brightness-95 transition duration-300 rounded-br-xl" />
                        </div>
                    </div>
                    {/* Placeholder for 'Show all photos' button on desktop */}
                    <button className="absolute bottom-5 right-5 hidden md:block bg-white text-black text-sm font-semibold py-2 px-4 rounded-lg border shadow-md hover:bg-gray-50">
                        <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="presentation" focusable="false" className="w-3 h-3 mr-2 inline-block"><path d="M12 28a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v20a2 2 0 0 1-2 2h-8zm0-2h8V6h-8v20zm-2 2a2 2 0 0 1 2 2h8a2 2 0 0 1-2-2h-8zM24 10a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1V10zM5 10a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V10z" fill="currentColor"></path></svg>
                        Show all photos
                    </button>
                </section>

                {/* 3. Main Content & Booking Widget */}
                <section className="grid grid-cols-1 lg:grid-cols-7 gap-12 mt-10">
                    {/* Left Side: Details (lg:col-span-4 to match typical 2/3 width) */}
                    <div className="lg:col-span-4">
                        
                        {/* Host/Basic Details */}
                        <div className="pb-6 border-b">
                            <div className="flex justify-between items-center">
                                <div>
                                    <h2 className="text-xl md:text-2xl font-semibold mb-1">{property.type || 'Entire home'} hosted by {host.name}</h2>
                                    <p className="text-gray-600 text-base">{details.guests} guests · {details.bedrooms} bedroom · {details.beds} bed · {details.baths} bath</p>
                                </div>
                                <img src={host.avatar || 'https://www.w3schools.com/howto/img_avatar.png'} alt={host.name} className="h-14 w-14 rounded-full object-cover" />
                            </div>
                        </div>
                        
                        {/* AirCover/Protection Section (Placeholder) */}
                        <div className="py-6 border-b">
                             <div className="flex items-center space-x-4">
                                <Shield className="h-7 w-7" />
                                <div>
                                    <h3 className="font-semibold text-lg">AirCover</h3>
                                    <p className="text-gray-700 text-base">Every booking includes free protection from Host cancellations, listing inaccuracies, and other issues.</p>
                                    <button className="text-black font-semibold underline mt-1 text-base">Learn more</button>
                                </div>
                             </div>
                        </div>

                        {/* Description */}
                        <div className="py-6 border-b">
                            {/* NOTE: Airbnb descriptions are often multi-paragraph, using whitespace-pre-line helps */}
                            <p className="text-gray-800 text-base whitespace-pre-line">{description}</p>
                            <button className="text-black font-semibold underline mt-3 text-base">Show more</button>
                        </div>

                        {/* Amenities Section */}
                        <div className="py-6 border-b">
                            <h3 className="font-semibold text-2xl mb-5">What this place offers</h3>
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-12">
                                {amenities.slice(0, 10).map(item => ( // Limit initial view
                                    <li key={item} className="text-gray-800 flex items-center">
                                        {getAmenityIcon(item)}
                                        <span className="text-base">{item}</span>
                                    </li>
                                ))}
                            </ul>
                            <button className="border border-black px-6 py-3 rounded-lg mt-8 font-semibold text-base hover:bg-gray-50 transition">Show all {amenities.length} amenities</button>
                        </div>
                        
                         {/* Calendar Placeholder */}
                         <div className="py-6 border-b">
                             <h3 className="font-semibold text-2xl mb-5">Select check-in date</h3>
                             <p className="text-gray-700">Add your travel dates for exact pricing</p>
                             <div className="bg-gray-100 h-80 w-full rounded-lg mt-4 flex items-center justify-center text-gray-500">
                                <p>Interactive Calendar goes here</p>
                             </div>
                         </div>


                    </div>

                    {/* Right Side: Booking Widget (lg:col-span-3 to match typical 1/3 width) */}
                    <aside className="lg:col-span-3">
                        <div className="sticky top-28 p-6 border border-gray-300 rounded-xl shadow-xl">
                            <div className="flex justify-between items-center mb-4">
                                <p className="text-xl"><span className="font-bold text-2xl">${pricePerNight}</span> <span className="text-base font-normal">night</span></p>
                                <div className="flex items-center text-sm text-gray-700">
                                    <StarIcon className="w-3 h-3 text-black fill-black mr-1" />
                                    <span className="font-semibold">{rating}</span>
                                    <span className="mx-1 text-gray-400">·</span>
                                    <a href="#reviews" className="underline font-medium">{reviewsCount || reviews.length} reviews</a>
                                </div>
                            </div>
                            
                            {/* Booking Inputs */}
                            <div className="grid grid-cols-2 border border-gray-400 rounded-lg text-sm">
                                <div className="p-3 border-r border-b cursor-pointer hover:bg-gray-50 transition">
                                    <label htmlFor="checkin" className="text-[10px] font-bold block">CHECK-IN</label>
                                    <input id="checkin" type="date" className="w-full text-sm outline-none bg-transparent appearance-none"/>
                                </div>
                                <div className="p-3 border-b cursor-pointer hover:bg-gray-50 transition">
                                    <label htmlFor="checkout" className="text-[10px] font-bold block">CHECKOUT</label>
                                    <input id="checkout" type="date" className="w-full text-sm outline-none bg-transparent appearance-none"/>
                                </div>
                                <div className="col-span-2 p-3 cursor-pointer hover:bg-gray-50 transition">
                                    <label htmlFor="guests" className="text-[10px] font-bold block">GUESTS</label>
                                    <input id="guests" type="text" placeholder="1 guest" className="w-full text-sm outline-none bg-transparent"/>
                                </div>
                            </div>
                            
                            <button className="w-full bg-red-500 text-white font-bold py-3 rounded-lg mt-4 hover:bg-red-600 transition text-lg">
                                Reserve
                            </button>
                            <p className="text-center text-sm text-gray-500 mt-2">You won't be charged yet</p>
                            
                            {/* Fee Calculation (Placeholder) */}
                            <div className="mt-4 pt-4 border-t border-gray-200 space-y-2 text-sm text-gray-800">
                                <div className="flex justify-between">
                                    <p className="underline"> ${pricePerNight} x 5 nights</p>
                                    <p>${pricePerNight * 5}</p>
                                </div>
                                <div className="flex justify-between">
                                    <p className="underline">Airbnb service fee</p>
                                    <p>$50</p>
                                </div>
                            </div>
                            <div className="flex justify-between font-bold text-lg pt-4 mt-4 border-t border-gray-400">
                                <p>Total before taxes</p>
                                <p>${(pricePerNight * 5) + 50}</p>
                            </div>
                        </div>
                    </aside>
                </section>
                
                <hr className="my-10 border-gray-200" />
                
                {/* 4. Reviews Section */}
                <section id="reviews" className="pb-6">
                    <h2 className="text-2xl font-semibold mb-6 flex items-center">
                        <StarIcon className="w-5 h-5 text-black fill-black mr-2" />
                        {rating} · {reviewsCount || reviews.length} reviews
                    </h2>
                    
                    {/* Placeholder for Rating Breakdown Bars */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4 mb-10 text-sm">
                        {['Cleanliness', 'Accuracy', 'Communication', 'Location', 'Check-in', 'Value'].map(stat => (
                            <div key={stat} className="flex justify-between items-center">
                                <span className="w-32 text-gray-700">{stat}</span>
                                <div className="flex items-center space-x-3">
                                    <div className="h-1 w-24 bg-gray-200 rounded-full">
                                        {/* Dynamic Bar Width Placeholder */}
                                        <div className="h-1 bg-gray-900 rounded-full" style={{ width: `${Math.random() * 80 + 20}%` }}></div>
                                    </div>
                                    <span className="font-semibold text-sm">{ (Math.random() * (4.95 - 4.5) + 4.5).toFixed(2) }</span>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
                        {reviews.slice(0, 6).map(review => ( // Limiting to 6 for a compact view
                            <div key={`${property._id}-${review.id}`} className="flex flex-col space-y-3">
                                <div className="flex items-center space-x-3">
                                    <img src={review.reviewer.avatar} alt={review.reviewer.name} className="h-10 w-10 rounded-full object-cover" />
                                    <div>
                                        <p className="font-semibold">{review.reviewer.name}</p>
                                        <p className="text-sm text-gray-500">{review.date}</p>
                                    </div>
                                </div>
                                <p className="text-gray-800 text-base line-clamp-3">{review.comment}</p>
                                <button className="text-black font-semibold underline text-sm flex items-center">
                                    Show more
                                </button>
                            </div>
                        ))}
                    </div>
                    <button className="border border-black px-6 py-3 rounded-lg mt-10 font-semibold text-base hover:bg-gray-50 transition">Show all {reviewsCount || reviews.length} reviews</button>
                </section>
                
                <hr className="my-10 border-gray-200" />

                {/* 5. Map Section */}
                <section className="py-6">
                    <h2 className="text-2xl font-semibold mb-4">Where you'll be</h2>
                    <p className="text-gray-700 mb-4 text-base">{location}</p>
                    <div className="bg-gray-200 h-96 w-full rounded-xl overflow-hidden mb-8">
                        {/* Actual map/map image goes here */}
                        <div className="h-full w-full flex items-center justify-center text-gray-500">
                             <p>Map of {location} goes here</p>
                        </div>
                    </div>
                    
                    {/* Host profile section (Moved from previous location for better flow) */}
                    <div className="flex items-center space-x-4 border-t pt-8">
                        <img src={host.avatar || 'https://www.w3schools.com/howto/img_avatar.png'} alt={host.name} className="h-16 w-16 rounded-full object-cover" />
                        <div>
                            <h2 className="text-2xl font-semibold">Hosted by {host.name}</h2>
                            <p className="text-gray-600">Joined in {host.joinedDate || '2020'}</p>
                            <button className="underline mt-1 text-sm font-medium">Contact host</button>
                        </div>
                    </div>
                </section>

                <hr className="my-10 border-gray-200" />

                {/* 6. Things to know section */}
                <section className="py-6 mb-20">
                    <h2 className="text-2xl font-semibold mb-6">Things to know</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-8">
                        <div>
                            <h3 className="font-bold text-lg mb-4">House rules</h3>
                            <ul className="text-gray-800 space-y-3 text-base">
                                <li className="flex items-start">
                                    <DoorOpen className="h-5 w-5 mr-3 mt-0.5 flex-shrink-0" />
                                    <span>Check-in: 3:00 PM - 10:00 PM</span>
                                </li>
                                <li className="flex items-start">
                                    <X className="h-5 w-5 mr-3 mt-0.5 flex-shrink-0" />
                                    <span>No smoking</span>
                                </li>
                                <li className="flex items-start">
                                    <X className="h-5 w-5 mr-3 mt-0.5 flex-shrink-0" />
                                    <span>No parties or events</span>
                                </li>
                                <li className="underline mt-2 cursor-pointer font-medium">Show more</li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="font-bold text-lg mb-4">Safety & property</h3>
                            <ul className="text-gray-800 space-y-3 text-base">
                                <li className="flex items-start">
                                    <Factory className="h-5 w-5 mr-3 mt-0.5 flex-shrink-0" />
                                    <span>Carbon monoxide alarm</span>
                                </li>
                                <li className="flex items-start">
                                    <Shield className="h-5 w-5 mr-3 mt-0.5 flex-shrink-0" />
                                    <span>Smoke alarm</span>
                                </li>
                                <li className="flex items-start">
                                    <Camera className="h-5 w-5 mr-3 mt-0.5 flex-shrink-0" />
                                    <span>Security camera on property</span>
                                </li>
                                <li className="underline mt-2 cursor-pointer font-medium">Show more</li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="font-bold text-lg mb-4">Cancellation policy</h3>
                            <p className="text-gray-800 text-base">Add your dates to get the cancellation details for this stay.</p>
                            <li className="underline mt-2 cursor-pointer font-medium">Show more</li>
                        </div>
                    </div>
                </section>
                
            </main>
            <Footer />
        </div>
    );
};

export default PropertyDetailsPage;