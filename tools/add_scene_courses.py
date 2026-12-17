# -*- coding: utf-8 -*-
"""为四个新场景各补一套专属词汇课程，注入 js/data.js 的 COURSES 数组末尾。"""
import json, io, sys

def w(es, zh, ex, exzh, tip="", typ="word"):
    return {"es": es, "zh": zh, "type": typ, "emoji": "", "ex": ex, "exZh": exzh, "tip": tip}

COURSES_NEW = [
  {
    "id": "TRF", "cat": "transfer", "title": "转会市场", "subtitle": "El mercado de fichajes",
    "desc": "签约、官宣、合同与阵容，看懂球队的人员进出", "icon": "签", "color": "#c9971b",
    "lessons": [
      {"id": "TRF-1", "title": "签约与官宣", "items": [
        w("fichar", "签约、签下", "El club fichó al delantero.", "俱乐部签下了这名前锋。", "转会新闻高频动词"),
        w("el fichaje", "签约、引进", "El fichaje se hizo oficial.", "这笔签约正式官宣了。", "fichar 的名词形式"),
        w("el contrato", "合同", "Firmó un contrato por tres años.", "他签了一份三年合同。"),
        w("oficial", "官方的、正式的", "Lo anunciaron de forma oficial.", "他们正式宣布了此事。"),
        w("anunciar", "宣布", "El club anunció la llegada del jugador.", "俱乐部宣布了球员的到来。"),
        w("la cláusula", "条款、违约金条款", "La cláusula de rescisión es muy alta.", "解约金条款非常高。", "cláusula de rescisión = 解约金"),
        w("firmar", "签署", "Vino a firmar el contrato.", "他来签署合同。"),
        w("el acuerdo", "协议", "Llegaron a un acuerdo.", "他们达成了协议。"),
        w("la incorporación", "加盟、加入", "Su incorporación refuerza la plantilla.", "他的加盟增强了阵容。"),
        w("el traspaso", "转会", "El traspaso se cerró por la noche.", "转会于当晚敲定。")
      ]},
      {"id": "TRF-2", "title": "阵容与身份", "items": [
        w("la plantilla", "阵容", "La plantilla cuenta con jóvenes talentos.", "阵容里有年轻天才。"),
        w("el internacional", "国脚", "Es internacional con su selección.", "他是国家队的国脚。"),
        w("la selección", "国家队、选拔", "Juega con la selección española.", "他效力于西班牙国家队。"),
        w("formar parte de", "成为……的一员", "Pasa a formar parte del equipo.", "他成为球队的一员。"),
        w("madridista", "皇马球迷；皇马的", "Los madridistas celebran el fichaje.", "皇马球迷们庆祝这笔签约。"),
        w("aportar", "贡献、带来", "Aporta experiencia al vestuario.", "他为更衣室带来经验。"),
        w("excepcional", "出众的、例外的", "Es un talento excepcional.", "他是个出众的天才。"),
        w("el delantero", "前锋", "Buscan un delantero centro.", "他们在找一名中锋。"),
        w("el lateral", "边后卫", "El lateral sube mucho por la banda.", "这名边后卫经常沿边路插上。"),
        w("el regreso", "回归", "Su regreso ilusiona a la afición.", "他的回归让球迷充满期待。")
      ]}
    ]
  },
  {
    "id": "INJ", "cat": "injury", "title": "伤病与康复", "subtitle": "Lesiones y recuperación",
    "desc": "伤病公告、手术、康复与复出，读懂球队医疗动态", "icon": "康", "color": "#e0732c",
    "lessons": [
      {"id": "INJ-1", "title": "伤病与医疗", "items": [
        w("la lesión", "伤病", "Sufrió una lesión en el partido.", "他在比赛中受伤了。"),
        w("sufrir", "遭受、受伤", "Sufrió una rotura de ligamento.", "他遭遇韧带撕裂。"),
        w("los servicios médicos", "医疗部门", "Los servicios médicos lo evaluaron.", "医疗部门对他进行了评估。"),
        w("la operación", "手术", "Se sometió a una operación.", "他接受了手术。"),
        w("el parte médico", "医疗报告", "El parte médico oficial lo confirmó.", "官方医疗报告证实了这一点。"),
        w("la recuperación", "康复", "Su recuperación va según lo previsto.", "他的康复按预期进行。"),
        w("la evolución", "恢复进展、演变", "La evolución es positiva.", "恢复进展良好。"),
        w("la baja", "缺阵、伤停", "Está de baja por lesión.", "他因伤缺阵。"),
        w("el esguince", "扭伤", "Tiene un esguince de tobillo.", "他脚踝扭伤了。"),
        w("la rotura", "撕裂、断裂", "Tiene una rotura del ligamento cruzado.", "他十字韧带撕裂。")
      ]},
      {"id": "INJ-2", "title": "复出与登场", "items": [
        w("la convocatoria", "征召、大名单", "Vuelve a la convocatoria.", "他重回大名单。"),
        w("finalizar", "完成、结束", "Finalizó la temporada con el equipo.", "他与球队结束了本赛季。"),
        w("los terrenos de juego", "球场、场地", "Ya pisa los terrenos de juego.", "他已重新踏上球场。"),
        w("la victoria", "胜利", "Consiguieron la victoria.", "他们取得了胜利。"),
        w("el minuto", "分钟", "En el minuto ochenta volvió a jugar.", "第80分钟他重新上场。"),
        w("seguir", "继续", "Seguirá entrenando con el grupo.", "他将继续随队训练。"),
        w("decisivo", "决定性的", "Fue decisivo en la victoria.", "他在胜利中起了决定性作用。"),
        w("el encuentro", "比赛、对决", "Jugó todo el encuentro.", "他踢满了整场比赛。"),
        w("volver", "回归、返回", "Vuelve tras tres meses de baja.", "他在缺阵三个月后回归。"),
        w("estar disponible", "可用、可出场", "Ya está disponible para jugar.", "他已可以出场。")
      ]}
    ]
  },
  {
    "id": "ACA", "cat": "academy", "title": "青训与小将", "subtitle": "La cantera",
    "desc": "青训体系、青年队与一线队新星，看豪门如何造星", "icon": "青", "color": "#2e9e8f",
    "lessons": [
      {"id": "ACA-1", "title": "青训体系", "items": [
        w("la cantera", "青训营", "Salió de la cantera del club.", "他出自俱乐部青训营。"),
        w("el canterano", "青训球员", "Es un canterano de La Masia.", "他是拉玛西亚的青训球员。"),
        w("la academia", "学院", "La academia forma a los jóvenes.", "学院培养年轻人。"),
        w("el filial", "预备队", "Juega en el filial.", "他在预备队踢球。"),
        w("ascender", "升入、晋级", "Ascendió al primer equipo.", "他升入了一线队。"),
        w("el debut", "首秀", "Hizo su debut con el equipo.", "他完成了球队首秀。"),
        w("formar", "培养、组成", "El club forma talento joven.", "俱乐部培养年轻天才。"),
        w("el juvenil", "青年队、青少年", "Viene del juvenil.", "他来自青年队。"),
        w("promocionar", "晋升、提拔", "Lo promocionaron al primer equipo.", "他被提拔到一线队。"),
        w("la formación", "培养、训练", "Su formación fue impecable.", "他的培养过程无可挑剔。")
      ]},
      {"id": "ACA-2", "title": "新星与赛场", "items": [
        w("el talento", "天赋、天才", "Es un talento excepcional.", "他是个出众的天才。"),
        w("el triunfo", "胜利", "Fue un triunfo histórico.", "这是一场历史性的胜利。"),
        w("abrir el marcador", "首开纪录", "Abrió el marcador en el minuto cinco.", "他在第5分钟首开纪录。"),
        w("mano a mano", "单刀", "Se fue mano a mano con el portero.", "他单刀面对门将。"),
        w("por delante", "领先", "El equipo se puso por delante.", "球队取得领先。"),
        w("el palo", "门柱", "El balón pegó en el palo.", "球打在门柱上。"),
        w("desviar", "改变方向、蹭", "Desvió el balón con la cabeza.", "他用头把球蹭了一下。"),
        w("el título", "冠军、头衔", "Ganaron el título de liga.", "他们赢得了联赛冠军。"),
        w("a pesar de", "尽管", "A pesar de su edad, jugó muy bien.", "尽管年纪小，他踢得很好。"),
        w("Di Stéfano", "迪斯蒂法诺", "Di Stéfano es una leyenda del club.", "迪斯蒂法诺是俱乐部的传奇。")
      ]}
    ]
  },
  {
    "id": "COA", "cat": "coach", "title": "教练与换帅", "subtitle": "Entrenadores",
    "desc": "换帅、教练发布会与战术思路，听懂主帅的话", "icon": "帅", "color": "#5b6fc0",
    "lessons": [
      {"id": "COA-1", "title": "换帅与任命", "items": [
        w("el entrenador", "教练", "El entrenador dio las instrucciones.", "教练下达了指令。"),
        w("el técnico", "教练、主教练", "El técnico regresa al banquillo.", "主教练回到教练席。"),
        w("el banquillo", "教练席、替补席", "Vuelve al banquillo.", "他重回教练席。"),
        w("anunciar", "宣布", "Anunciaron al nuevo entrenador.", "他们宣布了新教练。"),
        w("nombrar", "任命", "Lo nombraron entrenador del primer equipo.", "他被任命为一线队教练。"),
        w("la destitución", "解雇、免职", "La destitución se oficializó hoy.", "解雇今天正式生效。"),
        w("cesar", "解职、停止", "Cesó en su cargo.", "他被解职了。"),
        w("sustituir", "接替、替换", "Sustituyó al anterior técnico.", "他接替了前任教练。"),
        w("el relevo", "接替、换人", "Tomó el relevo del entrenador saliente.", "他接替了离任的教练。"),
        w("oficial", "官方的、正式的", "Es una decisión oficial del club.", "这是俱乐部的官方决定。")
      ]},
      {"id": "COA-2", "title": "战术与目标", "items": [
        w("la táctica", "战术", "Cambió la táctica del equipo.", "他改变了球队的战术。"),
        w("la formación", "阵型、培养", "Usó una formación de cuatro defensas.", "他用了四后卫阵型。"),
        w("el objetivo", "目标", "El objetivo es ganar la liga.", "目标是赢得联赛。"),
        w("la clasificación", "排名", "Subieron en la clasificación.", "他们排名上升了。"),
        w("sumar", "累积、取得", "Sumaron tres puntos.", "他们拿到了三分。"),
        w("la dinámica", "节奏、状态", "La dinámica del equipo es positiva.", "球队的状态很好。"),
        w("desde que", "自从", "Desde que llegó, el equipo mejoró.", "自从他到来，球队进步了。"),
        w("a pesar de", "尽管", "A pesar de las críticas, sigue firme.", "尽管有批评，他依然坚定。"),
        w("la temporada", "赛季", "Es su primera temporada como técnico.", "这是他执教的第一个赛季。"),
        w("el parón", "间歇期", "Tras el parón, vuelve la liga.", "间歇期后联赛回归。")
      ]}
    ]
  }
]

