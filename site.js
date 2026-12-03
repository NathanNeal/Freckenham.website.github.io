const siteHeader = document.querySelector('.home-header');
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#site-nav');
const eventTabs = [...document.querySelectorAll('[role="tab"]')];

if (siteHeader) {
  const snowflakes = document.createElement('span');
  snowflakes.className = 'header-snowflakes';
  snowflakes.setAttribute('aria-hidden', 'true');

  for (const symbol of '❄❅❆❄❅❆❄❅❆❄') {
    const flake = document.createElement('span');
    flake.textContent = symbol;
    if (siteHeader.classList.contains('landing-home-header')) {
      flake.style.setProperty('--flake-fade-duration', `${(0.9 + Math.random() * 1.1).toFixed(2)}s`);
      flake.style.setProperty('--flake-fade-delay', `${(Math.random() * 0.4).toFixed(2)}s`);
    }
    snowflakes.append(flake);
  }
  siteHeader.append(snowflakes);
}

if (siteHeader && menuButton && navigation) {
  const headerRow = siteHeader.querySelector('.header-row');
  const wordmark = headerRow.querySelector('.wordmark');
  const desktopLinks = navigation.cloneNode(true);
  desktopLinks.removeAttribute('id');
  desktopLinks.className = 'header-nav-measure';
  desktopLinks.setAttribute('aria-hidden', 'true');
  desktopLinks.inert = true;
  headerRow.append(desktopLinks);

  function setMenuOpen(isOpen) {
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    navigation.classList.toggle('open', isOpen);
  }

  function updateHeaderLayout() {
    const gap = parseFloat(getComputedStyle(headerRow).columnGap) || 0;
    const requiredWidth = wordmark.getBoundingClientRect().width + gap + desktopLinks.getBoundingClientRect().width;
    const isCompact = requiredWidth > headerRow.getBoundingClientRect().width;
    if (isCompact === siteHeader.classList.contains('is-compact')) return;

    const focusInNav = navigation.contains(document.activeElement);
    const focusOnMenu = document.activeElement === menuButton;
    siteHeader.classList.toggle('is-compact', isCompact);
    setMenuOpen(false);
    if (isCompact && focusInNav) menuButton.focus();
    if (!isCompact && focusOnMenu) {
      const activeLink = navigation.querySelector('[aria-current="page"]') || navigation.querySelector('a');
      activeLink?.focus();
    }
  }

  menuButton.addEventListener('click', () => setMenuOpen(menuButton.getAttribute('aria-expanded') !== 'true'));
  navigation.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenuOpen(false);
  });

  updateHeaderLayout();
  if (typeof ResizeObserver === 'function') {
    const headerObserver = new ResizeObserver(updateHeaderLayout);
    for (const element of [headerRow, wordmark, desktopLinks]) headerObserver.observe(element);
  } else {
    window.addEventListener('resize', updateHeaderLayout);
    document.fonts?.ready.then(updateHeaderLayout);
  }
}

function selectEventTab(tab, moveFocus = false) {
  eventTabs.forEach((eventTab) => {
    const isSelected = eventTab === tab;
    eventTab.setAttribute('aria-selected', String(isSelected));
    eventTab.classList.toggle('is-active', isSelected);
    eventTab.tabIndex = isSelected ? 0 : -1;
    document.getElementById(eventTab.getAttribute('aria-controls')).hidden = !isSelected;
  });
  if (moveFocus) tab.focus();
}

eventTabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectEventTab(tab));
  tab.addEventListener('keydown', (event) => {
    let nextIndex;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % eventTabs.length;
    if (event.key === 'ArrowLeft') nextIndex = (index - 1 + eventTabs.length) % eventTabs.length;
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = eventTabs.length - 1;
    if (nextIndex !== undefined) {
      event.preventDefault();
      selectEventTab(eventTabs[nextIndex], true);
    }
  });
});

