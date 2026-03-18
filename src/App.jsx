import React, { useRef, useLayoutEffect, Suspense, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, PerspectiveCamera, Image as ImageImpl } from '@react-three/drei';
import { ReactLenis } from 'lenis/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function Scene() {
  const groupRef = useRef();
  
  useFrame((state) => {
    const scrollProgress = window.scrollY / (document.body.offsetHeight - window.innerHeight);
    
    if(groupRef.current) {
      const targetY = scrollProgress * 15;
      groupRef.current.position.y = gsap.utils.interpolate(
        groupRef.current.position.y, 
        targetY, 
        0.05 
      );
      
      groupRef.current.rotation.y = Math.sin(scrollProgress * Math.PI) * 0.1;
    }
  });

  return (
    <>
      <ambientLight intensity={1} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      
      <group ref={groupRef}>
        <Float speed={1} rotationIntensity={0.2} floatIntensity={1}>
          <ImageImpl 
            url="/doodle1.png" 
            position={[1.5, 0, 1]} 
            scale={[3.5, 3.5]} 
            transparent 
            opacity={0.7}
          />
        </Float>

        <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
          <ImageImpl 
            url="/doodle2.png" 
            position={[-1.5, -7.5, -1]} 
            scale={[4, 4]} 
            transparent 
            opacity={0.8}
          />
        </Float>

        <Float speed={3} rotationIntensity={0.8} floatIntensity={2}>
          <ImageImpl 
            url="/doodle3.png" 
            position={[0, -15, 0]} 
            scale={[5, 4]} 
            transparent 
            opacity={0.9}
          />
        </Float>
      </group>
    </>
  );
}

export default function App() {
  const container = useRef();
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    audioRef.current = new Audio('/chirp.mp3');
    audioRef.current.loop = true;
    audioRef.current.volume = 0.3; 
  }, []);

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      
      const bgColors = ["#0c0a09", "#1c1917", "#0f172a", "#0284c7", "#bae6fd"];
      
      gsap.utils.toArray('section').forEach((section, index) => {
        ScrollTrigger.create({
          trigger: section,
          start: "top 50%", 
          onEnter: () => gsap.to(container.current, { backgroundColor: bgColors[index], duration: 1.5 }),
          onEnterBack: () => gsap.to(container.current, { backgroundColor: bgColors[index], duration: 1.5 })
        });
      });

      gsap.utils.toArray('section').forEach((section) => {
        gsap.to(section, {
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
          opacity: 0,
          filter: "blur(10px)"
        });
      });

      gsap.utils.toArray('.chapter-box').forEach((box) => {
        gsap.from(box, {
          scrollTrigger: {
            trigger: box,
            start: "top 80%",
            end: "top 40%",
            scrub: 1,
          },
          opacity: 0,
          x: (i) => i % 2 === 0 ? -100 : 100, 
          ease: "power2.out"
        });
      });
    }, container);
    
    return () => ctx.revert();
  }, []);

  return (
    <ReactLenis root>
      <div 
        ref={container} 
        style={{ backgroundColor: '#0c0a09' }} 
        className="relative font-sans text-stone-100 transition-colors duration-75"
      >
        
        <button 
          onClick={togglePlay}
          className="fixed top-8 right-8 z-50 bg-white/10 backdrop-blur-md border border-white/20 text-white px-4 py-2 rounded-full hover:bg-white/20 transition-all text-sm tracking-widest uppercase cursor-pointer"
        >
          {isPlaying ? '🔊 Sound On' : '🔈 Sound Off'}
        </button>

        <div className="fixed top-0 left-0 w-full h-screen z-0 pointer-events-none">
          <Canvas>
            <PerspectiveCamera makeDefault position={[0, 0, 5]} fov={75} />
            <Suspense fallback={null}>
              <Scene />
            </Suspense>
          </Canvas>
        </div>

        <main className="relative z-10">
          
          <section className="h-screen flex flex-col items-center justify-center p-10 text-center">
            <span className="text-sm font-bold tracking-[0.3em] uppercase text-stone-500 mb-4">A Scroll Tale</span>
            <h1 className="text-7xl md:text-8xl font-black uppercase tracking-tighter leading-none mb-6">
              The Paper<br/>Bird
            </h1>
            <p className="text-xl font-light tracking-widest animate-pulse">Scroll to Hatch</p>
          </section>

          <section className="h-screen flex items-center p-10 md:p-20">
            <div className="chapter-box max-w-lg bg-black/50 backdrop-blur-md p-10 shadow-2xl rounded-3xl border border-stone-800">
              <span className="text-sm font-bold tracking-widest text-stone-500 uppercase">Chapter 01</span>
              <h2 className="text-4xl font-extrabold mt-3 mb-6 tracking-tight">The First Feather</h2>
              <p className="text-lg text-stone-300 leading-relaxed font-light">
                It started as a simple, jagged outline on a digital canvas. Just a beak, a wing, and a curious little eye waiting for the world to make sense.
              </p>
            </div>
          </section>

          <section className="h-screen flex items-center justify-end p-10 md:p-20">
            <div className="chapter-box max-w-lg bg-black/50 backdrop-blur-md p-10 shadow-2xl rounded-3xl border border-stone-800">
              <span className="text-sm font-bold tracking-widest text-stone-500 uppercase">Chapter 02</span>
              <h2 className="text-4xl font-extrabold mt-3 mb-6 tracking-tight">The Spark of Color</h2>
              <p className="text-lg text-stone-300 leading-relaxed font-light">
                Then came the ink. A sudden splash of vibrant blue gave it weight and warmth. A sketched gust of wind blew past, and the little doodle felt its paper feathers flutter.
              </p>
            </div>
          </section>

          <section className="h-screen flex items-center p-10 md:p-20">
            <div className="chapter-box max-w-lg bg-black/50 backdrop-blur-md p-10 shadow-2xl rounded-3xl border border-stone-800">
              <span className="text-sm font-bold tracking-widest text-stone-500 uppercase">Chapter 03</span>
              <h2 className="text-4xl font-extrabold mt-3 mb-6 tracking-tight text-white">Taking Flight</h2>
              <p className="text-lg text-stone-100 leading-relaxed font-light">
                With a sudden burst of energy, the lines broke free. The bird peeled itself off the flat background, leaving the 2D world behind to explore the vast, open space.
              </p>
            </div>
          </section>

          <section className="h-screen flex items-center justify-center">
            <h1 className="text-9xl font-black uppercase tracking-tighter text-stone-800 drop-shadow-xl">
              End.
            </h1>
          </section>
          
        </main>
      </div>
    </ReactLenis>
  );
}