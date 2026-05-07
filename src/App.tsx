import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import colors from './assets/colors.json'

interface repo {
  full_name: string,
  description: string,
  html_url: string,
  stargazers_count: number,
  forks_count: number,
  language: string
}

async function getRandomRepo() {
  const fallbackRepo: repo = {
    full_name: "QuillCrypt/landing",
    description: "Landing page for QuillCrypt",
    html_url: "https://github.com/QuillCrypt/landing",
    stargazers_count: 0,
    forks_count: 0,
    language: "TypeScript"
  }
  const repos: repo[] = await fetch("https://api.github.com/users/QuillCrypt/repos")
  .then(res => res.ok ? res.json() : [])
  .catch(() => [])
  const repo = repos[Math.floor(Math.random() * repos.length)] ?? fallbackRepo;
  return repo
}

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-outline-variant/30">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-3xl icon-fill">shield</span>
          <span className="font-display text-xl font-bold text-on-surface">QuillCrypt</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-on-surface-variant font-label-md">
          <a href="#features" className="hover:text-primary transition-colors">Features</a>
          <a href="#github" className="hover:text-primary transition-colors">GitHub Integration</a>
        </div>
        <button disabled className="bg-primary disabled:bg-gray-800 disabled:cursor-not-allowed text-on-primary disabled:text-on-background px-6 py-2 rounded-full font-label-md hover:bg-primary-container transition-all">
          Coming soon
        </button>
      </div>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 px-6 overflow-hidden min-h-[90vh] flex items-center">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] max-w-[800px] max-h-[800px] bg-primary-container/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10 flex flex-col items-center text-center lg:flex-row-reverse lg:text-left lg:justify-between w-full gap-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative mb-12 lg:mb-0 flex flex-col items-center justify-center lg:w-1/2 shrink-0"
        >
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mb-8 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary font-label-sm text-sm"
          >
            Releasing soon...
          </motion.div>

          <div className="relative flex items-center justify-center">
            {/* Responsive Circle Container */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 
            w-[240px] h-[240px] 
            sm:w-[320px] sm:h-[320px] 
            md:w-[400px] md:h-[400px] 
            lg:w-[420px] lg:h-[420px] 
            xl:w-[540px] xl:h-[540px] 
            border border-primary/20 rounded-full animate-[spin_60s_linear_infinite] opacity-30 transition-all duration-300">
            </div>

            {/* Centered ASCII Art */}
            <div className="relative z-10 flex items-center justify-center">
              <pre className="font-mono text-[4px] sm:text-[5px] md:text-[6.5px] lg:text-[7px] xl:text-[9px] leading-[1.1] text-primary whitespace-pre select-none pointer-events-none drop-shadow-[0_0_15px_rgba(157,202,255,0.4)] transition-all duration-300">
                {`.==.                                             
    =*+%@%#:                                        
     +#+:+@@                                        
     .##-+@@%.                                      
      .-*%%%--%#-                                   
          ..@@@@@%%+                                
        :  -@@@-#@@%%%-                             
         =%*+%@@%-=%@%%%-                           
            =%@@@@@-:%@%%*                          
           +%#*+=*@@#.+@%%+                         
             .=#%@@@@@ -@@%.                        
              -*++*+%@#.%@%-                        
                .+#%@@%.%@@:    ..+%@@%=.           
                     ..-@@#   .%@@@@@@@@@@#         
                      =@@% *% %@@-      +%@@-       
                    :%@@*. +%@.=          #@@:      
                  =%%%*.   .*@+           -%@#      
               -#%%%-       +%#           .%@%      
             -###=          +%#           .%@%.     
           .***:            :--            =+-      
          :**-            =#%%%%@@@@@@%%%%%##*+:    
         .+*.            *%-                  -#-   
         -+-            .##.#%%%%@@@@@@@@@@%%+.#+   
         =+              **.*%%%%%%+..#@@@@@%+.%+   
         =+              **.*#%%%%*   .%@@@@@*.%*   
         .+:             *+ *###%%%=  #@@@@@@*.@*   
          -+             ++ +#####%-  +@@@@@@#:@#   
           =+.           ++ +**####***#%@@@@@#:@#   
            .=-          =+ =****###%%%%%%@@@+:@#   
               --.       .+=.                -%@.   
                   :-.     :++++****#####%%%%%:`}
              </pre>
            </div>
          </div>
        </motion.div>

        <div className="lg:w-1/2 flex flex-col items-center lg:items-start">
          <motion.h1
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-display text-4xl md:text-5xl lg:text-7xl text-on-surface mb-6 leading-[1.1]"
          >
            Secure, Professional <br className="hidden lg:block" /> Messaging for Teams
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="font-body-lg text-body-lg text-on-surface-variant mb-6 max-w-xl"
          >
            Experience lightning-fast, deeply secure messaging engineered for professional teams.
            Connect seamlessly, collaborate efficiently, and communicate with absolute confidence.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mb-8"
          >
            <p className="font-display italic text-primary text-xl opacity-90">
              "Lock your thoughts, keep the quill..."
            </p>
            <p className="text-outline text-sm mt-2 flex items-center gap-2">
              <span className="material-symbols-outlined text-[16px]">code</span>
              100% Open Source & Transparent
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <button className="bg-primary-container text-on-primary-container px-10 py-4 rounded-full font-label-md text-lg hover:bg-primary-fixed hover:-translate-y-1 transition-all flex items-center justify-center gap-2 group shadow-xl" onClick={() => window.open("https://github.com/QuillCrypt", "_blank")}>
              Follow Us
              <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform icon-fill">notifications</span>
            </button>
            <button className="bg-surface-container-high text-on-surface border border-outline-variant/50 px-10 py-4 rounded-full font-label-md text-lg hover:bg-surface-bright transition-all flex items-center justify-center" onClick={() => window.open("https://github.com/orgs/QuillCrypt/repositories", "_blank")}>
              View Source
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Features = () => {
  const features = [
    {
      icon: "lock",
      title: "End-to-End Encryption",
      desc: "Your conversations are shielded with industry-standard encryption protocols. Only you and your recipients can read your messages."
    },
    {
      icon: "github",
      title: "GitHub First",
      desc: "Seamlessly share repositories, profiles, and code snippets directly within your chats. Built by developers, for developers."
    },
    {
      icon: "bolt",
      title: "High Performance",
      desc: "Native desktop and mobile apps built with Tauri and Go ensure a responsive experience that doesn't bloat your system."
    }
  ];

  return (
    <section id="features" className="py-24 px-6 bg-surface-container-lowest">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl text-on-surface mb-4">Engineered for Security</h2>
          <p className="text-on-surface-variant max-w-xl mx-auto">Modern communication tools shouldn't compromise on privacy or performance.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-surface-container p-8 rounded-2xl border border-outline-variant/30 hover:border-primary/50 transition-colors group"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-3xl">{f.icon}</span>
              </div>
              <h3 className="font-h2 text-xl text-on-surface mb-4">{f.title}</h3>
              <p className="text-on-surface-variant leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const GithubIntegration = () => {
  const [repo, setRepo] = useState<repo>();

  useEffect(() => {
    getRandomRepo().then(setRepo);
  }, []);

  return (
    <section id="github" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
        <div className="flex-1">
          <h2 className="font-display text-4xl text-on-surface mb-6">Built-in GitHub Ecosystem</h2>
          <p className="text-on-surface-variant text-lg mb-8 leading-relaxed">
            QuillCrypt integrates deeply with GitHub. Share repositories and profiles that render natively as interactive widgets.
            Follow users, star repos, and manage permissions without ever leaving the conversation.
          </p>
          <ul className="space-y-4">
            {[
              "Interactive Repo Widgets",
              "Rich Profile Previews",
              "Granular Permission Management",
              "Developer-First Workflow"
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-on-surface">
                <span className="material-symbols-outlined text-primary">check_circle</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex-1 relative">
          <div className="bg-surface-container p-4 rounded-xl border border-outline-variant/30 shadow-2xl">
            <div className="bg-surface-container-lowest border border-outline-variant/40 rounded-lg p-4 w-full">
              <div className="flex items-start gap-3 mb-2">
                <span className="material-symbols-outlined text-outline mt-0.5">folder</span>
                <div>
                  <h3 className="font-h2 text-primary text-[16px] leading-tight hover:underline cursor-pointer">
                    <a href={repo?.html_url} target="_blank" rel="noreferrer">
                      {repo?.full_name}
                    </a>
                  </h3>
                  <p className="font-body-md text-on-surface-variant text-[13px] mt-1 leading-snug">
                    {repo?.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 mt-4 mb-4">
                <div className="flex items-center gap-1.5 text-on-surface-variant">
                  <span className="material-symbols-outlined text-[16px]">star</span>
                  <span className="font-label-md text-[12px]">{repo?.stargazers_count ?? 0}</span>
                </div>
                <div className="flex items-center gap-1.5 text-on-surface-variant">
                  <span className="material-symbols-outlined text-[16px]">account_tree</span>
                  <span className="font-label-md text-[12px]">{repo?.forks_count ?? 0}</span>
                </div>
                <div className="flex items-center gap-1.5 text-on-surface-variant ml-auto">
                  <div 
                    className="w-2.5 h-2.5 rounded-full" 
                    style={{ backgroundColor: repo?.language ? (colors as Record<string, any>)[repo.language].color : "#000000" }}
                  ></div>
                  <span className="font-label-md text-[12px]">{repo?.language}</span>
                </div>
              </div>

              <div className="flex gap-2 w-full pt-3 border-t border-outline-variant/30">
                <button 
                  onClick={() => repo && window.open(repo.html_url, '_blank')}
                  className="flex-1 flex justify-center items-center gap-2 bg-surface-container-high text-on-surface font-label-md py-1.5 px-3 rounded-md border border-outline-variant/50 hover:bg-surface-bright transition-colors"
                >
                  <span className="material-symbols-outlined text-[18px]">star</span>
                  Star
                </button>
                <button 
                  onClick={() => repo && window.open(`${repo.html_url}/fork`, '_blank')}
                  className="flex-1 flex justify-center items-center gap-2 bg-surface-container-high text-on-surface font-label-md py-1.5 px-3 rounded-md border border-outline-variant/50 hover:bg-surface-bright transition-colors"
                >
                  <span className="material-symbols-outlined text-[18px]">account_tree</span>
                  Fork
                </button>
              </div>
            </div>
          </div>
          <div className="absolute -top-10 -right-10 hidden xl:block">
            <div className="bg-surface-container-lowest border border-outline-variant/40 rounded-lg p-4 w-[280px] shadow-2xl">
              <div className="flex items-center gap-4 mb-3">
                <img
                  alt="Avatar"
                  className="w-12 h-12 rounded-full border border-outline-variant/50"
                  src="https://avatars.githubusercontent.com/u/86161882?v=4"
                  crossOrigin='anonymous'
                />
                <div>
                  <h3 className="font-h2 text-on-surface text-[14px]">Soumalya Ghosh</h3>
                  <span className="font-body-md text-outline text-[12px]">@ServerDeveloper9447</span>
                </div>
              </div>
              <button className="w-full bg-primary text-on-primary text-[12px] font-bold py-1.5 rounded transition-colors" onClick={() => window.open("https://github.com/ServerDeveloper9447", "_blank")}>
                Follow
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const CTA = () => {
  return (
    <section className="py-24 px-6 bg-primary-container/10 border-t border-outline-variant/20">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="font-display text-4xl text-on-surface mb-8">Ready to secure your communications?</h2>
        <div className="flex flex-col sm:flex-row justify-center gap-6">
          <button disabled className="bg-primary disabled:bg-gray-800 disabled:text-on-background disabled:cursor-not-allowed text-on-primary px-12 py-4 rounded-full font-label-md text-lg hover:bg-primary-container transition-all shadow-xl shadow-primary/10">
            Get Started
          </button>
          <button className="bg-transparent text-on-surface border border-outline-variant px-12 py-4 rounded-full font-label-md text-lg hover:bg-surface-container transition-all" onClick={() => window.open("https://github.com/orgs/QuillCrypt/repositories", "_blank")}>
            See Source Code
          </button>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 px-6 border-t border-outline-variant/20">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary icon-fill">shield</span>
          <span className="font-display font-bold text-on-surface">QuillCrypt</span>
        </div>
        <div className="flex gap-8 text-outline text-sm">
          {/* <a href="privacy" className="hover:text-primary transition-colors">Privacy Policy</a>
          <a href="tos" className="hover:text-primary transition-colors">Terms of Service</a> */}
          <a href="https://github.com/QuillCrypt" target='_blank' className="hover:text-primary transition-colors">GitHub</a>
        </div>
        <div className="text-outline text-sm">
          © 2026 QuillCrypt. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Features />
      <GithubIntegration />
      <CTA />
      <Footer />
    </div>
  );
}

export default App;
