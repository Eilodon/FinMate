import { motion, useAnimation, useMotionValue, useTransform, animate } from "motion/react";
import { PetState } from "@/services/store";
import { useEffect, useRef, useState } from "react";

interface AnimatedCatProps {
  state?: PetState;
  className?: string;
}

export function AnimatedCat({ state = 'good', className = "w-24 h-24" }: AnimatedCatProps) {
  // Define colors and animations based on state
  const isExcellent = state === 'excellent';
  const isNeutral = state === 'neutral';
  const isSleepy = state === 'needs_attention' || state === 'needs_action';

  const baseColor = isSleepy ? "#e6c875" : "#c49a2a";
  const secondaryColor = isSleepy ? "#f3ecd8" : "#e6c875";

  // Mouse tracking
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  // Constrained pupil movement based on mouse position
  // 0,0 is center
  const leftPupilX = useTransform(mouseX, [-1, 1], [82, 88]);
  const leftPupilY = useTransform(mouseY, [-1, 1], [83, 87]);
  
  const rightPupilX = useTransform(mouseX, [-1, 1], [112, 118]);
  const rightPupilY = useTransform(mouseY, [-1, 1], [83, 87]);

  const [isBlinking, setIsBlinking] = useState(false);
  const [earTwitch, setEarTwitch] = useState(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current || isSleepy) return;
      const rect = containerRef.current.getBoundingClientRect();
      // Calculate center of the cat
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      // Calculate distance and normalize between -1 and 1
      const maxDist = 500;
      const x = Math.max(-1, Math.min(1, (e.clientX - centerX) / maxDist));
      const y = Math.max(-1, Math.min(1, (e.clientY - centerY) / maxDist));
      
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY, isSleepy]);

  // Random blinking and twitching
  useEffect(() => {
    if (isSleepy) return;
    
    const blinkInterval = setInterval(() => {
      if (Math.random() > 0.3) {
        setIsBlinking(true);
        setTimeout(() => setIsBlinking(false), 150);
      }
    }, 4000);

    const twitchInterval = setInterval(() => {
      if (Math.random() > 0.7) {
        setEarTwitch(Math.random() > 0.5 ? 1 : -1);
        setTimeout(() => setEarTwitch(0), 200);
      }
    }, 5000);

    return () => {
      clearInterval(blinkInterval);
      clearInterval(twitchInterval);
    };
  }, [isSleepy]);

  return (
    <div ref={containerRef} className={`relative flex items-center justify-center ${className}`}>
      <motion.svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md">
        {/* Tail */}
        <motion.path
          d="M 120 150 Q 160 150 170 110 T 160 80"
          fill="none"
          stroke={baseColor}
          strokeWidth="12"
          strokeLinecap="round"
          animate={{ 
            rotate: isSleepy ? [0, 2, 0] : [-5, 10, -5],
          }}
          transition={{ 
            duration: isSleepy ? 4 : 2, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
          style={{ transformOrigin: '120px 150px' }}
        />
        
        {/* Body */}
        <motion.ellipse
          cx="100" cy="130" rx="40" ry="35"
          fill={baseColor}
          animate={{ 
            scaleY: isSleepy ? [1, 1.02, 1] : [1, 1.05, 1], 
            translateY: isSleepy ? [0, 1, 0] : [0, -2, 0] 
          }}
          transition={{ 
            duration: isSleepy ? 4 : 3, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
        />
        
        {/* Belly */}
        <motion.ellipse
          cx="100" cy="135" rx="25" ry="20"
          fill="#fff"
        />

        {/* Head */}
        <motion.g
          animate={{ 
            rotate: isSleepy ? [5, 2, 5] : [-2, 2, -2],
            translateY: isSleepy ? [5, 6, 5] : [0, 0, 0]
          }}
          transition={{ 
            duration: isSleepy ? 4 : 4, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
          style={{ transformOrigin: '100px 90px' }}
        >
          {/* L Ear */}
          <motion.g animate={{ rotate: earTwitch === -1 ? -15 : 0 }} style={{ transformOrigin: '75px 70px' }}>
            <polygon points="65,95 60,50 90,75" fill={baseColor} />
            <polygon points="67,90 64,60 85,78" fill={secondaryColor} />
          </motion.g>
          
          {/* R Ear */}
          <motion.g animate={{ rotate: earTwitch === 1 ? 15 : 0 }} style={{ transformOrigin: '125px 70px' }}>
            <polygon points="135,95 140,50 110,75" fill={baseColor} />
            <polygon points="133,90 136,60 115,78" fill={secondaryColor} />
          </motion.g>
          
          {/* Face */}
          <ellipse cx="100" cy="90" rx="42" ry="34" fill={baseColor} />
          <ellipse cx="100" cy="96" rx="36" ry="26" fill="#fff" />
          
          {/* Eyes */}
          {isSleepy ? (
            // Sleepy eyes
            <g>
              <path d="M 75 85 Q 85 90 95 85" fill="none" stroke="#1a1814" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M 105 85 Q 115 90 125 85" fill="none" stroke="#1a1814" strokeWidth="2.5" strokeLinecap="round" />
            </g>
          ) : (
            // Open eyes tracking cursor
            <g>
              {/* Eye whites */}
              <ellipse cx="85" cy="85" rx="8" ry="10" fill="#fff" />
              <ellipse cx="115" cy="85" rx="8" ry="10" fill="#fff" />
              
              {/* Pupils */}
              {!isBlinking && (
                <>
                  <motion.ellipse cx={leftPupilX} cy={leftPupilY} rx="5" ry="7" fill="#1a1814" />
                  <motion.ellipse cx={rightPupilX} cy={rightPupilY} rx="5" ry="7" fill="#1a1814" />
                  {isExcellent && (
                    <>
                      <motion.circle cx={useTransform(leftPupilX, x => x - 2)} cy={useTransform(leftPupilY, y => y - 2)} r="2" fill="#fff" />
                      <motion.circle cx={useTransform(rightPupilX, x => x - 2)} cy={useTransform(rightPupilY, y => y - 2)} r="2" fill="#fff" />
                    </>
                  )}
                </>
              )}
              
              {/* Blinking lines */}
              {isBlinking && (
                <>
                  <path d="M 77 85 Q 85 88 93 85" fill="none" stroke="#1a1814" strokeWidth="2.5" strokeLinecap="round" />
                  <path d="M 107 85 Q 115 88 123 85" fill="none" stroke="#1a1814" strokeWidth="2.5" strokeLinecap="round" />
                </>
              )}
            </g>
          )}

          {/* Nose */}
          <polygon points="97,94 103,94 100,97" fill="#f4a5c4" />
          
          {/* Mouth */}
          <path 
            d={isSleepy ? "M 96 102 Q 100 102 104 102" : "M 94 99 Q 100 105 106 99"} 
            fill="none" 
            stroke="#1a1814" 
            strokeWidth="2" 
            strokeLinecap="round" 
          />
          
          {/* Whiskers */}
          <line x1="45" y1="88" x2="65" y2="90" stroke="#1a1814" strokeWidth="1.5" strokeLinecap="round" opacity={0.6}/>
          <line x1="43" y1="96" x2="65" y2="95" stroke="#1a1814" strokeWidth="1.5" strokeLinecap="round" opacity={0.6}/>
          <line x1="155" y1="88" x2="135" y2="90" stroke="#1a1814" strokeWidth="1.5" strokeLinecap="round" opacity={0.6}/>
          <line x1="157" y1="96" x2="135" y2="95" stroke="#1a1814" strokeWidth="1.5" strokeLinecap="round" opacity={0.6}/>
        </motion.g>

        {/* Paws */}
        <motion.ellipse 
          cx="76" cy="165" rx="14" ry="10" fill={baseColor} 
          animate={{ translateY: isSleepy ? [0, 1, 0] : [0, -1, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.ellipse 
          cx="124" cy="165" rx="14" ry="10" fill={baseColor} 
          animate={{ translateY: isSleepy ? [0, 1, 0] : [0, -1, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        />

        {/* Details for Excellent state */}
        {isExcellent && (
          <motion.g
            animate={{ opacity: [0, 1, 0], scale: [0.5, 1.2, 0.5], translateY: [0, -10, -20] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <path d="M40 50 L45 60 L55 65 L45 70 L40 80 L35 70 L25 65 L35 60 Z" fill="#ffd700" />
            <path d="M160 40 L163 48 L171 52 L163 56 L160 64 L157 56 L149 52 L157 48 Z" fill="#ffd700" />
          </motion.g>
        )}
        
        {/* Sleeping zs */}
        {isSleepy && (
          <motion.g
            animate={{ opacity: [0, 1, 0], translateY: [0, -20, -40], translateX: [0, 10, 20] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            <text x="140" y="50" fontSize="16" fill="#8a8480" fontFamily="monospace" fontWeight="bold">z</text>
            <text x="155" y="35" fontSize="22" fill="#8a8480" fontFamily="monospace" fontWeight="bold">Z</text>
          </motion.g>
        )}
      </motion.svg>
    </div>
  );
}
