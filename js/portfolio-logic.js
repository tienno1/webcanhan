(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.PortfolioLogic = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  function normalizeVi(input) {
    if (!input) return '';
    return String(input)
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D')
      .toLowerCase()
      .replace(/\s+/g, ' ')
      .trim();
  }

  function filterItems(items, options) {
    const list = Array.isArray(items) ? items : [];
    const category = options && options.category ? String(options.category) : 'all';
    const query = normalizeVi(options && options.query ? options.query : '');

    return list.filter((item) => {
      if (category !== 'all' && item.category !== category) {
        return false;
      }
      if (!query) return true;
      const haystack = normalizeVi(
        [item.title, item.tag, item.description, item.style, item.software, item.categoryLabel]
          .filter(Boolean)
          .join(' ')
      );
      return haystack.includes(query);
    });
  }

  function resolveActiveNav(pathname) {
    const raw = String(pathname || '').split('?')[0].split('#')[0];
    const file = decodeURIComponent(raw.split('/').pop() || 'index.html').toLowerCase();
    if (!file || file === 'index.html') return 'home';
    if (file === 'portfolio.html') return 'portfolio';
    if (file === 'profile.html' || file === 'cvonline.html' || file === 'profile_ver2.html') return 'profile';
    if (file === 'designer.html' || file === 'drawings.html' || file === 'scores.html') return 'archive';
    if (file === 'contact.html') return 'contact';
    return 'home';
  }

  function computeAcademicStats(courses) {
    const list = Array.isArray(courses) ? courses : [];
    let totalCredits = 0;
    let weightedGpaSum = 0;
    let weightedScore10Sum = 0;
    let aCount = 0;

    for (const c of list) {
      const credits = Number(c.credits) || 0;
      const gpa = Number(c.gpa);
      const score10 = Number(c.hp);
      if (credits > 0 && Number.isFinite(gpa)) {
        totalCredits += credits;
        weightedGpaSum += gpa * credits;
      }
      if (credits > 0 && Number.isFinite(score10)) {
        weightedScore10Sum += score10 * credits;
      }
      if (String(c.letter || '').trim().toUpperCase() === 'A') {
        aCount += 1;
      }
    }

    return {
      courseCount: list.length,
      totalCredits,
      gpa: totalCredits > 0 ? Number((weightedGpaSum / totalCredits).toFixed(2)) : 0,
      avg10: totalCredits > 0 ? Number((weightedScore10Sum / totalCredits).toFixed(2)) : 0,
      aCount,
    };
  }

  function paginateItems(items, page, pageSize) {
    const list = Array.isArray(items) ? items : [];
    const size = Math.max(1, Number(pageSize) || 12);
    const totalPages = Math.max(1, Math.ceil(list.length / size));
    const currentPage = Math.min(Math.max(1, Number(page) || 1), totalPages);
    const start = (currentPage - 1) * size;
    return {
      items: list.slice(start, start + size),
      currentPage,
      totalPages,
      totalItems: list.length,
    };
  }

  return {
    normalizeVi,
    filterItems,
    resolveActiveNav,
    computeAcademicStats,
    paginateItems,
  };
});
