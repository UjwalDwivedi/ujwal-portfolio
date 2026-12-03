(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  menuButton?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
  });
  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
  }));
  document.getElementById('year').textContent = new Date().getFullYear();

  const chart = document.getElementById('contribution-chart');
  chart?.addEventListener('error', () => {
    chart.hidden = true;
    document.getElementById('chart-fallback').hidden = false;
  });

  // Scroll reveals: content remains visible if JavaScript is unavailable.
  const revealTargets = document.querySelectorAll('.section-heading,.intro-grid,.projects-intro,.project-card,.stack-header,.stack-group,.github-head,.contribution-panel,.journey-grid,.contact-kicker,.contact h2,.contact-email');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    revealTargets.forEach(el => el.classList.add('reveal'));
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    }), {threshold: 0.12});
    revealTargets.forEach(el => observer.observe(el));
  }

  // Signature interaction: a lightweight, self-animating evidence network.
  const canvas = document.getElementById('network-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let width = 0, height = 0, points = [], frame = 0, pointer = {x: -1000, y: -1000};
  const count = 62;
  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width; height = rect.height;
    canvas.width = Math.floor(width*dpr); canvas.height = Math.floor(height*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
    points = Array.from({length: count}, (_, i) => ({
      x: Math.random()*width, y: Math.random()*height,
      ox: Math.random()*width, oy: Math.random()*height,
      vx: (Math.random()-.5)*.22, vy: (Math.random()-.5)*.22,
      r: i%9===0 ? 2.8 : 1.5, phase: Math.random()*Math.PI*2
    }));
  }
  function draw() {
    ctx.clearRect(0,0,width,height);
    const t = frame*.006;
    points.forEach((p,i) => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 10 || p.x > width-10) p.vx *= -1;
      if (p.y < 10 || p.y > height-10) p.vy *= -1;
      const dx = p.x-pointer.x, dy = p.y-pointer.y, dist = Math.hypot(dx,dy);
      if (dist < 95 && dist > 0) { p.x += dx/dist*-.55; p.y += dy/dist*-.55; }
      for (let j=i+1;j<points.length;j++) {
        const q=points[j], d=Math.hypot(p.x-q.x,p.y-q.y);
        if (d<105) {
          ctx.strokeStyle = `rgba(61,153,205,${(1-d/105)*.23})`;
          ctx.lineWidth=.7; ctx.beginPath(); ctx.moveTo(p.x,p.y); ctx.lineTo(q.x,q.y); ctx.stroke();
        }
      }
      const pulse = .65 + .35*Math.sin(t+p.phase);
      ctx.beginPath(); ctx.arc(p.x,p.y,p.r*pulse,0,Math.PI*2);
      ctx.fillStyle = i%7===0 ? 'rgba(40,184,181,.95)' : 'rgba(76,151,225,.8)'; ctx.fill();
    });
    // A luminous AI core anchors the particle field; orbit rings make the
    // signature visual feel like a living system rather than a static backdrop.
    const cx=width*.52, cy=height*.51;
    const glow=ctx.createRadialGradient(cx,cy,2,cx,cy,112);
    glow.addColorStop(0,'rgba(40,184,181,.20)');
    glow.addColorStop(.42,'rgba(40,119,232,.10)');
    glow.addColorStop(1,'rgba(40,119,232,0)');
    ctx.fillStyle=glow; ctx.fillRect(cx-115,cy-115,230,230);
    [42,65,88].forEach((radius,index) => {
      ctx.beginPath();
      ctx.ellipse(cx,cy,radius*(1.22+index*.04),radius*.62, t*(index%2 ? -.18 : .14), 0, Math.PI*2);
      ctx.strokeStyle=`rgba(65,181,204,${.20-index*.045})`;
      ctx.lineWidth=index===0 ? 1.15 : .7;
      ctx.setLineDash(index===1 ? [3,7] : []);
      ctx.stroke();
    });
    ctx.setLineDash([]);
    const corePulse=1+Math.sin(t*1.7)*.09;
    const core=ctx.createRadialGradient(cx,cy,1,cx,cy,19*corePulse);
    core.addColorStop(0,'rgba(220,255,250,.95)');
    core.addColorStop(.22,'rgba(69,211,204,.88)');
    core.addColorStop(1,'rgba(40,119,232,0)');
    ctx.fillStyle=core; ctx.beginPath(); ctx.arc(cx,cy,20*corePulse,0,Math.PI*2); ctx.fill();
    ctx.font='9px monospace'; ctx.textAlign='center';
    ctx.fillStyle='rgba(180,218,230,.8)'; ctx.fillText('INTELLIGENCE CORE',cx,cy+108);
    if (!reduced) frame++;
    if (!reduced) requestAnimationFrame(draw);
  }
  canvas.addEventListener('pointermove', e => {
    const r=canvas.getBoundingClientRect(); pointer={x:e.clientX-r.left,y:e.clientY-r.top};
  });
  canvas.addEventListener('pointerleave', () => pointer={x:-1000,y:-1000});
  const resizeObserver = new ResizeObserver(() => { resize(); if (reduced) draw(); });
  resizeObserver.observe(canvas);
  resize();
  draw();
})();