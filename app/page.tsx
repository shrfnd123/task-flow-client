import Image from "next/image";

export default function Home() {
  return (
    <div className="bg-gradient-to-br from-gray-50 via-white to-blue-50 min-h-screen overflow-x-hidden relative">
      {/* Floating Particles */}
      <div
        className="particle"
        style={{
          width: 80,
          height: 80,
          top: "10%",
          left: "10%",
          animationDelay: "0s",
        }}
      ></div>
      <div
        className="particle"
        style={{
          width: 60,
          height: 60,
          top: "60%",
          left: "80%",
          animationDelay: "2s",
        }}
      ></div>
      <div
        className="particle"
        style={{
          width: 100,
          height: 100,
          top: "80%",
          left: "15%",
          animationDelay: "4s",
        }}
      ></div>
      <div
        className="particle"
        style={{
          width: 70,
          height: 70,
          top: "30%",
          left: "85%",
          animationDelay: "6s",
        }}
      ></div>

      {/* NAVIGATION */}
      <nav className="fixed top-0 left-0 w-full glass-effect shadow-lg z-50">
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
          <h1 className="flex items-center gap-3 text-4xl font-bold gradient-text">
            <Image
              src="/images/logo.png"
              alt="TaskFlow Logo"
              width={64}
              height={64}
            />
            TaskFlow
          </h1>
          <ul className="hidden md:flex space-x-8 font-semibold text-gray-700">
            <li>
              <a href="#home" className="hover:text-blue-900 relative group">
                Home
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-900 group-hover:w-full transition-all duration-300"></span>
              </a>
            </li>
            <li>
              <a href="#about" className="hover:text-blue-900 relative group">
                About
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-900 group-hover:w-full transition-all duration-300"></span>
              </a>
            </li>
            <li>
              <a
                href="#features"
                className="hover:text-blue-900 relative group"
              >
                Features
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-900 group-hover:w-full transition-all duration-300"></span>
              </a>
            </li>
          </ul>
          <button className="md:hidden text-3xl text-blue-900">☰</button>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section
        id="home"
        className="min-h-screen flex flex-col md:flex-row items-center justify-center gap-16 px-10 pt-28"
      >
        {/* Text */}
        <div className="md:w-1/2 space-y-8 fade-in-up">
          <div className="inline-block px-4 py-2 bg-blue-50 rounded-full border border-blue-200 text-blue-900 font-semibold text-sm mb-4">
            ✨ Smart Task Management
          </div>
          <h2 className="text-6xl font-extrabold leading-tight text-gray-900">
            Organize, Track, and Deliver{" "}
            <span className="gradient-text">Tasks Effortlessly</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-lg leading-relaxed">
            TaskFlow is your ultimate task and project management solution.
            Assign, track, and complete tasks in real-time with your team.
          </p>
          <div className="flex gap-4 pt-4">
            <div className="flex items-center gap-2 text-gray-700">
              <svg
                className="w-6 h-6 text-green-600"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="font-medium">Real-Time Updates</span>
            </div>
            <div className="flex items-center gap-2 text-gray-700">
              <svg
                className="w-6 h-6 text-green-600"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="font-medium">Team Collaboration</span>
            </div>
          </div>
        </div>

        {/* LOGIN CARD */}
        <div className="md:w-1/3 w-full fade-in-up">
          <div className="glass-effect shadow-2xl rounded-3xl p-10 transform hover:scale-[1.02] transition-all duration-500 hover-lift relative overflow-hidden">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-900 to-blue-700 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                <svg
                  className="w-8 h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
              </div>
              <h3 className="text-3xl font-bold gradient-text mb-2">
                Welcome Back
              </h3>
              <p className="text-gray-600">Login to continue to TaskFlow</p>
            </div>

            <form className="space-y-5">
              <input
                type="email"
                placeholder="Email Address"
                className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-900 focus:border-blue-900 outline-none"
              />
              <input
                type="password"
                placeholder="Password"
                className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-900 focus:border-blue-900 outline-none"
              />
              <select className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-900 focus:border-blue-900 outline-none appearance-none bg-white text-gray-700 font-medium cursor-pointer">
                <option value="" disabled selected>
                  Select Your Role
                </option>
                <option value="admin">Admin</option>
                <option value="manager">Manager</option>
                <option value="developer">Developer</option>
                <option value="designer">Designer</option>
                <option value="qa">QA</option>
              </select>
              <div className="flex justify-between text-sm">
                <a
                  href="#"
                  className="text-blue-900 hover:underline font-medium"
                >
                  Forgot password?
                </a>
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-900 to-blue-800 text-white py-4 rounded-xl hover:from-blue-800 hover:to-blue-700 transition-all duration-300 font-bold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                Login to Dashboard
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="py-32 bg-white relative">
        <div className="max-w-6xl mx-auto px-10 text-center space-y-8">
          <div className="inline-block px-5 py-2 bg-blue-50 rounded-full border border-blue-200 text-blue-900 font-semibold text-sm mb-4">
            About TaskFlow
          </div>
          <h2 className="text-5xl font-extrabold text-gray-900 mb-6">
            Simplify <span className="gradient-text">Your Workflow</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            TaskFlow is a modern web-based system to manage tasks, projects, and
            teams efficiently. Track progress, collaborate with your team, and
            deliver projects on time.
          </p>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section
        id="features"
        className="py-32 bg-gradient-to-br from-blue-50 via-white to-blue-50"
      >
        <div className="max-w-7xl mx-auto px-10">
          <div className="text-center mb-16">
            <div className="inline-block px-5 py-2 bg-blue-100 rounded-full border border-blue-200 text-blue-900 font-semibold text-sm mb-4">
              Features
            </div>
            <h2 className="text-5xl font-extrabold text-gray-900 mb-4">
              Powerful <span className="gradient-text">Features</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Everything you need for seamless task management
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="glass-effect p-10 rounded-3xl shadow-xl text-center float-animation hover-lift transition-all duration-500 group">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-900 to-blue-700 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <svg
                  className="w-8 h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                Task Tracking
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Create, assign, and track tasks with real-time updates for your
                team.
              </p>
            </div>

            <div
              className="glass-effect p-10 rounded-3xl shadow-xl text-center float-animation hover-lift transition-all duration-500 group"
              style={{ animationDelay: "0.2s" }}
            >
              <div className="w-16 h-16 bg-gradient-to-br from-blue-900 to-blue-700 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <svg
                  className="w-8 h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                Secure Storage
              </h3>
              <p className="text-gray-600 leading-relaxed">
                All your projects and tasks are safely stored and encrypted.
              </p>
            </div>

            <div
              className="glass-effect p-10 rounded-3xl shadow-xl text-center float-animation hover-lift transition-all duration-500 group"
              style={{ animationDelay: "0.4s" }}
            >
              <div className="w-16 h-16 bg-gradient-to-br from-blue-900 to-blue-700 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <svg
                  className="w-8 h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                Team Collaboration
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Comment, share, and collaborate with your team to get work done
                faster.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-blue-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-10 text-center">
          <h2 className="text-3xl font-bold mb-4">TaskFlow</h2>
          <p className="text-blue-200 mb-6">
            Modern Task and Project Management System
          </p>
          <p className="text-blue-300 text-sm">
            © 2026 TaskFlow. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