const villagePhotos = [
  ['countryside', 'DSC00023.JPG', 'Frosted berries on a branch', 'Simon Cock'],
  ['landmarks', 'DSC00031.JPG', 'The village playground on a frosty day', 'Simon Cock'],
  ['countryside', 'DSC00063.JPG', 'Cattle in a frosty field', 'Simon Cock'],
  ['landmarks', 'DSC00102.JPG', 'A thatched cottage in winter', 'Simon Cock'],
  ['countryside', 'DSC00121.JPG', 'A horse in a frosty field', 'Simon Cock'],
  ['landmarks', 'DSC00142.JPG', "St Andrew's Church in the snow", 'Simon Cock'],
  ['landmarks', 'DSC00206.JPG', 'Frosty fields around the church tower', 'Simon Cock'],
  ['landmarks', 'DSC00212.JPG', 'A red village post box', 'Simon Cock'],
  ['countryside', 'DSC00217.JPG', 'An elephant sculpture in a field', 'Simon Cock'],
  ['countryside', 'DSC00320.JPG', 'A field of crops at dusk'],
  ['countryside', 'DSC00342.JPG', 'Sunset over the fields'],
  ['countryside', 'DSC05004.JPG', 'Yellow spring flowers in the grass', 'Simon Cock'],
  ['countryside', 'DSC05107.JPG', 'Snowdrops growing in the grass'],
  ['countryside', 'IMG_4057.JPEG', 'A wintry view over trees and water'],
  ['landmarks', 'WhatsApp Image 2026-11-29 at 14.14.50 (2).jpeg', 'Homes and trees around the village'],
  ['landmarks', 'WhatsApp Image 2026-11-29 at 14.14.56 (2).jpeg', 'Village homes beside a green'],
  ['countryside', 'WhatsApp Image 2026-11-29 at 14.14.56 (4).jpeg', 'An open field beneath a winter sky'],
  ['countryside', 'WhatsApp Image 2026-11-29 at 14.14.56 (9).jpeg', 'A green field and distant trees'],
  ['landmarks', 'WhatsApp Image 2026-11-29 at 14.14.56.jpeg', 'A village road on an autumn day'],
  ['countryside', 'WhatsApp Image 2026-11-29 at 14.14.57 (1).jpeg', 'A tree and fence in a village field'],
  ['landmarks', 'WhatsApp Image 2026-11-29 at 14.14.57 (4).jpeg', "St Andrew's Churchyard"],
  ['landmarks', 'WhatsApp Image 2026-11-29 at 14.15.03 (4).jpeg', 'A lane bordered by hedgerows'],
  ['landmarks', 'WhatsApp Image 2026-11-29 at 14.15.03 (6).jpeg', 'Sunlight along a wooded lane'],
  ['landmarks', 'WhatsApp Image 2026-11-29 at 14.15.03 (11).jpeg', 'A tree-lined road in the village'],
  ['landmarks', 'WhatsApp Image 2026-11-29 at 14.15.27 (3).jpeg', 'Cottages along a village street'],
  ['landmarks', 'WhatsApp Image 2026-11-29 at 14.15.27.jpeg', 'A village sign beneath autumn trees'],
  ['countryside', 'WhatsApp Image 2026-11-29 at 14.15.28.jpeg', 'An open field and scattered trees'],
  ['landmarks', 'WhatsApp Image 2026-11-29 at 14.15.35 (2).jpeg', 'Village homes along the road'],
  ['landmarks', 'WhatsApp Image 2026-11-29 at 14.15.35 (4).jpeg', 'A roadside view beneath a tree'],
  ['countryside', 'WhatsApp Image 2026-11-29 at 14.15.36 (2).jpeg', 'Flowers beside a village path'],
  ['landmarks', 'WhatsApp Image 2026-11-29 at 14.15.36 (3).jpeg', 'A road lined with village homes'],
  ['countryside', 'WhatsApp Image 2026-11-29 at 14.15.36 (5).jpeg', 'Lee Brook beside a footpath'],
  ['countryside', 'WhatsApp Image 2026-11-29 at 14.15.36 (6).jpeg', 'A tree in a grassy field'],
  ['countryside', 'WhatsApp Image 2026-11-29 at 14.15.36 (8).jpeg', 'Sunlight over a field behind a fence'],
  ['landmarks', 'WhatsApp Image 2026-11-29 at 14.15.36 (11).jpeg', 'Freckenham homes along the street'],
  ['countryside', 'lee-brook-3130228.jpg', 'Lee Brook', 'Keith Evans', 'https://www.geograph.org.uk/photo/3130228'],
  ['countryside', 'mortimer-lane-2008583.jpg', 'Mortimer Lane', 'Hugh Venables', 'https://www.geograph.org.uk/photo/2008583'],
  ['countryside', 'peacock-on-mortimer-lane-2008555.jpg', 'A peacock on Mortimer Lane', 'Hugh Venables', 'https://www.geograph.org.uk/photo/2008555'],
  ['landmarks', 'villagehall_09_edited.jpg', 'The Village Hall and its grounds']
];

