document.addEventListener('DOMContentLoaded', () => {
    // ---- LÓGICA DO SIMULADOR ----
    const form = document.getElementById('simulador-form');
    const pontosValor = document.getElementById('pontos-valor');
    const statusBadge = document.getElementById('status-badge');
    const barCultivo = document.getElementById('bar-cultivo');
    const barAmbiental = document.getElementById('bar-ambiental');
    const barGestao = document.getElementById('bar-gestao');
    
    const pctCultivo = document.getElementById('pct-cultivo');
    const pctAmbiental = document.getElementById('pct-ambiental');
    const pctGestao = document.getElementById('pct-gestao');

    function calcularDiagnostico() {
        const solo = document.getElementById('solo').value;
        const agua = document.getElementById('agua').value;
        const insumos = document.getElementById('insumos').value;
        const biodiversidade = document.getElementById('biodiversidade').value;

        let vCultivo = solo === 'alto' ? 100 : (solo === 'medio' ? 60 : 20);
        let vAmbiental = agua === 'alto' ? 100 : (agua === 'medio' ? 50 : 10);
        let vGestao = insumos === 'alto' ? 100 : (insumos === 'medio' ? 60 : 30);
        
        if (biodiversidade === 'alto') {
            vAmbiental = Math.min(vAmbiental + 10, 100);
            vGestao = Math.min(vGestao + 10, 100);
        }

        const notaFinal = Math.round((vCultivo + vAmbiental + vGestao) / 3);

        pontosValor.textContent = notaFinal;
        pctCultivo.textContent = `${vCultivo}%`;
        barCultivo.style.width = `${vCultivo}%`;
        pctAmbiental.textContent = `${vAmbiental}%`;
        barAmbiental.style.width = `${vAmbiental}%`;
        pctGestao.textContent = `${vGestao}%`;
        barGestao.style.width = `${vGestao}%`;

        if (notaFinal >= 70) {
            statusBadge.textContent = "ALTAMENTE SUSTENTÁVEL";
            statusBadge.className = "badge-status success";
        } else {
            statusBadge.textContent = "MONITORAMENTO RECOMENDADA";
            statusBadge.className = "badge-status wait";
        }
    }

    form.querySelectorAll('select').forEach(select => {
        select.addEventListener('change', calcularDiagnostico);
    });

    calcularDiagnostico();
});

// ---- SISTEMA DE ALTERNÂNCIA DE ABAS DE MÍDIA INTEGRADO ----
function switchTab(tabName) {
    // Remove classe ativa de todos os blocos de conteúdo
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Remove classe ativa de todos os botões do menu lateral
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Ativa a aba e o botão correspondente
    const targetTab = document.getElementById(`tab-${tabName}`);
    const targetMenu = document.getElementById(`menu-${tabName}`);
    
    if (targetTab) targetTab.classList.add('active');
    if (targetMenu) targetMenu.classList.add('active');
}