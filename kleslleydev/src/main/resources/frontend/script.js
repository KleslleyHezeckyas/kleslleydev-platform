// Inicializar Ícones Lucide
lucide.createIcons();

// Efeito Mouse Glow
const glow = document.getElementById('cursorGlow');
document.addEventListener('mousemove', (e) => {
    glow.style.left = `${e.clientX}px`;
    glow.style.top = `${e.clientY}px`;
});

// Consumo da API Rest Spring Boot
const API_URL = 'http://localhost:8080/pdfs';

async function loadPDFs() {
    const container = document.getElementById('pdfContainer');
    
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error('Falha na rede');
        
        const data = await response.json();
        container.innerHTML = ''; // Limpa o loader

        data.forEach(pdf => {
            const card = document.createElement('div');
            card.className = 'pdf-card';
            
            card.innerHTML = `
                <div class="card-banner" style="background-image: url('${pdf.imagemCapa}')"></div>
                <div class="card-content">
                    <span class="card-tag">${pdf.categoria}</span>
                    <h3>${pdf.titulo}</h3>
                    <p>${pdf.descricao}</p>
                    <a href="${pdf.urlDownload}" class="btn-dl" target="_blank">
                        Download Masterizado <i data-lucide="download" style="width:16px"></i>
                    </a>
                </div>
            `;
            container.appendChild(card);
        });

        // Reinicializa os ícones dentro dos novos cards
        lucide.createIcons();

    } catch (error) {
        console.error('Erro ao buscar dados:', error);
        container.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 50px;">
                <p style="color: var(--accent-purple)">Aguardando conexão com a API Spring Boot...</p>
                <small style="color: #444">Verifique se o backend está rodando em ${API_URL}</small>
            </div>
        `;
    }
}

// Iniciar carregamento
document.addEventListener('DOMContentLoaded', loadPDFs);