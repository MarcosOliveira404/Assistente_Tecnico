// ======================================================
// DATABASE DRIVERS
// ======================================================

const drivers = [

{

titulo:"Driver de vídeo com problema",

categoria:"drivers",

palavras:[

    "driver de vídeo",
    "placa de vídeo",
    "vídeo",
    "tela piscando",
    "resolução errada",
    "driver gpu"

],

causas:[

    "O driver da placa de vídeo é responsável por permitir que o Windows se comunique corretamente com a GPU. Quando ele está desatualizado, corrompido ou incompatível, podem surgir problemas como tela preta, travamentos, baixa resolução, desempenho reduzido em jogos e falhas gráficas.",

    "Atualizações incompletas do Windows ou instalações incorretas de drivers podem causar conflitos entre diferentes versões do software.",

    "Também é comum que programas de otimização ou instalações automáticas substituam o driver correto por uma versão incompatível.",

    "Em alguns casos, o problema pode não estar no driver, mas sim na própria placa de vídeo apresentando defeitos físicos."

],

solucoes:[

    "Verifique se a placa de vídeo aparece corretamente no Gerenciador de Dispositivos.",

    "Baixe o driver diretamente do fabricante (NVIDIA, AMD ou Intel), evitando versões de sites desconhecidos.",

    "Caso o problema tenha começado após uma atualização, tente restaurar a versão anterior do driver.",

    "Persistindo a falha, realize testes para confirmar se o problema é realmente de software ou se existe defeito no hardware."

],

dificuldade:"⭐⭐⭐☆☆"

},

{

titulo:"Driver de áudio não funciona",

categoria:"drivers",

palavras:[

    "sem áudio",
    "sem som",
    "driver áudio",
    "alto falante",
    "fone não funciona"

],

causas:[

    "O driver de áudio é responsável por controlar toda a comunicação entre o sistema operacional e os dispositivos de som. Quando ele apresenta falhas, o computador pode deixar de reproduzir qualquer tipo de áudio.",

    "Atualizações do Windows podem substituir automaticamente o driver correto por outro incompatível.",

    "Também é possível que o dispositivo de áudio esteja desativado, configurado incorretamente ou apresentando conflitos com outros equipamentos conectados.",

    "Problemas físicos na placa de som, caixas acústicas ou conectores também podem provocar sintomas semelhantes."

],

solucoes:[

    "Verifique se o dispositivo de reprodução correto está selecionado nas configurações de som do Windows.",

    "Atualize ou reinstale o driver de áudio utilizando o site oficial do fabricante do computador ou da placa-mãe.",

    "Teste caixas de som ou fones de ouvido diferentes para eliminar a possibilidade de defeito no equipamento externo.",

    "Se o problema continuar mesmo após reinstalar o driver, poderá ser necessário verificar possíveis defeitos na placa de áudio."

],

dificuldade:"⭐⭐☆☆☆"

},

{

titulo:"Driver de rede não reconhecido",

categoria:"drivers",

palavras:[

    "driver de rede",
    "placa de rede",
    "ethernet",
    "wifi",
    "adaptador de rede"

],

causas:[

    "Sem o driver correto, o Windows não consegue identificar ou utilizar a placa de rede do computador. Como consequência, a conexão com a internet pode deixar de funcionar completamente.",

    "Esse problema costuma ocorrer após formatações, instalações limpas do Windows ou atualizações que removem drivers antigos.",

    "Também pode acontecer quando o driver instalado pertence a outro modelo de placa de rede ou está corrompido.",

    "Em situações menos comuns, a própria placa de rede pode apresentar defeitos físicos."

],

solucoes:[

    "Abra o Gerenciador de Dispositivos para verificar se existe algum equipamento com ícone de alerta.",

    "Baixe o driver correto diretamente do fabricante da placa-mãe ou do notebook.",

    "Instale a versão compatível com o modelo do equipamento e com a versão do Windows utilizada.",

    "Caso o driver seja instalado corretamente e a conexão continue indisponível, será necessário testar o funcionamento físico da placa de rede."

],

dificuldade:"⭐⭐⭐☆☆"

},

{

titulo:"Driver de chipset desatualizado",

categoria:"drivers",

palavras:[

    "chipset",
    "driver chipset",
    "placa mãe",
    "driver placa mãe",
    "controlador"

],

causas:[

    "O chipset é um dos principais componentes da placa-mãe e controla a comunicação entre processador, memória RAM, armazenamento, portas USB e diversos outros dispositivos.",

    "Quando seus drivers estão ausentes ou desatualizados, diversos problemas aparentemente sem relação podem surgir, como travamentos, dispositivos não reconhecidos, lentidão e falhas na estabilidade do sistema.",

    "Esse problema é comum após reinstalações do Windows sem a instalação dos drivers oficiais do fabricante.",

    "Em alguns casos, versões incompatíveis podem causar conflitos com outros drivers instalados."

],

solucoes:[

    "Identifique o modelo exato da placa-mãe ou do notebook antes de baixar qualquer driver.",

    "Baixe os drivers diretamente no site oficial do fabricante.",

    "Após instalar os drivers de chipset, reinicie o computador para aplicar corretamente todas as alterações.",

    "Evite utilizar programas que prometem atualizar automaticamente todos os drivers, pois eles podem instalar versões incompatíveis."

],

dificuldade:"⭐⭐⭐☆☆"

},

{

titulo:"Driver incompatível após atualização do Windows",

categoria:"drivers",

palavras:[

    "driver incompatível",
    "atualização windows",
    "driver parou",
    "erro driver",
    "driver corrompido"

],

causas:[

    "Após determinadas atualizações do Windows, alguns drivers podem deixar de ser compatíveis com a nova versão do sistema operacional.",

    "Isso pode causar travamentos, perda de funcionalidades, falhas em dispositivos USB, placas de vídeo, impressoras, adaptadores de rede e diversos outros componentes.",

    "Em muitos casos, o Windows instala automaticamente uma versão genérica do driver, que funciona parcialmente ou apresenta instabilidades.",

    "Também podem ocorrer conflitos quando versões antigas permanecem instaladas juntamente com versões mais recentes."

],

solucoes:[

    "Verifique no Gerenciador de Dispositivos quais equipamentos apresentam erros ou avisos.",

    "Instale a versão mais recente do driver disponibilizada pelo fabricante do equipamento.",

    "Se o problema começou logo após uma atualização, considere restaurar temporariamente a versão anterior do driver.",

    "Persistindo a incompatibilidade, pode ser necessário aguardar uma atualização oficial do fabricante ou realizar uma reinstalação limpa do driver."

],

dificuldade:"⭐⭐⭐⭐☆"

}

// ======================================================
// FIM DATABASE DRIVERS
// ======================================================

];