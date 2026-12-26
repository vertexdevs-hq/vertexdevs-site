// Textos do site. Fatos conferidos nas anotações dos projetos; sem nome de cliente.
export const TEXTOS=[
{slug:'confirmacao-humana',fig:'confirmacao',mini:'p1',titulo:'Quando pedir confirmação a uma pessoa não acrescenta segurança',resumo:'Dois documentos saíram com a tabela de frete errada. A primeira correção pedia mais um clique ao operador, e ele explicou por que aquilo não ajudava.',
corpo:`<p>Um sistema que lê a foto de uma nota e emite documentos de transporte precisa decidir muita coisa antes de enviar algo à SEFAZ. Uma delas é a tabela de frete, que muda conforme o número de eixos do caminhão. Em setembro, dois documentos saíram com a tabela do outro eixo e precisaram ser cancelados.</p>
<p>A primeira correção parecia prudente. Antes de aprovar, o operador teria de confirmar no cartão se o veículo era de seis ou de sete eixos. Sem a confirmação, o robô parava.</p>
<h2>A resposta do operador</h2>
<p>Vinte minutos depois ele escreveu que a placa já puxava a quantidade de eixos. E era verdade. O campo vinha preenchido do cadastro do veículo, no sistema da própria transportadora, e os registros da emissão mostravam isso.</p>
<p>A confirmação pedia a uma pessoa um dado que o sistema de origem já tinha. Além do clique a mais, ela criava uma forma nova de errar: alguém com pressa escolheria a opção errada, e o robô confiaria nela.</p>
<h2>Onde a trava passou a ficar</h2>
<p>A conferência que evita o erro fiscal é outra. Antes de salvar, o sistema compara o valor calculado, com frete e pedágio, à referência daquele número de eixos. Se não bater, ele para e mostra a diferença. O número de eixos é lido do cadastro, e a confirmação humana ficou opcional, para quem quiser conferir antes.</p>
<p>A aprovação do operador continua obrigatória. Só ele sabe qual caminhão carregou e se aquela viagem deve mesmo ser emitida.</p>
<h2>O que passamos a perguntar</h2>
<p>Pedir aprovação humana costuma ser tratado como sinônimo de segurança em projetos com IA. Em muitos casos é o certo, principalmente quando há dinheiro, documento fiscal ou compromisso com outra pessoa. O problema aparece quando a pessoa confirma algo que não tem como avaliar melhor do que o sistema. Depois de alguns dias, ela confirma sem ler.</p>
<p>Antes de tornar uma confirmação obrigatória, hoje fazemos duas perguntas. O sistema de origem já sabe isso? E, se a pessoa errar aqui, alguma outra conferência percebe? Quando a primeira resposta é sim, o dado deve ser lido de lá. Quando a segunda é não, a proteção ainda não existe, com ou sem o clique.</p>`},
{slug:'tela-vazia',fig:'tela',mini:'p5',titulo:'Uma tela vazia pode significar três coisas diferentes',resumo:'Em dia, trabalhando ou impedido. Quando o painel mostra os três casos do mesmo jeito, quem usa conclui que o sistema quebrou.',
corpo:`<p>Um cliente avisou que a caixa de entrada do sistema tinha parado de receber e-mails. A última mensagem na tela era de dias antes. Não havia defeito: a carga inicial tinha pouco mais de duas mil mensagens e ainda estava no meio. A tela só não dizia isso.</p>
<p>O caso se repetiu com outras aparências na mesma semana. Um anexo que não aparecia podia significar que a mensagem não tinha anexo, que o arquivo não tinha sido lido ou que ele nunca tinha sido capturado. Nos três casos, a tela mostrava o mesmo espaço em branco.</p>
<h2>Os três estados</h2>
<p>Em sistemas que trabalham sozinhos, a falta de informação costuma ter três origens:</p>
<ul><li>está em dia, e não há nada a fazer;</li><li>está trabalhando, e ainda não terminou;</li><li>está impedido, e não vai terminar sem ajuda.</li></ul>
<p>Para quem desenvolveu, a diferença é evidente, porque está no registro interno. Para quem depende da tela, os três parecem iguais, e a interpretação mais comum é a pior delas.</p>
<h2>O que mudou no painel</h2>
<p>O que impede o trabalho passou a vir antes de qualquer contagem. Se falta uma credencial ou se uma rotina parou, isso aparece no topo, com o nome do que falta e o caminho para resolver. Zero operações com tudo funcionando é uma informação bem diferente de zero operações com o sistema parado.</p>
<p>Cada etapa também passou a dizer quem a destrava: o próprio sistema, uma pessoa da equipe ou o cliente. A cor segue essa resposta, porque é ela que muda o que alguém precisa fazer agora.</p>
<p>Por fim, a carga em andamento mostra quantas mensagens ainda faltam. É uma linha pequena, e foi o que encerrou a dúvida sobre os e-mails.</p>
<h2>Um efeito que não esperávamos</h2>
<p>A tela nova acabou denunciando um erro nosso. Ela indicava que faltava uma credencial que estava salva, e foi assim que descobrimos que a consulta era feita por um caminho sem permissão e voltava vazia. Enquanto o vazio não tinha explicação, esse defeito também não tinha.</p>`},
{slug:'alerta-que-nao-existia',fig:'alerta',mini:'p2',titulo:'Doze alertas prontos que nunca chegaram a existir',resumo:'O código estava certo, os alertas pareciam funcionar e ninguém recebia nada. A causa só apareceu quando contamos as linhas da tabela.',
corpo:`<p>Depois que um canal de atendimento ficou horas fora do ar sem ninguém perceber, construímos um alarme para esse caso. Ele foi escrito, testado no que dava para testar e considerado pronto. Dias depois, uma consulta simples mostrou que ele nunca tinha gravado nada.</p>
<p>A tabela de alertas aceitava apenas quatro categorias. O sistema tinha dezesseis pontos que enviavam alertas, e doze deles usavam uma categoria fora dessa lista. O banco recusava cada um, como deveria. O código enviava e seguia em frente, sem ler a resposta.</p>
<h2>Por que ninguém viu</h2>
<p>Quando um cadastro falha, alguém reclama. Quando um alerta falha, o resultado é silêncio, e silêncio em uma lista de alertas parece boa notícia.</p>
<p>Revisar o código também não ajudava muito. Cada envio, lido isoladamente, estava correto. O erro ficava entre duas partes que nunca eram lidas juntas: o que o sistema mandava e o que o banco aceitava.</p>
<h2>Como apareceu</h2>
<p>O que mostrou o problema foi contar os alertas por categoria e olhar a data do mais recente em cada uma. Havia sete registros de um tipo, um de outro e nenhum dos demais. Uma categoria sem nenhum registro, em um sistema com meses de uso, merecia uma pergunta.</p>
<h2>O que ficou</h2>
<p>As categorias foram alinhadas, e um teste agora lê os dois lados, o código e a regra do banco, e reprova qualquer valor que não exista nos dois.</p>
<p>A mudança mais útil foi no critério de pronto. Um alarme só entra como concluído depois de ter tocado uma vez, de propósito, até chegar a quem precisa recebê-lo. Se você tem uma tabela de falhas ou incidentes, vale fazer a mesma contagem. Leva um minuto, e a linha que falta diz mais do que as que estão lá.</p>`},
{slug:'texto-e-voz',fig:'voz',mini:'p6',titulo:'O texto estava certo, mas a voz disse outra palavra',resumo:'A transcrição de um agente de voz mostrava português de Portugal impecável. O áudio da mesma ligação contava outra história.',
corpo:`<p>Um agente de voz que atende em Portugal precisa falar como se fala lá. Para verificar isso, analisamos 278 falas dele. O texto era português europeu do começo ao fim, sem uma expressão brasileira. Mesmo assim, havia algo no som que incomodava quem ouvia.</p>
<p>Transcrevemos então o canal de áudio do agente com outra ferramenta, independente da primeira. Onde o texto trazia “registar”, como se diz em Portugal, a voz tinha dito “registrar”. Aconteceu nas cinco vezes em que a palavra apareceu.</p>
<h2>O que a transcrição mede</h2>
<p>A transcrição que o modelo de voz devolve é o texto que ele produziu para ser falado. Ela mostra a intenção. A pronúncia vem depois, em outra etapa, e pode sair diferente sem deixar sinal em nenhum registro.</p>
<p>Isso significa que um relatório baseado só no texto pode aprovar um defeito que existe apenas no áudio. Foi o que aconteceu.</p>
<h2>A dúvida sobre a segunda ferramenta</h2>
<p>A ferramenta independente também erra, e poderia estar puxando tudo para o português do Brasil. Para separar as duas hipóteses, procuramos outras palavras que mudam entre os dois países. “Contacto” continuou “contacto” na mesma gravação. Se a ferramenta tivesse esse viés, teria escrito “contato”. Como só uma palavra mudava, e mudava sempre, a diferença estava na fala.</p>
<h2>O que mudou no jeito de avaliar</h2>
<p>Texto e áudio passaram a ser medidos separadamente, porque respondem a perguntas diferentes. Se a queixa é sobre o que o agente disse, o texto resolve. Se é sobre como soou, é preciso ouvir a gravação.</p>
<p>O mesmo cuidado serve para outros agentes. O registro que um sistema faz do próprio trabalho é um bom começo, mas foi escrito por ele. Quando o resultado importa, procuramos conferir no lugar em que ele chega: o documento emitido, o valor gravado, a voz que a pessoa ouviu.</p>`}
];
