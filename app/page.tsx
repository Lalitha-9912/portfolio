'use client';

import Scene from "@/components/canvas/Scene";
import HeroText from "@/components/dom/HeroText";
import About from "@/components/dom/About";
import Skills from "@/components/dom/Skills";
import Work from "@/components/dom/Work";
// import dynamic from "next/dynamic";

// const Scene = dynamic(() => import('@/components/canvas/Scene'), { ssr: false })

export default function Home() {
  return (
    <main className="w-full">
      <Scene />

      {/* Scrollable Content Overlay */}
      <div className="relative z-10 w-full">

        {/* SCENE 1: INTRO */}
        <HeroText />

        {/* SCENE 2: ABOUT */}
        <About />

        {/* SCENE 3: SKILLS */}
        <Skills />

        {/* SCENE 4: WORK */}
        <Work />
      </div>
    </main>
  );
}
