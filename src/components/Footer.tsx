"use client";
import React from "react";
import { FaGithub, FaFacebook, FaTiktok } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-10 pb-6 mt-10">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-3">My Portfolio</h2>
          <p className="text-sm text-gray-400">
            Building modern, scalable, and responsive web apps with Next.js, TypeScript, and Tailwind CSS.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li><a href="/" className="hover:text-white">Home</a></li>
            <li><a href="/about" className="hover:text-white">About</a></li>
            <li><a href="/projects" className="hover:text-white">Projects</a></li>
            <li><a href="/contact" className="hover:text-white">Contact</a></li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Follow Me</h3>
          <div className="flex gap-4">
            <a href="https://github.com" target="_blank" className="hover:text-white">
              <FaGithub size={22} />
            </a>
            <a href="https://facebook.com" target="_blank" className="hover:text-white">
              <FaFacebook size={22} />
            </a>
            <a href="https://tiktok.com" target="_blank" className="hover:text-white">
              <FaTiktok size={22} />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mt-8 border-t border-gray-700 pt-4 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} My Portfolio. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
