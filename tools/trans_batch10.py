#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""第十批翻译：换帅2篇。"""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TP = os.path.join(ROOT, 'data', 'newscenes_trans.json')
trans = json.load(open(TP, encoding='utf-8'))
PRI = 'https://www.realmadrid.com/es-ES/noticias/futbol/primer-equipo/actualidad/'

trans[PRI+'xabi-alonso-03-07-2025'] = {
 "title":"阿隆索：八强对多特蒙德","context":"皇马官网：哈维·阿隆索世俱杯八强对多特蒙德赛前发布会。",
 "paras":None}
# 修正字段
trans[PRI+'xabi-alonso-03-07-2025'] = {
 "title":"阿隆索：八强对多特蒙德","context":"皇马官网：哈维·阿隆索世俱杯八强对多特蒙德赛前发布会。",
 "paras":[
  "哈维·阿隆索在新泽西MetLife体育场新闻厅出席世俱杯八强赛前发布会，皇马将对阵多特蒙德（周六22:00西班牙时间）。",
  "谈到比赛：『在16强对尤文之后，你想再进一步，下一步就是八强对多特蒙德。这是欧洲顶级球队，习惯竞争，2024年还和我们踢过决赛。这会是一场激烈的比赛，我们需要保持高水平。』",
  "关于阿尔达·居莱尔 『他需要学会更多地预判而不是反应。位置更好就能更早进入对抗。这是他必须经历的过程。现在是投入的时候，才能有进步。他做得不错，我们继续推动他成熟。他可能会犯错，必须接受这一点。』"
 ]}
trans[PRI+'ancelotti-iguala-a-miguel-munoz-como-el-entrenador-del-real-madrid-con-mas-partidos-en-la-copa-de-europa-29-01-2025'] = {
 "title":"安切洛蒂追平穆尼奥斯欧战纪录","context":"皇马官网：安切洛蒂第72场欧冠执教，成队史欧战场次最多教练。",
 "paras":[
  "卡洛·安切洛蒂在对曼城的比赛中完成执教皇马第72场欧洲赛事。这一数字让他成为俱乐部在欧洲最高级别赛事中执教场次最多的教练，超越米格尔·穆尼奥斯（71场）。『这是巨大的荣誉。』",
  "这72场中，51胜9平12负，这一战绩让他成为皇马在这项赛事中获胜最多的教练。安切洛蒂三次在皇马捧起欧冠（2014、2022、2024）。",
  "传奇生涯 我们的教练是欧洲足坛的传奇：他是欧洲冠军杯执教场次最多的教练（219场）、胜场最多（126场），也是唯一五次夺冠的教练（三次执教皇马、两次执教AC米兰）。"
 ]}
json.dump(trans, open(TP,'w',encoding='utf-8'), ensure_ascii=False, indent=1)
print('已写入', len(trans), '篇翻译')
