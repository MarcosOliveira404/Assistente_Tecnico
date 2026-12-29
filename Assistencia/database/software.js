// ======================================================
// DATABASE SOFTWARE
// ======================================================

const software = [
    {
        titulo: "Programa não abre",
        categoria: "software",
        equipamento: "ambos",
        palavras: [
            "programa não abre",
            "programa nao abre",
            "aplicativo não abre",
            "aplicativo nao abre",
            "software não inicia",
            "software nao inicia",
            "erro ao abrir",
            "programa fecha sozinho",
            "vcruntime",
            "net framework"
        ],
        causas: [
            "Binários ou arquivos de configuração corrompidos por instalação interrompida ou queda de energia.",
            "Incompatibilidade com a versão/arquitetura do Windows ou dependências ausentes (Visual C++ Redistributable, .NET).",
            "Quarentena ou bloqueio indevido por antivírus/EDR ou perda de permissão na pasta de instalação."
        ],
        solucoes: [
            "Encerre processos residuais no Gerenciador de Tarefas e teste executar como Administrador.",
            "Confira o histórico do antivírus para restaurar ou liberar falsos positivos do executável.",
            "Instale ou repare dependências necessárias e aplique o instalador oficial atualizado.",
            "Se o problema persistir, revise o Visualizador de Eventos do Windows para capturar o código da exceção."
        ],
        dificuldade: "⭐⭐☆☆☆"
    },
    {
        titulo: "Programa muito lento ou travando",
        categoria: "software",
        equipamento: "ambos",
        palavras: [
            "programa lento",
            "travando",
            "congelando",
            "software lento",
            "demora para abrir",
            "não responde",
            "nao responde",
            "vazamento de memória"
        ],
        causas: [
            "Saturação de RAM, VRAM ou disco levando a paginação intensa durante o uso.",
            "Cache corrompido, plugins/extensões pesadas ou aceleração de hardware incompatível com o driver.",
            "Concorrência de processos em segundo plano, indexação ou falta de espaço livre na unidade."
        ],
        solucoes: [
            "Monitore o gargalo (CPU, RAM, disco ou GPU) no Gerenciador de Tarefas enquanto o programa trava.",
            "Feche abas/projetos pesados, limpe caches temporários do aplicativo e desative complementos suspeitos.",
            "Teste alternar a aceleração de hardware nas configurações do software e atualize o driver gráfico.",
            "Atualize o programa ou avalie upgrade de RAM/SSD caso o consumo seja compatível com o uso real."
        ],
        dificuldade: "⭐☆☆☆☆"
    },
    {
        titulo: "Erro durante instalação de programas",
        categoria: "software",
        equipamento: "ambos",
        palavras: [
            "erro instalação",
            "erro instalacao",
            "não instala",
            "nao instala",
            "instalar programa",
            "falha instalação",
            "falha instalacao",
            "instalador",
            "msi",
            "acesso negado"
        ],
        causas: [
            "Pacote de instalação corrompido, hash divergente ou bloqueio de SmartScreen/antivírus.",
            "Falta de privilégios administrativos, espaço insuficiente ou serviço Windows Installer travado.",
            "Restos de versão anterior ou bloqueio por política/controle de conta de usuário."
        ],
        solucoes: [
            "Baixe novamente o instalador na fonte oficial e verifique se o arquivo não está truncado.",
            "Confirme espaço livre no disco de destino e execute o instalador como Administrador.",
            "Feche instâncias abertas do programa e reinicie o serviço de instalação ou o computador.",
            "Consulte o log de instalação (ou código MSI) para identificar conflito de chave/dependência."
        ],
        alertaSeguranca: "Evite desativar o antivírus por longos períodos para forçar instaladores; reative imediatamente após o teste.",
        dificuldade: "⭐⭐☆☆☆"
    },
    {
        titulo: "Programa apresenta mensagens de erro",
        categoria: "software",
        equipamento: "ambos",
        palavras: [
            "mensagem de erro",
            "erro software",
            "erro aplicativo",
            "falha programa",
            "erro inesperado",
            "código de erro",
            "codigo de erro",
            "dll"
        ],
        causas: [
            "Arquivos de programa ou bibliotecas compartilhadas (DLLs) danificadas ou sobrescritas.",
            "Atualização parcial do aplicativo, conflito de versão ou arquivo de perfil/sessão inválido.",
            "Falha de leitura no armazenamento ou permissão insuficiente em diretório de dados."
        ],
        solucoes: [
            "Registre o código exato da mensagem, o nome da DLL/módulo e o momento em que ocorre.",
            "Reinicie o sistema e teste em um perfil/projeto limpo para isolar arquivo corrompido.",
            "Repare ou reinstale o aplicativo mantendo backup de configurações e bancos locais.",
            "Valide a integridade do disco e do sistema caso ocorram erros de leitura recorrentes."
        ],
        dificuldade: "⭐⭐⭐☆☆"
    },
    {
        titulo: "Programa fecha sozinho",
        categoria: "software",
        equipamento: "ambos",
        palavras: [
            "fecha sozinho",
            "crash",
            "programa encerra",
            "aplicativo fecha",
            "software fecha",
            "ctd",
            "parou de funcionar"
        ],
        causas: [
            "Exceção não tratada em plugin, codec, overlay (GPU/Discord) ou driver de vídeo instável.",
            "Esgotamento de memória, overclock instável ou corrupção de arquivos temporários em execução.",
            "Conflito com software de segurança, hook de captura ou build incompatível do Windows."
        ],
        solucoes: [
            "Atualize o aplicativo e os drivers de vídeo/áudio; desative overlays e hooks temporariamente.",
            "Teste reproduzir o fechamento com menos aplicativos abertos e sem overclock ativo.",
            "Reinstale o software após limpar resíduos de configuração (com backup prévio).",
            "Inspecione o Visualizador de Eventos (Logs do Windows > Aplicativo) ou dumps de falha para identificar o módulo."
        ],
        dificuldade: "⭐⭐⭐☆☆"
    }
];

// ======================================================
// FIM DATABASE SOFTWARE
// ======================================================