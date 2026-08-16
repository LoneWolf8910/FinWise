// // import { useState } from 'react'
// // import reactLogo from './assets/react.svg'
// // import viteLogo from './assets/vite.svg'
// // import heroImg from './assets/hero.png'
// // import './App.css'

// // function App() {
// //   const [count, setCount] = useState(0)

// //   return (
// //     <>
// //       <section id="center">
// //         <div className="hero">
// //           <img src={heroImg} className="base" width="170" height="179" alt="" />
// //           <img src={reactLogo} className="framework" alt="React logo" />
// //           <img src={viteLogo} className="vite" alt="Vite logo" />
// //         </div>
// //         <div>
// //           <h1>Get started</h1>
// //           <p>
// //             Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
// //           </p>
// //         </div>
// //         <button
// //           type="button"
// //           className="counter"
// //           onClick={() => setCount((count) => count + 1)}
// //         >
// //           Count is {count}
// //         </button>
// //       </section>

// //       <div className="ticks"></div>

// //       <section id="next-steps">
// //         <div id="docs">
// //           <svg className="icon" role="presentation" aria-hidden="true">
// //             <use href="/icons.svg#documentation-icon"></use>
// //           </svg>
// //           <h2>Documentation</h2>
// //           <p>Your questions, answered</p>
// //           <ul>
// //             <li>
// //               <a href="https://vite.dev/" target="_blank">
// //                 <img className="logo" src={viteLogo} alt="" />
// //                 Explore Vite
// //               </a>
// //             </li>
// //             <li>
// //               <a href="https://react.dev/" target="_blank">
// //                 <img className="button-icon" src={reactLogo} alt="" />
// //                 Learn more
// //               </a>
// //             </li>
// //           </ul>
// //         </div>
// //         <div id="social">
// //           <svg className="icon" role="presentation" aria-hidden="true">
// //             <use href="/icons.svg#social-icon"></use>
// //           </svg>
// //           <h2>Connect with us</h2>
// //           <p>Join the Vite community</p>
// //           <ul>
// //             <li>
// //               <a href="https://github.com/vitejs/vite" target="_blank">
// //                 <svg
// //                   className="button-icon"
// //                   role="presentation"
// //                   aria-hidden="true"
// //                 >
// //                   <use href="/icons.svg#github-icon"></use>
// //                 </svg>
// //                 GitHub
// //               </a>
// //             </li>
// //             <li>
// //               <a href="https://chat.vite.dev/" target="_blank">
// //                 <svg
// //                   className="button-icon"
// //                   role="presentation"
// //                   aria-hidden="true"
// //                 >
// //                   <use href="/icons.svg#discord-icon"></use>
// //                 </svg>
// //                 Discord
// //               </a>
// //             </li>
// //             <li>
// //               <a href="https://x.com/vite_js" target="_blank">
// //                 <svg
// //                   className="button-icon"
// //                   role="presentation"
// //                   aria-hidden="true"
// //                 >
// //                   <use href="/icons.svg#x-icon"></use>
// //                 </svg>
// //                 X.com
// //               </a>
// //             </li>
// //             <li>
// //               <a href="https://bsky.app/profile/vite.dev" target="_blank">
// //                 <svg
// //                   className="button-icon"
// //                   role="presentation"
// //                   aria-hidden="true"
// //                 >
// //                   <use href="/icons.svg#bluesky-icon"></use>
// //                 </svg>
// //                 Bluesky
// //               </a>
// //             </li>
// //           </ul>
// //         </div>
// //       </section>

// //       <div className="ticks"></div>
// //       <section id="spacer"></section>
// //     </>
// //   )
// // }

// // export default App


// function App() {
//   return (
//     <div className="min-h-screen bg-[#05070a] text-white">
//       <h1 className="text-5xl font-bold text-center pt-20">
//         FinWise
//       </h1>

//       <p className="text-center text-slate-400 mt-4">
//         Think before you pay.
//       </p>
//     </div>
//   )
// }

// export default App

import { ShieldCheck, ArrowRight, ScanSearch, BrainCircuit, GitBranch, LockKeyhole } from "lucide-react";

