/*
 * 绿茵西语 - 课程内容数据（一期升级版）
 * 四大类：足球术语 / 赛后采访 / 球迷生活 / 语法句型
 * 每个词条：es(西语) zh(中文) type(word|phrase|grammar) emoji ex exZh tip(记忆提示)
 */
const COURSES = [
  /* ==================== 足球术语 ==================== */
  {
    id: 'F1', cat: 'football', title: '绿茵场上', subtitle: 'En el campo',
    desc: '球场、装备与场上位置', icon: '足', color: '#2f9e5e',
    lessons: [
      { id: 'F1-1', title: '球场与装备', items: [
        { es: 'el campo', zh: '球场', type: 'word', emoji: '', ex: 'El campo está verde.', exZh: '球场是绿色的。', tip: 'campo 本意是田野' },
        { es: 'el estadio', zh: '体育场', type: 'word', emoji: '', ex: 'El estadio está lleno.', exZh: '体育场坐满了人。' },
        { es: 'el balón', zh: '足球（球）', type: 'word', emoji: '', ex: 'El balón es redondo.', exZh: '球是圆的。', tip: '也可用 la pelota' },
        { es: 'la portería', zh: '球门', type: 'word', emoji: '', ex: 'El balón entra en la portería.', exZh: '球进了球门。' },
        { es: 'el gol', zh: '进球；球门', type: 'word', emoji: '', ex: '¡Gol!', exZh: '进球啦！' },
        { es: 'el césped', zh: '草坪', type: 'word', emoji: '', ex: 'El césped está mojado.', exZh: '草坪湿了。' },
        { es: 'el banquillo', zh: '替补席', type: 'word', emoji: '', ex: 'El suplente está en el banquillo.', exZh: '替补在替补席上。' },
        { es: 'el vestuario', zh: '更衣室', type: 'word', emoji: '', ex: 'El equipo está en el vestuario.', exZh: '球队在更衣室。' },
        { es: 'las botas', zh: '球靴', type: 'word', emoji: '', ex: 'Sus botas son nuevas.', exZh: '他的球靴是新的。' },
        { es: 'el silbato', zh: '哨子', type: 'word', emoji: '', ex: 'El árbitro sopló el silbato.', exZh: '裁判吹响了哨子。' },
        { es: 'la red', zh: '球网', type: 'word', emoji: '', ex: 'El balón tocó la red.', exZh: '球打到了球网。' },
        { es: 'el área', zh: '禁区', type: 'word', emoji: '', ex: 'El falta fue dentro del área.', exZh: '犯规发生在禁区内。', tip: '全称 el área de penalti' },
        { es: 'la línea de banda', zh: '边线', type: 'word', emoji: '', ex: 'El balón salió por la línea de banda.', exZh: '球出了边线。' },
        { es: 'el banderín', zh: '角旗', type: 'word', emoji: '', ex: 'El córner está junto al banderín.', exZh: '角球在角旗旁边。' }
      ] },
      { id: 'F1-2', title: '场上位置', items: [
        { es: 'el jugador', zh: '球员', type: 'word', emoji: '', ex: 'El jugador corre mucho.', exZh: '这名球员跑得很多。' },
        { es: 'el portero', zh: '守门员', type: 'word', emoji: '', ex: 'El portero para el balón.', exZh: '守门员扑住了球。', tip: '也叫 el guardameta' },
        { es: 'el defensa', zh: '后卫', type: 'word', emoji: '', ex: 'El defensa juega atrás.', exZh: '后卫踢在后场。' },
        { es: 'el lateral', zh: '边后卫', type: 'word', emoji: '', ex: 'El lateral sube mucho.', exZh: '边后卫插上很多。' },
        { es: 'el central', zh: '中后卫', type: 'word', emoji: '', ex: 'Es un central fuerte.', exZh: '他是个强壮的中后卫。' },
        { es: 'el centrocampista', zh: '中场球员', type: 'word', emoji: '', ex: 'El centrocampista reparte el juego.', exZh: '中场组织进攻。', tip: '也叫 el mediocampista' },
        { es: 'el delantero', zh: '前锋', type: 'word', emoji: '', ex: 'El delantero busca el gol.', exZh: '前锋寻找进球机会。' },
        { es: 'el extremo', zh: '边锋', type: 'word', emoji: '', ex: 'El extremo desborda por la banda.', exZh: '边锋沿边路突破。' },
        { es: 'el capitán', zh: '队长', type: 'word', emoji: '', ex: 'El capitán levanta el trofeo.', exZh: '队长举起奖杯。' },
        { es: 'el entrenador', zh: '教练', type: 'word', emoji: '', ex: 'El entrenador da instrucciones.', exZh: '教练下达指令。' },
        { es: 'el árbitro', zh: '裁判', type: 'word', emoji: '', ex: 'El árbitro pitó la falta.', exZh: '裁判吹罚了犯规。' },
        { es: 'el suplente', zh: '替补队员', type: 'word', emoji: '', ex: 'El suplente entra en el campo.', exZh: '替补上场了。' }
      ] }
    ]
  },
  {
    id: 'F2', cat: 'football', title: '比赛进行中', subtitle: 'Durante el partido',
    desc: '比赛流程、动作与战术', icon: '比', color: '#e0913a',
    lessons: [
      { id: 'F2-1', title: '比赛流程', items: [
        { es: 'el partido', zh: '比赛', type: 'word', emoji: '', ex: 'El partido empieza a las ocho.', exZh: '比赛八点开始。' },
        { es: 'el encuentro', zh: '比赛；对决', type: 'word', emoji: '', ex: 'Fue un encuentro intenso.', exZh: '这是一场激烈的对决。' },
        { es: 'la primera parte', zh: '上半场', type: 'word', emoji: '', ex: 'La primera parte terminó 0-0.', exZh: '上半场0比0结束。' },
        { es: 'la segunda parte', zh: '下半场', type: 'word', emoji: '', ex: 'Marcó en la segunda parte.', exZh: '他在下半场进球。' },
        { es: 'el descanso', zh: '中场休息', type: 'word', emoji: '', ex: 'El descanso dura quince minutos.', exZh: '中场休息十五分钟。' },
        { es: 'el minuto', zh: '分钟', type: 'word', emoji: '', ex: 'Es el minuto noventa.', exZh: '现在是第九十分钟。' },
        { es: 'el tiempo añadido', zh: '补时', type: 'word', emoji: '', ex: 'Hay cinco minutos de tiempo añadido.', exZh: '有五分钟补时。', tip: '也叫 la prolongación' },
        { es: 'la prórroga', zh: '加时赛', type: 'word', emoji: '', ex: 'Fuimos a la prórroga.', exZh: '我们进入了加时赛。' },
        { es: 'el resultado', zh: '比分；结果', type: 'word', emoji: '', ex: 'El resultado fue 2-1.', exZh: '比分是2比1。' },
        { es: 'el marcador', zh: '记分牌', type: 'word', emoji: '', ex: 'El marcador marca 2-1.', exZh: '记分牌显示2比1。' },
        { es: 'el pitido final', zh: '终场哨', type: 'word', emoji: '', ex: 'Sonó el pitido final.', exZh: '终场哨响了。' },
        { es: 'ganar', zh: '赢，获胜', type: 'word', emoji: '', ex: 'Queremos ganar.', exZh: '我们想赢。' }
      ] },
      { id: 'F2-2', title: '动作与战术', items: [
        { es: 'pasar', zh: '传球', type: 'word', emoji: '', ex: 'Hay que pasar el balón.', exZh: '需要传球。' },
        { es: 'el pase', zh: '传球（名词）', type: 'word', emoji: '', ex: 'Fue un pase perfecto.', exZh: '那是一次完美的传球。' },
        { es: 'chutar', zh: '射门', type: 'word', emoji: '', ex: 'Chutó desde fuera del área.', exZh: '他在禁区外射门。', tip: '也可用 tirar' },
        { es: 'el tiro', zh: '射门', type: 'word', emoji: '', ex: 'Fue un tiro potentísimo.', exZh: '那是一脚很有力的射门。' },
        { es: 'marcar', zh: '进球；得分', type: 'word', emoji: '', ex: 'Marcó un gol de cabeza.', exZh: '他头球破门。' },
        { es: 'driblar', zh: '过人，盘带', type: 'word', emoji: '', ex: 'Supo driblar al defensa.', exZh: '他成功过掉了后卫。', tip: '也叫 regatear' },
        { es: 'centrar', zh: '传中', type: 'word', emoji: '', ex: 'El extremo centró al área.', exZh: '边锋传中到禁区。' },
        { es: 'atacar', zh: '进攻', type: 'word', emoji: '', ex: 'El equipo ataca por la derecha.', exZh: '球队从右路进攻。' },
        { es: 'defender', zh: '防守', type: 'word', emoji: '', ex: 'El equipo defiende bien.', exZh: '球队防守很好。' },
        { es: 'contraatacar', zh: '反击', type: 'word', emoji: '', ex: 'Salieron a contraatacar.', exZh: '他们发起反击。' },
        { es: 'el contraataque', zh: '反击（名词）', type: 'word', emoji: '', ex: 'El contraataque fue letal.', exZh: '那次反击致命。' },
        { es: 'presionar', zh: '逼抢，施压', type: 'word', emoji: '', ex: 'Presionan la salida del balón.', exZh: '他们逼抢出球。' },
        { es: 'la posesión', zh: '控球（权）', type: 'word', emoji: '', ex: 'Tuvimos más posesión.', exZh: '我们控球更多。' },
        { es: 'cabecear', zh: '头球', type: 'word', emoji: '', ex: 'Cabeceó el balón.', exZh: '他用头顶球。' }
      ] }
    ]
  },
  {
    id: 'F3', cat: 'football', title: '规则与荣誉', subtitle: 'Reglas y trofeos',
    desc: '规则判罚、球队赛事与荣誉', icon: '荣', color: '#b8862f',
    lessons: [
      { id: 'F3-1', title: '规则与判罚', items: [
        { es: 'la falta', zh: '犯规', type: 'word', emoji: '', ex: 'El árbitro pitó la falta.', exZh: '裁判吹罚了犯规。' },
        { es: 'la tarjeta amarilla', zh: '黄牌', type: 'word', emoji: '', ex: 'Le mostraron la tarjeta amarilla.', exZh: '他被出示黄牌。' },
        { es: 'la tarjeta roja', zh: '红牌', type: 'word', emoji: '', ex: 'Fue expulsado con tarjeta roja.', exZh: '他因红牌被罚下。' },
        { es: 'expulsar', zh: '罚下场', type: 'word', emoji: '', ex: 'El árbitro lo expulsó.', exZh: '裁判把他罚下。' },
        { es: 'el penalti', zh: '点球', type: 'word', emoji: '', ex: 'Es un penalti claro.', exZh: '这是个明显的点球。' },
        { es: 'el córner', zh: '角球', type: 'word', emoji: '', ex: 'El córner va al área.', exZh: '角球开向禁区。' },
        { es: 'el tiro libre', zh: '任意球', type: 'word', emoji: '', ex: 'Fue un tiro libre directo.', exZh: '那是一次直接任意球。' },
        { es: 'el fuera de juego', zh: '越位', type: 'word', emoji: '', ex: 'Están en fuera de juego.', exZh: '他们越位了。' },
        { es: 'la parada', zh: '扑救', type: 'word', emoji: '', ex: 'El portero hizo una gran parada.', exZh: '门将做出精彩扑救。' },
        { es: 'la ocasión', zh: '机会', type: 'word', emoji: '', ex: 'Tuvimos muchas ocasiones de gol.', exZh: '我们有很多进球机会。' },
        { es: 'el despeje', zh: '解围', type: 'word', emoji: '', ex: 'El defensa hizo un despeje.', exZh: '后卫解围了。' },
        { es: 'el juego limpio', zh: '公平竞赛', type: 'word', emoji: '', ex: 'El Barça apuesta por el juego limpio.', exZh: '他们主张公平竞赛。' }
      ] },
      { id: 'F3-2', title: '球队与赛事', items: [
        { es: 'el equipo', zh: '球队', type: 'word', emoji: '', ex: 'Mi equipo, el Atlético, es el mejor.', exZh: '我的球队最棒。' },
        { es: 'la liga', zh: '联赛', type: 'word', emoji: '', ex: 'La liga es muy competitiva.', exZh: '联赛竞争很激烈。' },
        { es: 'la Champions League', zh: '欧冠联赛', type: 'word', emoji: '', ex: 'El Barça juega la Champions League.', exZh: '他们踢欧冠。', tip: '口语常简称 la Champions' },
        { es: 'la Copa del Rey', zh: '国王杯', type: 'word', emoji: '', ex: 'El Atlético ganó la Copa del Rey.', exZh: '他们赢得了国王杯。' },
        { es: 'el clásico', zh: '国家德比', type: 'word', emoji: '', ex: 'El clásico es el partido más esperado.', exZh: '国家德比是最受期待的比赛。' },
        { es: 'el derbi', zh: '德比战', type: 'word', emoji: '', ex: 'Fue un derbi madrileño muy tenso.', exZh: '那是场紧张的德比。' },
        { es: 'la final', zh: '决赛', type: 'word', emoji: '', ex: 'El Barça llegó a la final.', exZh: '他们打进了决赛。' },
        { es: 'la temporada', zh: '赛季', type: 'word', emoji: '', ex: 'La temporada es larga.', exZh: '赛季很漫长。' },
        { es: 'el fichaje', zh: '引援，签约', type: 'word', emoji: '', ex: 'Fue un gran fichaje para el Barça.', exZh: '那是一次很棒的引援。' },
        { es: 'el mercado', zh: '转会市场', type: 'word', emoji: '', ex: 'El mercado de fichajes está abierto.', exZh: '转会市场开放了。' },
        { es: 'la selección', zh: '国家队', type: 'word', emoji: '', ex: 'Juega con la selección española.', exZh: '他效力于国家队。' },
        { es: 'el aficionado', zh: '球迷', type: 'word', emoji: '', ex: 'El aficionado del Barça anima al equipo.', exZh: '球迷为球队加油。', tip: '拉美常用 el hincha' }
      ] },
      { id: 'F3-3', title: '荣誉与形容', items: [
        { es: 'el título', zh: '冠军；头衔', type: 'word', emoji: '', ex: 'Conquistaron el título.', exZh: '他们夺得了冠军。' },
        { es: 'el trofeo', zh: '奖杯', type: 'word', emoji: '', ex: 'Levantaron el trofeo.', exZh: '他们举起了奖杯。' },
        { es: 'el campeón', zh: '冠军', type: 'word', emoji: '', ex: 'Son los campeones.', exZh: '他们是冠军。' },
        { es: 'la clasificación', zh: '排名', type: 'word', emoji: '', ex: 'Están primeros en la clasificación.', exZh: '他们排名第一。' },
        { es: 'los puntos', zh: '积分', type: 'word', emoji: '', ex: 'Tienen tres puntos más.', exZh: '他们多三分。' },
        { es: 'la goleada', zh: '大胜', type: 'word', emoji: '', ex: 'Fue una goleada.', exZh: '那是一场大胜。' },
        { es: 'la racha', zh: '连胜；连续', type: 'word', emoji: '', ex: 'Llevan una racha de cinco victorias.', exZh: '他们五连胜。' },
        { es: 'difícil', zh: '困难的', type: 'word', emoji: '', ex: 'Fue un partido difícil.', exZh: '那是场艰难的比赛。' },
        { es: 'intenso', zh: '激烈的', type: 'word', emoji: '', ex: 'Fue un partido intenso.', exZh: '那是场激烈的比赛。' },
        { es: 'emocionante', zh: '激动人心的', type: 'word', emoji: '', ex: 'El partido fue emocionante.', exZh: '比赛激动人心。' },
        { es: 'apretado', zh: '胶着的', type: 'word', emoji: '', ex: 'El resultado fue muy apretado.', exZh: '比分很胶着。' },
        { es: 'brillante', zh: '出色的', type: 'word', emoji: '', ex: 'Hizo una actuación brillante.', exZh: '他表现出色。' },
        { es: 'regular', zh: '一般的，平淡的', type: 'word', emoji: '', ex: 'Fue un partido regular.', exZh: '那是场平淡的比赛。' },
        { es: 'el récord', zh: '纪录', type: 'word', emoji: '', ex: 'Batieron el récord de victorias.', exZh: '他们打破了胜场纪录。' },
        { es: 'histórico', zh: '历史性的', type: 'word', emoji: '', ex: 'Fue un momento histórico.', exZh: '那是历史性的一刻。' }
      ] }
    ]
  },
  {
    id: 'F4', cat: 'football', title: '解说与进阶', subtitle: 'Narración y más',
    desc: '解说用语、判罚进阶、战术转会与传奇', icon: '解', color: '#c0392b',
    lessons: [
      { id: 'F4-1', title: '解说与比分数字', items: [
        { es: '¡Golazo!', zh: '世界波！', type: 'phrase', emoji: '', ex: '¡Golazo de Bellingham desde fuera del área!', exZh: '贝林厄姆禁区外的世界波！', tip: '解说最激动的喊词' },
        { es: 'rematar', zh: '射门；抽射', type: 'word', emoji: '', ex: 'Remató de volea dentro del área.', exZh: '他在禁区内凌空抽射。' },
        { es: 'despejar', zh: '解围（动词）', type: 'word', emoji: '', ex: 'Llorente despejó el balón.', exZh: '略伦特把球解围了。' },
        { es: 'el regate', zh: '盘带、过人', type: 'word', emoji: '', ex: 'El regate de Brahim fue espectacular.', exZh: '卜拉欣的盘带精彩极了。' },
        { es: 'regatear', zh: '过人', type: 'word', emoji: '', ex: 'Regateó a dos defensas.', exZh: '他过掉了两名后卫。', tip: '解说常用 regatear/driblar' },
        { es: 'por delante', zh: '领先', type: 'word', emoji: '', ex: 'El Barça va por delante en el marcador.', exZh: '巴萨在比分上领先。' },
        { es: 'empatar', zh: '扳平', type: 'word', emoji: '', ex: 'Julián Álvarez empató en el 32’.', exZh: '胡利安·阿尔瓦雷斯第32分钟扳平。' },
        { es: 'remontar', zh: '逆转', type: 'word', emoji: '', ex: 'El Atlético remontó en la segunda parte.', exZh: '马竞在下半场完成逆转。' },
        { es: 'dos a uno', zh: '二比一（2-1）', type: 'phrase', emoji: '', ex: 'Ganamos dos a uno al Atlético.', exZh: '我们2比1击败马竞。', tip: '西语比分用 a 连接，不说“比”' },
        { es: 'cero a cero', zh: '零比零（0-0）', type: 'phrase', emoji: '', ex: 'El primer tiempo acabó cero a cero.', exZh: '上半场0比0结束。' },
        { es: 'de cabeza', zh: '头球（方式）', type: 'phrase', emoji: '', ex: 'Carvajal marcó de cabeza.', exZh: '卡瓦哈尔头球破门。' },
        { es: 'de volea', zh: '凌空（抽射）', type: 'phrase', emoji: '', ex: 'Bellingham la metió de volea.', exZh: '贝林厄姆凌空把球打进。' },
        { es: 'el larguero', zh: '横梁', type: 'word', emoji: '', ex: 'El disparo pegó en el larguero.', exZh: '射门打在了横梁上。' },
        { es: 'el poste', zh: '门柱', type: 'word', emoji: '', ex: 'Vini Jr. dio en el poste.', exZh: '维尼修斯打中了门柱。' },
        { es: 'mano a mano', zh: '单刀（一对一）', type: 'phrase', emoji: '', ex: 'Mbappé se quedó mano a mano con el portero.', exZh: '姆巴佩形成了单刀。' }
      ] },
      { id: 'F4-2', title: '裁判判罚进阶', items: [
        { es: 'el VAR', zh: '视频助理裁判（VAR）', type: 'word', emoji: '', ex: 'El VAR avisó al árbitro.', exZh: 'VAR 提醒了裁判。', tip: '读作“el var”' },
        { es: 'revisar', zh: '回看、复核', type: 'word', emoji: '', ex: 'El árbitro revisó la jugada en el monitor.', exZh: '裁判在监视器前回看了这次进攻。' },
        { es: 'la mano', zh: '手球', type: 'word', emoji: '', ex: 'El VAR pitó una mano dentro del área.', exZh: 'VAR 判了禁区内的手球。', tip: '也说 el balón a mano' },
        { es: 'amonestar', zh: '警告（出示黄牌）', type: 'word', emoji: '', ex: 'El árbitro amonestó al jugador.', exZh: '裁判警告了那名球员。' },
        { es: 'doble amarilla', zh: '两黄变红', type: 'phrase', emoji: '', ex: 'Fue expulsado por doble amarilla.', exZh: '他因两黄变红被罚下。' },
        { es: 'roja directa', zh: '直接红牌', type: 'phrase', emoji: '', ex: 'Carvajal vio la roja directa.', exZh: '卡瓦哈尔吃了直接红牌。' },
        { es: 'reclamar', zh: '抗议、申诉（判罚）', type: 'word', emoji: '', ex: 'Los jugadores reclamaron el penalti.', exZh: '球员们抗议要求判点球。' },
        { es: 'protestar', zh: '抗议', type: 'word', emoji: '', ex: 'El equipo protestó la decisión del árbitro.', exZh: '球队抗议了裁判的判罚。' },
        { es: 'el gol anulado', zh: '被取消的进球', type: 'phrase', emoji: '', ex: 'Fue un gol anulado por fuera de juego.', exZh: '那是个因越位被判无效的进球。' },
        { es: 'pitar', zh: '吹哨；判罚', type: 'word', emoji: '', ex: 'El árbitro pitó el final.', exZh: '裁判吹响了终场哨。' },
        { es: 'la sanción', zh: '处罚、禁赛', type: 'word', emoji: '', ex: 'Recibió una sanción de dos partidos.', exZh: '他被禁赛两场。' },
        { es: 'señalar una falta', zh: '判罚犯规', type: 'phrase', emoji: '', ex: 'El árbitro no señaló la falta.', exZh: '裁判没有判这次犯规。' }
      ] },
      { id: 'F4-3', title: '战术与阵型', items: [
        { es: 'la táctica', zh: '战术', type: 'word', emoji: '', ex: 'La táctica del Barça funcionó.', exZh: '巴萨的战术奏效了。' },
        { es: 'la formación', zh: '阵型', type: 'word', emoji: '', ex: 'El Barça jugó con una formación 4-3-3.', exZh: '巴萨排出了4-3-3阵型。' },
        { es: 'presión alta', zh: '高位逼抢', type: 'phrase', emoji: '', ex: 'El equipo aplicó presión alta.', exZh: '球队实施了高位逼抢。' },
        { es: 'el mediapunta', zh: '前腰', type: 'word', emoji: '', ex: 'Arda Güler juega de mediapunta.', exZh: '居莱尔踢前腰。' },
        { es: 'el carrilero', zh: '翼卫', type: 'word', emoji: '', ex: 'El carrilero sube y baja por la banda.', exZh: '翼卫在边路上下往返。', tip: '三后卫阵型中的边路角色' },
        { es: 'el libre', zh: '自由人；清道夫', type: 'word', emoji: '', ex: 'El libre salía con el balón.', exZh: '自由人带球出击。' },
        { es: 'el pivote', zh: '后腰', type: 'word', emoji: '', ex: 'Tchouameni juega de pivote.', exZh: '楚阿梅尼踢后腰。' },
        { es: 'la banda', zh: '边路', type: 'word', emoji: '', ex: 'El Atlético atacó por la banda derecha.', exZh: '马竞从右路进攻。' },
        { es: 'la transición', zh: '攻防转换', type: 'word', emoji: '', ex: 'La transición fue muy rápida.', exZh: '攻防转换非常快。' },
        { es: 'el centro del campo', zh: '中场', type: 'phrase', emoji: '', ex: 'Dominan el centro del campo.', exZh: '他们控制着中场。' },
        { es: 'cerrar atrás', zh: '回收防守', type: 'phrase', emoji: '', ex: 'El equipo se cerró atrás.', exZh: '球队回收防守。' },
        { es: 'el desmarque', zh: '跑位、摆脱防守', type: 'word', emoji: '', ex: 'Rodrygo salió en desmarque.', exZh: '罗德里戈跑位摆脱了防守。' }
      ] },
      { id: 'F4-4', title: '转会与伤病', items: [
        { es: 'el mercado de fichajes', zh: '转会市场', type: 'phrase', emoji: '', ex: 'El mercado de fichajes está abierto.', exZh: '转会市场开放了。' },
        { es: 'el traspaso', zh: '转会（转会费）', type: 'word', emoji: '', ex: 'El club cerró el traspaso.', exZh: '俱乐部完成了转会。' },
        { es: 'la cesión', zh: '租借', type: 'word', emoji: '', ex: 'El jugador llegó en cesión.', exZh: '那名球员以租借方式加盟。' },
        { es: 'fichar', zh: '签约、签下', type: 'word', emoji: '', ex: 'El Barça fichó a Lewandowski.', exZh: '巴萨签下了莱万多夫斯基。' },
        { es: 'el contrato', zh: '合同', type: 'word', emoji: '', ex: 'Firmó un contrato de cinco años.', exZh: '他签了一份五年合同。' },
        { es: 'la cláusula', zh: '违约金条款', type: 'word', emoji: '', ex: 'Tiene una cláusula de mil millones.', exZh: '他有十亿的违约金条款。' },
        { es: 'la lesión', zh: '伤病', type: 'word', emoji: '', ex: 'El jugador sufrió una lesión.', exZh: '那名球员受伤了。' },
        { es: 'lesionarse', zh: '受伤', type: 'word', emoji: '', ex: 'Se lesionó en el partido.', exZh: '他在比赛中受伤了。' },
        { es: 'el desgarro', zh: '肌肉撕裂', type: 'word', emoji: '', ex: 'Es un desgarro muscular.', exZh: '这是肌肉撕裂。' },
        { es: 'de baja', zh: '缺阵、伤停', type: 'phrase', emoji: '', ex: 'Está de baja por lesión.', exZh: '他因伤缺阵。' },
        { es: 'recuperarse', zh: '康复', type: 'word', emoji: '', ex: 'Se está recuperando bien.', exZh: '他恢复得不错。' },
        { es: 'la convocatoria', zh: '征召、大名单', type: 'word', emoji: '', ex: 'Está en la convocatoria del Atlético.', exZh: '他进入了马竞的大名单。' }
      ] },
      { id: 'F4-5', title: '传奇与德比', items: [
        { es: 'el derbi madrileño', zh: '马德里德比', type: 'phrase', emoji: '', ex: 'El derbi madrileño es muy intenso.', exZh: '马德里德比非常激烈。', tip: '皇马 vs 马竞' },
        { es: 'Di Stéfano', zh: '迪斯蒂法诺', type: 'word', emoji: '', ex: 'Di Stéfano es una leyenda del Madrid.', exZh: '迪斯蒂法诺是皇马的传奇。' },
        { es: 'la leyenda', zh: '传奇', type: 'word', emoji: '', ex: 'Es una leyenda del club.', exZh: '他是俱乐部的传奇。' },
        { es: 'la Décima', zh: '第十座欧冠', type: 'word', emoji: '', ex: 'La Décima llegó en 2014.', exZh: '第十座欧冠在2014年到手。', tip: '皇马球迷心中的里程碑' },
        { es: 'el galáctico', zh: '银河战舰巨星', type: 'word', emoji: '', ex: 'Ficharon a varios galácticos.', exZh: '他们签下了几位银河战舰巨星。' },
        { es: 'la dinastía', zh: '王朝', type: 'word', emoji: '', ex: 'El Barça construyó una dinastía europea.', exZh: '巴萨建立了一个欧洲王朝。' },
        { es: 'el Balón de Oro', zh: '金球奖', type: 'word', emoji: '', ex: 'Ganó el Balón de Oro.', exZh: '他赢得了金球奖。' },
        { es: 'la afición', zh: '球迷群体', type: 'word', emoji: '', ex: 'La afición del Bernabéu anima siempre.', exZh: '伯纳乌的球迷一直在助威。' },
        { es: 'el homenaje', zh: '致敬、纪念仪式', type: 'word', emoji: '', ex: 'Le hicieron un homenaje en el Bernabéu.', exZh: '他们在伯纳乌为他举行了致敬仪式。' },
        { es: 'la historia del club', zh: '俱乐部历史', type: 'phrase', emoji: '', ex: 'Conoce la historia del club.', exZh: '了解俱乐部历史。' }
      ] }
    ]
  },

  /* ==================== 赛后采访 ==================== */
  {
    id: 'I1', cat: 'interview', title: '赛后采访·基础', subtitle: 'La entrevista',
    desc: '听懂球员赛后最常说的表达', icon: '访', color: '#a855c7',
    lessons: [
      { id: 'I1-1', title: '谈感受', items: [
        { es: '¿Cómo te sientes?', zh: '你感觉怎么样？', type: 'phrase', emoji: '', ex: '¿Cómo te sientes después del partido?', exZh: '赛后你感觉怎么样？' },
        { es: 'Estoy muy contento.', zh: '我非常开心。', type: 'phrase', emoji: '', ex: 'Estoy muy contento con el resultado.', exZh: '我对结果很满意。' },
        { es: 'Estoy muy feliz.', zh: '我非常高兴。', type: 'phrase', emoji: '', ex: 'Estoy muy feliz por la victoria.', exZh: '我为胜利感到高兴。' },
        { es: 'Estoy cansado pero contento.', zh: '我很累但很开心。', type: 'phrase', emoji: '', ex: 'Estoy cansado pero contento.', exZh: '我很累但很开心。' },
        { es: 'Estoy orgulloso.', zh: '我很自豪。', type: 'phrase', emoji: '', ex: 'Estoy orgulloso del equipo.', exZh: '我为球队感到自豪。' },
        { es: 'Es un sueño.', zh: '这是一个梦想。', type: 'phrase', emoji: '', ex: 'Jugar aquí es un sueño.', exZh: '在这里踢球是个梦想。' },
        { es: 'Me siento bien.', zh: '我感觉很好。', type: 'phrase', emoji: '', ex: 'Me siento bien sobre el campo.', exZh: '我在场上感觉很好。' },
        { es: 'Es emocionante.', zh: '这很激动人心。', type: 'phrase', emoji: '', ex: 'Es emocionante jugar en casa.', exZh: '在主场踢球很激动。' },
        { es: 'No me lo esperaba.', zh: '我没想到会这样。', type: 'phrase', emoji: '', ex: 'No me lo esperaba al principio.', exZh: '一开始我没想到。' },
        { es: 'Estoy agradecido.', zh: '我很感激。', type: 'phrase', emoji: '', ex: 'Estoy agradecido por la oportunidad.', exZh: '我很感激这个机会。' },
        { es: 'Ha sido un partido duro.', zh: '这是一场硬仗。', type: 'phrase', emoji: '', ex: 'Ha sido un partido duro pero lo conseguimos.', exZh: '这是场硬仗，但我们做到了。' },
        { es: 'Estamos muy contentos.', zh: '我们非常开心。', type: 'phrase', emoji: '', ex: 'Estamos muy contentos con el resultado.', exZh: '我们对结果很满意。' }
      ] },
      { id: 'I1-2', title: '谈表现', items: [
        { es: 'El equipo jugó muy bien.', zh: '球队踢得很好。', type: 'phrase', emoji: '', ex: 'El equipo jugó muy bien en la segunda parte.', exZh: '球队下半场踢得很好。' },
        { es: 'Hicimos un buen trabajo.', zh: '我们做得很好。', type: 'phrase', emoji: '', ex: 'Hicimos un buen trabajo en defensa.', exZh: '我们防守做得很好。' },
        { es: 'Jugamos con intensidad.', zh: '我们踢得很有强度。', type: 'phrase', emoji: '', ex: 'Jugamos con mucha intensidad.', exZh: '我们踢得强度很大。' },
        { es: 'Dominamos el partido.', zh: '我们掌控了比赛。', type: 'phrase', emoji: '', ex: 'Dominamos el partido desde el inicio.', exZh: '我们从一开始掌控了比赛。' },
        { es: 'Sufrimos mucho.', zh: '我们吃了不少苦。', type: 'phrase', emoji: '', ex: 'Sufrimos mucho en la segunda parte.', exZh: '我们下半场吃了不少苦。' },
        { es: 'Aguantamos hasta el final.', zh: '我们坚持到了最后。', type: 'phrase', emoji: '', ex: 'Aguantamos hasta el final del partido.', exZh: '我们坚持到了比赛结束。' },
        { es: 'Salimos adelante.', zh: '我们挺过来了。', type: 'phrase', emoji: '', ex: 'Salimos adelante en los momentos difíciles.', exZh: '艰难时刻我们挺了过来。' },
        { es: 'Fuimos superiores.', zh: '我们更胜一筹。', type: 'phrase', emoji: '', ex: 'Fuimos superiores en el juego.', exZh: '我们在场上更胜一筹。' },
        { es: 'El rival fue difícil.', zh: '对手很强。', type: 'phrase', emoji: '', ex: 'El rival fue difícil de batir.', exZh: '对手很难击败。' },
        { es: 'Tuvimos mala suerte.', zh: '我们运气不好。', type: 'phrase', emoji: '', ex: 'Tuvimos mala suerte con el resultado.', exZh: '结果上我们运气不好。' },
        { es: 'El público nos animó.', zh: '观众为我们加油。', type: 'phrase', emoji: '', ex: 'El público nos animó todo el partido.', exZh: '全场观众一直为我们加油。' },
        { es: 'La afición nos ayudó.', zh: '球迷帮助了我们。', type: 'phrase', emoji: '', ex: 'La afición nos ayudó mucho.', exZh: '球迷帮了我们很多。' }
      ] },
      { id: 'I1-3', title: '谈进球', items: [
        { es: 'Marqué un gol.', zh: '我进了一个球。', type: 'phrase', emoji: '', ex: 'Marqué un gol en la segunda parte.', exZh: '我在下半场进了一个球。' },
        { es: 'Fue mi primer gol.', zh: '这是我的第一个进球。', type: 'phrase', emoji: '', ex: 'Fue mi primer gol con el equipo.', exZh: '这是我为球队进的第一个球。' },
        { es: 'Tuvimos muchas ocasiones.', zh: '我们有很多机会。', type: 'phrase', emoji: '', ex: 'Tuvimos muchas ocasiones de gol.', exZh: '我们有很多进球机会。' },
        { es: 'El portero hizo una gran parada.', zh: '门将做出了精彩扑救。', type: 'phrase', emoji: '', ex: 'El portero hizo una gran parada al final.', exZh: '门将在最后做出精彩扑救。' },
        { es: 'Fue un gol importante.', zh: '这是个重要的进球。', type: 'phrase', emoji: '', ex: 'Fue un gol importante para el equipo.', exZh: '这对球队是个重要的进球。' },
        { es: 'Asistí a mi compañero.', zh: '我助攻了队友。', type: 'phrase', emoji: '', ex: 'Asistí a mi compañero con un pase.', exZh: '我用传球助攻了队友。' },
        { es: 'Entré en la segunda parte.', zh: '我下半场登场。', type: 'phrase', emoji: '', ex: 'Entré en la segunda parte y cambié el juego.', exZh: '我下半场登场改变了比赛。' },
        { es: 'Dedico el gol a mi familia.', zh: '我把进球献给家人。', type: 'phrase', emoji: '', ex: 'Dedico el gol a mi familia y amigos.', exZh: '我把进球献给家人和朋友。' },
        { es: 'Rematé de cabeza.', zh: '我头球攻门。', type: 'phrase', emoji: '', ex: 'Rematé de cabeza en el área.', exZh: '我在禁区头球攻门。' },
        { es: 'Fallé un penalti.', zh: '我罚丢了一个点球。', type: 'phrase', emoji: '', ex: 'Fallé un penalti al principio.', exZh: '我一开始罚丢了一个点球。' },
        { es: 'El gol llegó tarde.', zh: '进球来得太晚。', type: 'phrase', emoji: '', ex: 'El gol llegó tarde y no bastó.', exZh: '进球来得太晚，不够了。' },
        { es: 'Cambié el partido.', zh: '我改变了比赛。', type: 'phrase', emoji: '', ex: 'Entré y cambié el partido.', exZh: '我上场改变了比赛。' }
      ] }
    ]
  },
  {
    id: 'I2', cat: 'interview', title: '赛后采访·进阶', subtitle: 'Más entrevistas',
    desc: '团队、未来与高频套话', icon: '访', color: '#8e44ad',
    lessons: [
      { id: 'I2-1', title: '谈团队', items: [
        { es: 'Somos un equipo unido.', zh: '我们是团结的球队。', type: 'phrase', emoji: '', ex: 'Somos un equipo unido dentro y fuera del campo.', exZh: '场内场外我们都是团结的球队。' },
        { es: 'El vestuario está conmigo.', zh: '更衣室支持我。', type: 'phrase', emoji: '', ex: 'El vestuario está conmigo en todo momento.', exZh: '更衣室一直支持我。' },
        { es: 'Tenemos confianza.', zh: '我们有信心。', type: 'phrase', emoji: '', ex: 'Tenemos confianza en nuestro trabajo.', exZh: '我们对自己的工作有信心。' },
        { es: 'Confiamos en el entrenador.', zh: '我们信任教练。', type: 'phrase', emoji: '', ex: 'Confiamos en el entrenador y su plan.', exZh: '我们信任教练和他的计划。' },
        { es: 'Todos aportan.', zh: '每个人都在贡献。', type: 'phrase', emoji: '', ex: 'Todos aportan algo al equipo.', exZh: '每个人都为球队做贡献。' },
        { es: 'El grupo es fuerte.', zh: '团队很强大。', type: 'phrase', emoji: '', ex: 'El grupo es fuerte y está unido.', exZh: '团队强大且团结。' },
        { es: 'Nos ayudamos mutuamente.', zh: '我们互相帮助。', type: 'phrase', emoji: '', ex: 'Nos ayudamos mutuamente en el campo.', exZh: '我们在场上互相帮助。' },
        { es: 'El capitán nos lidera.', zh: '队长带领我们。', type: 'phrase', emoji: '', ex: 'El capitán nos lidera con el ejemplo.', exZh: '队长以身作则带领我们。' },
        { es: 'Estamos juntos.', zh: '我们在一起。', type: 'phrase', emoji: '', ex: 'Estamos juntos en las buenas y en las malas.', exZh: '无论好坏我们都在一起。' },
        { es: 'Hay competencia sana.', zh: '有良性竞争。', type: 'phrase', emoji: '', ex: 'Hay competencia sana en el equipo.', exZh: '队里有良性竞争。' },
        { es: 'Es un grupo joven.', zh: '这是个年轻的团队。', type: 'phrase', emoji: '', ex: 'Es un grupo joven con mucha ilusión.', exZh: '这是个充满热情的年轻团队。' },
        { es: 'Nos entendemos bien.', zh: '我们默契很好。', type: 'phrase', emoji: '', ex: 'Nos entendemos bien dentro del campo.', exZh: '我们在场上默契很好。' }
      ] },
      { id: 'I2-2', title: '谈未来', items: [
        { es: 'Tenemos que seguir trabajando.', zh: '我们必须继续努力。', type: 'phrase', emoji: '', ex: 'Tenemos que seguir trabajando cada día.', exZh: '我们必须每天继续努力。' },
        { es: 'Vamos a preparar el próximo partido.', zh: '我们要准备下一场比赛。', type: 'phrase', emoji: '', ex: 'Vamos a preparar el próximo partido con calma.', exZh: '我们要从容准备下一场比赛。' },
        { es: 'Pensamos partido a partido.', zh: '我们一场一场来。', type: 'phrase', emoji: '', ex: 'Pensamos partido a partido, sin mirar más lejos.', exZh: '我们一场一场来，不想太远。' },
        { es: 'La temporada es larga.', zh: '赛季很漫长。', type: 'phrase', emoji: '', ex: 'La temporada es larga y hay que estar concentrados.', exZh: '赛季很长，必须保持专注。' },
        { es: 'Vamos a por todas.', zh: '我们要全力以赴。', type: 'phrase', emoji: '', ex: 'Vamos a por todas en lo que queda.', exZh: '剩下的比赛我们要全力以赴。' },
        { es: 'El objetivo es ganar.', zh: '目标是赢球。', type: 'phrase', emoji: '', ex: 'El objetivo es ganar todos los partidos.', exZh: '目标是赢下所有比赛。' },
        { es: 'Queremos clasificar.', zh: '我们想晋级。', type: 'phrase', emoji: '', ex: 'Queremos clasificar para la siguiente ronda.', exZh: '我们想晋级下一轮。' },
        { es: 'Cada partido es una final.', zh: '每场都是决赛。', type: 'phrase', emoji: '', ex: 'Para nosotros cada partido es una final.', exZh: '对我们来说每场都是决赛。' },
        { es: 'No nos relajamos.', zh: '我们不懈怠。', type: 'phrase', emoji: '', ex: 'No nos relajamos aunque ganemos.', exZh: '即使赢了我们也懈怠。' },
        { es: 'Seguimos soñando.', zh: '我们继续追梦。', type: 'phrase', emoji: '', ex: 'Seguimos soñando con el título.', exZh: '我们继续追逐冠军梦。' },
        { es: 'Hay que estar concentrados.', zh: '必须保持专注。', type: 'phrase', emoji: '', ex: 'Hay que estar concentrados los noventa minutos.', exZh: '九十分钟都必须保持专注。' },
        { es: 'Vamos a darlo todo.', zh: '我们要倾尽全力。', type: 'phrase', emoji: '', ex: 'Vamos a darlo todo en el próximo partido.', exZh: '下一场我们要倾尽全力。' }
      ] },
      { id: 'I2-3', title: '采访高频短句', items: [
        { es: 'Muchas gracias.', zh: '非常感谢。', type: 'phrase', emoji: '', ex: 'Muchas gracias a todos.', exZh: '非常感谢大家。' },
        { es: 'Gracias a los aficionados.', zh: '感谢球迷们。', type: 'phrase', emoji: '', ex: 'Gracias a los aficionados por su apoyo.', exZh: '感谢球迷们的支持。' },
        { es: 'Gracias por su apoyo.', zh: '谢谢你们的支持。', type: 'phrase', emoji: '', ex: 'Gracias por su apoyo en cada partido.', exZh: '谢谢你们每场比赛的支持。' },
        { es: 'Es un honor.', zh: '这是一种荣誉。', type: 'phrase', emoji: '', ex: 'Es un honor jugar en este club.', exZh: '在这个俱乐部踢球是一种荣誉。' },
        { es: 'Hasta la próxima.', zh: '下次再见。', type: 'phrase', emoji: '', ex: 'Hasta la próxima, gracias.', exZh: '下次见，谢谢。' },
        { es: 'Para mí es muy importante.', zh: '这对我很重要。', type: 'phrase', emoji: '', ex: 'Para mí es muy importante ganar.', exZh: '赢球对我很重要。' },
        { es: 'Es mi casa.', zh: '这是我的家。', type: 'phrase', emoji: '', ex: 'Este club es mi casa.', exZh: '这个俱乐部是我的家。' },
        { es: 'Me encanta este ambiente.', zh: '我喜欢这种氛围。', type: 'phrase', emoji: '', ex: 'Me encanta este ambiente en el estadio.', exZh: '我喜欢体育场的这种氛围。' },
        { es: 'Fue una alegría enorme.', zh: '这是巨大的喜悦。', type: 'phrase', emoji: '', ex: 'Fue una alegría enorme para todos.', exZh: '这对所有人都是巨大的喜悦。' },
        { es: 'No hay palabras.', zh: '无法用语言形容。', type: 'phrase', emoji: '', ex: 'No hay palabras para describirlo.', exZh: '无法用语言形容。' },
        { es: 'Seguimos adelante.', zh: '我们继续前进。', type: 'phrase', emoji: '', ex: 'Seguimos adelante con ilusión.', exZh: '我们满怀期待继续前进。' },
        { es: 'Fue un honor vestir esta camiseta.', zh: '穿上这件球衣是一种荣誉。', type: 'phrase', emoji: '', ex: 'Fue un honor vestir esta camiseta.', exZh: '穿上这件球衣是一种荣誉。' },
        { es: 'Doy las gracias al club.', zh: '我感谢俱乐部。', type: 'phrase', emoji: '', ex: 'Doy las gracias al club y a la afición.', exZh: '我感谢俱乐部和球迷。' },
        { es: 'El equipo está muy unido.', zh: '球队非常团结。', type: 'phrase', emoji: '', ex: 'El equipo está muy unido este año.', exZh: '球队今年非常团结。' },
        { es: 'Vamos a disfrutar.', zh: '我们要享受比赛。', type: 'phrase', emoji: '', ex: 'Vamos a disfrutar de este momento.', exZh: '我们要享受这一刻。' },
        { es: 'Es el mejor momento de mi carrera.', zh: '这是我职业生涯最好的时刻。', type: 'phrase', emoji: '', ex: 'Es el mejor momento de mi carrera deportiva.', exZh: '这是我运动生涯最好的时刻。' },
        { es: 'No esperaba jugar hoy.', zh: '没想到今天会上场。', type: 'phrase', emoji: '', ex: 'No esperaba jugar hoy y marqué.', exZh: '没想到今天上场还进了球。' },
        { es: 'El apoyo de la grada fue clave.', zh: '看台的支持是关键。', type: 'phrase', emoji: '', ex: 'El apoyo de la grada fue clave en el partido.', exZh: '看台的支持是这场比赛的关键。' }
      ] }
    ]
  },

  /* ==================== 球迷生活（全部足球场景）==================== */
  {
    id: 'D1', cat: 'daily', title: '酒吧看球', subtitle: 'En el bar',
    desc: '在酒吧和球迷一起看球、聊球的实用西语', icon: '吧', color: '#3b82c4',
    lessons: [
      { id: 'D1-1', title: '酒吧点单', items: [
        { es: 'el bar', zh: '酒吧', type: 'word', emoji: '', ex: 'Vamos al bar a ver el partido.', exZh: '我们去酒吧看比赛。' },
        { es: 'la pantalla', zh: '大屏幕', type: 'word', emoji: '', ex: 'El partido está en la pantalla grande.', exZh: '比赛在大屏幕上放着。' },
        { es: 'una cerveza', zh: '一杯啤酒', type: 'phrase', emoji: '', ex: 'Una cerveza bien fría, por favor.', exZh: '请来一杯冰啤酒。' },
        { es: 'la jarra', zh: '扎啤（大杯）', type: 'word', emoji: '', ex: 'Una jarra de cerveza para los dos.', exZh: '来一大扎啤酒。' },
        { es: 'la tapa', zh: '下酒小菜', type: 'word', emoji: '', ex: 'Una tapa de jamón, por favor.', exZh: '来一份火腿小吃。' },
        { es: 'el pincho', zh: '串串小食', type: 'word', emoji: '', ex: 'Los pinchos están buenísimos.', exZh: '这些小串特别好吃。' },
        { es: 'la ronda', zh: '一轮酒', type: 'word', emoji: '', ex: 'Invito a la primera ronda.', exZh: '第一轮我请。' },
        { es: 'invitar', zh: '请客', type: 'word', emoji: '', ex: 'Te invito a la cerveza.', exZh: '我请你喝啤酒。' },
        { es: 'brindar', zh: '干杯', type: 'word', emoji: '', ex: 'Brindamos por la victoria del Barça.', exZh: '我们为巴萨胜利干杯。' },
        { es: '¡Salud!', zh: '干杯！', type: 'phrase', emoji: '', ex: '¡Salud! Por la victoria.', exZh: '干杯！为胜利。' },
        { es: 'la cuenta', zh: '账单', type: 'word', emoji: '', ex: 'La cuenta, por favor.', exZh: '请结账。' },
        { es: 'el camarero', zh: '服务员', type: 'word', emoji: '', ex: 'El camarero pone el partido en la tele.', exZh: '服务员把比赛调出来。' }
      ] },
      { id: 'D1-2', title: '看球反应', items: [
        { es: '¡Vamos!', zh: '加油！冲啊！', type: 'phrase', emoji: '', ex: '¡Vamos, Madrid!', exZh: '冲啊，皇马！' },
        { es: '¡Qué golazo!', zh: '世界波！', type: 'phrase', emoji: '', ex: '¡Qué golazo de Bellingham!', exZh: '贝林厄姆这球太精彩了！' },
        { es: 'no me lo creo', zh: '我简直不敢相信', type: 'phrase', emoji: '', ex: 'No me lo creo, qué gol.', exZh: '我简直不敢相信，这球太神了。' },
        { es: 'qué pena', zh: '真遗憾', type: 'phrase', emoji: '', ex: 'Qué pena, perdimos.', exZh: '真遗憾，我们输了。' },
        { es: 'menudo fallo', zh: '天哪这失误', type: 'phrase', emoji: '', ex: 'Menudo fallo del portero.', exZh: '门将这失误太大了。' },
        { es: '¡Ole!', zh: '好啊！妙啊！', type: 'phrase', emoji: '', ex: '¡Ole! Eso es calidad.', exZh: '好啊！这才叫水平。', tip: '西班牙式喝彩' },
        { es: 'gritar', zh: '大喊', type: 'word', emoji: '', ex: 'Gritamos el gol todos juntos.', exZh: '我们一起喊进球。' },
        { es: 'animar', zh: '加油、助威', type: 'word', emoji: '', ex: 'Animamos al equipo desde el bar.', exZh: '我们在酒吧为球队助威。' },
        { es: 'el ambiente', zh: '气氛', type: 'word', emoji: '', ex: 'El ambiente en el bar es increíble.', exZh: '酒吧里的气氛太棒了。' },
        { es: 'de pie', zh: '站着', type: 'phrase', emoji: '', ex: 'Estamos de pie desde el pitido inicial.', exZh: '从开场哨起我们就站着。' },
        { es: 'la agonía', zh: '煎熬（读秒阶段）', type: 'word', emoji: '', ex: 'Fue una agonía hasta el final.', exZh: '直到最后都是煎熬。' }
      ] },
      { id: 'D1-3', title: '吧友聊球', items: [
        { es: '¿Quién juega hoy?', zh: '今天谁比赛？', type: 'phrase', emoji: '', ex: '¿Quién juega hoy, el Madrid o el Barça?', exZh: '今天谁比赛，皇马还是巴萨？' },
        { es: '¿A qué hora es el partido?', zh: '比赛几点开始？', type: 'phrase', emoji: '', ex: '¿A qué hora es el partido?', exZh: '比赛几点开始？' },
        { es: 'el favorito', zh: '夺冠热门', type: 'word', emoji: '', ex: 'El Atlético es el favorito.', exZh: '马竞是夺冠热门。' },
        { es: 'la previa', zh: '赛前前瞻', type: 'word', emoji: '', ex: 'Vemos la previa antes del partido.', exZh: '赛前我们看前瞻。' },
        { es: 'el pronóstico', zh: '预测', type: 'word', emoji: '', ex: 'Mi pronóstico es 2-1.', exZh: '我预测2比1。' },
        { es: 'apostar', zh: '打赌', type: 'word', emoji: '', ex: 'Apostamos una cerveza al resultado.', exZh: '我们拿一杯啤酒赌比分。' },
        { es: 'la retransmisión', zh: '转播', type: 'word', emoji: '', ex: 'La retransmisión empieza a las nueve.', exZh: '转播九点开始。' },
        { es: 'comentar', zh: '评论、聊', type: 'word', emoji: '', ex: 'Comentamos el partido con los amigos.', exZh: '我们和朋友聊比赛。' },
        { es: 'el debate', zh: '争论', type: 'word', emoji: '', ex: 'Hay un debate sobre el árbitro.', exZh: '大家在争论裁判。' },
        { es: 'la opinión', zh: '看法', type: 'word', emoji: '', ex: '¿Cuál es tu opinión?', exZh: '你怎么看？' },
        { es: '¡Qué partido!', zh: '这比赛真精彩！', type: 'phrase', emoji: '', ex: '¡Qué partido más emocionante!', exZh: '这比赛太刺激了！' }
      ] }
    ]
  },
  {
    id: 'D2', cat: 'daily', title: '球衣与球迷', subtitle: 'Camiseta y afición',
    desc: '买球衣、周边和球迷身份的实用西语', icon: '衣', color: '#4aa3c4',
    lessons: [
      { id: 'D2-1', title: '买球衣', items: [
        { es: 'la camiseta', zh: '球衣', type: 'word', emoji: '', ex: 'Quiero la camiseta del Barça.', exZh: '我想要巴萨球衣。' },
        { es: 'la talla', zh: '尺码', type: 'word', emoji: '', ex: '¿Qué talla quieres?', exZh: '你要什么尺码？' },
        { es: 'el número', zh: '号码', type: 'word', emoji: '', ex: '¿Qué número quieres en la espalda?', exZh: '背后要印几号？' },
        { es: 'el nombre', zh: '名字', type: 'word', emoji: '', ex: 'Quiero mi nombre en la camiseta.', exZh: '我想在球衣上印我的名字。' },
        { es: 'oficial', zh: '正版的、官方的', type: 'word', emoji: '', ex: 'Es una camiseta oficial.', exZh: '这是正版球衣。' },
        { es: 'la réplica', zh: '复刻版', type: 'word', emoji: '', ex: 'La réplica es más barata.', exZh: '复刻版更便宜。' },
        { es: 'probarse', zh: '试穿', type: 'word', emoji: '', ex: '¿Puedo probarme la camiseta?', exZh: '我可以试穿球衣吗？' },
        { es: 'quedar bien', zh: '合身', type: 'phrase', emoji: '', ex: 'Te queda muy bien.', exZh: '你穿很合身。' },
        { es: 'la manga', zh: '袖子', type: 'word', emoji: '', ex: 'La manga corta es para el verano.', exZh: '短袖是夏天穿的。' },
        { es: 'el cuello', zh: '领口', type: 'word', emoji: '', ex: 'El cuello es muy cómodo.', exZh: '领口很舒服。' },
        { es: 'el precio', zh: '价格', type: 'word', emoji: '', ex: '¿Cuál es el precio de la camiseta?', exZh: '这件球衣多少钱？' },
        { es: 'la tienda del club', zh: '俱乐部商店', type: 'phrase', emoji: '', ex: 'La tienda del club está en el Bernabéu.', exZh: '俱乐部商店在伯纳乌。' }
      ] },
      { id: 'D2-2', title: '围巾与纪念品', items: [
        { es: 'la bufanda', zh: '围巾', type: 'word', emoji: '', ex: 'Llevo la bufanda del Atlético.', exZh: '我戴着马竞围巾。' },
        { es: 'la bandera', zh: '旗帜', type: 'word', emoji: '', ex: 'La bandera está en la grada.', exZh: '旗帜在看台上。' },
        { es: 'el llavero', zh: '钥匙扣', type: 'word', emoji: '', ex: 'Compré un llavero del club.', exZh: '我买了个俱乐部钥匙扣。' },
        { es: 'el póster', zh: '海报', type: 'word', emoji: '', ex: 'Tengo un póster de Bellingham.', exZh: '我有张贝林厄姆的海报。' },
        { es: 'el recuerdo', zh: '纪念品', type: 'word', emoji: '', ex: 'Este recuerdo es del Bernabéu.', exZh: '这个纪念品来自伯纳乌。' },
        { es: 'el autógrafo', zh: '签名', type: 'word', emoji: '', ex: 'Conseguí un autógrafo de Modric.', exZh: '我拿到了莫德里奇的签名。' },
        { es: 'la foto', zh: '合影', type: 'word', emoji: '', ex: 'Nos hicimos una foto con la camiseta.', exZh: '我们穿着球衣合了影。' },
        { es: 'el escudo', zh: '队徽', type: 'word', emoji: '', ex: 'El escudo del club está en la camiseta.', exZh: '队徽印在球衣上。' },
        { es: 'la gorra', zh: '帽子', type: 'word', emoji: '', ex: 'La gorra con el escudo.', exZh: '带队徽的帽子。' },
        { es: 'el calendario', zh: '日历', type: 'word', emoji: '', ex: 'El calendario del equipo.', exZh: '球队日历。' }
      ] },
      { id: 'D2-3', title: '球迷身份', items: [
        { es: 'madridista', zh: '皇马球迷', type: 'word', emoji: '', ex: 'Soy madridista de nacimiento.', exZh: '我生来就是皇马球迷。' },
        { es: 'culé', zh: '巴萨球迷', type: 'word', emoji: '', ex: 'Mi amigo es culé, pero hoy ganamos nosotros.', exZh: '我朋友是巴萨球迷，但今天是我们赢。', tip: '西甲对头球迷的叫法' },
        { es: 'el hincha', zh: '铁杆球迷', type: 'word', emoji: '', ex: 'El hincha anima con todas sus fuerzas.', exZh: '铁杆球迷全力助威。' },
        { es: 'cantar', zh: '唱歌', type: 'word', emoji: '', ex: 'Cantamos el himno del club.', exZh: '我们唱俱乐部队歌。' },
        { es: 'el cántico', zh: '助威歌', type: 'word', emoji: '', ex: 'El cántico de la grada.', exZh: '看台上的助威歌。' },
        { es: 'la grada', zh: '看台', type: 'word', emoji: '', ex: 'La grada canta todo el partido.', exZh: '看台整场都在唱歌。' },
        { es: 'el abono', zh: '季票', type: 'word', emoji: '', ex: 'Tengo el abono del Barça.', exZh: '我有巴萨季票。' },
        { es: 'el socio', zh: '俱乐部会员', type: 'word', emoji: '', ex: 'Soy socio del club.', exZh: '我是俱乐部会员。' },
        { es: 'la localidad', zh: '座位区、看台票', type: 'word', emoji: '', ex: 'Compré una localidad en la curva.', exZh: '我买了曲线看台的票。' },
        { es: 'el carné', zh: '会员证', type: 'word', emoji: '', ex: 'El carné de socio.', exZh: '会员证。' },
        { es: 'la curva', zh: '曲线看台（死忠区）', type: 'word', emoji: '', ex: 'La curva del Bernabéu.', exZh: '伯纳乌的曲线看台。' },
        { es: 'el himno', zh: '队歌', type: 'word', emoji: '', ex: 'El himno del Barça.', exZh: '巴萨队歌。' },
        { es: 'la peña', zh: '球迷协会', type: 'word', emoji: '', ex: 'Mi peña se reúne en el bar.', exZh: '我的球迷协会在酒吧聚会。' }
      ] }
    ]
  },

  {
    id: 'D3', cat: 'daily', title: '球迷日常', subtitle: 'Día a día del hincha',
    desc: '约球、居家看球、社交聊球，都是足球', icon: '迷', color: '#2f9e5e',
    lessons: [
      { id: 'D3-1', title: '约球踢野球', items: [
        { es: '¿Jugamos el sábado?', zh: '周六踢球吗？', type: 'phrase', emoji: '', ex: '¿Jugamos el sábado con los amigos?', exZh: '周六和朋友踢球吗？' },
        { es: 'el partidillo', zh: '野球、小场比赛', type: 'word', emoji: '', ex: 'Hicimos un partidillo en el parque.', exZh: '我们在公园打了一场野球。' },
        { es: 'la cancha', zh: '球场（业余）', type: 'word', emoji: '', ex: 'Reservamos la cancha por dos horas.', exZh: '我们订了两小时场地。' },
        { es: 'reservar', zh: '预订', type: 'word', emoji: '', ex: 'Reservé la cancha para el sábado.', exZh: '我订了周六的场地。' },
        { es: 'apuntarse', zh: '报名加入', type: 'word', emoji: '', ex: 'Me apunté al partido.', exZh: '我报名参加了这场球。' },
        { es: 'hacer equipos', zh: '分队', type: 'phrase', emoji: '', ex: 'Hicimos equipos para jugar.', exZh: '我们分了队开踢。' },
        { es: 'el calentamiento', zh: '热身', type: 'word', emoji: '', ex: 'Antes del partido hicimos calentamiento.', exZh: '赛前我们做了热身。' },
        { es: 'sudar', zh: '出汗', type: 'word', emoji: '', ex: 'Sudé mucho en el partidillo.', exZh: '野球出了好多汗。' },
        { es: 'estar agotado', zh: '累坏了', type: 'phrase', emoji: '', ex: 'Estoy agotado después del partido.', exZh: '踢完球我累坏了。' },
        { es: 'quedar a las seis', zh: '约在六点', type: 'phrase', emoji: '', ex: 'Quedamos a las seis en la cancha.', exZh: '我们六点在球场见。' },
        { es: 'jugar de delantero', zh: '踢前锋', type: 'phrase', emoji: '', ex: 'Yo juego de delantero.', exZh: '我踢前锋。' },
        { es: 'la asistencia', zh: '助攻', type: 'word', emoji: '', ex: 'Arda dio la asistencia del gol.', exZh: '居莱尔送出了进球助攻。' }
      ] },
      { id: 'D3-2', title: '居家熬夜看球', items: [
        { es: 'ver en directo', zh: '看直播', type: 'phrase', emoji: '', ex: 'Vi el partido en directo.', exZh: '我看了比赛直播。' },
        { es: 'el partido de la noche', zh: '晚场比赛', type: 'phrase', emoji: '', ex: 'El partido de la noche empieza a las nueve.', exZh: '晚场九点开始。' },
        { es: 'el televisor', zh: '电视机', type: 'word', emoji: '', ex: 'Puse el partido en el televisor.', exZh: '我把比赛开在电视上。' },
        { es: 'el mando', zh: '遥控器', type: 'word', emoji: '', ex: 'Pásame el mando, por favor.', exZh: '把遥控器递给我。' },
        { es: 'pedir comida', zh: '点外卖', type: 'phrase', emoji: '', ex: 'Pedimos comida para ver el partido.', exZh: '我们点了外卖看比赛。' },
        { es: 'quedarse dormido', zh: '睡着了', type: 'phrase', emoji: '', ex: 'Me quedé dormido en el descanso.', exZh: '我中场休息时睡着了。' },
        { es: 'madrugar', zh: '早起', type: 'word', emoji: '', ex: 'Mañana tengo que madrugar para trabajar.', exZh: '明天我得早起上班。' },
        { es: 'el resumen', zh: '比赛集锦', type: 'word', emoji: '', ex: 'Vi el resumen del partido.', exZh: '我看了比赛集锦。' },
        { es: 'la repetición', zh: '重播', type: 'word', emoji: '', ex: 'La repetición del gol fue increíble.', exZh: '进球重播太精彩了。' },
        { es: 'con sueño', zh: '犯困', type: 'phrase', emoji: '', ex: 'Estoy con sueño por el partido de anoche.', exZh: '昨晚看球现在犯困。' },
        { es: 'la alarma', zh: '闹钟', type: 'word', emoji: '', ex: 'Puse la alarma para el partido.', exZh: '我设了闹钟看球。' }
      ] },
      { id: 'D3-3', title: '社交平台聊球', items: [
        { es: 'twittear', zh: '发推', type: 'word', emoji: '', ex: 'Twitteé mi opinión del partido.', exZh: '我发推说了对比赛的看法。' },
        { es: 'el tuit', zh: '推文', type: 'word', emoji: '', ex: 'Mi tuit sobre el gol fue viral.', exZh: '我关于那个进球的推文火了。' },
        { es: 'los comentarios', zh: '评论（区）', type: 'phrase', emoji: '', ex: 'Los comentarios están llenos de fanáticos.', exZh: '评论区全是球迷。' },
        { es: 'compartir', zh: '分享', type: 'word', emoji: '', ex: 'Compartí el vídeo del gol.', exZh: '我分享了进球视频。' },
        { es: 'dar me gusta', zh: '点赞', type: 'phrase', emoji: '', ex: 'Le di me gusta al tuit del club.', exZh: '我给俱乐部推文点了赞。' },
        { es: 'el seguidor', zh: '粉丝、关注者', type: 'word', emoji: '', ex: 'Soy seguidor del Madrid en redes.', exZh: '我在网上是皇马粉丝。' },
        { es: 'publicar', zh: '发布', type: 'word', emoji: '', ex: 'Publicaron la alineación.', exZh: '他们发布了首发阵容。' },
        { es: 'viral', zh: '刷屏的、爆火的', type: 'word', emoji: '', ex: 'El gol se hizo viral.', exZh: '那个进球刷屏了。' },
        { es: 'etiquetar', zh: '标记、@某人', type: 'word', emoji: '', ex: 'Etiqueté a mi amigo en el tuit.', exZh: '我在推文里@了我朋友。' },
        { es: 'el hashtag', zh: '话题标签', type: 'word', emoji: '', ex: 'Usé el hashtag #HalaMadrid.', exZh: '我用了话题标签 #HalaMadrid。' },
        { es: 'el perfil', zh: '主页、账号', type: 'word', emoji: '', ex: 'Sigo el perfil oficial del club.', exZh: '我关注了俱乐部官方主页。' }
      ] }
    ]
  },

  /* ==================== 语法句型 ==================== */
  {
    id: 'G1', cat: 'grammar', title: '语法基础', subtitle: 'Gramática básica',
    desc: 'ser/estar、代词与常用动词', icon: '语', color: '#6b6bb5',
    lessons: [
      { id: 'G1-1', title: 'ser 与 estar', items: [
        { es: 'Yo soy', zh: '我是（ser）', type: 'grammar', emoji: '', ex: 'Yo soy aficionado del equipo.', exZh: '我是球队球迷。', tip: 'ser 表示本质、身份' },
        { es: 'Tú eres', zh: '你是（ser）', type: 'grammar', emoji: '', ex: 'Tú eres jugador.', exZh: '你是球员。' },
        { es: 'Él es', zh: '他是（ser）', type: 'grammar', emoji: '', ex: 'Él es el capitán.', exZh: '他是队长。' },
        { es: 'Nosotros somos', zh: '我们是（ser）', type: 'grammar', emoji: '', ex: 'Nosotros somos un equipo.', exZh: '我们是一个团队。' },
        { es: 'Ellos son', zh: '他们是（ser）', type: 'grammar', emoji: '', ex: 'Ellos son campeones.', exZh: '他们是冠军。' },
        { es: 'Estoy cansado.', zh: '我累了。', type: 'grammar', emoji: '', ex: 'Estoy cansado después del partido.', exZh: '赛后我累了。', tip: 'estar 表示状态' },
        { es: 'Está en el campo.', zh: '他在球场上。', type: 'grammar', emoji: '', ex: 'El balón está en el campo.', exZh: '球在球场上。', tip: 'estar 表示位置' },
        { es: 'Es un gol.', zh: '这是个进球。', type: 'grammar', emoji: '', ex: 'Es un gol muy bonito.', exZh: '这是个漂亮的进球。' },
        { es: 'Somos un equipo.', zh: '我们是一个团队。', type: 'grammar', emoji: '', ex: 'Somos un equipo unido.', exZh: '我们是团结的团队。' },
        { es: '¿Eres jugador?', zh: '你是球员吗？', type: 'grammar', emoji: '', ex: '¿Eres jugador profesional?', exZh: '你是职业球员吗？' },
        { es: 'Es difícil.', zh: '这很难。', type: 'grammar', emoji: '', ex: 'El partido es difícil.', exZh: '这场比赛很难。' },
        { es: 'Estoy contento.', zh: '我很开心。', type: 'grammar', emoji: '', ex: 'Estoy contento con el resultado.', exZh: '我对结果很满意。' }
      ] },
      { id: 'G1-2', title: '代词与常用动词', items: [
        { es: 'Yo', zh: '我', type: 'grammar', emoji: '', ex: 'Yo juego al fútbol.', exZh: '我踢足球。' },
        { es: 'Tú', zh: '你', type: 'grammar', emoji: '', ex: 'Tú eres mi amigo.', exZh: '你是我的朋友。' },
        { es: 'Él / Ella', zh: '他 / 她', type: 'grammar', emoji: '', ex: 'Él es el delantero.', exZh: '他是前锋。' },
        { es: 'Nosotros', zh: '我们', type: 'grammar', emoji: '', ex: 'Nosotros ganamos.', exZh: '我们赢了。' },
        { es: 'Ellos', zh: '他们', type: 'grammar', emoji: '', ex: 'Ellos juegan bien.', exZh: '他们踢得好。' },
        { es: 'Tengo', zh: '我有（tener）', type: 'grammar', emoji: '', ex: 'Tengo un balón.', exZh: '我有一个球。' },
        { es: 'Quiero', zh: '我想要（querer）', type: 'grammar', emoji: '', ex: 'Quiero ver el partido.', exZh: '我想看比赛。' },
        { es: 'Puedo', zh: '我能（poder）', type: 'grammar', emoji: '', ex: 'Puedo jugar hoy.', exZh: '我今天能踢球。' },
        { es: 'Voy', zh: '我去（ir）', type: 'grammar', emoji: '', ex: 'Voy al estadio.', exZh: '我去体育场。' },
        { es: 'Juego', zh: '我踢（jugar）', type: 'grammar', emoji: '', ex: 'Juego al fútbol.', exZh: '我踢足球。', tip: 'jugar 的 e→ue 变化' },
        { es: 'Me gusta', zh: '我喜欢', type: 'grammar', emoji: '', ex: 'Me gusta el fútbol.', exZh: '我喜欢足球。', tip: '字面：它让我喜欢' },
        { es: 'Me encanta', zh: '我非常喜欢', type: 'grammar', emoji: '', ex: 'Me encanta este equipo.', exZh: '我非常喜欢这支球队。' }
      ] }
    ]
  },
  {
    id: 'G2', cat: 'grammar', title: '句型与疑问', subtitle: 'Frases y preguntas',
    desc: '常用句型、疑问词与否定', icon: '句', color: '#8a6b9e',
    lessons: [
      { id: 'G2-1', title: '常用句型', items: [
        { es: 'Quiero + 动词', zh: '我想……', type: 'grammar', emoji: '', ex: 'Quiero comer.', exZh: '我想吃饭。' },
        { es: 'Voy a + 动词', zh: '我要去……', type: 'grammar', emoji: '', ex: 'Voy a jugar.', exZh: '我要去踢球。' },
        { es: 'Tengo que + 动词', zh: '我必须……', type: 'grammar', emoji: '', ex: 'Tengo que trabajar.', exZh: '我必须工作。' },
        { es: 'Me gusta + 名词', zh: '我喜欢……', type: 'grammar', emoji: '', ex: 'Me gusta el café.', exZh: '我喜欢咖啡。' },
        { es: 'Hay + 名词', zh: '有……', type: 'grammar', emoji: '', ex: 'Hay un partido hoy.', exZh: '今天有比赛。' },
        { es: 'Es + 形容词', zh: '它是……的', type: 'grammar', emoji: '', ex: 'Es difícil.', exZh: '这很难。' },
        { es: 'Está + 地点', zh: '它在……', type: 'grammar', emoji: '', ex: 'Está en Madrid.', exZh: '它在马德里。' },
        { es: 'Muy + 形容词', zh: '很……', type: 'grammar', emoji: '', ex: 'Muy bueno.', exZh: '很好。' },
        { es: 'Mucho / Mucha', zh: '很多', type: 'grammar', emoji: '', ex: 'Mucho tiempo.', exZh: '很多时间。' },
        { es: 'Más / Menos', zh: '更多 / 更少', type: 'grammar', emoji: '', ex: 'Más goles.', exZh: '更多进球。' },
        { es: 'También', zh: '也', type: 'grammar', emoji: '', ex: 'Yo también.', exZh: '我也是。' },
        { es: 'Por favor', zh: '请', type: 'phrase', emoji: '', ex: 'Un café, por favor.', exZh: '请来一杯咖啡。' }
      ] },
      { id: 'G2-2', title: '疑问词与否定', items: [
        { es: '¿Qué?', zh: '什么？', type: 'grammar', emoji: '', ex: '¿Qué es esto?', exZh: '这是什么？' },
        { es: '¿Quién?', zh: '谁？', type: 'grammar', emoji: '', ex: '¿Quién marcó el gol?', exZh: '谁进了球？' },
        { es: '¿Dónde?', zh: '在哪里？', type: 'grammar', emoji: '', ex: '¿Dónde está el estadio?', exZh: '体育场在哪？' },
        { es: '¿Cuándo?', zh: '什么时候？', type: 'grammar', emoji: '', ex: '¿Cuándo es el partido?', exZh: '比赛什么时候？' },
        { es: '¿Por qué?', zh: '为什么？', type: 'grammar', emoji: '', ex: '¿Por qué ganaron?', exZh: '他们为什么赢了？' },
        { es: '¿Cómo?', zh: '怎么样？', type: 'grammar', emoji: '', ex: '¿Cómo jugó el equipo?', exZh: '球队踢得怎么样？' },
        { es: '¿Cuánto?', zh: '多少？', type: 'grammar', emoji: '', ex: '¿Cuánto cuesta?', exZh: '多少钱？' },
        { es: 'Sí / No', zh: '是 / 不是', type: 'grammar', emoji: '', ex: 'Sí, ganamos.', exZh: '是的，我们赢了。' },
        { es: 'No + 动词', zh: '不……', type: 'grammar', emoji: '', ex: 'No entiendo.', exZh: '我不明白。' },
        { es: 'Nunca', zh: '从不', type: 'grammar', emoji: '', ex: 'Nunca pierdo un partido en casa.', exZh: '我从不错过主场比赛。' },
        { es: 'Siempre', zh: '总是', type: 'grammar', emoji: '', ex: 'Siempre animo al equipo.', exZh: '我总是为球队加油。' },
        { es: 'Tampoco', zh: '也不', type: 'grammar', emoji: '', ex: 'Yo tampoco.', exZh: '我也不。' }
      ] }
    ]
  },

  /* ===== 语篇高频词专项（按171篇真实语篇词频编排，与语料打通） ===== */
  {
    id: 'HF', cat: 'football', title: '语篇高频词', subtitle: 'Palabras frecuentes',
    desc: '按真实语篇词频编排的高频词，学完就能在文章里认出来', icon: '频', color: '#c0392b',
    lessons: [
      {
        id: "HF-1",
        title: "\u8bed\u7bc7\u9ad8\u9891\u8bcd 1",
        items: [
          {"es": "con", "zh": "和；带着；用", "type": "word", "emoji": "", "ex": "Jugó con el Balón y marcó.", "exZh": "他带着球踢并进了球。", "tip": "语篇高频词"},
          {"es": "por", "zh": "因为；为了；被", "type": "word", "emoji": "", "ex": "Gracias por tu ayuda.", "exZh": "谢谢你的帮助。", "tip": "语篇高频词"},
          {"es": "para", "zh": "为了；对于", "type": "word", "emoji": "", "ex": "Es clave para el equipo.", "exZh": "这对球队很关键。", "tip": "语篇高频词"},
          {"es": "más", "zh": "更；最多；另外", "type": "word", "emoji": "", "ex": "Es uno de los derbis más pasionales.", "exZh": "这是最富激情的德比之一。", "tip": "语篇高频词"},
          {"es": "muy", "zh": "非常", "type": "word", "emoji": "", "ex": "Algo muy extraño ocurría.", "exZh": "发生了非常奇怪的事。", "tip": "语篇高频词"},
          {"es": "pero", "zh": "但是", "type": "word", "emoji": "", "ex": "Había más silencio de lo habitual, pero siguen.", "exZh": "比平时更安静，但他们仍在继续。", "tip": "语篇高频词"},
          {"es": "tras", "zh": "在……之后", "type": "word", "emoji": "", "ex": "Tras el empate, llegó la victoria.", "exZh": "平局之后，迎来了胜利。", "tip": "语篇高频词"},
          {"es": "club", "zh": "俱乐部", "type": "word", "emoji": "", "ex": "Jugó en el club colchonero.", "exZh": "他曾效力于马竞俱乐部。", "tip": "语篇高频词"},
          {"es": "dos", "zh": "二；两个", "type": "word", "emoji": "", "ex": "Marcó dos goles decisivos.", "exZh": "他打进两个决定性的球。", "tip": "语篇高频词"},
          {"es": "después", "zh": "之后；后来", "type": "word", "emoji": "", "ex": "No ganó antes, pero después ganó cuatro.", "exZh": "之前没赢，之后赢了四场。", "tip": "语篇高频词"},
          {"es": "nuestro", "zh": "我们的", "type": "word", "emoji": "", "ex": "Nos ayudó delante de nuestro banquillo.", "exZh": "他在我们的替补席前帮了我们。", "tip": "语篇高频词"},
          {"es": "gran", "zh": "伟大的；重大的", "type": "word", "emoji": "", "ex": "Llegó una nueva edición del Gran Derbi.", "exZh": "新一届大德比到来了。", "tip": "语篇高频词"},
          {"es": "todo", "zh": "所有的；全部", "type": "word", "emoji": "", "ex": "Puede moverse por todo el frente.", "exZh": "他可以在整条前场移动。", "tip": "语篇高频词"},
          {"es": "minutos", "zh": "分钟（复数）", "type": "word", "emoji": "", "ex": "Empujado durante los 90 minutos.", "exZh": "在这90分钟里一直在推动。", "tip": "语篇高频词"},
          {"es": "primera", "zh": "第一（阴性）", "type": "word", "emoji": "", "ex": "En la primera vuelta empataron.", "exZh": "上半程他们打平了。", "tip": "语篇高频词"},
          {"es": "desde", "zh": "从；自从", "type": "word", "emoji": "", "ex": "Desde su campo recupera el balón.", "exZh": "从本方半场他夺回球。", "tip": "语篇高频词"},
          {"es": "partidos", "zh": "比赛（复数）", "type": "word", "emoji": "", "ex": "Hay partidos muy emocionantes.", "exZh": "有些比赛非常激动人心。", "tip": "语篇高频词"},
          {"es": "ante", "zh": "在……面前；对阵", "type": "word", "emoji": "", "ex": "Se presentó ante los Juzgados.", "exZh": "他出庭面对法院。", "tip": "语篇高频词"},
          {"es": "goles", "zh": "进球（复数）", "type": "word", "emoji": "", "ex": "Sus dos goles fueron decisivos.", "exZh": "他的两个进球很关键。", "tip": "语篇高频词"},
          {"es": "mejor", "zh": "更好的；最好", "type": "word", "emoji": "", "ex": "Vuelven a disfrutar del mejor Griezmann.", "exZh": "他们重新享受到最好的格列兹曼。", "tip": "语篇高频词"},
          {"es": "jugadores", "zh": "球员（复数）", "type": "word", "emoji": "", "ex": "¿Cuáles son sus jugadores clave?", "exZh": "谁是他们的关键球员？", "tip": "语篇高频词"},
          {"es": "porque", "zh": "因为", "type": "word", "emoji": "", "ex": "Lo hizo porque quería ganar.", "exZh": "他这么做是因为想赢。", "tip": "语篇高频词"},
          {"es": "parte", "zh": "部分；方面", "type": "word", "emoji": "", "ex": "Por su parte, Pantic habló del partido.", "exZh": "另一方面，潘蒂奇谈了比赛。", "tip": "语篇高频词"},
          {"es": "primer", "zh": "第一（阳性）", "type": "word", "emoji": "", "ex": "El primer duelo sevillano.", "exZh": "首场塞维利亚德比。", "tip": "语篇高频词"},
          {"es": "jornada", "zh": "比赛轮次", "type": "word", "emoji": "", "ex": "Llegará en la jornada 13.", "exZh": "将在第13轮到来。", "tip": "语篇高频词"},
          {"es": "contra", "zh": "对阵；反对", "type": "word", "emoji": "", "ex": "Equipos con menos acciones en contra.", "exZh": "被对手进攻更少的球队。", "tip": "语篇高频词"},
          {"es": "mucho", "zh": "很多；非常", "type": "word", "emoji": "", "ex": "He disfrutado mucho.", "exZh": "我非常享受。", "tip": "语篇高频词"},
          {"es": "tres", "zh": "三；三个", "type": "word", "emoji": "", "ex": "Sumó tres goles en noviembre.", "exZh": "十一月他打进三球。", "tip": "语篇高频词"},
          {"es": "todos", "zh": "所有的；大家", "type": "word", "emoji": "", "ex": "Todos vivirán días inolvidables.", "exZh": "大家都会度过难忘的日子。", "tip": "语篇高频词"},
          {"es": "copa", "zh": "杯赛；奖杯", "type": "word", "emoji": "", "ex": "Ganaron una Copa del Rey.", "exZh": "他们赢得一次国王杯。", "tip": "语篇高频词"}
        ]
      },
      {
        id: "HF-2",
        title: "\u8bed\u7bc7\u9ad8\u9891\u8bcd 2",
        items: [
          {"es": "llegó", "zh": "到达；来了（过去）", "type": "word", "emoji": "", "ex": "El sábado llegó el momento esperado.", "exZh": "周六期待的时刻到来了。", "tip": "语篇高频词"},
          {"es": "fútbol", "zh": "足球", "type": "word", "emoji": "", "ex": "La historia del fútbol.", "exZh": "足球的历史。", "tip": "语篇高频词"},
          {"es": "tenemos", "zh": "我们有", "type": "word", "emoji": "", "ex": "Tenemos toda la información.", "exZh": "我们有全部信息。", "tip": "语篇高频词"},
          {"es": "mundo", "zh": "世界", "type": "word", "emoji": "", "ex": "Pocos escudos en el mundo.", "exZh": "世界上很少有队徽。", "tip": "语篇高频词"},
          {"es": "historia", "zh": "历史；故事", "type": "word", "emoji": "", "ex": "Un repaso por la historia del partido.", "exZh": "回顾这场比赛的历史。", "tip": "语篇高频词"},
          {"es": "bien", "zh": "好；好地", "type": "word", "emoji": "", "ex": "Ambos equipos llegan bien.", "exZh": "两支球队状态都很好。", "tip": "语篇高频词"},
          {"es": "hasta", "zh": "直到；甚至", "type": "word", "emoji": "", "ex": "Hasta el 8 de enero.", "exZh": "直到1月8日。", "tip": "语篇高频词"},
          {"es": "uno", "zh": "一；一个", "type": "word", "emoji": "", "ex": "Es uno de los derbis más pasionales.", "exZh": "这是最富激情的德比之一。", "tip": "语篇高频词"},
          {"es": "victoria", "zh": "胜利", "type": "word", "emoji": "", "ex": "Necesitan la victoria.", "exZh": "他们需要一场胜利。", "tip": "语篇高频词"},
          {"es": "segunda", "zh": "第二（阴性）", "type": "word", "emoji": "", "ex": "La segunda vuelta de la temporada.", "exZh": "赛季下半程。", "tip": "语篇高频词"},
          {"es": "entre", "zh": "在……之间", "type": "word", "emoji": "", "ex": "Los duelos entre equipos de la ciudad.", "exZh": "同城球队之间的对决。", "tip": "语篇高频词"},
          {"es": "disparo", "zh": "射门", "type": "word", "emoji": "", "ex": "Un disparo espectacular.", "exZh": "一脚精彩的射门。", "tip": "语篇高频词"},
          {"es": "hacer", "zh": "做；进行", "type": "word", "emoji": "", "ex": "Hay que hacerlo bien.", "exZh": "必须把它做好。", "tip": "语篇高频词"},
          {"es": "día", "zh": "日；天", "type": "word", "emoji": "", "ex": "El próximo 21 de mayo.", "exZh": "就在5月21日。", "tip": "语篇高频词"},
          {"es": "mundial", "zh": "世界杯；世界的", "type": "word", "emoji": "", "ex": "Se detuvo por el Mundial.", "exZh": "因世界杯而停摆。", "tip": "语篇高频词"},
          {"es": "segundo", "zh": "第二（阳性）", "type": "word", "emoji": "", "ex": "El segundo equipo de la competición.", "exZh": "联赛的第二支球队。", "tip": "语篇高频词"},
          {"es": "antes", "zh": "在……之前；以前", "type": "word", "emoji": "", "ex": "Antes del parón no ganaban.", "exZh": "休赛前他们没赢。", "tip": "语篇高频词"},
          {"es": "está", "zh": "是；在（现在）", "type": "word", "emoji": "", "ex": "El estadio está lleno.", "exZh": "球场坐满了人。", "tip": "语篇高频词"},
          {"es": "aquí", "zh": "这里", "type": "word", "emoji": "", "ex": "Se vive aquí, en la capital.", "exZh": "就在这里，在首都。", "tip": "语篇高频词"},
          {"es": "estar", "zh": "是；在（动词原形）", "type": "word", "emoji": "", "ex": "Quiere estar en el equipo.", "exZh": "他想待在球队里。", "tip": "语篇高频词"},
          {"es": "cuatro", "zh": "四；四个", "type": "word", "emoji": "", "ex": "Ha ganado los cuatro partidos.", "exZh": "他赢了那四场比赛。", "tip": "语篇高频词"},
          {"es": "sobre", "zh": "关于；在……上方", "type": "word", "emoji": "", "ex": "Un informe sobre el partido.", "exZh": "一份关于比赛的报告。", "tip": "语篇高频词"},
          {"es": "años", "zh": "年（复数）", "type": "word", "emoji": "", "ex": "Llevan siete u ocho años.", "exZh": "已经七八年了。", "tip": "语篇高频词"},
          {"es": "ciudad", "zh": "城市", "type": "word", "emoji": "", "ex": "Equipos de la misma ciudad.", "exZh": "同一城市的球队。", "tip": "语篇高频词"},
          {"es": "supercopa", "zh": "超级杯", "type": "word", "emoji": "", "ex": "Ganaron una Supercopa de Europa.", "exZh": "他们赢得一次欧洲超级杯。", "tip": "语篇高频词"},
          {"es": "jugada", "zh": "进攻配合；一招", "type": "word", "emoji": "", "ex": "Tras una gran jugada.", "exZh": "经过一次精彩的配合。", "tip": "语篇高频词"},
          {"es": "sin", "zh": "没有；不带", "type": "word", "emoji": "", "ex": "Sin victorias en casa.", "exZh": "主场没有胜利。", "tip": "语篇高频词"},
          {"es": "año", "zh": "年", "type": "word", "emoji": "", "ex": "El partido más esperado del año.", "exZh": "本年度最受期待的比赛。", "tip": "语篇高频词"},
          {"es": "mitad", "zh": "半场；一半", "type": "word", "emoji": "", "ex": "En la segunda mitad.", "exZh": "在下半场。", "tip": "语篇高频词"},
          {"es": "poco", "zh": "少；一点", "type": "word", "emoji": "", "ex": "Por poco lo aprovecharon.", "exZh": "差一点他们就利用了。", "tip": "语篇高频词"}
        ]
      },
      {
        id: "HF-3",
        title: "\u8bed\u7bc7\u9ad8\u9891\u8bcd 3",
        items: [
          {"es": "equipos", "zh": "球队（复数）", "type": "word", "emoji": "", "ex": "Los dos únicos equipos.", "exZh": "仅有的两支球队。", "tip": "语篇高频词"},
          {"es": "además", "zh": "此外", "type": "word", "emoji": "", "ex": "Además, es el mejor equipo.", "exZh": "此外，它是最好的球队。", "tip": "语篇高频词"},
          {"es": "competición", "zh": "比赛；联赛", "type": "word", "emoji": "", "ex": "El segundo equipo de la competición.", "exZh": "联赛第二的球队。", "tip": "语篇高频词"},
          {"es": "tanto", "zh": "这么；那么；进球", "type": "word", "emoji": "", "ex": "Mientras tanto, su compañero habló.", "exZh": "与此同时，他的队友发了言。", "tip": "语篇高频词"},
          {"es": "hizo", "zh": "做了（过去）", "type": "word", "emoji": "", "ex": "Mbappé hizo el 3-0.", "exZh": "姆巴佩打进3比0。", "tip": "语篇高频词"},
          {"es": "frente", "zh": "前面；前线", "type": "word", "emoji": "", "ex": "Por todo el frente del ataque.", "exZh": "在整条进攻前线。", "tip": "语篇高频词"},
          {"es": "nuevo", "zh": "新的", "type": "word", "emoji": "", "ex": "Las primeras semanas del nuevo año.", "exZh": "新年的头几周。", "tip": "语篇高频词"},
          {"es": "durante", "zh": "在……期间", "type": "word", "emoji": "", "ex": "Durante cuatro días.", "exZh": "在四天期间。", "tip": "语篇高频词"},
          {"es": "poder", "zh": "能够；力量", "type": "word", "emoji": "", "ex": "No podía creerlo.", "exZh": "他简直不敢相信。", "tip": "语篇高频词"},
          {"es": "nada", "zh": "没有什么", "type": "word", "emoji": "", "ex": "No hay que tirar nada.", "exZh": "什么都不该扔掉。", "tip": "语篇高频词"},
          {"es": "hecho", "zh": "事实；做好的", "type": "word", "emoji": "", "ex": "Está hecho un crack.", "exZh": "他真是个天才。", "tip": "语篇高频词"},
          {"es": "hora", "zh": "小时；时间", "type": "word", "emoji": "", "ex": "A partir de las 21:00 horas.", "exZh": "从21点开始。", "tip": "语篇高频词"},
          {"es": "gracias", "zh": "谢谢", "type": "word", "emoji": "", "ex": "Quiero dar las gracias a la afición.", "exZh": "我要感谢球迷。", "tip": "语篇高频词"},
          {"es": "momento", "zh": "时刻", "type": "word", "emoji": "", "ex": "El momento más esperado.", "exZh": "最受期待的时刻。", "tip": "语篇高频词"},
          {"es": "estamos", "zh": "我们（现在）在/是", "type": "word", "emoji": "", "ex": "Estamos dolidos.", "exZh": "我们很痛心。", "tip": "语篇高频词"},
          {"es": "pudo", "zh": "能够（过去）", "type": "word", "emoji": "", "ex": "El portero pudo evitarlo.", "exZh": "门将本可以阻止它。", "tip": "语篇高频词"},
          {"es": "tiene", "zh": "有（他/她）", "type": "word", "emoji": "", "ex": "Tiene las ideas claras.", "exZh": "他思路很清晰。", "tip": "语篇高频词"},
          {"es": "así", "zh": "这样；如此", "type": "word", "emoji": "", "ex": "No es así.", "exZh": "不是这样。", "tip": "语篇高频词"},
          {"es": "dentro", "zh": "在里面", "type": "word", "emoji": "", "ex": "Dentro del área.", "exZh": "在禁区内。", "tip": "语篇高频词"},
          {"es": "cosas", "zh": "事情（复数）", "type": "word", "emoji": "", "ex": "Actividades de todo tipo de cosas.", "exZh": "各种事情的活动。", "tip": "语篇高频词"},
          {"es": "dar", "zh": "给", "type": "word", "emoji": "", "ex": "Dar las gracias.", "exZh": "表示感谢。", "tip": "语篇高频词"},
          {"es": "remate", "zh": "射门", "type": "word", "emoji": "", "ex": "Necesita menos remates para anotar.", "exZh": "他进球所需射门更少。", "tip": "语篇高频词"},
          {"es": "cada", "zh": "每；每个", "type": "word", "emoji": "", "ex": "Anota cada 4,7 remates.", "exZh": "平均每4.7次射门进一球。", "tip": "语篇高频词"},
          {"es": "conjunto", "zh": "全队；整体", "type": "word", "emoji": "", "ex": "Un proyecto conjunto.", "exZh": "一个共同的项目。", "tip": "语篇高频词"},
          {"es": "importante", "zh": "重要的", "type": "word", "emoji": "", "ex": "Aprender siempre es importante.", "exZh": "学习总是重要的。", "tip": "语篇高频词"},
          {"es": "ahora", "zh": "现在", "type": "word", "emoji": "", "ex": "Ahora lleva cuatro victorias.", "exZh": "现在他已取得四连胜。", "tip": "语篇高频词"},
          {"es": "jugar", "zh": "踢；玩（动词原形）", "type": "word", "emoji": "", "ex": "Le gusta jugar de delantero.", "exZh": "他喜欢踢前锋。", "tip": "语篇高频词"},
          {"es": "volvió", "zh": "回来（过去）", "type": "word", "emoji": "", "ex": "El portero volvió a ser protagonista.", "exZh": "门将再次成为主角。", "tip": "语篇高频词"},
          {"es": "espectacular", "zh": "精彩的", "type": "word", "emoji": "", "ex": "Un espectacular disparo.", "exZh": "一脚精彩的射门。", "tip": "语篇高频词"},
          {"es": "feliz", "zh": "快乐的", "type": "word", "emoji": "", "ex": "Se siente feliz.", "exZh": "他感到快乐。", "tip": "语篇高频词"}
        ]
      },
      {
        id: "HF-4",
        title: "\u8bed\u7bc7\u9ad8\u9891\u8bcd 4",
        items: [
          {"es": "títulos", "zh": "冠军；头衔（复数）", "type": "word", "emoji": "", "ex": "Ganó varios títulos.", "exZh": "他赢得多个冠军。", "tip": "语篇高频词"},
          {"es": "presidente", "zh": "主席；总统", "type": "word", "emoji": "", "ex": "El presidente del club.", "exZh": "俱乐部主席。", "tip": "语篇高频词"},
          {"es": "pasado", "zh": "过去的；上周的", "type": "word", "emoji": "", "ex": "Este pasado domingo.", "exZh": "刚过去的周日。", "tip": "语篇高频词"},
          {"es": "rival", "zh": "对手", "type": "word", "emoji": "", "ex": "Derrotar a su máximo rival.", "exZh": "击败最大对手。", "tip": "语篇高频词"},
          {"es": "ocasiones", "zh": "机会（复数）", "type": "word", "emoji": "", "ex": "Ocasiones desaprovechadas.", "exZh": "错失的机会。", "tip": "语篇高频词"},
          {"es": "tener", "zh": "有（动词原形）", "type": "word", "emoji": "", "ex": "Debemos tener espíritu de revancha.", "exZh": "我们必须有报复的精神。", "tip": "语篇高频词"},
          {"es": "hoy", "zh": "今天", "type": "word", "emoji": "", "ex": "Los hechos ocurridos hoy.", "exZh": "今天发生的事情。", "tip": "语篇高频词"},
          {"es": "días", "zh": "天；日子（复数）", "type": "word", "emoji": "", "ex": "Varios días cerca del equipo.", "exZh": "和球队在一起的几天。", "tip": "语篇高频词"},
          {"es": "técnico", "zh": "教练；技术的", "type": "word", "emoji": "", "ex": "El cuerpo técnico.", "exZh": "教练组。", "tip": "语篇高频词"},
          {"es": "tiempo", "zh": "时间", "type": "word", "emoji": "", "ex": "Habrá tiempo para más.", "exZh": "还会有时间做更多。", "tip": "语篇高频词"},
          {"es": "prensa", "zh": "新闻界；媒体", "type": "word", "emoji": "", "ex": "La sala de prensa.", "exZh": "新闻发布厅。", "tip": "语篇高频词"},
          {"es": "tenido", "zh": "有过（过去分词）", "type": "word", "emoji": "", "ex": "Ha tenido el privilegio.", "exZh": "他曾有这个荣幸。", "tip": "语篇高频词"},
          {"es": "otro", "zh": "另一个", "type": "word", "emoji": "", "ex": "Otro jugador.", "exZh": "另一名球员。", "tip": "语篇高频词"},
          {"es": "disputará", "zh": "将进行（比赛）", "type": "word", "emoji": "", "ex": "Se disputará el derbi.", "exZh": "德比将进行。", "tip": "语篇高频词"},
          {"es": "primero", "zh": "第一", "type": "word", "emoji": "", "ex": "El primero en hablar.", "exZh": "第一个发言的人。", "tip": "语篇高频词"},
          {"es": "vez", "zh": "次；回", "type": "word", "emoji": "", "ex": "Por primera vez.", "exZh": "第一次。", "tip": "语篇高频词"},
          {"es": "último", "zh": "最后的；最近的", "type": "word", "emoji": "", "ex": "El último episodio.", "exZh": "最后一期。", "tip": "语篇高频词"},
          {"es": "vuelta", "zh": "回合；回归", "type": "word", "emoji": "", "ex": "La segunda vuelta.", "exZh": "下半程；第二轮。", "tip": "语篇高频词"},
          {"es": "madridistas", "zh": "皇马球迷", "type": "word", "emoji": "", "ex": "Los madridistas celebraron.", "exZh": "皇马球迷们庆祝了。", "tip": "语篇高频词"},
          {"es": "muchas", "zh": "很多（阴性复数）", "type": "word", "emoji": "", "ex": "Muchas gracias.", "exZh": "非常感谢。", "tip": "语篇高频词"},
          {"es": "eso", "zh": "那；那个", "type": "word", "emoji": "", "ex": "Todo eso ha cambiado.", "exZh": "这一切都变了。", "tip": "语篇高频词"},
          {"es": "será", "zh": "将是", "type": "word", "emoji": "", "ex": "Será su nuevo entrenador.", "exZh": "他将成为新任教练。", "tip": "语篇高频词"},
          {"es": "mañana", "zh": "明天", "type": "word", "emoji": "", "ex": "Pensamos en mañana.", "exZh": "我们着眼于明天。", "tip": "语篇高频词"},
          {"es": "futbolistas", "zh": "球员们", "type": "word", "emoji": "", "ex": "Los futbolistas del equipo.", "exZh": "队里的球员们。", "tip": "语篇高频词"},
          {"es": "queremos", "zh": "我们想要", "type": "word", "emoji": "", "ex": "Queremos ganar.", "exZh": "我们想要赢。", "tip": "语篇高频词"},
          {"es": "triunfo", "zh": "胜利；成功", "type": "word", "emoji": "", "ex": "Un gran triunfo.", "exZh": "一场大胜。", "tip": "语篇高频词"},
          {"es": "marcó", "zh": "进球了；标记了", "type": "word", "emoji": "", "ex": "Marcó el 2-0.", "exZh": "他打进2比0。", "tip": "语篇高频词"},
          {"es": "clave", "zh": "关键的", "type": "word", "emoji": "", "ex": "Un jugador clave.", "exZh": "一名关键球员。", "tip": "语篇高频词"},
          {"es": "casa", "zh": "家；主场", "type": "word", "emoji": "", "ex": "No ganaban en casa.", "exZh": "他们在主场没赢。", "tip": "语篇高频词"},
          {"es": "doblete", "zh": "梅开二度", "type": "word", "emoji": "", "ex": "Consiguió un doblete.", "exZh": "他梅开二度。", "tip": "语篇高频词"}
        ]
      },
      {
        id: "HF-5",
        title: "\u8bed\u7bc7\u9ad8\u9891\u8bcd 5",
        items: [
          {"es": "trabajo", "zh": "工作", "type": "word", "emoji": "", "ex": "Hay que seguir trabajando.", "exZh": "必须继续努力工作。", "tip": "语篇高频词"},
          {"es": "solo", "zh": "只；仅仅", "type": "word", "emoji": "", "ex": "No es solo fútbol.", "exZh": "这不只是足球。", "tip": "语篇高频词"},
          {"es": "paso", "zh": "步骤；传球", "type": "word", "emoji": "", "ex": "Paso a paso.", "exZh": "一步一步。", "tip": "语篇高频词"},
          {"es": "especial", "zh": "特别的", "type": "word", "emoji": "", "ex": "Un partido especial.", "exZh": "一场特别的比赛。", "tip": "语篇高频词"},
          {"es": "cerca", "zh": "接近；附近", "type": "word", "emoji": "", "ex": "Está cerca del área.", "exZh": "他接近禁区。", "tip": "语篇高频词"},
          {"es": "máximo", "zh": "最大的；最高", "type": "word", "emoji": "", "ex": "Su máximo rival.", "exZh": "他最大的对手。", "tip": "语篇高频词"},
          {"es": "tuvo", "zh": "有（过去）", "type": "word", "emoji": "", "ex": "Tuvo una gran ocasión.", "exZh": "他有一次好机会。", "tip": "语篇高频词"},
          {"es": "nivel", "zh": "水平", "type": "word", "emoji": "", "ex": "Vuelve a su mejor nivel.", "exZh": "他重回最佳水平。", "tip": "语篇高频词"},
          {"es": "defensas", "zh": "后卫（复数）", "type": "word", "emoji": "", "ex": "Las defensas del equipo.", "exZh": "球队的后卫们。", "tip": "语篇高频词"},
          {"es": "distancias", "zh": "距离（复数）", "type": "word", "emoji": "", "ex": "Acortar distancias.", "exZh": "缩小差距。", "tip": "语篇高频词"},
          {"es": "menos", "zh": "更少；减", "type": "word", "emoji": "", "ex": "Menos remates.", "exZh": "更少的射门。", "tip": "语篇高频词"},
          {"es": "plantilla", "zh": "阵容", "type": "word", "emoji": "", "ex": "La plantilla del equipo.", "exZh": "球队阵容。", "tip": "语篇高频词"},
          {"es": "haber", "zh": "有（动词原形）", "type": "word", "emoji": "", "ex": "Puede haber sorpresas.", "exZh": "可能会有惊喜。", "tip": "语篇高频词"},
          {"es": "clubes", "zh": "俱乐部（复数）", "type": "word", "emoji": "", "ex": "16 clubes de LALIGA.", "exZh": "16家西甲俱乐部。", "tip": "语篇高频词"},
          {"es": "última", "zh": "最后的（阴性）", "type": "word", "emoji": "", "ex": "La última edición.", "exZh": "最后一届。", "tip": "语篇高频词"},
          {"es": "sala", "zh": "厅；室", "type": "word", "emoji": "", "ex": "La sala de prensa.", "exZh": "新闻厅。", "tip": "语篇高频词"},
          {"es": "ver", "zh": "看", "type": "word", "emoji": "", "ex": "Yo veo un jugador.", "exZh": "我看到一名球员。", "tip": "语篇高频词"},
          {"es": "finales", "zh": "决赛；最后的", "type": "word", "emoji": "", "ex": "Las finales de la Champions.", "exZh": "欧冠决赛。", "tip": "语篇高频词"},
          {"es": "duelo", "zh": "对决", "type": "word", "emoji": "", "ex": "El primer duelo sevillano.", "exZh": "首场塞维利亚对决。", "tip": "语篇高频词"},
          {"es": "semana", "zh": "星期", "type": "word", "emoji": "", "ex": "El fin de semana.", "exZh": "周末。", "tip": "语篇高频词"},
          {"es": "nueva", "zh": "新的（阴性）", "type": "word", "emoji": "", "ex": "Una nueva edición.", "exZh": "新的一届。", "tip": "语篇高频词"},
          {"es": "edición", "zh": "届；版本", "type": "word", "emoji": "", "ex": "La tercera edición.", "exZh": "第三届。", "tip": "语篇高频词"},
          {"es": "campeones", "zh": "冠军们", "type": "word", "emoji": "", "ex": "Los campeones de Europa.", "exZh": "欧洲冠军们。", "tip": "语篇高频词"},
          {"es": "contento", "zh": "高兴的", "type": "word", "emoji": "", "ex": "Estoy contento.", "exZh": "我很高兴。", "tip": "语篇高频词"},
          {"es": "puerta", "zh": "门", "type": "word", "emoji": "", "ex": "Cerca de la puerta.", "exZh": "靠近球门。", "tip": "语篇高频词"},
          {"es": "mejores", "zh": "最好的（复数）", "type": "word", "emoji": "", "ex": "Los mejores minutos.", "exZh": "最精彩的几分钟。", "tip": "语篇高频词"},
          {"es": "tantos", "zh": "进球；那么多", "type": "word", "emoji": "", "ex": "Siete u ocho tantos.", "exZh": "七八个进球。", "tip": "语篇高频词"},
          {"es": "horas", "zh": "小时（复数）", "type": "word", "emoji": "", "ex": "Las próximas horas.", "exZh": "接下来的几小时。", "tip": "语篇高频词"},
          {"es": "están", "zh": "他们在/是", "type": "word", "emoji": "", "ex": "Están recibiendo remates.", "exZh": "他们正被射门。", "tip": "语篇高频词"},
          {"es": "carrera", "zh": "生涯；赛跑", "type": "word", "emoji": "", "ex": "Su carrera futbolística.", "exZh": "他的足球生涯。", "tip": "语篇高频词"}
        ]
      },
      {
        id: "HF-6",
        title: "\u8bed\u7bc7\u9ad8\u9891\u8bcd 6",
        items: [
          {"es": "inicio", "zh": "开始", "type": "word", "emoji": "", "ex": "Desde el inicio.", "exZh": "从一开始。", "tip": "语篇高频词"},
          {"es": "mismo", "zh": "相同的；自己", "type": "word", "emoji": "", "ex": "La misma ciudad.", "exZh": "同一座城市。", "tip": "语篇高频词"},
          {"es": "empate", "zh": "平局", "type": "word", "emoji": "", "ex": "Tras el empate a uno.", "exZh": "1比1平局之后。", "tip": "语篇高频词"},
          {"es": "tarde", "zh": "下午；晚", "type": "word", "emoji": "", "ex": "Esta tarde.", "exZh": "今天下午。", "tip": "语篇高频词"},
          {"es": "otra", "zh": "另一个（阴性）", "type": "word", "emoji": "", "ex": "Otra victoria.", "exZh": "另一场胜利。", "tip": "语篇高频词"},
          {"es": "disputado", "zh": "进行过的", "type": "word", "emoji": "", "ex": "Los partidos disputados.", "exZh": "已进行的比赛。", "tip": "语篇高频词"},
          {"es": "primeros", "zh": "最初的（复数）", "type": "word", "emoji": "", "ex": "Los primeros días.", "exZh": "最初几天。", "tip": "语篇高频词"},
          {"es": "van", "zh": "他们去/将要", "type": "word", "emoji": "", "ex": "Se van a jugar los derbis.", "exZh": "德比即将进行。", "tip": "语篇高频词"},
          {"es": "oro", "zh": "金；黄金", "type": "word", "emoji": "", "ex": "El broche de oro.", "exZh": "画龙点睛的收尾。", "tip": "语篇高频词"},
          {"es": "compareció", "zh": "出席；露面", "type": "word", "emoji": "", "ex": "Compareció en la sala de prensa.", "exZh": "他出席了新闻发布会。", "tip": "语篇高频词"},
          {"es": "cuarta", "zh": "第四（阴性）", "type": "word", "emoji": "", "ex": "La cuarta victoria.", "exZh": "第四场胜利。", "tip": "语篇高频词"},
          {"es": "media", "zh": "半；平均", "type": "word", "emoji": "", "ex": "La media de goles.", "exZh": "场均进球。", "tip": "语篇高频词"},
          {"es": "protagonista", "zh": "主角", "type": "word", "emoji": "", "ex": "El portero fue protagonista.", "exZh": "门将成为主角。", "tip": "语篇高频词"},
          {"es": "camino", "zh": "道路；前进", "type": "word", "emoji": "", "ex": "Vamos por el camino correcto.", "exZh": "我们走在正确的路上。", "tip": "语篇高频词"},
          {"es": "torneo", "zh": "锦标赛", "type": "word", "emoji": "", "ex": "El torneo de pretemporada.", "exZh": "季前锦标赛。", "tip": "语篇高频词"},
          {"es": "domingo", "zh": "星期日", "type": "word", "emoji": "", "ex": "El domingo por la noche.", "exZh": "周日晚上。", "tip": "语篇高频词"},
          {"es": "acto", "zh": "仪式；活动", "type": "word", "emoji": "", "ex": "En el acto de presentación.", "exZh": "在发布仪式上。", "tip": "语篇高频词"},
          {"es": "grandes", "zh": "伟大的（复数）", "type": "word", "emoji": "", "ex": "Los grandes clubes.", "exZh": "豪门俱乐部。", "tip": "语篇高频词"},
          {"es": "campeonato", "zh": "锦标赛；联赛", "type": "word", "emoji": "", "ex": "El campeonato de liga.", "exZh": "联赛锦标赛。", "tip": "语篇高频词"},
          {"es": "alto", "zh": "高的", "type": "word", "emoji": "", "ex": "Presionar arriba, jugar alto.", "exZh": "高位逼抢。", "tip": "语篇高频词"},
          {"es": "pretemporada", "zh": "季前期", "type": "word", "emoji": "", "ex": "La gira de pretemporada.", "exZh": "季前巡回。", "tip": "语篇高频词"},
          {"es": "familia", "zh": "家庭", "type": "word", "emoji": "", "ex": "Para disfrutar en familia.", "exZh": "供全家一起享受。", "tip": "语篇高频词"},
          {"es": "rey", "zh": "国王", "type": "word", "emoji": "", "ex": "La Copa del Rey.", "exZh": "国王杯。", "tip": "语篇高频词"},
          {"es": "todas", "zh": "所有的（阴性复数）", "type": "word", "emoji": "", "ex": "Todas las noticias.", "exZh": "所有新闻。", "tip": "语篇高频词"},
          {"es": "cómo", "zh": "怎样；如何", "type": "word", "emoji": "", "ex": "No sé cómo hacerlo.", "exZh": "我不知道怎么做。", "tip": "语篇高频词"},
          {"es": "muchos", "zh": "很多", "type": "word", "emoji": "", "ex": "Muchos aficionados.", "exZh": "很多球迷。", "tip": "语篇高频词"},
          {"es": "esto", "zh": "这；这个", "type": "word", "emoji": "", "ex": "Esto es increíble.", "exZh": "这难以置信。", "tip": "语篇高频词"},
          {"es": "encontró", "zh": "找到；发现", "type": "word", "emoji": "", "ex": "Encontró la portería.", "exZh": "他找到了球门。", "tip": "语篇高频词"},
          {"es": "sacó", "zh": "拿出；开出", "type": "word", "emoji": "", "ex": "Sacó el balón.", "exZh": "他把球开出。", "tip": "语篇高频词"},
          {"es": "forma", "zh": "方式；状态", "type": "word", "emoji": "", "ex": "Recupera la forma.", "exZh": "他找回状态。", "tip": "语篇高频词"}
        ]
      },
      {
        id: "HF-7",
        title: "\u8bed\u7bc7\u9ad8\u9891\u8bcd 7",
        items: [
          {"es": "fiesta", "zh": "节日；庆祝", "type": "word", "emoji": "", "ex": "La fiesta del fútbol.", "exZh": "足球的节日。", "tip": "语篇高频词"},
          {"es": "lugar", "zh": "地方", "type": "word", "emoji": "", "ex": "En primer lugar.", "exZh": "首先。", "tip": "语篇高频词"},
          {"es": "tienen", "zh": "他们有", "type": "word", "emoji": "", "ex": "Tienen las ideas claras.", "exZh": "他们思路清晰。", "tip": "语篇高频词"},
          {"es": "disfrutar", "zh": "享受", "type": "word", "emoji": "", "ex": "Vuelven a disfrutar.", "exZh": "他们重新享受起来。", "tip": "语篇高频词"},
          {"es": "ganado", "zh": "赢得了", "type": "word", "emoji": "", "ex": "Ha ganado la liga.", "exZh": "他赢得了联赛。", "tip": "语篇高频词"},
          {"es": "tan", "zh": "如此；这么", "type": "word", "emoji": "", "ex": "Tan reconocibles.", "exZh": "如此容易辨认。", "tip": "语篇高频词"},
          {"es": "deportivo", "zh": "体育的", "type": "word", "emoji": "", "ex": "El club deportivo.", "exZh": "体育俱乐部。", "tip": "语篇高频词"},
          {"es": "sábado", "zh": "星期六", "type": "word", "emoji": "", "ex": "El partido del sábado.", "exZh": "周六的比赛。", "tip": "语篇高频词"},
          {"es": "podido", "zh": "能够过", "type": "word", "emoji": "", "ex": "No ha podido jugar.", "exZh": "他没能上场。", "tip": "语篇高频词"},
          {"es": "elegido", "zh": "被选中的", "type": "word", "emoji": "", "ex": "Ha sido elegido mejor jugador.", "exZh": "他被评为最佳球员。", "tip": "语篇高频词"},
          {"es": "comenzó", "zh": "开始了", "type": "word", "emoji": "", "ex": "La aventura comenzó en Lezama.", "exZh": "旅程从莱萨马开始。", "tip": "语篇高频词"},
          {"es": "delante", "zh": "在……前面", "type": "word", "emoji": "", "ex": "Delante de la portería.", "exZh": "在球门前。", "tip": "语篇高频词"},
          {"es": "dicho", "zh": "说过；所谓的", "type": "word", "emoji": "", "ex": "Como se ha dicho.", "exZh": "正如所说。", "tip": "语篇高频词"},
          {"es": "dijo", "zh": "说（过去）", "type": "word", "emoji": "", "ex": "Dijo que estaba feliz.", "exZh": "他说他很开心。", "tip": "语篇高频词"},
          {"es": "ritmo", "zh": "节奏", "type": "word", "emoji": "", "ex": "Encuentra su ritmo.", "exZh": "他找到节奏。", "tip": "语篇高频词"},
          {"es": "volver", "zh": "回来（动词原形）", "type": "word", "emoji": "", "ex": "Volver a casa.", "exZh": "回家。", "tip": "语篇高频词"},
          {"es": "sumó", "zh": "累积；拿下", "type": "word", "emoji": "", "ex": "Sumó tres victorias.", "exZh": "拿下三场胜利。", "tip": "语篇高频词"},
          {"es": "salió", "zh": "出去；出场", "type": "word", "emoji": "", "ex": "Salió de su campo.", "exZh": "他从本方半场出来。", "tip": "语篇高频词"},
          {"es": "grande", "zh": "大的；伟大的", "type": "word", "emoji": "", "ex": "Un gran partido.", "exZh": "一场伟大的比赛。", "tip": "语篇高频词"},
          {"es": "copas", "zh": "奖杯（复数）", "type": "word", "emoji": "", "ex": "Varias copas ganadas.", "exZh": "赢得多座奖杯。", "tip": "语篇高频词"},
          {"es": "premio", "zh": "奖项", "type": "word", "emoji": "", "ex": "El premio al mejor entrenador.", "exZh": "最佳教练奖。", "tip": "语篇高频词"},
          {"es": "celebración", "zh": "庆祝", "type": "word", "emoji": "", "ex": "Las celebraciones de los aficionados.", "exZh": "球迷们的庆祝。", "tip": "语篇高频词"},
          {"es": "madridismo", "zh": "皇马主义；皇马情怀", "type": "word", "emoji": "", "ex": "El madridismo lo es todo.", "exZh": "皇马情怀就是一切。", "tip": "语篇高频词"},
          {"es": "misma", "zh": "相同的（阴性）", "type": "word", "emoji": "", "ex": "La misma zona.", "exZh": "同一地区。", "tip": "语篇高频词"},
          {"es": "diferentes", "zh": "不同的", "type": "word", "emoji": "", "ex": "Diferentes prácticas.", "exZh": "不同的措施。", "tip": "语篇高频词"},
          {"es": "pasada", "zh": "过去的（阴性）", "type": "word", "emoji": "", "ex": "La temporada pasada.", "exZh": "上个赛季。", "tip": "语篇高频词"},
          {"es": "experiencia", "zh": "经历；体验", "type": "word", "emoji": "", "ex": "Una experiencia inolvidable.", "exZh": "一次难忘的经历。", "tip": "语篇高频词"},
          {"es": "entrenamiento", "zh": "训练", "type": "word", "emoji": "", "ex": "Las instalaciones de entrenamiento.", "exZh": "训练设施。", "tip": "语篇高频词"},
          {"es": "local", "zh": "本地的；主队的", "type": "word", "emoji": "", "ex": "El equipo local.", "exZh": "主队。", "tip": "语篇高频词"},
          {"es": "deportiva", "zh": "体育的（阴性）", "type": "word", "emoji": "", "ex": "La ciudad deportiva.", "exZh": "体育城。", "tip": "语篇高频词"}
        ]
      },
      {
        id: "HF-8",
        title: "\u8bed\u7bc7\u9ad8\u9891\u8bcd 8",
        items: [
          {"es": "goleador", "zh": "射手", "type": "word", "emoji": "", "ex": "El goleador del equipo.", "exZh": "球队射手。", "tip": "语篇高频词"},
          {"es": "vamos", "zh": "我们走/将要", "type": "word", "emoji": "", "ex": "Vamos por el buen camino.", "exZh": "我们走在正确的路上。", "tip": "语篇高频词"},
          {"es": "ganas", "zh": "欲望；想赢的心", "type": "word", "emoji": "", "ex": "Con ganas de ganar.", "exZh": "带着想赢的渴望。", "tip": "语篇高频词"},
          {"es": "gente", "zh": "人们", "type": "word", "emoji": "", "ex": "Toda la gente del club.", "exZh": "俱乐部的所有人。", "tip": "语篇高频词"},
          {"es": "mis", "zh": "我的（复数）", "type": "word", "emoji": "", "ex": "Mis compañeros.", "exZh": "我的队友们。", "tip": "语篇高频词"},
          {"es": "oportunidad", "zh": "机会", "type": "word", "emoji": "", "ex": "Una gran oportunidad.", "exZh": "一个好机会。", "tip": "语篇高频词"},
          {"es": "cuarto", "zh": "第四（阳性）", "type": "word", "emoji": "", "ex": "El cuarto partido.", "exZh": "第四场比赛。", "tip": "语篇高频词"},
          {"es": "potente", "zh": "强大的", "type": "word", "emoji": "", "ex": "Un equipo potente.", "exZh": "一支强大的球队。", "tip": "语篇高频词"},
          {"es": "octavos", "zh": "八分之一决赛", "type": "word", "emoji": "", "ex": "Los octavos de final.", "exZh": "八分之一决赛。", "tip": "语篇高频词"},
          {"es": "largo", "zh": "长的", "type": "word", "emoji": "", "ex": "Un largo camino.", "exZh": "漫长的道路。", "tip": "语篇高频词"},
          {"es": "hacia", "zh": "朝；向", "type": "word", "emoji": "", "ex": "Hacia la portería.", "exZh": "朝球门方向。", "tip": "语篇高频词"},
          {"es": "blanco", "zh": "白色的", "type": "word", "emoji": "", "ex": "El equipo blanco.", "exZh": "白衣球队（皇马）。", "tip": "语篇高频词"},
          {"es": "palmarés", "zh": "荣誉簿；冠军记录", "type": "word", "emoji": "", "ex": "Un gran palmarés.", "exZh": "辉煌的荣誉。", "tip": "语篇高频词"},
          {"es": "grupo", "zh": "组；集团；全队", "type": "word", "emoji": "", "ex": "El grupo de jugadores.", "exZh": "球员们这个群体。", "tip": "语篇高频词"},
          {"es": "izquierda", "zh": "左边", "type": "word", "emoji": "", "ex": "Por la izquierda.", "exZh": "从左边。", "tip": "语篇高频词"},
          {"es": "conquistó", "zh": "征服；夺得", "type": "word", "emoji": "", "ex": "Conquistó la liga.", "exZh": "他夺得联赛冠军。", "tip": "语篇高频词"},
          {"es": "partir", "zh": "从；出发", "type": "word", "emoji": "", "ex": "A partir de ahora.", "exZh": "从现在开始。", "tip": "语篇高频词"},
          {"es": "manera", "zh": "方式", "type": "word", "emoji": "", "ex": "De otra manera.", "exZh": "用另一种方式。", "tip": "语篇高频词"},
          {"es": "francés", "zh": "法国的；法国人", "type": "word", "emoji": "", "ex": "El atacante francés.", "exZh": "法国前锋。", "tip": "语篇高频词"},
          {"es": "ello", "zh": "它；这件事", "type": "word", "emoji": "", "ex": "A pesar de ello.", "exZh": "尽管如此。", "tip": "语篇高频词"},
          {"es": "otras", "zh": "其他的（阴性复数）", "type": "word", "emoji": "", "ex": "Otras competiciones.", "exZh": "其他赛事。", "tip": "语篇高频词"},
          {"es": "aficionados", "zh": "球迷们", "type": "word", "emoji": "", "ex": "Los aficionados del club.", "exZh": "俱乐部球迷们。", "tip": "语篇高频词"},
          {"es": "posición", "zh": "位置", "type": "word", "emoji": "", "ex": "En buena posición.", "exZh": "处于好位置。", "tip": "语篇高频词"},
          {"es": "hace", "zh": "做； ago（时间）", "type": "word", "emoji": "", "ex": "Hace dos semanas.", "exZh": "两周前。", "tip": "语篇高频词"},
          {"es": "tercera", "zh": "第三（阴性）", "type": "word", "emoji": "", "ex": "La tercera edición.", "exZh": "第三届。", "tip": "语篇高频词"},
          {"es": "internacional", "zh": "国脚；国际的", "type": "word", "emoji": "", "ex": "Internacional con su selección.", "exZh": "国家队国脚。", "tip": "语篇高频词"},
          {"es": "pudieron", "zh": "能够（过去复数）", "type": "word", "emoji": "", "ex": "Pudieron disfrutar.", "exZh": "他们得以享受。", "tip": "语篇高频词"},
          {"es": "podemos", "zh": "我们能够", "type": "word", "emoji": "", "ex": "Podemos encontrar.", "exZh": "我们能找到。", "tip": "语篇高频词"},
          {"es": "apenas", "zh": "几乎不；刚刚", "type": "word", "emoji": "", "ex": "Apenas se puede señalar.", "exZh": "几乎看不出来。", "tip": "语篇高频词"},
          {"es": "verano", "zh": "夏天", "type": "word", "emoji": "", "ex": "El verano pasado.", "exZh": "去年夏天。", "tip": "语篇高频词"}
        ]
      },
      {
        id: "HF-9",
        title: "\u8bed\u7bc7\u9ad8\u9891\u8bcd 9",
        items: [
          {"es": "marcado", "zh": "进了球；标记", "type": "word", "emoji": "", "ex": "Ha marcado tres goles.", "exZh": "他进了三个球。", "tip": "语篇高频词"},
          {"es": "ahí", "zh": "那里", "type": "word", "emoji": "", "ex": "Está ahí.", "exZh": "它在那里。", "tip": "语篇高频词"},
          {"es": "atrás", "zh": "后面；后退", "type": "word", "emoji": "", "ex": "Jugar más retrasado atrás.", "exZh": "踢得更靠后。", "tip": "语篇高频词"},
          {"es": "medios", "zh": "媒体；手段", "type": "word", "emoji": "", "ex": "Los medios de comunicación.", "exZh": "新闻媒体。", "tip": "语篇高频词"},
          {"es": "comunicación", "zh": "沟通；传媒", "type": "word", "emoji": "", "ex": "Sala de comunicación.", "exZh": "传媒厅。", "tip": "语篇高频词"},
          {"es": "ocho", "zh": "八", "type": "word", "emoji": "", "ex": "Siete u ocho años.", "exZh": "七八年。", "tip": "语篇高频词"},
          {"es": "importantes", "zh": "重要的（复数）", "type": "word", "emoji": "", "ex": "Los partidos importantes.", "exZh": "重要的比赛。", "tip": "语篇高频词"},
          {"es": "derecho", "zh": "右边的；权利", "type": "word", "emoji": "", "ex": "El lateral derecho.", "exZh": "右后卫。", "tip": "语篇高频词"},
          {"es": "logró", "zh": "成功做到", "type": "word", "emoji": "", "ex": "Logró el visto bueno.", "exZh": "他获得了批准。", "tip": "语篇高频词"},
          {"es": "triunfos", "zh": "胜利（复数）", "type": "word", "emoji": "", "ex": "Varios triunfos seguidos.", "exZh": "几场连胜。", "tip": "语篇高频词"},
          {"es": "individual", "zh": "个人的", "type": "word", "emoji": "", "ex": "El premio individual.", "exZh": "个人奖项。", "tip": "语篇高频词"},
          {"es": "sueño", "zh": "梦想；睡眠", "type": "word", "emoji": "", "ex": "El sueño de la final.", "exZh": "决赛的梦想。", "tip": "语篇高频词"},
          {"es": "mostró", "zh": "展示；显示", "type": "word", "emoji": "", "ex": "Mostró su calidad.", "exZh": "他展示了自己的实力。", "tip": "语篇高频词"},
          {"es": "jugado", "zh": "踢过；进行过", "type": "word", "emoji": "", "ex": "Ha jugado muchos partidos.", "exZh": "他踢过很多比赛。", "tip": "语篇高频词"},
          {"es": "inglés", "zh": "英国的；英语", "type": "word", "emoji": "", "ex": "El delantero inglés.", "exZh": "英国前锋。", "tip": "语篇高频词"},
          {"es": "junio", "zh": "六月", "type": "word", "emoji": "", "ex": "En junio.", "exZh": "在六月。", "tip": "语篇高频词"},
          {"es": "barcelonista", "zh": "巴萨球迷/球员", "type": "word", "emoji": "", "ex": "Un barcelonista más.", "exZh": "又一名巴萨人。", "tip": "语篇高频词"},
          {"es": "otros", "zh": "其他的", "type": "word", "emoji": "", "ex": "Otros equipos.", "exZh": "其他球队。", "tip": "语篇高频词"},
          {"es": "medio", "zh": "中间；一半", "type": "word", "emoji": "", "ex": "El medio campo.", "exZh": "中场。", "tip": "语篇高频词"},
          {"es": "decir", "zh": "说（动词原形）", "type": "word", "emoji": "", "ex": "¿Qué quieres decir?", "exZh": "你想说什么？", "tip": "语篇高频词"},
          {"es": "ambos", "zh": "两者都", "type": "word", "emoji": "", "ex": "Ambos equipos.", "exZh": "两支球队。", "tip": "语篇高频词"},
          {"es": "zona", "zh": "区域", "type": "word", "emoji": "", "ex": "La zona de ataque.", "exZh": "进攻区域。", "tip": "语篇高频词"},
          {"es": "fin", "zh": "结束；尽头", "type": "word", "emoji": "", "ex": "Al final del partido.", "exZh": "比赛结束时。", "tip": "语篇高频词"},
          {"es": "ayudar", "zh": "帮助", "type": "word", "emoji": "", "ex": "Nos ha ayudado.", "exZh": "他帮助了我们。", "tip": "语篇高频词"},
          {"es": "objetivo", "zh": "目标", "type": "word", "emoji": "", "ex": "El objetivo de LaLiga.", "exZh": "西甲的目标。", "tip": "语篇高频词"},
          {"es": "deporte", "zh": "运动；体育", "type": "word", "emoji": "", "ex": "Violencia cero en el deporte.", "exZh": "体育零暴力。", "tip": "语篇高频词"},
          {"es": "persona", "zh": "人", "type": "word", "emoji": "", "ex": "Una persona especial.", "exZh": "一个特别的人。", "tip": "语篇高频词"},
          {"es": "dirigido", "zh": "执教；指导", "type": "word", "emoji": "", "ex": "El equipo dirigido por Flick.", "exZh": "弗利克执教的球队。", "tip": "语篇高频词"},
          {"es": "aprender", "zh": "学习", "type": "word", "emoji": "", "ex": "Aprender es importante.", "exZh": "学习很重要。", "tip": "语篇高频词"},
          {"es": "enero", "zh": "一月", "type": "word", "emoji": "", "ex": "El 8 de enero.", "exZh": "1月8日。", "tip": "语篇高频词"}
        ]
      },
      {
        id: "HF-10",
        title: "\u8bed\u7bc7\u9ad8\u9891\u8bcd 10",
        items: [
          {"es": "nuestros", "zh": "我们的（复数）", "type": "word", "emoji": "", "ex": "Nuestros invitados.", "exZh": "我们的嘉宾。", "tip": "语篇高频词"},
          {"es": "internacionales", "zh": "国际的（复数）", "type": "word", "emoji": "", "ex": "Los operadores internacionales.", "exZh": "国际转播商。", "tip": "语篇高频词"},
          {"es": "locales", "zh": "主队（复数）", "type": "word", "emoji": "", "ex": "Los locales ganaron.", "exZh": "主队赢了。", "tip": "语篇高频词"},
          {"es": "increíble", "zh": "难以置信的", "type": "word", "emoji": "", "ex": "Es increíble.", "exZh": "真难以置信。", "tip": "语篇高频词"},
          {"es": "femenino", "zh": "女子的", "type": "word", "emoji": "", "ex": "El equipo femenino.", "exZh": "女足。", "tip": "语篇高频词"},
          {"es": "total", "zh": "总共；总计", "type": "word", "emoji": "", "ex": "Un total de 16 mascotas.", "exZh": "总共16只吉祥物。", "tip": "语篇高频词"},
          {"es": "visto", "zh": "看过的", "type": "word", "emoji": "", "ex": "Ha visto el partido.", "exZh": "他看过这场比赛。", "tip": "语篇高频词"},
          {"es": "ampliar", "zh": "扩大", "type": "word", "emoji": "", "ex": "Ampliar el aforo.", "exZh": "扩大容量。", "tip": "语篇高频词"},
          {"es": "ventaja", "zh": "优势", "type": "word", "emoji": "", "ex": "Sacar ventaja.", "exZh": "取得优势。", "tip": "语篇高频词"},
          {"es": "duro", "zh": "艰难的；硬的", "type": "word", "emoji": "", "ex": "Un momento duro.", "exZh": "艰难的时刻。", "tip": "语篇高频词"},
          {"es": "veces", "zh": "次；有时", "type": "word", "emoji": "", "ex": "A veces ha entrado en fuera de juego.", "exZh": "有时他越位了。", "tip": "语篇高频词"},
          {"es": "eliminatoria", "zh": "淘汰赛", "type": "word", "emoji": "", "ex": "Esta eliminatoria.", "exZh": "这轮淘汰赛。", "tip": "语篇高频词"},
          {"es": "conseguido", "zh": "取得的", "type": "word", "emoji": "", "ex": "Lo ha conseguido.", "exZh": "他做到了。", "tip": "语篇高频词"},
          {"es": "selecciones", "zh": "国家队（复数）", "type": "word", "emoji": "", "ex": "Las selecciones nacionales.", "exZh": "各国国家队。", "tip": "语篇高频词"},
          {"es": "mucha", "zh": "很多（阴性）", "type": "word", "emoji": "", "ex": "Mucha pasión.", "exZh": "很多激情。", "tip": "语篇高频词"},
          {"es": "visitante", "zh": "客队的；访客", "type": "word", "emoji": "", "ex": "El equipo visitante.", "exZh": "客队。", "tip": "语篇高频词"},
          {"es": "dio", "zh": "给了", "type": "word", "emoji": "", "ex": "Dio las gracias.", "exZh": "他表示感谢。", "tip": "语篇高频词"},
          {"es": "derecha", "zh": "右边", "type": "word", "emoji": "", "ex": "Por la derecha.", "exZh": "从右边。", "tip": "语篇高频词"},
          {"es": "tenía", "zh": "有（过去未完）", "type": "word", "emoji": "", "ex": "Tenía las ideas claras.", "exZh": "他当时思路清晰。", "tip": "语篇高频词"},
          {"es": "miércoles", "zh": "星期三", "type": "word", "emoji": "", "ex": "El miércoles.", "exZh": "周三。", "tip": "语篇高频词"},
          {"es": "intentar", "zh": "尝试", "type": "word", "emoji": "", "ex": "Vamos a intentar ganar.", "exZh": "我们要争取赢。", "tip": "语篇高频词"},
          {"es": "significa", "zh": "意味着", "type": "word", "emoji": "", "ex": "Esto significa mucho.", "exZh": "这意义重大。", "tip": "语篇高频词"},
          {"es": "bajo", "zh": "低的；在……下", "type": "word", "emoji": "", "ex": "Bajo la dirección de.", "exZh": "在……的带领下。", "tip": "语篇高频词"},
          {"es": "señaló", "zh": "指出；表示", "type": "word", "emoji": "", "ex": "Señaló que estaba feliz.", "exZh": "他表示自己很开心。", "tip": "语篇高频词"},
          {"es": "unidos", "zh": "联合的", "type": "word", "emoji": "", "ex": "Trabajan unidos.", "exZh": "他们团结一致。", "tip": "语篇高频词"},
          {"es": "penaltis", "zh": "点球（复数）", "type": "word", "emoji": "", "ex": "Los penaltis.", "exZh": "点球。", "tip": "语篇高频词"},
          {"es": "semifinales", "zh": "半决赛", "type": "word", "emoji": "", "ex": "Las semifinales.", "exZh": "半决赛。", "tip": "语篇高频词"},
          {"es": "temporadas", "zh": "赛季（复数）", "type": "word", "emoji": "", "ex": "Varias temporadas.", "exZh": "多个赛季。", "tip": "语篇高频词"},
          {"es": "reina", "zh": "女王；主宰", "type": "word", "emoji": "", "ex": "La reina del fútbol.", "exZh": "足球女王。", "tip": "语篇高频词"},
          {"es": "once", "zh": "十一；首发十一人", "type": "word", "emoji": "", "ex": "El once inicial.", "exZh": "首发十一人。", "tip": "语篇高频词"}
        ]
      },
      {
        id: "HF-11",
        title: "\u8bed\u7bc7\u9ad8\u9891\u8bcd 11",
        items: [
          {"es": "lado", "zh": "边；侧", "type": "word", "emoji": "", "ex": "Por ambos lados.", "exZh": "两侧。", "tip": "语篇高频词"},
          {"es": "siento", "zh": "感觉", "type": "word", "emoji": "", "ex": "Lo siento mucho.", "exZh": "我非常遗憾。", "tip": "语篇高频词"},
          {"es": "honor", "zh": "荣誉", "type": "word", "emoji": "", "ex": "Con honor.", "exZh": "带着荣誉。", "tip": "语篇高频词"},
          {"es": "universidad", "zh": "大学", "type": "word", "emoji": "", "ex": "La universidad.", "exZh": "大学。", "tip": "语篇高频词"},
          {"es": "curso", "zh": "课程；学年", "type": "word", "emoji": "", "ex": "El curso de entrenadores.", "exZh": "教练课程。", "tip": "语篇高频词"},
          {"es": "versión", "zh": "版本；状态", "type": "word", "emoji": "", "ex": "Su mejor versión.", "exZh": "他最好的状态。", "tip": "语篇高频词"},
          {"es": "encuentros", "zh": "比赛；会面（复数）", "type": "word", "emoji": "", "ex": "Los encuentros de la jornada.", "exZh": "本轮比赛。", "tip": "语篇高频词"},
          {"es": "país", "zh": "国家", "type": "word", "emoji": "", "ex": "Otro país.", "exZh": "另一个国家。", "tip": "语篇高频词"},
          {"es": "ningún", "zh": "没有任何", "type": "word", "emoji": "", "ex": "Ningún problema.", "exZh": "没有问题。", "tip": "语篇高频词"},
          {"es": "aún", "zh": "仍然；还", "type": "word", "emoji": "", "ex": "Aún no han ganado.", "exZh": "他们还没赢。", "tip": "语篇高频词"},
          {"es": "siete", "zh": "七", "type": "word", "emoji": "", "ex": "Siete partidos.", "exZh": "七场比赛。", "tip": "语篇高频词"},
          {"es": "empezar", "zh": "开始", "type": "word", "emoji": "", "ex": "Va a empezar.", "exZh": "要开始了。", "tip": "语篇高频词"},
          {"es": "embargo", "zh": "然而（sin embargo）", "type": "word", "emoji": "", "ex": "Sin embargo, cambió.", "exZh": "然而，情况变了。", "tip": "语篇高频词"},
          {"es": "puesto", "zh": "位置；名次", "type": "word", "emoji": "", "ex": "El puesto 12.", "exZh": "第12名。", "tip": "语篇高频词"},
          {"es": "evento", "zh": "赛事；活动", "type": "word", "emoji": "", "ex": "Un gran evento.", "exZh": "一场大型活动。", "tip": "语篇高频词"},
          {"es": "través", "zh": "通过（a través de）", "type": "word", "emoji": "", "ex": "A través del fútbol.", "exZh": "通过足球。", "tip": "语篇高频词"},
          {"es": "poner", "zh": "放；使", "type": "word", "emoji": "", "ex": "Poner el balón.", "exZh": "放球。", "tip": "语篇高频词"},
          {"es": "cuerpo", "zh": "身体；机构", "type": "word", "emoji": "", "ex": "El cuerpo técnico.", "exZh": "教练组。", "tip": "语篇高频词"},
          {"es": "compromiso", "zh": "承诺；责任", "type": "word", "emoji": "", "ex": "Su compromiso con el club.", "exZh": "他对俱乐部的担当。", "tip": "语篇高频词"},
          {"es": "ligas", "zh": "联赛（复数）", "type": "word", "emoji": "", "ex": "Dos ligas ganadas.", "exZh": "两个联赛冠军。", "tip": "语篇高频词"},
          {"es": "firmó", "zh": "签约了", "type": "word", "emoji": "", "ex": "Firmó por el equipo.", "exZh": "他签约了球队。", "tip": "语篇高频词"},
          {"es": "campaña", "zh": "赛季；征程", "type": "word", "emoji": "", "ex": "La campaña 2022/23.", "exZh": "2022/23赛季。", "tip": "语篇高频词"},
          {"es": "obra", "zh": "工程；作品", "type": "word", "emoji": "", "ex": "Las obras del estadio.", "exZh": "球场工程。", "tip": "语篇高频词"},
          {"es": "llevó", "zh": "带领；花费", "type": "word", "emoji": "", "ex": "Llevó al equipo al éxito.", "exZh": "他带领球队走向成功。", "tip": "语篇高频词"},
          {"es": "fundación", "zh": "基金会；创立", "type": "word", "emoji": "", "ex": "Desde su fundación.", "exZh": "自成立以来。", "tip": "语篇高频词"},
          {"es": "disputó", "zh": "进行了（比赛）", "type": "word", "emoji": "", "ex": "Disputó cuatro partidos.", "exZh": "他踢了四场比赛。", "tip": "语篇高频词"},
          {"es": "bueno", "zh": "好的", "type": "word", "emoji": "", "ex": "Un buen partido.", "exZh": "一场好球。", "tip": "语篇高频词"},
          {"es": "derrota", "zh": "失败；击败", "type": "word", "emoji": "", "ex": "Cuatro derrotas.", "exZh": "四场失利。", "tip": "语篇高频词"},
          {"es": "analizó", "zh": "分析了", "type": "word", "emoji": "", "ex": "Analizó el partido.", "exZh": "他分析了比赛。", "tip": "语篇高频词"},
          {"es": "cambiar", "zh": "改变", "type": "word", "emoji": "", "ex": "Todo ha cambiado.", "exZh": "一切都变了。", "tip": "语篇高频词"}
        ]
      },
      {
        id: "HF-12",
        title: "\u8bed\u7bc7\u9ad8\u9891\u8bcd 12",
        items: [
          {"es": "bonito", "zh": "漂亮的", "type": "word", "emoji": "", "ex": "Un gol bonito.", "exZh": "漂亮的进球。", "tip": "语篇高频词"},
          {"es": "único", "zh": "唯一的", "type": "word", "emoji": "", "ex": "El único equipo.", "exZh": "唯一的球队。", "tip": "语篇高频词"},
          {"es": "ilusión", "zh": "期待；憧憬", "type": "word", "emoji": "", "ex": "Con mucha ilusión.", "exZh": "满怀期待。", "tip": "语篇高频词"},
          {"es": "nadie", "zh": "没有人", "type": "word", "emoji": "", "ex": "Nadie lo esperaba.", "exZh": "没人预料到。", "tip": "语篇高频词"},
          {"es": "debut", "zh": "首秀", "type": "word", "emoji": "", "ex": "Su debut en el equipo.", "exZh": "他在球队的首秀。", "tip": "语篇高频词"},
          {"es": "sacar", "zh": "拿出；取得", "type": "word", "emoji": "", "ex": "Sacar ventaja.", "exZh": "取得优势。", "tip": "语篇高频词"},
          {"es": "calidad", "zh": "质量；实力", "type": "word", "emoji": "", "ex": "Mucho calidad.", "exZh": "很有实力。", "tip": "语篇高频词"},
          {"es": "peligro", "zh": "危险", "type": "word", "emoji": "", "ex": "Sin peligro.", "exZh": "没有危险。", "tip": "语篇高频词"},
          {"es": "respuesta", "zh": "回应；扑救", "type": "word", "emoji": "", "ex": "Una gran respuesta del portero.", "exZh": "门将的精彩扑救。", "tip": "语篇高频词"},
          {"es": "ida", "zh": "去；第一回合", "type": "word", "emoji": "", "ex": "El partido de ida.", "exZh": "首回合比赛。", "tip": "语篇高频词"},
          {"es": "espanyol", "zh": "西班牙人（球队）", "type": "word", "emoji": "", "ex": "El Espanyol.", "exZh": "西班牙人队。", "tip": "语篇高频词"},
          {"es": "orgulloso", "zh": "自豪的", "type": "word", "emoji": "", "ex": "Estoy orgulloso.", "exZh": "我很自豪。", "tip": "语篇高频词"},
          {"es": "niño", "zh": "孩子", "type": "word", "emoji": "", "ex": "Desde niño.", "exZh": "从小。", "tip": "语篇高频词"},
          {"es": "entrevista", "zh": "采访", "type": "word", "emoji": "", "ex": "Una entrevista.", "exZh": "一次采访。", "tip": "语篇高频词"},
          {"es": "continental", "zh": "洲际的", "type": "word", "emoji": "", "ex": "El fútbol continental.", "exZh": "洲际足球。", "tip": "语篇高频词"},
          {"es": "joven", "zh": "年轻的", "type": "word", "emoji": "", "ex": "Un jugador joven.", "exZh": "年轻球员。", "tip": "语篇高频词"},
          {"es": "trayectoria", "zh": "履历；生涯", "type": "word", "emoji": "", "ex": "Su trayectoria.", "exZh": "他的职业履历。", "tip": "语篇高频词"},
          {"es": "abril", "zh": "四月", "type": "word", "emoji": "", "ex": "En abril.", "exZh": "在四月。", "tip": "语篇高频词"},
          {"es": "levantar", "zh": "举起；夺取", "type": "word", "emoji": "", "ex": "Levantar el trofeo.", "exZh": "举起奖杯。", "tip": "语篇高频词"},
          {"es": "juvenil", "zh": "青训；青年的", "type": "word", "emoji": "", "ex": "La cantera juvenil.", "exZh": "青训营。", "tip": "语篇高频词"},
          {"es": "estados", "zh": "国家；州（复数）", "type": "word", "emoji": "", "ex": "Los Estados Unidos.", "exZh": "美国。", "tip": "语篇高频词"},
          {"es": "méxico", "zh": "墨西哥", "type": "word", "emoji": "", "ex": "Desde México.", "exZh": "从墨西哥。", "tip": "语篇高频词"},
          {"es": "convirtió", "zh": "变成；打进", "type": "word", "emoji": "", "ex": "Se convirtió en gol.", "exZh": "它变成了进球。", "tip": "语篇高频词"},
          {"es": "sea", "zh": "是（虚拟式）", "type": "word", "emoji": "", "ex": "Sea cual sea.", "exZh": "无论是什么。", "tip": "语篇高频词"},
          {"es": "orgullo", "zh": "骄傲；自豪", "type": "word", "emoji": "", "ex": "El orgullo del club.", "exZh": "俱乐部的骄傲。", "tip": "语篇高频词"},
          {"es": "europea", "zh": "欧洲的（阴性）", "type": "word", "emoji": "", "ex": "La competición europea.", "exZh": "欧洲赛事。", "tip": "语篇高频词"}
        ]
      },
      {
        id: "HF-13",
        title: "\u8bed\u7bc7\u9ad8\u9891\u8bcd 13",
        items: [
          {"es": "seguir", "zh": "继续", "type": "word", "emoji": "", "ex": "Hay que seguir trabajando.", "exZh": "必须继续努力。", "tip": "语篇高频词"},
          {"es": "mantener", "zh": "保持", "type": "word", "emoji": "", "ex": "Debemos mantener la calma.", "exZh": "我们必须保持冷静。", "tip": "语篇高频词"},
          {"es": "recordar", "zh": "记得", "type": "word", "emoji": "", "ex": "Recuerdo aquel partido.", "exZh": "我记得那场比赛。", "tip": "语篇高频词"},
          {"es": "inolvidable", "zh": "难忘的", "type": "word", "emoji": "", "ex": "Fue una noche inolvidable.", "exZh": "那是一个难忘的夜晚。", "tip": "语篇高频词"},
          {"es": "cerrado", "zh": "收缩防守的", "type": "word", "emoji": "", "ex": "El equipo jugó cerrado atrás.", "exZh": "球队在后场收缩防守。", "tip": "语篇高频词"},
          {"es": "decisivo", "zh": "决定性的", "type": "word", "emoji": "", "ex": "Mbappé es decisivo.", "exZh": "姆巴佩起到决定性作用。", "tip": "语篇高频词"},
          {"es": "arriba", "zh": "前场", "type": "word", "emoji": "", "ex": "Tenemos jugadores arriba.", "exZh": "我们前场有球员。", "tip": "语篇高频词"},
          {"es": "aprovechar", "zh": "利用、把握", "type": "word", "emoji": "", "ex": "Hay que aprovechar la ocasión.", "exZh": "要把握住机会。", "tip": "语篇高频词"},
          {"es": "conseguir", "zh": "取得、获得", "type": "word", "emoji": "", "ex": "Conseguimos la victoria.", "exZh": "我们取得了胜利。", "tip": "语篇高频词"},
          {"es": "reforzar", "zh": "加强", "type": "word", "emoji": "", "ex": "Quieren reforzar la plantilla.", "exZh": "他们想加强阵容。", "tip": "语篇高频词"},
          {"es": "adelantar", "zh": "使领先", "type": "word", "emoji": "", "ex": "Se adelantaron en el marcador.", "exZh": "他们领先了比分。", "tip": "语篇高频词"},
          {"es": "mostrar", "zh": "展示、证明", "type": "word", "emoji": "", "ex": "Quieren mostrar su nivel.", "exZh": "他们想展示自己的水平。", "tip": "语篇高频词"},
          {"es": "apoyar", "zh": "支持", "type": "word", "emoji": "", "ex": "La afición nos apoya.", "exZh": "球迷支持我们。", "tip": "语篇高频词"},
          {"es": "golear", "zh": "大胜、狂胜", "type": "word", "emoji": "", "ex": "Golearon al rival.", "exZh": "他们大胜对手。", "tip": "语篇高频词"},
          {"es": "definitivo", "zh": "锁定胜局的", "type": "word", "emoji": "", "ex": "Fue un gol definitivo.", "exZh": "那是一粒锁定胜局的球。", "tip": "语篇高频词"},
          {"es": "validar", "zh": "确认有效", "type": "word", "emoji": "", "ex": "El VAR validó el gol.", "exZh": "VAR 确认进球有效。", "tip": "语篇高频词"},
          {"es": "cuartos", "zh": "八强", "type": "word", "emoji": "", "ex": "Están en cuartos de final.", "exZh": "他们进入了八强。", "tip": "语篇高频词"},
          {"es": "superar", "zh": "通过、克服", "type": "word", "emoji": "", "ex": "Quieren superar este partido.", "exZh": "他们想挺过这场比赛。", "tip": "语篇高频词"},
          {"es": "rojiblanco", "zh": "红白军团（马竞）的", "type": "word", "emoji": "", "ex": "Es un equipo rojiblanco.", "exZh": "这是一支红白军团（马竞）的球队。", "tip": "语篇高频词"},
          {"es": "comparecer", "zh": "出席（媒体见面）", "type": "word", "emoji": "", "ex": "Compareció ante los medios.", "exZh": "他出席了媒体见面会。", "tip": "语篇高频词"},
          {"es": "divertirse", "zh": "享受、玩得开心", "type": "word", "emoji": "", "ex": "Los jugadores se divirtieron.", "exZh": "球员们玩得很开心。", "tip": "语篇高频词"},
          {"es": "regresar", "zh": "回归", "type": "word", "emoji": "", "ex": "Regresa al equipo.", "exZh": "他回归球队。", "tip": "语篇高频词"}
        ]
      },
      {
        id: "HF-14",
        title: "\u8bed\u7bc7\u9ad8\u9891\u8bcd 14",
        items: [
          {"es": "apreciar", "zh": "欣赏、认可", "type": "word", "emoji": "", "ex": "Apreciamos su esfuerzo.", "exZh": "我们欣赏他的努力。", "tip": "语篇高频词"},
          {"es": "cumplido", "zh": "达成的", "type": "word", "emoji": "", "ex": "El objetivo está cumplido.", "exZh": "目标已经达成。", "tip": "语篇高频词"},
          {"es": "clinico", "zh": "冷静致命的", "type": "word", "emoji": "", "ex": "Fue un remate clínico.", "exZh": "那是一次冷静致命的射门。", "tip": "语篇高频词"},
          {"es": "florecer", "zh": "绽放、发挥", "type": "word", "emoji": "", "ex": "El equipo floreció en la segunda parte.", "exZh": "球队在下半场绽放光彩。", "tip": "语篇高频词"},
          {"es": "agradecido", "zh": "感激的", "type": "word", "emoji": "", "ex": "Estoy agradecido.", "exZh": "我很感激。", "tip": "语篇高频词"},
          {"es": "significar", "zh": "意味着", "type": "word", "emoji": "", "ex": "Esto significa mucho para mí.", "exZh": "这对我意义重大。", "tip": "语篇高频词"},
          {"es": "unicamente", "zh": "仅仅、只", "type": "word", "emoji": "", "ex": "Queremos ganar únicamente.", "exZh": "我们只想赢。", "tip": "语篇高频词"},
          {"es": "firmar", "zh": "签约", "type": "word", "emoji": "", "ex": "Firmó un contrato nuevo.", "exZh": "他签了一份新合同。", "tip": "语篇高频词"},
          {"es": "finalizar", "zh": "完成终结", "type": "word", "emoji": "", "ex": "Finalizó la jugada con un gol.", "exZh": "他以进球完成了这次进攻。", "tip": "语篇高频词"},
          {"es": "sumar", "zh": "累积、取得", "type": "word", "emoji": "", "ex": "Sumamos tres puntos.", "exZh": "我们拿到了三分。", "tip": "语篇高频词"},
          {"es": "acertar", "zh": "命中、得分", "type": "word", "emoji": "", "ex": "Acertó con el remate.", "exZh": "他射门命中了。", "tip": "语篇高频词"},
          {"es": "encauzar", "zh": "使步入正轨", "type": "word", "emoji": "", "ex": "Encauzaron el partido.", "exZh": "他们让比赛步入正轨。", "tip": "语篇高频词"},
          {"es": "anular", "zh": "取消、判无效", "type": "word", "emoji": "", "ex": "Anularon el gol.", "exZh": "他们判罚进球无效。", "tip": "语篇高频词"},
          {"es": "anunciar", "zh": "宣布", "type": "word", "emoji": "", "ex": "Anunciaron la convocatoria.", "exZh": "他们公布了大名单。", "tip": "语篇高频词"},
          {"es": "aportar", "zh": "贡献、带来", "type": "word", "emoji": "", "ex": "Aporta mucho al equipo.", "exZh": "他为球队贡献很多。", "tip": "语篇高频词"},
          {"es": "identificar", "zh": "认同、识别", "type": "word", "emoji": "", "ex": "Nos identificamos con el club.", "exZh": "我们认同这家俱乐部。", "tip": "语篇高频词"},
          {"es": "brillar", "zh": "闪耀、出色", "type": "word", "emoji": "", "ex": "Brilló en el campo.", "exZh": "他在球场上闪耀。", "tip": "语篇高频词"},
          {"es": "vencer", "zh": "击败", "type": "word", "emoji": "", "ex": "Vencimos al rival.", "exZh": "我们击败了对手。", "tip": "语篇高频词"},
          {"es": "internarse", "zh": "切入、进入", "type": "word", "emoji": "", "ex": "Se internó en el área.", "exZh": "他切入了禁区。", "tip": "语篇高频词"},
          {"es": "senalar", "zh": "判罚、示意", "type": "word", "emoji": "", "ex": "El árbitro señaló la falta.", "exZh": "裁判示意犯规。", "tip": "语篇高频词"},
          {"es": "encadenar", "zh": "连续取得", "type": "word", "emoji": "", "ex": "Encadenan varias victorias.", "exZh": "他们连续取得多场胜利。", "tip": "语篇高频词"},
          {"es": "fraguar", "zh": "铸就、形成", "type": "word", "emoji": "", "ex": "Fraguaron la remontada.", "exZh": "他们铸就了逆转。", "tip": "语篇高频词"},
          {"es": "consecutivo", "zh": "连续的", "type": "word", "emoji": "", "ex": "Es su tercer gol consecutivo.", "exZh": "这是他连续第三个进球。", "tip": "语篇高频词"}
        ]
      },
      {
        id: "HF-15",
        title: "\u8bed\u7bc7\u9ad8\u9891\u8bcd 15",
        items: [
          {"es": "estallar", "zh": "沸腾、爆发", "type": "word", "emoji": "", "ex": "El estadio estalló de alegría.", "exZh": "球场沸腾了。", "tip": "语篇高频词"},
          {"es": "transformar", "zh": "罚进", "type": "word", "emoji": "", "ex": "Transformó el penalti.", "exZh": "他罚进了点球。", "tip": "语篇高频词"},
          {"es": "quedar", "zh": "约见、约定", "type": "word", "emoji": "", "ex": "Quedamos a las seis.", "exZh": "我们约在六点。", "tip": "语篇高频词"},
          {"es": "calentar", "zh": "热身", "type": "word", "emoji": "", "ex": "Calentan antes del partido.", "exZh": "他们赛前热身。", "tip": "语篇高频词"},
          {"es": "agotado", "zh": "精疲力竭的", "type": "word", "emoji": "", "ex": "Está agotado después del partido.", "exZh": "赛后他精疲力竭。", "tip": "语篇高频词"},
          {"es": "despertarse", "zh": "醒来", "type": "word", "emoji": "", "ex": "Se despertó temprano.", "exZh": "他醒得很早。", "tip": "语篇高频词"},
          {"es": "arrepentirse", "zh": "后悔", "type": "word", "emoji": "", "ex": "No se arrepiente.", "exZh": "他不后悔。", "tip": "语篇高频词"},
          {"es": "imponerse", "zh": "战胜、取胜", "type": "word", "emoji": "", "ex": "Se impusieron al rival.", "exZh": "他们战胜了对手。", "tip": "语篇高频词"},
          {"es": "comportar", "zh": "包含、带来", "type": "word", "emoji": "", "ex": "Esto comporta un riesgo.", "exZh": "这带来一定风险。", "tip": "语篇高频词"},
          {"es": "hostil", "zh": "敌对的、不友好的", "type": "word", "emoji": "", "ex": "El ambiente era hostil.", "exZh": "气氛是敌对的。", "tip": "语篇高频词"},
          {"es": "destrozar", "zh": "粉碎、击溃", "type": "word", "emoji": "", "ex": "Destrozaron al rival.", "exZh": "他们击溃了对手。", "tip": "语篇高频词"},
          {"es": "imparable", "zh": "不可阻挡的", "type": "word", "emoji": "", "ex": "Es imparable.", "exZh": "他不可阻挡。", "tip": "语篇高频词"},
          {"es": "vertical", "zh": "直接快速的（打法）", "type": "word", "emoji": "", "ex": "Juegan un fútbol vertical.", "exZh": "他们踢直接快速的足球。", "tip": "语篇高频词"},
          {"es": "desviar", "zh": "改变方向、蹭", "type": "word", "emoji": "", "ex": "Desvió el balón.", "exZh": "他蹭偏了球。", "tip": "语篇高频词"},
          {"es": "provocar", "zh": "造成、制造", "type": "word", "emoji": "", "ex": "Provocó una falta.", "exZh": "他造成了一次犯规。", "tip": "语篇高频词"},
          {"es": "culminar", "zh": "完成、达到高潮", "type": "word", "emoji": "", "ex": "Culminó una gran jugada.", "exZh": "他完成了一次精彩进攻。", "tip": "语篇高频词"},
          {"es": "sensacional", "zh": "精彩的、轰动的", "type": "word", "emoji": "", "ex": "Fue un partido sensacional.", "exZh": "那是一场轰动的比赛。", "tip": "语篇高频词"},
          {"es": "valorar", "zh": "评价、评估", "type": "word", "emoji": "", "ex": "Valoramos su trabajo.", "exZh": "我们评价他的工作。", "tip": "语篇高频词"},
          {"es": "destacar", "zh": "赞扬、突出", "type": "word", "emoji": "", "ex": "Destacó por su juego.", "exZh": "他因出色表现受到赞扬。", "tip": "语篇高频词"},
          {"es": "anotador", "zh": "进球的、得分手", "type": "word", "emoji": "", "ex": "Fue el anotador del gol.", "exZh": "他是进球的功臣。", "tip": "语篇高频词"},
          {"es": "excepcional", "zh": "出众的、例外的", "type": "word", "emoji": "", "ex": "Fue una actuación excepcional.", "exZh": "那是一次出众的表现。", "tip": "语篇高频词"},
          {"es": "sufrir", "zh": "遭受、受伤", "type": "word", "emoji": "", "ex": "Sufrió una lesión.", "exZh": "他遭受了伤病。", "tip": "语篇高频词"},
          {"es": "confirmar", "zh": "确认", "type": "word", "emoji": "", "ex": "Confirmaron la noticia.", "exZh": "他们确认了消息。", "tip": "语篇高频词"}
        ]
      }
    ]
  },
  {
    "id": "TRF",
    "cat": "transfer",
    "title": "转会市场",
    "subtitle": "El mercado de fichajes",
    "desc": "签约、官宣、合同与阵容，看懂球队的人员进出",
    "icon": "签",
    "color": "#c9971b",
    "lessons": [
      {
        "id": "TRF-1",
        "title": "签约与官宣",
        "items": [
          {
            "es": "fichar",
            "zh": "签约、签下",
            "type": "word",
            "emoji": "",
            "ex": "El club fichó al delantero.",
            "exZh": "俱乐部签下了这名前锋。",
            "tip": "转会新闻高频动词"
          },
          {
            "es": "el fichaje",
            "zh": "签约、引进",
            "type": "word",
            "emoji": "",
            "ex": "El fichaje se hizo oficial.",
            "exZh": "这笔签约正式官宣了。",
            "tip": "fichar 的名词形式"
          },
          {
            "es": "el contrato",
            "zh": "合同",
            "type": "word",
            "emoji": "",
            "ex": "Firmó un contrato por tres años.",
            "exZh": "他签了一份三年合同。",
            "tip": ""
          },
          {
            "es": "oficial",
            "zh": "官方的、正式的",
            "type": "word",
            "emoji": "",
            "ex": "Lo anunciaron de forma oficial.",
            "exZh": "他们正式宣布了此事。",
            "tip": ""
          },
          {
            "es": "anunciar",
            "zh": "宣布",
            "type": "word",
            "emoji": "",
            "ex": "El club anunció la llegada del jugador.",
            "exZh": "俱乐部宣布了球员的到来。",
            "tip": ""
          },
          {
            "es": "la cláusula",
            "zh": "条款、违约金条款",
            "type": "word",
            "emoji": "",
            "ex": "La cláusula de rescisión es muy alta.",
            "exZh": "解约金条款非常高。",
            "tip": "cláusula de rescisión = 解约金"
          },
          {
            "es": "firmar",
            "zh": "签署",
            "type": "word",
            "emoji": "",
            "ex": "Vino a firmar el contrato.",
            "exZh": "他来签署合同。",
            "tip": ""
          },
          {
            "es": "el acuerdo",
            "zh": "协议",
            "type": "word",
            "emoji": "",
            "ex": "Llegaron a un acuerdo.",
            "exZh": "他们达成了协议。",
            "tip": ""
          },
          {
            "es": "la incorporación",
            "zh": "加盟、加入",
            "type": "word",
            "emoji": "",
            "ex": "Su incorporación refuerza la plantilla.",
            "exZh": "他的加盟增强了阵容。",
            "tip": ""
          },
          {
            "es": "el traspaso",
            "zh": "转会",
            "type": "word",
            "emoji": "",
            "ex": "El traspaso se cerró por la noche.",
            "exZh": "转会于当晚敲定。",
            "tip": ""
          }
        ]
      },
      {
        "id": "TRF-2",
        "title": "阵容与身份",
        "items": [
          {
            "es": "la plantilla",
            "zh": "阵容",
            "type": "word",
            "emoji": "",
            "ex": "La plantilla cuenta con jóvenes talentos.",
            "exZh": "阵容里有年轻天才。",
            "tip": ""
          },
          {
            "es": "el internacional",
            "zh": "国脚",
            "type": "word",
            "emoji": "",
            "ex": "Es internacional con su selección.",
            "exZh": "他是国家队的国脚。",
            "tip": ""
          },
          {
            "es": "la selección",
            "zh": "国家队、选拔",
            "type": "word",
            "emoji": "",
            "ex": "Juega con la selección española.",
            "exZh": "他效力于西班牙国家队。",
            "tip": ""
          },
          {
            "es": "formar parte de",
            "zh": "成为……的一员",
            "type": "word",
            "emoji": "",
            "ex": "Pasa a formar parte del equipo.",
            "exZh": "他成为球队的一员。",
            "tip": ""
          },
          {
            "es": "madridista",
            "zh": "皇马球迷；皇马的",
            "type": "word",
            "emoji": "",
            "ex": "Los madridistas celebran el fichaje.",
            "exZh": "皇马球迷们庆祝这笔签约。",
            "tip": ""
          },
          {
            "es": "aportar",
            "zh": "贡献、带来",
            "type": "word",
            "emoji": "",
            "ex": "Aporta experiencia al vestuario.",
            "exZh": "他为更衣室带来经验。",
            "tip": ""
          },
          {
            "es": "excepcional",
            "zh": "出众的、例外的",
            "type": "word",
            "emoji": "",
            "ex": "Es un talento excepcional.",
            "exZh": "他是个出众的天才。",
            "tip": ""
          },
          {
            "es": "el delantero",
            "zh": "前锋",
            "type": "word",
            "emoji": "",
            "ex": "Buscan un delantero centro.",
            "exZh": "他们在找一名中锋。",
            "tip": ""
          },
          {
            "es": "el lateral",
            "zh": "边后卫",
            "type": "word",
            "emoji": "",
            "ex": "El lateral sube mucho por la banda.",
            "exZh": "这名边后卫经常沿边路插上。",
            "tip": ""
          },
          {
            "es": "el regreso",
            "zh": "回归",
            "type": "word",
            "emoji": "",
            "ex": "Su regreso ilusiona a la afición.",
            "exZh": "他的回归让球迷充满期待。",
            "tip": ""
          }
        ]
      }
    ]
  },
  {
    "id": "INJ",
    "cat": "injury",
    "title": "伤病与康复",
    "subtitle": "Lesiones y recuperación",
    "desc": "伤病公告、手术、康复与复出，读懂球队医疗动态",
    "icon": "康",
    "color": "#e0732c",
    "lessons": [
      {
        "id": "INJ-1",
        "title": "伤病与医疗",
        "items": [
          {
            "es": "la lesión",
            "zh": "伤病",
            "type": "word",
            "emoji": "",
            "ex": "Sufrió una lesión en el partido.",
            "exZh": "他在比赛中受伤了。",
            "tip": ""
          },
          {
            "es": "sufrir",
            "zh": "遭受、受伤",
            "type": "word",
            "emoji": "",
            "ex": "Sufrió una rotura de ligamento.",
            "exZh": "他遭遇韧带撕裂。",
            "tip": ""
          },
          {
            "es": "los servicios médicos",
            "zh": "医疗部门",
            "type": "word",
            "emoji": "",
            "ex": "Los servicios médicos lo evaluaron.",
            "exZh": "医疗部门对他进行了评估。",
            "tip": ""
          },
          {
            "es": "la operación",
            "zh": "手术",
            "type": "word",
            "emoji": "",
            "ex": "Se sometió a una operación.",
            "exZh": "他接受了手术。",
            "tip": ""
          },
          {
            "es": "el parte médico",
            "zh": "医疗报告",
            "type": "word",
            "emoji": "",
            "ex": "El parte médico oficial lo confirmó.",
            "exZh": "官方医疗报告证实了这一点。",
            "tip": ""
          },
          {
            "es": "la recuperación",
            "zh": "康复",
            "type": "word",
            "emoji": "",
            "ex": "Su recuperación va según lo previsto.",
            "exZh": "他的康复按预期进行。",
            "tip": ""
          },
          {
            "es": "la evolución",
            "zh": "恢复进展、演变",
            "type": "word",
            "emoji": "",
            "ex": "La evolución es positiva.",
            "exZh": "恢复进展良好。",
            "tip": ""
          },
          {
            "es": "la baja",
            "zh": "缺阵、伤停",
            "type": "word",
            "emoji": "",
            "ex": "Está de baja por lesión.",
            "exZh": "他因伤缺阵。",
            "tip": ""
          },
          {
            "es": "el esguince",
            "zh": "扭伤",
            "type": "word",
            "emoji": "",
            "ex": "Tiene un esguince de tobillo.",
            "exZh": "他脚踝扭伤了。",
            "tip": ""
          },
          {
            "es": "la rotura",
            "zh": "撕裂、断裂",
            "type": "word",
            "emoji": "",
            "ex": "Tiene una rotura del ligamento cruzado.",
            "exZh": "他十字韧带撕裂。",
            "tip": ""
          }
        ]
      },
      {
        "id": "INJ-2",
        "title": "复出与登场",
        "items": [
          {
            "es": "la convocatoria",
            "zh": "征召、大名单",
            "type": "word",
            "emoji": "",
            "ex": "Vuelve a la convocatoria.",
            "exZh": "他重回大名单。",
            "tip": ""
          },
          {
            "es": "finalizar",
            "zh": "完成、结束",
            "type": "word",
            "emoji": "",
            "ex": "Finalizó la temporada con el equipo.",
            "exZh": "他与球队结束了本赛季。",
            "tip": ""
          },
          {
            "es": "los terrenos de juego",
            "zh": "球场、场地",
            "type": "word",
            "emoji": "",
            "ex": "Ya pisa los terrenos de juego.",
            "exZh": "他已重新踏上球场。",
            "tip": ""
          },
          {
            "es": "la victoria",
            "zh": "胜利",
            "type": "word",
            "emoji": "",
            "ex": "Consiguieron la victoria.",
            "exZh": "他们取得了胜利。",
            "tip": ""
          },
          {
            "es": "el minuto",
            "zh": "分钟",
            "type": "word",
            "emoji": "",
            "ex": "En el minuto ochenta volvió a jugar.",
            "exZh": "第80分钟他重新上场。",
            "tip": ""
          },
          {
            "es": "seguir",
            "zh": "继续",
            "type": "word",
            "emoji": "",
            "ex": "Seguirá entrenando con el grupo.",
            "exZh": "他将继续随队训练。",
            "tip": ""
          },
          {
            "es": "decisivo",
            "zh": "决定性的",
            "type": "word",
            "emoji": "",
            "ex": "Fue decisivo en la victoria.",
            "exZh": "他在胜利中起了决定性作用。",
            "tip": ""
          },
          {
            "es": "el encuentro",
            "zh": "比赛、对决",
            "type": "word",
            "emoji": "",
            "ex": "Jugó todo el encuentro.",
            "exZh": "他踢满了整场比赛。",
            "tip": ""
          },
          {
            "es": "volver",
            "zh": "回归、返回",
            "type": "word",
            "emoji": "",
            "ex": "Vuelve tras tres meses de baja.",
            "exZh": "他在缺阵三个月后回归。",
            "tip": ""
          },
          {
            "es": "estar disponible",
            "zh": "可用、可出场",
            "type": "word",
            "emoji": "",
            "ex": "Ya está disponible para jugar.",
            "exZh": "他已可以出场。",
            "tip": ""
          }
        ]
      }
    ]
  },
  {
    "id": "ACA",
    "cat": "academy",
    "title": "青训与小将",
    "subtitle": "La cantera",
    "desc": "青训体系、青年队与一线队新星，看豪门如何造星",
    "icon": "青",
    "color": "#2e9e8f",
    "lessons": [
      {
        "id": "ACA-1",
        "title": "青训体系",
        "items": [
          {
            "es": "la cantera",
            "zh": "青训营",
            "type": "word",
            "emoji": "",
            "ex": "Salió de la cantera del club.",
            "exZh": "他出自俱乐部青训营。",
            "tip": ""
          },
          {
            "es": "el canterano",
            "zh": "青训球员",
            "type": "word",
            "emoji": "",
            "ex": "Es un canterano de La Masia.",
            "exZh": "他是拉玛西亚的青训球员。",
            "tip": ""
          },
          {
            "es": "la academia",
            "zh": "学院",
            "type": "word",
            "emoji": "",
            "ex": "La academia forma a los jóvenes.",
            "exZh": "学院培养年轻人。",
            "tip": ""
          },
          {
            "es": "el filial",
            "zh": "预备队",
            "type": "word",
            "emoji": "",
            "ex": "Juega en el filial.",
            "exZh": "他在预备队踢球。",
            "tip": ""
          },
          {
            "es": "ascender",
            "zh": "升入、晋级",
            "type": "word",
            "emoji": "",
            "ex": "Ascendió al primer equipo.",
            "exZh": "他升入了一线队。",
            "tip": ""
          },
          {
            "es": "el debut",
            "zh": "首秀",
            "type": "word",
            "emoji": "",
            "ex": "Hizo su debut con el equipo.",
            "exZh": "他完成了球队首秀。",
            "tip": ""
          },
          {
            "es": "formar",
            "zh": "培养、组成",
            "type": "word",
            "emoji": "",
            "ex": "El club forma talento joven.",
            "exZh": "俱乐部培养年轻天才。",
            "tip": ""
          },
          {
            "es": "el juvenil",
            "zh": "青年队、青少年",
            "type": "word",
            "emoji": "",
            "ex": "Viene del juvenil.",
            "exZh": "他来自青年队。",
            "tip": ""
          },
          {
            "es": "promocionar",
            "zh": "晋升、提拔",
            "type": "word",
            "emoji": "",
            "ex": "Lo promocionaron al primer equipo.",
            "exZh": "他被提拔到一线队。",
            "tip": ""
          },
          {
            "es": "la formación",
            "zh": "培养、训练",
            "type": "word",
            "emoji": "",
            "ex": "Su formación fue impecable.",
            "exZh": "他的培养过程无可挑剔。",
            "tip": ""
          }
        ]
      },
      {
        "id": "ACA-2",
        "title": "新星与赛场",
        "items": [
          {
            "es": "el talento",
            "zh": "天赋、天才",
            "type": "word",
            "emoji": "",
            "ex": "Es un talento excepcional.",
            "exZh": "他是个出众的天才。",
            "tip": ""
          },
          {
            "es": "el triunfo",
            "zh": "胜利",
            "type": "word",
            "emoji": "",
            "ex": "Fue un triunfo histórico.",
            "exZh": "这是一场历史性的胜利。",
            "tip": ""
          },
          {
            "es": "abrir el marcador",
            "zh": "首开纪录",
            "type": "word",
            "emoji": "",
            "ex": "Abrió el marcador en el minuto cinco.",
            "exZh": "他在第5分钟首开纪录。",
            "tip": ""
          },
          {
            "es": "mano a mano",
            "zh": "单刀",
            "type": "word",
            "emoji": "",
            "ex": "Se fue mano a mano con el portero.",
            "exZh": "他单刀面对门将。",
            "tip": ""
          },
          {
            "es": "por delante",
            "zh": "领先",
            "type": "word",
            "emoji": "",
            "ex": "El equipo se puso por delante.",
            "exZh": "球队取得领先。",
            "tip": ""
          },
          {
            "es": "el palo",
            "zh": "门柱",
            "type": "word",
            "emoji": "",
            "ex": "El balón pegó en el palo.",
            "exZh": "球打在门柱上。",
            "tip": ""
          },
          {
            "es": "desviar",
            "zh": "改变方向、蹭",
            "type": "word",
            "emoji": "",
            "ex": "Desvió el balón con la cabeza.",
            "exZh": "他用头把球蹭了一下。",
            "tip": ""
          },
          {
            "es": "el título",
            "zh": "冠军、头衔",
            "type": "word",
            "emoji": "",
            "ex": "Ganaron el título de liga.",
            "exZh": "他们赢得了联赛冠军。",
            "tip": ""
          },
          {
            "es": "a pesar de",
            "zh": "尽管",
            "type": "word",
            "emoji": "",
            "ex": "A pesar de su edad, jugó muy bien.",
            "exZh": "尽管年纪小，他踢得很好。",
            "tip": ""
          },
          {
            "es": "Di Stéfano",
            "zh": "迪斯蒂法诺",
            "type": "word",
            "emoji": "",
            "ex": "Di Stéfano es una leyenda del club.",
            "exZh": "迪斯蒂法诺是俱乐部的传奇。",
            "tip": ""
          }
        ]
      }
    ]
  },
  {
    "id": "COA",
    "cat": "coach",
    "title": "教练与换帅",
    "subtitle": "Entrenadores",
    "desc": "换帅、教练发布会与战术思路，听懂主帅的话",
    "icon": "帅",
    "color": "#5b6fc0",
    "lessons": [
      {
        "id": "COA-1",
        "title": "换帅与任命",
        "items": [
          {
            "es": "el entrenador",
            "zh": "教练",
            "type": "word",
            "emoji": "",
            "ex": "El entrenador dio las instrucciones.",
            "exZh": "教练下达了指令。",
            "tip": ""
          },
          {
            "es": "el técnico",
            "zh": "教练、主教练",
            "type": "word",
            "emoji": "",
            "ex": "El técnico regresa al banquillo.",
            "exZh": "主教练回到教练席。",
            "tip": ""
          },
          {
            "es": "el banquillo",
            "zh": "教练席、替补席",
            "type": "word",
            "emoji": "",
            "ex": "Vuelve al banquillo.",
            "exZh": "他重回教练席。",
            "tip": ""
          },
          {
            "es": "anunciar",
            "zh": "宣布",
            "type": "word",
            "emoji": "",
            "ex": "Anunciaron al nuevo entrenador.",
            "exZh": "他们宣布了新教练。",
            "tip": ""
          },
          {
            "es": "nombrar",
            "zh": "任命",
            "type": "word",
            "emoji": "",
            "ex": "Lo nombraron entrenador del primer equipo.",
            "exZh": "他被任命为一线队教练。",
            "tip": ""
          },
          {
            "es": "la destitución",
            "zh": "解雇、免职",
            "type": "word",
            "emoji": "",
            "ex": "La destitución se oficializó hoy.",
            "exZh": "解雇今天正式生效。",
            "tip": ""
          },
          {
            "es": "cesar",
            "zh": "解职、停止",
            "type": "word",
            "emoji": "",
            "ex": "Cesó en su cargo.",
            "exZh": "他被解职了。",
            "tip": ""
          },
          {
            "es": "sustituir",
            "zh": "接替、替换",
            "type": "word",
            "emoji": "",
            "ex": "Sustituyó al anterior técnico.",
            "exZh": "他接替了前任教练。",
            "tip": ""
          },
          {
            "es": "el relevo",
            "zh": "接替、换人",
            "type": "word",
            "emoji": "",
            "ex": "Tomó el relevo del entrenador saliente.",
            "exZh": "他接替了离任的教练。",
            "tip": ""
          },
          {
            "es": "oficial",
            "zh": "官方的、正式的",
            "type": "word",
            "emoji": "",
            "ex": "Es una decisión oficial del club.",
            "exZh": "这是俱乐部的官方决定。",
            "tip": ""
          }
        ]
      },
      {
        "id": "COA-2",
        "title": "战术与目标",
        "items": [
          {
            "es": "la táctica",
            "zh": "战术",
            "type": "word",
            "emoji": "",
            "ex": "Cambió la táctica del equipo.",
            "exZh": "他改变了球队的战术。",
            "tip": ""
          },
          {
            "es": "la formación",
            "zh": "阵型、培养",
            "type": "word",
            "emoji": "",
            "ex": "Usó una formación de cuatro defensas.",
            "exZh": "他用了四后卫阵型。",
            "tip": ""
          },
          {
            "es": "el objetivo",
            "zh": "目标",
            "type": "word",
            "emoji": "",
            "ex": "El objetivo es ganar la liga.",
            "exZh": "目标是赢得联赛。",
            "tip": ""
          },
          {
            "es": "la clasificación",
            "zh": "排名",
            "type": "word",
            "emoji": "",
            "ex": "Subieron en la clasificación.",
            "exZh": "他们排名上升了。",
            "tip": ""
          },
          {
            "es": "sumar",
            "zh": "累积、取得",
            "type": "word",
            "emoji": "",
            "ex": "Sumaron tres puntos.",
            "exZh": "他们拿到了三分。",
            "tip": ""
          },
          {
            "es": "la dinámica",
            "zh": "节奏、状态",
            "type": "word",
            "emoji": "",
            "ex": "La dinámica del equipo es positiva.",
            "exZh": "球队的状态很好。",
            "tip": ""
          },
          {
            "es": "desde que",
            "zh": "自从",
            "type": "word",
            "emoji": "",
            "ex": "Desde que llegó, el equipo mejoró.",
            "exZh": "自从他到来，球队进步了。",
            "tip": ""
          },
          {
            "es": "a pesar de",
            "zh": "尽管",
            "type": "word",
            "emoji": "",
            "ex": "A pesar de las críticas, sigue firme.",
            "exZh": "尽管有批评，他依然坚定。",
            "tip": ""
          },
          {
            "es": "la temporada",
            "zh": "赛季",
            "type": "word",
            "emoji": "",
            "ex": "Es su primera temporada como técnico.",
            "exZh": "这是他执教的第一个赛季。",
            "tip": ""
          },
          {
            "es": "el parón",
            "zh": "间歇期",
            "type": "word",
            "emoji": "",
            "ex": "Tras el parón, vuelve la liga.",
            "exZh": "间歇期后联赛回归。",
            "tip": ""
          }
        ]
      }
    ]
  }
];

// 过滤掉任何无效条目（防空数据）
COURSES.forEach(c => c.lessons.forEach(l => {
  l.items = l.items.filter(it => it && it.es && it.zh);
}));

const CATS = {
  football: { name: '足球术语', icon: '足', color: '#2f9e5e' },
  interview: { name: '赛后采访', icon: '访', color: '#a855c7' },
  daily: { name: '球迷生活', icon: '迷', color: '#3b82c4' },
  grammar: { name: '语法句型', icon: '语', color: '#6b6bb5' }
};

const ALL_ITEMS = [];
const ALL_LESSONS = [];
COURSES.forEach(c => c.lessons.forEach(l => {
  ALL_LESSONS.push({ ...l, course: c });
  l.items.forEach(it => {
    ALL_ITEMS.push({ ...it, courseId: c.id, lessonId: l.id, cat: c.cat });
  });
}));

const TOTAL_LESSONS = COURSES.reduce((s, c) => s + c.lessons.length, 0);
const TOTAL_ITEMS = ALL_ITEMS.length;

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { COURSES, CATS, ALL_ITEMS, ALL_LESSONS, TOTAL_LESSONS, TOTAL_ITEMS };
}
