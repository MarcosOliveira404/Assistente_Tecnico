// ======================================================
// DATABASE HARDWARE
// ======================================================

const hardware = [

{

titulo:"Computador não liga",

categoria:"hardware",

palavras:[

    "não liga",
    "pc não liga",
    "computador morto",
    "sem energia",
    "não acende",
    "não inicia"

],

causas:[

    "A fonte de alimentação pode não estar fornecendo energia corretamente devido a desgaste, defeito interno ou oscilação elétrica. Quando isso acontece, o computador simplesmente não consegue iniciar.",

    "O cabo de energia pode estar desconectado, mal encaixado ou até mesmo danificado, impedindo que a energia chegue ao equipamento.",

    "O botão Power do gabinete pode apresentar falhas mecânicas ou elétricas, fazendo com que o comando para ligar o computador nunca seja enviado à placa-mãe.",

    "A placa-mãe pode ter sofrido algum dano causado por curto-circuito, umidade, superaquecimento ou componentes eletrônicos defeituosos."

],

solucoes:[

    "Verifique se a tomada está funcionando corretamente testando outro equipamento no mesmo local.",

    "Confirme se o cabo de energia está firmemente conectado tanto na fonte quanto na tomada.",

    "Observe se algum LED da placa-mãe ou da fonte acende ao conectar o computador à energia.",

    "Caso o equipamento continue completamente sem resposta, recomenda-se realizar testes na fonte de alimentação e na placa-mãe utilizando equipamentos apropriados."

],

dificuldade:"⭐⭐⭐⭐☆"

},

{

titulo:"Computador liga, mas não aparece imagem",

categoria:"hardware",

palavras:[

    "sem vídeo",
    "sem imagem",
    "monitor sem sinal",
    "liga mas não aparece imagem",
    "não dá vídeo"

],

causas:[

    "Os módulos de memória RAM podem estar mal encaixados ou com mau contato, impedindo que o computador conclua a inicialização.",

    "O cabo HDMI, DisplayPort ou VGA pode estar desconectado ou apresentar defeito, impedindo a transmissão da imagem para o monitor.",

    "A placa de vídeo pode estar com defeito ou mal encaixada no slot PCI Express.",

    "O próprio monitor pode apresentar falhas ou estar configurado na entrada de vídeo incorreta."

],

solucoes:[

    "Verifique se o monitor está ligado e configurado para a entrada de vídeo correta.",

    "Reconecte os cabos de vídeo e teste outro cabo, se possível.",

    "Retire cuidadosamente os módulos de memória RAM, limpe os contatos e reinstale-os.",

    "Caso o problema continue, será necessário testar separadamente memória RAM, placa de vídeo e monitor para identificar o componente defeituoso."

],

dificuldade:"⭐⭐⭐☆☆"

},

{

titulo:"Computador muito lento",

categoria:"hardware",

palavras:[

    "computador lento",
    "pc lento",
    "travando",
    "demora",
    "baixo desempenho"

],

causas:[

    "O computador pode possuir pouca memória RAM para a quantidade de programas utilizados atualmente, fazendo com que o sistema utilize o armazenamento como memória temporária, reduzindo bastante o desempenho.",

    "O uso de um HD mecânico, especialmente modelos antigos, pode tornar a abertura de programas e a inicialização do Windows significativamente mais lentas.",

    "O processador pode estar trabalhando constantemente próximo do limite devido ao excesso de tarefas executadas simultaneamente.",

    "Componentes antigos ou incompatíveis também podem limitar o desempenho geral do computador."

],

solucoes:[

    "Verifique o consumo de memória e processador através do Gerenciador de Tarefas do Windows.",

    "Remova programas desnecessários da inicialização automática.",

    "Caso o computador utilize HD mecânico, considere substituí-lo por um SSD, que proporciona um ganho expressivo de desempenho.",

    "Se necessário, aumente a quantidade de memória RAM para melhorar a capacidade de executar múltiplos programas ao mesmo tempo."

],

dificuldade:"⭐⭐☆☆☆"

},

{

titulo:"Computador desliga ou reinicia sozinho",

categoria:"hardware",

palavras:[

    "desliga sozinho",
    "reinicia",
    "apaga",
    "desligando",
    "reiniciando"

],

causas:[

    "O superaquecimento do processador pode fazer com que o computador desligue automaticamente como mecanismo de proteção contra danos permanentes.",

    "Uma fonte de alimentação defeituosa ou insuficiente pode interromper o fornecimento de energia durante o funcionamento do equipamento.",

    "Problemas na memória RAM podem causar falhas inesperadas durante o uso do sistema operacional.",

    "Defeitos na placa-mãe ou em outros componentes eletrônicos também podem provocar desligamentos aleatórios."

],

solucoes:[

    "Verifique se todos os coolers estão funcionando corretamente e se há acúmulo de poeira dentro do gabinete.",

    "Monitore a temperatura do processador utilizando softwares especializados.",

    "Teste outra fonte de alimentação compatível com o computador.",

    "Caso o problema continue, será necessário realizar testes individuais nos principais componentes para localizar a origem da falha."

],

dificuldade:"⭐⭐⭐⭐☆"

},

{

titulo:"HD ou SSD não é reconhecido",

categoria:"hardware",

palavras:[

    "hd não aparece",
    "ssd não aparece",
    "disco não encontrado",
    "armazenamento",
    "hd sumiu"

],

causas:[

    "O cabo de alimentação ou o cabo SATA pode estar desconectado ou apresentar defeito, impedindo a comunicação entre o armazenamento e a placa-mãe.",

    "O HD ou SSD pode estar apresentando falhas físicas, dificultando ou impedindo completamente sua identificação pelo computador.",

    "Configurações incorretas na BIOS ou UEFI podem impedir que o dispositivo seja reconhecido durante a inicialização.",

    "Em alguns casos, o sistema operacional pode não reconhecer corretamente um disco recém-instalado por falta de inicialização ou particionamento."

],

solucoes:[

    "Verifique se todos os cabos de energia e dados estão corretamente conectados.",

    "Acesse a BIOS para confirmar se o armazenamento está sendo detectado.",

    "Caso o disco apareça na BIOS, verifique seu status no Gerenciamento de Disco do Windows.",

    "Se o dispositivo continuar sem ser reconhecido, recomenda-se realizar testes em outro computador para confirmar se existe defeito físico no HD ou SSD."

],

dificuldade:"⭐⭐⭐☆☆"

}

// ======================================================
// FIM DATABASE HARDWARE
// ======================================================
];