function App() {
  return (
    <div className="min-h-screen bg-[#05070a] text-white">

      {/* Navbar */}
      <nav className="border-b border-white/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600">
              <ShieldCheck size={21} />
            </div>

            <span className="text-xl font-semibold tracking-tight">
              FinWise
            </span>
          </div>

          <div className="hidden items-center gap-8 text-sm text-slate-400 md:flex">
            <a href="#how-it-works" className="transition hover:text-white">
              How it works
            </a>

            <a href="#security" className="transition hover:text-white">
              Security
            </a>

            <a href="#about" className="transition hover:text-white">
              About
            </a>
          </div>

          <button className="rounded-lg border border-white/10 px-4 py-2 text-sm font-medium transition hover:bg-white/5">
            Launch FinWise
          </button>

        </div>
      </nav>


      {/* Hero */}
      <main>

        <section className="relative overflow-hidden">

          {/* Background glow */}
          <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-blue-600/10 blur-[120px]" />

          <div className="relative mx-auto max-w-5xl px-6 pb-24 pt-28 text-center">

            <div className="mx-auto mb-6 flex w-fit items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/5 px-4 py-2 text-sm text-blue-300">
              <ShieldCheck size={16} />
              AI-powered financial protection
            </div>

            <h1 className="mx-auto max-w-4xl text-5xl font-bold tracking-tight md:text-7xl">
              Think before
              <span className="block text-blue-500">
                you pay.
              </span>
            </h1>

            <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-slate-400">
              FinWise analyzes digital payment requests, detects suspicious
              patterns, explains financial risks, and helps you make safer
              decisions before your money leaves your account.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">

              {/* <button className="flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 font-medium transition hover:bg-blue-500">
                Analyze a transaction
                <ArrowRight size={18} />
              </button> */}
              <a
                href="/analyze"
                className="flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 font-medium transition hover:bg-blue-500"
              >
                Analyze a transaction
                <ArrowRight size={18} />
              </a>

              <button className="rounded-xl border border-white/10 px-6 py-3.5 font-medium text-slate-300 transition hover:bg-white/5">
                See how it works
              </button>

            </div>

          </div>
        </section>


        {/* Analyzer Preview */}
        <section className="mx-auto max-w-6xl px-6 pb-28">

          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-3 shadow-2xl">

            <div className="rounded-2xl border border-white/10 bg-[#090d12] p-8 md:p-12">

              <div className="mb-10 flex items-center justify-between">

                <div>
                  <p className="text-sm font-medium text-blue-400">
                    TRANSACTION ANALYZER
                  </p>

                  <h2 className="mt-2 text-2xl font-semibold">
                    Check before you pay
                  </h2>
                </div>

                <ScanSearch className="text-slate-500" size={28} />

              </div>


              <div className="grid gap-6 md:grid-cols-2">

                {/* Input */}
                <div className="rounded-2xl border border-dashed border-white/15 bg-white/[0.02] p-8">

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                    <ScanSearch size={23} />
                  </div>

                  <h3 className="mt-5 text-lg font-semibold">
                    Analyze a payment
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-400">
                    Upload a payment screenshot, QR code, message, or paste
                    a payment link to begin the analysis.
                  </p>

                  {/* <button className="mt-6 w-full rounded-xl border border-white/10 px-4 py-3 text-sm font-medium transition hover:bg-white/5">
                    Upload or paste
                  </button> */}
                  <a
                    href="/analyze"
                    className="mt-6 flex w-full items-center justify-center rounded-xl border border-white/10 px-4 py-3 text-sm font-medium transition hover:bg-white/5"
                  >
                    Upload or paste
                  </a>

                </div>


                {/* Risk preview */}
                <div className="rounded-2xl border border-white/10 bg-[#05070a] p-8">

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-400">
                      Example analysis
                    </span>

                    <span className="rounded-full bg-red-500/10 px-3 py-1 text-xs font-medium text-red-400">
                      HIGH RISK
                    </span>
                  </div>

                  <div className="mt-8 flex items-end gap-3">

                    <span className="text-6xl font-bold">
                      91
                    </span>

                    <span className="mb-2 text-slate-500">
                      / 100
                    </span>

                  </div>

                  <p className="mt-3 text-sm text-slate-400">
                    Financial Risk Score
                  </p>


                  <div className="mt-7 space-y-4">

                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-400">
                        Artificial urgency
                      </span>

                      <span className="text-red-400">
                        High
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-400">
                        Possible impersonation
                      </span>

                      <span className="text-red-400">
                        High
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-400">
                        Unknown recipient
                      </span>

                      <span className="text-yellow-400">
                        Medium
                      </span>
                    </div>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </section>


        {/* How it works */}
        <section
          id="how-it-works"
          className="border-y border-white/10 bg-white/[0.02]"
        >

          <div className="mx-auto max-w-6xl px-6 py-24">

            <div className="max-w-2xl">

              <p className="text-sm font-medium text-blue-400">
                HOW FINWISE WORKS
              </p>

              <h2 className="mt-3 text-3xl font-bold md:text-4xl">
                From payment request to safer decision.
              </h2>

              <p className="mt-4 leading-7 text-slate-400">
                FinWise combines contextual AI analysis with an explainable
                risk engine to help users understand financial threats.
              </p>

            </div>


            <div className="mt-14 grid gap-6 md:grid-cols-4">

              <Feature
                icon={<ScanSearch size={22} />}
                number="01"
                title="Detect"
                text="Analyze payment requests and identify suspicious signals."
              />

              <Feature
                icon={<BrainCircuit size={22} />}
                number="02"
                title="Explain"
                text="Understand exactly why a transaction may be risky."
              />

              <Feature
                icon={<GitBranch size={22} />}
                number="03"
                title="Simulate"
                text="Visualize the potential consequences before proceeding."
              />

              <Feature
                icon={<LockKeyhole size={22} />}
                number="04"
                title="Protect"
                text="Take the appropriate action before money is transferred."
              />

            </div>

          </div>

        </section>

      </main>


      {/* Footer */}
      <footer className="border-t border-white/10">

        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-8 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">

          <span>
            © 2026 FinWise
          </span>

          <span>
            Think before you pay.
          </span>

        </div>

      </footer>

    </div>
  );
}


function Feature({ icon, number, title, text }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#090d12] p-6">

      <div className="flex items-center justify-between">

        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
          {icon}
        </div>

        <span className="text-xs text-slate-600">
          {number}
        </span>

      </div>

      <h3 className="mt-6 font-semibold">
        {title}
      </h3>

      <p className="mt-2 text-sm leading-6 text-slate-400">
        {text}
      </p>

    </div>
  );
}


export default App;