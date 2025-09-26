import Navbar from '../components/Navbar'; // Import the Navbar component

// This is your homepage component
export default function Home() {
  return (
    // The main container for the page
    <main className="font-sans bg-gray-900 min-h-screen">
      {/* Here we are using our reusable Navbar component */}
      <Navbar />
      
      {/* The rest of the page content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h2 className="text-4xl lg:text-5xl font-bold text-white">Redesigned Navbar Assessment</h2>
        <p className="mt-4 text-lg text-gray-300">
          I hope you like it and it is a pleasure working with you.
        </p>
      </div>
    </main>
  );
}
