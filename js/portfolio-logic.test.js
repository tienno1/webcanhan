const test = require('node:test');
const assert = require('node:assert/strict');
const {
  normalizeVi,
  filterItems,
  resolveActiveNav,
  computeAcademicStats,
  paginateItems,
  groupDesignerProjects,
} = require('./portfolio-logic');

test('normalizeVi strips Vietnamese diacritics and normalizes whitespace', () => {
  assert.equal(normalizeVi('Thiết Kế Đồ Họa'), 'thiet ke do hoa');
  assert.equal(normalizeVi('  Đoàn Viên  Trăng Rằm  '), 'doan vien trang ram');
});

test('filterItems matches category and diacritic-insensitive query', () => {
  const sample = [
    { title: 'Banner Quốc Khánh 2/9', category: 'poster', tag: 'Event', software: 'Photoshop' },
    { title: 'Căn Villa 3D Hiện Đại', category: '3d', tag: 'Architecture', software: 'Maya' },
    { title: 'Nhận Diện Mỹ Phẩm', category: 'branding', tag: 'Identity', software: 'Illustrator' },
  ];

  assert.equal(filterItems(sample, { category: 'all', query: '' }).length, 3);
  assert.equal(filterItems(sample, { category: 'poster', query: '' }).length, 1);
  assert.equal(filterItems(sample, { category: 'all', query: 'quoc khanh' }).length, 1);
  assert.equal(filterItems(sample, { category: 'all', query: 'my pham' })[0].category, 'branding');
  assert.equal(filterItems(sample, { category: '3d', query: 'photoshop' }).length, 0);
});

test('resolveActiveNav maps site pages to canonical nav groups', () => {
  assert.equal(resolveActiveNav('/'), 'home');
  assert.equal(resolveActiveNav('/index.html'), 'home');
  assert.equal(resolveActiveNav('/Portfolio.html'), 'portfolio');
  assert.equal(resolveActiveNav('/profile.html'), 'profile');
  assert.equal(resolveActiveNav('/designer.html'), 'archive');
  assert.equal(resolveActiveNav('/drawings.html'), 'archive');
  assert.equal(resolveActiveNav('/scores.html'), 'archive');
  assert.equal(resolveActiveNav('/contact.html'), 'contact');
});

test('computeAcademicStats calculates weighted GPA, average, credits, and A count', () => {
  const stats = computeAcademicStats([
    { credits: 4, hp: 9.0, gpa: 4.0, letter: 'A' },
    { credits: 4, hp: 8.0, gpa: 3.5, letter: 'B+' },
    { credits: 2, hp: 9.5, gpa: 4.0, letter: 'A' },
  ]);
  assert.equal(stats.courseCount, 3);
  assert.equal(stats.totalCredits, 10);
  assert.equal(stats.gpa, 3.8);
  assert.equal(stats.avg10, 8.7);
  assert.equal(stats.aCount, 2);
});

test('paginateItems clamps pages and slices items accurately', () => {
  const items = Array.from({ length: 15 }, (_, i) => i + 1);
  const p1 = paginateItems(items, 1, 6);
  assert.equal(p1.totalPages, 3);
  assert.deepEqual(p1.items, [1, 2, 3, 4, 5, 6]);
  const p3 = paginateItems(items, 99, 6);
  assert.equal(p3.currentPage, 3);
  assert.deepEqual(p3.items, [13, 14, 15]);
});

test('groupDesignerProjects merges single-image works by category while keeping multi-image and video projects standalone', () => {
  const blocks = groupDesignerProjects([
    { id: 'multi-1', title: 'Lookbook', category: 'publication', categoryLabel: 'Ấn phẩm', images: [{ src: 'a.jpg' }, { src: 'b.jpg' }] },
    { id: 'vid-1', title: 'Anim', category: 'publication', categoryLabel: 'Ấn phẩm', video: 'v.mp4', images: [] },
    { id: 'p1', title: 'Poster 1', category: 'poster', categoryLabel: 'Poster & Banner', images: [{ src: 'p1.jpg' }] },
    { id: 'p2', title: 'Poster 2', category: 'poster', categoryLabel: 'Poster & Banner', images: [{ src: 'p2.jpg' }] },
    { id: 'bg1', title: 'BG 1', category: 'background', categoryLabel: 'Background & Art', images: [{ src: 'bg1.jpg' }] },
    { id: 'w1', title: 'Web 1', category: 'website', categoryLabel: 'Thiết kế Web', link: { href: 'x.html' }, images: [{ src: 'w1.jpg' }] },
  ]);

  assert.equal(blocks.length, 5);
  assert.equal(blocks[0].type, 'project');
  assert.equal(blocks[1].type, 'project');
  assert.equal(blocks[2].type, 'collection');
  assert.equal(blocks[2].category, 'poster');
  assert.equal(blocks[2].layout, 'masonry');
  assert.equal(blocks[2].items.length, 2);
  assert.equal(blocks[3].category, 'background');
  assert.equal(blocks[3].layout, 'landscape');
  assert.equal(blocks[4].category, 'website');
  assert.equal(blocks[4].items[0].link.href, 'x.html');
});
