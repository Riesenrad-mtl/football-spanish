#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""第五批翻译：转会场景补充（cand_transfer 优质候选）。"""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TP = os.path.join(ROOT, 'data', 'newscenes_trans.json')
trans = json.load(open(TP, encoding='utf-8'))
RM = 'https://www.realmadrid.com/es-ES/noticias/futbol/primer-equipo/'
LL = 'https://www.laliga.com/noticias/'

trans[RM+'actualidad/endrick-firmo-su-contrato-con-el-real-madrid-27-07-2024'] = {
 "title":"恩德里克签约皇马","context":"皇马官网报道巴西前锋恩德里克正式签约，效力六个赛季。",
 "paras":["恩德里克正式成为皇马球员。主席弗洛伦蒂诺·佩雷斯在皇马城董事会议室迎接他，这位巴西前锋签下了效力未来六个赛季的合同。签约后，恩德里克收到了球场模型、手表和一件印有他名字的球衣。"]}
trans[RM+'actualidad/huijsen-presentado-como-nuevo-jugador-del-real-madrid-10-06-2025'] = {
 "title":"怀森亮相皇马","context":"皇马官网刊载弗洛伦蒂诺在怀森亮相仪式上的致辞。",
 "paras":[
  "弗洛伦蒂诺·佩雷斯在迪恩·怀森亮相仪式上的致辞全文。",
  "迪恩·怀森作为皇马新援亮相。仪式在皇马城举行，以播放这位年轻球员成长历程的视频开场。随后主席弗洛伦蒂诺发言：『今天又是一个充满特别期待的日子。』",
  "『我们拥有一支伟大的球队，球员们开创了一个时代，让我们见证了已载入俱乐部和足球史册的时刻。我们要继续共同书写这条从皇马历代巨星手中继承的道路。』"
 ]}
trans[RM+'especiales/especial-fichaje-de-mbappe-25-07-2024'] = {
 "title":"姆巴佩加盟特辑","context":"皇马官网回顾姆巴佩2024年7月16日亮相伯纳乌的历史性一天。",
 "paras":[
  "2024年7月16日，基利安·姆巴佩开启了他作为皇马球员的历史。这位法国前锋在座无虚席的圣地亚哥伯纳乌球场亮相，主席弗洛伦蒂诺、名誉主席皮里尔和齐达内等出席。",
  "弗洛伦蒂诺这样向球迷介绍姆巴佩：『是时候欢迎一位非凡的球员了，他来帮助我们继续赢下去。一位今天实现了人生梦想的球员。』法国人也向皇马球迷说：『我的梦想是配得上这份期待。』",
  "在亮相仪式前，姆巴佩先在圣拉斯莫拉莱哈大学医院通过体检，随后前往皇马城签下未来五个赛季的合同。"
 ]}
trans[RM+'actualidad/mbappe-presentado-como-nuevo-jugador-del-real-madrid-16-07-2024'] = {
 "title":"姆巴佩亮相伯纳乌","context":"皇马官网报道八万球迷见证姆巴佩亮相，刊载两人致辞全文。",
 "paras":[
  "弗洛伦蒂诺·佩雷斯在姆巴佩亮相仪式上的致辞全文。",
  "基利安·姆巴佩在圣地亚哥伯纳乌球场受到 spectacular 的欢迎。超过8万名球迷为这位前锋的皇马新援亮相欢呼。视频展示了俱乐部15座欧冠奖杯和他的精彩进球。".replace(' spectacular ','空前热烈的'),
  "基利安·姆巴佩在加盟皇马仪式上的致辞全文。"
 ]}
trans[RM+'primer-equipo-femenino/actualidad/eva-navarro-quinto-fichaje-del-real-madrid-2024-25-06-07-2024'] = {
 "title":"埃娃·纳瓦罗加盟皇马女足","context":"皇马官网：西班牙前锋埃娃·纳瓦罗从马竞加盟，成为2024/25第五引援。",
 "paras":[
  "埃娃·纳瓦罗成为皇马新球员。这位23岁的西班牙前锋来自马德里竞技，过去两个赛季效力于此。此前她代表莱万特征战，2018年在那里完成职业首秀。",
  "她自2019年起是西班牙国脚，2023年随国家队夺得世界冠军，还随西班牙U17夺得欧洲和世界冠军。她的荣誉还包括一座女王杯。"
 ]}
