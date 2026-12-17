# 绿茵西语 · 质量审查与 Bug 修复报告

> 本轮针对「苹果审美重构」版本进行了系统性质量审查，累计发现并修复 **198 项**问题（含 148 处正文高亮失效、例句球队偏向、翻译不一致、交互与健壮性缺陷等），并全部通过自动化回归测试。

## 一、总览

| 类别 | 数量 | 严重度 | 状态 |
|---|---|---|---|
| A. 正文重点词无法高亮/点击 | 148 | 高 | 已修复 |
| B. 数据内容错误（释义/词归属/映射） | 7 | 中 | 已修复 |
| C. 例句球队单一偏向（皇马→多队） | 21 | 中 | 已修复 |
| D. 中西翻译不一致 | 14 | 中 | 已修复 |
| E. 交互/UI/健壮性缺陷 | 8 | 高 | 已修复 |
| **合计** | **198** | — | **全部修复** |

## 二、A 类：正文重点词无法高亮（148 项，严重）

**问题**：语篇重点词以「词典原形」存储（如 `golear`），但正文里是「变位形式」（如 `goleó`），导致原先这些词无法在正文高亮、无法点词看释义——直接破坏核心功能「点词出意思」。

**修复**：为每个词补充 `form` 字段记录正文实际出现形式，重写高亮算法（收集匹配区间 + 防重叠 + 从后往前插入 HTML），点击时显示词典原形与释义。逐项如下：

