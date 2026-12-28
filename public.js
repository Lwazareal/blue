// Pure-static bootstrap for the portfolio site.
// Exposes config/images from global variables, without calling /api.

(function () {
  var cfg = window.__PORTFOLIO_CONFIG__ || {};
  // Initialize Vue after globals exist.
  if (typeof Vue === 'undefined') {
    // Vue loaded after this script in some cases.
    return;
  }

  Vue.component('image-grid', {
    props: ['images'],
    template: `
      <div class="row">
        <article class="column" v-for="item in images" :key="item.src">
          <div class="image-container" :class="{ 'video-container': item.type === 'video' }">
            <img
              v-if="item.type === 'image' || !item.type"
              :src="item.src"
              :alt="item.alt || item.title"
              loading="lazy"
              decoding="async"
            />
            <video
              v-else-if="item.type === 'video'"
              class="portfolio-video"
              :src="item.src"
              :aria-label="item.alt || item.title"
              controls
              playsinline
              preload="metadata"
            ></video>
          </div>
          <h3 class="work-title" v-if="item.title" v-text="item.title"></h3>
        </article>
      </div>
    `
  });

  var sectionDefinitions = [
    { id: 'logos', title: 'Logos', index: '01', category: 'logos' },
    { id: 'thumbnails', title: 'Thumbnails', index: '02', category: 'thumbnails' },
    { id: 'posters', title: 'Posters', index: '03', category: 'posters' },
    { id: 'motion-graphics', title: 'Motion Graphics', index: '04', category: 'motion' }
  ];
  var thumbnailItems = (window.__PORTFOLIO_THUMBNAILS__ || []).map(function (item) {
    return {
      type: 'image',
      category: 'thumbnails',
      src: item.thumbSrc,
      title: item.title || item.thumbSrc.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' '),
      alt: item.alt || item.thumbSrc.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ')
    };
  });
  var portfolioItems = (window.__PORTFOLIO_IMAGES__ || []).concat(thumbnailItems);

  new Vue({
    el: '#app',
    data: {
      config: cfg,
      images: portfolioItems,
      currentText: '',
      currentYear: new Date().getFullYear()
    },
    computed: {
      portfolioSections: function () {
        var images = this.images;
        return sectionDefinitions.map(function (section) {
          return Object.assign({}, section, {
            items: images.filter(function (item) {
              return item.category === section.category;
            })
          });
        }).filter(function (section) {
          return section.items.length > 0;
        });
      }
    },
    mounted: function () {
      document.title = this.config.siteTitle || 'Portfolio';

      var desc = document.querySelector('meta[name="description"]');
      if (desc && this.config.siteDescription) desc.setAttribute('content', this.config.siteDescription);

      var author = document.querySelector('meta[name="author"]');
      if (author && this.config.authorName) author.setAttribute('content', this.config.authorName);

      this.startTextAnimation();
    },
    methods: {
      startTextAnimation: function () {
        if (!this.config.heroTexts || !this.config.heroTexts.length) return;

        var index = 0;
        this.currentText = this.config.heroTexts[0];

        setInterval(() => {
          index = (index + 1) % this.config.heroTexts.length;
          this.currentText = this.config.heroTexts[index];
        }, 3000);
      }
    }
  });
})();

