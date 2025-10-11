import { useState, useEffect } from "react";

// import gambar dari assets (lebih aman daripada /public)
import hero1 from "../assets/images/carik.jpg";
import hero2 from "../assets/images/tanahLot.jpg";
import hero3 from "../assets/images/WindowPlane.jpg";


const Hero = () => {
    const images = [hero1, hero2, hero3];
    const [currentIndex, setCurrentIndex] = useState(0);

    // ganti gambar otomatis setiap 3 detik
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % images.length);
        }, 3000);

        return () => clearInterval(interval); // cleanup
    }, [images.length]);

    return (
        <section className="flex flex-col md:flex-row items-center px-8 py-16">
            <div className="flex-1 space-y-6">
                <p className="text-sm font-semibold text-red-500">
                    BEST DESTINATIONS AROUND THE WORLD
                </p>
                <h2 className="text-5xl font-bold leading-tight">
                    Travel, <span className="text-purple-600 underline">enjoy</span> and
                    live a new and full life
                </h2>
                <p className="text-gray-500">
                    Built Wicket longer admire do barton vanity itself do in it. Preferred
                    to sportsmen it engrossed listening.
                </p>
                <button className="bg-yellow-500 text-white px-6 py-3 rounded-lg">
                    Find out more
                </button>
            </div>

            {/* Slideshow */}
            <div className="flex-1 mt-10 md:mt-0 relative">
                <img
                    src={images[currentIndex]}
                    alt="Traveler"
                    className="w-full h-96 object-cover rounded-2xl transition-all duration-700"
                />

                {/* Tombol manual prev/next */}
                <button
                    onClick={() =>
                        setCurrentIndex(
                            (currentIndex - 1 + images.length) % images.length
                        )
                    }
                    className="absolute top-1/2 left-2 bg-white/50 px-2 py-0.5 rounded-full"
                >
                    &lt;
                </button>
                <button
                    onClick={() => setCurrentIndex((currentIndex + 1) % images.length)}
                    className="absolute top-1/2 right-2 bg-white/70 px-2 py-0.5 rounded-full"
                >
                    &gt;
                </button>
            </div>
        </section>
    );
};

export default Hero;
