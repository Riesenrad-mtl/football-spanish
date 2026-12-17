/* 从零重建“语篇高频词”课程块：内置准确例句，输出干净 JSON，避免正则二次破坏 */
const fs = require('fs');
const path = require('path');
const BASE = path.join(__dirname, '..');

const RAW = [
  ['seguir','继续','Hay que seguir trabajando.','必须继续努力。'],
  ['increible','难以置信的','El ambiente es increíble.','气氛不可思议。'],
  ['mantener','保持','Debemos mantener la calma.','我们必须保持冷静。'],
  ['recordar','记得','Recuerdo aquel partido.','我记得那场比赛。'],
  ['inolvidable','难忘的','Fue una noche inolvidable.','那是一个难忘的夜晚。'],
  ['cerrado','收缩防守的','El equipo jugó cerrado atrás.','球队在后场收缩防守。'],
  ['decisivo','决定性的','Mbappé es decisivo.','姆巴佩起到决定性作用。'],
  ['arriba','前场','Tenemos jugadores arriba.','我们前场有球员。'],
  ['aprovechar','利用、把握','Hay que aprovechar la ocasión.','要把握住机会。'],
  ['conseguir','取得、获得','Conseguimos la victoria.','我们取得了胜利。'],
  ['reforzar','加强','Quieren reforzar la plantilla.','他们想加强阵容。'],
  ['adelantar','使领先','Se adelantaron en el marcador.','他们领先了比分。'],
  ['mostrar','展示、证明','Quieren mostrar su nivel.','他们想展示自己的水平。'],
  ['apoyar','支持','La afición nos apoya.','球迷支持我们。'],
  ['golear','大胜、狂胜','Golearon al rival.','他们大胜对手。'],
  ['definitivo','锁定胜局的','Fue un gol definitivo.','那是一粒锁定胜局的球。'],
  ['validar','确认有效','El VAR validó el gol.','VAR 确认进球有效。'],
  ['cuartos','八强','Están en cuartos de final.','他们进入了八强。'],
  ['superar','通过、克服','Quieren superar este partido.','他们想挺过这场比赛。'],
  ['rojiblanco','红白军团（马竞）的','Es un equipo rojiblanco.','这是一支红白军团（马竞）的球队。'],
  ['comparecer','出席（媒体见面）','Compareció ante los medios.','他出席了媒体见面会。'],
  ['divertirse','享受、玩得开心','Los jugadores se divirtieron.','球员们玩得很开心。'],
  ['regresar','回归','Regresa al equipo.','他回归球队。'],
  ['apreciar','欣赏、认可','Apreciamos su esfuerzo.','我们欣赏他的努力。'],
  ['cumplido','达成的','El objetivo está cumplido.','目标已经达成。'],
  ['clinico','冷静致命的','Fue un remate clínico.','那是一次冷静致命的射门。'],
  ['florecer','绽放、发挥','El equipo floreció en la segunda parte.','球队在下半场绽放光彩。'],
  ['agradecido','感激的','Estoy agradecido.','我很感激。'],
  ['significar','意味着','Esto significa mucho para mí.','这对我意义重大。'],
  ['unicamente','仅仅、只','Queremos ganar únicamente.','我们只想赢。'],
  ['firmar','签约','Firmó un contrato nuevo.','他签了一份新合同。'],
  ['finalizar','完成终结','Finalizó la jugada con un gol.','他以进球完成了这次进攻。'],
  ['sumar','累积、取得','Sumamos tres puntos.','我们拿到了三分。'],
  ['acertar','命中、得分','Acertó con el remate.','他射门命中了。'],
  ['encauzar','使步入正轨','Encauzaron el partido.','他们让比赛步入正轨。'],
  ['anular','取消、判无效','Anularon el gol.','他们判罚进球无效。'],
  ['anunciar','宣布','Anunciaron la convocatoria.','他们公布了大名单。'],
  ['aportar','贡献、带来','Aporta mucho al equipo.','他为球队贡献很多。'],
  ['identificar','认同、识别','Nos identificamos con el club.','我们认同这家俱乐部。'],
  ['brillar','闪耀、出色','Brilló en el campo.','他在球场上闪耀。'],
  ['vencer','击败','Vencimos al rival.','我们击败了对手。'],
  ['internarse','切入、进入','Se internó en el área.','他切入了禁区。'],
  ['senalar','判罚、示意','El árbitro señaló la falta.','裁判示意犯规。'],
  ['encadenar','连续取得','Encadenan varias victorias.','他们连续取得多场胜利。'],
  ['fraguar','铸就、形成','Fraguaron la remontada.','他们铸就了逆转。'],
  ['consecutivo','连续的','Es su tercer gol consecutivo.','这是他连续第三个进球。'],
  ['estallar','沸腾、爆发','El estadio estalló de alegría.','球场沸腾了。'],
  ['transformar','罚进','Transformó el penalti.','他罚进了点球。'],
  ['quedar','约见、约定','Quedamos a las seis.','我们约在六点。'],
  ['calentar','热身','Calentan antes del partido.','他们赛前热身。'],
  ['agotado','精疲力竭的','Está agotado después del partido.','赛后他精疲力竭。'],
  ['despertarse','醒来','Se despertó temprano.','他醒得很早。'],
  ['arrepentirse','后悔','No se arrepiente.','他不后悔。'],
  ['imponerse','战胜、取胜','Se impusieron al rival.','他们战胜了对手。'],
  ['comportar','包含、带来','Esto comporta un riesgo.','这带来一定风险。'],
  ['hostil','敌对的、不友好的','El ambiente era hostil.','气氛是敌对的。'],
  ['destrozar','粉碎、击溃','Destrozaron al rival.','他们击溃了对手。'],
  ['imparable','不可阻挡的','Es imparable.','他不可阻挡。'],
  ['vertical','直接快速的（打法）','Juegan un fútbol vertical.','他们踢直接快速的足球。'],
  ['desviar','改变方向、蹭','Desvió el balón.','他蹭偏了球。'],
  ['provocar','造成、制造','Provocó una falta.','他造成了一次犯规。'],
  ['culminar','完成、达到高潮','Culminó una gran jugada.','他完成了一次精彩进攻。'],
  ['sensacional','精彩的、轰动的','Fue un partido sensacional.','那是一场轰动的比赛。'],
  ['valorar','评价、评估','Valoramos su trabajo.','我们评价他的工作。'],
  ['destacar','赞扬、突出','Destacó por su juego.','他因出色表现受到赞扬。'],
  ['anotador','进球的、得分手','Fue el anotador del gol.','他是进球的功臣。'],
  ['excepcional','出众的、例外的','Fue una actuación excepcional.','那是一次出众的表现。'],
  ['sufrir','遭受、受伤','Sufrió una lesión.','他遭受了伤病。'],
  ['confirmar','确认','Confirmaron la noticia.','他们确认了消息。']
];

