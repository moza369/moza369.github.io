document.addEventListener('DOMContentLoaded', () => {
  // a) THEME TOGGLE
  const themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) {
    const saved = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const currentTheme = saved || (prefersDark ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', currentTheme);
    updateThemeIcon(currentTheme);

    themeBtn.addEventListener('click', () => {
      const newTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);
      updateThemeIcon(newTheme);
    });
  }

  function updateThemeIcon(theme) {
    const sun = document.querySelector('.icon-sun');
    const moon = document.querySelector('.icon-moon');
    if (sun && moon) {
      sun.style.display = theme === 'dark' ? 'block' : 'none';
      moon.style.display = theme === 'dark' ? 'none' : 'block';
    }
  }

  // b) MOBILE MENU
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      mobileMenu.classList.toggle('active');
      document.body.classList.toggle('menu-open');
    });

    document.addEventListener('click', (e) => {
      if (mobileMenu.classList.contains('active') && !mobileMenu.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
        mobileMenu.classList.remove('active');
        document.body.classList.remove('menu-open');
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
        mobileMenu.classList.remove('active');
        document.body.classList.remove('menu-open');
      }
    });

    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        document.body.classList.remove('menu-open');
      });
    });
  }

  // c) CODE COPY
  document.querySelectorAll('.highlight').forEach(highlight => {
    const pre = highlight.querySelector('pre');
    if (!pre) return;
    const btn = document.createElement('button');
    btn.className = 'code-copy-btn';
    btn.textContent = 'Copy';
    btn.addEventListener('click', () => {
      const code = pre.querySelector('code');
      const text = code ? code.innerText : pre.innerText;
      navigator.clipboard.writeText(text).then(() => {
        btn.textContent = 'Copied!';
        setTimeout(() => { btn.textContent = 'Copy'; }, 2000);
      }).catch(() => {
        btn.textContent = 'Failed';
        setTimeout(() => { btn.textContent = 'Copy'; }, 2000);
      });
    });
    highlight.style.position = 'relative';
    highlight.appendChild(btn);
  });

  // d) SEARCH
  const searchBtn = document.getElementById('search-btn');
  const searchOverlay = document.getElementById('search-overlay');
  const searchInput = document.getElementById('search-input');
  const searchResults = document.getElementById('search-results');
  const searchClose = document.getElementById('search-close');
  let fuse = null;

  function openSearch() {
    if (!searchOverlay) return;
    searchOverlay.classList.add('active');
    searchInput.value = '';
    searchResults.innerHTML = '<p class="search-placeholder">Type to search...</p>';
    searchInput.focus();

    if (!fuse) {
      const script = document.createElement('script');
      script.src = 'https://cdn.jsdelivr.net/npm/fuse.js@7.0.0/dist/fuse.min.js';
      script.onload = () => {
        fetch('/index.json')
          .then(res => res.json())
          .then(data => {
            fuse = new Fuse(data, {
              keys: [
                { name: 'title', weight: 0.4 },
                { name: 'description', weight: 0.3 },
                { name: 'content', weight: 0.2 },
                { name: 'tags', weight: 0.05 },
                { name: 'categories', weight: 0.05 }
              ],
              includeMatches: true,
              threshold: 0.3,
              minMatchCharLength: 2
            });
          });
      };
      document.head.appendChild(script);
    }
  }

  function closeSearch() {
    if (searchOverlay) searchOverlay.classList.remove('active');
  }

  if (searchBtn) searchBtn.addEventListener('click', openSearch);
  if (searchClose) searchClose.addEventListener('click', closeSearch);

  // Close search on overlay backdrop click
  if (searchOverlay) {
    searchOverlay.addEventListener('click', (e) => {
      if (e.target === searchOverlay) closeSearch();
    });
  }

  // Keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && searchOverlay && searchOverlay.classList.contains('active')) {
      closeSearch();
    }
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      openSearch();
    }
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      if (!fuse) return;
      const query = e.target.value.trim();
      if (!query) {
        searchResults.innerHTML = '<p class="search-placeholder">Type to search...</p>';
        return;
      }
      const results = fuse.search(query).slice(0, 10);
      if (results.length === 0) {
        searchResults.innerHTML = '<p class="search-placeholder">No results found.</p>';
        return;
      }
      searchResults.innerHTML = results.map(result => {
        const item = result.item;
        const cats = item.categories ? item.categories.join(', ') : '';
        return `<div class="search-result-item">
          <a href="${item.url}">
            <div class="search-result-title">${item.title}</div>
            <div class="search-result-desc">${item.description || ''}</div>
            <div class="search-result-meta">
              <span>${item.date || ''}</span>
              ${cats ? `<span>${cats}</span>` : ''}
            </div>
          </a>
        </div>`;
      }).join('');
    });
  }

  // e) TOC SCROLLSPY — only observe headings inside .article-content
  const tocLinks = document.querySelectorAll('#TableOfContents a');
  const articleContent = document.querySelector('.article-content');
  if (tocLinks.length > 0 && articleContent) {
    const headings = articleContent.querySelectorAll('h2[id], h3[id], h4[id]');
    if (headings.length > 0) {
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            tocLinks.forEach(link => link.classList.remove('toc-active'));
            const tocLink = document.querySelector(`#TableOfContents a[href="#${CSS.escape(id)}"]`);
            if (tocLink) tocLink.classList.add('toc-active');
          }
        });
      }, { rootMargin: '-80px 0px -80% 0px' });

      headings.forEach(h => observer.observe(h));
    }
  }

  // f) SMOOTH SCROLL — with header offset and edge case protection
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (!href || href === '#') return;
      try {
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          const header = document.querySelector('.site-header');
          const headerOffset = header ? header.offsetHeight : 80;
          const elementPosition = target.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset - 16;
          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }
      } catch (err) {
        // Invalid selector, ignore
      }
    });
  });

  // g) READING PROGRESS BAR
  const progressBar = document.getElementById('reading-progress');
  if (progressBar) {
    window.addEventListener('scroll', () => {
      const article = document.querySelector('.article-content');
      if (!article) return;
      const articleTop = article.offsetTop;
      const articleHeight = article.offsetHeight;
      const windowHeight = window.innerHeight;
      const scrolled = window.scrollY - articleTop + windowHeight * 0.3;
      const progress = Math.min(Math.max(scrolled / articleHeight, 0), 1);
      progressBar.style.transform = `scaleX(${progress})`;
    }, { passive: true });
  }

  // h) CODE BLOCK LANGUAGE LABELS
  document.querySelectorAll('.highlight').forEach(block => {
    const codeEl = block.querySelector('code');
    if (!codeEl) return;
    // Hugo adds class like "language-python" or Chroma adds data-lang
    let lang = '';
    const classes = codeEl.className.split(' ');
    for (const cls of classes) {
      if (cls.startsWith('language-')) {
        lang = cls.replace('language-', '');
        break;
      }
    }
    // Fallback: check parent pre or the highlight div itself
    if (!lang) {
      const preEl = block.querySelector('pre');
      if (preEl) {
        const preClasses = preEl.className.split(' ');
        for (const cls of preClasses) {
          if (cls.startsWith('language-')) {
            lang = cls.replace('language-', '');
            break;
          }
        }
      }
    }
    // Fallback: parse from highlight shortcode class
    if (!lang) {
      const highlightClasses = block.className.split(' ');
      for (const cls of highlightClasses) {
        if (cls !== 'highlight' && cls.length > 0) {
          lang = cls;
          break;
        }
      }
    }
    if (lang) {
      const label = document.createElement('span');
      label.className = 'code-lang-label';
      label.textContent = lang;
      block.style.position = 'relative';
      block.appendChild(label);
    }
  });

  // i) SHARE COPY BUTTON
  const shareCopyBtn = document.getElementById('share-copy-btn');
  if (shareCopyBtn) {
    shareCopyBtn.addEventListener('click', () => {
      const url = shareCopyBtn.dataset.url || window.location.href;
      navigator.clipboard.writeText(url).then(() => {
        shareCopyBtn.classList.add('copied');
        setTimeout(() => shareCopyBtn.classList.remove('copied'), 2000);
      });
    });
  }

  // j) SCROLL REVEAL ANIMATIONS
  const revealSelectors = [
    '.glance-section',
    '.stats-section',
    '.featured-projects-section',
    '.home-skills-section',
    '.home-ds-section',
    '.home-learning-section',
    '.featured-section',
    '.latest-section',
    '.explore-section',
    '.about-preview',
    '.section-heading',
    '.article-card',
    '.project-card',
    '.explore-card',
    '.about-section',
    '.about-card',
    '.achievement-section',
    '.cert-item',
    '.learning-path-card',
    '.stanford-card',
    '.ds-kpi-card',
    '.ds-chart-card',
    '.project-page .project-header',
    '.project-page .project-cover',
    '.list-header',
    '.article-header',
    '.article-cover',
    '.article-footer',
    '.related-posts',
    '.connect-card',
    '.timeline-item',
    '.skill-category',
    '.skill-category-card',
    '.about-hero-card',
    '.about-quick-card',
    '.domain-hero',
    '.domain-pillar-card',
    '.pipeline-node',
    '.taxonomy-card',
  ];

  // Add reveal class to elements
  revealSelectors.forEach(selector => {
    document.querySelectorAll(selector).forEach((el, i) => {
      if (!el.classList.contains('reveal') && !el.classList.contains('reveal-left') && !el.classList.contains('reveal-right')) {
        el.classList.add('reveal');
        el.style.setProperty('--i', i);
      }
    });
  });

  // Add stagger class to grids
  document.querySelectorAll('.article-grid, .explore-grid, .cert-grid, .connect-grid, .skills-group, .about-cards, .about-timeline').forEach(grid => {
    grid.classList.add('stagger-children');
  });

  // Intersection Observer for reveals
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -60px 0px'
  });

  document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach(el => {
    revealObserver.observe(el);
  });

  // k) STATS COUNTER ANIMATION
  const statNumbers = document.querySelectorAll('.stat-number');
  if (statNumbers.length > 0) {
    const countObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const text = el.textContent.trim();
          const num = parseInt(text, 10);
          if (!isNaN(num) && num > 0) {
            animateCount(el, num, text.replace(String(num), ''));
          }
          countObserver.unobserve(el);
        }
      });
    }, { threshold: 0.5 });

    statNumbers.forEach(el => countObserver.observe(el));
  }

  function animateCount(el, target, suffix) {
    const duration = 1200;
    const start = performance.now();
    const easeOutQuart = t => 1 - Math.pow(1 - t, 4);

    function step(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const current = Math.floor(easeOutQuart(progress) * target);
      el.textContent = current + suffix;
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target + suffix;
      }
    }
    el.textContent = '0' + suffix;
    requestAnimationFrame(step);
  }

  // l) SCROLL TO TOP BUTTON
  const scrollTopBtn = document.createElement('button');
  scrollTopBtn.className = 'scroll-top';
  scrollTopBtn.setAttribute('aria-label', 'Scroll to top');
  scrollTopBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"/></svg>';
  document.body.appendChild(scrollTopBtn);

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }
  }, { passive: true });

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // m) ACCESSIBLE HEADER DROPDOWNS
  document.querySelectorAll('.nav-dropdown').forEach(dropdown => {
    const toggle = dropdown.querySelector('.nav-dropdown-toggle');
    if (!toggle) return;
    dropdown.addEventListener('mouseenter', () => toggle.setAttribute('aria-expanded', 'true'));
    dropdown.addEventListener('mouseleave', () => toggle.setAttribute('aria-expanded', 'false'));
    toggle.addEventListener('click', (e) => {
      if (window.innerWidth <= 960) return;
      const isOpen = dropdown.classList.contains('open');
      document.querySelectorAll('.nav-dropdown.open').forEach(d => {
        d.classList.remove('open');
        const t = d.querySelector('.nav-dropdown-toggle');
        if (t) t.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        e.preventDefault();
        dropdown.classList.add('open');
        toggle.setAttribute('aria-expanded', 'true');
      }
    });
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-dropdown')) {
      document.querySelectorAll('.nav-dropdown.open').forEach(d => {
        d.classList.remove('open');
        const t = d.querySelector('.nav-dropdown-toggle');
        if (t) t.setAttribute('aria-expanded', 'false');
      });
    }
  });

  // n) HOMEPAGE SKILLS TABS
  const skillTabBtns = document.querySelectorAll('[data-skill-tab]');
  const skillPanels = document.querySelectorAll('[data-skill-panel]');
  if (skillTabBtns.length > 0 && skillPanels.length > 0) {
    skillTabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.skillTab;
        skillTabBtns.forEach(b => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        skillPanels.forEach(p => p.classList.remove('active'));
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
        const activePanel = document.querySelector(`[data-skill-panel="${target}"]`);
        if (activePanel) activePanel.classList.add('active');
      });
    });
  }

  // o) SKILLS PAGE CATEGORY FILTER
  const skillFilterBtns = document.querySelectorAll('[data-skill-filter]');
  const skillWrappers = document.querySelectorAll('[data-skill-cat]');
  if (skillFilterBtns.length > 0 && skillWrappers.length > 0) {
    skillFilterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.skillFilter;
        skillFilterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        skillWrappers.forEach(wrap => {
          wrap.style.display = (target === 'all' || wrap.dataset.skillCat === target) ? '' : 'none';
        });
      });
    });
  }

  // p) PROJECTS DOMAIN FILTER
  const projFilterBtns = document.querySelectorAll('[data-filter]');
  const projCards = document.querySelectorAll('.projects-grid .project-card[data-domain]');
  if (projFilterBtns.length > 0 && projCards.length > 0) {
    projFilterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.filter;
        projFilterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        projCards.forEach(card => {
          card.style.display = (filter === 'all' || card.dataset.domain === filter) ? '' : 'none';
        });
      });
    });
  }

  // q) ANIMATED LEARNING PROGRESS BARS
  const progressBars = document.querySelectorAll('.progress-bar[data-progress]');
  if (progressBars.length > 0) {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const setFill = (bar) => {
      const pct = Math.min(Math.max(parseFloat(bar.dataset.progress || '0'), 0), 100);
      const fill = bar.querySelector('.progress-bar-fill');
      if (fill) fill.style.width = `${pct}%`;
    };

    if (prefersReduced) {
      progressBars.forEach(setFill);
    } else {
      const barObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setFill(entry.target);
            barObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.25 });
      progressBars.forEach(bar => barObserver.observe(bar));
    }
  }

  // r) COPY EMAIL BUTTON
  const copyEmailBtn = document.getElementById('copy-email-btn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', () => {
      const email = copyEmailBtn.dataset.email;
      if (!email) return;
      navigator.clipboard.writeText(email).then(() => {
        const orig = copyEmailBtn.textContent;
        copyEmailBtn.textContent = 'Copied!';
        setTimeout(() => { copyEmailBtn.textContent = orig; }, 2000);
      });
    });
  }

  // s) DATA SCIENCE INTERACTIVE SHOWCASE
  const dsShowcase = document.getElementById('ds-showcase');
  if (dsShowcase) {
    const lifecycleStages = [
      {
        badge: 'Stage 01 / 10',
        title: 'Data Collection & Ingestion',
        desc: 'Ingesting structured, semi-structured, and streaming datasets from relational databases, CSV/Parquet archives, REST APIs, and Kafka event streams with schema validation.',
        tools: ['Python', 'SQL', 'PySpark', 'Apache Kafka']
      },
      {
        badge: 'Stage 02 / 10',
        title: 'Data Cleaning & Integrity Checks',
        desc: 'Removing duplicate records, null customer identifiers, cancelled invoices, and invalid non-positive quantities/prices (e.g., 541,909 raw rows refined to 392,692 valid transactions).',
        tools: ['Pandas', 'PySpark', 'SQL', 'Data Validation']
      },
      {
        badge: 'Stage 03 / 10',
        title: 'Data Preprocessing & Scaling',
        desc: 'Applying logarithmic transforms to tame heavy right-skew in monetary/frequency variables, assembling feature vectors, and standardizing distributions before distance-based clustering.',
        tools: ['Scikit-learn', 'Spark MLlib', 'StandardScaler', 'Log1p']
      },
      {
        badge: 'Stage 04 / 10',
        title: 'Exploratory Data Analysis (EDA)',
        desc: 'Profiling summary statistics, inspecting univariate distributions, detecting outliers, and checking segment cardinality across invoices, products, and customers.',
        tools: ['Pandas', 'Matplotlib', 'Seaborn', 'Jupyter']
      },
      {
        badge: 'Stage 05 / 10',
        title: 'Statistical Analysis & Hypothesis Checks',
        desc: 'Evaluating feature correlations, variance structure, skewness, and silhouette separation across cluster configurations to verify statistical validity.',
        tools: ['NumPy', 'SciPy', 'Correlation Analysis', 'Distributions']
      },
      {
        badge: 'Stage 06 / 10',
        title: 'Feature Engineering',
        desc: 'Deriving domain features from raw transactions: calculating line-item revenue and aggregating Recency, Frequency, and Monetary (RFM) customer profiles.',
        tools: ['SparkSQL', 'RFM Modeling', 'Pandas', 'VectorAssembler']
      },
      {
        badge: 'Stage 07 / 10',
        title: 'Model Development & Comparison',
        desc: 'Training and benchmarking multiple algorithms — evaluating K-Means across K=2..8 alongside Agglomerative Clustering (Ward linkage) on identical standardized features.',
        tools: ['Spark MLlib', 'Scikit-learn', 'K-Means', 'Agglomerative']
      },
      {
        badge: 'Stage 08 / 10',
        title: 'Model Evaluation & Selection',
        desc: 'Comparing squared Euclidean silhouette scores consistently (K-Means K=2 achieved 0.6238 vs. Agglomerative 0.5567), avoiding misleading metric mismatches.',
        tools: ['Silhouette Score', 'Cross-Validation', 'Benchmarking']
      },
      {
        badge: 'Stage 09 / 10',
        title: 'Data Visualization',
        desc: 'Designing crisp plots — cluster comparisons, RFM profile distributions, correlation heatmaps, and pipeline diagrams tailored for clear interpretation.',
        tools: ['Matplotlib', 'Seaborn', 'SVG / Web Charts']
      },
      {
        badge: 'Stage 10 / 10',
        title: 'Communicating Actionable Insights',
        desc: 'Translating clusters into business personas (e.g., High-Value Frequent Segment vs. At-Risk Low-Frequency Segment) and persisting Parquet segments for Kafka streaming enrichment.',
        tools: ['Parquet', 'Kafka Streaming', 'Executive Dashboards']
      }
    ];

    const stageButtons = dsShowcase.querySelectorAll('.lifecycle-step');
    const detailEl = document.getElementById('lifecycle-detail');
    stageButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.stage || '0', 10);
        const st = lifecycleStages[idx];
        if (!st || !detailEl) return;
        stageButtons.forEach(b => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
        detailEl.innerHTML = `
          <div class="lifecycle-detail-badge">${st.badge}</div>
          <h4 class="lifecycle-detail-title">${st.title}</h4>
          <p class="lifecycle-detail-desc">${st.desc}</p>
          <div class="lifecycle-detail-tools">${st.tools.map(t => `<span class="tech-tag">${t}</span>`).join('')}</div>
        `;
      });
    });

    // Helper: Render Model Chart (Real Customer Segmentation Data)
    const modelWrap = document.getElementById('ds-model-chart');
    function renderModelChart(mode) {
      if (!modelWrap) return;
      if (mode === 'algorithms') {
        modelWrap.innerHTML = `
          <svg viewBox="0 0 420 200" class="ds-svg" role="img" aria-label="Silhouette score comparison">
            <line x1="130" y1="25" x2="130" y2="165" stroke="currentColor" stroke-opacity="0.2"/>
            <text x="120" y="68" text-anchor="end" class="svg-label">K-Means (K=2)</text>
            <rect x="136" y="48" width="212" height="28" rx="6" fill="var(--color-accent)" class="svg-bar"/>
            <text x="356" y="67" class="svg-val">0.6238</text>
            <text x="120" y="128" text-anchor="end" class="svg-label">Agglomerative</text>
            <rect x="136" y="108" width="189" height="28" rx="6" fill="#64748b" class="svg-bar"/>
            <text x="333" y="127" class="svg-val">0.5567</text>
            <text x="136" y="186" class="svg-note">Metric: Silhouette Score (sqeuclidean) · Higher is better</text>
          </svg>`;
      } else {
        modelWrap.innerHTML = `
          <svg viewBox="0 0 420 200" class="ds-svg" role="img" aria-label="Customer segment split">
            <text x="120" y="68" text-anchor="end" class="svg-label">Cluster 0 (1,654)</text>
            <rect x="136" y="48" width="130" height="28" rx="6" fill="var(--color-accent)" class="svg-bar"/>
            <text x="274" y="67" class="svg-val">38.13%</text>
            <text x="120" y="128" text-anchor="end" class="svg-label">Cluster 1 (2,684)</text>
            <rect x="136" y="108" width="210" height="28" rx="6" fill="#0ea5e9" class="svg-bar"/>
            <text x="354" y="127" class="svg-val">61.87%</text>
            <text x="136" y="186" class="svg-note">Total segmented base: 4,338 unique customers</text>
          </svg>`;
      }
    }
    renderModelChart('algorithms');
    dsShowcase.querySelectorAll('[data-chart="model"] button').forEach(btn => {
      btn.addEventListener('click', () => {
        dsShowcase.querySelectorAll('[data-chart="model"] button').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderModelChart(btn.dataset.mode);
      });
    });

    // Helper: Render RFM Profiles Chart (Real Data)
    const rfmWrap = document.getElementById('ds-rfm-chart');
    function renderRfmChart(metric) {
      if (!rfmWrap) return;
      const cfg = {
        monetary: {
          c0: 4566.18, c1: 497.30, unit: '', w0: 215, w1: 24,
          note: 'Average customer monetary value (Cluster 0 is ~9.2x higher)'
        },
        frequency: {
          c0: 8.49, c1: 1.68, unit: ' inv', w0: 215, w1: 43,
          note: 'Average invoices per customer across observation window'
        },
        recency: {
          c0: 25.39, c1: 133.15, unit: ' d', w0: 41, w1: 215,
          note: 'Average days since last purchase (lower = more recent)'
        }
      }[metric] || {};
      rfmWrap.innerHTML = `
        <svg viewBox="0 0 420 200" class="ds-svg" role="img" aria-label="RFM cluster comparison">
          <line x1="115" y1="25" x2="115" y2="165" stroke="currentColor" stroke-opacity="0.2"/>
          <text x="105" y="68" text-anchor="end" class="svg-label">Cluster 0</text>
          <rect x="122" y="48" width="${cfg.w0}" height="28" rx="6" fill="var(--color-accent)" class="svg-bar"/>
          <text x="${130 + cfg.w0}" y="67" class="svg-val">${cfg.c0}${cfg.unit}</text>
          <text x="105" y="128" text-anchor="end" class="svg-label">Cluster 1</text>
          <rect x="122" y="108" width="${cfg.w1}" height="28" rx="6" fill="#0ea5e9" class="svg-bar"/>
          <text x="${130 + cfg.w1}" y="127" class="svg-val">${cfg.c1}${cfg.unit}</text>
          <text x="122" y="186" class="svg-note">${cfg.note}</text>
        </svg>`;
    }
    renderRfmChart('monetary');
    dsShowcase.querySelectorAll('[data-chart="rfm"] button').forEach(btn => {
      btn.addEventListener('click', () => {
        dsShowcase.querySelectorAll('[data-chart="rfm"] button').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderRfmChart(btn.dataset.metric);
      });
    });

    // Helper: Demo Distribution Plot
    const distWrap = document.getElementById('ds-dist-chart');
    function renderDistChart(mode) {
      if (!distWrap) return;
      const bars = mode === 'raw'
        ? [115, 72, 40, 22, 14, 9, 6, 4]
        : [18, 46, 86, 108, 92, 62, 34, 16];
      const label = mode === 'raw' ? 'Right-skewed raw spend (Demo)' : 'Normalized after log1p transform (Demo)';
      const rects = bars.map((h, i) => {
        const x = 36 + i * 32;
        const y = 148 - h;
        return `<rect x="${x}" y="${y}" width="24" height="${h}" rx="4" fill="var(--color-accent)" fill-opacity="${0.55 + (h / 260)}" class="svg-bar"/>`;
      }).join('');
      distWrap.innerHTML = `
        <svg viewBox="0 0 320 185" class="ds-svg" role="img" aria-label="Distribution plot">
          <line x1="28" y1="148" x2="300" y2="148" stroke="currentColor" stroke-opacity="0.2"/>
          ${rects}
          <text x="160" y="172" text-anchor="middle" class="svg-note">${label}</text>
        </svg>`;
    }
    renderDistChart('raw');
    dsShowcase.querySelectorAll('[data-chart="dist"] button').forEach(btn => {
      btn.addEventListener('click', () => {
        dsShowcase.querySelectorAll('[data-chart="dist"] button').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderDistChart(btn.dataset.dist);
      });
    });

    // Helper: Demo Correlation Heatmap
    const heatWrap = document.getElementById('ds-heatmap-chart');
    const heatReadout = document.getElementById('ds-heatmap-readout');
    if (heatWrap) {
      const vars = ['Rec', 'Freq', 'Mon', 'AvgOrd'];
      const matrix = [
        [1.00, -0.44, -0.41, -0.18],
        [-0.44, 1.00, 0.78, 0.24],
        [-0.41, 0.78, 1.00, 0.67],
        [-0.18, 0.24, 0.67, 1.00]
      ];
      let cells = '';
      for (let r = 0; r < 4; r++) {
        cells += `<text x="52" y="${42 + r * 32}" text-anchor="end" class="svg-label">${vars[r]}</text>`;
        cells += `<text x="${78 + r * 48}" y="18" text-anchor="middle" class="svg-label">${vars[r]}</text>`;
        for (let c = 0; c < 4; c++) {
          const val = matrix[r][c];
          const fill = val >= 0
            ? `rgba(37, 99, 235, ${0.18 + Math.abs(val) * 0.72})`
            : `rgba(220, 38, 38, ${0.18 + Math.abs(val) * 0.65})`;
          const txtColor = Math.abs(val) > 0.5 ? '#ffffff' : 'currentColor';
          cells += `<g class="heat-cell" data-pair="${vars[r]} vs ${vars[c]}: r = ${val.toFixed(2)}">
            <rect x="${56 + c * 48}" y="${24 + r * 32}" width="44" height="28" rx="4" fill="${fill}"/>
            <text x="${78 + c * 48}" y="${42 + r * 32}" text-anchor="middle" font-size="10" font-weight="600" fill="${txtColor}">${val.toFixed(2)}</text>
          </g>`;
        }
      }
      heatWrap.innerHTML = `<svg viewBox="0 0 280 165" class="ds-svg" role="img" aria-label="Correlation matrix">${cells}</svg>`;
      heatWrap.querySelectorAll('.heat-cell').forEach(cell => {
        cell.addEventListener('mouseenter', () => {
          if (heatReadout) heatReadout.textContent = `Demo correlation — ${cell.dataset.pair}`;
        });
      });
    }

    // Helper: Demo Cluster Scatter Plot
    const scatterWrap = document.getElementById('ds-scatter-chart');
    function renderScatter(clusterFilter) {
      if (!scatterWrap) return;
      const pts0 = [[205,62],[222,48],[236,70],[214,82],[248,56],[262,74],[196,76],[232,42],[252,88],[240,64]];
      const pts1 = [[72,118],[88,104],[104,126],[118,112],[95,134],[128,124],[82,130],[110,96],[138,116],[66,108]];
      let dots = '';
      if (clusterFilter === 'all' || clusterFilter === '0') {
        dots += pts0.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="var(--color-accent)" fill-opacity="0.85"/>`).join('');
        dots += `<circle cx="231" cy="66" r="8" fill="none" stroke="var(--color-accent)" stroke-width="2"/>`;
      }
      if (clusterFilter === 'all' || clusterFilter === '1') {
        dots += pts1.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="#0ea5e9" fill-opacity="0.8"/>`).join('');
        dots += `<circle cx="100" cy="117" r="8" fill="none" stroke="#0ea5e9" stroke-width="2"/>`;
      }
      scatterWrap.innerHTML = `
        <svg viewBox="0 0 320 185" class="ds-svg" role="img" aria-label="Cluster scatter plot">
          <line x1="36" y1="20" x2="36" y2="152" stroke="currentColor" stroke-opacity="0.2"/>
          <line x1="36" y1="152" x2="295" y2="152" stroke="currentColor" stroke-opacity="0.2"/>
          ${dots}
          <text x="165" y="173" text-anchor="middle" class="svg-note">Standardized Feature Space + Centroids (Demo)</text>
        </svg>`;
    }
    renderScatter('all');
    dsShowcase.querySelectorAll('[data-chart="scatter"] button').forEach(btn => {
      btn.addEventListener('click', () => {
        dsShowcase.querySelectorAll('[data-chart="scatter"] button').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderScatter(btn.dataset.cluster);
      });
    });
  }

});

/* Blog topic filter + internship tab */
(function () {
  var bar = document.querySelector('[data-blog-filters]');
  if (bar) {
    var rows = document.querySelectorAll('.blog-row'), empty = document.getElementById('blog-empty');
    var apply = function (t) {
      var shown = 0;
      rows.forEach(function (r) { var ok = t === 'all' || r.dataset.track === t; r.hidden = !ok; if (ok) shown++; });
      bar.querySelectorAll('button').forEach(function (b) { var on = b.dataset.track === t; b.classList.toggle('active', on); b.setAttribute('aria-pressed', on); });
      if (empty) empty.hidden = shown > 0;
    };
    bar.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) apply(b.dataset.track); });
  }
  var hire = document.getElementById('hire');
  if (hire) {
    var tog = document.getElementById('hire-toggle'), panel = document.getElementById('hire-panel');
    var set = function (open) { panel.hidden = !open; tog.setAttribute('aria-expanded', open); };
    tog.addEventListener('click', function () { set(panel.hidden); });
    document.getElementById('hire-close').addEventListener('click', function () { set(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
  }
})();
