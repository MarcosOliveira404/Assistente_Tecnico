// ======================================================
// DATABASE DRIVERS
// ======================================================

const drivers = [
    {
        titulo: "Driver de vídeo com problema",
        categoria: "drivers",
        equipamento: "ambos",
        palavras: [
            "driver de vídeo",
            "driver de video",
            "placa de vídeo",
            "placa de video",
            "vídeo",
            "video",
            "tela piscando",
            "resolução errada",
            "resolucao errada",
            "driver gpu",
            "arteffatos",
            "tela preta driver"
        ],
        causas: [
            "Driver da GPU desatualizado, corrompido ou com conflito após atualização do Windows.",
            "Instalação sobreposta ou uso de utilitários automáticos que aplicaram versão incompatível.",
            "Configuração incorreta de resolução, taxa de atualização ou cabo de vídeo.",
            "Possível falha física na placa de vídeo ou solda quando o sintoma persiste fora do sistema."
        ],
        solucoes: [
            "Confira o adaptador de vídeo no Gerenciador de Dispositivos (Win + X) por avisos ou código de erro.",
            "Baixe o pacote oficial direto do fabricante (NVIDIA, AMD ou Intel) compatível com a versão do Windows.",
            "Se o defeito começou após update, use Reverter Driver ou faça instalação limpa (DDU em Modo de Segurança).",
            "Teste em outro monitor/cabo ou em bancada para descartar falha física da GPU."
        ],
        alertaSeguranca: "Ao usar DDU, crie ponto de restauração ou tenha o instalador oficial salvo antes de remover o driver atual.",
        dificuldade: "⭐⭐⭐☆☆"
    },
    {
        titulo: "Driver de áudio não funciona",
        categoria: "drivers",
        equipamento: "ambos",
        palavras: [
            "sem áudio",
            "sem audio",
            "sem som",
            "driver áudio",
            "driver audio",
            "alto falante",
            "fone não funciona",
            "fone nao funciona",
            "realtek",
            "saída de som"
        ],
        causas: [
            "Driver de som substituído por genérico ou corrompido após atualização do sistema.",
            "Dispositivo de saída desativado, mudo ou roteado para monitor/HDMI por engano.",
            "Conflito entre camadas de áudio (Realtek, Intel SST, USB Audio ou Bluetooth).",
            "Falha física no codec de áudio, conector P2/USB ou periférico externo."
        ],
        solucoes: [
            "Verifique o dispositivo de saída selecionado e o volume por aplicativo nas configurações de som do Windows.",
            "Teste outro fone ou caixa de som (P2/USB/Bluetooth) para isolar o periférico.",
            "Reinstale o driver oficial do fabricante do notebook ou da placa-mãe e reinicie.",
            "Se o codec não aparecer nem no Gerenciador de Dispositivos, avalie BIOS (HD Audio habilitado) ou hardware."
        ],
        dificuldade: "⭐⭐☆☆☆"
    },
    {
        titulo: "Driver de rede não reconhecido",
        categoria: "drivers",
        equipamento: "ambos",
        palavras: [
            "driver de rede",
            "placa de rede",
            "ethernet",
            "wifi",
            "wi-fi",
            "adaptador de rede",
            "sem internet driver",
            "controlador de rede"
        ],
        causas: [
            "Ausência do driver LAN/Wi-Fi após formatação ou instalação limpa do Windows.",
            "Driver incompatível com o chip (Realtek, Intel, MediaTek, Qualcomm) ou corrompido.",
            "Adaptador desabilitado no sistema, por chave/atalho de rádio ou bloqueado na BIOS.",
            "Defeito físico na interface de rede ou placa Wi-Fi M.2."
        ],
        solucoes: [
            "Procure por Controlador de Rede ou Ethernet/Wi-Fi com alerta no Gerenciador de Dispositivos.",
            "Baixe o instalador exato pelo modelo do notebook ou placa-mãe em outro aparelho (ou via tethering USB).",
            "Confira se o modo avião está desligado e se o adaptador não está desativado nas conexões.",
            "Se continuar ausente após reinstalação, teste adaptador USB externo para confirmar falha na placa."
        ],
        dificuldade: "⭐⭐⭐☆☆"
    },
    {
        titulo: "Driver de chipset desatualizado",
        categoria: "drivers",
        equipamento: "ambos",
        palavras: [
            "chipset",
            "driver chipset",
            "placa mãe",
            "placa mae",
            "driver placa mãe",
            "controlador",
            "usb não funciona",
            "pci"
        ],
        causas: [
            "Ausência ou versão antiga dos drivers de chipset após reinstalação do Windows.",
            "Conflitos em barramentos PCIe, USB, energia ou gerenciamento de clocks.",
            "Instalação de pacotes genéricos ou de outra geração de plataforma."
        ],
        solucoes: [
            "Identifique o modelo exato da placa-mãe (CPU-Z ou etiqueta) ou do notebook.",
            "Baixe o pacote de chipset diretamente no site do fabricante da placa ou da AMD/Intel.",
            "Instale com privilégios administrativos e reinicie o equipamento para aplicar os barramentos.",
            "Evite atualizadores automáticos de terceiros que costumam misturar versões."
        ],
        dificuldade: "⭐⭐⭐☆☆"
    },
    {
        titulo: "Driver incompatível após atualização do Windows",
        categoria: "drivers",
        equipamento: "ambos",
        palavras: [
            "driver incompatível",
            "driver incompativel",
            "atualização windows",
            "atualizacao windows",
            "driver parou",
            "erro driver",
            "driver corrompido",
            "código 43",
            "código 52"
        ],
        causas: [
            "Mudança de build/versão do Windows quebrando assinatura ou API de drivers antigos.",
            "Windows Update instalando automaticamente um driver genérico ou regressivo por cima do oficial.",
            "Restos de versões anteriores gerando conflito de registro ou inicialização."
        ],
        solucoes: [
            "Anote o código de erro do dispositivo no Gerenciador de Dispositivos (Propriedades > Geral).",
            "Tente Reverter Driver na aba Driver se o problema surgiu logo após uma atualização.",
            "Instale a versão homologada mais recente no site do fabricante e bloqueie substituição indevida se necessário.",
            "Em falhas recorrentes de boot, entre em Modo de Segurança para remover o driver problemático."
        ],
        alertaSeguranca: "Evite desabilitar permanentemente a verificação de assinatura de drivers em máquinas de produção sem necessidade comprovada.",
        dificuldade: "⭐⭐⭐⭐☆"
    }
];

// ======================================================
// FIM DATABASE DRIVERS
// ======================================================