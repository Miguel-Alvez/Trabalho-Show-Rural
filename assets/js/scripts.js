function boasVindas() {
    alert("Bem-vindo ao portal informativo do Show Rural Coopavel! Explore as tecnologias que estão mudando o campo.");
} 

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

function mostrarGaleria() {
    const conteudo = document.getElementById('conteudo-fotos');
    
    conteudo.style.display = 'block';
    
    conteudo.scrollIntoView({ behavior: 'smooth' });
}