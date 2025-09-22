/* Minimal JS for nav toggle and quizzes */
document.addEventListener('DOMContentLoaded', function(){
  // nav toggle
  var btn = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  if(btn){
    btn.addEventListener('click', function(){ 
      if(links.style.display === 'flex') links.style.display = 'none'; else links.style.display = 'flex';
      links.style.flexDirection = 'column';
      links.style.background = 'rgba(2,6,23,0.6)';
      links.style.padding = '12px';
      links.style.position = 'absolute';
      links.style.right = '20px';
      links.style.top = '58px';
    });
  }

  // quiz grader for pages with class "quiz"
  var quizzes = document.querySelectorAll('.quiz');
  quizzes.forEach(function(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      var correct = 0;
      var total = 0;
      var qblocks = form.querySelectorAll('.q');
      qblocks.forEach(function(q){
        total++;
        var ans = q.dataset.answer;
        var opts = q.querySelectorAll('input[type=radio]');
        var found = false;
        opts.forEach(function(opt){
          if(opt.checked){
            if(opt.value === ans) { correct++; q.classList.add('correct'); }
            else { q.classList.add('incorrect'); }
            found = true;
          }
        });
        if(!found){ q.classList.add('skipped'); }
      });
      var results = form.querySelector('.results');
      if(results) results.innerHTML = '<strong>Score: ' + correct + ' / ' + total + '</strong><p class="small">Review answers and try again.</p>';
      window.scrollTo({top:form.offsetTop-20,behavior:'smooth'});
    });
  });
});
