(function () {
  const prefersReducedMotion = () =>
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function getActiveKey() {
    if (window.PortfolioLogic) {
      return window.PortfolioLogic.resolveActiveNav(window.location.pathname);
    }
    const file = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
    if (!file || file === 'index.html') return 'home';
    if (file === 'portfolio.html') return 'portfolio';
    if (file === 'profile.html') return 'profile';
    if (['designer.html', 'drawings.html', 'scores.html'].includes(file)) return 'archive';
    if (file === 'contact.html') return 'contact';
    return 'home';
  }

  function currentFile() {
    return decodeURIComponent((window.location.pathname.split('/').pop() || 'index.html')).toLowerCase();
  }

  function buildBackdrop() {
    if (!document.getElementById('scroll-progress')) {
      const bar = document.createElement('div');
      bar.id = 'scroll-progress';
      bar.setAttribute('aria-hidden', 'true');
      document.body.prepend(bar);
    }

    if (!document.getElementById('starfield-container')) {
      const starfield = document.createElement('div');
      starfield.id = 'starfield-container';
      starfield.setAttribute('aria-hidden', 'true');
      starfield.innerHTML = `
        <div class="star-layer star-layer-1"></div>
        <div class="star-layer star-layer-2"></div>
        <div class="star-layer star-layer-3"></div>
      `;
      document.body.prepend(starfield);
    }

    if (!document.querySelector('.noise-overlay')) {
      const noise = document.createElement('div');
      noise.className = 'noise-overlay';
      noise.setAttribute('aria-hidden', 'true');
      document.body.appendChild(noise);
    }
  }

  function buildHeader() {
    const activeKey = getActiveKey();
    const file = currentFile();
    const existing = document.getElementById('site-header-mount') || document.querySelector('header#header');
    if (!existing) return;

    const headerHTML = `
      <header id="header" class="site-header" role="banner">
        <div class="site-header-inner">
          <a href="index.html" class="site-brand" aria-label="Trang chủ Phạm Viết Tiến">
            <img src="img/logo.png" alt="Logo Phạm Viết Tiến" onerror="this.style.display='none'">
            <span>Viết Tiến</span>
          </a>

          <nav class="site-nav" aria-label="Điều hướng chính">
            <ul class="site-nav-list">
              <li>
                <a href="index.html" class="site-nav-link ${activeKey === 'home' ? 'is-active' : ''}">Giới thiệu</a>
              </li>
              <li>
                <a href="Portfolio.html" class="site-nav-link ${activeKey === 'portfolio' ? 'is-active' : ''}">Portfolio</a>
              </li>
              <li>
                <a href="profile.html" class="site-nav-link ${activeKey === 'profile' ? 'is-active' : ''}">Hồ sơ</a>
              </li>
              <li class="site-dropdown ${activeKey === 'archive' ? 'is-active' : ''}">
                <button type="button" class="site-dropdown-trigger" aria-expanded="false" aria-haspopup="true">
                  <span>Lưu trữ</span>
                  <i class="fa-solid fa-chevron-down site-dropdown-chevron" aria-hidden="true"></i>
                </button>
                <div class="site-dropdown-panel" role="menu">
                  <div class="site-dropdown-group-label">Kho tác phẩm & học tập</div>
                  <a href="designer.html" class="site-dropdown-item ${file === 'designer.html' ? 'is-active' : ''}" role="menuitem">
                    <span>Thiết kế (Design)</span>
                    <span class="item-sub">30 dự án & hành trình sáng tạo</span>
                  </a>
                  <a href="drawings.html" class="site-dropdown-item ${file === 'drawings.html' ? 'is-active' : ''}" role="menuitem">
                    <span>Tranh vẽ & Sưu tầm</span>
                    <span class="item-sub">Chân dung, tĩnh vật & cảm hứng</span>
                  </a>
                  <a href="scores.html" class="site-dropdown-item ${file === 'scores.html' ? 'is-active' : ''}" role="menuitem">
                    <span>Bảng điểm học tập</span>
                    <span class="item-sub">Kết quả học phần & rèn luyện</span>
                  </a>
                </div>
              </li>
              <li class="site-dropdown">
                <button type="button" class="site-dropdown-trigger" aria-expanded="false" aria-haspopup="true">
                  <span>Studio & Web</span>
                  <i class="fa-solid fa-chevron-down site-dropdown-chevron" aria-hidden="true"></i>
                </button>
                <div class="site-dropdown-panel is-wide" role="menu">
                  <div>
                    <div class="site-dropdown-group-label">Công cụ Studio</div>
                    <a href="Album Studio.html" class="site-dropdown-item" role="menuitem">
                      <span>Album Studio</span>
                      <span class="item-sub">Dàn trang album cưới chuyên nghiệp</span>
                    </a>
                    <a href="Thiet_Ke_Anh_Cong.html" class="site-dropdown-item" role="menuitem">
                      <span>Thiết kế Ảnh Cổng</span>
                      <span class="item-sub">Tạo khung & bố cục ảnh cổng</span>
                    </a>
                    <a href="Thiet_Ke_Bia_Album.html" class="site-dropdown-item" role="menuitem">
                      <span>Thiết kế Bìa Album</span>
                      <span class="item-sub">Dàn bìa & gáy album cao cấp</span>
                    </a>
                  </div>
                  <div>
                    <div class="site-dropdown-group-label">Web & Học tập</div>
                    <a href="jalan/View.html" class="site-dropdown-item" role="menuitem">
                      <span>Website Du lịch Jalan</span>
                      <span class="item-sub">Dự án giao diện Web</span>
                    </a>
                    <a href="web-old/Bai-tap-ket-thuc-mon/trang chu.html" class="site-dropdown-item" role="menuitem">
                      <span>Web học tại lớp</span>
                      <span class="item-sub">Đồ án thực hành HTML/CSS</span>
                    </a>
                    <a href="web-old/bai-tap-ket-thuc-mon-hoc/Home.html" class="site-dropdown-item" role="menuitem">
                      <span>Web Funori kết thúc môn</span>
                      <span class="item-sub">Giao diện nội thất thương mại</span>
                    </a>
                    <a href="web-tieng-anh/de1.html" class="site-dropdown-item" role="menuitem">
                      <span>Ôn tập Tiếng Anh & Chính Trị</span>
                      <span class="item-sub">Đề 1 · Đề 2 · Cao đẳng · Chính trị</span>
                    </a>
                  </div>
                </div>
              </li>
            </ul>
          </nav>

          <div class="site-header-actions">
            <a href="contact.html" class="btn-primary site-header-cta ${activeKey === 'contact' ? 'ring-2 ring-white/40' : ''}">
              <span>Liên hệ</span>
              <i class="fa-solid fa-arrow-up-right-from-square text-xs" aria-hidden="true"></i>
            </a>
            <button type="button" class="site-menu-toggle" id="siteMenuToggle" aria-label="Mở menu điều hướng" aria-expanded="false" aria-controls="siteMobileDrawer">
              <i class="fa-solid fa-bars" aria-hidden="true"></i>
            </button>
          </div>
        </div>
      </header>

      <div class="site-mobile-backdrop" id="siteMobileBackdrop" aria-hidden="true"></div>
      <aside class="site-mobile-drawer" id="siteMobileDrawer" aria-label="Menu di động">
        <div class="site-mobile-header">
          <span class="font-display font-bold text-base text-white">Điều hướng</span>
          <button type="button" class="site-menu-toggle" id="siteMenuClose" style="display:inline-flex" aria-label="Đóng menu">
            <i class="fa-solid fa-xmark" aria-hidden="true"></i>
          </button>
        </div>

        <a href="index.html" class="site-mobile-link ${activeKey === 'home' ? 'is-active' : ''}">Giới thiệu</a>
        <a href="Portfolio.html" class="site-mobile-link ${activeKey === 'portfolio' ? 'is-active' : ''}">Portfolio</a>
        <a href="profile.html" class="site-mobile-link ${activeKey === 'profile' ? 'is-active' : ''}">Hồ sơ cá nhân</a>
        <a href="designer.html" class="site-mobile-link ${file === 'designer.html' ? 'is-active' : ''}">Thiết kế (Design)</a>
        <a href="drawings.html" class="site-mobile-link ${file === 'drawings.html' ? 'is-active' : ''}">Tranh vẽ & Sưu tầm</a>
        <a href="scores.html" class="site-mobile-link ${file === 'scores.html' ? 'is-active' : ''}">Bảng điểm học tập</a>

        <div class="site-mobile-section-label">Công cụ Studio</div>
        <a href="Album Studio.html" class="site-mobile-link">Album Studio</a>
        <a href="Thiet_Ke_Anh_Cong.html" class="site-mobile-link">Thiết kế Ảnh Cổng</a>
        <a href="Thiet_Ke_Bia_Album.html" class="site-mobile-link">Thiết kế Bìa Album</a>

        <div class="site-mobile-section-label">Dự án Web & Ôn tập</div>
        <a href="jalan/View.html" class="site-mobile-link">Website Jalan</a>
        <a href="web-old/Bai-tap-ket-thuc-mon/trang chu.html" class="site-mobile-link">Web học tại lớp</a>
        <a href="web-old/bai-tap-ket-thuc-mon-hoc/Home.html" class="site-mobile-link">Web kết thúc môn</a>
        <a href="web-tieng-anh/de1.html" class="site-mobile-link">Web Tiếng Anh Đề 1</a>
        <a href="web-tieng-anh/de2.html" class="site-mobile-link">Web Tiếng Anh Đề 2</a>
        <a href="web-tieng-anh/DE1tienganh/De1.html" class="site-mobile-link">TA Cao Đẳng Đề 1</a>
        <a href="web-tieng-anh/DE2tienganh/De2.html" class="site-mobile-link">TA Cao Đẳng Đề 2</a>
        <a href="web-tieng-anh/trinhtri.html" class="site-mobile-link">Web làm bài Chính Trị</a>

        <div class="mt-4 pt-4 border-t border-white/10">
          <a href="contact.html" class="btn-primary w-full">Liên hệ hợp tác</a>
        </div>
      </aside>
    `;

    existing.outerHTML = headerHTML;
    wireHeaderInteractions();
  }

  function wireHeaderInteractions() {
    const header = document.getElementById('header');
    const toggle = document.getElementById('siteMenuToggle');
    const closeBtn = document.getElementById('siteMenuClose');
    const drawer = document.getElementById('siteMobileDrawer');
    const backdrop = document.getElementById('siteMobileBackdrop');

    const setDrawerOpen = (open) => {
      if (!drawer || !backdrop || !toggle) return;
      drawer.classList.toggle('is-open', open);
      backdrop.classList.toggle('is-open', open);
      toggle.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    };

    toggle?.addEventListener('click', () => {
      const open = !drawer.classList.contains('is-open');
      setDrawerOpen(open);
    });
    closeBtn?.addEventListener('click', () => setDrawerOpen(false));
    backdrop?.addEventListener('click', () => setDrawerOpen(false));

    // Accessible desktop dropdown click/keyboard support
    const dropdowns = Array.from(document.querySelectorAll('.site-dropdown'));
    dropdowns.forEach((dd) => {
      const trigger = dd.querySelector('.site-dropdown-trigger');
      trigger?.addEventListener('click', (e) => {
        e.stopPropagation();
        const willOpen = !dd.classList.contains('is-open');
        dropdowns.forEach((other) => {
          other.classList.remove('is-open');
          other.querySelector('.site-dropdown-trigger')?.setAttribute('aria-expanded', 'false');
        });
        if (willOpen) {
          dd.classList.add('is-open');
          trigger.setAttribute('aria-expanded', 'true');
        }
      });
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.site-dropdown')) {
        dropdowns.forEach((dd) => {
          dd.classList.remove('is-open');
          dd.querySelector('.site-dropdown-trigger')?.setAttribute('aria-expanded', 'false');
        });
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
        dropdowns.forEach((dd) => {
          dd.classList.remove('is-open');
          dd.querySelector('.site-dropdown-trigger')?.setAttribute('aria-expanded', 'false');
        });
      }
    });

    if (header) {
      const syncScrollHeader = () => {
        header.classList.toggle('is-scrolled', window.scrollY > 24);
      };
      syncScrollHeader();
      window.addEventListener('scroll', syncScrollHeader, { passive: true });
    }
  }

  function buildFooter() {
    const mount = document.getElementById('site-footer-mount') || document.querySelector('footer.site-footer-placeholder');
    if (!mount) return;

    mount.outerHTML = `
      <footer class="site-footer" role="contentinfo">
        <div class="site-container">
          <div class="site-footer-grid">
            <div>
              <a href="index.html" class="site-brand mb-4">
                <img src="img/logo.png" alt="Logo Phạm Viết Tiến" onerror="this.style.display='none'">
                <span>Phạm Viết Tiến</span>
              </a>
              <p class="text-sm text-[#a2aac0] max-w-xs leading-relaxed mt-3">
                Graphic Designer tại Vũng Tàu. Chuyên nhận diện thương hiệu, thiết kế ấn phẩm, poster chiến dịch, dựng hình 3D và phát triển công cụ dàn trang Studio.
              </p>
              <div class="flex items-center gap-3 mt-5">
                <a href="https://www.facebook.com/hai.trinhthi.3110" target="_blank" rel="noopener noreferrer" aria-label="Facebook Phạm Viết Tiến" class="lightbox-icon-btn">
                  <i class="fa-brands fa-facebook-f" aria-hidden="true"></i>
                </a>
                <a href="https://zalo.me/0329240391" target="_blank" rel="noopener noreferrer" aria-label="Zalo 0329240391" class="lightbox-icon-btn text-xs font-bold">
                  Zalo
                </a>
                <a href="mailto:Phamviettien0329@gmail.com" aria-label="Gửi email cho Phạm Viết Tiến" class="lightbox-icon-btn">
                  <i class="fa-solid fa-envelope" aria-hidden="true"></i>
                </a>
              </div>
            </div>

            <div>
              <h3 class="site-footer-heading">Điều hướng</h3>
              <ul class="site-footer-links">
                <li><a href="index.html">Giới thiệu</a></li>
                <li><a href="Portfolio.html">Portfolio tuyển chọn</a></li>
                <li><a href="profile.html">Hồ sơ & Kỹ năng</a></li>
                <li><a href="designer.html">Kho thiết kế (Design)</a></li>
                <li><a href="drawings.html">Tranh vẽ & Sưu tầm</a></li>
                <li><a href="scores.html">Bảng điểm học tập</a></li>
              </ul>
            </div>

            <div>
              <h3 class="site-footer-heading">Studio & Dự án Web</h3>
              <ul class="site-footer-links">
                <li><a href="Album Studio.html">Album Studio v4</a></li>
                <li><a href="Thiet_Ke_Anh_Cong.html">Thiết kế Ảnh Cổng</a></li>
                <li><a href="Thiet_Ke_Bia_Album.html">Thiết kế Bìa Album</a></li>
                <li><a href="jalan/View.html">Website Jalan</a></li>
                <li><a href="web-tieng-anh/de1.html">Web Ôn tập Tiếng Anh</a></li>
                <li><a href="web-tieng-anh/trinhtri.html">Web làm bài Chính Trị</a></li>
              </ul>
            </div>

            <div>
              <h3 class="site-footer-heading">Liên hệ trực tiếp</h3>
              <ul class="site-footer-links">
                <li><a href="mailto:Phamviettien0329@gmail.com">Phamviettien0329@gmail.com</a></li>
                <li><a href="tel:0329240391" class="font-mono-num">0329 240 391</a></li>
                <li class="text-sm text-[#7c859e]">Bà Rịa - Vũng Tàu, Việt Nam</li>
                <li class="pt-2"><a href="contact.html" class="text-[#ccff00] font-semibold hover:underline">Gửi lời nhắn ngay →</a></li>
              </ul>
            </div>
          </div>

          <div class="site-footer-bottom">
            <span>&copy; 2026 Phạm Viết Tiến. Mọi quyền được bảo lưu.</span>
            <span>Graphic Design · Branding · 3D Architecture · Studio Tools</span>
          </div>
        </div>
      </footer>
    `;
  }

  function initScrollAndParallax() {
    const progressBar = document.getElementById('scroll-progress');
    const star1 = document.querySelector('.star-layer-1');
    const star2 = document.querySelector('.star-layer-2');
    const star3 = document.querySelector('.star-layer-3');

    let backTop = document.getElementById('siteBackTop');
    if (!backTop) {
      backTop = document.createElement('button');
      backTop.id = 'siteBackTop';
      backTop.type = 'button';
      backTop.className = 'site-back-top';
      backTop.setAttribute('aria-label', 'Lên đầu trang');
      backTop.innerHTML = '<i class="fa-solid fa-arrow-up" aria-hidden="true"></i>';
      backTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      });
      document.body.appendChild(backTop);
    }

    let ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY || 0;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, y / maxScroll));

      if (progressBar) {
        progressBar.style.transform = `scaleX(${ratio})`;
      }

      if (!prefersReducedMotion()) {
        if (star1) star1.style.transform = `translate3d(0, ${(y * -0.04).toFixed(1)}px, 0)`;
        if (star2) star2.style.transform = `translate3d(0, ${(y * -0.09).toFixed(1)}px, 0)`;
        if (star3) star3.style.transform = `translate3d(0, ${(y * -0.16).toFixed(1)}px, 0)`;
      }

      backTop.classList.toggle('is-visible', y > 360);
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
  }

  function initCustomCursor() {
    if (prefersReducedMotion()) return;
    if (!window.matchMedia || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (window.innerWidth <= 1024) return;

    const dot = document.createElement('div');
    dot.className = 'cursor-dot';
    dot.setAttribute('aria-hidden', 'true');
    const ring = document.createElement('div');
    ring.className = 'cursor-ring';
    ring.setAttribute('aria-hidden', 'true');
    document.body.append(dot, ring);

    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let visible = false;
    let rafId = null;

    const loop = () => {
      ringX += (targetX - ringX) * 0.18;
      ringY += (targetY - ringY) * 0.18;
      dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
      ring.style.transform = `translate3d(${ringX.toFixed(1)}px, ${ringY.toFixed(1)}px, 0)`;
      if (Math.abs(targetX - ringX) > 0.2 || Math.abs(targetY - ringY) > 0.2) {
        rafId = requestAnimationFrame(loop);
      } else {
        rafId = null;
      }
    };

    window.addEventListener('mousemove', (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) {
        visible = true;
        ringX = targetX;
        ringY = targetY;
        dot.style.opacity = '1';
        ring.style.opacity = '1';
      }
      if (!rafId) rafId = requestAnimationFrame(loop);
    }, { passive: true });

    document.addEventListener('mouseleave', () => {
      visible = false;
      dot.style.opacity = '0';
      ring.style.opacity = '0';
    });

    document.addEventListener('mouseover', (e) => {
      const interactive = e.target.closest('a, button, [role="button"], .gallery-card, .filter-tab, input, textarea');
      ring.classList.toggle('is-hovering', Boolean(interactive));
    });
  }

  let revealObserver = null;
  function observeReveals(root = document) {
    const nodes = Array.from(root.querySelectorAll('[data-reveal]:not(.is-revealed)'));
    if (!nodes.length) return;

    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      nodes.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-revealed');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
      );
    }

    nodes.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        el.classList.add('is-revealed');
      } else {
        revealObserver.observe(el);
      }
    });
  }

  // Toast helper
  let toastTimer = null;
  function showToast(message, type = 'success') {
    let toast = document.getElementById('siteToast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'siteToast';
      toast.className = 'site-toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    toast.className = `site-toast is-visible ${type === 'error' ? 'is-error' : 'is-success'}`;
    toast.innerHTML = `<i class="fa-solid ${type === 'error' ? 'fa-circle-exclamation text-[#ff5c77]' : 'fa-circle-check text-[#ccff00]'}" aria-hidden="true"></i><span></span>`;
    toast.querySelector('span').textContent = message;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 3200);
  }

  async function copyText(text, label) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        showToast(`Đã sao chép ${label || text}`);
        return;
      }
      throw new Error('Clipboard API unavailable');
    } catch {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        ta.style.pointerEvents = 'none';
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(ta);
        if (ok) {
          showToast(`Đã sao chép ${label || text}`);
          return;
        }
      } catch {
        // Fall through to error toast
      }
      showToast('Không thể sao chép tự động, vui lòng chọn và copy thủ công.', 'error');
    }
  }

  // Unified Fullscreen Lightbox
  const lightboxState = {
    items: [],
    index: 0,
    scale: 1,
    tx: 0,
    ty: 0,
    dragging: false,
    startX: 0,
    startY: 0,
    el: null,
  };

  function ensureLightbox() {
    if (lightboxState.el) return lightboxState.el;
    const el = document.createElement('div');
    el.id = 'siteLightbox';
    el.className = 'site-lightbox';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-label', 'Xem chi tiết tác phẩm');
    el.innerHTML = `
      <div class="lightbox-topbar">
        <span class="lightbox-counter" id="lbCounter">1 / 1</span>
        <div class="lightbox-toolbar">
          <button type="button" class="lightbox-icon-btn" id="lbZoomOut" aria-label="Thu nhỏ"><i class="fa-solid fa-magnifying-glass-minus" aria-hidden="true"></i></button>
          <button type="button" class="lightbox-icon-btn" id="lbReset" aria-label="Đặt lại tỉ lệ"><i class="fa-solid fa-rotate-left" aria-hidden="true"></i></button>
          <button type="button" class="lightbox-icon-btn" id="lbZoomIn" aria-label="Phóng to"><i class="fa-solid fa-magnifying-glass-plus" aria-hidden="true"></i></button>
          <button type="button" class="lightbox-icon-btn" id="lbClose" aria-label="Đóng cửa sổ xem ảnh"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button>
        </div>
      </div>

      <button type="button" class="lightbox-nav-btn lightbox-nav-prev" id="lbPrev" aria-label="Ảnh trước">
        <i class="fa-solid fa-chevron-left" aria-hidden="true"></i>
      </button>

      <div class="lightbox-stage" id="lbStage">
        <img id="lbImg" class="lightbox-img" src="" alt="" referrerpolicy="no-referrer">
      </div>

      <button type="button" class="lightbox-nav-btn lightbox-nav-next" id="lbNext" aria-label="Ảnh tiếp theo">
        <i class="fa-solid fa-chevron-right" aria-hidden="true"></i>
      </button>

      <div class="lightbox-caption">
        <div class="editorial-meta justify-center" id="lbMeta"></div>
        <h3 class="lightbox-caption-title" id="lbTitle"></h3>
        <p class="lightbox-caption-desc" id="lbDesc"></p>
      </div>
    `;
    document.body.appendChild(el);
    lightboxState.el = el;

    const img = el.querySelector('#lbImg');
    const applyTransform = () => {
      img.style.transform = `translate3d(${lightboxState.tx}px, ${lightboxState.ty}px, 0) scale(${lightboxState.scale})`;
      img.style.cursor = lightboxState.scale > 1 ? (lightboxState.dragging ? 'grabbing' : 'grab') : 'default';
    };

    const close = () => {
      el.classList.remove('is-open');
      document.body.style.overflow = '';
    };

    const renderCurrent = () => {
      const item = lightboxState.items[lightboxState.index];
      if (!item) return;
      lightboxState.scale = 1;
      lightboxState.tx = 0;
      lightboxState.ty = 0;
      applyTransform();
      img.src = item.src;
      img.alt = item.title || 'Tác phẩm thiết kế';
      el.querySelector('#lbCounter').textContent = `${lightboxState.index + 1} / ${lightboxState.items.length}`;
      el.querySelector('#lbTitle').textContent = item.title || 'Tác phẩm thiết kế';
      el.querySelector('#lbDesc').textContent = item.description || 'Thiết kế đồ họa bởi Phạm Viết Tiến.';

      const metaParts = [item.tag, item.style, item.software, item.date, item.size].filter(
        (v) => v && v !== 'None' && v !== 'Unknown'
      );
      el.querySelector('#lbMeta').innerHTML = metaParts
        .map((part, idx) => `${idx > 0 ? '<span class="sep" aria-hidden="true">·</span>' : ''}<span>${escapeHtml(part)}</span>`)
        .join('');

      const multi = lightboxState.items.length > 1;
      el.querySelector('#lbPrev').style.display = multi ? 'inline-flex' : 'none';
      el.querySelector('#lbNext').style.display = multi ? 'inline-flex' : 'none';
    };

    const step = (dir) => {
      if (lightboxState.items.length < 2) return;
      lightboxState.index = (lightboxState.index + dir + lightboxState.items.length) % lightboxState.items.length;
      renderCurrent();
    };

    el.querySelector('#lbClose').addEventListener('click', close);
    el.querySelector('#lbPrev').addEventListener('click', (e) => { e.stopPropagation(); step(-1); });
    el.querySelector('#lbNext').addEventListener('click', (e) => { e.stopPropagation(); step(1); });
    el.querySelector('#lbZoomIn').addEventListener('click', () => {
      lightboxState.scale = Math.min(3.5, Number((lightboxState.scale + 0.35).toFixed(2)));
      applyTransform();
    });
    el.querySelector('#lbZoomOut').addEventListener('click', () => {
      lightboxState.scale = Math.max(1, Number((lightboxState.scale - 0.35).toFixed(2)));
      if (lightboxState.scale === 1) {
        lightboxState.tx = 0;
        lightboxState.ty = 0;
      }
      applyTransform();
    });
    el.querySelector('#lbReset').addEventListener('click', () => {
      lightboxState.scale = 1;
      lightboxState.tx = 0;
      lightboxState.ty = 0;
      applyTransform();
    });

    el.addEventListener('click', (e) => {
      if (e.target === el || e.target.id === 'lbStage') close();
    });

    img.addEventListener('pointerdown', (e) => {
      if (lightboxState.scale <= 1) return;
      lightboxState.dragging = true;
      lightboxState.startX = e.clientX - lightboxState.tx;
      lightboxState.startY = e.clientY - lightboxState.ty;
      img.setPointerCapture(e.pointerId);
      applyTransform();
    });
    img.addEventListener('pointermove', (e) => {
      if (!lightboxState.dragging) return;
      lightboxState.tx = e.clientX - lightboxState.startX;
      lightboxState.ty = e.clientY - lightboxState.startY;
      applyTransform();
    });
    img.addEventListener('pointerup', () => {
      lightboxState.dragging = false;
      applyTransform();
    });

    document.addEventListener('keydown', (e) => {
      if (!el.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
      if (e.key === '+' || e.key === '=') {
        lightboxState.scale = Math.min(3.5, Number((lightboxState.scale + 0.35).toFixed(2)));
        applyTransform();
      }
      if (e.key === '-') {
        lightboxState.scale = Math.max(1, Number((lightboxState.scale - 0.35).toFixed(2)));
        if (lightboxState.scale === 1) { lightboxState.tx = 0; lightboxState.ty = 0; }
        applyTransform();
      }
      if (e.key === '0') {
        lightboxState.scale = 1; lightboxState.tx = 0; lightboxState.ty = 0;
        applyTransform();
      }
    });

    el._renderCurrent = renderCurrent;
    return el;
  }

  function openLightbox(items, startIndex = 0) {
    if (!Array.isArray(items) || !items.length) return;
    const el = ensureLightbox();
    lightboxState.items = items;
    lightboxState.index = Math.min(Math.max(0, startIndex), items.length - 1);
    el._renderCurrent();
    el.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function initSmoothPageLinks() {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href]');
      if (!link) return;
      if (link.target === '_blank' || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const href = link.getAttribute('href') || '';
      if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('http://') || href.startsWith('https://')) {
        return;
      }
      if (link.href === window.location.href) return;
      if (prefersReducedMotion()) return;
      e.preventDefault();
      document.body.classList.add('page-leaving');
      setTimeout(() => {
        window.location.href = link.href;
      }, 170);
    });
  }

  function handleImageFallback(img) {
    const parent = img.parentElement;
    if (!parent || parent.querySelector('.media-fallback')) return;
    img.style.display = 'none';
    const fb = document.createElement('div');
    fb.className = 'media-fallback';
    fb.innerHTML = `<i class="fa-regular fa-image text-2xl opacity-50" aria-hidden="true"></i><span class="text-xs font-medium">${escapeHtml(img.alt || 'Tác phẩm thiết kế')}</span>`;
    parent.appendChild(fb);
  }

  window.SiteUI = {
    openLightbox,
    showToast,
    copyText,
    observeReveals,
    escapeHtml,
    handleImageFallback,
  };

  document.addEventListener('DOMContentLoaded', () => {
    buildBackdrop();
    buildHeader();
    buildFooter();
    initScrollAndParallax();
    initCustomCursor();
    observeReveals(document);
    initSmoothPageLinks();
  });
})();
