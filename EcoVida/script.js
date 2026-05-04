document.addEventListener('DOMContentLoaded', () => {
   
    // 1. Seleção de Elementos
    const btnConhecer = document.querySelector('.btn-primary'); // Botão "Conhecer Solução"
    const header = document.querySelector('header');


    // 2. Alerta de Interesse (Conversão)
    if (btnConhecer) {
        btnConhecer.addEventListener('click', () => {
            console.log('Interesse registrado na Metodologia/Solução.');
            // Opcional: alert('Redirecionando para nossa metodologia detalhada...');
        });
    }


    // 3. Efeito Dinâmico no Header ao Rolar
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.padding = '10px 0';
            header.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
            header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.08)';
        } else {
            header.style.padding = '20px 0';
            header.style.backgroundColor = '#ffffff';
            header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.05)';
        }
    });


    // 4. Suporte a Rolagem Suave (Smooth Scroll) para navegadores antigos
    // Nota: Já definimos isso no CSS, mas este JS garante que funcione em todos os links internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId !== '#') {
                e.preventDefault();
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
});