- 1. PG-P1 段0：comparecer → 正文形式 compareció
- 2. PG-P1 段0：complicar la vida → 正文形式 complicó la vida
- 3. PG-P1 段0：la intensidad → 正文形式 intensidad
- 4. PG-P1 段0：la ambición → 正文形式 ambición
- 5. PG-P1 段1：divertirse → 正文形式 divirtieron / divertido
- 6. PG-P1 段1：conseguir → 正文形式 conseguido
- 7. PG-P1 段1：el resultado → 正文形式 resultado
- 8. PG-P1 段1：regresar → 正文形式 regresó
- 9. PG-P1 段2：apoyar → 正文形式 apoyado / apoyan / apoyar
- 10. PG-P1 段2：la oportunidad de gol → 正文形式 oportunidad de gol
- 11. PG-P1 段2：el área → 正文形式 área
- 12. PG-P1 段2：apreciar → 正文形式 apreció
- 13. PG-P2 段0：la seriedad → 正文形式 seriedad
- 14. PG-P2 段0：hacer las cosas bien → 正文形式 haciendo las cosas bien
- 15. PG-P2 段1：la efectividad → 正文形式 efectividad
- 16. PG-P2 段1：florecer → 正文形式 florezca
- 17. PG-I1 段0：conceder una entrevista → 正文形式 concedió su primera entrevista
- 18. PG-I1 段1：significar → 正文形式 Significa
- 19. PG-I1 段1：la camiseta → 正文形式 camiseta
- 20. PG-I1 段1：el escudo → 正文形式 escudo
- 21. PG-I1 段2：recordar → 正文形式 Recuerdo
- 22. PG-I1 段2：la realidad → 正文形式 realidad
- 23. PG-I1 段3：el corazón → 正文形式 corazón
- 24. PG-I2 段0：seguir → 正文形式 Seguimos
- 25. PG-I2 段0：marcar goles → 正文形式 marcar muchos goles / marcar 10 goles
- 26. PG-I2 段0：mantener la portería a cero → 正文形式 mantenemos la portería a cero
- 27. PG-I2 段0：las posibilidades → 正文形式 posibilidades
- 28. PG-I2 段1：la jugada → 正文形式 jugada
- 29. PG-I2 段1：finalizar → 正文形式 finalizando
- 30. PG-I2 段1：todos sumamos → 正文形式 todos sumar / Todos sumamos
- 31. PG-I2 段1：alegrarse por → 正文形式 me alegro / alegrarse por
- 32. PG-R1 段0：golear → 正文形式 goleó / goleado
- 33. PG-R1 段0：sumar → 正文形式 sumó / sumado / Todos sumamos
- 34. PG-R1 段0：la racha → 正文形式 racha
- 35. PG-R1 段0：el tanto → 正文形式 tantos
- 36. PG-R1 段0：ver puerta → 正文形式 vio puerta / visto puerta
- 37. PG-R1 段1：salir dominador → 正文形式 salió dominador
- 38. PG-R1 段1：la ocasión → 正文形式 ocasión
- 39. PG-R1 段1：el remate → 正文形式 remate
- 40. PG-R1 段2：ampliar distancias → 正文形式 ampliaron distancias
- 41. PG-R1 段2：aprovechar → 正文形式 aprovechado / aprovechar
- 42. PG-R1 段2：irse de → 正文形式 se marchó
- 43. PG-R1 段2：acertar → 正文形式 acertó
- 44. PG-R1 段2：la asistencia → 正文形式 asistencia / asistencias
- 45. PG-R1 段2：expulsar → 正文形式 expulsado
- 46. PG-R2 段0：despedir el año → 正文形式 despidió el año
- 47. PG-R2 段0：el regreso → 正文形式 regreso
- 48. PG-R2 段1：anular → 正文形式 anulado
- 49. PG-R2 段1：validar → 正文形式 validado
- 50. PG-N1 段0：la jornada → 正文形式 jornada
- 51. PG-N1 段0：la baja → 正文形式 bajas
- 52. PG-N1 段0：la lesión muscular → 正文形式 lesión muscular
- 53. PG-N1 段0：recuperarse → 正文形式 recuperando
- 54. PG-N1 段0：la sanción → 正文形式 sanción
- 55. PG-N1 段1：anunciar → 正文形式 anunció
- 56. PG-N1 段1：la incorporación → 正文形式 incorporación
- 57. PG-N1 段1：firmar un contrato → 正文形式 firmó un contrato
- 58. PG-N1 段1：aportar → 正文形式 aporte
- 59. PG-S1 段0：el control de seguridad → 正文形式 control de seguridad
- 60. PG-S1 段0：la localidad → 正文形式 localidad
- 61. PG-S1 段0：el asiento → 正文形式 asiento
- 62. PG-S1 段1：la cola → 正文形式 colas
- 63. PG-S1 段1：merecer la pena → 正文形式 mereció la pena / merecía la pena
- 64. PG-S1 段1：ponerse de pie → 正文形式 puso de pie
- 65. PG-S1 段1：gritar → 正文形式 gritamos
- 66. PG-C1 段0：identificar → 正文形式 identifica
- 67. PG-C1 段0：los seguidores → 正文形式 seguidores
- 68. PG-C1 段1：la clave → 正文形式 clave
- 69. PG-C1 段1：todos sumamos → 正文形式 todos sumar / Todos sumamos
- 70. PG-C1 段1：apoyar → 正文形式 apoyado / apoyan / apoyar
- 71. PG-C1 段1：brillar → 正文形式 brilla / brillado
- 72. PG-CH1 段0：vencer → 正文形式 venció
- 73. PG-CH1 段0：tomar ventaja → 正文形式 toma ventaja
- 74. PG-CH1 段0：adelantar → 正文形式 adelantó
- 75. PG-CH1 段0：empatar → 正文形式 empató
- 76. PG-CH1 段1：el desmarque → 正文形式 desmarque
- 77. PG-CH1 段1：superar en carrera → 正文形式 superó en carrera
- 78. PG-CH1 段1：internarse → 正文形式 internó
- 79. PG-CH1 段1：un zurdazo → 正文形式 zurdazo
- 80. PG-CH1 段1：señalar → 正文形式 señaló
- 81. PG-CH1 段2：el amago → 正文形式 amagos
- 82. PG-CH1 段2：el resquicio → 正文形式 resquicio
- 83. PG-CH1 段2：el palo → 正文形式 palo
- 84. PG-CH1 段2：el dominio → 正文形式 dominio
- 85. PG-CH2 段0：el pleno de victorias → 正文形式 pleno de victorias
- 86. PG-CH2 段0：encadenar → 正文形式 encadenan
- 87. PG-CH2 段0：fraguar → 正文形式 fraguó
- 88. PG-CH2 段0：dar la vuelta al marcador → 正文形式 dieron la vuelta al marcador
- 89. PG-CH2 段1：el golazo → 正文形式 Golazo / golazo
- 90. PG-CH2 段1：sellar el doblete → 正文形式 selló su doblete
- 91. PG-CH2 段1：el recital → 正文形式 Recital
- 92. PG-NA1 段0：el remate → 正文形式 remate
- 93. PG-NA1 段0：el golazo → 正文形式 Golazo / golazo
- 94. PG-NA1 段0：entrar en la red → 正文形式 entra en la red
- 95. PG-NA1 段0：estallar → 正文形式 estalla
- 96. PG-NA1 段0：no valer → 正文形式 no vale
- 97. PG-NA1 段1：una parada → 正文形式 parada
- 98. PG-NA1 段1：cabecear → 正文形式 cabecea
- 99. PG-NA1 段1：pitar penalti → 正文形式 pita penalti
- 100. PG-NA1 段1：transformar → 正文形式 transforman
- 101. PG-FF1 段0：quedar → 正文形式 quedamos
- 102. PG-FF1 段0：reservar → 正文形式 Reservé
- 103. PG-FF1 段0：hacer equipos → 正文形式 Hicimos equipos
- 104. PG-FF1 段0：sudar → 正文形式 Sudé
- 105. PG-FF1 段0：pasarlo genial → 正文形式 lo pasé genial
- 106. PG-FF1 段1：el resultado → 正文形式 resultado
- 107. PG-FF2 段0：comentar → 正文形式 comentamos
- 108. PG-FF2 段0：la jugada → 正文形式 jugada
- 109. PG-FF2 段0：quedarse dormido → 正文形式 me quedé dormido
- 110. PG-FF2 段0：despertarse → 正文形式 me desperté
- 111. PG-FF2 段0：arrepentirse → 正文形式 arrepentí
- 112. PG-FF2 段0：madrugar → 正文形式 madrugado
- 113. PG-FF2 段1：la repetición → 正文形式 repeticiones
- 114. PG-FF2 段1：merecer la pena → 正文形式 mereció la pena / merecía la pena
- 115. PG-B1 段0：imponerse → 正文形式 impuesto
- 116. PG-B1 段0：un doblete → 正文形式 doblete
- 117. PG-B1 段1：la madurez → 正文形式 madurez
- 118. PG-B1 段1：un pase de gol → 正文形式 pases de gol
- 119. PG-B1 段2：comportar → 正文形式 comportaba
- 120. PG-B1 段2：una trampa → 正文形式 trampas
- 121. PG-B1 段2：destrozar → 正文形式 destrozado
- 122. PG-B2 段0：golear → 正文形式 goleó / goleado
- 123. PG-B2 段0：traducirse en → 正文形式 traducido en
- 124. PG-B2 段0：aprovechar → 正文形式 aprovechado / aprovechar
- 125. PG-B2 段1：desviar → 正文形式 desviado
- 126. PG-B2 段1：caer a los pies de → 正文形式 caído a los pies de
- 127. PG-B2 段1：hacer gala de → 正文形式 hecho gala de
- 128. PG-B2 段2：sumar y seguir → 正文形式 suma y sigue
- 129. PG-B2 段2：provocar → 正文形式 provocado
- 130. PG-B2 段2：culminar → 正文形式 culminado
- 131. PG-FB1 段0：valorar → 正文形式 valorado / valorada
- 132. PG-FB1 段1：insistir en → 正文形式 insistido en
- 133. PG-FB1 段1：la exigencia → 正文形式 exigencia
- 134. PG-FB1 段1：destacar → 正文形式 destacado
- 135. PG-AT1 段0：batir récords → 正文形式 batiendo récords
- 136. PG-AT1 段0：un hito → 正文形式 hito
- 137. PG-AT1 段1：el lateral → 正文形式 lateral
- 138. PG-AT1 段1：marcar goles → 正文形式 marcar muchos goles / marcar 10 goles
- 139. PG-AT1 段1：la asistencia → 正文形式 asistencia / asistencias
- 140. PG-AT1 段1：la polivalencia → 正文形式 polivalencia
- 141. PG-AT2 段0：sufrir → 正文形式 sufre
- 142. PG-AT2 段0：las molestias → 正文形式 molestias
- 143. PG-AT2 段1：el centrocampista → 正文形式 centrocampista
- 144. PG-AT2 段1：someterse a pruebas → 正文形式 sometido a pruebas
- 145. PG-AT2 段1：confirmar → 正文形式 confirmado / confirmada
- 146. PG-AT2 段1：la fisioterapia → 正文形式 fisioterapia
- 147. PG-AT2 段1：la readaptación → 正文形式 readaptación
- 148. PG-AT2 段1：el regreso → 正文形式 regreso