const PER = 12;
const lessons = [];
for (let i = 0; i < RAW.length; i += PER) {
  const no = Math.floor(i / PER) + 1;
  lessons.push({
    id: 'HF-' + no,
    title: '语篇高频词 ' + no,
    items: RAW.slice(i, i + PER).map(r => ({
      es: r[0], zh: r[1], type: 'word', emoji: '',
      ex: r[2], exZh: r[3], tip: '真实语篇高频词'
    }))
  });
}

const block = `  /* ===== 语篇高频词专项（课程与真实语料打通） ===== */
  {
    id: 'HF', cat: 'football', title: '语篇高频词', subtitle: 'Palabras frecuentes',
    desc: '这些词在真实语篇里反复出现，例句短小易记', icon: '频', color: '#c0392b',
    lessons: ${JSON.stringify(lessons, null, 2).split('\n').join('\n    ')}
  }`;

const fp = path.join(BASE, 'js/data.js');
let src = fs.readFileSync(fp, 'utf8');
const marker = '  /* ===== 语篇高频词专项';
const mStart = src.indexOf(marker);
if (mStart < 0) throw new Error('未找到HF块起点');
const mEnd = src.indexOf('\n];', mStart);
if (mEnd < 0) throw new Error('未找到COURSES数组结尾');
// 保留 mStart 前的逗号（原 523 行 },），替换整块
src = src.slice(0, mStart) + block + '\n' + src.slice(mEnd + 1);
fs.writeFileSync(fp, src, 'utf8');
console.log('重建完成：' + lessons.length + ' 关 / ' + RAW.length + ' 词');
