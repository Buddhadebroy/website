// document.addEventListener('DOMContentLoaded', () => {
// 	const sections = document.querySelectorAll('.wp-block-brand-tab');
// 	const tabs = document.querySelectorAll('.section-item');

// 	let isClickScrolling = false;

// 	// Highlight tab on scroll
// 	const handleScroll = () => {
// 		if (isClickScrolling) return;

// 		let currentIndex = -1;
// 		const offset = window.innerHeight * 0.3;

// 		sections.forEach((section, idx) => {
// 			const rect = section.getBoundingClientRect();
// 			if (rect.top <= offset && rect.bottom >= offset) {
// 				currentIndex = idx;
// 			}
// 		});

// 		if (currentIndex !== -1) {
// 			tabs.forEach((tab, idx) => {
// 				tab.classList.toggle('active', idx === currentIndex);
// 			});
// 		}

// 		// Scroll transform effects
// 		const maxScroll = 1080;
// 		const scrollPosition = window.scrollY;
// 		let opacity = Math.min(scrollPosition / maxScroll, 1);

// 		sections.forEach((section, index) => {
// 			const nextSection = sections[index + 1];
// 			if (nextSection) {
// 				const nextTop = nextSection.getBoundingClientRect().top;
// 				const windowHeight = window.innerHeight;
// 				if (nextTop <= windowHeight) {
// 					const ratio = (windowHeight - nextTop) / windowHeight;
// 					const rotateX = -8.34568 * ratio;
// 					const scale = 0.81454 + (1 - 0.81454) * (1 - ratio);
// 					const translateY = 27.9226 * ratio;
// 					section.style.transform = `rotateX(${rotateX}deg) scale(${scale}) translateY(${translateY}px)`;
// 				} else {
// 					section.style.transform = 'none';
// 				}
// 			}
// 		});
// 	};

// 	// Scroll to section on tab click
// 	tabs.forEach((tab, idx) => {
// 		tab.addEventListener('click', () => {
// 			const target = sections[idx];
// 			if (!target) return;

// 			isClickScrolling = true;
// 			const getHeaderHeight = () => {
// 			  const header = document.querySelector('.heading-section');
// 			  return header ? header.offsetHeight : 0;
// 			};
			
			
// 			window.scrollTo({
// // 			  top: target.offsetTop - getHeaderHeight(),
// 			  top: target.getBoundingClientRect().top + window.scrollY - getHeaderHeight(),
// 			  behavior: 'smooth'
// 			});

// 			// Highlight tab immediately
// 			tabs.forEach((t, i) => {
// 				t.classList.toggle('active', i === idx);
// 			});

// 			// Allow scroll-based highlighting after delay
// 			setTimeout(() => {
// 				isClickScrolling = false;
// 			}, 600);
// 		});
// 	});

// 	// Initial highlight
// 	handleScroll();

// 	window.addEventListener('scroll', handleScroll);
// });

document.addEventListener('DOMContentLoaded', () => {
  const sections = document.querySelectorAll('.wp-block-brand-tab');
  const tabs = document.querySelectorAll('.section-item');

  let isClickScrolling = false;

  // Get header height dynamically
  const getHeaderHeight = () => {
    const header = document.querySelector('.heading-section');
    return header ? header.offsetHeight : 0;
  };

  // Highlight tab on scroll
  const handleScroll = () => {
    if (isClickScrolling) return;

    let currentIndex = -1;
    const offset = window.innerHeight * 0.3;

    sections.forEach((section, idx) => {
      const rect = section.getBoundingClientRect();
      if (rect.top <= offset && rect.bottom >= offset) {
        currentIndex = idx;
      }
    });

    if (currentIndex !== -1) {
      tabs.forEach((tab, idx) => {
        tab.classList.toggle('active', idx === currentIndex);
      });
    }

    // Scroll transform effects
    const maxScroll = 1080;
    const scrollPosition = window.scrollY;
    let opacity = Math.min(scrollPosition / maxScroll, 1);

    sections.forEach((section, index) => {
      const nextSection = sections[index + 1];
      if (nextSection) {
        const nextTop = nextSection.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        if (nextTop <= windowHeight) {
          const ratio = (windowHeight - nextTop) / windowHeight;
          const rotateX = -8.34568 * ratio;
          const scale = 0.81454 + (1 - 0.81454) * (1 - ratio);
          const translateY = 27.9226 * ratio;
          section.style.transform = `rotateX(${rotateX}deg) scale(${scale}) translateY(${translateY}px)`;
        } else {
          section.style.transform = 'none';
        }
      } else {
        section.style.transform = 'none';
      }
    });
  };

  // Scroll to section on tab click
  tabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => {
      const target = sections[idx];
      if (!target) return;

      isClickScrolling = true;

      // Reset transform on the target section to ensure it's fully visible
      target.style.transform = 'none';

      // Calculate scroll position
      const headerHeight = getHeaderHeight();
      const targetTop = target.getBoundingClientRect().top + window.scrollY - headerHeight;

      window.scrollTo({
        top: targetTop,
        behavior: 'smooth'
      });

      // Highlight tab immediately
      tabs.forEach((t, i) => {
        t.classList.toggle('active', i === idx);
      });

      // Allow scroll-based highlighting after scroll completes
      setTimeout(() => {
        isClickScrolling = false;
        handleScroll(); // Force re-evaluation of active tab after scroll
      }, 800); // Increased to ensure smooth scroll completes
    });
  });

  // Initial highlight and scroll effects
  handleScroll();

  window.addEventListener('scroll', handleScroll);
});