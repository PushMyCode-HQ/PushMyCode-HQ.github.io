document.addEventListener('DOMContentLoaded', () => {
  const graphGrid = document.querySelector('.graph-grid');

  if (graphGrid) {
    const totalCells = 15 * 5;
    for (let i = 0; i < totalCells; i++) {
      const cell = document.createElement('div');
      cell.className = 'graph-cell';

      const isCommit = Math.random() > 0.55;
      if (isCommit) {
        const intensity = Math.random();
        if (intensity > 0.78) {
          cell.style.backgroundColor = '#39d353';
        } else if (intensity > 0.4) {
          cell.style.backgroundColor = '#26a641';
        } else {
          cell.style.backgroundColor = '#0e4429';
        }
      }

      cell.style.animationDelay = `${Math.random() * 1.5}s`;
      graphGrid.appendChild(cell);
    }
  }

  // Interactive v2.0.5 preview tabs
  const previewTabs = document.querySelectorAll('.preview-tab');
  const previewImg = document.getElementById('preview-image');
  const previewCaption = document.getElementById('preview-caption');
  previewTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      previewTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      const imgSrc = tab.getAttribute('data-img');
      const caption = tab.getAttribute('data-caption');
      if (previewImg && imgSrc) previewImg.setAttribute('src', imgSrc);
      if (previewCaption && caption) previewCaption.textContent = caption;
    });
  });

  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
});
