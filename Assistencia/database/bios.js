// ======================================================
// DATABASE BIOS / UEFI
// ======================================================

const bios = [

{

titulo:"Computador não inicia após alterar a BIOS",

categoria:"bios",

palavras:[

    "bios",
    "configuração bios",
    "não inicia bios",
    "erro bios",
    "alterei bios"

],

causas:[

    "A BIOS (ou UEFI) é responsável por iniciar todos os componentes do computador antes mesmo do Windows carregar. Alterações incorretas em suas configurações podem impedir completamente a inicialização do sistema.",

    "Mudanças na ordem de boot, modo de inicialização (Legacy ou UEFI), configurações de armazenamento ou overclock podem impedir que o computador encontre o sistema operacional.",

    "Também é possível que alguma configuração incompatível tenha sido ativada, fazendo com que determinados componentes deixem de funcionar corretamente.",

    "Em alguns casos, uma configuração inadequada pode fazer o computador ligar, mas permanecer apenas com tela preta."

],

solucoes:[

    "Acesse novamente a BIOS e restaure as configurações padrão (Load Optimized Defaults ou Load Setup Defaults).",

    "Verifique se o HD ou SSD onde o Windows está instalado continua sendo reconhecido pela BIOS.",

    "Confirme se o modo de inicialização (UEFI ou Legacy) corresponde ao utilizado durante a instalação do Windows.",

    "Caso não seja possível acessar a BIOS normalmente, poderá ser necessário limpar as configurações através do Clear CMOS."

],

dificuldade:"⭐⭐⭐⭐☆"

},

{

titulo:"HD ou SSD não aparece na BIOS",

categoria:"bios",

palavras:[

    "hd bios",
    "ssd bios",
    "bios não reconhece",
    "armazenamento",
    "disco não aparece"

],

causas:[

    "Quando o armazenamento não aparece na BIOS, significa que o computador não consegue estabelecer comunicação com o dispositivo antes mesmo do Windows iniciar.",

    "Isso pode ocorrer devido a cabos SATA desconectados, defeitos no próprio HD ou SSD, portas SATA com problemas ou configurações incorretas da BIOS.",

    "Também é possível que o armazenamento esteja completamente danificado, impossibilitando qualquer reconhecimento pelo sistema.",

    "Em computadores mais recentes, configurações relacionadas ao modo SATA ou NVMe também podem influenciar o reconhecimento do dispositivo."

],

solucoes:[

    "Verifique todos os cabos de alimentação e dados do HD ou SSD.",

    "Teste outra porta SATA ou outro cabo, caso o equipamento utilize conexão SATA.",

    "Acesse a BIOS para confirmar se o dispositivo aparece na lista de armazenamento.",

    "Se o disco continuar sem ser reconhecido, recomenda-se testá-lo em outro computador para verificar se existe defeito físico."

],

dificuldade:"⭐⭐⭐☆☆"

},

{

titulo:"Erro de Boot - Nenhum sistema operacional encontrado",

categoria:"bios",

palavras:[

    "boot",
    "no bootable device",
    "sem sistema operacional",
    "boot error",
    "boot manager"

],

causas:[

    "Esse erro indica que a BIOS concluiu sua inicialização, porém não conseguiu localizar um sistema operacional válido para carregar.",

    "A ordem de boot pode estar incorreta, fazendo o computador tentar iniciar por um dispositivo vazio, como um pendrive ou HD secundário.",

    "O carregador de inicialização do Windows pode estar corrompido após atualizações, falhas de energia ou problemas no armazenamento.",

    "Também existe a possibilidade de o HD ou SSD contendo o Windows não estar sendo reconhecido corretamente."

],

solucoes:[

    "Verifique na BIOS se o HD ou SSD aparece normalmente.",

    "Configure o disco onde o Windows está instalado como primeira opção de boot.",

    "Remova pendrives ou dispositivos externos antes de ligar o computador.",

    "Caso necessário, utilize uma mídia de instalação do Windows para reparar o carregador de inicialização."

],

dificuldade:"⭐⭐⭐⭐☆"

},

{

titulo:"Atualização da BIOS falhou",

categoria:"bios",

palavras:[

    "atualizar bios",
    "bios corrompida",
    "bios update",
    "falha bios",
    "erro atualização bios"

],

causas:[

    "A atualização da BIOS é um processo extremamente sensível. Uma interrupção de energia, arquivo incorreto ou desligamento durante a gravação pode corromper completamente o firmware da placa-mãe.",

    "Utilizar uma versão destinada a outro modelo de placa-mãe também pode impedir o funcionamento do equipamento.",

    "Em algumas situações, a atualização pode ser interrompida por falhas no pendrive ou por incompatibilidade da versão instalada.",

    "Quando a BIOS é corrompida, o computador pode deixar de ligar ou apresentar apenas tela preta."

],

solucoes:[

    "Confirme sempre se o arquivo utilizado corresponde exatamente ao modelo da placa-mãe.",

    "Nunca interrompa o processo de atualização desligando o computador.",

    "Caso a placa-mãe possua recurso de recuperação da BIOS (BIOS Flashback ou Dual BIOS), utilize-o conforme orientação do fabricante.",

    "Se o equipamento permanecer sem inicializar, poderá ser necessário regravar o chip da BIOS utilizando equipamento especializado."

],

dificuldade:"⭐⭐⭐⭐⭐"

},

{

titulo:"Data e hora do computador sempre desconfiguram",

categoria:"bios",

palavras:[

    "data errada",
    "hora errada",
    "bateria bios",
    "cmos",
    "relógio computador"

],

causas:[

    "A BIOS utiliza uma pequena bateria chamada CMOS para manter configurações importantes mesmo quando o computador está desligado.",

    "Quando essa bateria perde carga, o relógio interno deixa de funcionar corretamente e diversas configurações podem ser perdidas a cada desligamento.",

    "Além da data e hora incorretas, podem ocorrer mensagens solicitando configuração da BIOS sempre que o computador é ligado.",

    "Embora seja um problema simples, ele pode afetar certificados digitais, atualizações do Windows e até impedir alguns programas de funcionarem corretamente."

],

solucoes:[

    "Ajuste manualmente a data e a hora para confirmar se o problema volta a ocorrer após desligar o computador.",

    "Substitua a bateria CMOS por outra do mesmo modelo (geralmente CR2032).",

    "Após a troca, configure novamente a data, hora e demais opções da BIOS.",

    "Se o problema persistir mesmo com bateria nova, poderá existir defeito no circuito responsável por manter as configurações."

],

dificuldade:"⭐⭐☆☆☆"

}

];

// ======================================================
// FIM DATABASE BIOS / UEFI
// ======================================================