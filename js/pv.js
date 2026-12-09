(function(){var b=document.getElementById("pv-go");if(!b)return;b.addEventListener("click",function(){var c=document.querySelector('.sp[data-id="prenom-volume"]');if(!c)return;c.scrollIntoView({behavior:"smooth",block:"center"});var k=[].slice.call(c.querySelectorAll("button")).filter(function(x){return/personnaliser/i.test(x.textContent)})[0];setTimeout(function(){(k||c).click()},500)})})();
(function(){function open(){document.body.classList.add("pl-open")}if(/^#(b-portraits|litho)$/.test(location.hash))open();var b=document.getElementById("pl-go");if(!b)return;b.addEventListener("click",function(){open();setTimeout(function(){var t=document.getElementById("b-portraits")||document.getElementById("litho");if(t)window.scrollTo({top:t.getBoundingClientRect().top+window.scrollY-110,behavior:"smooth"})},60)})})();

/* Accueil resserré : favoris, Noël de saison */
(function(){var h=document.documentElement;
var d=new Date(),m=d.getMonth(),j=d.getDate();if(!(m===10||(m===11&&j<=10)))h.classList.add("no-noel");
function carte(id){var n=0;(function w(){var c=document.querySelector('.sp[data-id="'+id+'"]');if(!c){if(n++<80)setTimeout(w,50);return}var k=[].slice.call(c.querySelectorAll("button")).filter(function(x){return/personnaliser/i.test(x.textContent)})[0];if(k)k.click()})()}
document.addEventListener("click",function(e){var c=e.target.closest&&e.target.closest("#pv-go,#va-go");if(c){e.stopImmediatePropagation();e.preventDefault();carte(c.id==="pv-go"?"prenom-volume":"vase")}},true)})();
