import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Dumbbell, Users, Calendar, ShoppingBag, Mail, Phone, MapPin, X } from 'lucide-react';
import { motion } from 'framer-motion';
import Sidebar from '../components/layout/Sidebar';

const Home = () => {
  const [showDemo, setShowDemo] = useState(false);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-teal-100 to-teal-50">
      {/* Navbar */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-lg z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-14 md:h-16">
            <div className="flex items-center space-x-2">
              <Dumbbell className="h-6 w-6 md:h-8 md:w-8 text-teal-500" />
              <span className="text-lg md:text-xl font-bold text-teal-900">GSM</span>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden lg:flex space-x-6 xl:space-x-8">
              <button onClick={() => scrollToSection('home')} className="text-teal-800 hover:text-teal-600 transition-colors text-sm xl:text-base">Home</button>
              <button onClick={() => scrollToSection('services')} className="text-teal-800 hover:text-teal-600 transition-colors text-sm xl:text-base">Features</button>
              <button onClick={() => scrollToSection('about')} className="text-teal-800 hover:text-teal-600 transition-colors text-sm xl:text-base">About</button>
              <button onClick={() => scrollToSection('contact')} className="text-teal-800 hover:text-teal-600 transition-colors text-sm xl:text-base">Contact</button>
              <button onClick={() => scrollToSection('whyus')} className="text-teal-800 hover:text-teal-600 transition-colors text-sm xl:text-base">Why Choose Us</button>
            </div>
            
            <div className="flex items-center space-x-2">
              <Link 
                to="/login" 
                className="bg-gradient-to-r from-teal-600 to-teal-500 text-white px-3 py-1.5 md:px-4 md:py-2 rounded-lg font-semibold hover:from-teal-700 hover:to-teal-600 shadow text-sm md:text-base transition-all duration-200"
              >
                Login
              </Link>
              
              {/* Mobile Menu Button */}
              <button 
                onClick={() => setShowDemo(true)}
                className="lg:hidden p-2 rounded-lg hover:bg-teal-50 transition-colors"
                aria-label="Open demo"
              >
                <svg className="w-5 h-5 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-16 md:pt-20 min-h-[70vh] md:min-h-[80vh] flex items-center justify-center bg-gradient-to-r from-teal-300 via-teal-400 to-teal-400 text-white relative">
        <div className="absolute inset-0 opacity-30 bg-[url('https://images.unsplash.com/photo-1556817411-31ae72fa3ea0?auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
          <motion.h1
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4 md:mb-6 drop-shadow leading-tight"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Next-level Gym Management
          </motion.h1>
          <motion.p
            className="text-lg sm:text-xl md:text-2xl lg:text-3xl mb-6 md:mb-8 max-w-3xl mx-auto text-white/90 font-medium drop-shadow px-4"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Smart, simple, and fully integrated software for fitness clubs and studios. Empower success for your members, trainers, and business.
          </motion.p>
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center px-4"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <button 
              onClick={() => setShowDemo(true)} 
              className="w-full sm:w-auto bg-white text-teal-700 px-6 md:px-8 py-3 rounded-lg font-bold shadow-lg hover:bg-teal-100 transition-all duration-200 hover:scale-105"
            >
              Get Started Free
            </button>
            <button 
              onClick={() => scrollToSection('whyus')} 
              className="w-full sm:w-auto border-2 border-white text-white px-6 md:px-8 py-3 rounded-lg font-bold hover:bg-white hover:text-teal-600 transition-all duration-200 hover:scale-105"
            >
              Why Choose GSM?
            </button>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="services" className="py-12 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            className="text-3xl md:text-4xl font-extrabold text-center text-teal-800 mb-8 md:mb-12"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            Core Features
          </motion.h2>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.2,
                },
              },
            }}
          >
            <motion.div
              className="group bg-white p-8 rounded-2xl shadow-md border-t-4 border-teal-400 transition-all cursor-pointer hover:bg-teal-600 hover:border-teal-400"
              variants={{
                hidden: { opacity: 0, y: 50 },
                visible: { opacity: 1, y: 0 },
              }}
              whileHover={{ scale: 1.05, boxShadow: "0 10px 15px rgba(0,0,0,0.1)" }}
              transition={{ duration: 0.3 }}
            >
              <Users className="h-12 w-12 text-teal-500 mb-4 group-hover:text-teal-100" />
              <h3 className="text-xl font-semibold mb-2 group-hover:text-white">Member Management</h3>
              <p className="text-teal-700 group-hover:text-teal-50">Digital signups, attendance tracking, renewals, full profile management, and communication all in one place.</p>
              <p className="text-teal-600 mt-2 max-h-0 overflow-hidden group-hover:max-h-40 transition-all duration-300 ease-in-out group-hover:text-teal-50">
                Includes automated reminders, membership renewals, detailed profiles with health info, communication tools for newsletters and notifications.
              </p>
            </motion.div>
            <motion.div
              className="group bg-white p-8 rounded-2xl shadow-md border-t-4 border-teal-400 transition-all cursor-pointer hover:bg-teal-600 hover:border-teal-400"
              variants={{
                hidden: { opacity: 0, y: 50 },
                visible: { opacity: 1, y: 0 },
              }}
              whileHover={{ scale: 1.05, boxShadow: "0 10px 15px rgba(0,0,0,0.1)" }}
              transition={{ duration: 0.3 }}
            >
              <Calendar className="h-12 w-12 text-teal-500 mb-4 group-hover:text-teal-100" />
              <h3 className="text-xl font-semibold mb-2 group-hover:text-white">Bookings & Classes</h3>
              <p className="text-teal-700 group-hover:text-teal-50">Automated scheduling, trainer assignment, class bookings, and live attendance dashboards.</p>
              <p className="text-teal-600 mt-2 max-h-0 overflow-hidden group-hover:max-h-40 transition-all duration-300 ease-in-out group-hover:text-teal-50">
                Schedule classes, assign trainers, members can book online, real-time attendance tracking, waitlists.
              </p>
            </motion.div>
            <motion.div
              className="group bg-white p-8 rounded-2xl shadow-md border-t-4 border-teal-400 transition-all cursor-pointer hover:bg-teal-600 hover:border-teal-400"
              variants={{
                hidden: { opacity: 0, y: 50 },
                visible: { opacity: 1, y: 0 },
              }}
              whileHover={{ scale: 1.05, boxShadow: "0 10px 15px rgba(0,0,0,0.1)" }}
              transition={{ duration: 0.3 }}
            >
              <ShoppingBag className="h-12 w-12 text-teal-500 mb-4 group-hover:text-teal-100" />
              <h3 className="text-xl font-semibold mb-2 group-hover:text-white">Product Sales</h3>
              <p className="text-teal-700 group-hover:text-teal-50">Handle subscriptions, supplements, and apparel with one integrated point-of-sale system.</p>
              <p className="text-teal-600 mt-2 max-h-0 overflow-hidden group-hover:max-h-40 transition-all duration-300 ease-in-out group-hover:text-teal-50">
                Inventory management, sales tracking, integration with memberships, online store.
              </p>
            </motion.div>
            <motion.div
              className="group bg-white p-8 rounded-2xl shadow-md border-t-4 border-teal-400 transition-all cursor-pointer hover:bg-teal-600 hover:border-teal-400"
              variants={{
                hidden: { opacity: 0, y: 50 },
                visible: { opacity: 1, y: 0 },
              }}
              whileHover={{ scale: 1.05, boxShadow: "0 10px 15px rgba(0,0,0,0.1)" }}
              transition={{ duration: 0.3 }}
            >
              <Dumbbell className="h-12 w-12 text-teal-500 mb-4 group-hover:text-teal-100" />
              <h3 className="text-xl font-semibold mb-2 group-hover:text-white">Workout & Progress</h3>
              <p className="text-teal-700 group-hover:text-teal-50">Build and track custom routines, member assessments, and progress charts with a trainer portal.</p>
              <p className="text-teal-600 mt-2 max-h-0 overflow-hidden group-hover:max-h-40 transition-all duration-300 ease-in-out group-hover:text-teal-50">
                Create personalized workout plans, track progress with photos and measurements, assessments, trainer notes.
              </p>
            </motion.div>
            <motion.div
              className="group bg-white p-8 rounded-2xl shadow-md border-t-4 border-teal-400 transition-all cursor-pointer hover:bg-teal-600 hover:border-teal-400"
              variants={{
                hidden: { opacity: 0, y: 50 },
                visible: { opacity: 1, y: 0 },
              }}
              whileHover={{ scale: 1.05, boxShadow: "0 10px 15px rgba(0,0,0,0.1)" }}
              transition={{ duration: 0.3 }}
            >
              <Users className="h-12 w-12 text-teal-500 mb-4 group-hover:text-teal-100" />
              <h3 className="text-xl font-semibold mb-2 group-hover:text-white">Trainer Management</h3>
              <p className="text-teal-700 group-hover:text-teal-50">Manage credentials, schedules, payroll, and performance for your staff and freelancers.</p>
              <p className="text-teal-600 mt-2 max-h-0 overflow-hidden group-hover:max-h-40 transition-all duration-300 ease-in-out group-hover:text-teal-50">
                Trainer profiles, certifications, scheduling, payroll calculation, performance reviews.
              </p>
            </motion.div>
            <motion.div
              className="group bg-white p-8 rounded-2xl shadow-md border-t-4 border-teal-400 transition-all cursor-pointer hover:bg-teal-600 hover:border-teal-400"
              variants={{
                hidden: { opacity: 0, y: 50 },
                visible: { opacity: 1, y: 0 },
              }}
              whileHover={{ scale: 1.05, boxShadow: "0 10px 15px rgba(0,0,0,0.1)" }}
              transition={{ duration: 0.3 }}
            >
              <Calendar className="h-12 w-12 text-teal-500 mb-4 group-hover:text-teal-100" />
              <h3 className="text-xl font-semibold mb-2 group-hover:text-white">Analytics & Growth</h3>
              <p className="text-teal-700 group-hover:text-teal-50">Live dashboards, reporting, attendance insights, revenue, and growth KPIs at your fingertips.</p>
              <p className="text-teal-600 mt-2 max-h-0 overflow-hidden group-hover:max-h-40 transition-all duration-300 ease-in-out group-hover:text-teal-50">
                Real-time metrics, custom reports, member retention analysis, revenue forecasting.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>
    
      {/* Why Us Section */}
      <section id="whyus" className="py-20 bg-gradient-to-r from-teal-100 via-teal-100 to-teal-50 flex-items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            className="text-4xl font-extrabold text-center text-teal-800 mb-8"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            Why Choose GSM ?
          </motion.h2>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.3,
                },
              },
            }}
          >
            <motion.div
              className="bg-white rounded-2xl p-8 shadow-lg border border-teal-100"
              variants={{
                hidden: { opacity: 0, y: 50 },
                visible: { opacity: 1, y: 0 },
              }}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <h3 className="text-xl font-semibold text-teal-700 mb-3">All-In-One Solution</h3>
              <p className="text-teal-700">No extra logins, no spreadsheets, no juggling spreadsheets or different apps — manage your club, trainers, sessions, sales and more in one platform.</p>
            </motion.div>
            <motion.div
              className="bg-white rounded-2xl p-8 shadow-lg border border-teal-100"
              variants={{
                hidden: { opacity: 0, y: 50 },
                visible: { opacity: 1, y: 0 },
              }}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <h3 className="text-xl font-semibold text-teal-700 mb-3">Flexible For Any Gym</h3>
              <p className="text-teal-700">From boutique studios to large chains, GMS adapts to memberships, trials, pricing plans, and unique business models.</p>
            </motion.div>
            <motion.div
              className="bg-white rounded-2xl p-8 shadow-lg border border-teal-100"
              variants={{
                hidden: { opacity: 0, y: 50 },
                visible: { opacity: 1, y: 0 },
              }}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <h3 className="text-xl font-semibold text-teal-700 mb-3">Support That Lifts You</h3>
              <p className="text-teal-700">24/7 expert support, onboarding guidance, and a resource library to help your gym thrive every day.</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-extrabold text-teal-900 mb-4">About GSM</h2>
            <p className="text-xl text-teal-700 max-w-3xl mx-auto">
              GSM was built by fitness professionals and software experts to power the world's best gyms. We're here to make management simpler, members happier, and results real.
            </p>
          </motion.div>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.4,
                },
              },
            }}
          >
            <motion.div
              variants={{
                hidden: { opacity: 0, x: -50 },
                visible: { opacity: 1, x: 0 },
              }}
            >
              <h3 className="text-2xl font-semibold mb-4 text-teal-700">Our Mission</h3>
              <p className="text-teal-800 mb-6">
                To empower fitness businesses with world-class technology that strengthens what matters most: community, results, and growth.
              </p>
              <h3 className="text-2xl font-semibold mb-4 text-teal-700">What Sets Us Apart?</h3>
              <ul className="text-teal-700 space-y-2">
                <li>• Designed by fitness professionals, built by developers</li>
                <li>• Ultra-fast support, real onboarding</li>
                <li>• Built for scale: Single studios to multi-city brands</li>
                <li>• Secure, reliable, and constantly improving</li>
              </ul>
            </motion.div>
            <motion.div
              className="bg-gradient-to-br from-teal-50 to-teal-100 p-8 rounded-2xl shadow-md"
              variants={{
                hidden: { opacity: 0, x: 50 },
                visible: { opacity: 1, x: 0 },
              }}
            >
              <h3 className="text-xl font-semibold mb-4 text-teal-800">Key Features</h3>
              <div className="space-y-4">
                <div className="flex items-center">
                  <Users className="h-6 w-6 text-teal-500 mr-3" />
                  <span>Member Automation</span>
                </div>
                <div className="flex items-center">
                  <Calendar className="h-6 w-6 text-teal-500 mr-3" />
                  <span>Auto Reminders</span>
                </div>
                <div className="flex items-center">
                  <ShoppingBag className="h-6 w-6 text-teal-500 mr-3" />
                  <span>Point of Sale</span>
                </div>
                <div className="flex items-center">
                  <Dumbbell className="h-6 w-6 text-teal-500 mr-3" />
                  <span>Goal Tracking</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Contact Us Section */}
      <section id="contact" className="py-20 bg-teal-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            className="text-3xl md:text-4xl font-extrabold text-center text-teal-900 mb-12"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            Contact Us
          </motion.h2>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-12"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.4,
                },
              },
            }}
          >
            <motion.div
              variants={{
                hidden: { opacity: 0, x: -50 },
                visible: { opacity: 1, x: 0 },
              }}
            >
              <h3 className="text-2xl font-semibold mb-6 text-teal-700">We're Here To Help</h3>
              <div className="space-y-4">
                <div className="flex items-center">
                  <Mail className="h-6 w-6 text-teal-500 mr-3" />
                  <span>support@Gymmanagesystem.com</span>
                </div>
                <div className="flex items-center">
                  <Phone className="h-6 w-6 text-teal-500 mr-3" />
                  <span>+91 98765 43210</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="h-6 w-6 text-teal-500 mr-3" />
                  <span>Sanjay Palace, Shoe Market, 282002</span>
                </div>
              </div>
            </motion.div>
            <motion.div
              className="bg-white p-6 rounded-2xl shadow border-t-4 border-teal-200"
              variants={{
                hidden: { opacity: 0, x: 50 },
                visible: { opacity: 1, x: 0 },
              }}
            >
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-teal-800 mb-1">Name</label>
                  <input type="text" className="w-full px-3 py-2 border border-teal-200 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-400" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-teal-800 mb-1">Email</label>
                  <input type="email" className="w-full px-3 py-2 border border-teal-200 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-400" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-teal-800 mb-1">Message</label>
                  <textarea rows="4" className="w-full px-3 py-2 border border-teal-200 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-400"></textarea>
                </div>
                <button type="submit" className="w-full bg-gradient-to-r from-teal-600 to-teal-600 text-white py-2 px-4 rounded-lg shadow hover:from-teal-700 hover:to-teal-700 font-bold transition">
                  Send Message
                </button>
              </form>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <motion.footer
        className="bg-gradient-to-br from-teal-800 via-teal-900 to-teal-800 text-white py-12"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-4 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.2,
                },
              },
            }}
          >
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 },
              }}
            >
              <div className="flex items-center space-x-2 mb-4">
                <Dumbbell className="h-8 w-8 text-teal-400" />
                <span className="text-xl font-bold">GSM </span>
              </div>
              <p className="text-teal-100">Empowering gyms with innovative fitness management solutions for a stronger tomorrow.</p>
            </motion.div>
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 },
              }}
            >
              <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-teal-100">
                <li><button onClick={() => scrollToSection('home')} className="hover:text-white">Home</button></li>
                <li><button onClick={() => scrollToSection('services')} className="hover:text-white">Features</button></li>
                <li><button onClick={() => scrollToSection('about')} className="hover:text-white">About</button></li>
                <li><button onClick={() => scrollToSection('contact')} className="hover:text-white">Contact</button></li>
              </ul>
            </motion.div>
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 },
              }}
            >
              <h3 className="text-lg font-semibold mb-4">GSM Toolkit</h3>
              <ul className="space-y-2 text-teal-100">
                <li>Membership CRM</li>
                <li>Class & Trainer Scheduler</li>
                <li>POS & Sales</li>
                <li>Analytics Reports</li>
              </ul>
            </motion.div>
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 },
              }}
            >
              <h3 className="text-lg font-semibold mb-4">Contact</h3>
              <ul className="space-y-2 text-teal-100">
                <li>support@Gymmanagesystem.com</li>
                <li>+91 98765 43210</li>
                <li>Sanjay Palace , Shoe Market</li>
                <li>282002</li>
              </ul>
            </motion.div>
          </motion.div>
          <motion.div
            className="border-t border-teal-700 mt-8 pt-8 text-center text-teal-100"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            viewport={{ once: true }}
          >
            <p>&copy; {new Date().getFullYear()} GSM . All rights reserved.</p>
          </motion.div>
        </div>
      </motion.footer>

      {/* Demo Modal */}
      {showDemo && (
        <div
          className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50"
          onContextMenu={(e) => e.preventDefault()}
        >
          <div className="bg-white rounded-lg shadow-2xl w-11/12 h-5/6 flex overflow-hidden relative">
            <div className="absolute top-2 left-2 text-red-500 font-bold text-sm bg-yellow-200 px-2 py-1 rounded">
              DEMO
            </div>
            <Sidebar demo={true} />
            <div className="flex-1 p-6 bg-teal-50">
              <h2 className="text-2xl font-bold mb-6 text-teal-800">Dashboard Preview</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-blue-100 p-6 rounded-lg shadow-md">
                  <h3 className="font-semibold text-blue-800">Total Members</h3>
                  <p className="text-2xl font-bold text-blue-600">1,250</p>
                </div>
                <div className="bg-green-100 p-6 rounded-lg shadow-md">
                  <h3 className="font-semibold text-green-800">Active Trainers</h3>
                  <p className="text-2xl font-bold text-green-600">15</p>
                </div>
                <div className="bg-yellow-100 p-6 rounded-lg shadow-md">
                  <h3 className="font-semibold text-yellow-800">Revenue This Month</h3>
                  <p className="text-2xl font-bold text-yellow-600">$45,000</p>
                </div>
                <div className="bg-purple-100 p-6 rounded-lg shadow-md">
                  <h3 className="font-semibold text-purple-800">Classes Today</h3>
                  <p className="text-2xl font-bold text-purple-600">8</p>
                </div>
                <div className="bg-pink-100 p-6 rounded-lg shadow-md">
                  <h3 className="font-semibold text-pink-800">Products Sold</h3>
                  <p className="text-2xl font-bold text-pink-600">320</p>
                </div>
                <div className="bg-indigo-100 p-6 rounded-lg shadow-md">
                  <h3 className="font-semibold text-indigo-800">Support Tickets</h3>
                  <p className="text-2xl font-bold text-indigo-600">5</p>
                </div>
              </div>
            </div>
            <button
              onClick={() => setShowDemo(false)}
              className="absolute top-4 right-4 bg-red-500 hover:bg-red-600 text-white p-3 rounded-full shadow-lg transition-colors"
            >
              <X size={24} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
