// ======================================================
// DATABASE WINDOWS
// ======================================================

const windows = [
    {
        titulo: "Windows não inicia",
        categoria: "windows",
        equipamento: "ambos",
        palavras: [
            "windows não inicia",
            "windows nao inicia",
            "não inicia",
            "nao inicia",
            "não entra no windows",
            "nao entra no windows",
            "tela preta",
            "erro de boot",
            "inicialização",
            "inicializacao",
            "reparo de inicialização",
            "modo de segurança"
        ],
        causas: [
            "Arquivos críticos do sistema ou do carregador de inicialização corrompidos após queda de energia, desligamento forçado ou update interrompido.",
            "Setores defeituosos ou degradação no SSD/HDD impedindo a leitura do kernel e da partição EFI.",
            "Ordem de boot alterada, modo UEFI/Legacy divergente ou conflito de driver carregado no boot."
        ],
        solucoes: [
            "Reinicie o equipamento e observe se há código de parada ou loop de reinicialização.",
            "Acesse o Ambiente de Recuperação (WinRE) e execute Reparo de Inicialização ou Restauração do Sistema.",
            "Se conseguir entrar no Modo de Segurança, remova atualizações/drivers recentes e rode SFC /scannow e DISM.",
            "Em falhas persistentes, teste a saúde do disco (SMART) e valide a integridade do BCD antes de reinstalar."
        ],
        alertaSeguranca: "Antes de formatar ou alterar partições no prompt de recuperação, faça backup dos arquivos em mídia externa.",
        dificuldade: "⭐⭐⭐⭐☆"
    },
    {
        titulo: "Windows muito lento",
        categoria: "windows",
        equipamento: "ambos",
        palavras: [
            "windows lento",
            "sistema lento",
            "travando",
            "computador lento",
            "demora para abrir",
            "disco 100",
            "inicialização lenta",
            "limpeza de disco"
        ],
        causas: [
            "Excesso de aplicativos e serviços na inicialização automática, além de tarefas em segundo plano e telemetria/indexação.",
            "Cache, arquivos temporários e sobras de desinstalação reduzindo espaço livre e aumentando fragmentação/paginação.",
            "Atualizações pendentes, drivers incompatíveis ou gargalo de memória/armazenamento."
        ],
        solucoes: [
            "Desative itens desnecessários na aba Inicializar do Gerenciador de Tarefas (Ctrl + Shift + Esc).",
            "Execute Limpeza de Disco / Armazenamento e mantenha margem livre adequada na unidade do sistema.",
            "Aplique atualizações pendentes do Windows e drivers oficiais (chipset, vídeo e armazenamento).",
            "Se o gargalo for contínuo, avalie diagnóstico SMART do disco, varredura de malware ou upgrade de RAM/SSD."
        ],
        dificuldade: "⭐⭐☆☆☆"
    },
    {
        titulo: "Tela Azul do Windows (BSOD)",
        categoria: "windows",
        equipamento: "ambos",
        palavras: [
            "tela azul",
            "bsod",
            "erro azul",
            "reinicia sozinho",
            "crash",
            "stop code",
            "código de parada",
            "minidump",
            "kernel"
        ],
        causas: [
            "Driver em modo kernel defeituoso ou incompatível após atualização ou instalação de hardware/software.",
            "Módulos de memória RAM instáveis, com perfil XMP/DOCP agressivo ou setores falhos.",
            "Falha no NVMe/SSD, superaquecimento em VRM/CPU/GPU ou corrupção de arquivos do sistema."
        ],
        solucoes: [
            "Anote o código de parada (ex.: CRITICAL_PROCESS_DIED, MEMORY_MANAGEMENT) e o módulo citado, se houver.",
            "Reverta ou reinstale drivers instalados recentemente e remova overclock temporariamente.",
            "Execute diagnóstico de memória (Windows Memory Diagnostic / MemTest86) e verifique temperaturas e SMART.",
            "Analise os arquivos de minidump para isolar o componente antes de recorrer à reinstalação limpa."
        ],
        alertaSeguranca: "Evite desligar o PC na tomada durante coleta de despejo de memória; registre o erro antes de reiniciar.",
        dificuldade: "⭐⭐⭐⭐⭐"
    },
    {
        titulo: "Windows Update apresenta erro",
        categoria: "windows",
        equipamento: "ambos",
        palavras: [
            "windows update",
            "erro atualização",
            "erro atualizacao",
            "não atualiza",
            "nao atualiza",
            "falha update",
            "atualização",
            "atualizacao",
            "0x8007",
            "0x8024"
        ],
        causas: [
            "Cache de atualização ou banco do componente corrompido após downloads interrompidos.",
            "Espaço insuficiente na partição do sistema ou da EFI para montar o pacote cumulativo.",
            "Serviços wuauserv/BITS/cryptsvc parados, conflito com VPN/proxy/firewall ou falha de conectividade."
        ],
        solucoes: [
            "Confirme espaço livre suficiente no disco e data/hora sincronizadas corretamente.",
            "Reinicie o equipamento e rode o solucionador de problemas do Windows Update.",
            "Valide se os serviços de atualização estão ativos e, se necessário, limpe/redefina o cache do Update com backup prévio.",
            "Em erros persistentes de build, aplique o pacote cumulativo manualmente ou faça instalação in-place mantendo arquivos."
        ],
        dificuldade: "⭐⭐⭐☆☆"
    },
    {
        titulo: "Windows apresenta mensagens de erro constantemente",
        categoria: "windows",
        equipamento: "ambos",
        palavras: [
            "erro windows",
            "mensagem de erro",
            "falha windows",
            "erro sistema",
            "windows com erro",
            "sfc",
            "dism",
            "explorer.exe"
        ],
        causas: [
            "Corrupção na imagem do sistema ou em bibliotecas compartilhadas após falhas de energia ou updates.",
            "Conflito de utilitários residentes, extensões de shell ou softwares incompatíveis com a versão atual.",
            "Alterações por malware ou falhas de leitura em setores do disco."
        ],
        solucoes: [
            "Registre o texto exato, o código do erro e o aplicativo/serviço associado antes de fechar a janela.",
            "Execute verificações de integridade do sistema (DISM /Online /Cleanup-Image /RestoreHealth e sfc /scannow).",
            "Rode varredura completa de segurança e teste em inicialização limpa para isolar conflitos de terceiros.",
            "Se os erros voltarem em arquivos aleatórios, faça teste de estresse/SMART no armazenamento."
        ],
        dificuldade: "⭐⭐⭐☆☆"
    }
];

// ======================================================
// FIM DATABASE WINDOWS
// ======================================================