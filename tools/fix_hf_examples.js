/* 为语篇高频词课程写准确的短例句（西语+中文一一对应），替换自动抽取的错位例句 */
const fs = require('fs');
const path = require('path');
const BASE = path.join(__dirname, '..');

// 每个词 [西语例句, 中文例句] —— 短、准、初学者友好
const EX = {
  'seguir': ['Hay que seguir trabajando.', '必须继续努力。'],
  'increible': ['El ambiente es increíble.', '气氛不可思议。'],
  'mantener': ['Debemos mantener la calma.', '我们必须保持冷静。'],
  'recordar': ['Recuerdo aquel partido.', '我记得那场比赛。'],
  'inolvidable': ['Fue una noche inolvidable.', '那是一个难忘的夜晚。'],
  'cerrado': ['El equipo jugó cerrado atrás.', '球队在后场收缩防守。'],
  'decisivo': ['Mbappé es decisivo.', '姆巴佩起到决定性作用。'],
  'arriba': ['Tenemos jugadores arriba.', '我们前场有球员。'],
  'aprovechar': ['Hay que aprovechar la ocasión.', '要把握住机会。'],
  'conseguir': ['Conseguimos la victoria.', '我们取得了胜利。'],
  'reforzar': ['Quieren reforzar la plantilla.', '他们想加强阵容。'],
  'adelantar': ['Se adelantaron en el marcador.', '他们领先了比分。'],
  'mostrar': ['Quieren mostrar su nivel.', '他们想展示自己的水平。'],
  'apoyar': ['La afición nos apoya.', '球迷支持我们。'],
  'golear': ['Golearon al rival.', '他们大胜对手。'],
  'definitivo': ['Fue un gol definitivo.', '那是一粒锁定胜局的球。'],
  'validar': ['El VAR validó el gol.', 'VAR 确认进球有效。'],
  'cuartos': ['Están en cuartos de final.', '他们进入了八强。'],
  'superar': ['Superen este partido.', '挺过这场比赛。'],
  'rojiblanco': ['Es un equipo rojiblanco.', '这是一支红白军团（马竞）的球队。'],
  'comparecer': ['Compareció ante los medios.', '他出席了媒体见面会。'],
  'divertirse': ['Los jugadores se divirtieron.', '球员们玩得很开心。'],
  'regresar': ['Regresa al equipo.', '他回归球队。'],
  'apreciar': ['Apreciamos su esfuerzo.', '我们欣赏他的努力。'],
  'cumplido': ['El objetivo está cumplido.', '目标已经达成。'],
  'clinico': ['Fue un remate clínico.', '那是一次冷静致命的射门。'],
  'florecer': ['El equipo floreció en la segunda parte.', '球队在下半场绽放光彩。'],
  'agradecido': ['Estoy agradecido.', '我很感激。'],
  'significar': ['Esto significa mucho para mí.', '这对我意义重大。'],
  'unicamente': ['Queremos ganar únicamente.', '我们只想赢。'],
  'firmar': ['Firmó un contrato nuevo.', '他签了一份新合同。'],
  'finalizar': ['Finalizó la jugada con un gol.', '他以进球完成了这次进攻。'],
  'sumar': ['Sumamos tres puntos.', '我们拿到了三分。'],
  'acertar': ['Acertó con el remate.', '他射门命中了。'],
  'encauzar': ['Encauzaron el partido.', '他们让比赛步入正轨。'],
  'anular': ['Anularon el gol.', '他们判罚进球无效。'],
  'anunciar': ['Anunciaron la convocatoria.', '他们公布了大名单。'],
  'aportar': ['Aporta mucho al equipo.', '他为球队贡献很多。'],
  'identificar': ['Nos identificamos con el club.', '我们认同这家俱乐部。'],
  'brillar': ['Brilló en el campo.', '他在球场上闪耀。'],
  'vencer': ['Vencimos al rival.', '我们击败了对手。'],
  'internarse': ['Se internó en el área.', '他切入了禁区。'],
  'senalar': ['El árbitro señaló la falta.', '裁判示意犯规。'],
  'encadenar': ['Encadenan varias victorias.', '他们连续取得多场胜利。'],
  'fraguar': ['Fraguaron la remontada.', '他们铸就了逆转。'],
  'consecutivo': ['Es su tercer gol consecutivo.', '这是他连续第三个进球。'],
  'estallar': ['El estadio estalló de alegría.', '球场沸腾了。'],
  'transformar': ['Transformó el penalti.', '他罚进了点球。'],
  'quedar': ['Quedamos a las seis.', '我们约在六点。'],
  'calentar': ['Calentan antes del partido.', '他们赛前热身。'],
  'agotado': ['Está agotado después del partido.', '赛后他精疲力竭。'],
  'despertarse': ['Se despertó temprano.', '他醒得很早。'],
  'arrepentirse': ['No se arrepiente.', '他不后悔。'],
  'imponerse': ['Se impusieron al rival.', '他们战胜了对手。'],
  'comportar': ['Esto comporta un riesgo.', '这带来一定风险。'],
  'hostil': ['El ambiente era hostil.', '气氛是敌对的。'],
  'destrozar': ['Destrozaron al rival.', '他们击溃了对手。'],
  'imparable': ['Es imparable.', '他不可阻挡。'],
  'vertical': ['Juegan un fútbol vertical.', '他们踢直接快速的足球。'],
  'desviar': ['Desvió el balón.', '他蹭偏了球。'],
  'provocar': ['Provocó una falta.', '他造成了一次犯规。'],
  'culminar': ['Culminó una gran jugada.', '他完成了一次精彩进攻。'],
  'sensacional': ['Fue un partido sensacional.', '那是一场轰动的比赛。'],
  'valorar': ['Valoramos su trabajo.', '我们评价他的工作。'],
  'destacar': ['Destacó por su juego.', '他因出色表现受到赞扬。'],
  'anotador': ['Fue el anotador del gol.', '他是进球的功臣。'],
  'excepcional': ['Fue una actuación excepcional.', '那是一次出众的表现。'],
  'sufrir': ['Sufrió una lesión.', '他遭受了伤病。'],
  'confirmar': ['Confirmaron la noticia.', '他们确认了消息。']
};

const fp = path.join(BASE, 'js/data.js');
let src = fs.readFileSync(fp, 'utf8');
// 逐句替换：找到 HF 课程每个 item 的 ex/exZh
const hfStart = src.indexOf("id: 'HF'");
if (hfStart < 0) throw new Error('未找到HF课程');
const hfEnd = src.indexOf('\n];', hfStart);
let hf = src.slice(hfStart, hfEnd);
let fixed = 0, missing = [];
Object.keys(EX).forEach(w => {
  const [ex, exZh] = EX[w];
  // 精确匹配该 es 的 item 行里的 ex/exZh（JSON 格式 "ex": "...", "exZh": "..."）
  const re = new RegExp('("es": "' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '",[\\s\\S]{0,400}?)"ex": "[^"]*",\\s*"exZh": "[^"]*"');
  const m = hf.match(re);
  if (m) {
    const repl = m[0].replace(/"ex": "[^"]*"/, '"ex": ' + JSON.stringify(ex)).replace(/"exZh": "[^"]*"/, '"exZh": ' + JSON.stringify(exZh));
    hf = hf.replace(m[0], repl);
    fixed++;
  } else missing.push(w);
});
src = src.slice(0, hfStart) + hf + src.slice(hfEnd);
fs.writeFileSync(fp, src, 'utf8');
console.log('已修正例句:', fixed, '| 未匹配:', missing.length, missing.join(','));
