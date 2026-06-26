import React, { useEffect, useRef } from 'react';

interface AnimatedBackgroundProps {
  darkMode: boolean;
}

export default function AnimatedBackground({ darkMode }: AnimatedBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Track resize
    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Track mouse for gentle parallax
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.targetX = (e.clientX - window.innerWidth / 2) * 0.05;
      mouseRef.current.targetY = (e.clientY - window.innerHeight / 2) * 0.05;
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Particle class
    class Particle {
      x: number = 0;
      y: number = 0;
      size: number = 0;
      speedX: number = 0;
      speedY: number = 0;
      opacity: number = 0;
      fadeSpeed: number = 0;
      color: string = '';

      constructor() {
        this.reset();
        this.y = Math.random() * height; // Distribute initially across screen
      }

      reset() {
        this.x = Math.random() * width;
        this.y = height + 10;
        this.size = Math.random() * (darkMode ? 2.5 : 4.5) + 0.8;
        this.speedX = (Math.random() - 0.5) * 0.25;
        this.speedY = -(Math.random() * 0.3 + 0.15);
        this.opacity = Math.random() * 0.45 + 0.25; // More visible starting opacity (0.25 to 0.7)
        this.fadeSpeed = Math.random() * 0.006 + 0.003;
        
        // Color matching
        if (darkMode) {
          // Soft golden-orange, cyan, or white stardust
          const r = Math.random();
          if (r < 0.35) this.color = '249, 158, 26'; // OW Orange
          else if (r < 0.65) this.color = '56, 189, 248'; // Cyan
          else this.color = '255, 255, 255'; // White stardust
        } else {
          // Warm golden-orange, deep amber, or rich slate circles
          const r = Math.random();
          if (r < 0.4) this.color = '249, 158, 26'; // OW Orange
          else if (r < 0.7) this.color = '226, 116, 36'; // Darker orange
          else this.color = '100, 116, 139'; // Slate
        }
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        // Gentle breathing opacity
        this.opacity += this.fadeSpeed;
        if (this.opacity > 0.85 || this.opacity < 0.15) {
          this.fadeSpeed = -this.fadeSpeed;
        }

        // Reset if out of bounds
        if (this.y < -10 || this.x < -10 || this.x > width + 10) {
          this.reset();
        }
      }

      draw(c: CanvasRenderingContext2D, parallaxX: number, parallaxY: number) {
        c.save();
        c.beginPath();
        c.arc(this.x + parallaxX, this.y + parallaxY, this.size, 0, Math.PI * 2);
        
        if (darkMode) {
          c.fillStyle = `rgba(${this.color}, ${this.opacity})`;
          c.shadowColor = `rgba(${this.color}, 0.65)`;
          c.shadowBlur = this.size * 3;
        } else {
          // Light mode soft-glow particles (highly visible with elegant subtle drop shadow)
          c.fillStyle = `rgba(${this.color}, ${this.opacity * 0.75})`;
          c.shadowColor = `rgba(${this.color}, 0.3)`;
          c.shadowBlur = this.size * 2;
        }
        
        c.fill();
        c.restore();
      }
    }

    // Glowing Nebula clouds / Spotlights
    class AmbientGlow {
      x: number;
      y: number;
      radius: number;
      color: string;
      angle: number;
      speed: number;
      distance: number;

      constructor(color: string, distance: number, speed: number) {
        this.angle = Math.random() * Math.PI * 2;
        this.distance = distance;
        this.speed = speed;
        this.color = color;
        this.radius = Math.random() * 300 + 400;
        this.x = width / 2;
        this.y = height / 2;
      }

      update() {
        this.angle += this.speed;
        this.x = width / 2 + Math.cos(this.angle) * this.distance;
        this.y = height / 2 + Math.sin(this.angle) * this.distance * 0.6;
      }

      draw(c: CanvasRenderingContext2D, parallaxX: number, parallaxY: number) {
        c.save();
        const grad = c.createRadialGradient(
          this.x + parallaxX * 1.5, 
          this.y + parallaxY * 1.5, 
          0, 
          this.x + parallaxX * 1.5, 
          this.y + parallaxY * 1.5, 
          this.radius
        );
        grad.addColorStop(0, this.color);
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        
        c.fillStyle = grad;
        c.beginPath();
        c.arc(this.x + parallaxX * 1.5, this.y + parallaxY * 1.5, this.radius, 0, Math.PI * 2);
        c.fill();
        c.restore();
      }
    }

    // Initialize particles and glowing zones
    const particleCount = Math.min(80, Math.floor((width * height) / 18000));
    const particles: Particle[] = Array.from({ length: particleCount }, () => new Particle());

    const glows: AmbientGlow[] = darkMode 
      ? [
          new AmbientGlow('rgba(15, 23, 42, 0.55)', 250, 0.0003), // Slate base
          new AmbientGlow('rgba(249, 158, 26, 0.06)', 150, 0.0007), // Golden warm light
          new AmbientGlow('rgba(56, 189, 248, 0.05)', 200, -0.0005), // Indigo flare
        ]
      : [
          new AmbientGlow('rgba(249, 158, 26, 0.08)', 180, 0.0006), // Warm orange reflection
          new AmbientGlow('rgba(14, 165, 233, 0.06)', 220, -0.0004), // Sky reflection
          new AmbientGlow('rgba(255, 255, 255, 0.75)', 120, 0.0002), // Soft white accent
        ];

    // Animation Loop
    const render = () => {
      // Background clears or custom gradient fills
      ctx.clearRect(0, 0, width, height);
      
      if (darkMode) {
        // High fidelity deep cosmic space gradient
        const spaceGrad = ctx.createLinearGradient(0, 0, 0, height);
        spaceGrad.addColorStop(0, '#040711');
        spaceGrad.addColorStop(0.5, '#070b16');
        spaceGrad.addColorStop(1, '#0b1122');
        ctx.fillStyle = spaceGrad;
        ctx.fillRect(0, 0, width, height);
      } else {
        // High quality animated white/light mode background
        const lightGrad = ctx.createLinearGradient(0, 0, width, height);
        lightGrad.addColorStop(0, '#f9fafb');
        lightGrad.addColorStop(0.5, '#f3f4f6');
        lightGrad.addColorStop(1, '#e5e7eb');
        ctx.fillStyle = lightGrad;
        ctx.fillRect(0, 0, width, height);
      }

      // Smooth mouse lerp
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.08;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.08;

      // Draw and update glowing nebulae/lights
      glows.forEach((glow) => {
        glow.update();
        glow.draw(ctx, mouseRef.current.x, mouseRef.current.y);
      });

      // Draw subtle futuristic alignment grids (very faint)
      ctx.save();
      ctx.strokeStyle = darkMode ? 'rgba(255, 255, 255, 0.025)' : 'rgba(249, 158, 26, 0.018)';
      ctx.lineWidth = 1;
      
      // Horizontal lines
      const gridSize = 80;
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y + mouseRef.current.y * 0.4);
        ctx.lineTo(width, y + mouseRef.current.y * 0.4);
        ctx.stroke();
      }
      // Vertical lines
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x + mouseRef.current.x * 0.4, 0);
        ctx.lineTo(x + mouseRef.current.x * 0.4, height);
        ctx.stroke();
      }
      ctx.restore();

      // Render drifting stars/elements
      particles.forEach((p) => {
        p.update();
        p.draw(ctx, mouseRef.current.x, mouseRef.current.y);
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [darkMode]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none -z-1 transition-opacity duration-300"
      style={{ mixBlendMode: 'normal' }}
    />
  );
}