## 三、B 类：数据内容错误（7 项）

1. PG-B1 `el billete` 释义混入英文残词 “metaphor” → 改为“喻晋级资格”。
2. PG-B1 `el conjunto culer` 释义混入英文 “culer=” → 改为“指巴萨球迷”。
3. PG-B1 `superar` 释义混入英文 “overcoming” → 改为“通过、克服”。
4. PG-AT1 `ocho tantos` 释义混入英文 “tanto=进球” → 删除冗余。
5. PG-FB1 `el técnico alemán`、`la exigencia` 两词被错误归入第1段（原文在第2段）→ 移正并补充正确词条。
6. form 映射键名 `someter a pruebas` 与词条 `someterse a pruebas` 不一致 → 修正键名。
7. `todos sumamos` 仅有一种变位候选，无法覆盖 PG-I2 的 “Todos sumamos” → 补充候选。

## 四、C 类：例句球队单一偏向（21 项）

**问题**：`data.js` 课程例句皇马占比过高（28 条），巴萨/马竞各仅 1 条，与用户「皇马巴萨马竞为主、西甲其他队也可」的要求不符。

**修复**：将 21 条皇马例句改写为巴萨/马竞语境（如 `El Madrid juega la Champions` → `El Barça juega la Champions`），改写后分布为皇马 7 / 巴萨 15 / 马竞 8。涉及词条：el juego limpio、el equipo、la Champions League、la Copa del Rey、la final、el fichaje、el aficionado、por delante、remontar、la táctica、la formación、la banda、fichar、la convocatoria、la dinastía、brindar、el favorito、la camiseta、la bufanda、el abono、el himno。

