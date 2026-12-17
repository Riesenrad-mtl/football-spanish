/* 给无可点词的语篇补充重点词（form 均为正文中出现的变体） */
const fs = require('fs');
const path = '/workspace/绿茵西语/js/passages.js';
const PASSAGES = require(path).PASSAGES;

// id -> 每段要补的词 [{w, m, form:[在正文出现的词]}]
const fixes = {
  'PG-REAL3-C007': {
    0: [{w:'el aplazamiento',m:'延期',form:['aplazamiento']},{w:'la resolución',m:'裁决',form:['resolución']}],
    1: [{w:'la solicitud',m:'申请',form:['solicitud']},{w:'el equipo',m:'球队',form:['equipos']}],
    2: [{w:'el minuto de silencio',m:'默哀一分钟',form:['minuto de silencio']},{w:'el duelo',m:'哀悼',form:['duelo']}],
    3: [{w:'las fechas',m:'日期',form:['fechas']},{w:'próximamente',m:'不久、即将',form:['próximamente']}]
  },
  'PG-Z018': {
    0: [{w:'el defensa',m:'后卫',form:['defensa']},{w:'anticiparse',m:'预判、抢先',form:['anticiparse']},{w:'el delantero',m:'前锋',form:['delantero']}],
    1: [{w:'el atacante',m:'进攻球员',form:['atacante']},{w:'presionar',m:'逼抢、施压',form:['presionar']},{w:'el espacio',m:'空间',form:['espacio']}],
    2: [{w:'subir al ataque',m:'插上进攻',form:['subir al ataque']},{w:'asegurar',m:'确保、守住',form:['asegurar']},{w:'la zona',m:'区域',form:['zona']}],
    3: [{w:'confiar',m:'信任',form:['confíen']},{w:'ayudar',m:'帮助',form:['ayudar']}]
  },
  'PG-NS-AC003': {
    0: [{w:'la cantera',m:'青训营',form:['cantera']},{w:'la jornada',m:'比赛轮次',form:['jornada']}],
    1: [{w:'los puntos',m:'积分',form:['puntos']},{w:'conseguir',m:'取得',form:['consiguieron']}],
    2: [{w:'el filial',m:'预备队',form:['filial']},{w:'los goleadores',m:'进球者',form:['goleadores']}]
  },
  'PG-NS-CO006': {
    0: [{w:'anunciar',m:'宣布',form:['anunciado']},{w:'el técnico',m:'教练',form:['técnico']},{w:'la temporada',m:'赛季',form:['temporada']}],
    1: [{w:'la campaña',m:'赛季、征程',form:['campaña']},{w:'el empate',m:'平局',form:['empate']}],
    2: [{w:'sustituir',m:'接替',form:['sustituye']},{w:'la experiencia',m:'经验',form:['experiencia']}]
  },
  'PG-NS-CO012': {
    0: [{w:'el palmarés',m:'荣誉簿、夺冠记录',form:['palmarés']},{w:'el triunfo',m:'胜利',form:['triunfo']},{w:'la supercopa',m:'超级杯',form:['Supercopa']}]
  },
  'PG-NS-IN019': {
    0: [{w:'las pruebas médicas',m:'医疗检查',form:['pruebas médicas']},{w:'la jugadora',m:'女球员',form:['jugadora']}],
    1: [{w:'el tratamiento',m:'治疗',form:['tratamiento']},{w:'la recuperación',m:'康复',form:['recuperación']},{w:'conservador',m:'保守的',form:['conservador']}]
  }
};

let fixedParas = 0, addedWords = 0;
Object.entries(fixes).forEach(([id, paraMap]) => {
  const p = PASSAGES.find(x => x.id === id);
  if (!p) { console.log('未找到语篇', id); return; }
  Object.entries(paraMap).forEach(([pi, words]) => {
    const pa = p.paras[+pi];
    if (!pa) return;
    pa.words = pa.words || [];
    words.forEach(w => {
      // 确认 form 能在正文匹配
      const hit = w.form.some(f => pa.es.toLowerCase().indexOf(f.toLowerCase()) >= 0);
      if (!hit) { console.log('  跳过（form不匹配）', id, '段'+(+pi+1), w.w, w.form); return; }
      pa.words.push({ w: w.w, m: w.m, form: w.form });
      addedWords++;
    });
    fixedParas++;
  });
});

function serialize(list) {
  return 'const PASSAGES = [\n' + list.map(p => '  ' + JSON.stringify(p)).join(',\n') + '\n];';
}
let src = fs.readFileSync(path, 'utf8');
const s = src.indexOf('const PASSAGES = [');
const e = src.indexOf('\n];', s) + 3;
src = src.slice(0, s) + serialize(PASSAGES) + src.slice(e);
fs.writeFileSync(path, src);
console.log('补词完成：语篇', Object.keys(fixes).length, '段落', fixedParas, '新增词条', addedWords);
