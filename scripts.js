const elements = document.querySelectorAll('.banner-logo, .subtitulo, .botao-agendar');

elements.forEach((el,index)=>{
    setTimeout(()=>{
        el.classList.add('is-visible');
    }, 100 * index);
    el.classList.remove('is-visible');
});