document.querySelectorAll('[data-slideshow]').forEach((slideshow) => {
  const photos = villagePhotos.filter(([group]) => group === slideshow.dataset.slideshow);
  const slides = photos.map(([, file, alt, photographer = 'Nathan J Neal', source], index) => {
    const slide = document.createElement('figure');
    slide.className = 'village-photo-slide';
    slide.setAttribute('role', 'group');
    slide.setAttribute('aria-roledescription', 'slide');
    slide.setAttribute('aria-label', `${index + 1} of ${photos.length}`);
    slide.setAttribute('aria-hidden', String(index !== 0));
    if (index === 0) slide.classList.add('is-current');

    const image = document.createElement('img');
    image.dataset.src = `images/gallery/index/web/${file}`;
    image.alt = alt;
    image.loading = index === 0 ? 'eager' : 'lazy';
    image.fetchPriority = index === 0 ? 'high' : 'low';
    slide.append(image);

    if (photographer) {
      const caption = document.createElement('figcaption');
      if (source) {
        const photoLink = document.createElement('a');
        photoLink.href = source;
        photoLink.textContent = `Photo by ${photographer}`;
        const licenseLink = document.createElement('a');
        licenseLink.href = 'https://creativecommons.org/licenses/by-sa/2.0/';
        licenseLink.textContent = 'CC BY-SA 2.0';
        caption.append(photoLink, document.createTextNode(' · '), licenseLink);
      } else {
        caption.textContent = `Photo by ${photographer}`;
      }
      slide.append(caption);
    }

    return slide;
  });
  slideshow.replaceChildren(...slides);

  let activeIndex = 0;
  function loadSlideImage(index) {
    const image = slides[index].querySelector('img');
    if (!image.dataset.src) return;

    image.loading = 'eager';
    image.src = image.dataset.src;
    delete image.dataset.src;
  }

  loadSlideImage(activeIndex);

  function showNextSlide() {
    const previousSlide = slides[activeIndex];
    activeIndex = (activeIndex + 1) % slides.length;
    const nextSlide = slides[activeIndex];

    loadSlideImage(activeIndex);
    loadSlideImage((activeIndex + 1) % slides.length);

    previousSlide.classList.remove('is-current');
    previousSlide.classList.add('is-leaving');
    previousSlide.setAttribute('aria-hidden', 'true');
    previousSlide.addEventListener('transitionend', (event) => {
      if (event.propertyName === 'opacity') previousSlide.classList.remove('is-leaving');
    }, { once: true });

    nextSlide.classList.add('is-current');
    nextSlide.setAttribute('aria-hidden', 'false');
  }

  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    loadSlideImage((activeIndex + 1) % slides.length);
    window.setInterval(() => {
      if (document.visibilityState === 'visible') showNextSlide();
    }, 5000);
  }
});

const villagePhotoGalleries = document.querySelectorAll('.village-photo-gallery');
const villagePhotoDialog = document.querySelector('.village-photo-dialog');

if (villagePhotoGalleries.length && villagePhotoDialog) {
  const enlargedPhoto = villagePhotoDialog.querySelector('img');
  const closePhotoButton = villagePhotoDialog.querySelector('.village-photo-close');
  const photoCredit = villagePhotoDialog.querySelector('[data-photo-credit]');
  const defaultPhotoCredit = photoCredit ? photoCredit.textContent : '';

  villagePhotoGalleries.forEach((gallery) => {
    gallery.addEventListener('click', (event) => {
      const trigger = event.target.closest('.village-photo-trigger');
      if (!trigger) return;

      const photo = trigger.querySelector('img');
      enlargedPhoto.src = trigger.dataset.fullSrc || photo.currentSrc || photo.src;
      enlargedPhoto.alt = photo.alt;

      if (photoCredit) {
        const { caption, photographer, creditSource, creditLicense } = trigger.dataset;
        if (caption) {
          photoCredit.textContent = caption;
        } else {
          const credit = photographer ? `Photo by ${photographer}` : defaultPhotoCredit;
          photoCredit.textContent = credit;
          if (creditSource) {
            const sourceLink = document.createElement('a');
            sourceLink.href = creditSource;
            sourceLink.textContent = credit;
            photoCredit.replaceChildren(sourceLink);
          }
          if (creditLicense) {
            const licenseLink = document.createElement('a');
            licenseLink.href = creditLicense;
            licenseLink.textContent = 'CC BY-SA 2.0';
            photoCredit.append(' · ', licenseLink);
          }
        }
      }

      villagePhotoDialog.showModal();
    });
  });

  closePhotoButton.addEventListener('click', () => villagePhotoDialog.close());
  villagePhotoDialog.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      villagePhotoDialog.close();
    }
  });
  villagePhotoDialog.addEventListener('click', (event) => {
    if (event.target === villagePhotoDialog) villagePhotoDialog.close();
  });
  villagePhotoDialog.addEventListener('close', () => {
    enlargedPhoto.removeAttribute('src');
    enlargedPhoto.alt = '';
    if (photoCredit) photoCredit.textContent = defaultPhotoCredit;
  });
}

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear(); 
