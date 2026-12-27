// Läuft vor dem ersten Bild: entscheidet, ob der Film spielt oder fünf Standbilder gezeigt werden.
(function(){var d=document.documentElement,q=location.search;d.classList.add('js');
if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&window.WebGL2RenderingContext&&!(innerWidth>innerHeight&&innerHeight<290))d.classList.add('film-an');})();