trans[RM+'actualidad/mbappe-nuevo-jugador-del-real-madrid-03-06-2024'] = {
 "title":"姆巴佩成为皇马新援","context":"皇马官网官方公告：25岁法国巨星姆巴佩加盟欧洲冠军。",
 "paras":[
  "基利安·姆巴佩（法国巴黎出生，1998年12月20日）成为皇马新援。一位世界巨星加盟欧洲冠军，25岁的他刚在巴黎圣日耳曼打进44球，创下个人最进球赛季，并连续第六次荣膺法甲最佳射手。",
  "球队引进一位出色的前锋、法国国家队队长，他随队夺得2018年世界杯冠军和2021年欧国联冠军（决赛打入制胜球）。2022年卡塔尔世界杯，姆巴佩以8球获得金靴，并在决赛上演帽子戏法。",
  "作为巴黎圣日耳曼队史最佳射手（256球），姆巴佩本赛季随队夺得法甲、法国杯和法国超级杯。在法国豪门七年，他赢得17座冠军：6座联赛、4座法国杯、5座法国超级杯和2座联赛杯。"
 ]}
trans[RM+'actualidad/kepa-presentado-como-nuevo-jugador-del-real-madrid'] = {
 "title":"凯帕亮相皇马","context":"皇马官网：门将凯帕·阿里萨巴拉加作为新援亮相，并祝愿受伤队友早日康复。",
 "paras":[
  "凯帕·阿里萨巴拉加作为皇马新援亮相。仪式在皇马城举行，以播放这位门将精彩画面的视频开场。随后主席弗洛伦蒂诺发言欢迎这位门将。",
  "『我们非常高兴拥有你，因为你是世界上最好的门将之一，因为我们想继续扩大我们历史上最成功的周期之一。』努力 『你也是西班牙足球最伟大的门将之一。这可能是你人生中最重要的时刻之一。』",
  "凯帕：『能成为皇马的一员我非常自豪。』『我想向蒂博、埃德尔和阿尔达传递鼓励的信息，祝愿他们早日康复，因为伤病是我们职业生涯中最艰难的事。今天是我运动生涯和人生中最重要、最特别的日子之一。』"
 ]}
trans[LL+'luis-helguera-director-deportivo-de-ud-las-palmas-revela-como-utilizan-trabajan-los-datos-de-beyond-stats-para-analizar-posibles-nuevos-fichajes'] = {
 "title":"用数据分析潜在新援","context":"西甲官网：拉斯帕尔马斯体育总监埃尔格拉讲解如何用Beyond Stats数据分析引援目标。",
 "paras":[
  "掌握西甲所有俱乐部的数据，让各队在决定签下新球员前能分析不同球员类型。",
  "掌握西甲所有俱乐部的数据，让各队在决定签下新球员前能分析不同球员类型。这里，拉斯帕尔马斯体育总监路易斯·埃尔格拉逐步讲解他们如何使用Beyond Stats的数据做分析——从球员表现开始。"
 ]}
trans[LL+'23-titulos-y-466-millones-en-traspasos-entre-otros-datos-un-analisis-de-laliga-demuestra-el-valor-de-apostar-por-la-cantera'] = {
 "title":"23座冠军与4.66亿转会费：青训的价值","context":"西甲官网分析：押注青训如何带来竞技与经济损失双丰收。",
 "paras":[
  "西甲的一项分析探讨了过去十年俱乐部和西班牙各级国家队的国际成功，与西班牙押注青训模式之间的联系。",
  "西甲深入分析了青训对西班牙足球竞技和经济成功的影响，以2026世界杯夺冠和过去十年西班牙男女足及各级青年国家队的累计表现为参照。",
  "这项由西甲足球项目部门（俱乐部青训国家计划的制定者）开展的研究显示，西班牙是过去十年国际成功累计最多的欧洲国家队，成年和青年国家队共夺得23座冠军。"
 ]}
json.dump(trans, open(TP,'w',encoding='utf-8'), ensure_ascii=False, indent=1)
print('已写入', len(trans), '篇翻译')