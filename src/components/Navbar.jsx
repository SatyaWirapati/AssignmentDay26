const Navbar = () => {
    return (
        <header className="flex justify-between items-center px-8 py-4">
            <h1 className="text-2xl font-bold text-yellow-500">Jadoo.</h1>
            <nav className="hidden md:flex space-x-8">
                <a href="#" className="hover:text-yellow-500">Destinations</a>
                <a href="#" className="hover:text-yellow-500">Hotels</a>
                <a href="#" className="hover:text-yellow-500">Flights</a>
                <a href="#" className="hover:text-yellow-500">Bookings</a>
            </nav>
        </header>
    );
};

export default Navbar;
