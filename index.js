<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>Photo Gallery — Filterable + Lightbox</title>
  <style>
    :root{
      --bg:#0f1724; /* deep slate */
      --card:#0b1220;
      --muted:#94a3b8;
      --accent:#7c3aed;
      --glass: rgba(255,255,255,0.04);
    }
    *{box-sizing:border-box}
    body{
      margin:0;
      font-family:Inter, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial;
      background: linear-gradient(180deg,var(--bg), #071026 120%);
      color:#e6eef8;
      -webkit-font-smoothing:antialiased;
      -moz-osx-font-smoothing:grayscale;
      padding:32px;
    }

    .wrap{
      max-width:1200px;
      margin:0 auto;
    }

    header{
      display:flex;
      justify-content:space-between;
      align-items:center;
      gap:16px;
      margin-bottom:20px;
    }
    h1{font-size:20px;margin:0}
    p.lead{margin:0;color:var(--muted);font-size:14px}

    /* Filter controls */
    .filters{
      display:flex;gap:8px;flex-wrap:wrap;
      margin:18px 0 24px 0;
    }
    .filter-btn{
      border:0;padding:8px 12px;border-radius:999px;background:var(--glass);color:var(--muted);cursor:pointer;backdrop-filter: blur(6px);
      transition:transform .18s ease, background .18s ease, color .18s ease;
      font-size:14px;
    }
    .filter-btn:hover{transform:translateY(-3px)}
    .filter-btn.active{background:linear-gradient(90deg,var(--accent),#5b21b6);color:white;box-shadow:0 6px 18px rgba(124,58,237,0.18)}

    /* Grid */
    .gallery{
      display:grid;
      grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
      gap:12px;
    }
    .card{
      position:relative;overflow:hidden;border-radius:12px;cursor:zoom-in;background:linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01));
      transition: transform .28s cubic-bezier(.2,.9,.3,1), box-shadow .28s;
      box-shadow: 0 8px 30px rgba(2,6,23,0.6);
    }
    .card:hover{transform:translateY(-6px) scale(1.02);box-shadow:0 18px 40px rgba(2,6,23,0.72)}

    .card img{
      width:100%;height:100%;display:block;object-fit:cover;vertical-align:middle;transition:transform .6s cubic-bezier(.2,.9,.3,1);
    }
    .card:hover img{transform:scale(1.08) rotate(.3deg)}

    /* category chip */
    .chip{
      position:absolute;left:10px;bottom:10px;padding:6px 8px;border-radius:999px;font-size:12px;background:rgba(0,0,0,0.45);backdrop-filter: blur(4px);color:#fff;
    }

    /* hidden state for filtering */
    .hidden{opacity:0;transform:scale(.98);pointer-events:none;filter:grayscale(.8) blur(.6px);transition:opacity .28s, transform .28s, filter .28s}

    /* Lightbox */
    .lightbox{
      position:fixed;inset:0;display:flex;align-items:center;justify-content:center;z-index:1200;padding:28px;visibility:hidden;opacity:0;transition:opacity .18s ease, visibility .18s;
      background:linear-gradient(180deg, rgba(2,6,23,0.6), rgba(2,6,23,0.85));
    }
    .lightbox.visible{visibility:visible;opacity:1}
    .lightbox-content{
      max-width:1100px;width:100%;max-height:90vh;border-radius:12px;overflow:hidden;position:relative;background:var(--card);box-shadow:0 30px 80px rgba(2,6,23,0.8);
    }
    .lightbox-img{
      display:block;width:100%;height:calc(90vh - 120px);object-fit:contain;background:#071122;
    }
    .lightbox-meta{
      padding:12px 16px;background:linear-gradient(180deg, rgba(255,255,255,0.01), rgba(255,255,255,0.02));display:flex;justify-content:space-between;align-items:center;
    }
    .meta-left{display:flex;gap:12px;align-items:center}
    .meta-title{font-weight:600}
    .meta-sub{color:var(--muted);font-size:13px}

    .close-btn, .nav-btn{
      background:transparent;border:0;color:var(--muted);font-size:18px;padding:8px;cursor:pointer;transition:color .12s;
    }
    .close-btn:hover, .nav-btn:hover{color:white}

    /* simple responsive tweaks */
    @media (max-width:640px){
      body{padding:18px}
      .lightbox-img{height:60vh}
    }
  </style>
</head>
<body>
  <div class="wrap">
    <header>
      <div>
        <h1>Filterable Photo Gallery</h1>
        <p class="lead">Click any image to open the lightbox. Use the filters to show categories.</p>
      </div>
      <div>
        <small class="meta-sub">Built with plain HTML/CSS/JS — accessible & responsive</small>
      </div>
    </header>

    <div class="filters" role="tablist" aria-label="Filter images by category">
      <button class="filter-btn active" data-filter="all" aria-pressed="true">All</button>
      <button class="filter-btn" data-filter="nature">Nature</button>
      <button class="filter-btn" data-filter="people">People</button>
      <button class="filter-btn" data-filter="abstract">Abstract</button>
    </div>

    <main class="gallery" id="gallery">
      <!-- Cards: add or remove images and change data-category as needed -->

      <figure class="card" tabindex="0" data-category="nature" data-title="Misty Forest" data-src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1600&auto=format&fit=crop&ixlib=rb-4.0.3&s=aa8f0a0f5f7a1a0a0a0a0a0a0a0a0a0">
        <img alt="Misty forest with conifer trees" src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=aa8f0a0f5f7a1a0a0a0a0a0a0a0a0a0" loading="lazy">
        <figcaption class="chip">Nature</figcaption>
      </figure>

      <figure class="card" tabindex="0" data-category="people" data-title="Smiling Portrait" data-src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1600&auto=format&fit=crop&ixlib=rb-4.0.3&s=bb7a8c9a1a1a1a1a1a1a1a1a1a1a1a1">
        <img alt="Portrait of a smiling person" src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=bb7a8c9a1a1a1a1a1a1a1a1a1a1a1a1" loading="lazy">
        <figcaption class="chip">People</figcaption>
      </figure>

      <figure class="card" tabindex="0" data-category="abstract" data-title="Colorful Shapes" data-src="https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d?q=80&w=1600&auto=format&fit=crop&ixlib=rb-4.0.3&s=cc9d5f7b4d4d4d4d4d4d4d4d4d4d">
        <img alt="Abstract colorful shapes" src="https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=cc9d5f7b4d4d4d4d4d4d4d4d4d4d" loading="lazy">
        <figcaption class="chip">Abstract</figcaption>
      </figure>

      <figure class="card" tabindex="0" data-category="nature" data-title="Golden Lake" data-src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1600&auto=format&fit=crop&ixlib=rb-4.0.3&s=aa8f0a0f5f7a1a0a0a0a0a0a0a0a0a0">
        <img alt="Golden lake at sunset" src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=aa8f0a0f5f7a1a0a0a0a0a0a0a0a0a0" loading="lazy">
        <figcaption class="chip">Nature</figcaption>
      </figure>

      <figure class="card" tabindex="0" data-category="people" data-title="Afternoon Walk" data-src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1600&auto=format&fit=crop&ixlib=rb-4.0.3&s=77c9b2a6a6a6a6a6a6a6a6a6a6a6a">
        <img alt="Person walking in a city" src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=77c9b2a6a6a6a6a6a6a6a6a6a6a6a" loading="lazy">
        <figcaption class="chip">People</figcaption>
      </figure>

      <figure class="card" tabindex="0" data-category="abstract" data-title="Neon Geometry" data-src="https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?q=80&w=1600&auto=format&fit=crop&ixlib=rb-4.0.3&s=44a5e6b7b7b7b7b7b7b7b7b7b7b7">
        <img alt="Neon geometric abstract art" src="https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=44a5e6b7b7b7b7b7b7b7b7b7b7b7" loading="lazy">
        <figcaption class="chip">Abstract</figcaption>
      </figure>

      <!-- more sample cards -->
      <figure class="card" tabindex="0" data-category="nature" data-title="Snowy Peak" data-src="https://images.unsplash.com/photo-1444454592499-2f70f61aa0b4?q=80&w=1600&auto=format&fit=crop&ixlib=rb-4.0.3&s=570b3f3a3a3a3a3a3a3a3a3a3a3a">
        <img alt="Snowy mountain peak" src="https://images.unsplash.com/photo-1444454592499-2f70f61aa0b4?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=570b3f3a3a3a3a3a3a3a3a3a3a3a" loading="lazy">
        <figcaption class="chip">Nature</figcaption>
      </figure>

    </main>
  </div>

  <!-- Lightbox markup -->
  <div class="lightbox" id="lightbox" role="dialog" aria-modal="true" aria-hidden="true">
    <div class="lightbox-content" role="document">
      <button class="close-btn" id="lb-close" aria-label="Close (Esc)">✕</button>
      <img class="lightbox-img" id="lb-img" alt="" src="">
      <div class="lightbox-meta">
        <div class="meta-left">
          <div class="meta-title" id="lb-title">Title</div>
          <div class="meta-sub" id="lb-cat">Category</div>
        </div>
        <div>
          <button class="nav-btn" id="prev" aria-label="Previous image">◀</button>
          <button class="nav-btn" id="next" aria-label="Next image">▶</button>
        </div>
      </div>
    </div>
  </div>

  <script>
    // Simple progressive gallery script
    (function(){
      const gallery = document.getElementById('gallery');
      const cards = Array.from(gallery.querySelectorAll('.card'));
      const filters = Array.from(document.querySelectorAll('.filter-btn'));

      // Filtering
      function applyFilter(cat){
        cards.forEach(card=>{
          if(cat==='all' || card.dataset.category === cat){
            card.classList.remove('hidden');
            card.setAttribute('aria-hidden','false');
          } else {
            card.classList.add('hidden');
            card.setAttribute('aria-hidden','true');
          }
        })
      }

      filters.forEach(btn=>{
        btn.addEventListener('click', ()=>{
          filters.forEach(b=>{b.classList.remove('active');b.setAttribute('aria-pressed','false')});
          btn.classList.add('active');btn.setAttribute('aria-pressed','true');
          applyFilter(btn.dataset.filter);
        })
      })

      // Lightbox
      const lightbox = document.getElementById('lightbox');
      const lbImg = document.getElementById('lb-img');
      const lbTitle = document.getElementById('lb-title');
      const lbCat = document.getElementById('lb-cat');
      const lbClose = document.getElementById('lb-close');
      const prevBtn = document.getElementById('prev');
      const nextBtn = document.getElementById('next');

      let currentIndex = -1;

      function openLightbox(idx){
        const card = cards[idx];
        if(!card) return;
        currentIndex = idx;
        lbImg.src = card.dataset.src || card.querySelector('img').src;
        lbImg.alt = card.querySelector('img').alt || '';
        lbTitle.textContent = card.dataset.title || '';
        lbCat.textContent = card.dataset.category || '';
        lightbox.classList.add('visible');
        lightbox.setAttribute('aria-hidden','false');
        // trap focus to close button (simple)
        lbClose.focus();
      }
      function closeLightbox(){
        lightbox.classList.remove('visible');
        lightbox.setAttribute('aria-hidden','true');
        lbImg.src = '';
        currentIndex = -1;
      }

      // open when clicking a card
      cards.forEach((card, i)=>{
        card.addEventListener('click', ()=> openLightbox(i));
        card.addEventListener('keydown', (e)=>{ if(e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLightbox(i); } });
      });

      lbClose.addEventListener('click', closeLightbox);
      lightbox.addEventListener('click', (e)=>{ if(e.target === lightbox) closeLightbox(); });

      prevBtn.addEventListener('click', ()=>{
        if(currentIndex <= 0) currentIndex = cards.length-1; else currentIndex--;
        openLightbox(currentIndex);
      });
      nextBtn.addEventListener('click', ()=>{
        if(currentIndex >= cards.length-1) currentIndex = 0; else currentIndex++;
        openLightbox(currentIndex);
      });

      // keyboard navigation
      document.addEventListener('keydown', (e)=>{
        if(lightbox.classList.contains('visible')){
          if(e.key === 'Escape') closeLightbox();
          if(e.key === 'ArrowLeft') prevBtn.click();
          if(e.key === 'ArrowRight') nextBtn.click();
        }
      });

      // Optional: lazy-build image srcset or prioritization could go here.

      // initial filter
      applyFilter('all');

      // Expose a tiny API for dynamic addition (useful if you want to append images via JS)
      window.GalleryAdd = function({src, thumb, title, category, alt}){
        const fig = document.createElement('figure');
        fig.className='card';
        fig.tabIndex = 0;
        fig.dataset.category = category || 'nature';
        fig.dataset.title = title || '';
        fig.dataset.src = src || thumb || '';
        fig.innerHTML = `<img alt="${(alt||title||'Image').replace(/\"/g,'') }" src="${(thumb||src||'')}"><figcaption class='chip'>${(category||'')}</figcaption>`;
        gallery.appendChild(fig);
        // refresh internal arrays and wire events
        cards.push(fig);
        const i = cards.length-1;
        fig.addEventListener('click', ()=> openLightbox(i));
        fig.addEventListener('keydown', (e)=>{ if(e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLightbox(i); } });
      }

    })();
  </script>
</body>
</html>