## 五、D 类：中西翻译不一致（14 项）

**问题**：C 类改写西语例句后，对应中文翻译仍写「皇马」，造成中西不一致。

**修复**：同步修正 14 条中文翻译（如「皇马在比分上领先」→「巴萨在比分上领先」，「皇马签下了姆巴佩」→「巴萨签下了莱万多夫斯基」等）。涉及词条：por delante、remontar、la táctica、la formación、la banda、fichar、la convocatoria、la dinastía、brindar、el favorito、la camiseta、la bufanda、el abono、el himno。

## 六、E 类：交互 / UI / 健壮性缺陷（8 项）

1. **[严重] 所有点词释义弹层同时展开**：`.pop` 缺少 `display:none`，导致点任一词时全篇释义框齐现、互相遮挡。已修复为仅展开当前词（`display:none` + `.open .pop{display:block}`）。
2. **弹层右侧溢出屏幕**：靠右的词弹层会超出视口。已加入边界检测，溢出时自动右对齐（`.align-right`）。
3. **事件监听器累积**：每次渲染正文都重复注册 `document` 点击监听，多次切换后重复绑定。已改为单一事件委托。
4. **词高亮占位符嵌套隐患**：旧算法用 `@@W…@@` 占位符，短词可能二次替换长词占位符。已重写为区间检测算法，从根本上消除。
5. **损坏 localStorage 容错**：存储损坏 JSON/非对象时可能渲染异常。已在加载时做类型守卫与降级。
6. **无语音合成环境容错**：`speechSynthesis` 不可用时点击朗读可能抛错。已加存在性检查与友好提示。
7. **语音识别异常容错**：`SpeechRecognition` 构造/启动失败时未捕获。已包 try/catch 并回退到“跳过”。
8. **理解题重复点击**：已锁定题目仍可被二次点击。已加 `dataset.done` 守卫。

## 七、回归测试

| 测试套件 | 覆盖内容 | 结果 |
|---|---|---|
| smoke | 页面加载、9 场景、场景详情、语篇渲染 | 通过，0 JS 错误 |
| deep | 遍历 9 场景全部交互、完整通关一关（全题型）、复习、重置 | 通过，0 问题 |
| audit | 19 篇语篇逐篇高亮/理解题/词表一致性 | 通过，19/19 覆盖 |
| boundary | 损坏存储、无语音、快速连点、特殊字符、重复点击 | 通过，0 问题 |
| 视觉审查 | 桌面 900px / 移动 375px 截图 | 无溢出、布局正常 |