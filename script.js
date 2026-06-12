document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('simulador-form');
    
    // Mapeamento dos elementos de saída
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

        // Pesos para as lógicas das barras
        let vCultivo = solo === 'alto' ? 100 : (solo === 'medio' ? 60 : 20);
        let vAmbiental = agua === 'alto' ? 100 : (agua === 'medio' ? 50 : 10);
        let vGestao = insumos === 'alto' ? 100 : (insumos === 'medio' ? 60 : 30);
        
        // Bónus da biodiversidade distribuído nas métricas
        if (biodiversidade === 'alto') {
            vAmbiental = Math.min(vAmbiental + 10, 100);
            vGestao = Math.min(vGestao + 10, 100);
        }

        // Média Geral
        const notaFinal = Math.round((vCultivo + vAmbiental + vGestao) / 3);

        // Atualizar interface de forma fluida
        pontosValor.textContent = notaFinal;
        
        pctCultivo.textContent = `${vCultivo}%`;
        barCultivo.style.width = `${vCultivo}%`;

        pctAmbiental.textContent = `${vAmbiental}%`;
        barAmbiental.style.width = `${vAmbiental}%`;

        pctGestao.textContent = `${vGestao}%`;
        barGestao.style.width = `${vGestao}%`;

        // Ajustar Badge de Status
        if (notaFinal >= 75) {
            statusBadge.textContent = "ALTAMENTE SUSTENTÁVEL";
            statusBadge.className = "badge-status success";
            statusBadge.style.background = "#dcfce7";
            statusBadge.style.color = "#15803d";
        } else {
            statusBadge.textContent = "MONITORIZAÇÃO RECOMENDADA";
            statusBadge.className = "badge-status wait";
            statusBadge.style.background = "#fef3c7";
            statusBadge.style.color = "#d97706";
        }
    }

    // Escutar alterações nos campos para calcular automaticamente em tempo real
    form.querySelectorAll('select').forEach(select => {
        select.addEventListener('change', calcularDiagnostico);
    });

    // Executa uma primeira vez para inicializar o painel
    calcularDiagnostico();
});

// Função para simular a troca de abas (opcional para navegação)
function switchTab(tabId) {
    console.log("Navegando para a aba: " + tabId);
    // Aqui podes adicionar lógica para esconder/mostrar seções caso queiras expandir o site futuramente.
}