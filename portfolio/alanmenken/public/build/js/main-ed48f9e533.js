(function () {
  function hydrateMedia() {
    var isDesktop = window.innerWidth >= 576;
    document.querySelectorAll('picture source[data-srcset]').forEach(function (src) {
      var val = src.getAttribute('data-srcset');
      if (val) {
        src.setAttribute('srcset', val);
        src.removeAttribute('data-srcset');
      }
    });

    document.querySelectorAll('img[data-src]').forEach(function (img) {
      var val = img.getAttribute('data-src');
      if (val && !img.getAttribute('src')) {
        img.setAttribute('src', val);
        img.removeAttribute('data-src');
      }
    });

    document.querySelectorAll('video[data-desktop-src]').forEach(function (vid) {
      var url = vid.getAttribute('data-desktop-src');
      if (url && !vid.getAttribute('src')) {
        vid.setAttribute('src', url);
        vid.addEventListener('loadeddata', function () {
          vid.classList.add('is-ready');
        }, { once: true });
      }
    });

    var introVid = document.getElementById('LandingVideoElement');
    if (introVid) {
      var chosen = introVid.getAttribute(isDesktop ? 'data-src-desktop' : 'data-src-mobile');
      if (chosen && !introVid.getAttribute('src')) {
        introVid.setAttribute('src', chosen);
      }
    }
  }

  function playPianoChord() {
    var AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    try {
      var ctx = new AudioCtx();
      [261.63, 329.63, 392.0, 493.88, 587.33].forEach(function (freq, idx) {
        var osc = ctx.createOscillator();
        var gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.value = freq;
        var t = ctx.currentTime + idx * 0.055;
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.exponentialRampToValueAtTime(0.035, t + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 1.1);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 1.15);
      });
    } catch (_) {}
  }

  function init() {
    hydrateMedia();

    var blocker = document.getElementById('LoadingBlocker');
    if (blocker) {
      blocker.classList.add('is-hidden');
    }

    var landing = document.querySelector('.LandingVideoContainer');
    var enterBtn = document.getElementById('LandingWelcomeMessageEnter');
    var skipBtn = document.getElementById('LandingVideoSkipButton');
    var introSound = document.getElementById('IntroSound');
    var introVideo = document.getElementById('LandingVideoElement');
    var muteToggle = document.getElementById('MuteToggle');
    var muted = true;

    function dismissIntro(withAudio) {
      if (!landing || landing.classList.contains('is-dismissed')) return;
      landing.classList.add('is-dismissed');
      document.body.classList.remove('video-active');
      if (withAudio) {
        muted = false;
        if (muteToggle) muteToggle.classList.remove('muted');
        playPianoChord();
        if (introSound) introSound.play().catch(function () {});
      }
    }

    if (enterBtn) {
      enterBtn.style.opacity = '1';
      enterBtn.style.pointerEvents = 'auto';
      enterBtn.style.cursor = 'pointer';
      enterBtn.addEventListener('click', function () {
        dismissIntro(true);
      });
    }

    if (skipBtn) {
      skipBtn.style.opacity = '1';
      skipBtn.style.pointerEvents = 'auto';
      skipBtn.style.cursor = 'pointer';
      skipBtn.addEventListener('click', function () {
        dismissIntro(false);
      });
    }

    if (introVideo) {
      introVideo.addEventListener('ended', function () {
        dismissIntro(false);
      });
      // Dismiss automatically after quick cinematic entrance so accordion works seamlessly
      window.setTimeout(function () {
        dismissIntro(false);
      }, 950);
    }

    if (muteToggle) {
      muteToggle.addEventListener('click', function () {
        muted = !muted;
        muteToggle.classList.toggle('muted', muted);
        if (!muted) {
          playPianoChord();
          if (introSound) introSound.play().catch(function () {});
        } else if (introSound) {
          introSound.pause();
        }
      });
    }

    // Selected Works 10-column interactive accordion
    var items = Array.prototype.slice.call(document.querySelectorAll('.SelectedWorks-item'));
    var worksModule = document.querySelector('.SelectedWorksModule');
    var singleModal = document.querySelector('.SelectedWorks-singleMode');
    var singleTitles = Array.prototype.slice.call(document.querySelectorAll('.SelectedWorks-item-vertical-title'));
    var currentIndex = 0;

    items.forEach(function (item, idx) {
      var title = item.getAttribute('data-title') || '';
      var song = item.getAttribute('data-song-title') || '';
      if (!item.querySelector('.SelectedWorks-stripCaption')) {
        var cap = document.createElement('div');
        cap.className = 'SelectedWorks-stripCaption';
        cap.innerHTML =
          '<div class="strip-title">' + title + '</div>' +
          (song ? '<div class="strip-song">' + song + '</div>' : '');
        item.appendChild(cap);
      }

      item.addEventListener('mouseenter', function () {
        items.forEach(function (el) { el.classList.remove('is-active'); });
        item.classList.add('is-active');
        var v = item.querySelector('video');
        if (v && v.readyState >= 2) {
          v.play().catch(function () {});
        }
      });

      item.addEventListener('click', function (e) {
        e.preventDefault();
        currentIndex = idx;
        if (singleModal) {
          singleTitles.forEach(function (t, tIdx) {
            t.classList.toggle('is-current', tIdx === currentIndex);
          });
          singleModal.classList.add('is-visible');
        }
        if (!muted) playPianoChord();
      });
    });

    if (singleModal) {
      singleModal.addEventListener('click', function (e) {
        if (e.target === singleModal) {
          singleModal.classList.remove('is-visible');
        }
      });
      var prevBtn = singleModal.querySelector('.SelectedWorks-navButton:not(.next)');
      var nextBtn = singleModal.querySelector('.SelectedWorks-navButton.next');
      if (prevBtn) {
        prevBtn.addEventListener('click', function (e) {
          e.stopPropagation();
          currentIndex = (currentIndex - 1 + singleTitles.length) % singleTitles.length;
          singleTitles.forEach(function (t, tIdx) {
            t.classList.toggle('is-current', tIdx === currentIndex);
          });
        });
      }
      if (nextBtn) {
        nextBtn.addEventListener('click', function (e) {
          e.stopPropagation();
          currentIndex = (currentIndex + 1) % singleTitles.length;
          singleTitles.forEach(function (t, tIdx) {
            t.classList.toggle('is-current', tIdx === currentIndex);
          });
        });
      }
      singleModal.querySelectorAll('.GeniusModeButton').forEach(function (btn) {
        btn.addEventListener('click', function (e) {
          e.stopPropagation();
          playPianoChord();
        });
      });
    }

    // View mode switcher (strips <-> overview grid)
    var stripBtn = document.querySelector('.ViewModeSwitch .button:not(.overview)');
    var overviewBtn = document.querySelector('.ViewModeSwitch .button.overview');
    if (stripBtn && overviewBtn && worksModule) {
      stripBtn.classList.add('is-active');
      stripBtn.addEventListener('click', function () {
        worksModule.classList.remove('is-overview');
        stripBtn.classList.add('is-active');
        overviewBtn.classList.remove('is-active');
      });
      overviewBtn.addEventListener('click', function () {
        worksModule.classList.add('is-overview');
        overviewBtn.classList.add('is-active');
        stripBtn.classList.remove('is-active');
      });
    }

    // News Sidebar
    var newsToggle = document.getElementById('NewsToggle');
    var newsSidebar = document.getElementById('NewsSidebar');
    var blockingOverlay = document.getElementById('BlockingOverlay');
    var newsClose = document.querySelector('.NewsSidebar-close');

    function closeNews() {
      if (newsSidebar) newsSidebar.classList.remove('is-open');
      if (blockingOverlay) blockingOverlay.classList.remove('is-visible');
    }

    if (newsToggle && newsSidebar) {
      newsToggle.addEventListener('click', function (e) {
        e.preventDefault();
        newsSidebar.classList.add('is-open');
        if (blockingOverlay) blockingOverlay.classList.add('is-visible');
      });
    }
    if (newsClose) {
      newsClose.addEventListener('click', function (e) {
        e.preventDefault();
        closeNews();
      });
    }
    if (blockingOverlay) {
      blockingOverlay.addEventListener('click', closeNews);
    }

    document.querySelectorAll('.NewsSidebar-description-expandButton').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var entry = btn.closest('.NewsSidebar-entry');
        if (!entry) return;
        var expanded = entry.classList.toggle('is-expanded');
        btn.textContent = expanded ? 'Show less' : 'Expand for more info';
      });
    });

    // Menu Toggle
    var menuToggle = document.getElementById('MenuToggle');
    var menu = document.getElementById('Menu');
    if (menuToggle && menu) {
      menuToggle.addEventListener('click', function (e) {
        e.preventDefault();
        var open = menu.classList.toggle('is-open');
        document.body.classList.toggle('menu-open', open);
      });
      menu.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function (e) {
          e.preventDefault();
          menu.classList.remove('is-open');
          document.body.classList.remove('menu-open');
        });
      });
    }

    document.querySelectorAll('.WorksLink').forEach(function (link) {
      link.addEventListener('click', function (e) {
        e.preventDefault();
        if (overviewBtn) overviewBtn.click();
      });
    });

    window.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        dismissIntro(false);
        closeNews();
        if (menu) {
          menu.classList.remove('is-open');
          document.body.classList.remove('menu-open');
        }
        if (singleModal) singleModal.classList.remove('is-visible');
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
