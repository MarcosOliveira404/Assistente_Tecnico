// ======================================================
// DATABASE BIOS / UEFI
// ======================================================

const bios = [
    {
        titulo: "Computador não inicia após alterar a BIOS",
        categoria: "bios",
        equipamento: "ambos",
        palavras: [
            "bios",
            "uefi",
            "configuração bios",
            "configuracao bios",
            "não inicia bios",
            "nao inicia bios",
            "erro bios",
            "alterei bios",
            "clear cmos",
            "xmp",
            "overclock"
        ],
        causas: [
            "Alterações incorretas em perfil de memória (XMP/EXPO/DOCP), tensões ou overclock impedindo o POST.",
            "Mudança de modo de inicialização (UEFI/CSM/Legacy) ou ordem de boot incompatível com o sistema instalado.",
            "Ativação de recursos como VMD/RAID ou parâmetros de segurança conflitantes com o disco.",
            "Configuração inadequada deixando o equipamento ligado sem saída de vídeo."
        ],
        solucoes: [
            "Entre na BIOS/UEFI e aplique Load Optimized Defaults / Load Setup Defaults, salvando em seguida.",
            "Confirme se o modo de boot (UEFI ou Legacy/CSM) corresponde ao usado na instalação do Windows.",
            "Verifique se o disco de boot aparece na lista de inicialização.",
            "Se não der vídeo para acessar o setup, faça Clear CMOS (jumper ou remoção da bateria CR2032 com cabo fora da tomada)."
        ],
        alertaSeguranca: "Desconecte o cabo de energia antes de fazer Clear CMOS ou remover a pilha CR2032.",
        dificuldade: "⭐⭐⭐⭐☆"
    },
    {
        titulo: "HD ou SSD não aparece na BIOS",
        categoria: "bios",
        equipamento: "ambos",
        palavras: [
            "hd bios",
            "ssd bios",
            "nvme bios",
            "bios não reconhece",
            "bios nao reconhece",
            "armazenamento",
            "disco não aparece",
            "disco nao aparece",
            "sata"
        ],
        causas: [
            "Cabos SATA de dados/energia frouxos ou defeituosos, ou módulo M.2/NVMe mal encaixado.",
            "Porta SATA/slot M.2 desabilitado ou compartilhado com outras linhas na placa-mãe.",
            "Configuração de controladora/VMD/RAID ocultando o disco em determinadas telas da BIOS.",
            "Falha eletrônica ou física no SSD/HDD."
        ],
        solucoes: [
            "Reconecte cabos SATA ou reinstale o SSD M.2 e teste outra porta/slot disponível.",
            "Revise na BIOS/UEFI as opções de controladora de armazenamento (AHCI/SATA/VMD).",
            "Observe se o disco aparece ao menos no menu de boot ou em outra máquina/case externa.",
            "Em caso de suspeita de defeito físico com dados sensíveis, evite testes agressivos e priorize recuperação."
        ],
        dificuldade: "⭐⭐⭐☆☆"
    },
    {
        titulo: "Erro de Boot - Nenhum sistema operacional encontrado",
        categoria: "bios",
        equipamento: "ambos",
        palavras: [
            "boot",
            "no bootable device",
            "no bootable media",
            "sem sistema operacional",
            "boot error",
            "boot manager",
            "sistema não encontrado",
            "sistema nao encontrado"
        ],
        causas: [
            "Ordem de boot priorizando pendrive, unidade vazia ou disco secundário sem sistema.",
            "Partição EFI/MSR ou bootloader do Windows corrompido após falha de energia ou atualização.",
            "Alternância entre UEFI e Legacy/CSM impedindo a leitura da tabela de partições (GPT/MBR).",
            "Disco de sistema desconectado ou com falha intermitente."
        ],
        solucoes: [
            "Remova pendrives, CDs/DVDs e discos externos antes de ligar.",
            "Confirme na BIOS se o disco do Windows está detectado e definido como primeira opção de boot.",
            "Ajuste o modo UEFI/Legacy conforme a instalação original do sistema.",
            "Se o disco aparecer na BIOS mas não iniciar, use mídia do Windows para reparo de inicialização."
        ],
        dificuldade: "⭐⭐⭐⭐☆"
    },
    {
        titulo: "Atualização da BIOS falhou",
        categoria: "bios",
        equipamento: "ambos",
        palavras: [
            "atualizar bios",
            "bios corrompida",
            "bios update",
            "falha bios",
            "erro atualização bios",
            "erro atualizacao bios",
            "flashback",
            "dual bios"
        ],
        causas: [
            "Queda de energia, desligamento ou remoção de pendrive durante a gravação do firmware.",
            "Arquivo de BIOS incorreto ou incompatível com a revisão exata da placa-mãe.",
            "Falha de leitura no pendrive/utilitário durante o processo de flash.",
            "Chip SPI/BIOS corrompido, impedindo POST ou vídeo."
        ],
        solucoes: [
            "Valide o modelo e a revisão exata da placa-mãe antes de qualquer tentativa de recuperação.",
            "Se a placa tiver BIOS Flashback, Q-Flash Plus ou Dual BIOS, siga o procedimento oficial de recuperação.",
            "Evite repetir flashes aleatórios sem confirmação do fabricante.",
            "Se o equipamento continuar morto sem vídeo, o reparo exige regravação do chip em bancada."
        ],
        alertaSeguranca: "Nunca desligue o PC nem desconecte energia durante gravação de BIOS; em notebooks, mantenha carregador firme e bateria estável.",
        dificuldade: "⭐⭐⭐⭐⭐"
    },
    {
        titulo: "Data e hora do computador sempre desconfiguram",
        categoria: "bios",
        equipamento: "ambos",
        palavras: [
            "data errada",
            "hora errada",
            "bateria bios",
            "bateria cmos",
            "cmos",
            "cr2032",
            "relógio computador",
            "relogio computador"
        ],
        causas: [
            "Bateria CMOS (geralmente CR2032 em desktops) esgotada ou com mau contato.",
            "Perda de configurações salvas no setup a cada desligamento da tomada.",
            "Falha no circuito RTC/alimentação de standby da placa-mãe.",
            "Fuso horário ou sincronização incorreta no sistema (quando o relógio da BIOS se mantém certo)."
        ],
        solucoes: [
            "Confira se a data e a hora também estão erradas dentro da BIOS/UEFI, não apenas no Windows.",
            "Substitua a bateria CMOS por uma nova do mesmo padrão (ex.: CR2032) e reconfigure o setup.",
            "Ative a sincronização automática de horário no sistema após corrigir o fuso.",
            "Se o problema persistir com pilha nova, investigue o circuito RTC da placa-mãe."
        ],
        dificuldade: "⭐⭐☆☆☆"
    }
];

// ======================================================
// FIM DATABASE BIOS / UEFI
// ======================================================