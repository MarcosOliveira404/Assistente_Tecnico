// ======================================================
// DATABASE IMPRESSORAS
// ======================================================

const impressoras = [

{

titulo:"Impressora não imprime",

categoria:"impressoras",

palavras:[

    "não imprime",
    "impressora não imprime",
    "documento parado",
    "fila de impressão",
    "impressão travada",
    "não sai papel",
    "erro impressão",
    "imprimir"

],

causas:[

    "A impressora pode estar desligada, desconectada ou sem comunicação com o computador, impedindo que os documentos sejam enviados corretamente.",

    "A fila de impressão pode conter documentos travados ou corrompidos, bloqueando todas as impressões seguintes.",

    "Drivers desatualizados, corrompidos ou incompatíveis podem impedir o funcionamento correto da impressora.",

    "Problemas na conexão USB ou na rede também podem fazer o computador acreditar que a impressora está indisponível.",

    "Em alguns casos a própria impressora apresenta mensagens de erro relacionadas a papel, tinta, toner ou tampa aberta."

],

solucoes:[

    "Verifique se a impressora está ligada e sem mensagens de erro no painel.",

    "Confira se o cabo USB ou a conexão Wi-Fi está funcionando corretamente.",

    "Cancele todos os documentos presos na fila de impressão.",

    "Reinicie a impressora e também o computador.",

    "Defina a impressora correta como padrão do Windows.",

    "Atualize ou reinstale o driver oficial do fabricante.",

    "Teste uma impressão de página de teste diretamente pelo Windows.",

    "Caso continue sem funcionar, remova e adicione novamente a impressora."

],

dificuldade:"⭐⭐☆☆☆",

perguntas:[

    "A impressora aparece como online no Windows?",

    "Existe alguma mensagem de erro no visor?",

    "Outros computadores conseguem imprimir?",

    "A fila de impressão possui documentos presos?",

    "O problema começou após alguma atualização?"

]

},

{

titulo:"Impressora não é reconhecida pelo computador",

categoria:"impressoras",

palavras:[

    "não reconhece",
    "usb",
    "driver",
    "impressora offline",
    "não detecta",
    "computador não encontra"

],

causas:[

    "O cabo USB pode estar danificado ou mal conectado.",

    "A porta USB utilizada pode apresentar defeito ou falta de alimentação.",

    "O driver da impressora pode não estar instalado corretamente.",

    "Atualizações do Windows podem causar incompatibilidade temporária com alguns modelos.",

    "Em impressoras de rede, configurações incorretas de IP ou Wi-Fi impedem sua localização."

],

solucoes:[

    "Teste outro cabo USB.",

    "Conecte em outra porta USB.",

    "Reinstale o driver oficial.",

    "Reinicie o serviço de impressão do Windows.",

    "Remova e adicione novamente a impressora.",

    "Verifique se ela aparece no Gerenciador de Dispositivos.",

    "Atualize o Windows e os drivers.",

    "Em modelos de rede, confirme o endereço IP."

],

dificuldade:"⭐⭐⭐☆☆",

perguntas:[

    "A impressora aparece no Gerenciador de Dispositivos?",

    "O problema ocorre em outro computador?",

    "Está utilizando USB ou Wi-Fi?",

    "Já tentou trocar o cabo?",

    "O equipamento emite algum sinal de funcionamento?"

]

},

{

titulo:"Impressão com falhas, manchas ou linhas",

categoria:"impressoras",

palavras:[

    "manchas",
    "linhas",
    "falha impressão",
    "tinta falhando",
    "qualidade ruim",
    "impressão borrada"

],

causas:[

    "Cartuchos ou toners podem estar próximos do fim da vida útil.",

    "Cabeças de impressão entupidas são uma das principais causas de falhas em impressoras jato de tinta.",

    "O papel utilizado pode não ser compatível com o equipamento.",

    "Sujeira acumulada nos roletes ou componentes internos prejudica a qualidade da impressão.",

    "Configurações incorretas de qualidade também podem gerar resultados ruins."

],

solucoes:[

    "Execute a limpeza das cabeças de impressão.",

    "Realize o alinhamento automático.",

    "Substitua cartuchos ou toners com baixo nível.",

    "Utilize papel recomendado pelo fabricante.",

    "Limpe cuidadosamente os roletes internos.",

    "Ajuste a qualidade de impressão para o tipo de documento.",

    "Faça uma página de teste.",

    "Caso permaneça, procure assistência técnica."

],

dificuldade:"⭐⭐⭐☆☆",

perguntas:[

    "As falhas aparecem sempre no mesmo local?",

    "O cartucho é original ou compatível?",

    "A impressora ficou muito tempo sem uso?",

    "As manchas aparecem em todas as folhas?",

    "O problema ocorre em cópias também?"

]

},

{

titulo:"Impressora atolando papel frequentemente",

categoria:"impressoras",

palavras:[

    "atolando",
    "papel preso",
    "paper jam",
    "erro papel",
    "papel enroscando"

],

causas:[

    "Folhas úmidas, amassadas ou armazenadas incorretamente aumentam muito o risco de atolamento.",

    "Roletes desgastados deixam de puxar o papel corretamente.",

    "Objetos estranhos podem estar bloqueando o caminho do papel.",

    "Quantidade excessiva de folhas na bandeja dificulta a alimentação.",

    "Peças internas desgastadas também podem causar esse comportamento."

],

solucoes:[

    "Remova cuidadosamente todo o papel preso.",

    "Nunca puxe a folha com força excessiva.",

    "Utilize papel seco e de boa qualidade.",

    "Não ultrapasse o limite de folhas recomendado.",

    "Limpe os roletes.",

    "Verifique se existem pedaços de papel dentro da impressora.",

    "Reinicie o equipamento.",

    "Caso continue atolando, substitua os roletes."

],

dificuldade:"⭐⭐⭐☆☆",

perguntas:[

    "O atolamento acontece sempre na mesma bandeja?",

    "Qual tipo de papel está sendo utilizado?",

    "Existe algum pedaço de papel preso?",

    "Os roletes estão limpos?",

    "O equipamento já apresentou esse problema antes?"

]

},

{

titulo:"Impressora não conecta ao Wi-Fi ou rede",

categoria:"impressoras",

palavras:[

    "wifi",
    "rede",
    "sem conexão",
    "offline",
    "não conecta",
    "ip",
    "wireless"

],

causas:[

    "A senha da rede Wi-Fi pode estar incorreta.",

    "A impressora pode estar muito distante do roteador.",

    "Mudanças no nome ou senha da rede impedem a reconexão automática.",

    "Conflitos de endereço IP dificultam a comunicação.",

    "Problemas no roteador ou na própria placa de rede da impressora também podem ocorrer."

],

solucoes:[

    "Reinicie o roteador e a impressora.",

    "Conecte novamente utilizando a senha correta.",

    "Verifique se a impressora recebeu um endereço IP válido.",

    "Teste a conexão aproximando a impressora do roteador.",

    "Atualize o firmware da impressora.",

    "Remova e adicione novamente a impressora no Windows.",

    "Confirme se o computador está na mesma rede.",

    "Caso necessário, restaure as configurações de rede da impressora."

],

dificuldade:"⭐⭐⭐☆☆",

perguntas:[

    "A impressora aparece conectada ao Wi-Fi?",

    "Outros dispositivos conseguem acessar a rede?",

    "A senha do Wi-Fi foi alterada recentemente?",

    "A impressora possui endereço IP?",

    "O problema começou após trocar o roteador?"

]

}

];

// ======================================================
// FIM DATABASE IMPRESSORAS
// ======================================================