// ======================================================
// DATABASE HARDWARE
// ======================================================

const hardware = [
    {
        titulo: "Computador não liga",
        categoria: "hardware",
        equipamento: "desktop",
        palavras: [
            "não liga",
            "nao liga",
            "pc não liga",
            "computador morto",
            "sem energia",
            "não acende",
            "não inicia",
            "fonte queimada",
            "botão power",
            "sem tensão"
        ],
        causas: [
            "Fonte de alimentação sem saída estável por desgaste, surto elétrico ou chave seletora/filtro com defeito.",
            "Cabo de energia, filtro de linha ou tomada sem alimentação adequada.",
            "Falha mecânica no botão Power do gabinete ou mau contato no conector F_PANEL da placa-mãe.",
            "Curto-circuito, umidade, oxidação ou falha no circuito VRM da placa-mãe."
        ],
        solucoes: [
            "Teste a tomada com outro aparelho e ligue o PC direto na parede (sem estabilizador ou régua duvidosa).",
            "Reconecte o cabo de energia na fonte e confira a chave traseira (se houver).",
            "Observe se LEDs de standby da placa-mãe acendem ou se os coolers ensaiam girar ao energizar.",
            "Faça teste de bancada desconectando USBs, GPU e discos; se persistir, teste com outra fonte ou leve para aferição da placa-mãe."
        ],
        alertaSeguranca: "Nunca abra a fonte de alimentação — capacitores retêm alta tensão mesmo fora da tomada.",
        dificuldade: "⭐⭐⭐⭐☆"
    },
    {
        titulo: "Computador liga, mas não aparece imagem",
        categoria: "hardware",
        equipamento: "ambos",
        palavras: [
            "sem vídeo",
            "sem video",
            "sem imagem",
            "monitor sem sinal",
            "liga mas não aparece imagem",
            "não dá vídeo",
            "tela preta",
            "bipando",
            "memória ram"
        ],
        causas: [
            "Módulos de memória RAM com oxidação, poeira ou encaixe incompleto.",
            "Cabo HDMI, DisplayPort, VGA ou entrada selecionada incorreta no monitor.",
            "Placa de vídeo dedicada mal encaixada no slot PCIe ou com defeito.",
            "BIOS corrompida, conflito de perfil XMP/DOCP ou falha de solda/GPU em notebooks."
        ],
        solucoes: [
            "Confirme se o monitor está na entrada correta e teste outro cabo de vídeo.",
            "Desligue da tomada, remova os pentes de RAM, limpe os contatos com borracha macia ou limpa-contato e teste um por vez.",
            "Em desktops com placa de vídeo offboard, teste o vídeo onboard (se o processador tiver gráfico integrado).",
            "Faça o reset da BIOS (CMOS) removendo a pilha CR2032 por alguns minutos com o cabo desconectado."
        ],
        alertaSeguranca: "Desligue o cabo de energia antes de remover RAM, GPU ou pilha da placa-mãe.",
        dificuldade: "⭐⭐⭐☆☆"
    },
    {
        titulo: "Computador muito lento",
        categoria: "hardware",
        equipamento: "ambos",
        palavras: [
            "computador lento",
            "pc lento",
            "travando",
            "demora",
            "baixo desempenho",
            "100 disco",
            "hd 100",
            "pouca ram",
            "upgrade ssd"
        ],
        causas: [
            "Capacidade de memória RAM insuficiente, forçando paginação excessiva em disco.",
            "Uso de HD mecânico (HDD) antigo ou com setores lentos para o sistema operacional.",
            "Thermal throttling (redução de clock por superaquecimento) ou excesso de processos em segundo plano.",
            "Armazenamento quase cheio (menos de 10–15% livre) ou hardware defasado."
        ],
        solucoes: [
            "Verifique CPU, RAM e disco no Gerenciador de Tarefas (Ctrl + Shift + Esc) e desative apps desnecessários na inicialização.",
            "Libere espaço no disco do sistema e valide a saúde do armazenamento (SMART).",
            "Migre o sistema de HDD para SSD (SATA ou NVMe) para ganho imediato de resposta.",
            "Expanda a memória RAM respeitando dual-channel e o limite suportado pela placa-mãe."
        ],
        dificuldade: "⭐⭐☆☆☆"
    },
    {
        titulo: "Computador desliga ou reinicia sozinho",
        categoria: "hardware",
        equipamento: "ambos",
        palavras: [
            "desliga sozinho",
            "reinicia",
            "apaga",
            "desligando",
            "reiniciando",
            "superaquecimento",
            "esquentando",
            "pasta térmica",
            "cooler"
        ],
        causas: [
            "Superaquecimento de CPU ou GPU acionando desligamento de proteção térmica.",
            "Fonte de alimentação com queda de linha sob carga ou defeito em picos de consumo.",
            "Memória RAM instável ou com setores defeituosos.",
            "Acúmulo de poeira no dissipador, pasta térmica ressecada ou falha em ventoinha/bomba."
        ],
        solucoes: [
            "Limpe poeira de coolers, grades e dissipadores; em notebooks, evite uso sobre camas ou tecidos.",
            "Monitore temperaturas em idle e em carga; troque a pasta térmica (e thermal pads, se necessário).",
            "Teste a memória RAM e verifique se há telas azuis ou logs críticos no Visualizador de Eventos.",
            "Teste com outra fonte compatível (em desktops) ou carregador/bateria (em notebooks)."
        ],
        alertaSeguranca: "Segure as pás das ventoinhas ao usar ar comprimido para não gerar tensão reversa no circuito.",
        dificuldade: "⭐⭐⭐⭐☆"
    },
    {
        titulo: "HD ou SSD não é reconhecido",
        categoria: "hardware",
        equipamento: "ambos",
        palavras: [
            "hd não aparece",
            "ssd não aparece",
            "disco não encontrado",
            "armazenamento",
            "hd sumiu",
            "nvme não detectado",
            "sata",
            "gerenciamento de disco"
        ],
        causas: [
            "Cabo SATA de dados/energia solto ou danificado, ou encaixe M.2/NVMe frouxo.",
            "Configuração de BIOS/UEFI (modo de controladora, CSM/VMD ou porta desabilitada).",
            "Disco novo sem inicialização, partição ou letra de unidade no Windows.",
            "Falha eletrônica/física na PCB do SSD ou no atuador/cabeça do HDD."
        ],
        solucoes: [
            "Reconecte cabos SATA ou reinstale o SSD M.2 e teste outra porta/slot na placa-mãe.",
            "Confira na BIOS/UEFI se o dispositivo aparece antes de culpar o Windows.",
            "Se aparecer na BIOS mas não no Explorador, verifique em Gerenciamento de Disco (inicializar/alocar).",
            "Em caso de suspeita de falha física com dados importantes, evite gravações e teste em case externa ou bancada."
        ],
        dificuldade: "⭐⭐⭐☆☆"
    }

// ======================================================
// FIM DATABASE HARDWARE
// ======================================================
];