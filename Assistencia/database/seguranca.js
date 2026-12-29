// ======================================================
// DATABASE SEGURANÇA
// ======================================================

const seguranca = [
    {
        titulo: "Computador infectado por vírus",
        categoria: "seguranca",
        equipamento: "ambos",
        palavras: [
            "vírus",
            "virus",
            "infectado",
            "malware",
            "computador com vírus",
            "computador com virus",
            "ameaça",
            "ameaca",
            "trojan",
            "adware",
            "pop-up"
        ],
        causas: [
            "Execução de instaladores de fontes não confiáveis, cracks/ativadores, anexos maliciosos ou links de phishing.",
            "Proteção em tempo real desativada, desatualizada ou incapaz de bloquear ameaças recentes.",
            "Propagação por unidades USB removíveis ou compartilhamentos de rede comprometidos."
        ],
        solucoes: [
            "Atualize o antivírus e rode uma varredura completa (e offline, se disponível) nos discos.",
            "Isole/remova os itens detectados, reinicie e confirme se não há tarefas agendadas ou atalhos residuais.",
            "Se os sintomas persistirem, faça segunda opinião com scanner especializado e revalide a inicialização.",
            "Troque senhas críticas em outro dispositivo limpo caso haja indício de roubo de sessão ou credenciais."
        ],
        alertaSeguranca: "Evite baixar 'removedores' de sites não oficiais; em infecções persistentes, faça backup seletivo apenas de documentos essenciais.",
        dificuldade: "⭐⭐⭐☆☆"
    },
    {
        titulo: "Computador muito lento devido a malware",
        categoria: "seguranca",
        equipamento: "ambos",
        palavras: [
            "computador lento",
            "malware",
            "travando",
            "processador alto",
            "uso de cpu",
            "cpu 100",
            "minerador",
            "spyware",
            "segundo plano"
        ],
        causas: [
            "Processos ocultos (mineradores, trojans, spywares) consumindo CPU, GPU, RAM ou disco em segundo plano.",
            "Persistência via Inicialização Automática, serviços falsos, tarefas agendadas ou extensões de navegador.",
            "Conflito de múltiplos softwares de segurança rodando simultaneamente."
        ],
        solucoes: [
            "Abra o Gerenciador de Tarefas (Ctrl + Shift + Esc) e identifique executáveis com assinatura ausente ou consumo fora do padrão.",
            "Desative entradas suspeitas na aba Inicializar e revise extensões do navegador.",
            "Execute verificação completa com antivírus atualizado e limpe arquivos temporários.",
            "Se o comportamento retornar após reinicialização, avalie formatação limpa com mídia verificada."
        ],
        dificuldade: "⭐⭐⭐☆☆"
    },
    {
        titulo: "Possível ataque de ransomware",
        categoria: "seguranca",
        equipamento: "ambos",
        palavras: [
            "arquivos criptografados",
            "ransomware",
            "resgate",
            "arquivos bloqueados",
            "arquivos sumiram",
            "extensão alterada",
            "nota de resgate"
        ],
        causas: [
            "Criptografia maliciosa de arquivos locais e de rede após execução de anexo, script ou instalador comprometido.",
            "Exposição de serviços remotos sem MFA, senhas fracas ou sistemas/aplicações sem correção.",
            "Ausência de segmentação ou de cópias imutáveis/offline de backup."
        ],
        solucoes: [
            "Desconecte imediatamente o cabo de rede, desligue o Wi-Fi e desconecte discos externos/compartilhamentos.",
            "Não pague resgate nem altere/apague a nota antes de registrar evidências básicas (data, extensões afetadas).",
            "Verifique backups offline ou em nuvem com histórico de versões anteriores ao incidente.",
            "Encaminhe para equipe/assistência especializada para contenção, perícia e reinstalação segura."
        ],
        alertaSeguranca: "Não reconecte HDs externos ou pendrives de backup no equipamento infectado antes da contenção e análise.",
        dificuldade: "⭐⭐⭐⭐⭐"
    },
    {
        titulo: "Antivírus desativado ou desatualizado",
        categoria: "seguranca",
        equipamento: "ambos",
        palavras: [
            "antivirus",
            "antivírus",
            "proteção",
            "protecao",
            "windows defender",
            "segurança",
            "seguranca",
            "proteção desativada",
            "defender desligado"
        ],
        causas: [
            "Desativação manual temporária que não foi revertida ou bloqueio causado por malware ativo.",
            "Falha de rede, data/hora incorreta ou serviço de segurança interrompido impedindo download de assinaturas.",
            "Conflito entre suíte de terceiros e o antivírus nativo do sistema."
        ],
        solucoes: [
            "Confira a data e hora do sistema e reative a proteção em tempo real na Central de Segurança.",
            "Force a atualização das definições e rode uma verificação rápida/completa.",
            "Mantenha apenas uma solução principal de antivírus ativa para evitar travamentos e falsos conflitos.",
            "Se a reativação for bloqueada repetidamente, investigue políticas de grupo ou infecção ativa."
        ],
        dificuldade: "⭐⭐☆☆☆"
    },
    {
        titulo: "Suspeita de roubo de contas ou senhas",
        categoria: "seguranca",
        equipamento: "ambos",
        palavras: [
            "senha roubada",
            "conta invadida",
            "hackearam",
            "phishing",
            "roubo de dados",
            "keylogger",
            "vazamento",
            "2fa"
        ],
        causas: [
            "Captura de credenciais ou tokens de sessão por phishing, páginas falsas ou infostealers/keyloggers.",
            "Reutilização da mesma senha em e-mail, bancos, redes sociais ou serviços vazados.",
            "Ausência de autenticação multifator (2FA) ou sessões ativas não encerradas."
        ],
        solucoes: [
            "Troque imediatamente as senhas das contas afetadas (começando pelo e-mail principal) usando outro dispositivo.",
            "Ative 2FA por aplicativo autenticador ou chave física e encerre todas as sessões/dispositivos desconhecidos.",
            "Revise regras de encaminhamento de e-mail e apps conectados à conta.",
            "Faça varredura completa no computador e considere trocar senhas salvas no navegador após a limpeza."
        ],
        alertaSeguranca: "Nunca informe códigos 2FA ou senhas por links de mensagens, mesmo que pareçam vir do suporte ou de contatos.",
        dificuldade: "⭐⭐⭐⭐☆"
    }
];

// ======================================================
// FIM DATABASE SEGURANÇA
// ======================================================