// ======================================================
// DATABASE IMPRESSORAS
// ======================================================

const impressoras = [
    {
        titulo: "Impressora não imprime",
        categoria: "impressoras",
        equipamento: "ambos",
        palavras: [
            "não imprime",
            "nao imprime",
            "impressora não imprime",
            "impressora nao imprime",
            "documento parado",
            "fila de impressão",
            "fila de impressao",
            "impressão travada",
            "impressao travada",
            "não sai papel",
            "nao sai papel",
            "erro impressão",
            "erro impressao",
            "imprimir"
        ],
        causas: [
            "Impressora desligada, em modo de erro ou sem comunicação estável com o computador.",
            "Fila de impressão travada por trabalho corrompido ou spooler parado.",
            "Driver desatualizado, corrompido ou porta/impressora padrão incorreta.",
            "Falha no cabo USB, rede/IP ou alertas físicos (papel, tinta, toner, tampa aberta)."
        ],
        solucoes: [
            "Confira energia, tampas fechadas e mensagens no painel da impressora.",
            "Cancele trabalhos presos na fila e reinicie o serviço Spooler de Impressão (se necessário).",
            "Confirme se o modelo correto está definido como padrão e teste uma Página de Teste.",
            "Reinstale o driver oficial do fabricante ou remova e adicione a impressora novamente."
        ],
        dificuldade: "⭐⭐☆☆☆"
    },
    {
        titulo: "Impressora não é reconhecida pelo computador",
        categoria: "impressoras",
        equipamento: "ambos",
        palavras: [
            "não reconhece",
            "nao reconhece",
            "usb",
            "driver",
            "impressora offline",
            "não detecta",
            "nao detecta",
            "computador não encontra",
            "computador nao encontra"
        ],
        causas: [
            "Cabo USB com mau contato/rompido ou porta USB com falha de alimentação.",
            "Driver ausente, mal instalado ou conflito após atualização do Windows.",
            "Em rede, IP alterado/DHCP expirado ou isolamento entre clientes na Wi-Fi."
        ],
        solucoes: [
            "Teste outro cabo USB e conecte direto em porta traseira/principal (evite hubs sem energia).",
            "Verifique o equipamento no Gerenciador de Dispositivos e reinicie o spooler.",
            "Em rede, valide o IP no painel da impressora e teste ping/porta antes de reinstalar.",
            "Instale o pacote oficial do fabricante e reconecte o dispositivo."
        ],
        dificuldade: "⭐⭐⭐☆☆"
    },
    {
        titulo: "Impressão com falhas, manchas ou linhas",
        categoria: "impressoras",
        equipamento: "ambos",
        palavras: [
            "manchas",
            "linhas",
            "falha impressão",
            "falha impressao",
            "tinta falhando",
            "qualidade ruim",
            "impressão borrada",
            "impressao borrada",
            "cabeça de impressão"
        ],
        causas: [
            "Cabeça de impressão entupida ou ressecada (comum em jato de tinta parado).",
            "Cartucho, tanque ou toner no fim, mal encaixado ou com vazamento interno.",
            "Papel úmido/incompatível, sujidade nos roletes ou perfil de qualidade incorreto."
        ],
        solucoes: [
            "Execute limpeza de cabeças e alinhamento pelo utilitário da impressora (evite ciclos excessivos seguidos).",
            "Verifique níveis de tinta/toner, encaixe dos consumíveis e faça uma página de teste.",
            "Troque o resma por papel seco adequado e limpe roletes/guias acessíveis.",
            "Se houver borrões recorrentes em laser (unidade de imagem/fusor), encaminhe para manutenção."
        ],
        alertaSeguranca: "Em impressoras a laser, aguarde o esfriamento completo antes de tocar perto do fusor.",
        dificuldade: "⭐⭐⭐☆☆"
    },
    {
        titulo: "Impressora atolando papel frequentemente",
        categoria: "impressoras",
        equipamento: "ambos",
        palavras: [
            "atolando",
            "papel preso",
            "paper jam",
            "erro papel",
            "papel enroscando",
            "roletes"
        ],
        causas: [
            "Folhas úmidas, onduladas, gramatura fora do padrão ou bandeja acima do limite.",
            "Roletes de tracionamento gastos, lisos ou empoeirados.",
            "Resíduos de papel, etiquetas soltas ou sensores obstruídos no caminho interno."
        ],
        solucoes: [
            "Desligue o equipamento, abra as tampas e retire o papel no sentido do fluxo, sem rasgar.",
            "Ventile o papel, respeite o limite da bandeja e ajuste bem as guias laterais.",
            "Limpe os roletes com pano levemente umedecido (ou álcool isopropílico se indicado) e deixe secar.",
            "Se o atolamento persistir com papel novo, substitua os roletes/pickup roller."
        ],
        alertaSeguranca: "Desligue da tomada antes de remover papel preso ou limpar roletes internos.",
        dificuldade: "⭐⭐⭐☆☆"
    },
    {
        titulo: "Impressora não conecta ao Wi-Fi ou rede",
        categoria: "impressoras",
        equipamento: "ambos",
        palavras: [
            "wifi",
            "wi-fi",
            "rede",
            "sem conexão",
            "sem conexao",
            "offline",
            "não conecta",
            "nao conecta",
            "ip",
            "wireless",
            "2.4ghz"
        ],
        causas: [
            "Senha incorreta, troca de SSID/senha ou banda incompatível (ex.: rede apenas 5 GHz em modelos 2,4 GHz).",
            "Sinal fraco, distância excessiva do roteador ou conflito/mudança de IP.",
            "Computador em rede/VLAN diferente ou firewall bloqueando descoberta."
        ],
        solucoes: [
            "Reinicie roteador e impressora e confirme se ambos estão na mesma faixa de rede.",
            "Reconecte pelo painel ou app oficial informando a senha atual (e 2,4 GHz se aplicável).",
            "Imprima a página de configuração de rede para conferir IP e reserve/fixe o IP no roteador se cair sempre.",
            "Se necessário, restaure apenas as configurações de rede da impressora e readicione no Windows."
        ],
        dificuldade: "⭐⭐⭐☆☆"
    }
];

// ======================================================
// FIM DATABASE IMPRESSORAS
// ======================================================