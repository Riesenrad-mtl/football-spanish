#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""第六批翻译：换帅场景补充8篇。"""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TP = os.path.join(ROOT, 'data', 'newscenes_trans.json')
trans = json.load(open(TP, encoding='utf-8'))
RM = 'https://www.realmadrid.com/es-ES/noticias/futbol/primer-equipo/actualidad/'
LL = 'https://www.laliga.com/noticias/'

trans[RM+'ancelotti-primer-entrenador-en-alcanzar-los-200-partidos-en-la-champions-16-10-2024'] = {
 "title":"安切洛蒂成首位欧冠200场主帅","context":"皇马官网：安切洛蒂成为欧冠史上首位执教200场的主教练。",
 "paras":[
  "卡洛·安切洛蒂是首位执教欧冠达到200场的主帅。这位意大利人在伯纳乌对曼城的平局中达成这一数字。自1992/93赛季采用这一赛制以来，无人做到过，能执教这么多场已属不易。",
  "这位意大利教练的欧冠场次分布在21届赛事、8支球队：帕尔马（6）、尤文图斯（10）、AC米兰（73）、切尔西（18）、巴黎圣日耳曼（10）、拜仁慕尼黑（12）、那不勒斯（12）和皇马（59）。他还是唯一四次赢得这项赛事的教练。",
  "安切洛蒂：『执教200场欧冠意义重大。相当了不起。我记得我的第一场，是对布拉格斯巴达，那时我在帕尔马。能执教200场意义重大。能在足球界生存这么多年是一种成功，尤其在我这个年龄。』"
 ]}
trans[RM+'ancelotti-recibe-el-premio-al-mejor-entrenador-italiano-de-la-temporada-pasada-11-11-2024'] = {
 "title":"安切洛蒂获意大利最佳教练奖","context":"皇马官网：安切洛蒂获意大利足协特别金板凳奖，表彰其第五座欧冠与执教生涯。",
 "paras":[
  "卡洛·安切洛蒂在意大利足协组织、于佛罗伦萨举行的仪式上获得特别金板凳奖。我们的教练因夺得第五座欧冠（皇马第15座）及其执教生涯而受到表彰。",
  "领奖后，安切洛蒂表示：『来到这里非常激动。重点是皇马的足球。它没有固定的身份，很灵活。我们努力适应不同的对手和比赛中的不同情形。』",
  "『我们的工作——我和我的教练组——是努力让球员专注。他们的态度、牺牲精神、专注度……我认为在人与人的相处中，一个人必须做真实的自己。大家都说关键在于做个好的管理者，是的，但这并不是我刻意去做的。』"
 ]}
trans[RM+'ancelotti-el-entrenador-con-mas-supercopas-de-europa-23-08-2024'] = {
 "title":"安切洛蒂欧洲超级杯最多冠教练","context":"皇马官网：安切洛蒂凭欧洲超级杯夺冠，成为首位四夺该赛事的教练。",
 "paras":["卡洛·安切洛蒂凭借在赫尔辛基夺得的欧洲超级杯创造历史。在击败法兰克福后，他成为历史上首位四次赢得这项赛事的教练。这位意大利人保持着欧洲超级杯无可挑剔的战绩。"]}
trans[RM+'mourinho-quinto-entrenador-con-mas-partidos-en-el-real-madrid-27-02-2026'] = {
 "title":"穆里尼奥皇马执教场次第五多","context":"皇马官网：穆里尼奥达成执教皇马198场，升至队史第五。",
 "paras":[
  "何塞·穆里尼奥在对皇家社会的比赛中达成执教皇马198场。这位教练战绩为145胜28平25负，超越了名宿莱奥·贝恩哈克，成为皇马执教场次第五多的主帅。",
  "穆里尼奥执教我们球队的场次分布为：联赛129场、欧冠41场、国王杯24场、西班牙超级杯4场。他作为皇马教练的荣誉包括三座冠军：1座联赛、1座国王杯和1座西班牙超级杯。"
 ]}
trans[LL+'hansi-flick-mejor-entrenador-de-la-liga'] = {
 "title":"弗利克当选西甲最佳教练","context":"西甲官网：巴萨主帅汉西·弗利克当选2025/26西甲最佳教练。",
 "paras":[
  "在经历了一个出色的赛季后，汉西·弗利克当选2025/26西甲最佳教练。这支红蓝军团创造了纪录：主场19战19胜，总共94分。此外，这位教练打造的进攻打法也广受赞誉。",
  "弗利克上赛季就赢得过该奖项，当时他还夺得了西甲、超级杯和国王杯。本赛季他同样拿下超级杯和西甲。",
  "这位德国人在最终投票中击败了赫塔费的博尔达拉斯和比利亚雷亚尔的马塞利诺。"
 ]}
trans[LL+'manuel-pellegrini-mejor-entrenador-de-laliga-ea-sports-en-marzo'] = {
 "title":"佩莱格里尼当选三月最佳教练","context":"西甲官网：贝蒂斯主帅佩莱格里尼当选三月LALIGA EA SPORTS最佳教练。",
 "paras":[
  "这位皇家贝蒂斯主帅凭借出色的三月当选最佳教练。",
  "曼努埃尔·佩莱格里尼当选三月LALIGA EA SPORTS最佳教练，该奖项由西甲与微软联合颁发。皇家贝蒂斯已跻身欧战区，以44分排名第六，取得五连胜。",
  "这支绿白军团在完美的三月击败了莱加内斯（2-3）、拉斯帕尔马斯（1-0）和皇马（2-1），让球队在LALIGA EA SPORTS中展现出赛季最佳状态，登上欧战区。"
 ]}
trans[LL+'asier-garitano-nuevo-entrenador-del-cd-tenerife'] = {
 "title":"加里塔诺出任特内里费主帅","context":"西甲官网：巴斯克教练阿西尔·加里塔诺执教特内里费。",
 "paras":[
  "这支加那利球队本周一宣布，这位巴斯克教练将执教球队下个赛季。",
  "特内里费上周五1比1战平萨拉戈萨，结束2022/23赛季，如今已着手备战新赛季。这支加那利球队本周一宣布，阿西尔·加里塔诺将成为下赛季新主帅。",
  "这位巴斯克教练在西乙和西甲经验丰富，接替路易斯·米格尔·拉米斯的职位，将带领特内里费在新赛季征战该级别联赛，此前他曾执教莱加内斯等球队，并带领其取得队史最佳成绩。"
 ]}
trans[LL+'ernesto-valverde-mejor-entrenador-de-laliga-ea-sports-en-febrero'] = {
 "title":"巴尔韦德当选二月最佳教练","context":"西甲官网：毕尔巴鄂竞技主帅巴尔韦德当选二月LALIGA EA SPORTS最佳教练。",
 "paras":[
  "这位毕尔巴鄂竞技主帅凭借出色的一个月获奖，将雄狮稳居欧战区。",
  "埃内斯托·巴尔韦德当选二月LALIGA EA SPORTS最佳教练，该奖项由西甲与微软联合颁发。毕尔巴鄂竞技度过了精彩的一个月，以49分稳居第五。",
  "这支巴斯克球队二月取得两场胜利，且都在主场球迷面前：4比0大胜马略卡、3比2击败赫罗纳，此外还有一场0比0战平阿尔梅里亚。"
 ]}
json.dump(trans, open(TP,'w',encoding='utf-8'), ensure_ascii=False, indent=1)
print('已写入', len(trans), '篇翻译')