def dumps(obj):
    return json.dumps(obj, ensure_ascii=False, indent=2)

path = "/workspace/绿茵西语/js/data.js"
src = io.open(path, encoding="utf-8").read()

# 生成要插入的文本：每门课程对象，缩进两空格（与数组内元素一致）
blocks = []
for c in COURSES_NEW:
    s = dumps(c)
    # json.dumps 缩进后整体前移 2 空格，使其与数组内其他课程对齐
    s = "\n".join("  " + line for line in s.splitlines())
    blocks.append(s)
insert = ",\n" + ",\n".join(blocks)

anchor = "    ]\n  }\n];\n\n// 过滤掉任何无效条目"
if src.count(anchor) != 1:
    print("锚点数量异常:", src.count(anchor)); sys.exit(1)

new = src.replace(anchor, "    ]\n  }" + insert + "\n];\n\n// 过滤掉任何无效条目")
io.open(path, "w", encoding="utf-8").write(new)

total_lessons = sum(len(c["lessons"]) for c in COURSES_NEW)
total_words = sum(len(l["items"]) for c in COURSES_NEW for l in c["lessons"])
print("注入完成：%d 门课程 / %d 关 / %d 词" % (len(COURSES_NEW), total_lessons, total_words))
for c in COURSES_NEW:
    print("  %s %s: %d 关 %d 词" % (c["id"], c["title"], len(c["lessons"]), sum(len(l["items"]) for l in c["lessons"])))
