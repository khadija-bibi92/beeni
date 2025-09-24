
"use client";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

export default function RoomDecoration() {
  return (
    <main className="bg-gray-50 text-gray-900">
      {/* Navbar */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <nav className="container mx-auto flex justify-between items-center p-4">
          <h1 className="text-2xl font-bold text-purple-700 italic">🪞 RoomDecor</h1>
          <ul className="flex gap-6 text-lg italic">
            <li><Link href="#home" className="hover:text-purple-600">Home</Link></li>
            <li><Link href="#about" className="hover:text-purple-600">About</Link></li>
            <li><Link href="#services" className="hover:text-purple-600">Services</Link></li>
            <li><Link href="#contact" className="hover:text-purple-600">Contact</Link></li>
          </ul>
        </nav>
      </header>

      {/* Banner Section with 2 Images */}
      <section id="home" className="relative h-[70vh] overflow-hidden">
        <motion.div
          className="absolute w-full h-full"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
        >
          <Image
            src="/pic.jpg"
            alt="Modern Room 1"
            layout="fill"
            objectFit="cover"
          />
        </motion.div>
        <motion.div
          className="absolute w-full h-full"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 3 }}
        >
          <Image
            src="/image.jpg"
            alt="Modern Room 2"
            layout="fill"
            objectFit="cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center text-center text-white">
          <div>
            <h2 className="text-5xl font-extrabold italic mb-4">Beautiful Room Decorations</h2>
            <p className="text-lg italic mb-6">
              Modern & Stylish Interiors for Your Comfort ✨
            </p>
            <a
              href="#contact"
              className="bg-white text-purple-700 px-6 py-3 rounded-full font-semibold hover:bg-gray-200 transition"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="container mx-auto py-20 text-center">
        <motion.h2
          className="text-3xl font-bold italic text-purple-700 mb-6"
          initial={{ y: -30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          About Us
        </motion.h2>
        <motion.p
          className="text-lg italic max-w-2xl mx-auto text-gray-700"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          At RoomDecor, we specialize in modern room decoration and interior design.
          Our goal is to transform your spaces into stylish, comfortable, and
          functional environments.
        </motion.p>
        <div className="mt-8 flex justify-center gap-6">
          <motion.div whileHover={{ scale: 1.05 }}>
            <Image
              src="/bb.jpg"
              alt="Room Decoration 1"
              width={300}
              height={200}
              className="rounded-xl shadow"
            />
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }}>
            <Image
              src="/pic.jpg"
              alt="Room Decoration 2"
              width={300}
              height={200}
              className="rounded-xl shadow"
            />
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="container mx-auto py-20 text-center">
        <h2 className="text-3xl font-bold italic text-purple-700 mb-6">Contact Us</h2>
        <form className="max-w-md mx-auto bg-white p-6 rounded-2xl shadow space-y-4">
          <input type="text" placeholder="Your Name" className="w-full border p-2 rounded-md" />
          <input type="email" placeholder="Your Email" className="w-full border p-2 rounded-md" />
          <textarea placeholder="Your Message" className="w-full border p-2 rounded-md"></textarea>
          <button className="bg-purple-700 text-white px-6 py-2 rounded-full hover:bg-purple-800 transition">
            Send Message
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="bg-gray-200 py-6 text-center">
        <p className="text-gray-700 italic">
          © 2025 RoomDecor. All rights reserved.
        </p>
      </footer>
    </main>
  );
}
