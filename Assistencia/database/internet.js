// ======================================================
// DATABASE INTERNET
// ======================================================

const internet = [

{

titulo:"Sem conexão com a Internet",

categoria:"internet",

palavras:[

    "sem internet",
    "sem conexão",
    "internet caiu",
    "não conecta",
    "sem acesso à internet",
    "rede sem internet"

],

causas:[

    "O modem ou roteador pode estar desligado, travado ou com falha temporária, interrompendo completamente o acesso à internet.",

    "Cabos de rede mal conectados ou danificados podem impedir a comunicação entre o computador e o roteador.",

    "O provedor de internet pode estar enfrentando instabilidades ou manutenção na região.",

    "Problemas de configuração no computador, como endereço IP incorreto ou adaptador de rede desativado, também podem impedir a conexão."

],

solucoes:[

    "Verifique se o modem e o roteador estão ligados e com os LEDs funcionando normalmente.",

    "Reinicie os equipamentos aguardando cerca de um minuto antes de ligá-los novamente.",

    "Confirme se os cabos estão corretamente conectados e sem sinais de dano.",

    "Caso outros dispositivos também estejam sem internet, entre em contato com seu provedor para verificar possíveis falhas na rede."

],

dificuldade:"⭐⭐☆☆☆"

},

{

titulo:"Wi-Fi conectado, mas sem Internet",

categoria:"internet",

palavras:[

    "wifi sem internet",
    "conectado sem internet",
    "wifi conectado",
    "rede limitada",
    "internet indisponível"

],

causas:[

    "O computador consegue se conectar ao roteador, porém o roteador pode não estar recebendo acesso à internet do provedor.",

    "Problemas na configuração de IP ou DNS podem impedir o acesso aos sites, mesmo mantendo a conexão com a rede Wi-Fi.",

    "Falhas temporárias no roteador podem causar perda de comunicação com a operadora.",

    "Em alguns casos, restrições de segurança ou bloqueios configurados no roteador também podem impedir a navegação."

],

solucoes:[

    "Verifique se outros aparelhos conectados ao mesmo Wi-Fi conseguem acessar a internet.",

    "Reinicie o roteador e aguarde sua inicialização completa.",

    "Desconecte e conecte novamente a rede sem fio no computador.",

    "Caso apenas um equipamento apresente o problema, redefina as configurações de rede do Windows."

],

dificuldade:"⭐⭐⭐☆☆"

},

{

titulo:"Internet muito lenta",

categoria:"internet",

palavras:[

    "internet lenta",
    "wifi lento",
    "conexão lenta",
    "download lento",
    "navegação lenta"

],

causas:[

    "Muitos dispositivos utilizando a mesma rede ao mesmo tempo podem dividir a velocidade disponível.",

    "A distância entre o computador e o roteador pode reduzir significativamente a qualidade do sinal Wi-Fi.",

    "Interferências causadas por paredes, eletrodomésticos ou outras redes sem fio podem diminuir o desempenho da conexão.",

    "Também é possível que a velocidade fornecida pelo provedor esteja abaixo do contratado devido a instabilidades temporárias."

],

solucoes:[

    "Realize um teste de velocidade para verificar a taxa real de download e upload.",

    "Aproxime o computador do roteador ou utilize conexão via cabo de rede sempre que possível.",

    "Desconecte dispositivos que não estejam sendo utilizados.",

    "Caso a velocidade permaneça muito abaixo do contratado, entre em contato com o provedor de internet."

],

dificuldade:"⭐⭐☆☆☆"

},

{

titulo:"Computador não reconhece cabo de rede",

categoria:"internet",

palavras:[

    "cabo de rede",
    "ethernet",
    "rede cabeada",
    "sem cabo",
    "porta de rede"

],

causas:[

    "O cabo de rede pode estar rompido internamente ou apresentar mau contato nos conectores.",

    "A placa de rede pode estar desativada ou sem o driver correto instalado.",

    "A porta de rede do computador ou do roteador pode apresentar defeito físico.",

    "Configurações incorretas no sistema operacional também podem impedir o reconhecimento da conexão."

],

solucoes:[

    "Teste outro cabo de rede para descartar defeitos físicos.",

    "Verifique se a placa de rede aparece corretamente no Gerenciador de Dispositivos do Windows.",

    "Atualize ou reinstale o driver da placa de rede.",

    "Caso continue sem reconhecimento, será necessário testar a porta Ethernet e o adaptador de rede."

],

dificuldade:"⭐⭐⭐☆☆"

},

{

titulo:"Erro de DNS ou páginas não carregam",

categoria:"internet",

palavras:[

    "erro dns",
    "dns",
    "site não abre",
    "página não carrega",
    "servidor dns"

],

causas:[

    "Os servidores DNS utilizados pelo computador podem estar temporariamente indisponíveis.",

    "Configurações incorretas de rede podem impedir que os endereços dos sites sejam convertidos corretamente.",

    "Alterações causadas por programas, antivírus ou até mesmo malware podem modificar as configurações de DNS.",

    "Problemas no próprio provedor de internet também podem afetar a resolução de nomes de domínio."

],

solucoes:[

    "Reinicie o modem, o roteador e o computador antes de realizar novas verificações.",

    "Limpe o cache DNS utilizando os comandos apropriados do Windows.",

    "Configure temporariamente servidores DNS públicos, como Google DNS ou Cloudflare DNS, para realizar testes.",

    "Caso o problema permaneça, verifique com o provedor se existe alguma instabilidade na região."

],

dificuldade:"⭐⭐⭐☆☆"

}

];

// ======================================================
// FIM DATABASE INTERNET
// ======================================================