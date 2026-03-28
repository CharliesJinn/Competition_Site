(function () {
  function addEvent(element, type, handler) {
    if (!element) {
      return;
    }
    if (element.addEventListener) {
      element.addEventListener(type, handler, false);
    } else if (element.attachEvent) {
      element.attachEvent("on" + type, handler);
    } else {
      element["on" + type] = handler;
    }
  }

  function hasClass(element, className) {
    return (" " + element.className + " ").indexOf(" " + className + " ") > -1;
  }

  function addClass(element, className) {
    if (!hasClass(element, className)) {
      element.className = element.className ? element.className + " " + className : className;
    }
  }

  function removeClass(element, className) {
    var classText = " " + element.className + " ";
    while (classText.indexOf(" " + className + " ") > -1) {
      classText = classText.replace(" " + className + " ", " ");
    }
    element.className = classText.replace(/^\s+|\s+$/g, "");
  }

  function toggleNavigation() {
    var toggle = document.getElementsByClassName ? document.getElementsByClassName("nav-toggle")[0] : null;
    var nav = document.getElementsByClassName ? document.getElementsByClassName("site-nav")[0] : null;
    if (!toggle || !nav) {
      return;
    }

    addEvent(toggle, "click", function () {
      if (hasClass(nav, "open")) {
        removeClass(nav, "open");
      } else {
        addClass(nav, "open");
      }
    });
  }

  function getByClass(root, className) {
    if (!root) {
      return [];
    }
    if (root.getElementsByClassName) {
      return root.getElementsByClassName(className);
    }
    return [];
  }

  function initCarousel() {
    var carousel = document.getElementById("home-banner");
    var slides = getByClass(carousel, "carousel-slide");
    var dots = getByClass(carousel, "carousel-dot");
    var prev = getByClass(carousel, "carousel-prev")[0];
    var next = getByClass(carousel, "carousel-next")[0];
    var current = 0;
    var timer = null;
    var i;

    if (!carousel || !slides.length) {
      return;
    }

    function show(index) {
      if (index < 0) {
        index = slides.length - 1;
      }
      if (index >= slides.length) {
        index = 0;
      }
      for (i = 0; i < slides.length; i = i + 1) {
        removeClass(slides[i], "is-active");
      }
      for (i = 0; i < dots.length; i = i + 1) {
        removeClass(dots[i], "is-active");
      }
      addClass(slides[index], "is-active");
      if (dots[index]) {
        addClass(dots[index], "is-active");
      }
      current = index;
    }

    function start() {
      stop();
      timer = window.setInterval(function () {
        show(current + 1);
      }, 5000);
    }

    function stop() {
      if (timer) {
        window.clearInterval(timer);
        timer = null;
      }
    }

    addEvent(prev, "click", function () {
      show(current - 1);
      start();
    });

    addEvent(next, "click", function () {
      show(current + 1);
      start();
    });

    for (i = 0; i < dots.length; i = i + 1) {
      (function (index) {
        addEvent(dots[index], "click", function () {
          show(index);
          start();
        });
      }(i));
    }

    addEvent(carousel, "mouseover", stop);
    addEvent(carousel, "mouseout", start);
    show(0);
    start();
  }

  addEvent(window, "load", function () {
    toggleNavigation();
    initCarousel();
  });
}());
