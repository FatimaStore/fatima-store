// Loading screen: shows the logo animation, then fades out after the page has loaded.
(function(){
  var l=document.getElementById("loader");if(!l)return;
  var start=Date.now(),MIN=window.FS_MIN||1100;
  function hide(){l.classList.add("done");setTimeout(function(){if(l.parentNode)l.parentNode.removeChild(l)},700)}
  function ready(){setTimeout(hide,Math.max(0,MIN-(Date.now()-start)))}
  if(document.readyState==="complete")ready();else window.addEventListener("load",ready);
})();
