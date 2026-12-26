function toggleMenu(){document.getElementById('menu').classList.toggle('open')}
function showMessage(text){alert(text)}
document.addEventListener('DOMContentLoaded',function(){
  var page=location.pathname.split('/').pop()||'index.html';
  document.querySelectorAll('.menu a').forEach(function(a){
    if(a.getAttribute('href')===page)a.classList.add('active');
  });
});
