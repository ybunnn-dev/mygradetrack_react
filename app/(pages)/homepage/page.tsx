import Image from "next/image";

import Link from "next/link";

export default function Home() {
  return (
    <div className="bg-[#F7f7f7] text-[#1b1b18] min-h-screen flex flex-col font-sans">
      
      {/* TOP SECTION: Full width, 65% of screen height */}
      <div className="h-[65vh] w-full bg-[#129990]">
        
        {/* Header / Nav */}
        <header className="w-full max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 text-sm mb-6">
          <nav className="flex items-center justify-between py-4">
            {/* Brand */}
            <div className="text-lg font-semibold text-white">
              MYGRADETRACK
            </div>
          </nav>
        </header>

        {/* Main Content (Image + Text) */}
        <div className="flex items-center justify-center h-[calc(65vh-5rem)] max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
          
          {/* Image (Left) */}
          <div className="w-1/2 h-full flex items-center justify-center relative">
            {/* Note: Ensure your image is placed at: 
                public/images/illustration/home_image.png 
            */}
            <div className="relative h-full w-full">
                <Image 
                  src="/images/illustration/home_image.png" 
                  alt="Illustration" 
                  fill
                  className="object-contain"
                  priority
                />
            </div>
          </div>

          {/* Text (Right) */}
          <div className="w-1/2 text-white px-6">
            <h1 className="text-3xl font-bold mb-4">Welcome!</h1>
            <p className="mb-6 text-lg">
              Track your grades and GPA effortlessly. <b>MYGRADETRACK</b> keeps your academic performance organized and easy to access.
            </p>
            <Link 
              href="/register" 
              className="inline-block bg-white text-[#129990] px-6 py-2 rounded-md font-semibold hover:bg-gray-100 transition-colors"
            >
              Get Started
            </Link>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Feature 1 */}
          <div className="border-[1.5px] border-[#566A7F] rounded-[15px] p-6 bg-white shadow-sm">
            <h2 className="text-lg sm:text-xl md:text-2xl font-semibold text-[#129990] mb-2">
              Automatic Computation
            </h2>
            <p className="text-[#1b1b18]">
              Instantly calculates your current weighted average based on subject units.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="border-[1.5px] border-[#566A7F] rounded-[15px] p-6 bg-white shadow-sm">
            <h2 className="text-xl font-semibold text-[#129990] mb-2">
              Data Visualization
            </h2>
            <p className="text-[#1b1b18]">
              Visual charts and graphs to easily track academic performance over time.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="border-[1.5px] border-[#566A7F] rounded-[15px] p-6 bg-white shadow-sm">
            <h2 className="text-xl font-semibold text-[#129990] mb-2">
              Smart Semester Management
            </h2>
            <p className="text-[#1b1b18]">
              Organize and manage your grades efficiently by semester with ease.
            </p>
          </div>
        </div>
      </div>

      <div className="h-14.5 hidden lg:block"></div>
    </div>
  );
}