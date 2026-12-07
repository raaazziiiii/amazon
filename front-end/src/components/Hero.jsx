import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

const reduceMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const useRipples = (heroRef, canvasRef) => {
  useEffect(() => {
    const hero = heroRef.current;
    const canvas = canvasRef.current;
    if (!hero || !canvas || reduceMotion()) return undefined;

    const context = canvas.getContext('2d');
    if (!context) return undefined;

    let width = 0;
    let height = 0;
    let animationFrame;
    let rings = [];
    let particles = [];
    let drop = null;
    let nextDropAt = 600;
    let lastMove = 0;
    let lastActive = 0;

    const resize = () => {
      const pixelRatio = window.devicePixelRatio || 1;
      width = hero.clientWidth;
      height = hero.clientHeight;
      canvas.width = width * pixelRatio;
      canvas.height = height * pixelRatio;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(hero);
    resize();

    const position = (event) => {
      const bounds = hero.getBoundingClientRect();
      return [event.clientX - bounds.left, event.clientY - bounds.top];
    };

    const impact = (x, y, now, maxRadius) => {
      for (let index = 0; index < 3; index += 1) {
        rings.push({ x, y, start: now + index * 140, max: maxRadius + index * 20 });
      }
      for (let index = 0; index < 7; index += 1) {
        particles.push({
          x,
          y,
          vx: (Math.random() - 0.5) * 2.6,
          vy: -(1 + Math.random() * 2.2),
          alpha: 1,
        });
      }
    };

    const onMove = (event) => {
      if (event.pointerType === 'touch') return;
      const now = performance.now();
      if (now - lastMove < 150) return;
      lastMove = now;
      lastActive = now;
      const [x, y] = position(event);
      rings.push({ x, y, start: now, max: 50 }, { x, y, start: now + 120, max: 70 });
    };

    const onDown = (event) => {
      const now = performance.now();
      lastActive = now;
      const [x, y] = position(event);
      impact(x, y, now, 120);
    };

    hero.addEventListener('pointermove', onMove);
    hero.addEventListener('pointerdown', onDown);

    const draw = (now) => {
      context.clearRect(0, 0, width, height);

      if (!drop && now > nextDropAt && now - lastActive > 2500) {
        drop = { x: width * (0.2 + Math.random() * 0.6), y: -10, targetY: height * (0.4 + Math.random() * 0.45), velocity: 0 };
      }

      if (drop) {
        drop.velocity += 0.32;
        drop.y += drop.velocity;
        context.fillStyle = 'rgba(225,255,238,0.92)';
        context.beginPath();
        context.ellipse(drop.x, drop.y, 3, 4 + drop.velocity * 0.45, 0, 0, Math.PI * 2);
        context.fill();
        if (drop.y >= drop.targetY) {
          impact(drop.x, drop.targetY, now, 85);
          drop = null;
          nextDropAt = now + 2800;
        }
      }

      rings = rings.filter((ring) => {
        const progress = (now - ring.start) / 1800;
        if (progress < 0) return true;
        if (progress > 1) return false;
        const radius = ring.max * (1 - Math.pow(1 - progress, 3));
        context.strokeStyle = `rgba(230,255,240,${(1 - progress) * 0.75})`;
        context.lineWidth = 2.2 * (1 - progress) + 0.4;
        context.beginPath();
        context.ellipse(ring.x, ring.y, radius, radius * 0.38, 0, 0, Math.PI * 2);
        context.stroke();
        return true;
      });

      particles = particles.filter((particle) => {
        particle.vy += 0.12;
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.alpha -= 0.03;
        if (particle.alpha <= 0) return false;
        context.fillStyle = `rgba(225,255,238,${particle.alpha})`;
        context.beginPath();
        context.arc(particle.x, particle.y, 1.7, 0, Math.PI * 2);
        context.fill();
        return true;
      });

      animationFrame = requestAnimationFrame(draw);
    };

    animationFrame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(animationFrame);
      resizeObserver.disconnect();
      hero.removeEventListener('pointermove', onMove);
      hero.removeEventListener('pointerdown', onDown);
    };
  }, [heroRef, canvasRef]);
};

const ProductStack = ({ products }) => {
  const items = products.slice(0, 3);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (items.length < 2 || reduceMotion()) return undefined;
    const interval = window.setInterval(() => setStep((current) => current + 1), 2600);
    return () => window.clearInterval(interval);
  }, [items.length]);

  if (!items.length) return null;

  return (
    <div className='relative mr-14 hidden h-[225px] w-[170px] md:block' aria-label='Featured products'>
      {items.map((product, index) => {
        const position = (((index - step) % items.length) + items.length) % items.length;
        const image = Array.isArray(product.image) ? product.image[0] : product.image;
        return (
          <Link
            key={product._id}
            to={`/product/${product._id}`}
            aria-label={`View ${product.name}`}
            className='absolute inset-0 overflow-hidden rounded-xl bg-[#0f4f4a] transition-[transform,opacity] duration-700 ease-in-out'
            style={{
              transform: `translate(${position * 30}px, ${position * 14}px) scale(${1 - position * 0.07})`,
              opacity: [1, 0.85, 0.6][position] ?? 0.6,
              zIndex: items.length - position,
            }}
          >
            <img src={image || ''} alt='' className='h-full w-full object-cover' />
            {position === 0 && (
              <div className='absolute inset-x-0 bottom-0 bg-[#ffefb0] px-2.5 py-2 text-[13px] text-[#003d3a]'>
                <p className='truncate capitalize'>{product.name}</p>
                <p className='font-semibold'>₹{product.price}</p>
              </div>
            )}
          </Link>
        );
      })}
    </div>
  );
};

const Hero = ({ products = [], children }) => {
  const heroRef = useRef(null);
  const canvasRef = useRef(null);
  useRipples(heroRef, canvasRef);

  return (
    <section ref={heroRef} className='hero-section relative isolate h-[75vh] min-h-[440px] touch-pan-y overflow-hidden rounded-[28px] border-2 border-[#ffefb0] bg-[#003d3a]'>
      <style>{`
        @keyframes glace-rise { from { transform: translateY(105%); } to { transform: none; } }
        .glace-line { display: block; overflow: hidden; line-height: 1.1; padding-bottom: .12em; }
        .glace-line > span { display: block; animation: glace-rise .9s cubic-bezier(.2,.7,.2,1) both; }
        @media (prefers-reduced-motion: reduce) { .glace-line > span { animation: none; } }
      `}</style>

      <div className='absolute inset-0'>{children}</div>
      <div className='absolute inset-0 bg-[#002d28]/30' />
      <canvas ref={canvasRef} className='pointer-events-none absolute inset-0 h-full w-full' aria-hidden='true' />

      <div className='relative z-10 flex h-full items-center justify-center px-8 md:justify-between md:px-16'>
        <div className='text-center text-[#ffefb0] md:text-left'>
          <p className='text-sm uppercase tracking-wide'>Our bestsellers</p>
          <h1 className='mt-3 font-serif text-5xl md:text-7xl'>
            <span className='glace-line'><span>Latest</span></span>
            <span className='glace-line'><span style={{ animationDelay: '.15s' }}>Arrivals</span></span>
          </h1>
          <Link to='/collection' className='mt-6 inline-flex items-center gap-3 text-sm font-medium uppercase'>
            <span className='h-px w-10 bg-[#ffefb0]' />
            Shop now
            <span className='h-px w-10 bg-[#ffefb0] md:hidden' />
          </Link>
        </div>
        <ProductStack products={products} />
      </div>
    </section>
  );
};

export default Hero;
