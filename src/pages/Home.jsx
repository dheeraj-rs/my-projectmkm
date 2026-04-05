import React from 'react';

const Home = () => {
  return (
    <div dangerouslySetInnerHTML={{ __html: `<footer data-component-name="FOOTER 1" class="bg-gray-900 dark:bg-black text-white py-16 px-4 sm:px-6 lg:px-8" data-sidebar-id="Footer-0" style="position: relative;">
  <div class="max-w-7xl mx-auto">
    <div class="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-gray-800">
      <!-- Brand -->
      <div class="md:col-span-2">
        <div class="flex items-center gap-2 mb-4">
          <div class="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">D</div>
          <span class="font-bold text-xl">Dheeraj<span class="text-blue-400">.</span></span>
        </div>
        <p class="text-gray-400 text-sm leading-relaxed max-w-sm">Full-stack developer and designer crafting modern web experiences that drive results. Open to exciting opportunities.</p>
        <div class="flex gap-4 mt-6">
          <a href="#" class="w-10 h-10 bg-gray-800 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-colors">
            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"></path></svg>
          </a>
          <a href="#" class="w-10 h-10 bg-gray-800 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-colors">
            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"></path></svg>
          </a>
          <a href="#" class="w-10 h-10 bg-gray-800 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-colors">
            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"></path></svg>
          </a>
        </div>
      </div>
      <!-- Quick Links -->
      <div>
        <h3 class="font-bold text-white mb-4 text-sm uppercase tracking-widest">Navigation</h3>
        <ul class="space-y-3">
          <li><a href="#about" class="text-gray-400 hover:text-white text-sm transition-colors" style="position: relative;">About</a></li>
          <li><a href="#projects" class="text-gray-400 hover:text-white text-sm transition-colors" style="position: relative;">Projects</a></li>
          <li><a href="#skills" class="text-gray-400 hover:text-white text-sm transition-colors">Skills</a></li>
          <li><a href="#services" class="text-gray-400 hover:text-white text-sm transition-colors">Services</a></li>
          <li><a href="#contact" class="text-gray-400 hover:text-white text-sm transition-colors">Contact</a></li>
        </ul>
      </div>
      <!-- Services -->
      <div>
        <h3 class="font-bold text-white mb-4 text-sm uppercase tracking-widest">Services</h3>
        <ul class="space-y-3">
          <li><a href="#" class="text-gray-400 hover:text-white text-sm transition-colors" style="position: relative;">Web Development</a></li>
          <li><a href="#" class="text-gray-400 hover:text-white text-sm transition-colors" style="position: relative;">UI/UX Design</a></li>
          <li><a href="#" class="text-gray-400 hover:text-white text-sm transition-colors">Mobile Apps</a></li>
          <li><a href="#" class="text-gray-400 hover:text-white text-sm transition-colors">AI Integration</a></li>
          <li><a href="#" class="text-gray-400 hover:text-white text-sm transition-colors" style="position: relative;">Consulting</a></li>
        </ul>
      </div>
    </div>
    <div class="pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
      <p class="text-gray-500 text-sm">© 2024 Dheeraj. All rights reserved.</p>
      <p class="text-gray-600 text-xs">Built with ❤️ using Next.js &amp; Tailwind CSS</p>
    </div>
  </div>
</footer>
<section data-component-name="SERVICES 1" class="bg-white dark:bg-gray-900 py-24 px-4 sm:px-6 lg:px-8" data-sidebar-id="Services-0" style="position: relative;">
  <div class="max-w-7xl mx-auto">
    <div class="text-center mb-16">
      <div class="inline-block px-4 py-2 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full text-sm font-semibold mb-4">What I Offer</div>
      <h2 class="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">Services</h2>
      <p class="text-lg text-gray-500 dark:text-gray-400 max-w-xl mx-auto">Comprehensive solutions to help your business grow digitally.</p>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      <div class="group p-8 bg-gray-50 dark:bg-gray-800 rounded-2xl hover:bg-blue-600 transition-all duration-300 cursor-pointer">
        <div class="w-14 h-14 bg-blue-100 dark:bg-blue-900/50 group-hover:bg-blue-500 rounded-2xl flex items-center justify-center mb-6 transition-colors duration-300">
          <svg class="w-7 h-7 text-blue-600 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path></svg>
        </div>
        <h3 class="text-xl font-bold text-gray-900 dark:text-white group-hover:text-white mb-3 transition-colors">Web Development</h3>
        <p class="text-gray-500 dark:text-gray-400 group-hover:text-blue-100 transition-colors text-sm leading-relaxed">Custom web applications built with modern frameworks. Fast, scalable, and maintainable codebases.</p>
      </div>
      <div class="group p-8 bg-gray-50 dark:bg-gray-800 rounded-2xl hover:bg-purple-600 transition-all duration-300 cursor-pointer">
        <div class="w-14 h-14 bg-purple-100 dark:bg-purple-900/50 group-hover:bg-purple-500 rounded-2xl flex items-center justify-center mb-6 transition-colors duration-300">
          <svg class="w-7 h-7 text-purple-600 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"></path></svg>
        </div>
        <h3 class="text-xl font-bold text-gray-900 dark:text-white group-hover:text-white mb-3 transition-colors">UI/UX Design</h3>
        <p class="text-gray-500 dark:text-gray-400 group-hover:text-purple-100 transition-colors text-sm leading-relaxed">User-centered design that converts. From wireframes to polished interfaces that users love.</p>
      </div>
      <div class="group p-8 bg-gray-50 dark:bg-gray-800 rounded-2xl hover:bg-green-600 transition-all duration-300 cursor-pointer">
        <div class="w-14 h-14 bg-green-100 dark:bg-green-900/50 group-hover:bg-green-500 rounded-2xl flex items-center justify-center mb-6 transition-colors duration-300">
          <svg class="w-7 h-7 text-green-600 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"></path></svg>
        </div>
        <h3 class="text-xl font-bold text-gray-900 dark:text-white group-hover:text-white mb-3 transition-colors">Cloud &amp; DevOps</h3>
        <p class="text-gray-500 dark:text-gray-400 group-hover:text-green-100 transition-colors text-sm leading-relaxed">Scalable infrastructure, CI/CD pipelines, and cloud deployments on AWS, GCP, and Azure.</p>
      </div>
      <div class="group p-8 bg-gray-50 dark:bg-gray-800 rounded-2xl hover:bg-orange-500 transition-all duration-300 cursor-pointer">
        <div class="w-14 h-14 bg-orange-100 dark:bg-orange-900/50 group-hover:bg-orange-400 rounded-2xl flex items-center justify-center mb-6 transition-colors duration-300">
          <svg class="w-7 h-7 text-orange-500 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 18h.01M8 21h8a2 2 0 002-2v-2a2 2 0 00-2-2H8a2 2 0 00-2 2v2a2 2 0 002 2zM12 3v9m0 0l-3-3m3 3l3-3"></path></svg>
        </div>
        <h3 class="text-xl font-bold text-gray-900 dark:text-white group-hover:text-white mb-3 transition-colors">Mobile Apps</h3>
        <p class="text-gray-500 dark:text-gray-400 group-hover:text-orange-100 transition-colors text-sm leading-relaxed">Cross-platform mobile apps with React Native for iOS and Android, with native feel.</p>
      </div>
      <div class="group p-8 bg-gray-50 dark:bg-gray-800 rounded-2xl hover:bg-red-500 transition-all duration-300 cursor-pointer">
        <div class="w-14 h-14 bg-red-100 dark:bg-red-900/50 group-hover:bg-red-400 rounded-2xl flex items-center justify-center mb-6 transition-colors duration-300">
          <svg class="w-7 h-7 text-red-500 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>
        </div>
        <h3 class="text-xl font-bold text-gray-900 dark:text-white group-hover:text-white mb-3 transition-colors">SEO &amp; Performance</h3>
        <p class="text-gray-500 dark:text-gray-400 group-hover:text-red-100 transition-colors text-sm leading-relaxed">Technical SEO audits and performance optimization for faster load times and better rankings.</p>
      </div>
      <div class="group p-8 bg-gray-50 dark:bg-gray-800 rounded-2xl hover:bg-indigo-600 transition-all duration-300 cursor-pointer">
        <div class="w-14 h-14 bg-indigo-100 dark:bg-indigo-900/50 group-hover:bg-indigo-500 rounded-2xl flex items-center justify-center mb-6 transition-colors duration-300">
          <svg class="w-7 h-7 text-indigo-600 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path></svg>
        </div>
        <h3 class="text-xl font-bold text-gray-900 dark:text-white group-hover:text-white mb-3 transition-colors">AI Integration</h3>
        <p class="text-gray-500 dark:text-gray-400 group-hover:text-indigo-100 transition-colors text-sm leading-relaxed">Integrate GPT, Claude, and custom AI models into your products for intelligent automation.</p>
      </div>
    </div>
  </div>
</section>
` }} />
  );
};

export default Home;