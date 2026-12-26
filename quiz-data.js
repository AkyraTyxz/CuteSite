// A primeira alternativa de cada linha é a correta. O jogo embaralha as opções.
window.quizBank = `
Qual meu jogo favorito?|Hollow Knight|Roblox|Valorant|Hollow Knight: Silksong
Qual minha bebida favorita?|Bally de Maçã Verde|Monster de Manga|Monster Ultra Violet|Bally de Amora com Hortelã
Qual a parte do meu corpo que eu mais gosto?|Abdômen|Ombro|Peito|Tríceps
Qual minha comida favorita?|Macarrão com Frango|Lasanha com queijo|Arroz com carne moída|Pato Frito
Qual meu animal favorito?|Tigre da Neve|Leão|Gato|Babuíno
Qual minha placa de vídeo?|RX 580|RTX 580|GTX 1660|Ryzen 5 5500
Qual meu nome completo?|Matheus Melo Jacomeli Bolonha|Matheus Melo Silva Bolonha|Matheus Jacomeli Bolonha|Matheus Bolas Bolinhas
Qual detalhe eu mais gosto em você?|Rosto|Senso de humor|Estilo musical|Cabelo
Qual meu filme favorito?|Gigantes de Aço|Interestelar|Vingadores: Doomsday|Homem-Aranha: Um Novo Dia
Qual a língua que tenho vontade de aprender?|Francês|Inglês|Alemão|Japonês
Qual meu lugar favorito de comer em Adamantina?|Cocipa|Blends Burguer|Chapa Quente|Happy Hour Petiscaria
Qual meu personagem favorito de Ordem Paranormal?|Kaiser|Joui Jouki|Dante|Elizabeth Webber
Qual minha matéria favorita?|Matemática|História|Inglês|Química
Qual minha data de nascimento?|03/05/2010|05/03/2010|03/03/2010|05/06/2010
Qual minha altura?|1,62 m|1,61 m|1,65 m|1,60 m
Quem é minha pessoa favorita?|Isadora Domingues Rumin|Patrícia Ferreira de Melo|Enzo Veronese Braga|Daniel Vargas Simon Pugnalli
Qual foi a primeira coisa que fiz quando você me mandou mensagem?|Pedir desculpas|Flertar|Elogiar|Mandar foto do pé
Qual meu artista favorito?|Lilouppie|O Grilo|Gigi Perez|Kamaitachi
Qual minha flor favorita?|Rosa|Alfazema|Tulipa|Jasmim
Qual minha música favorita do Kamaitachi?|Julieta|Chalé em Alaska|Morgana|O Cravo e a Rosa
Quantos dias a gente se conhece? (sem colar)|@days
Qual é minha estação do ano favorita?|Inverno|Primavera|Outono|Verão
Qual é meu gênero de filme favorito?|Ficção Científica|Terror|Ação|Suspense
Qual é meu doce favorito?|Sonho de Creme|Brigadeiro|Pudim|Brownie
Qual é minha cor favorita?|Roxo|Azul|Vermelho|Preto
Qual é meu estilo musical favorito?|Trap|Rock|Indie|Sertanejo
Qual meu jogo favorito para jogar com você?|Valorant|Minecraft|Roblox|Stardew Valley
Qual meu personagem favorito de Hollow Knight?|Knight|Hornet|Quirrel|Rei Pálido
Qual meu desenho ou anime favorito?|Re:ZERO|Naruto|Death Note|Attack on Titan
Qual meu mês favorito do ano?|Junho|Dezembro|Outubro|Maio
Qual meu sabor de sorvete favorito?|Limão|Morango|Chocolate|Creme
Sou mais introvertido ou extrovertido?|Introvertido|Extrovertido|Um pouco dos dois|Depende da companhia
Qual é meu maior medo?|Meu PC quebrar|Altura|Escuridão|Aranhas
Qual característica mais me irrita nas pessoas?|Se amostrar|Ser tímido|Ser distraído|Ser quieto
O que mais consegue melhorar meu humor?|Abraços|Jogar videogame|Comer algo gostoso|Assistir filmes
Prefiro sair ou ficar em casa?|Ficar em casa|Viajar|Sair com amigos|Conhecer lugares novos
Sou mais organizado ou desorganizado?|Organizado|Muito desorganizado|Desorganizado, mas tento melhorar|Não tenho preferência
Qual é meu maior sonho?|Viver bem ao seu lado|Ser milionário|Viajar pelo mundo|Ter uma empresa de tecnologia
Qual habilidade eu gostaria de dominar?|Programação|Desenho|Culinária|Música
Qual profissão eu gostaria de exercer?|Programador|Professor|Engenheiro|Designer
O que eu mais valorizo em uma amizade?|Lealdade|Popularidade|Diversão|Interesses em comum
Qual é meu estilo favorito de jogo?|TryHard|Casual|Explorador|Aventura
Qual plataforma prefiro para jogar?|PC|PlayStation|Xbox|Nintendo Switch
Qual meu minigame favorito do Minecraft?|BedWars|SkyWars|Build Battle|Survival Games
Qual componente do computador eu gostaria de melhorar?|Processador|Placa de vídeo|Memória RAM|Fonte
Qual meu gênero favorito de jogos?|Indie|FPS|RPG|Battle Royale
Prefiro jogos competitivos ou cooperativos?|Competitivos|Cooperativos|Ambos igualmente|Jogos individuais
Qual personagem de videogame eu gostaria de conhecer pessoalmente?|Nenhum|Steve|Knight|Mario
Qual foi nosso primeiro assunto?|Jogos|Música|Escola|Filmes
Qual foi o primeiro apelido que te dei?|Mor|Amor|Princesa|Vida
Qual momento nosso mais marcou minha memória?|Primeiro encontro|Primeira conversa|Primeira ligação|Primeiro presente
O que mais gosto de fazer quando estou com você?|Assistir|Jogar videogame|Conversar|Passear
Qual seria meu encontro perfeito?|Comer sushi e assistir RPG|Ir ao cinema e comer hambúrguer|Passear no shopping|Viajar para uma praia
Qual música me faz lembrar de você?|Um Minuto para o Fim do Mundo|Julieta|Chalé em Alaska|O Cravo e a Rosa
Qual foi uma das minhas primeiras impressões sobre você?|Experiente|Divertida|Tímida|Misteriosa
Qual lugar gostaria de conhecer ao seu lado?|Japão|França|Itália|Canadá
`.trim().split('\n').map((line,id)=>{const [question,...answers]=line.split('|');return {id,question,answers};});
window.giftBank = [
  ["R$ 5,00 no PIX","♡"],["Uma flor","🌷"],["Monster de Manga","🥭"],["Uma pelúcia","🧸"],
  ["R$ 10,00 no PIX","♡"],["R$ 1,00 no PIX","♡"],["R$ 0,67 no PIX","♡"],["Um abraço","♡"],
  ["Sair onde você quiser","✧"],["Combo de Sushi","🍣"],["Um chaveiro aleatório","🔑"],["Um beijo","♡"],
  ["Um chocolate","🍫"],["Um item do Mercadinho","🎁"]
];
