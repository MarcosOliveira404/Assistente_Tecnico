// ======================================================
// DATABASE INTERNET
// ======================================================

const internet = [
    {
        titulo: "Sem conexão com a Internet",
        categoria: "internet",
        equipamento: "ambos",
        palavras: [
            "sem internet",
            "sem conexão",
            "sem conexao",
            "internet caiu",
            "não conecta",
            "nao conecta",
            "sem acesso à internet",
            "sem acesso a internet",
            "rede sem internet",
            "modem offline"
        ],
        causas: [
            "Modem, ONT ou roteador desligado, travado ou com falha temporária de sincronismo.",
            "Cabos de rede, fibra ou energia soltos, danificados ou com mau contato.",
            "Indisponibilidade, manutenção ou bloqueio administrativo no provedor de internet.",
            "Adaptador de rede desativado, modo avião ativo ou falha de DHCP no sistema."
        ],
        solucoes: [
            "Confira LEDs de energia, WAN/PON e internet no modem/ONT e no roteador.",
            "Faça o ciclo de energia (desligue da tomada por 60 segundos e religue) e inspecione os cabos.",
            "Verifique se o adaptador de rede está ativo e se o modo avião está desligado no Windows.",
            "Se nenhum aparelho navegar, abra chamado com o provedor informando o status dos LEDs."
        ],
        dificuldade: "⭐⭐☆☆☆"
    },
    {
        titulo: "Wi-Fi conectado, mas sem Internet",
        categoria: "internet",
        equipamento: "ambos",
        palavras: [
            "wifi sem internet",
            "wi-fi sem internet",
            "conectado sem internet",
            "wifi conectado",
            "rede limitada",
            "internet indisponível",
            "internet indisponivel",
            "sem rota"
        ],
        causas: [
            "Associação Wi-Fi concluída ao roteador, porém sem saída WAN/autenticação PPPoE com a operadora.",
            "Falha de resolução DNS, IP APIPA (169.254.x.x) ou gateway padrão incorreto.",
            "Portal captivo pendente, proxy/VPN travada ou filtro/bloqueio no roteador."
        ],
        solucoes: [
            "Teste outro dispositivo na mesma rede para separar falha do cliente e falha da operadora.",
            "Desative VPN/proxy temporariamente, esqueça a rede e reconecte.",
            "Reinicie o roteador e execute diagnóstico de rede ou redefinição da pilha TCP/IP no Windows.",
            "Confirme se o roteador está recebendo IP válido na interface WAN."
        ],
        dificuldade: "⭐⭐⭐☆☆"
    },
    {
        titulo: "Internet muito lenta",
        categoria: "internet",
        equipamento: "ambos",
        palavras: [
            "internet lenta",
            "wifi lento",
            "wi-fi lento",
            "conexão lenta",
            "conexao lenta",
            "download lento",
            "navegação lenta",
            "navegacao lenta",
            "ping alto",
            "bufferbloat"
        ],
        causas: [
            "Saturação da banda por downloads em segundo plano, atualizações, backups na nuvem ou múltiplos usuários.",
            "Atenuação de sinal Wi-Fi por distância, paredes, interferência ou uso de 2,4 GHz congestionado.",
            "Limitação de link no roteador, QoS mal configurado ou oscilação de rota no provedor."
        ],
        solucoes: [
            "Faça teste de velocidade em cabo Ethernet (quando possível) para isolar o Wi-Fi.",
            "Prefira a banda de 5 GHz/6 GHz em curtas distâncias ou aproxime o equipamento do roteador.",
            "Pause sincronizações/atualizações em andamento e desconecte aparelhos ociosos.",
            "Se a perda persistir no cabo, registre medições em horários distintos e contate o provedor."
        ],
        dificuldade: "⭐⭐☆☆☆"
    },
    {
        titulo: "Computador não reconhece cabo de rede",
        categoria: "internet",
        equipamento: "ambos",
        palavras: [
            "cabo de rede",
            "ethernet",
            "rede cabeada",
            "sem cabo",
            "porta de rede",
            "rj45",
            "cabo desconectado",
            "sem link"
        ],
        causas: [
            "Cabo UTP com par rompido, conector RJ45 oxidado ou crimpagem defeituosa.",
            "Driver LAN ausente, corrompido ou interface desativada no Windows/BIOS.",
            "Porta Ethernet queimada por surto elétrico ou defeito físico no switch/roteador."
        ],
        solucoes: [
            "Troque o cabo por outro sabidamente funcional e teste outra porta LAN no roteador/switch.",
            "Observe se os LEDs de link/atividade acendem na porta RJ45.",
            "Verifique o adaptador Ethernet no Gerenciador de Dispositivos e reinstale o driver oficial.",
            "Se continuar sem sinal físico, teste com adaptador USB-Ethernet para isolar a placa."
        ],
        alertaSeguranca: "Em regiões com tempestades elétricas, evite manter cabos de rede conectados em equipamentos sem proteção adequada.",
        dificuldade: "⭐⭐⭐☆☆"
    },
    {
        titulo: "Erro de DNS ou páginas não carregam",
        categoria: "internet",
        equipamento: "ambos",
        palavras: [
            "erro dns",
            "dns",
            "site não abre",
            "site nao abre",
            "página não carrega",
            "pagina nao carrega",
            "servidor dns",
            "dns_probe_finished",
            "sem resolução"
        ],
        causas: [
            "Servidores DNS do provedor ou recursivos lentos, instáveis ou bloqueando o domínio.",
            "Cache DNS local corrompido ou configuração manual antiga/inválida no adaptador.",
            "Interferência de VPN, DNS seguro (DoH), antivírus/firewall ou sequestro de configuração por malware."
        ],
        solucoes: [
            "Reinicie o roteador e teste abrir o site em outro navegador ou rede móvel para confirmar o escopo.",
            "Limpe o cache DNS no Windows (ipconfig /flushdns) e revalide o IP.",
            "Teste temporariamente DNS públicos confiáveis (ex.: Cloudflare 1.1.1.1 ou Google 8.8.8.8) e compare.",
            "Verifique extensões, proxy e varredura de segurança se o DNS voltar a ser alterado sozinho."
        ],
        dificuldade: "⭐⭐⭐☆☆"
    }
];

// ======================================================
// FIM DATABASE INTERNET
// ======================================================