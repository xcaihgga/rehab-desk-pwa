/* 康复病历书写工作台 — 临床数据与模板库 */

const MMT_GROUPS = ['肩前屈', '肘屈曲', '腕背伸', '髋屈曲', '膝伸展', '踝背屈'];
const MMT_LEVELS = [
  { v: 0, label: '0 级 · 无肌肉收缩' },
  { v: 1, label: '1 级 · 可触及收缩，无动作' },
  { v: 2, label: '2 级 · 消除重力可全范围活动' },
  { v: 3, label: '3 级 · 抗重力可全范围活动' },
  { v: 4, label: '4 级 · 抗部分阻力活动' },
  { v: 5, label: '5 级 · 正常肌力' }
];

const MAS_GROUPS = ['肘屈肌', '腕屈肌', '膝伸肌', '踝跖屈肌'];
const MAS_LEVELS = [
  { v: '0', label: '0 级 · 无肌张力增高' },
  { v: '1', label: '1 级 · 轻微增高，被动屈伸末端有阻力' },
  { v: '1+', label: '1+ 级 · 轻微增高，前 1/2 范围有卡顿' },
  { v: '2', label: '2 级 · 明显增高，大部分范围阻力增大' },
  { v: '3', label: '3 级 · 显著增高，被动活动困难' },
  { v: '4', label: '4 级 · 僵直，屈伸均呈僵直状态' }
];

const BRUNNSTROM_STAGES = [
  { v: 'Ⅰ', label: 'Ⅰ 期 · 弛缓，无随意运动' },
  { v: 'Ⅱ', label: 'Ⅱ 期 · 出现联合反应/共同运动' },
  { v: 'Ⅲ', label: 'Ⅲ 期 · 共同运动可随意完成' },
  { v: 'Ⅳ', label: 'Ⅳ 期 · 部分分离运动' },
  { v: 'Ⅴ', label: 'Ⅴ 期 · 分离运动完善' },
  { v: 'Ⅵ', label: 'Ⅵ 期 · 协调运动接近正常' }
];

const BARTHEL_ITEMS = [
  { key: 'feeding', label: '进食', levels: [[0, '0 · 完全依赖'], [5, '5 · 需部分帮助'], [10, '10 · 完全自理']] },
  { key: 'bathing', label: '洗澡', levels: [[0, '0 · 依赖'], [5, '5 · 独立完成']] },
  { key: 'grooming', label: '修饰（洗脸/刷牙/剃须）', levels: [[0, '0 · 需帮助'], [5, '5 · 独立完成']] },
  { key: 'dressing', label: '穿衣', levels: [[0, '0 · 依赖'], [5, '5 · 需部分帮助'], [10, '10 · 独立完成']] },
  { key: 'bowel', label: '大便控制', levels: [[0, '0 · 失禁或需灌肠'], [5, '5 · 偶有失禁'], [10, '10 · 能控制']] },
  { key: 'bladder', label: '小便控制', levels: [[0, '0 · 失禁或留置尿管'], [5, '5 · 偶有失禁'], [10, '10 · 能控制']] },
  { key: 'toilet', label: '如厕', levels: [[0, '0 · 依赖'], [5, '5 · 需部分帮助'], [10, '10 · 独立完成']] },
  { key: 'transfer', label: '床椅转移', levels: [[0, '0 · 完全依赖'], [5, '5 · 需大量帮助'], [10, '10 · 需少量帮助'], [15, '15 · 独立完成']] },
  { key: 'walking', label: '平地行走', levels: [[0, '0 · 不能行走'], [5, '5 · 轮椅独立'], [10, '10 · 需一人帮助'], [15, '15 · 独立行走 50 m']] },
  { key: 'stairs', label: '上下楼梯', levels: [[0, '0 · 不能'], [5, '5 · 需帮助'], [10, '10 · 独立完成']] }
];

const BERG_ITEMS = [
  '从坐位到站立', '无支撑站立', '无支撑坐位', '从站立到坐位', '床椅转移',
  '闭眼站立', '双足并拢站立', '站立位上肢前伸', '站立位从地面拾物', '站立位转身向后看',
  '原地转身 360°', '站立位交替踏台阶', '双足前后站立', '单腿站立'
];

const MMSE_ITEMS = [
  { key: 'orientTime', label: '时间定向（年/季/月/日/星期）', max: 5 },
  { key: 'orientPlace', label: '地点定向（省/市/区/机构/楼层）', max: 5 },
  { key: 'memory', label: '即刻记忆（3 个词）', max: 3 },
  { key: 'attention', label: '注意与计算（100 连续减 7）', max: 5 },
  { key: 'recall', label: '短时回忆（3 个词）', max: 3 },
  { key: 'language', label: '语言与视空间（命名/复述/指令/书写/临摹）', max: 9 }
];

const KOUDA_LEVELS = [
  { v: 1, label: '1 级 · 5 秒内 1 次饮完，无呛咳', grade: '正常' },
  { v: 2, label: '2 级 · 5 秒以上能 1 次饮完，或 5 秒内分 2 次饮完，无呛咳', grade: '可疑' },
  { v: 3, label: '3 级 · 能 1 次饮完，但有呛咳', grade: '异常' },
  { v: 4, label: '4 级 · 分 2 次以上饮完，有呛咳', grade: '异常' },
  { v: 5, label: '5 级 · 频繁呛咳，难以全部咽下', grade: '异常' }
];

const HOLDEN_LEVELS = [
  { v: 0, label: '0 级 · 无步行能力，需轮椅/卧床' },
  { v: 1, label: '1 级 · 需 1 人持续帮助（最大辅助）' },
  { v: 2, label: '2 级 · 需 1 人间断帮助（中度辅助）' },
  { v: 3, label: '3 级 · 需 1 人监护或口头指导' },
  { v: 4, label: '4 级 · 平地独立行走，上下楼/坡道需帮助' },
  { v: 5, label: '5 级 · 完全独立行走' }
];

const SCALE_SOURCES = [
  ['Barthel 指数', 'Mahoney FI, Barthel DW. Functional evaluation: the Barthel Index. Md State Med J, 1965.'],
  ['Berg 平衡量表', 'Berg K, et al. Measuring balance in the elderly. Can J Public Health, 1989；分级参考 Berg 1992.'],
  ['MMSE', 'Folstein MF, et al. Mini-mental state. J Psychiatr Res, 1975.'],
  ['改良 Ashworth', 'Bohannon RW, Smith MB. Interrater reliability of a modified Ashworth scale. Phys Ther, 1987.'],
  ['Brunnstrom 分期', 'Brunnstrom S. Motor testing procedures in hemiplegia. Phys Ther, 1966.'],
  ['洼田饮水试验', '洼田俊夫 1982 年提出的饮水试验（30 mL 温水，观察时间与呛咳）。'],
  ['Holden 步行功能分级', 'Holden MK, et al. Clinical gait assessment in the neurologically impaired. Phys Ther, 1984.'],
  ['徒手肌力 MMT', 'Medical Research Council (MRC) 0–5 级肌力评定。'],
  ['VAS 疼痛评分', '视觉模拟评分法（Visual Analogue Scale），0–10 分。'],
  ['Fugl-Meyer 上肢/下肢运动功能', 'Fugl-Meyer AR, Jääskö L, Leyman I, et al. The post-stroke hemiplegic patient: a method for evaluation of physical performance. Scand J Rehabil Med, 1975；FMA-UE 33 项 66 分、FMA-LE 17 项 34 分。'],
  ['TUG 计时起立-行走', 'Podsiadlo D, Richardson S. The timed Up & Go: a test of basic functional mobility for frail elderly persons. J Am Geriatr Soc, 1991；分级阈值 10 s / 20 s / 30 s 为常用参考。'],
  ['10 米步行速度', 'Perry J, Garrett M, Gronley JK, Mulroy SJ. Classification of walking handicap in the stroke population. Stroke, 1995；1.0 m/s 与 0.6 m/s 为社区行走常用分界。'],
  ['6 分钟步行距离 6MWT', 'ATS Committee on Proficiency Standards for Clinical Pulmonary Function Laboratories. ATS statement: guidelines for the six-minute walk test. Am J Respir Crit Care Med, 2002；166:111-117.'],
  ['ODI 腰椎功能障碍指数', 'Fairbank JC, Pynsent PB. The Oswestry Disability Index. Spine, 2000；25(22):2940-2952. 实际得分/50×100% 为功能障碍百分比。'],
  ['WOMAC 骨关节炎指数', 'Bellamy N, Buchanan WW, Goldsmith CH, et al. Validation study of WOMAC. J Rheumatol, 1988；15(12):1833-1840.'],
  ['Lysholm 膝关节评分', 'Lysholm J, Gillquist J. Evaluation of knee ligament surgery results with special emphasis on use of a scoring scale. Am J Sports Med, 1982；10(3):150-154.'],
  ['Constant-Murley 肩关节评分', 'Constant CR, Murley AH. A clinical method of functional assessment of the shoulder. Clin Orthop Relat Res, 1987；(214):160-164.'],
  ['FIM 功能独立性评定', 'Granger CV, Hamilton BB, Keith RA, et al. Advances in functional assessment for medical rehabilitation. Top Geriatr Rehabil, 1986；UDSMR 官方评分口径 1–7 分。'],
  ['NIHSS 卒中量表', 'Brott T, Adams HP, Olinger CP, et al. Measurements of acute cerebral infarction: a clinical examination scale. Stroke, 1989；20(7):864-870.'],
  ['mRS 改良 Rankin 量表', 'van Swieten JC, Koudstaal PJ, Visser MC, et al. Interobserver agreement for the assessment of handicap in stroke patients. Stroke, 1988；19(5):604-607.'],
  ['MoCA 蒙特利尔认知评估', 'Nasreddine ZS, Phillips NA, Bédirian V, et al. The Montreal Cognitive Assessment, MoCA. J Am Geriatr Soc, 2005；53(4):695-699.'],
  ['EAT-10 吞咽筛查', 'Belafsky PC, Mouadeb DA, Rees CJ, et al. Validity and reliability of the Eating Assessment Tool (EAT-10). Ann Otol Rhinol Laryngol, 2008；117(12):919-924.'],
  ['GCS 格拉斯哥昏迷评分', 'Teasdale G, Jennett B. Assessment of coma and impaired consciousness: a practical scale. Lancet, 1974；2(7872):81-84.'],
  ['Braden 压疮风险评分', 'Bergstrom N, Braden BJ, Laguzza A, Holman V. The Braden Scale for predicting pressure sore risk. Nurs Res, 1987；36(4):205-210.'],
  ['Morse 跌倒风险评估', 'Morse JM, Morse RM, Tylko SJ. Development of a scale to identify the fall-prone patient. Can J Aging, 1989；8(4):366-377.'],
  ['Caprini 静脉血栓风险评分', 'Caprini JA. Risk assessment as a guide for the prevention of the many faces of venous thromboembolism. Am J Surg, 2010；199(1 Suppl):S3-10；本工作台仅收录康复科常见 10 项。'],
  ['NRS2002 营养风险筛查', 'Kondrup J, Rasmussen HH, Hamberg O, et al. Nutritional risk screening (NRS 2002): a new method based on an analysis of controlled clinical trials. Clin Nutr, 2003；22(3):321-336.'],
  ['PHQ-9 抑郁自评', 'Kroenke K, Spitzer RL, Williams JB. The PHQ-9: validity of a brief depression severity measure. J Gen Intern Med, 2001；16(9):606-613.'],
  ['GAD-7 广泛性焦虑自评', 'Spitzer RL, Kroenke K, Williams JB, Löwe B. A brief measure for assessing generalized anxiety disorder: the GAD-7. Arch Intern Med, 2006；166(10):1092-1097.'],
  ['Borg 自觉疲劳程度 RPE', 'Borg G. Borg\u0027s Perceived Exertion and Pain Scales. Champaign, IL: Human Kinetics, 1998.']
];

/* 标准量表模板库：新建自定义量表时可一键套用，条目赋分与阈值需按量表原版核对后再正式使用。
   结构对齐自定义量表定义：title/sub/tab/kind/max/note/items/levels/grades；
   items-select 条目 levels=[[分值, 标签]]；items-number 条目 max；grades 支持区间 {min,max}。 */
const SCALE_TEMPLATES = [
  {
    tpl: 'nrs', title: 'NRS 数字疼痛评分', sub: '0–10 分自评', tab: 'special', kind: 'slider', max: 10,
    note: '受试者从 0（无痛）到 10（最剧烈疼痛）选一个数字；认知/言语障碍者结合面部表情量表。',
    items: [], levels: [],
    grades: [
      { min: 7, max: 10, label: '重度疼痛', level: 'bad' },
      { min: 4, max: 6, label: '中度疼痛', level: 'warn' },
      { min: 0, max: 3, label: '轻度/无痛', level: 'ok' }
    ]
  },
  {
    tpl: 'phq9', title: 'PHQ-9 抑郁自评', sub: '9 题 · 满分 27', tab: 'special', kind: 'items-select', max: 27,
    note: '过去 2 周内症状频率；0=从不，1=几天，2=一半以上天数，3=几乎每天。≥10 分建议进一步专科评估。',
    items: [
      { key: 'q1', label: '做事时提不起劲或没有兴趣' },
      { key: 'q2', label: '感到心情低落、沮丧或绝望' },
      { key: 'q3', label: '入睡困难、睡不安稳或睡眠过多' },
      { key: 'q4', label: '感觉疲倦或没有活力' },
      { key: 'q5', label: '食欲不振或吃太多' },
      { key: 'q6', label: '觉得自己很糟，或觉得自己很失败、让自己/家人失望' },
      { key: 'q7', label: '注意力难以集中（看报、看电视等）' },
      { key: 'q8', label: '动作/说话缓慢到他人可察觉，或相反地烦躁坐立不安' },
      { key: 'q9', label: '有不如死掉或用某种方式伤害自己的念头' }
    ],
    levels: [],
    grades: [
      { min: 20, max: 27, label: '重度抑郁', level: 'bad' },
      { min: 15, max: 19, label: '中重度抑郁', level: 'bad' },
      { min: 10, max: 14, label: '中度抑郁', level: 'warn' },
      { min: 5, max: 9, label: '轻度抑郁', level: 'warn' },
      { min: 0, max: 4, label: '无/极轻', level: 'ok' }
    ]
  },
  {
    tpl: 'gad7', title: 'GAD-7 焦虑自评', sub: '7 题 · 满分 21', tab: 'special', kind: 'items-select', max: 21,
    note: '过去 2 周内焦虑症状频率；0=从不，1=几天，2=一半以上天数，3=几乎每天。≥10 分建议进一步评估。',
    items: [
      { key: 'q1', label: '感到紧张、焦虑或急切' },
      { key: 'q2', label: '不能停止或控制担忧' },
      { key: 'q3', label: '对各种各样的事情担忧过多' },
      { key: 'q4', label: '很难放松下来' },
      { key: 'q5', label: '烦躁不安，难以静坐' },
      { key: 'q6', label: '容易烦恼或易被激怒' },
      { key: 'q7', label: '感到害怕，好像有可怕的事情发生' }
    ],
    levels: [],
    grades: [
      { min: 15, max: 21, label: '重度焦虑', level: 'bad' },
      { min: 10, max: 14, label: '中度焦虑', level: 'warn' },
      { min: 5, max: 9, label: '轻度焦虑', level: 'warn' },
      { min: 0, max: 4, label: '最小/无焦虑', level: 'ok' }
    ]
  },
  {
    tpl: 'moca', title: 'MoCA 蒙特利尔认知评估', sub: '认知筛查 · 满分 30', tab: 'special', kind: 'items-number', max: 30,
    note: '<26 分提示轻度认知障碍；受教育年限 <12 年者总分加 1 分。各条目上限按原版量表核对。',
    items: [
      { key: 'visuo', label: '视空间/执行功能', max: 5 },
      { key: 'naming', label: '命名', max: 3 },
      { key: 'attention', label: '注意', max: 4 },
      { key: 'calculation', label: '计算', max: 3 },
      { key: 'memory', label: '延迟回忆', max: 5 },
      { key: 'language', label: '语言', max: 3 },
      { key: 'abstraction', label: '抽象概括', max: 1 },
      { key: 'orientation', label: '定向力', max: 6 }
    ],
    levels: [],
    grades: [
      { min: 26, max: 30, label: '认知正常', level: 'ok' },
      { min: 0, max: 25, label: '轻度认知障碍可能', level: 'bad' }
    ]
  },
  {
    tpl: 'odi', title: 'ODI 腰痛功能障碍指数', sub: '10 题 · 原始分 0–50（换算百分比）', tab: 'motor', kind: 'items-select', max: 50,
    note: '每题 0–5 分，总分 /50×100%（原始分×2）为障碍指数；妊娠或严重合并症需在备注中说明。分级按换算后百分比对照官方五级：0–20% 轻微、21–40% 中度、41–60% 重度、61–80% 严重、81–100% 卧床或需复核作答；本工具不自动判定等级。',
    items: [
      { key: 'pain', label: '疼痛程度' },
      { key: 'selfcare', label: '自理（洗漱/穿衣等）' },
      { key: 'lifting', label: '提物' },
      { key: 'walking', label: '行走' },
      { key: 'sitting', label: '坐立' },
      { key: 'standing', label: '站立' },
      { key: 'sleep', label: '睡眠' },
      { key: 'social', label: '社交活动' },
      { key: 'travel', label: '旅行/出行' },
      { key: 'daily', label: '日常工作/家务' }
    ],
    levels: [],
    grades: []
  },
  {
    tpl: 'ndi', title: 'NDI 颈椎功能障碍指数', sub: '10 题 · 原始分 0–50（换算百分比）', tab: 'motor', kind: 'items-select', max: 50,
    note: '每题 0–5 分，总分 /50×100%（原始分×2）；适用于颈椎病、颈痛患者。分级按换算后百分比对照：0–20% 轻度、21–40% 中度、41–60% 重度、61–80% 严重、81–100% 极重度；本工具不自动判定等级。',
    items: [
      { key: 'pain', label: '颈痛强度' },
      { key: 'selfcare', label: '个人护理' },
      { key: 'lifting', label: '抬物' },
      { key: 'reading', label: '阅读' },
      { key: 'headache', label: '头痛' },
      { key: 'concentration', label: '集中注意力' },
      { key: 'work', label: '工作' },
      { key: 'driving', label: '驾驶' },
      { key: 'sleep', label: '睡眠' },
      { key: 'leisure', label: '休闲活动' }
    ],
    levels: [],
    grades: []
  },
  {
    tpl: 'fmaue', title: 'Fugl-Meyer 上肢运动评估（FMA-UE）', sub: '每项 0–2 分 · 满分 66', tab: 'motor', kind: 'items-number', max: 66,
    note: '每项 0 分=不能完成，1 分=部分完成，2 分=充分完成；条目分组按原版上肢分期核对。严重程度分级切点各研究不一、无统一界值，具体以量表原版及研究约定为准。',
    items: [
      { key: 'reflex', label: '反射活动', max: 4 },
      { key: 'shoulder', label: '肩臂共同运动', max: 12 },
      { key: 'elbow', label: '肘屈/伸协同', max: 10 },
      { key: 'wrist', label: '腕稳定性', max: 10 },
      { key: 'hand', label: '手指与手功能', max: 14 },
      { key: 'coordination', label: '协调与速度', max: 6 },
      { key: 'voluntary', label: '分离运动', max: 10 }
    ],
    levels: [],
    grades: []
  },
  {
    tpl: 'sixmwt', title: '6 分钟步行试验（6MWT）', sub: '单条目 · 距离（米）', tab: 'special', kind: 'items-number', max: 600,
    note: '记录 6 分钟内最大步行距离（米）；结合心率、血氧与呼吸困难评分综合判读。',
    items: [ { key: 'distance', label: '6 分钟步行距离', max: 600 } ],
    levels: [],
    grades: [
      { min: 450, max: 600, label: '心功能正常/轻度受损', level: 'ok' },
      { min: 300, max: 449, label: '心功能中度受损', level: 'warn' },
      { min: 150, max: 299, label: '心功能重度受损', level: 'bad' },
      { min: 0, max: 149, label: '心功能极重度受损', level: 'bad' }
    ]
  },
  {
    tpl: 'tug', title: 'TUG 起立行走测试', sub: '单条目 · 耗时（秒）', tab: 'func', kind: 'items-number', max: 30,
    note: '从椅子站起走 3 米转身返回坐下计时；>13.5 秒提示跌倒风险增高。',
    items: [ { key: 'time', label: '起立行走耗时', max: 30 } ],
    levels: [],
    grades: [
      { min: 13.5, max: 30, label: '跌倒风险增高', level: 'bad' },
      { min: 10, max: 13.4, label: '需关注', level: 'warn' },
      { min: 0, max: 9.9, label: '正常', level: 'ok' }
    ]
  }
];

/* 常用康复量表目录（v1.23）：评估页可按页签浏览，已内置/已加入的量表标灰不可重复添加；
   未加入的候选量表可一键加入自定义量表区。候选条目为简式总分/分级录入，
   分项赋分与 cutoff 阈值须按量表原版核对后再正式使用（note 已标注）。 */
const SCALE_CATALOG = [
  // —— 运动功能 ——
  { refTitle: '徒手肌力', tab: 'motor', status: 'builtin' },
  { refTitle: 'Ashworth', tab: 'motor', status: 'builtin' },
  { refTitle: 'Brunnstrom', tab: 'motor', status: 'builtin' },
  { refTitle: 'Fugl-Meyer 上肢', tab: 'motor', status: 'seed' },
  { refTitle: 'Fugl-Meyer 下肢', tab: 'motor', status: 'seed' },
  { refTitle: 'Borg', tab: 'motor', status: 'seed' },
  { refTitle: 'TUG', tab: 'motor', status: 'seed' },
  { refTitle: '10 米步行', tab: 'motor', status: 'seed' },
  { refTitle: '6 分钟步行', tab: 'motor', status: 'seed' },
  {
    catId: 'cat_sara', title: 'SARA 共济失调评定量表', sub: '总分 40 分 · 协调共济', tab: 'motor', kind: 'items-number', max: 40,
    note: 'Scale for the Assessment and Rating of Ataxia，用于小脑/脑干病变等共济失调程度评定；简式总分录入，分项评分与分级以原版为准。',
    source: 'T/CARD 057—2024 脑卒中重症康复指南',
    levels: []
  },
  {
    catId: 'cat_demmi', title: 'DEMMI 德莫顿活动指数', sub: '总分 100 分 · 早期活动能力', tab: 'motor', kind: 'items-number', max: 100,
    note: 'DE Morton Mobility Index，适合重症/早期卧床患者活动能力评定；简式总分录入，分级以原版为准。',
    source: 'T/CARD 057—2024 脑卒中重症康复指南',
    levels: []
  },
  {
    catId: 'cat_mts', title: '改良 Tardieu 痉挛分级（MTS）', sub: '0–4 级 · 区分痉挛与挛缩', tab: 'motor', kind: 'single-select', max: 4,
    note: 'MTS 按被动牵伸速度区分痉挛与挛缩，精确度高于改良 Ashworth；分级判读以原版为准。',
    source: '中国脑血管病临床管理指南（第2版）康复章',
    levels: [
      { v: 0, label: '0 级：无痉挛' },
      { v: 1, label: '1 级：肌肉轻微张力增高' },
      { v: 2, label: '2 级：痉挛明显，肢体易被动活动' },
      { v: 3, label: '3 级：痉挛严重，被动活动困难' },
      { v: 4, label: '4 级：僵硬于屈/伸位，不能活动' }
    ]
  },
  // —— 活动与平衡 ——
  { refTitle: 'Barthel', tab: 'func', status: 'builtin' },
  { refTitle: 'Berg', tab: 'func', status: 'builtin' },
  { refTitle: 'Holden', tab: 'func', status: 'builtin' },
  { refTitle: 'FIM', tab: 'func', status: 'seed' },
  { refTitle: 'ODI', tab: 'func', status: 'seed' },
  { refTitle: 'WOMAC', tab: 'func', status: 'seed' },
  { refTitle: 'Lysholm', tab: 'func', status: 'seed' },
  { refTitle: 'Constant', tab: 'func', status: 'seed' },
  {
    catId: 'cat_norton', title: 'Norton 压疮风险评分', sub: '总分 40 分 · ≤14 分为风险', tab: 'func', kind: 'items-number', max: 40,
    note: 'Norton 量表评估皮肤受压风险，≤14 分提示存在压疮风险；简式总分录入，分项与分级以原版为准。',
    source: '长期卧床老人并发症防护指南（Braden/Norton 阈值）',
    levels: []
  },
  {
    catId: 'cat_rbmt', title: 'Rivermead 行为记忆测验（RBMT）', sub: '总分 · 日常记忆功能', tab: 'func', kind: 'items-number', max: 24,
    note: 'RBMT 评估日常实用记忆能力；简式总分录入，分项与分级以原版为准。',
    source: '认知康复常用量表',
    levels: []
  },
  // —— 专项评估 ——
  { refTitle: 'MMSE', tab: 'special', status: 'builtin' },
  { refTitle: '洼田', tab: 'special', status: 'builtin' },
  { refTitle: 'VAS', tab: 'special', status: 'builtin' },
  { refTitle: 'NIHSS', tab: 'special', status: 'seed' },
  { refTitle: 'mRS', tab: 'special', status: 'seed' },
  { refTitle: 'MoCA', tab: 'special', status: 'seed' },
  { refTitle: 'EAT-10', tab: 'special', status: 'seed' },
  { refTitle: 'GCS', tab: 'special', status: 'seed' },
  { refTitle: 'Braden', tab: 'special', status: 'seed' },
  { refTitle: 'Morse', tab: 'special', status: 'seed' },
  { refTitle: 'Caprini', tab: 'special', status: 'seed' },
  { refTitle: 'NRS2002', tab: 'special', status: 'seed' },
  { refTitle: 'PHQ-9', tab: 'special', status: 'seed' },
  { refTitle: 'GAD-7', tab: 'special', status: 'seed' },
  {
    catId: 'cat_fois', title: 'FOIS 功能性经口摄食量表', sub: '1–7 级 · 经口进食能力', tab: 'special', kind: 'single-select', max: 7,
    note: 'Functional Oral Intake Scale，评定经口摄食水平；分级判读以原版为准。',
    source: 'T/CARD 057—2024 脑卒中重症康复指南',
    levels: [
      { v: 1, label: '1 级：不能经口进食' },
      { v: 2, label: '2 级：仅依赖管饲' },
      { v: 3, label: '3 级：管饲辅以少量经口' },
      { v: 4, label: '4 级：可经口进食单一质地' },
      { v: 5, label: '5 级：可经口进食两种质地' },
      { v: 6, label: '6 级：可经口进食多种质地' },
      { v: 7, label: '7 级：完全经口进食，不受限' }
    ]
  },
  {
    catId: 'cat_mmasa', title: 'MMA-SA 改良曼恩吞咽能力评估', sub: '总分 78 分 · 吞咽能力', tab: 'special', kind: 'items-number', max: 78,
    note: 'Modified Mann Assessment of Swallowing Ability，意识清楚患者吞咽能力评估；简式总分录入，分项与分级以原版为准。',
    source: 'T/CARD 057—2024 脑卒中重症康复指南',
    levels: []
  },
  {
    catId: 'cat_hamd', title: 'HAMD 汉密尔顿抑郁量表', sub: '17 项常用 · 总分录入', tab: 'special', kind: 'items-number', max: 52,
    note: 'Hamilton Depression Rating Scale，抑郁严重程度他评量表；简式总分录入，分项与分级以原版为准，必要时请精神心理科会诊。',
    source: 'T/CARD 057—2024 脑卒中重症康复指南',
    levels: []
  },
  // —— 脊髓 / 呼吸 / 疼痛 / 骨科功能（v1.27 补充候选） ——
  {
    catId: 'cat_asia', title: 'ASIA 脊髓损伤神经学分类（AIS）', sub: 'A–E 级 · 损伤完全性分级', tab: 'special', kind: 'single-select', max: 5,
    note: 'ASIA 损伤分级：A 完全损伤（骶段 S4–S5 无感觉与运动保留）；B 感觉不完全；C 运动不完全（损伤平面以下半数以上关键肌肌力 <3 级）；D 运动不完全（半数以上 ≥3 级）；E 正常。运动与感觉总分按左右各 10 个关键肌与 28 个感觉关键点逐点记录。',
    source: 'ASIA/ISCoS 国际脊髓损伤神经学分类标准（2019 修订）',
    levels: [
      { v: 1, label: 'A 级：完全损伤' },
      { v: 2, label: 'B 级：感觉不完全损伤' },
      { v: 3, label: 'C 级：运动不完全（半数以上 <3 级）' },
      { v: 4, label: 'D 级：运动不完全（半数以上 ≥3 级）' },
      { v: 5, label: 'E 级：神经功能正常' }
    ]
  },
  {
    catId: 'cat_mmrc', title: 'mMRC 呼吸困难分级', sub: '0–4 级 · 慢阻肺症状评估', tab: 'special', kind: 'single-select', max: 4,
    note: 'mMRC 仅反映呼吸困难严重程度：0 级除剧烈运动外无明显气促；1 级平地快走或上缓坡时气促；2 级平地行走比同龄人慢或需停下歇息；3 级平地行走约 100 m 或数分钟需停下；4 级穿衣脱衣即气促、不能离家。',
    source: '慢性阻塞性肺疾病诊治指南（2021年修订版）',
    levels: [
      { v: 0, label: '0 级：剧烈运动时才有气促' },
      { v: 1, label: '1 级：平地快走或上缓坡气促' },
      { v: 2, label: '2 级：平地行走比同龄人慢或需歇息' },
      { v: 3, label: '3 级：平地行走约 100 m 或数分钟需停下' },
      { v: 4, label: '4 级：穿衣即气促，不能离家' }
    ]
  },
  {
    catId: 'cat_cat', title: 'CAT 慢阻肺评估测试', sub: '0–40 分 · 生活质量影响', tab: 'special', kind: 'items-number', max: 40,
    note: 'CAT 8 个条目各 0–5 分，总分 0–40：0–9 轻微影响，10–19 中等影响，20–29 严重影响，30–40 非常严重影响。简式总分录入，分项以原版为准。',
    source: '慢性阻塞性肺疾病诊治指南（2021年修订版）',
    levels: []
  },
  {
    catId: 'cat_dn4', title: 'DN4 神经病理性疼痛筛查', sub: '0–10 分 · ≥4 分提示', tab: 'special', kind: 'items-number', max: 10,
    note: 'DN4 含 7 个症状条目（烧灼、冷痛、电击样、针刺、麻木、蚁走感、瘙痒）与 3 个体征条目（触觉减退、针刺觉减退、触诱发痛），每项 1 分，总分 ≥4 分提示神经病理性疼痛可能。简式总分录入。',
    source: '神经病理性疼痛诊疗相关专家共识',
    levels: []
  },
  {
    catId: 'cat_ndi', title: 'NDI 颈椎功能障碍指数', sub: '0–50 分 · 分数越高障碍越重', tab: 'func', kind: 'items-number', max: 50,
    note: 'NDI 10 项各 0–5 分，实际得分/50×100% 为功能障碍百分比：0%–20% 轻度，21%–40% 中度，41%–60% 重度，61% 以上极重度。简式总分录入，分项以原版为准。',
    source: '骨科康复中国专家共识（2018）',
    levels: []
  },
  {
    catId: 'cat_harris', title: 'Harris 髋关节评分', sub: '0–100 分 · 疼痛与功能', tab: 'func', kind: 'items-number', max: 100,
    note: 'Harris 评分含疼痛、功能、畸形与活动度四部分，满分 100：90 分以上优，80–89 良，70–79 可，70 分以下差。简式总分录入，分项以原版为准。',
    source: '骨科康复中国专家共识（2018）',
    levels: []
  },
  {
    catId: 'cat_hss', title: 'HSS 膝关节评分', sub: '0–100 分 · 疼痛、功能与活动度', tab: 'func', kind: 'items-number', max: 100,
    note: 'HSS 评分含疼痛 30、功能 22、活动度 18、肌力 10、屈曲畸形 10、不稳定 10 及减分项，满分 100：85 分以上优，70–84 良，60–69 可，60 分以下差。简式总分录入。',
    source: '骨科康复中国专家共识（2018）',
    levels: []
  },
  {
    catId: 'cat_ucla', title: 'UCLA 肩关节评分', sub: '0–35 分 · 疼痛与功能', tab: 'func', kind: 'items-number', max: 35,
    note: 'UCLA 评分含疼痛 10、功能 10、主动前屈 5、前屈肌力 5、患者满意度 5，满分 35：34–35 优，29–33 良，21–28 可，20 分以下差。简式总分录入。',
    source: '肩关节疾病诊疗与康复相关共识',
    levels: []
  },
  {
    catId: 'cat_qdash', title: 'QuickDASH 上肢功能评定', sub: '0–100 分 · 分数越高障碍越重', tab: 'func', kind: 'items-number', max: 100,
    note: 'QuickDASH 为 DASH 简版 11 个条目，按公式换算为 0–100 分：0 分无功能障碍，100 分完全受限。简式录入换算后总分，分项以原版为准。',
    source: '骨科康复中国专家共识（2018）',
    levels: []
  },
  {
    catId: 'cat_hads', title: 'HADS 医院焦虑抑郁量表', sub: '0–42 分 · 焦虑 7 项 + 抑郁 7 项', tab: 'special', kind: 'items-number', max: 42,
    note: 'HADS 焦虑（HADS-A）与抑郁（HADS-D）各 7 项、各 0–21 分：0–7 正常，8–10 轻度，11–14 中度，15–21 重度。简式总分录入，建议分别记录 A 与 D 分值。',
    source: '临床常用情绪筛查量表',
    levels: []
  },
  {
    catId: 'cat_mnasf', title: 'MNA-SF 微型营养评定简表', sub: '0–14 分 · 营养风险', tab: 'special', kind: 'items-number', max: 14,
    note: 'MNA-SF 6 个条目，满分 14：12–14 营养正常，8–11 有营养不良风险，0–7 营养不良。简式总分录入。',
    source: '老年慢阻肺全周期康复评估与治疗呼吸与康复专家共识（2024）',
    levels: []
  },
  {
    catId: 'cat_fga', title: 'FGA 功能性步态评估', sub: '0–30 分 · 动态平衡与步态', tab: 'func', kind: 'items-number', max: 30,
    note: 'FGA 10 项各 0–3 分，满分 30；<22 分提示跌倒风险增加。与 Berg 相比更侧重动态与复杂环境下的步态能力。简式总分录入。',
    source: '前庭疾病前庭康复专家共识（2024）',
    levels: []
  }
];

/* 康复评估速查知识库（v1.24）：只读参考卡片，供评估时对照查阅，不参与病历打分与生成。
   cat: neuro 神经康复 / ortho 骨肌康复；part 为部位分组标题；type: compare/stage/table/testTable/text。
   诊断效能（敏感度/特异度）为文献常用范围，分级与 cutoff 以教材及量表原版为准；内容仅供康复专业人员临床参考，不替代面诊与诊断。 */
const KNOWLEDGE_GROUPS = [
  // ================= 神经康复 =================
  {
    id: 'kn-umn', cat: 'neuro', title: '上运动神经元 vs 下运动神经元损伤对照', en: 'UMN vs LMN Lesion',
    type: 'compare', headers: ['项目', '上运动神经元（锥体束）', '下运动神经元（周围神经/前角）'],
    rows: [
      ['肌力', '减弱，偏瘫/单瘫/截瘫分布', '减弱，按周围神经或脊髓节段分布'],
      ['肌张力', '增高（痉挛），折刀样/铅管样', '降低或弛缓'],
      ['腱反射', '亢进', '减弱或消失'],
      ['病理反射', '阳性（Babinski 等）', '阴性'],
      ['肌萎缩', '晚期废用性萎缩，程度较轻', '早期明显，按神经分布'],
      ['肌束颤动', '无', '可有肌束颤动'],
      ['肌电图', '失神经电位不明显', '可见纤颤电位、正锐波、运动单位减少']
    ],
    notes: ['鉴别需结合病史、神经系统查体与肌电图/神经传导检查综合判断。']
  },
  {
    id: 'kn-brunnstrom', cat: 'neuro', title: 'Brunnstrom 运动功能分期', en: 'Brunnstrom Recovery Stages I–VI',
    type: 'stage', headers: ['期', '名称', '主要表现'],
    rows: [
      ['Ⅰ', '弛缓期', '无随意运动，肌张力低下，腱反射减弱'],
      ['Ⅱ', '联合反应期', '出现联合反应与共同运动，痉挛开始出现'],
      ['Ⅲ', '痉挛高峰期', '可随意引起共同运动，痉挛达高峰'],
      ['Ⅳ', '分离运动初期', '出现脱离共同运动的分离运动，痉挛减轻'],
      ['Ⅴ', '分离运动期', '分离运动更充分，痉挛继续减轻'],
      ['Ⅵ', '近正常期', '协调与精细运动接近正常，痉挛基本消失']
    ],
    notes: ['分期用于判断恢复阶段并制定对应训练目标，需结合肌力、肌张力、平衡与 ADL 综合评定。']
  },
  {
    id: 'kn-fma', cat: 'neuro', title: 'Fugl-Meyer 运动功能评估（FMA）', en: 'Fugl-Meyer Assessment',
    type: 'text',
    body: '基于 Brunnstrom 分期的定量运动评定：上肢部分 33 项、每项 0–2 分、满分 66；下肢部分 17 项、满分 34。分数越低提示运动障碍越重，可辅以感觉、平衡、疼痛与关节活动度分项综合判断。',
    notes: ['严重程度分级切点各研究不一、无统一界值，具体以量表原版及研究约定为准。']
  },
  {
    id: 'kn-mas', cat: 'neuro', title: '改良 Ashworth 量表（MAS）', en: 'Modified Ashworth Scale',
    type: 'text',
    body: '评定被动牵伸时的肌张力增高（痉挛）程度，分 0、1、1+、2、3、4 级；0 级无肌张力增高，4 级患肢僵硬于屈/伸位不能活动。牵伸速度与角度需标准化，结果受体位、疼痛与疲劳影响。',
    notes: ['如需区分痉挛与挛缩、精确量化，可加用改良 Tardieu 分级（MTS）。']
  },
  {
    id: 'kn-bbs', cat: 'neuro', title: 'Berg 平衡量表（BBS）', en: 'Berg Balance Scale',
    type: 'text',
    body: '14 项静态与动态平衡任务，每项 0–4 分，满分 56 分。41–56 独立行走；21–40 需辅助行走；0–20 轮椅/卧床；<45 分提示跌倒风险增加，需加强监护与平衡训练。',
    notes: ['评定取最能代表患者当前表现的一档，认知障碍、疼痛会影响完成质量。']
  },
  {
    id: 'kn-flaccid', cat: 'neuro', title: '弛缓期 · Brunnstrom Ⅰ–Ⅱ 期', en: 'Flaccid Stage',
    type: 'text',
    body: '良肢位摆放与定时翻身；被动关节活动维持关节活动度；关节挤压、负重与体位促通；诱发主动运动；预防压疮、下肢深静脉血栓、肺部感染与关节挛缩等并发症。',
    notes: ['此期避免过度牵拉弛缓肢体，注意肩保护，防止肩关节半脱位与肩痛。']
  },
  {
    id: 'kn-spastic', cat: 'neuro', title: '痉挛期 · Brunnstrom Ⅲ–Ⅳ 期', en: 'Spastic Stage',
    type: 'text',
    body: '抗痉挛体位与持续牵伸；抑制异常共同运动模式；促通分离运动；配合物理因子、矫形器与体位管理控制痉挛；渐进强化主动运动。',
    notes: ['痉挛明显影响活动或护理时，需医师评估药物/肉毒毒素等抗痉挛方案，康复训练与之配合。']
  },
  {
    id: 'kn-recovery', cat: 'neuro', title: '恢复期 · Brunnstrom Ⅴ–Ⅵ 期', en: 'Recovery Stage',
    type: 'text',
    body: '强化分离运动与精细动作；肌力、耐力、平衡与步态训练；ADL 与手功能训练；环境改造与辅具适配，逐步回归家庭与社区。',
    notes: ['目标应结合患者家庭环境、职业与社会参与，设定可测量的短期与长期目标。']
  },

  // ================= 骨肌康复 · 肩关节 =================
  {
    id: 'kn-shoulder-anat', cat: 'ortho', part: '一、肩关节', title: '肩关节 · 基础解剖与生物力学', en: 'Shoulder Joint: Anatomy & Biomechanics',
    type: 'table', headers: ['肌肉', '神经支配', '主要功能'],
    rows: [
      ['冈上肌', '肩胛上神经 C5–C6', '外展启动（0°–15°），下压肱骨头'],
      ['冈下肌', '肩胛上神经 C5–C6', '外旋、后伸'],
      ['小圆肌', '腋神经 C5–C6', '外旋、稳定'],
      ['肩胛下肌', '肩胛下神经 C5–C7', '内旋、前方稳定']
    ],
    notes: [
      '关节结构：盂肱关节（球窝关节）+ 肩锁关节 + 胸锁关节 + 肩胛胸壁关节（功能性）。',
      '肩袖四肌（SITS）：冈上肌、冈下肌、小圆肌、肩胛下肌，负责肱骨头下压与盂肱关节稳定。',
      '肱二头肌长头腱（LHB）：于结节间沟内滑动，下压肱骨头，辅助屈肘/旋后。',
      '肩胛肱骨节奏：0°–30° 盂肱主导；此后盂肱:肩胛胸壁 = 2:1（每上举 3° = 盂肱 2° + 肩胛 1°）。',
      '关节松动学（凸凹法则）：肱骨头为凸面，骨运动方向与滑动方向相反；外展/前屈→尾向滑动，外旋→前向滑动，内旋→后向滑动。'
    ]
  },
  {
    id: 'kn-shoulder-test', cat: 'ortho', part: '一、肩关节', title: '肩关节 · 特异性检查', en: 'Shoulder Special Tests',
    type: 'testTable', headers: ['测试', '方法', '阳性意义', '敏感度', '特异度', '来源'],
    rows: [
      ['Hawkins-Kennedy', '肩前屈 90°、屈肘 90°，被动内旋', '肩峰下撞击', '74–79%', '57–59%', 'Hegedus 2008'],
      ['Neer Test', '稳定肩胛骨，被动前屈至最大', '肩峰下撞击', '79%', '53–63%', 'Hegedus 2008'],
      ['Empty Can / Jobe', '外展 90°、水平内收 30°、拇指向下，抗阻', '冈上肌病变/撕裂', '72–88%', '56–62%', 'Itoi 1999; Hegedus 2012'],
      ['Drop Arm', '被动外展 90°，缓慢放下', '肩袖全层撕裂', '21–73%', '77–98%', 'Meta-analysis'],
      ['外旋抗阻测试', '屈肘 90° 贴体侧，抗阻外旋', '冈下肌/小圆肌病变', '~90%', '~74%', '数据有限'],
      ['Lift-off / Gerber', '手背贴腰后，推离背部', '肩胛下肌撕裂', '22–42%', '92–97%', 'Jain 2017'],
      ['Yergason’s', '屈肘 90° 旋前，抗阻旋后，触诊结节间沟', '肱二头肌长头腱炎', '43%', '79%', 'Hegedus 2012'],
      ['Speed’s Test', '肩前屈 60°、伸肘旋后，抗阻前屈', 'LHB 腱炎/SLAP', '~20%', '~78%', 'Hegedus 2012']
    ],
    notes: ['诊断效能为文献常用范围，供参考；单一试验不能确诊，需结合病史、查体与影像（超声/MRI）综合判断。']
  },
  {
    id: 'kn-shoulder-lesion', cat: 'ortho', part: '一、肩关节', title: '代表性病损：粘连性肩关节囊炎（肩周炎）', en: 'Adhesive Capsulitis',
    type: 'text',
    body: '好发于 50 岁左右，肩痛伴各方向主动、被动活动受限，病程分疼痛期、僵硬期、缓解期。康复以关节松动、关节囊牵伸、肩袖肌力与肩胛骨稳定性训练为主，配合疼痛管理与患者教育；需与肩袖撕裂、肩峰下撞击综合征、颈椎病及肩关节炎鉴别。',
    notes: ['被动活动度明显受限是与肩袖损伤鉴别的重要线索；诊断与治疗方案需由医师结合影像确定。']
  },
  // ================= 脊髓与并发症 =================
  {
    id: 'kn-asia', cat: 'neuro', part: '脊髓损伤', title: 'ASIA 损伤分级（AIS）与关键点', en: 'ASIA Impairment Scale',
    type: 'table', headers: ['级别', '定义', '临床含义'],
    rows: [
      ['A 完全损伤', '骶段 S4–S5 无感觉与运动保留', '损伤平面以下功能完全丧失，康复以代偿与并发症预防为主'],
      ['B 感觉不完全', '骶段保留感觉，无运动保留', '感觉有部分保留，运动恢复预后较差'],
      ['C 运动不完全', '损伤平面以下半数以上关键肌肌力 <3 级', '可有一定运动恢复，需长期肌力与功能训练'],
      ['D 运动不完全', '半数以上关键肌肌力 ≥3 级', '多数可恢复站立或步行能力，重点在步态与耐力'],
      ['E 正常', '感觉与运动均正常', '既往有损伤但当前神经功能正常']
    ],
    notes: ['神经损伤平面取感觉与运动平面中最高的正常节段；评定需在伤后 72 小时至 1 周、脊髓休克期后进行。', '运动评分满分 100（左右各 10 个关键肌、0–5 级），轻触觉与针刺觉各 112 分。']
  },
  {
    id: 'kn-dvt', cat: 'neuro', part: '常见并发症', title: '深静脉血栓（DVT）识别与预防', en: 'Deep Vein Thrombosis',
    type: 'table', headers: ['环节', '要点', '康复科做法'],
    rows: [
      ['高危人群', '脊髓损伤、髋膝关节置换、长期卧床、恶性肿瘤、既往血栓史', '入院即评估（Caprini），高危者重点监测'],
      ['典型表现', '单侧下肢肿胀、疼痛、皮温升高、浅静脉扩张', '每日测量下肢周径、观察皮温与颜色'],
      ['辅助检查', 'D-二聚体、下肢静脉彩超', '怀疑时立即制动并联系医师，避免按摩挤压患肢'],
      ['物理预防', '间歇充气加压（IPC）、梯度弹力袜、早期活动、踝泵', '无禁忌者全程使用，训练前后检查佩戴情况'],
      ['药物预防', '低分子肝素等，按出血风险决定', '观察穿刺点、牙龈与皮肤出血倾向']
    ],
    notes: ['已确诊 DVT 者禁止患肢按摩、主动抗阻与剧烈活动，防止血栓脱落。']
  },
  {
    id: 'kn-pressure', cat: 'neuro', part: '常见并发症', title: '压力性损伤分期与处理', en: 'Pressure Injury Staging',
    type: 'table', headers: ['分期', '表现', '康复护理要点'],
    rows: [
      ['1 期', '完整皮肤出现指压不变白的红斑', '解除压迫、每 2 小时翻身、减压垫'],
      ['2 期', '部分皮层缺失，浅表溃疡或水疱', '保护创面、避免摩擦剪切、保持清洁干燥'],
      ['3 期', '全层皮肤缺失，可见皮下脂肪', '专科换药、营养支持、严格减压'],
      ['4 期', '全层组织缺失，可见筋膜、肌肉或骨', '多学科处理，评估手术清创'],
      ['不可分期', '创面被腐肉或焦痂覆盖', '清除坏死组织后重新分期'],
      ['深部组织损伤', '完整或破损皮肤下呈持续深红、栗色或紫色', '密切观察，避免受压与按摩']
    ],
    notes: ['Braden 评分 ≤12 分属高危，需落实翻身卡、减压床垫与营养评估。']
  },
  // ================= 骨科术后 =================
  {
    id: 'kn-tka', cat: 'ortho', part: '关节置换术后', title: '全膝关节置换术后康复进程', en: 'TKA Rehabilitation Timeline',
    type: 'stage', headers: ['阶段', '时间', '重点'],
    rows: [
      ['术后早期', '0–24 小时', '踝泵、股四头肌与腘绳肌等长、冷疗、抬高患肢，第 1 天尽量下床'],
      ['住院期', '2–7 天', '主动及主动辅助活动度、步态与转移训练，助行器辅助，不常规使用 CPM'],
      ['早期居家', '1–2 周', '屈膝达 90°、伸膝达 0°，继续肌力与步态训练，控制肿胀'],
      ['功能强化', '2–6 周', '屈膝 ≥110°，上下楼梯，ADL 独立，屈伸肌力 4+ 级'],
      ['回归期', '6 周以后', '步态与耐力训练，逐步恢复日常与社会活动']
    ],
    notes: ['避免深蹲、盘腿、跪位；抬高患肢时髋屈 30°、膝屈 30°–90°，连续不超过 6 小时。']
  },
  {
    id: 'kn-tha', cat: 'ortho', part: '关节置换术后', title: '全髋关节置换术后禁忌体位与进程', en: 'THA Precautions',
    type: 'table', headers: ['阶段', '时间', '目标与注意'],
    rows: [
      ['第一阶段', '术后 1 周内', '减轻疼痛肿胀，独立完成床-轮椅-厕所转移；避免屈髋 >90°、内收过中线、内旋'],
      ['第二阶段', '术后 2–6 周', '无辅助装置独立步行、步态正常，独立 ADL；避免久坐 >1 小时'],
      ['第三阶段', '术后 12 周', '上下台阶、独立穿脱裤袜，起立-行走计时与单腿站立达同龄水平']
    ],
    notes: ['后外侧入路者禁忌更严格；仰卧时双膝间垫枕，不将枕垫于膝下；不坐矮凳、不翘二郎腿。']
  },
  // ================= 吞咽 / 认知 / 步态 / 疼痛 / 平衡 =================
  {
    id: 'kn-swallow', cat: 'neuro', part: '吞咽与进食', title: '洼田饮水试验与 FOIS 分级对照', en: 'Dysphagia Screening & FOIS',
    type: 'table', headers: ['洼田分级', '表现', '对应进食建议'],
    rows: [
      ['1 级（正常）', '5 秒内 1 次饮完 30 mL，无呛咳', '可正常经口进食'],
      ['2 级（可疑）', '5 秒以上能 1 次饮完，或 5 秒内分 2 次饮完，无呛咳', '慢速小口，进食时坐直、专注'],
      ['3 级（异常）', '能 1 次饮完，但有呛咳', '糊状或增稠液体，进食后检查口腔残留'],
      ['4 级（异常）', '分 2 次以上饮完，有呛咳', '暂停稀液体，改糊状，必要时吞咽造影评估'],
      ['5 级（异常）', '频繁呛咳，难以全部咽下', '暂停经口进食，评估管饲与吞咽治疗']
    ],
    notes: ['FOIS 1–3 级依赖管饲，4–6 级可部分经口，7 级完全经口不受限；进食体位取坐位或床头抬高 ≥30°。']
  },
  {
    id: 'kn-cog', cat: 'neuro', part: '认知与情绪', title: 'MMSE 与 MoCA 的选用与切点', en: 'MMSE vs MoCA',
    type: 'compare', headers: ['项目', 'MMSE', 'MoCA'],
    rows: [
      ['满分', '30 分', '30 分'],
      ['侧重', '定向、记忆、语言，对重度损害敏感', '执行、注意、视空间，对轻度认知障碍更敏感'],
      ['常用切点', '≤26 分提示认知损害（需按教育年限校正）', '<26 分提示认知损害（教育年限 ≤12 年加 1 分）'],
      ['适用场景', '中重度认知障碍、随访', '轻度认知障碍、卒中后与帕金森病筛查'],
      ['短板', '天花板效应明显，轻度损害易漏诊', '受教育程度影响大，操作时间较长']
    ],
    notes: ['情绪筛查可并行 PHQ-9、GAD-7 或 HADS；认知评定结果需结合病史与日常功能判断。']
  },
  {
    id: 'kn-gait', cat: 'ortho', part: '步态与平衡', title: '常见异常步态识别', en: 'Abnormal Gait Patterns',
    type: 'table', headers: ['步态类型', '典型表现', '常见病因'],
    rows: [
      ['偏瘫步态', '患侧下肢伸肌共同运动，划圈步态，摆动相足下垂', '脑卒中后偏瘫'],
      ['剪刀步态', '双下肢内收交叉、足尖着地', '脑瘫、脊髓损伤痉挛期'],
      ['慌张步态', '起步困难、小步前冲、躯干前倾', '帕金森病'],
      ['共济失调步态', '步基宽、方向不稳、睁闭眼差异明显', '小脑或深感觉障碍'],
      ['跨阈步态', '抬腿过高、足下垂、落地拍打', '腓总神经损伤'],
      ['疼痛步态', '患肢支撑相缩短，躯干向健侧倾斜', '骨关节炎、骨折术后'],
      ['减痛步态（防痛）', '快速通过患肢，步幅缩短', '关节急性疼痛']
    ],
    notes: ['步态评定结合 10 米步行速度、TUG、FGA 与动态观察；必要时行三维步态分析。']
  },
  {
    id: 'kn-pain', cat: 'ortho', part: '疼痛管理', title: '疼痛类型与量表选择', en: 'Pain Types & Measures',
    type: 'compare', headers: ['类型', '特点', '常用工具'],
    rows: [
      ['伤害性疼痛', '与组织损伤相关，定位较明确，活动或负重加重', 'NRS / VAS，部位与诱发因素记录'],
      ['神经病理性疼痛', '烧灼、电击、针刺样，伴麻木或痛觉过敏', 'DN4（≥4 分提示）、LANSS'],
      ['中枢敏化', '范围弥漫、程度与损伤不符、伴疲劳睡眠障碍', '广泛疼痛指数、中枢敏化量表'],
      ['混合性疼痛', '以上类型并存，慢性肌骨疼痛常见', 'NRS 联合 DN4，分型后再定方案']
    ],
    notes: ['老年人、认知障碍者可用面部表情量表；疼痛评分 ≥4 分应纳入疼痛管理目标。']
  },
  {
    id: 'kn-balance', cat: 'ortho', part: '步态与平衡', title: '平衡与跌倒风险常用切点', en: 'Balance & Fall Risk Cutoffs',
    type: 'table', headers: ['工具', '评分范围', '常用判读'],
    rows: [
      ['Berg 平衡量表（BBS）', '0–56 分', '<45 分跌倒风险增加；<40 分需辅助器具'],
      ['TUG 计时起立-行走', '秒', '<10 s 独立；10–19 s 多数独立；≥20 s 需辅助；≥30 s 功能依赖'],
      ['单腿站立', '秒', '<5 s 提示平衡功能明显下降'],
      ['功能性前伸', '厘米', '<15 cm 提示跌倒风险增加'],
      ['FGA 功能性步态评估', '0–30 分', '<22 分提示跌倒风险增加']
    ],
    notes: ['评定结果需结合认知、视力、用药与居家环境综合判断，跌倒高危者落实看护与环境改造。']
  },
  {
    id: 'kn-radic', cat: 'ortho', part: '颈肩腰腿痛', title: '颈腰神经根定位速查', en: 'Radiculopathy Localization',
    type: 'table', headers: ['节段', '运动（关键肌）', '感觉区', '反射'],
    rows: [
      ['C5', '三角肌、肱二头肌', '肩外侧、上臂外侧', '肱二头肌反射'],
      ['C6', '肱二头肌、桡侧腕伸肌', '前臂外侧、拇指、示指', '肱桡肌反射'],
      ['C7', '肱三头肌、桡侧腕屈肌', '中指', '肱三头肌反射'],
      ['C8', '指总伸肌、指屈肌', '环指、小指、前臂内侧', '—'],
      ['L4', '胫前肌（足背屈）', '小腿前内侧、内踝', '膝反射'],
      ['L5', '踇长伸肌（踇背伸）', '小腿外侧、足背、踇趾', '—'],
      ['S1', '腓肠肌-比目鱼肌（跖屈）', '小腿后外侧、足外侧', '跟腱反射']
    ],
    notes: ['L5 为腰椎间盘突出最常见受累节段；S1 受累以跟腱反射减弱与足外侧麻木为特征，需与腓总神经损伤鉴别。']
  },
  {
    id: 'kn-kneeoa', cat: 'ortho', part: '膝关节', title: '膝骨关节炎 K-L 分级与处理', en: 'Kellgren-Lawrence Grading',
    type: 'table', headers: ['K-L 分级', 'X 线表现', '处理要点'],
    rows: [
      ['Ⅰ 级', '关节间隙可疑变窄，可有骨赘', '运动处方为主：股四头肌与臀中肌训练、减重、低冲击有氧'],
      ['Ⅱ 级', '明确骨赘，间隙轻度变窄', '肌力训练+关节松动+物理因子；避免深蹲、爬楼、久跪'],
      ['Ⅲ 级', '间隙中度变窄，软骨下骨硬化', '支具或楔形垫、关节腔注射评估；强化减重与有氧能力'],
      ['Ⅳ 级', '间隙消失，明显内翻或外翻畸形', '评估置换指征；术前康复（肌力、宣教、戒烟）']
    ],
    notes: ['体重下降 10% 可明显减轻疼痛并改善功能；WOMAC 与 6 分钟步行距离是常用疗效指标。']
  },
  {
    id: 'kn-ankle', cat: 'ortho', part: '踝与足', title: '踝关节扭伤分级与 Ottawa 准则', en: 'Ankle Sprain & Ottawa Rules',
    type: 'table', headers: ['分级 / 准则', '判定', '处理'],
    rows: [
      ['Ⅰ 度', '韧带牵拉无撕裂，轻度肿痛，可负重', '保护性负重、冰敷、早期活动与平衡训练'],
      ['Ⅱ 度', '部分撕裂，肿胀瘀斑，负重疼痛', '护踝或支具 1–2 周，渐进负重+本体感觉训练'],
      ['Ⅲ 度', '完全撕裂，明显不稳，不能负重', '短期固定与免负重，评估手术；4–6 周渐进康复'],
      ['Ottawa 准则', '内外踝后缘或尖端 6 cm 内、第五跖骨基底、舟骨压痛；或伤后即刻与急诊不能负重 4 步', '满足任一项即需 X 线排除骨折']
    ],
    notes: ['慢性踝不稳以反复扭伤、打软腿为主诉，需系统本体感觉、腓骨肌力量与落地控制训练。']
  },
  {
    id: 'kn-fracture', cat: 'ortho', part: '骨折与创伤', title: '骨折愈合分期与负重进度', en: 'Fracture Healing & Weight-bearing',
    type: 'table', headers: ['阶段', '时间', '临床要点'],
    rows: [
      ['炎症期', '0–7 天', '肿胀疼痛明显，等长收缩、抬高、冰敷，避免负重'],
      ['软骨痂期', '2–3 周', '纤维软骨连接形成，开始关节活动度与非负重肌力训练'],
      ['硬骨痂期', '4–8 周', 'X 线见骨痂，遵医嘱逐步部分负重，取决于内固定稳定性'],
      ['塑形期', '8 周至数月', '逐步全负重，力量与耐力训练，恢复步态与平衡']
    ],
    notes: ['负重进度由骨折部位、内固定方式与影像共同决定，不能按时间一刀切。']
  },
  {
    id: 'kn-acl-rtp', cat: 'ortho', part: '运动损伤', title: 'ACL 重建术后重返运动标准', en: 'Return to Sport Criteria',
    type: 'table', headers: ['维度', '标准', '说明'],
    rows: [
      ['时间', '术后 ≥9 个月', '单纯时间达标不构成重返依据'],
      ['肌力', '股四头肌与腘绳肌 LSI ≥90%', '等速 60°/s 峰值力矩对比健侧'],
      ['跳跃', '单腿跳、三级跳、交叉跳 LSI ≥90%', '同时评估落地动作对称性'],
      ['量表', 'IKDC ≥85 分、ACL-RSI ≥76 分', '含心理准备度评估'],
      ['专项', '变向与对抗训练无恐惧', '逐步进入团队合练']
    ],
    notes: ['建议完成 6 项以上功能测试再判定；再损伤高峰在回归后 9–12 个月。']
  },
  {
    id: 'kn-dfu', cat: 'ortho', part: '踝与足', title: '糖尿病足 Wagner 分级', en: 'Wagner Diabetic Foot Classification',
    type: 'table', headers: ['分级', '表现', '处理'],
    rows: [
      ['0 级', '有危险因素，皮肤完整', '足部教育、减压鞋、每日自查'],
      ['1 级', '表浅溃疡，无感染', '清创、减压（前足减压鞋或全接触石膏）、规律换药'],
      ['2 级', '深达肌腱或骨，无脓肿或骨髓炎', '清创+严格减压，评估下肢血运，抗感染'],
      ['3 级', '深部溃疡伴脓肿或骨髓炎', '住院抗感染、外科清创，免负重直至创面稳定'],
      ['4 级', '局限性坏疽（趾、前足或足跟）', '血管评估与血运重建，评估截肢范围'],
      ['5 级', '全足坏疽', '大截肢评估，多学科协作']
    ],
    notes: ['周围神经病变用 10 g 尼龙丝与振动阈值筛查；ABI <0.9 提示下肢动脉病变。']
  },
  {
    id: 'kn-hb', cat: 'neuro', part: '颅神经', title: '面神经功能 House-Brackmann 分级', en: 'House-Brackmann Grading',
    type: 'table', headers: ['分级', '程度', '表现'],
    rows: [
      ['Ⅰ 级', '正常', '各区面肌功能正常'],
      ['Ⅱ 级', '轻度', '闭目完全，用力时口角轻度不对称'],
      ['Ⅲ 级', '中度', '闭目需用力，额纹可动，口角明显不对称'],
      ['Ⅳ 级', '中重度', '闭目不全，额纹消失，口角明显不对称'],
      ['Ⅴ 级', '重度', '仅见轻微运动'],
      ['Ⅵ 级', '完全麻痹', '无任何运动']
    ],
    notes: ['多数特发性面神经麻痹在 3 周内开始恢复；4–6 个月仍未恢复者预后较差。Ⅳ 级及以上需重点做眼部保护。']
  },
  {
    id: 'kn-vrt', cat: 'neuro', part: '前庭与平衡', title: '前庭康复常用手法与 DHI 分级', en: 'Vestibular Rehab & DHI',
    type: 'table', headers: ['项目', '适用', '要点'],
    rows: [
      ['Epley 复位', '后半规管 BPPV', '多数 1 次复位即缓解，复发率约每年 15%–20%'],
      ['Semont 复位', '后半规管 BPPV', '不能耐受 Epley 或复位失败时选用'],
      ['Barbecue / Gufoni', '水平半规管 BPPV', '向健侧连续 90° 转动 4 次，或用 Gufoni 法'],
      ['习服与前庭训练', '慢性眩晕、PPPD', '每日 ≥3 次、每次 12–20 分钟，持续 4–6 周'],
      ['DHI 眩晕残障量表', '残障程度评估', '0–30 轻度、31–60 中度、61–100 重度']
    ],
    notes: ['急性期以复位为主，不推荐常规体位限制；复位后残余头晕可行前庭康复训练。']
  },
  {
    id: 'kn-spine-fusion', cat: 'ortho', part: '脊柱术后', title: '腰椎后路融合术后七阶段进程', en: 'Lumbar Fusion Rehabilitation',
    type: 'table', headers: ['阶段', '时间', '目标剂量'],
    rows: [
      ['第一阶段', '术后 0~2 周', '踝泵 5 分钟/组×2 组每日 3 次；股四头肌等长 10 秒×10~15 个每日 3 次；坐位 ≤20~30 分钟；不举 >2 kg'],
      ['第二阶段', '3~5 周', '背肌等长 6~10 秒×30 个每日 2 次；被动直腿抬高 >70°；步行渐至连续 20 分钟或 1 km'],
      ['第三阶段', '6~8 周', '腰椎稳定性训练（提肛收下颌、腰压床、对角线支撑、双腿搭桥）；步行 30 分钟或 2 km'],
      ['第四阶段', '9~12 周', '单腿搭桥等进阶稳定训练；步行 60 分钟或 5 km；坐位耐受 90 分钟'],
      ['第五~六阶段', '13~24 周', '逐步去除围腰；渐进抗阻与器械训练；恢复部分工作'],
      ['第七阶段', '25 周~1 年', '恢复体育运动；评估邻近节段；建立终身锻炼习惯']
    ],
    notes: ['早期（0~5 周）严禁腰部屈伸、侧弯与旋转。短节段手术术后 24 小时可下地，长节段可延至 72 小时；持续腰痛或下肢麻木加重需联系手术医师。']
  },
  {
    id: 'kn-rtsa', cat: 'ortho', part: '肩关节置换', title: '反式肩关节置换（rTSA）活动限制', en: 'rTSA Precautions',
    type: 'table', headers: ['项目', '限制', '原因'],
    rows: [
      ['活动平面', '早期只在肩胛平面活动（外展 30°、前屈 30°、旋转中立位）', '降低前部结构应力'],
      ['纯外展', '早期禁忌超过 30°', '脱位风险高于全肩置换'],
      ['后伸与内收', '避免超过中立位', '增加假体后方应力'],
      ['内旋', '术后 6 周内不做主动内旋；12 周内避免手放背后', '防止后脱位'],
      ['吊带', '术后 3~4 周佩戴外展吊带或固定器', '保护假体与软组织'],
      ['三角肌训练', '上入路者 4 周等长、6 周主动活动度、12 周强化', '保护三角肌止点']
    ],
    notes: ['全肩置换（TSA）第一周白天佩戴固定器、首月夜间佩戴，共约 4 周吊带。出现突发剧痛、方肩畸形或主动活动突然丧失须立即就诊。']
  },
  {
    id: 'kn-icuaw', cat: 'neuro', part: '重症康复', title: 'ICU 获得性衰弱早期活动安全阈值', en: 'ICU-AW Early Mobilization',
    type: 'table', headers: ['项目', '安全阈值'],
    rows: [
      ['心率', '40~120 次/分'],
      ['血压', '收缩压 90~180 mmHg；平均动脉压 ≥65 mmHg'],
      ['呼吸频率', '≤35 次/分'],
      ['氧合', 'SpO₂ ≥90%；FiO₂ ≤60%；PEEP ≤10 cmH₂O'],
      ['血管活性药', '多巴胺 ≤10 μg/(kg·min)；去甲肾上腺素或肾上腺素 ≤0.1 μg/(kg·min)'],
      ['开始时机', '入 ICU 24~48 小时后；站立训练需生命体征平稳且 48 小时无病情进展']
    ],
    notes: ['任一条不满足即暂停当日升级。MRC 肌力总分 <48 分提示 ICU-AW；被动关节活动每日 2~3 次。']
  },
  {
    id: 'kn-elbow-stage', cat: 'ortho', part: '肘关节', title: '肘关节骨折术后三阶段剂量', en: 'Elbow Post-op Phases',
    type: 'table', headers: ['阶段', '时间', '关键剂量与阈值'],
    rows: [
      ['炎症 / 保护期', '0~2 周', '手肌腱滑动每日 3 次×20 个；腕屈伸每日 3 次×20 个；肘主动辅助每日 3~4 次×10 个；严禁粗暴被动'],
      ['纤维形成期', '3~8 周', '轻柔被动每日 1~2 次，每方向 3 组×10 个、每个 10~20 秒；等长 10 秒×20 次；不做抗阻'],
      ['瘢痕成熟期', '9~24 周', '关节松动 Ⅱ~Ⅳ 级；骨折愈合后渐进抗阻；超声波每次 10 分钟；冰敷每次 20 分钟']
    ],
    notes: ['正常肘关节伸展 0°、屈曲 140°~145°。伤后 2 个月活动度 <30°，或被动大于主动超过 20°，需转诊评估；小指与环指麻木提示尺神经受累。']
  },
  {
    id: 'kn-spasm', cat: 'neuro', part: '痉挛管理', title: '痉挛评估与处理阶梯', en: 'Spasticity Management',
    type: 'table', headers: ['层级', '方法', '要点'],
    rows: [
      ['评估', 'MAS / Tardieu / 阵挛', 'MAS 简便易行；Tardieu 用 R1 与 R2 区分速度依赖性与挛缩'],
      ['一线', '牵伸、体位、支具', '缓慢持续牵伸每次 30 秒×3~5 组、每日 2 次，禁弹震式牵拉'],
      ['局灶', 'A 型肉毒毒素', '注射后 2~3 天开始训练，1~2 周达峰，疗效维持 3~4 个月'],
      ['全身', '口服巴氯芬 / 替扎尼定', '注意嗜睡与肝肾功能，不可骤停（可致反跳）'],
      ['手术', '软组织延长 / 肌腱切断', '可矫正者伤后 1 年内评估，固定畸形需骨科处理']
    ],
    notes: ['痉挛突然加重先排查诱因：尿路感染、便秘、压疮、嵌甲。功能目标优先于单纯降低肌张力。']
  },
  {
    id: 'kn-lymph', cat: 'ortho', part: '淋巴水肿', title: '淋巴水肿分期与 CDT 参数', en: 'Lymphedema & CDT',
    type: 'table', headers: ['项目', '要点'],
    rows: [
      ['临床分期', '0 期亚临床；Ⅰ 期凹陷性、抬高可消退；Ⅱ 期抬高不消退、皮肤变硬；Ⅲ 期象皮肿'],
      ['周径分级', '较健侧差 <3 cm 轻度；3~5 cm 中度；>5 cm 重度'],
      ['手法引流', '每日 1 次、每次 30~60 分钟，禁暴力按压，感染期暂缓'],
      ['压力治疗', '绷带远端 30~40 mmHg、近端 15~20 mmHg，每日约 23 小时；维持期袖套 20~40 mmHg'],
      ['运动治疗', '穿戴压力后进行，每组 10~15 次、每日 2 组、每次 15~20 分钟'],
      ['患肢保护', '禁测血压、抽血、输液；避免提举 >5 kg 与长时间下垂']
    ],
    notes: ['突发红肿热痛提示丹毒或蜂窝织炎，须立即就诊；发作期禁按摩与加压治疗。']
  },
  {
    id: 'kn-osteo', cat: 'ortho', part: '骨质疏松', title: '骨质疏松运动处方与评估切点', en: 'Osteoporosis Exercise & Assessment',
    type: 'table', headers: ['项目', '要点'],
    rows: [
      ['诊断切点', 'DXA 骨密度 T 值：>-1.0 正常；-1.0~-2.5 骨量减少；≤-2.5 骨质疏松；合并脆性骨折为严重骨质疏松'],
      ['骨折风险', 'FRAX 评估 10 年风险：髋部 ≥3% 或主要骨质疏松性骨折 ≥20% 为高危'],
      ['抗阻训练', '每周 2~3 次，对髋部骨密度获益最佳；50%~60% 1RM 起、2~3 组×8~12 次'],
      ['负重与有氧', '健步走、广场舞每周 3~5 次、每次 30 分钟，累计 ≥150 分钟/周'],
      ['平衡与防跌倒', '每周 ≥4 次；太极每周 >4 天、坚持 >10 个月对骨密度与平衡效果最好'],
      ['物理因子', '脉冲电磁场 8~100 Hz、1.2~5 mT、30~36 次、每次 30~60 分钟；全身振动可作辅助'],
      ['禁忌动作', '避免反复脊柱前屈与屈曲位核心训练（椎体骨折风险）；搬物时屈髋屈膝、腰背挺直']
    ],
    notes: ['评估用 Berg 与 MORSE；脊柱矫形器可缓解背痛；助行器与髋保护具按跌倒风险选择性使用。']
  },
  {
    id: 'kn-sarcopenia-cut', cat: 'ortho', part: '肌少症', title: '肌少症筛查与诊断切点', en: 'Sarcopenia Screening',
    type: 'table', headers: ['环节', '指标与切点'],
    rows: [
      ['初筛（任一阳性）', '小腿围 男 <34.0 cm、女 <33.0 cm；握力 男 <28.0 kg、女 <18.0 kg；SARC-CalF ≥11 分'],
      ['Ishii 评分', '男 >105 分、女 >120 分提示风险（含年龄、握力、小腿围）'],
      ['肌肉量（确诊）', 'DXA：男 SMI <7.0、女 <5.4 kg/m²；BIA：男 <7.0、女 <5.7 kg/m²'],
      ['肌肉力量（确诊）', '握力 男 <28.0 kg、女 <18.0 kg'],
      ['躯体功能（确诊）', '6 m 步速 <1.0 m/s；5 次起坐 ≥12.0 s；SPPB ≤9 分'],
      ['诊断组合', '肌肉量下降 +（力量下降 或 功能下降）为肌少症；三项同时满足为严重肌少症']
    ],
    notes: ['运动以抗阻为主（1A）：3~5 次/周、50%~70% 1RM、每组 8~15 次、3~5 组、周期 >12 周；蛋白质 1.2~1.5 g/(kg·d) 三餐均匀分配。']
  },
  {
    id: 'kn-nb-path', cat: 'neuro', part: '神经源性膀胱', title: '神经源性膀胱管理路径', en: 'Neurogenic Bladder Pathway',
    type: 'table', headers: ['环节', '推荐与要点'],
    rows: [
      ['导尿方式', '清洁间歇导尿为金标准（1A）；脊髓损伤成年男性建议亲水涂层导尿管（1B）'],
      ['导尿频次', '一般每 4~6 小时一次；单次导尿量控制在 400 mL 以内，残余尿 >300 mL 时增加频次'],
      ['饮水计划', '每日 1500~2000 mL，睡前 2 小时限制饮水；记录排尿日记'],
      ['膀胱训练', '盆底肌训练用于主动收缩功能尚存者（1C），可结合生物反馈或盆底电刺激（1B）'],
      ['评估', '尿流动力学作为常规随访工具（1B）；脊髓损伤等上尿路高危者定期检查'],
      ['感染预防', '避免长期留置导尿；反复感染者可膀胱灌注透明质酸（1C）']
    ],
    notes: ['感染期先抗感染再调整导尿方案；出现发热、尿液浑浊、腰痛需排查上尿路损害。']
  },
  {
    id: 'kn-pdoc', cat: 'neuro', part: '意识障碍', title: '慢性意识障碍评估与促醒参数', en: 'pDoC Assessment & Neuromodulation',
    type: 'table', headers: ['项目', '参数与要点'],
    rows: [
      ['意识评估', 'CRS-R 为核心；10 天内评估至少 5 次、取最优，减少误诊'],
      ['意识分级', '病程 ≥28 天为慢性意识障碍：UWS/VS（仅反射动作）与 MCS（有明确觉知行为）'],
      ['rTMS', '5~20 Hz 刺激 DLPFC、后顶叶或运动区；强度 80%~100% RMT，总脉冲 1000~1500 个，疗程 10~20 天'],
      ['tDCS', '阳极刺激 DLPFC，电流密度 40~56 μA/cm²，每次 20 分钟、每日 2 次、疗程 10~20 天'],
      ['正中神经电刺激', '40 Hz、10~20 mA，每分钟刺激 20~30 秒，连续 3~8 小时，疗程 2 周'],
      ['高压氧', '0.05~0.1 MPa，每次 60~90 分钟，共 40~60 次']
    ],
    notes: ['暂停指征：收缩压 >180 或舒张压 >110 mmHg、MAP <65 mmHg、心率 <40 或 >130 次/分、呼吸 <5 或 >40 次/分、SpO₂ <88%。']
  },
  {
    id: 'kn-achilles', cat: 'ortho', part: '跟腱', title: '跟腱断裂术后六阶段时间轴', en: 'Achilles Repair Timeline',
    type: 'table', headers: ['阶段', '时间', '固定与训练', '进阶标志'],
    rows: [
      ['一', '0~2 周', '短腿石膏或步行靴 24 小时穿戴；非负重拄拐；髋膝足趾保持活动；禁主动背屈', '切口愈合、肿胀减轻'],
      ['二', '2~4 周', '靴内加 4~5 个楔子，第 4 周起每周去 1 个；拄拐部分负重；靴内范围主动跖屈', '疼痛允许下负重、跖屈改善'],
      ['三', '4~8 周', '逐步脱拐；弹力带抗阻跖屈/内翻/外翻；坐位提踵；功率车；步态再教育', '5~6 周全范围跖屈，7~8 周脱靴加后跟垫'],
      ['四', '8~12 周', '力量强化、本体感觉（单腿站立、摇板），背屈自然恢复', '正常行走、背屈接近健侧'],
      ['五', '12~20 周', '开链到闭链、单足提踵、双腿跳至单腿跳、蹦床慢跑、变向与专项', '单足提踵 10 次、跳跃对称'],
      ['六', '20 周以后', '爆发力与专项训练，重返运动评估', 'VISA-A 与跳跃测试达标']
    ],
    notes: ['再断裂多发生在术后 4~12 周；禁止暴力背屈与突然加速跑跳。']
  },
  {
    id: 'kn-pfp', cat: 'ortho', part: '髌股', title: '髌股疼痛 / 髌骨脱位三阶段方案', en: 'PFP Rehabilitation Phases',
    type: 'table', headers: ['阶段', '时间', '训练剂量', '进阶标准'],
    rows: [
      ['一', '0~2 周', '股四头肌等长 20 次×4 组/日；直腿抬高 15 次×3 组；踝泵 1000 次分 10 组；冰敷 20 分钟×3~5 次/日', '静息痛 ≤2/10、肿胀消退'],
      ['二', '3~6 周', '股内侧肌终末伸膝 15 次×3 组；臀中肌侧抬腿 15 次×3 组；微蹲 0~30° 每次 30 秒×5 组', '疼痛 ≤3/10、微蹲无痛'],
      ['三', '7~12 周', '单腿蹲 0~45° 10 次×3 组；单腿站立 30~60 秒×5 组；阶梯训练；髌骨轨迹训练', 'Lysholm ≥85、单腿蹲无痛'],
      ['重返运动', '3~6 个月', '慢跑→跳跃→变向渐进；必要时髌骨贴扎或鞋垫', '肌力达健侧 85%、跳跃对称']
    ],
    notes: ['禁忌：暴力屈膝、负重深蹲、膝外翻发力、长时间屈膝久坐。首次脱位复发率约 30%~50%。']
  },
  {
    id: 'kn-hipfx', cat: 'ortho', part: '髋部骨折', title: '髋部骨折术后康复要点', en: 'Hip Fracture Post-op',
    type: 'table', headers: ['项目', '要点'],
    rows: [
      ['负重', 'PFNA 内固定多允许早期负重；半髋置换按医嘱，一般术后 1~2 天床旁站立'],
      ['半髋禁忌', '屈髋不超过 90°、避免双腿交叉、避免患肢内旋（防脱位）'],
      ['下地节奏', '每日 3~4 次、每次 5~10 分钟渐增至 20 分钟，优于单次长时间'],
      ['肌力重点', '股四头肌等长与臀中肌训练（侧卧外展、站立重心转移），改善步态稳定'],
      ['并发症', '肺炎、深静脉血栓、压疮、谵妄；卧床一周肌力可下降约 20%'],
      ['随访', '术后 1、3 个月复查 X 线；同步抗骨质疏松治疗']
    ],
    notes: ['高龄或认知障碍者采用短时高频（每次 10 分钟、每日 3 次），配合图示与家属同步。']
  },
  {
    id: 'kn-as', cat: 'ortho', part: '强直性脊柱炎', title: '强直性脊柱炎评估与训练三件套', en: 'AS Assessment & Exercise',
    type: 'table', headers: ['项目', '内容与切点'],
    rows: [
      ['疾病活动', 'BASDAI（0~100）、CRP 与 ESR；CRP 在 50%~70% 患者升高'],
      ['功能与活动度', 'BASFI、BASMI；Schober 试验、枕壁距、胸廓扩张度'],
      ['胸廓扩张度', '较同龄正常值下降，<2 cm 提示胸椎活动明显受限'],
      ['训练三件套', '关节活动度（颈椎各方向、胸椎伸展旋转、髋伸展外展）+ 呼吸训练 + 姿势矫正'],
      ['呼吸训练', '扩胸与膈肌呼吸每次 5~10 分钟、每日 2 次'],
      ['生活方式', '硬板床低枕、仰卧为主；每 45~60 分钟起身活动；长途驾驶每小时休息']
    ],
    notes: ['有监督或居家锻炼优于不干预，依从性是关键；发作期改为轻柔伸展并加强药物控制。晚期以保住呼吸功能与残留活动为目标。']
  },
  {
    id: 'kn-shoulder-instab', cat: 'ortho', part: '肩关节不稳', title: '肩关节不稳分期与进阶标准', en: 'Shoulder Instability Phases',
    type: 'table', headers: ['阶段', '时间', '内容与限制'],
    rows: [
      ['第一阶段', '0~2 周', '吊带加外展枕固定于肩胛平面；冷疗每日 5~6 次；被动限制前屈 120°、外展 90°、内旋至腹部、外旋 30°'],
      ['进入第二阶段', '—', '达上述活动度、肩胛骨时钟运动无代偿、疼痛 ≤3/10、QuickDASH <60%'],
      ['第二阶段', '3~6 周', '主动辅助到主动活动度（仰卧减重开始），约 6 周拆吊带'],
      ['进入抗阻', '—', 'AROM 屈曲与外展 120°、外旋 45°、疼痛 <3/10、QuickDASH <40%、可 20 次不疲劳'],
      ['第三~四阶段', '7 周以后', '弹力带渐进抗阻、肩胛稳定与本体感觉；测力计 >80% 健侧、QuickDASH <20% 再进专项'],
      ['Bankart 术后', '按月推进', '2 个月 2 kg 哑铃、3 个月俯卧撑、6 个月才谈投掷']
    ],
    notes: ['禁止超范围被动外旋与外展、禁止过顶推举；复发性脱位保守失败或骨性缺损明显者需手术评估。']
  },
  {
    id: 'kn-aphasia-type', cat: 'neuro', part: '失语症', title: '失语症类型与训练重点', en: 'Aphasia Types & Training',
    type: 'table', headers: ['类型', '主要表现', '训练重点'],
    rows: [
      ['Broca（运动性）', '非流畅、电报式、复述差，听理解相对保留', '命名、组句、旋律语调治疗、构音启动'],
      ['Wernicke（感觉性）', '流畅但空洞、错语多，听理解严重受损', '先补听理解（实物匹配、语义网络），再练表达'],
      ['命名性', '自发语流畅，突出找词困难', '语义特征分析、音素提示、命名到描述'],
      ['完全性', '表达与理解均严重受损', '替代沟通（图片、沟通板）、手势与情境化训练'],
      ['训练剂量', '每日 1~2 次、每次 30 分钟、每周 5 次', '难度以正确率 70%~80% 调整']
    ],
    notes: ['家属要点：放慢语速、给足反应时间、不替患者说完、多用是非问句。同步筛查抑郁（PHQ-9）。']
  },
  {
    id: 'kn-burn', cat: 'ortho', part: '烧伤', title: '烧伤瘢痕管理与 VSS', en: 'Burn Scar Management',
    type: 'table', headers: ['项目', '要点'],
    rows: [
      ['压力治疗', '压力衣约 20~25 mmHg 或硅胶膜，每日佩戴约 23 小时，持续 6~12 个月至瘢痕成熟'],
      ['瘢痕按摩', '每日 2 次、每次 10 分钟，力度以不破皮为度'],
      ['体位与支具', '抗挛缩位（腋部外展、腕背伸、手指伸展），夜间静态支具维持'],
      ['关节活动', '每日 2~3 次、每次 20 分钟；牵伸每次 30 秒×3~5 组'],
      ['VSS 评分', '色泽、厚度、血管分布、柔软度四项，各 0~3 分；≥8 分提示明显增生'],
      ['负荷判断', '训练后皮肤发红超过 1 小时未消退提示负荷过大']
    ],
    notes: ['新愈合上皮避免暴晒与摩擦；水疱或破溃应暂停压力治疗并换药；大面积烧伤需筛查 PTSD（PCL-5 ≥33）。']
  },
  {
    id: 'kn-ra', cat: 'ortho', part: '类风湿', title: '类风湿关节炎评估与关节保护', en: 'RA Assessment & Joint Protection',
    type: 'table', headers: ['项目', '要点'],
    rows: [
      ['疾病活动', 'DAS28（>5.1 高活动、3.2~5.1 中活动、<3.2 低活动、<2.6 缓解）；CRP 与 ESR'],
      ['功能', 'HAQ 残疾指数；握力与捏力；TAM（手指总主动活动度）'],
      ['训练时机', '晨僵缓解后（上午或热敷后），急性肿胀期减负荷'],
      ['活动度', '每日轻柔全范围活动各关节约 10 次×2 组，避免暴力牵伸'],
      ['肌力', '等长起始，稳定后 30%~50% 1RM 弹力带、10~15 次×2~3 组'],
      ['关节保护', '用大关节替代小关节、加粗手柄餐具、避免长时间握持与反复用力'],
      ['合并 ILD', '间歇有氧，SpO₂ <88% 停止或吸氧；训练上限由血氧决定']
    ],
    notes: ['急性期夜间可用休息位夹板；每 3 个月复评 DAS28 与 HAQ。']
  }
];
const NOTE_BANK = [
  // 脑卒中偏瘫康复
  { cat: '脑卒中', text: '患者神志清，精神可，言语清晰，右侧肢体偏瘫，肌力较前稳步提升，肌张力偏高，可自主翻身，饮食二便正常，继续康复训练。' },
  { cat: '脑卒中', text: '患者神志清，精神一般，左侧肢体偏瘫，肢体活动僵硬，被动活动可，无明显疼痛，继续降肌张力、肢体功能训练。' },
  { cat: '脑卒中', text: '患者脑梗死后遗症，右侧肢体乏力，精细动作差，站立稳定性欠佳，继续平衡、手功能专项康复。' },
  { cat: '脑卒中', text: '患者脑出血恢复期，精神平稳，肢体肌力改善，水肿消退，训练耐受良好，继续综合康复治疗。' },
  { cat: '脑卒中', text: '患者存在运动性失语，发音费力，可简单应答，肢体偏瘫平稳，继续言语及肢体康复训练。' },
  { cat: '脑卒中', text: '患者肢体浅感觉减退，麻木较前减轻，肌力稳步恢复，继续感觉刺激及肌力训练。' },
  { cat: '脑卒中', text: '患者夜间肢体痉挛明显，日间缓解，肌张力偏高，继续抗痉挛体位及牵伸训练。' },
  { cat: '脑卒中', text: '患者卧床平稳，无压疮，肢体被动活动到位，肌肉萎缩无加重，继续预防并发症康复护理。' },
  { cat: '脑卒中', text: '患者饮水偶有呛咳，吞咽反射偏弱，进食半流质顺利，继续吞咽功能训练。' },
  { cat: '脑卒中', text: '患者坐位平衡欠佳，易倾倒，核心力量弱，继续坐位平衡及核心稳定训练。' },
  { cat: '脑卒中', text: '患者左侧肢体肌张力亢进，关节活动受限，予以中频、牵伸治疗，改善痉挛状态。' },
  { cat: '脑卒中', text: '患者手指抓握无力，精细功能差，继续手功能作业训练。' },
  { cat: '脑卒中', text: '患者认知稍迟钝，记忆力减退，定向力尚可，继续认知康复训练。' },
  { cat: '脑卒中', text: '患者完全性偏瘫，肌力 0–1 级，被动活动可，无肿痛，继续被动关节活动及良肢位摆放。' },
  { cat: '脑卒中', text: '患者脑梗死恢复期，左侧肢体乏力较前改善，可扶持站立，继续偏瘫肢体综合训练。' },
  { cat: '脑卒中', text: '患者言语不利较前好转，可短句表达，继续言语训练及构音矫正。' },
  { cat: '脑卒中', text: '患者右侧肢体感觉减退范围缩小，痛温觉有所恢复，继续感觉刺激训练。' },
  { cat: '脑卒中', text: '患者坐位平衡由 1 级改善至 2 级，躯干控制较稳，继续核心稳定及坐位平衡训练。' },
  { cat: '脑卒中', text: '患者偏瘫侧上肢联合运动减少，出现部分分离运动，继续关节活动度及分离运动训练。' },
  { cat: '脑卒中', text: '患者下肢负重能力改善，站立耐力提升，继续重心转移及步态基础训练。' },
  { cat: '脑卒中', text: '患者手部抓握较前有力，可完成粗大抓握，继续手功能作业训练。' },
  { cat: '脑卒中', text: '患者认知定向力尚可，注意力较前集中，继续记忆力及注意训练。' },
  { cat: '脑卒中', text: '患者情绪平稳，配合度良好，训练中无明显疲劳及不适。' },
  { cat: '脑卒中', text: '患者患肢被动活动到位，关节活动度维持良好，继续良肢位摆放及牵伸。' },
  { cat: '脑卒中', text: '患者吞咽功能较前改善，进食糊状食物顺利，继续吞咽功能训练及饮食指导。' },
  { cat: '脑卒中', text: '患者血压、血糖监测平稳，无头晕头痛等新发不适，继续二级预防及康复训练。' },
  { cat: '脑卒中', text: '患者患侧下肢肿胀消退，末梢循环改善，继续抬高患肢及气压治疗。' },
  { cat: '脑卒中', text: '患者步态较前改善，步幅略增大，继续纠正异常步态及步行训练。' },
  { cat: '脑卒中', text: '患者坐位到站起转移较前省力，躯干控制改善，继续转移训练及辅助器具适配观察。' },
  { cat: '脑卒中', text: '患者患侧上肢水肿消退，肩痛减轻，继续肩周保护、被动活动及上肢功能训练。' },
  { cat: '脑卒中', text: '患者吞咽功能维持改善，经口进食糊状食物顺利，无呛咳，继续饮食性状指导及吞咽训练。' },
  { cat: '脑卒中', text: '患者言语理解尚可，表达仍费力，继续听理解及命名训练，鼓励短句交流。' },
  { cat: '脑卒中', text: '患者夜间睡眠平稳，肢体痉挛未加重，晨起关节活动度维持良好，继续良肢位摆放。' },
  { cat: '脑卒中', text: '患者心肺耐受尚可，训练中无心慌气促，继续循序渐进增加训练时长。' },
  // 骨科、颈肩腰腿痛、骨折术后
  { cat: '骨科', text: '患者腰椎间盘突出，腰痛伴下肢放射痛较前减轻，活动改善，继续牵引理疗康复。' },
  { cat: '骨科', text: '患者神经根型颈椎病，颈肩僵硬、手指麻木缓解，继续颈椎松解、姿势矫正。' },
  { cat: '骨科', text: '患者膝关节骨折术后，切口愈合佳，关节活动度提升，继续关节松动肌力训练。' },
  { cat: '骨科', text: '患者肩周炎，肩痛减轻，上举外展活动改善，继续松解及功能训练。' },
  { cat: '骨科', text: '患者腰椎术后恢复平稳，无腰痛麻木，腰背肌力偏弱，继续核心训练。' },
  { cat: '骨科', text: '患者踝关节扭伤术后，肿胀消退，活动改善，继续平衡肌力训练。' },
  { cat: '骨科', text: '患者肱骨骨折术后，上肢活动度增加，肌力提升，继续综合康复。' },
  { cat: '骨科', text: '患者腰肌劳损，腰酸减轻，久坐不适缓解，继续腰背肌训练。' },
  { cat: '骨科', text: '患者膝关节骨性关节炎，上下楼疼痛减轻，关节活动平稳。' },
  { cat: '骨科', text: '患者跟骨骨折术后，负重行走平稳，无肿痛，继续步态训练。' },
  { cat: '骨科', text: '患者胸椎小关节紊乱，背痛缓解，活动灵活，继续松解理疗。' },
  { cat: '骨科', text: '患者尺桡骨骨折术后，前臂旋转功能改善，继续专项训练。' },
  { cat: '骨科', text: '患者颈型颈椎病，僵硬疲劳减轻，体态改善。' },
  { cat: '骨科', text: '患者髋关节置换术后，活动平稳，无脱位风险，规范康复训练。' },
  { cat: '骨科', text: '患者足底筋膜炎，足跟痛减轻，行走改善，继续拉伸理疗。' },
  { cat: '骨科', text: '患者腰椎间盘突出症，腰痛及下肢放射痛减轻，直腿抬高角度增大，继续牵引、中频及腰背肌训练。' },
  { cat: '骨科', text: '患者颈椎病（神经根型），上肢麻木范围缩小，颈项活动度改善，继续颈椎松解及姿势矫正。' },
  { cat: '骨科', text: '患者膝关节置换术后，切口愈合良好，患肢肿胀消退，屈膝角度增加，继续关节松动及肌力训练。' },
  { cat: '骨科', text: '患者肩周炎缓解期，肩外展上举角度增大，夜间疼痛减轻，继续松动及牵伸训练。' },
  { cat: '骨科', text: '患者踝关节骨折术后，骨痂生长良好，踝关节活动度提升，继续负重训练及平衡训练。' },
  { cat: '骨科', text: '患者肱骨近端骨折术后，上肢吊带逐步撤除，肩肘活动改善，继续被动及主动辅助训练。' },
  { cat: '骨科', text: '患者腰肌劳损，晨起腰部僵硬减轻，弯腰活动度改善，继续腰背肌强化及姿势指导。' },
  { cat: '骨科', text: '患者膝关节骨关节炎，行走时疼痛减轻，关节肿胀不明显，继续肌力训练及物理因子治疗。' },
  { cat: '骨科', text: '患者足部跖筋膜炎，晨起足跟痛减轻，行走距离延长，继续拉伸及理疗。' },
  { cat: '骨科', text: '患者颈型颈椎病，颈肩疲劳缓解，颈椎曲度改善，继续牵伸及日常姿势宣教。' },
  { cat: '骨科', text: '患者髋关节置换术后，患肢力量恢复良好，负重行走平稳，继续步态训练及防跌倒指导。' },
  { cat: '骨科', text: '患者胸椎小关节紊乱，背部酸痛缓解，转体活动灵活，继续手法松解及核心稳定训练。' },
  { cat: '骨科', text: '患者尺桡骨骨折术后，前臂旋前旋后功能改善，继续前臂专项训练及肌力强化。' },
  { cat: '骨科', text: '患者腰部扭伤恢复期，活动时疼痛明显减轻，继续腰背肌耐力训练，避免弯腰负重。' },
  { cat: '骨科', text: '患者肘关节骨折术后，屈伸活动度改善，肿胀消退，继续关节松动及肌力训练。' },
  { cat: '骨科', text: '患者腕关节扭伤恢复期，肿胀消退，握力及旋转功能改善，继续腕部力量及本体感觉训练。' },
  { cat: '骨科', text: '患者腰椎术后佩戴腰围下床活动平稳，无腰痛加重，继续核心稳定及姿势宣教。' },
  { cat: '骨科', text: '患者髌骨骨折术后，膝关节屈曲较前增加，股四头肌力量提升，继续直腿抬高及关节松动。' },
  { cat: '骨科', text: '患者慢性踝不稳，单腿站立时间延长，继续平衡板及踝关节周围肌力训练。' },
  { cat: '骨科', text: '患者术后切口愈合良好，患肢无明显肿胀，训练后疼痛可控，继续循序渐进康复训练。' },
  // 老年病、内科、疼痛、慢病
  { cat: '老年病', text: '患者老年体虚，全身乏力，训练耐力偏弱，无疼痛，继续体质调理康复。' },
  { cat: '老年病', text: '患者带状疱疹后遗神经痛，阵发性刺痛减轻，继续神经修复理疗。' },
  { cat: '老年病', text: '患者高血压控制平稳，肢体乏力改善，体能逐步恢复。' },
  { cat: '老年病', text: '患者糖尿病周围神经病变，下肢麻木发凉较前缓解。' },
  { cat: '老年病', text: '患者慢性疲劳状态好转，周身酸胀减轻，精神改善。' },
  { cat: '老年病', text: '患者骨质疏松关节隐痛缓解，活动耐力提升。' },
  { cat: '老年病', text: '患者睡眠改善，日间头晕乏力、躯体不适减轻。' },
  { cat: '老年病', text: '患者高脂血症肢体沉重感缓解，下肢活动轻快。' },
  { cat: '老年病', text: '患者慢支恢复期气短消失，体能稳步提升。' },
  { cat: '老年病', text: '患者更年期周身酸痛减少，情绪趋于平稳。' },
  { cat: '老年病', text: '患者末梢循环改善，手足冰凉麻木减轻。' },
  { cat: '老年病', text: '患者老年体能偏弱，低强度训练耐受良好。' },
  { cat: '老年病', text: '患者偏头痛恢复期，头部昏沉基本消失。' },
  { cat: '老年病', text: '患者脾胃虚弱改善，食欲好转，乏力减轻。' },
  { cat: '老年病', text: '患者风湿性关节炎稳定，关节无肿痛酸胀。' },
  { cat: '老年病', text: '患者神经衰弱好转，精力提升，躯体酸软减少。' },
  { cat: '老年病', text: '患者下肢静脉回流改善，久坐酸胀沉重消失。' },
  { cat: '老年病', text: '患者脑供血不足头晕减少，头脑清醒。' },
  { cat: '老年病', text: '患者老年腰酸乏力改善，腰部功能稳定。' },
  { cat: '老年病', text: '患者甲减恢复期畏寒乏力减轻，活动较前灵活。' },
  { cat: '老年病', text: '患者慢性支气管炎恢复期，咳嗽咳痰减轻，活动后气促改善，继续呼吸训练及体能训练。' },
  { cat: '老年病', text: '患者冠心病稳定期，无心慌胸闷发作，肢体乏力改善，继续低强度有氧及肌力训练。' },
  { cat: '老年病', text: '患者类风湿关节炎稳定期，关节肿痛不明显，晨僵时间缩短，继续关节活动度及肌力训练。' },
  { cat: '老年病', text: '患者陈旧性脑供血不足，头晕发作减少，行走平稳度改善，继续平衡及体能训练。' },
  { cat: '老年病', text: '患者糖尿病周围神经病变，双下肢麻木减轻，足部感觉较前灵敏，继续感觉刺激及足部护理指导。' },
  { cat: '老年病', text: '患者骨质疏松腰背酸痛减轻，站立耐力提升，继续肌力训练及防跌倒宣教。' },
  { cat: '老年病', text: '患者慢性失眠改善，夜间睡眠时长增加，日间精神好转，继续作息调整及放松训练。' },
  { cat: '老年病', text: '患者下肢动脉硬化，行走后酸胀感减轻，末梢皮温改善，继续步行训练及保暖指导。' },
  { cat: '老年病', text: '患者情绪平稳，训练主动参与度提高，继续心理疏导及集体活动。' },
  { cat: '老年病', text: '患者慢性腰痛伴下肢酸胀减轻，久坐耐受改善，继续核心肌群训练。' },
  { cat: '老年病', text: '患者慢性胃炎恢复期，食欲好转，腹胀减轻，继续营养调理及适度活动。' },
  { cat: '老年病', text: '患者贫血纠正后乏力改善，面色转红润，体能逐步恢复，继续营养支持及轻量训练。' },
  { cat: '老年病', text: '患者盆底肌力量改善，控尿能力提升，继续盆底肌训练。' },
  { cat: '老年病', text: '患者慢性疼痛整体减轻，VAS 评分下降，睡眠受影响程度减小，继续物理因子及放松治疗。' },
  { cat: '老年病', text: '患者防跌倒宣教已落实，起身及行走有陪护，地面障碍物已清理，继续平衡及肌力训练。' },
  { cat: '老年病', text: '患者食欲及营养状况改善，体重平稳，继续膳食指导及适度活动。' },
  { cat: '老年病', text: '患者慢性阻塞性肺疾病恢复期，咳嗽咳痰减轻，活动后气促改善，继续呼吸训练及低强度有氧。' },
  { cat: '老年病', text: '患者体虚乏力，训练耐力逐步提升，训练强度循序渐进，未诉明显不适。' },
  { cat: '老年病', text: '患者情绪平稳，主动参与训练，继续鼓励性康复安排及日常活动指导。' },
  { cat: '老年病', text: '患者大便通畅，小便正常，二便管理平稳，继续生活习惯指导。' },
  // 神经康复（帕金森 / 脊髓损伤 / 截瘫 / 多发性硬化 / 脑瘫）
  { cat: '神经康复', text: '患者帕金森病，动作迟缓较前略有改善，震颤平稳，姿势矫正及步态训练配合良好，继续按药效时间窗安排训练。' },
  { cat: '神经康复', text: '患者起步偶有冻结步态，经视觉提示及原地踏步练习后可启动，继续步态与平衡训练。' },
  { cat: '神经康复', text: '患者面具脸、言语音量偏低，继续面肌及构音训练，鼓励主动表达。' },
  { cat: '神经康复', text: '患者脊髓损伤恢复期，良肢位摆放到位，皮肤完整无压疮，间歇导尿规律执行，继续残存功能训练。' },
  { cat: '神经康复', text: '患者截瘫卧床平稳，双下肢被动活动到位，未见关节挛缩加重，继续牵伸及坐位平衡训练。' },
  { cat: '神经康复', text: '患者痉挛（MAS）较前平稳，手法牵伸后缓解，继续抗痉挛体位摆放与物理因子治疗。' },
  { cat: '神经康复', text: '患者坐位平衡逐步改善，可维持端坐位，继续躯干控制及轮椅操作训练。' },
  { cat: '神经康复', text: '患者多发性硬化恢复期，症状较前稳定，疲劳感减轻，按能量守恒原则安排低-中强度训练。' },
  { cat: '神经康复', text: '患者训练中注意避免过热与过度疲劳，运动后及时补水休息，继续平衡及认知训练。' },
  { cat: '神经康复', text: '患者脑瘫恢复期，痉挛肌群经牵伸后缓解，姿势控制较前改善，继续作业训练及辅助器具适配观察。' },
  { cat: '神经康复', text: '患者家属已掌握良肢位摆放与日常照护要点，继续居家康复指导与定期随访。' },
  { cat: '神经康复', text: '患者下肢负重及站立耐力较前提升，继续重心转移、站立平衡及步行基础训练。' },
  // 认知康复
  { cat: '认知康复', text: '患者记忆力较前略有改善，定向力尚可，继续记忆、注意及现实导向训练。' },
  { cat: '认知康复', text: '患者注意力集中时间延长，可完成简单指令性任务，继续认知训练及家属配合指导。' },
  { cat: '认知康复', text: '患者认知水平保持稳定，日常生活能力无明显下降，继续维持性认知训练。' },
  { cat: '认知康复', text: '家属已掌握沟通与照护技巧，环境贴字、时钟等提示措施落实，继续防走失、防跌倒宣教。' },
  { cat: '认知康复', text: '患者计算、言语表达较前略有进步，训练配合度尚可，继续分组认知作业训练。' },
  { cat: '认知康复', text: '患者情绪平稳，对训练接受度提高，继续认知与情绪调节相结合的康复安排。' },
  // 疼痛康复
  { cat: '疼痛康复', text: '患者慢性疼痛较前减轻，VAS 评分下降，睡眠受影响程度减小，继续物理因子及放松训练。' },
  { cat: '疼痛康复', text: '患者疼痛部位较前局限，活动诱发因素减少，继续牵伸、肌力训练及疼痛日记记录。' },
  { cat: '疼痛康复', text: '患者腰背及颈肩酸痛缓解，久坐耐受改善，继续核心肌群训练与姿势矫正。' },
  { cat: '疼痛康复', text: '患者疼痛与情绪、睡眠相互影响，继续疼痛教育、呼吸放松训练，必要时转介相关专科评估。' },
  { cat: '疼痛康复', text: '患者训练后疼痛无明显加重，耐受良好，循序渐进调整训练强度。' },
  { cat: '疼痛康复', text: '患者夜间疼痛较前减轻，入睡改善，继续局部理疗及居家牵伸方法指导。' },
  // 血管康复（糖尿病足 / 下肢动脉硬化）
  { cat: '血管康复', text: '患者糖尿病足创面渗出减少、面积趋于稳定，继续创面护理及足部保护宣教，监测血糖。' },
  { cat: '血管康复', text: '患者双下肢末梢麻木发凉较前缓解，皮温改善，继续感觉刺激及步行训练。' },
  { cat: '血管康复', text: '患者下肢动脉硬化，行走后酸胀感减轻，步行距离较前延长，继续低强度有氧及保暖指导。' },
  { cat: '血管康复', text: '患者足部皮肤完整，趾甲修剪及鞋具选择已指导，继续每日足部自查与护理。' },
  { cat: '血管康复', text: '患者血糖控制平稳，无新发下肢肿痛，继续血管危险因素管理与适度活动。' },
  { cat: '神经康复', text: '患者意识清楚，可遵嘱完成简单动作，注意力维持时间较前延长，情绪较前稳定，无躁动及攻击行为，继续认知训练与看护。' },
  { cat: '神经康复', text: '患者近记忆仍减退，执行功能较差，训练中需反复提示，予结构化任务与正向强化，家属陪护到位，防跌倒措施落实。' },
  { cat: '神经康复', text: '患者左侧肢体活动较前增多，坐位平衡改善，训练中未诉头痛头晕，瞳孔等大等圆，继续肢体功能与平衡训练。' },
  { cat: '神经康复', text: '患者吞咽功能评估提示误吸风险，已调整食物性状为糊状，进食时抬高床头并全程看护，无呛咳发生。' },
  { cat: '骨科', text: '患者髋关节置换术后，患髋无明显肿胀，负重行走时疼痛可耐受，助行器辅助步行距离较前延长，继续肌力与步态训练。' },
  { cat: '骨科', text: '患者膝关节置换术后，屈膝角度较前增加，伸膝欠伸减小，训练后予冷疗，膝周肿胀较前减轻。' },
  { cat: '骨科', text: '患者肩袖修复术后，被动活动度增加，夜间痛减轻，训练后无肩部肿胀加重，继续肩胛稳定与被动活动训练。' },
  { cat: '骨科', text: '患者前交叉韧带重建术后，直腿抬高无迟滞，股四头肌收缩有力，肿胀较前消退，继续闭链训练与本体感觉训练。' },
  { cat: '骨科', text: '患者桡骨远端骨折术后，腕关节活动度改善，握力较前提高，手部肿胀减轻，继续腕关节松动与手功能训练。' },
  { cat: '骨科', text: '患者手外伤术后，患指屈伸活动改善，瘢痕柔软度增加，握持能力提高，继续肌腱滑动与感觉再训练。' },
  { cat: '心肺康复', text: '患者呼吸模式较前改善，缩唇呼吸与腹式呼吸掌握良好，步行后气促程度减轻，Borg 评分下降，训练中 SpO₂ 维持在 __% 以上。' },
  { cat: '心肺康复', text: '患者有效咳嗽方法掌握，痰液较易咳出，双肺干啰音减少，继续气道廓清训练与呼吸操。' },
  { cat: '心肺康复', text: '患者按靶心率完成有氧训练，训练中无胸痛、胸闷及心悸，血压反应正常，继续原强度并逐步延长时间。' },
  { cat: '心肺康复', text: '患者对运动安全性顾虑减轻，能正确自测脉搏并识别终止指征，抗阻训练耐受良好。' },
  { cat: '前庭康复', text: '患者手法复位后眩晕发作明显减少，Dix-Hallpike 试验眼震减弱，行走稳定性改善，继续前庭适应训练。' },
  { cat: '前庭康复', text: '患者 Brandt-Daroff 训练可独立完成，转头时头昏减轻，Romberg 征较前改善，防跌倒措施落实。' },
  { cat: '前庭康复', text: '患者行走时仍有轻度头昏，情绪略焦虑，予习服训练并解释病程，鼓励逐步增加活动量。' },
  { cat: '神经康复', text: '患者患侧面部肌肉收缩较前可见，闭目露白缩小，进食漏饭减轻，继续面肌功能训练并避免联动征。' },
  { cat: '神经康复', text: '患者神经支配区感觉较前恢复，Tinel 征位置前移，靶肌肌力提高，继续电刺激与感觉再训练。' },
  { cat: '神经康复', text: '患者感觉减退区皮肤完整，无烫伤及外伤，感觉保护宣教执行到位，支具佩戴依从性良好。' },
  { cat: '骨科', text: '患者残肢肿胀较前减轻，弹力绷带塑形规范，残端皮肤完整，髋（膝）无屈曲挛缩加重，继续肌力与转移训练。' },
  { cat: '骨科', text: '患者残肢痛较前缓解，幻肢感存在但未影响睡眠，镜像治疗耐受良好，继续疼痛管理与假肢前训练。' },
  { cat: '骨科', text: '患者健侧膝关节负重后轻度酸痛，已调整步态训练强度并指导健侧肌力强化，避免过度代偿。' },
  // —— 内科急性事件发生与处置（老年卧床 / 卒中康复；诊断、用药与剂量须主管医师核实） ——
  { cat: '心肺康复', text: '患者咳嗽、咳痰较前增多，双肺闻及痰鸣音，复查血常规、超敏 CRP 提示炎症指标升高，考虑坠积性肺炎可能，已请相关科室会诊，按医嘱抗感染、化痰及雾化处理，加强翻身拍背排痰，监测体温与呼吸。' },
  { cat: '心肺康复', text: '患者痰液黏稠、排痰不畅，给予气道廓清、雾化吸入及有效咳嗽训练，配合体位引流与翻身拍背，观察痰液性状与量。' },
  { cat: '血管康复', text: '患者单侧下肢肿胀、皮温偏高，复查下肢静脉彩超提示肌间静脉血栓形成，已抬高患肢、减少剧烈活动，按医嘱抗凝，观察有无胸闷、气促等肺栓塞征象。' },
  { cat: '血管康复', text: '患者血压波动偏高，定时监测血压，低盐饮食，按医嘱规律服用降压药物，今日血压控制尚可，无头晕、头痛发作。' },
  { cat: '老年病', text: '患者尿常规提示白细胞、隐血阳性，考虑泌尿系感染，已留取尿培养及药敏，按医嘱抗感染，加强尿道口护理与膀胱冲洗，鼓励病情允许下多饮水。' },
  { cat: '老年病', text: '患者复查血钾偏低（危急值），已按医嘱经鼻饲补充氯化钾，嘱 2 日后复查电解质，观察有无乏力、腹胀及心律失常表现。' },
  { cat: '老年病', text: '患者时有反酸、嗳气，考虑反流性食管炎，鼻饲及餐后保持半卧位，按医嘱予抑酸护胃药物，观察反酸、烧心缓解情况。' },
  { cat: '老年病', text: '患者大便干结、排便困难，予开塞露辅助排便，按医嘱使用缓泻剂，指导增加膳食纤维与饮水，行腹部顺时针按摩。' },
  { cat: '老年病', text: '患者间断焦虑、情绪不稳，夜间睡眠欠佳，已予心理疏导、鼓励家属陪伴，调整作息，必要时请心理科或精神科会诊。' },
  { cat: '老年病', text: '患者总蛋白、白蛋白偏低，存在营养不良风险，评估吞咽与进食情况，加强营养支持，指导优质蛋白及热量摄入，定期复查营养指标。' },
  { cat: '老年病', text: '患者血红蛋白偏低、乏力明显，考虑贫血可能，加强营养支持，按医嘱纠正贫血并复查血常规，观察面色与活动耐力变化。' },
  { cat: '老年病', text: '患者随机血糖偏高，监测空腹及餐后血糖，控制饮食，必要时请内分泌科会诊调整降糖方案。' },
  { cat: '老年病', text: '患者既往骨质疏松，腰背酸痛，注意防跌倒与体位保护，按医嘱补钙及维生素 D，指导适宜负重与肌力训练。' },
  { cat: '老年病', text: '患者留置胃管鼻饲，鼻饲前后抬高床头，确认胃管位置，鼻饲液温度与速度适宜，观察有无反流、误吸及腹胀。' },
  { cat: '老年病', text: '患者留置导尿，每日行尿道口及会阴护理，保持引流通畅、管路固定，记录尿量与尿色，尽早评估拔管指征。' },
  { cat: '前庭康复', text: '患者复位后仍有轻度头昏与行走不稳，转头时症状加重，已指导居家凝视稳定训练与平衡练习，嘱逐步增加活动量，避免长期卧床。' },
  { cat: '前庭康复', text: '患者 DHI 评分较入院下降，单腿站立时间延长，日常行走不再需要搀扶，继续前庭适应与步态训练，注意居家防跌倒。' },
  { cat: '前庭康复', text: '患者对眩晕发作存在明显紧张情绪，已解释病程与代偿机制，训练中给予保护与鼓励，情绪较前平稳。' },
  { cat: '心肺康复', text: '患者 6 分钟步行距离较入院增加，步行后气促程度减轻、恢复时间缩短，训练中心率与血氧在目标范围，继续按处方有氧训练。' },
  { cat: '心肺康复', text: '患者对长期家庭氧疗依从性良好，每日吸氧时间达标，血氧维持在目标区间，已再次交代用氧安全与流量调整原则。' },
  { cat: '神经康复', text: '患者患侧面部表情动作较前自然，闭目基本完全，鼓腮漏气减少，继续面肌功能训练并提醒避免过度用力导致联带运动。' },
  { cat: '神经康复', text: '患者神经支配区触觉较前恢复，两点辨别觉缩小，靶肌肌力提高，继续感觉再训练与渐进抗阻训练，注意保护感觉减退区皮肤。' },
  { cat: '骨科', text: '患者残肢形态稳定，弹力绷带塑形规范，残端皮肤完整无破损，假肢穿戴时间逐步延长，主诉残端轻度胀痛休息后缓解。' },
  { cat: '骨科', text: '患者手部切口愈合良好，瘢痕柔软度增加，患指主动屈伸幅度增大，继续肌腱滑动训练与瘢痕按摩，嘱避免用力抓握。' },
  { cat: '骨科', text: '患者膝关节屈伸训练后轻度肿胀，予冷疗与抬高患肢后缓解，屈膝角度较前增加，继续关节活动度与股四头肌训练。' },
  { cat: '认知康复', text: '患者近期记忆力下降、远事记忆相对保留，情绪易波动，已加强现实导向与环境提示，指导家属使用记忆辅助工具。' },
  { cat: '认知康复', text: '患者执行功能减退，多步骤任务完成困难，已将训练拆解为分步指令，家属参与后完成度提高。' },
  { cat: '认知康复', text: '患者日间嗜睡、夜间睡眠倒错，已调整日间活动安排并限制午睡时长，认知训练改在上午精神状态较好时进行。' },
  { cat: '疼痛康复', text: '患者疼痛范围较入院缩小，疼痛评分降至 __ 分，已指导记录疼痛日记，逐步减少被动治疗、提高主动训练比例。' },
  { cat: '疼痛康复', text: '患者疼痛与天气变化、情绪波动相关，已行疼痛教育并解释中枢敏化机制，训练耐受可。' },
  { cat: '疼痛康复', text: '患者长期服用镇痛药物，已与疼痛科沟通减量计划，训练前后评估疼痛与耐受情况。' },
  { cat: '血管康复', text: '患者下肢水肿减轻，周径较前缩小 __ cm，继续压力治疗与抬高患肢，注意皮肤完整性。' },
  { cat: '血管康复', text: '患者间歇性跛行距离较前延长至 __ m，继续监护下步行训练，运动前后监测血压与足部皮温。' },
  { cat: '前庭康复', text: '患者完成前庭康复训练后症状无明显加重，已指导每日 3 次、每次 12 分钟的习服训练，注意循序渐进。' },
  { cat: '前庭康复', text: '患者体位改变时仍有短暂眩晕，持续时间不足 1 分钟，已指导复位后体位注意与居家防护。' },
  { cat: '前庭康复', text: '患者 DHI 评分 __ 分，平衡信心提高，鼓励逐步恢复日常活动与社会参与。' },
  { cat: '重症康复', text: '患者脱机后第 __ 天，四肢肌力较前改善，MRC 总分由 __ 升至 __ 分，床上主动活动耐受可，继续分级活动训练。' },
  { cat: '重症康复', text: '患者今日床头抬高 60° 坐位耐受 20 分钟，无头晕与血氧下降，训练中心率波动于 __~__ 次/分，继续延长坐位时间。' },
  { cat: '重症康复', text: '患者气管切开状态，痰量中等，已加强气道廓清与有效咳嗽训练，堵管训练每日 2 次、每次 __ 分钟，耐受良好。' },
  { cat: '重症康复', text: '患者吞咽评估提示误吸风险，暂继续鼻饲，已调整糊状摄食训练量，进食体位 60°，餐后保持坐位 30 分钟。' },
  { cat: '重症康复', text: '患者营养指标偏低，白蛋白 __ g/L，已与营养科协同将蛋白质摄入提高至 1.3 g/(kg·d)，继续监测。' },
  { cat: '重症康复', text: '患者夜间睡眠差、日间嗜睡，已调整训练时段与午休时长，CAM-ICU 筛查阴性。' },
  { cat: '重症康复', text: '患者出现训练后明显疲劳，当日训练量下调约 30%，改为分段训练并延长间歇，监测心率恢复情况。' },
  { cat: '重症康复', text: '患者双踝轻度水肿，已抬高下肢并加用间歇充气加压，复查下肢静脉超声未见血栓。' },
  { cat: '肿瘤康复', text: '患者患肢周径较前缩小 __ cm，绷带包扎耐受良好，皮肤无破损，继续手法淋巴引流与压力治疗。' },
  { cat: '肿瘤康复', text: '患者患肢皮肤略发硬，已加强保湿与瘢痕按摩，嘱避免患肢测血压、抽血与蚊虫叮咬。' },
  { cat: '肿瘤康复', text: '患者肩关节活动度较前改善，前屈达 __°，穿戴压力袖套后完成肩周训练，肿胀未见加重。' },
  { cat: '肿瘤康复', text: '患者既往有丹毒发作史，住院期间皮肤无红肿热痛，已完成皮肤自查宣教，发作期禁按摩与加压。' },
  { cat: '肿瘤康复', text: '患者对形体改变存在焦虑情绪，已行心理疏导与病友支持，训练配合度提高。' },
  { cat: '肿瘤康复', text: '患者体重较前下降 __ kg，BMI __，继续低盐饮食与有氧运动指导。' },
  { cat: '肿瘤康复', text: '患者腋窝瘢痕粘连，已行瘢痕按摩与肩关节松动，外展活动度增加 __°。' },
  { cat: '肿瘤康复', text: '患者压力袖套试配完成，日间佩戴耐受良好，已指导运动与乘机时升级压力。' }
];

/* 出院医嘱模板 —— 源自用户提供的三份出院医嘱 */
const DISCHARGE_TEMPLATES = {
  stroke: {
    name: '脑卒中康复专用',
    note: '来源：用户提供《脑卒中康复专用出院医嘱》',
    items: [
      '遵医嘱长期规律口服二级预防药物，勿自行停药、减药。',
      '严格控制血压，居家每日监测，维持血压平稳达标。',
      '规范管控血糖、血脂，降低脑卒中复发风险。',
      '坚持患肢主动、被动康复训练，每日规律锻炼。',
      '循序渐进进行肢体功能训练，避免过劳及剧烈运动。',
      '加强偏瘫侧关节活动，预防关节僵硬、肌肉萎缩。',
      '重视肩肘腕、髋膝踝关节防护，预防肩关节半脱位。',
      '坚持坐位、立位平衡训练，逐步改善平衡功能。',
      '循序渐进进行站立及步行训练，纠正异常步态。',
      '行走全程家属陪护，清除地面障碍物，严防跌倒。',
      '加强患侧肢体摆放，维持良肢位，预防肢体痉挛畸形。',
      '坚持手部精细动作训练，改善抓握、对指功能。',
      '存在吞咽障碍者持续吞咽康复训练，小口慢食。',
      '居家训练中如出现头晕、胸闷、肢体无力加重等不适，应暂停训练并及时就诊。'
    ]
  },
  neckback: {
    name: '颈肩腰腿痛中医康复',
    note: '来源：用户提供《颈肩腰腿痛中医康复出院医嘱》',
    items: [
      '遵医嘱按时口服药物，勿擅自停药、改量。',
      '坚持中医康复后续治疗，巩固恢复，减少复发诱因。',
      '日常保持正确坐姿、站姿，避免歪颈驼背。',
      '避免长期低头伏案、长时间看手机电脑。',
      '避免久坐久站，每 30–40 分钟起身活动颈腰。',
      '睡眠选择合适枕具，保持颈椎正常生理曲度。',
      '平卧硬板床休息，避免软床塌陷加重腰椎负担。',
      '避免弯腰负重、搬重物及剧烈扭腰动作。',
      '避免单侧负重挎包、歪肩用力，保护肩颈。',
      '注意颈肩腰背保暖，避风寒、防受凉受潮。',
      '夏季避免直吹空调风扇，防止寒湿痹阻经络。',
      '坚持颈腰背肌功能锻炼，循序渐进训练。',
      '规律行五点支撑、小燕飞、拱桥功能锻炼。',
      '如颈腰腿疼痛加重或出现肢体麻木无力，及时门诊就诊。'
    ]
  },
  general: {
    name: '康复科 / 中医康复科（精简版）',
    note: '来源：用户提供《康复科中医康复科精简版出院医嘱》',
    items: [
      '遵医嘱规律服药，勿自行增减药量及停药。',
      '坚持居家康复训练，循序渐进，量力而行。',
      '持续患肢主被动功能锻炼，预防肌肉萎缩、关节挛缩。',
      '加强日常生活能力训练，逐步恢复自理能力。',
      '日常活动专人陪护，清除障碍物，严防跌倒坠床。',
      '纠正不良体态，避免久坐、久站、弯腰负重。',
      '患肢避免剧烈活动及外力牵拉，防止二次损伤。',
      '坚持吞咽功能训练，合理调整饮食性状，预防呛咳。',
      '持续言语功能训练，逐步改善言语表达能力。',
      '定时翻身变换体位，做好皮肤护理，预防压疮。',
      '定时叩背排痰，保持呼吸道通畅，预防肺部感染。',
      '清淡易消化饮食，忌辛辣、油腻、生冷刺激食物。',
      '多饮水、多食膳食纤维，保持大便通畅。',
      '如出现病情变化或训练后明显不适，及时随诊。'
    ]
  },
  ortho: {
    name: '骨科术后 / 关节置换康复',
    note: '骨科术后及关节置换出院医嘱模板',
    items: [
      '遵医嘱按时用药，按时复查切口及影像学检查，勿自行停药、改量。',
      '坚持居家关节活动与肌力训练，循序渐进，避免暴力被动牵拉。',
      '术后患肢负重程度与时间遵主管医师安排，避免过早完全负重。',
      '保持伤口清洁干燥，如出现红肿、渗液、发热等情况及时就诊。',
      '注意手术关节体位保护，避免深蹲、盘腿、过度内收内旋等禁忌动作。',
      '继续步行及上下台阶训练，使用助行器期间有人陪护，严防跌倒。',
      '注意患肢肿胀情况，休息时适当抬高患肢，观察皮肤颜色与温度。',
      '坚持患肢肌力强化与关节活动维持训练，预防肌肉萎缩与关节僵硬。',
      '清淡均衡饮食，控制体重，减少手术关节负担。',
      '训练后若疼痛、肿胀明显加重，应暂停训练并复诊评估。',
      '按约定时间门诊复诊，复查功能恢复情况并调整下一阶段训练方案。'
    ]
  },
  neurologic: {
    name: '神经康复（脊髓损伤 / 帕金森 / 截瘫等）',
    note: '神经康复出院医嘱模板',
    items: [
      '遵医嘱规律服用神经科相关药物，勿自行停药、减药或换药。',
      '坚持居家主被动康复训练，循序渐进，避免过劳、情绪激动与突然用力。',
      '维持良肢位摆放，定时变换体位，做好皮肤护理，预防压疮。',
      '继续坐位、站立平衡及转移训练，全程陪护，清除地面障碍物防跌倒。',
      '间歇导尿及二便管理按既定方法执行，记录排尿排便情况。',
      '痉挛明显时坚持手法牵伸与抗痉挛体位，必要时复诊评估调整。',
      '帕金森患者在药效时间窗内安排训练，注意冻结步态与姿势防护。',
      '多发性硬化患者避免过热与过度疲劳，规律作息，按医嘱坚持疾病修饰治疗。',
      '坚持认知、言语或吞咽训练，合理选择饮食性状，预防呛咳。',
      '居家环境按评估结果改造，辅助器具定时检查维护。',
      '如出现肢体无力加重、抽搐、意识改变、发热或排尿异常等，及时就诊。',
      '按约定时间门诊复诊，复查功能恢复情况并制定下一阶段康复计划。'
    ]
  },
  cardiac: {
    name: '心脏康复（PCI / CABG 术后）',
    note: '按冠心病心脏康复二级预防目标与运动处方整理',
    items: [
      '遵医嘱长期服用抗血小板、他汀、β 受体阻滞剂及 ACEI/ARB 等药物，勿自行停药、减量或换药。',
      '血压控制目标 <140/80 mmHg（可耐受者 <130/80 mmHg）；LDL-C 目标 <1.8 mmol/L（极高危）或 <2.6 mmol/L（高危）；糖化血红蛋白 ≤7.0%。',
      '静息心率维持 55~60 次/分，居家规律测量血压与脉搏并记录。',
      '有氧运动每周 5~7 次、每次 30~60 min，累计中等强度 ≥150 min/周；抗阻训练每周 2~3 次，同一肌群间隔 ≥48 h。',
      '运动强度以自我感觉稍累（RPE 11~13）为宜，运动前测脉搏、运动中监测症状。',
      '出现胸痛胸闷、气短、头晕、冷汗、心悸或脉搏明显不规则时立即停止运动并及时就医。',
      '随身携带硝酸甘油并掌握正确使用方法，明确急救流程与就近就诊医院。',
      '戒烟限酒，控制体重（BMI 18.5~23.9），低盐低脂饮食，规律作息。',
      '关注睡眠与情绪，持续焦虑、抑郁或失眠者及时就诊心理或睡眠专科。',
      '按 30、60、90 天节点复诊评估运动能力，此后每 3 个月复评运动处方，1 年后每年综合评估。'
    ]
  },
  copd: {
    name: '慢阻肺肺康复',
    note: '按老年慢阻肺全周期康复共识的运动处方、氧疗与营养要点整理',
    items: [
      '遵医嘱规律使用吸入药物，掌握装置的正确使用方法，勿自行停药或减量。',
      '坚持缩唇-腹式呼吸与呼吸操，每日 2~3 次，每次 10~20 min。',
      '有氧运动每周 3~5 次、每次 30~60 min，强度以 Borg 12~14 分、呼吸困难 3~4 分为宜；抗阻训练每周 2~3 次。',
      '长期氧疗者每日吸氧 ≥15 h，流量 1~2 L/min，维持 SpO₂ 88%~92%，避免流量过高导致二氧化碳潴留。',
      '严格戒烟，避免烟雾、粉尘、油烟与寒冷空气刺激，注意保暖。',
      '高蛋白饮食（急性期蛋白 1.5 g/(kg·d)），少食多餐；25-羟维生素 D 低下者按医嘱补充。',
      '坚持有效咳嗽与体位引流，痰液黏稠时适量饮水；排痰困难时可使用振动排痰装置。',
      '出现气促加重、痰量增多或变脓、发热、下肢水肿等急性加重征象时及时就医。',
      '按医嘱接种流感疫苗与肺炎球菌疫苗，减少呼吸道感染。',
      '肺康复疗程至少 8 周，按约定时间门诊复诊并复评 6 分钟步行距离与 CAT 评分。'
    ]
  },
  amputation: {
    name: '截肢术后（残肢护理与假肢）',
    note: '残肢塑形、假肢使用与残肢痛/幻肢痛管理要点',
    items: [
      '每日清洁并检查残肢皮肤，保持干燥，发现压红、水疱、破损时暂停假肢使用并及时复诊。',
      '坚持弹力绷带或硬质接受腔塑形，绷带缠绕由远端向近端、压力均匀，避免环形缠绕。',
      '每日俯卧位伸髋 2~3 次、每次 20~30 min，预防髋关节屈曲挛缩；其余关节维持全范围活动。',
      '假肢按技师要求逐日延长佩戴时间，出现局部疼痛或皮肤破损应调整接受腔而非强行坚持。',
      '残肢痛与幻肢痛可采用镜像治疗、分散注意力、规律作息等方式缓解，影响睡眠时按医嘱用药。',
      '使用助行器或轮椅期间有人陪护，居家清除地面障碍物、浴室加装防滑垫与扶手，严防跌倒。',
      '注意健侧肢体的负荷与保护，出现健侧膝痛、腰痛时减少负重并复诊评估。',
      '保持残肢肌力与核心稳定训练，每周 3~5 次，循序渐进。',
      '控制体重与血糖（糖尿病者），戒烟以改善残肢血运。',
      '按约定时间复诊评估残肢形态与假肢适配情况，必要时联系假肢技师调整。'
    ]
  },
  vestibular: {
    name: '前庭康复（BPPV / 眩晕）',
    note: '按前庭疾病前庭康复共识的复位后管理与训练处方整理',
    items: [
      '坚持前庭康复训练（凝视稳定、习服与平衡训练），每日 3~5 次、累计 ≥20 min，持续 4~6 周。',
      '训练循序渐进，出现轻度头晕属正常反应，明显眩晕或呕吐时暂停并休息。',
      '起床、躺下、翻身动作放缓，避免快速转头与突然起身；夜间起床先开灯。',
      '复位后 1 周复诊评估，症状未缓解或再次发作需重新行变位试验，必要时再次复位。',
      '避免长期使用前庭抑制药物，以免延缓中枢代偿（用药遵医嘱）。',
      '居家环境做好防跌倒：浴室防滑、走道照明、避免登高取物。',
      '出现复视、构音障碍、肢体无力麻木、剧烈头痛或行走不稳加重时立即就医，警惕中枢性病因。',
      '保证规律作息与睡眠，减少咖啡因与酒精摄入，情绪紧张者可进行放松训练。',
      '合并高血压、糖尿病、骨质疏松者同步管理基础疾病。',
      '按约定时间门诊复诊，复评 DHI 与前庭功能。'
    ]
  },
  facialPalsy: {
    name: '周围性面神经麻痹',
    note: '按特发性面神经麻痹诊治指南的眼部保护与康复建议整理',
    items: [
      '坚持面部肌肉功能训练（抬眉、闭眼、耸鼻、鼓腮、示齿、吹气），每日 2~3 次，避免过度用力导致联带运动。',
      '眼部保护：白天使用人工泪液、睡前涂眼膏并戴眼罩，出现眼红、眼痛、畏光及时眼科就诊。',
      '避免面部受凉吹风，外出戴口罩，避免空调冷风直吹。',
      '进食时细嚼慢咽，患侧食物残留及时清理，保持口腔卫生。',
      '面部按摩与穴位按压由远端向近端轻柔进行，避免暴力揉搓。',
      '多数患者 2~4 周开始恢复、3~4 个月完全恢复；3 个月仍无好转需复诊复查影像。',
      '保持情绪稳定与规律作息，避免焦虑影响恢复。',
      '糖皮质激素等药物按神经内科方案规范使用，勿自行增减。',
      '如出现双侧面部无力、同侧复发、仅部分分支受累或伴其他脑神经症状，及时复诊。',
      '按约定时间门诊复诊，复评 House-Brackmann 分级与面部对称性。'
    ]
  },
  handInjury: {
    name: '手外伤 / 肌腱修复术后',
    note: '按手外伤康复临床路径的分型介入时机与保护原则整理',
    items: [
      '肌腱修复术后 4~6 周内避免主动抗阻与用力抓握，训练进度严格遵手术医师意见。',
      '抬高患肢减轻肿胀，避免患指受压、下垂过久。',
      '每日进行手指主动屈伸与肌腱滑动训练，动作缓慢、幅度循序渐进，出现明显疼痛应减量。',
      '坚持瘢痕按摩与防晒，保持瘢痕柔软，预防挛缩。',
      '感觉减退区避免接触热水、锐器与高温物品，防止烫伤与割伤。',
      '支具佩戴时间遵医嘱，功能位支具不可自行长时间拆除。',
      '握力、捏力训练使用软球或手治疗泥，由轻到重逐步增加阻力。',
      '戒烟（吸烟影响肌腱与伤口愈合），保证蛋白质摄入。',
      '切口出现红肿、渗液、发热或手指血运颜色改变时及时就诊。',
      '按约定时间门诊复诊，复评总主动活动度（TAM）、握力与感觉功能。'
    ]
  },
  spineSurgery: {
    name: '脊柱术后康复',
    note: '依据《骨科常见疾病术后分级康复手册》腰椎后路融合术后分级方案、《高龄患者脊柱融合术加速康复外科临床实践专家共识》整理',
    items: [
      '按医嘱佩戴腰围（/颈托），下地与外出时佩戴、卧床可摘下，佩戴时长遵手术医师意见（一般术后 6~8 周）。',
      '术后 3 个月内避免弯腰搬重物、扭转腰部，坐位不超过 45 分钟，每小时起身活动。',
      '术后 6 周内不举超过 2 kg 物品；增加负重须经手术医师评估。',
      '每日坚持踝泵训练 3 组，预防下肢深静脉血栓；出现单侧下肢肿胀疼痛立即就诊。',
      '每日坚持腰背肌等长与核心稳定训练（提肛收下颌、腰压床、对角线支撑、双腿搭桥），剂量遵治疗师方案。',
      '起床采用轴向翻身侧起，避免仰卧起坐式直接坐起；坐位时腰背后靠椅背。',
      '步行训练从每日 3~4 次短距离开始，逐步延长至连续 20 分钟；6 周后可尝试 30 分钟或 2 km。',
      '保持切口清洁干燥，术后约 2 周拆线；切口红肿渗液或发热及时就诊。',
      '术后 1、3、6 个月复查 X 线评估融合情况与内固定位置。',
      '出现下肢肌力进行性下降、鞍区麻木或大小便功能障碍，须立即急诊。',
      '控制体重、戒烟，避免长期弯腰劳动与久坐。'
    ]
  },
  shoulderArthroplasty: {
    name: '肩关节置换术后',
    note: '依据《全肩关节置换术》康复分期与反式肩关节置换术后注意事项整理',
    items: [
      '反式置换者术后 3~4 周内持续佩戴外展吊带，仅在训练与清洁时取下；全肩置换者按医嘱佩戴固定器约 4 周。',
      '严禁主动抬举超过医嘱范围；反式置换者禁止纯外展超过 30°，避免肩后伸与内收过中线。',
      '术后 6 周内不做主动内旋，12 周内避免手放背后；不用患手撑床或推起身体。',
      '睡眠时患肩垫枕保持中立位，避免患侧受压。',
      '早期以被动活动为主，按治疗师指导逐步过渡至主动活动与抗阻训练。',
      '冷敷每次 20 分钟、每日 3~4 次，控制训练后肿胀与疼痛。',
      '严格防跌倒，外出扶扶手、夜间照明充足；跌倒后肩部剧痛须立即就诊。',
      '出现肩部突发剧痛、方肩畸形或主动活动突然丧失，立即就诊排除脱位。',
      '坚持肩胛骨稳定性训练每日 1~2 次，避免耸肩代偿。',
      '术后 6 周、3 个月、6 个月复查 X 线评估假体位置与松动。',
      '12 周后逐步恢复日常活动；重体力劳动与过顶运动须经医师评估。'
    ]
  },
  icuRehab: {
    name: '重症康复（ICU 获得性衰弱）',
    note: '依据《重症康复指南》早期活动标准与分级方案整理',
    items: [
      '继续每日呼吸训练（缩唇呼吸、腹式呼吸）与有效咳嗽，每日 2~3 次，每次 10~15 分钟。',
      '逐步增加坐起与站立时间；活动时监测心率与血氧，SpO₂ 低于 90% 或心率超过 120 次/分应暂停休息。',
      '保证蛋白质摄入约 1.2~1.5 g/(kg·d)，少量多餐，定期复查白蛋白与电解质。',
      '吞咽功能未完全恢复者继续糊状饮食，进食时坐直、小口慢咽，避免呛咳。',
      '每 2 小时变换体位，骨突处减压，每日检查皮肤有无发红破损。',
      '坚持踝泵与下肢抗阻训练，预防深静脉血栓与肌肉萎缩。',
      '训练强度以次日不疲劳为度；出现明显气促、心悸或乏力加重应减量并就诊。',
      '家属协助记录每日坐起时间与步行距离，作为复评依据。',
      '按医嘱复查血气分析、电解质与营养指标。',
      '出现发热、痰量增多或呼吸困难加重，及时就诊。',
      '2 周后门诊复评 MRC 肌力总分与 6 分钟步行距离。'
    ]
  },
  elbowStiffness: {
    name: '肘关节僵硬 / 肘部骨折术后',
    note: '依据《骨科常见疾病术后分级康复手册》肘关节骨折术后三阶段方案整理',
    items: [
      '按医嘱佩戴支具或静态进展型夹板，佩戴时间与角度按治疗师调整方案执行。',
      '每日坚持主动与主动辅助屈伸训练 3~4 次、每次 10 个，严禁粗暴被动推拿。',
      '训练后冰敷 20 分钟并抬高患肢，控制肿胀与疼痛。',
      '骨折愈合前避免提重物与上肢支撑用力（如撑床起身）。',
      '出现小指、环指麻木或前臂尺侧麻痛，立即停止持续屈曲练习并就诊。',
      '肘部肿痛加重、活动度反而下降，需复查 X 线排除骨化性肌炎。',
      '骨折愈合后（遵医嘱）逐步开始等长到抗阻训练，以次日不疲劳为度。',
      '每日进行肩、腕、手部全范围活动，防止连带关节僵硬。',
      '术后 1、3、6 个月复查 X 线与肘关节活动度。',
      '伤后 2 个月活动度仍低于 30°，或被动活动度明显高于主动超过 20°，需回院评估。'
    ]
  },
  spasticity: {
    name: '痉挛状态管理',
    note: '依据脑卒中后屈肘畸形国际德尔菲专家共识（2026）与康复医学教材痉挛章节整理',
    items: [
      '每日对目标肌群做缓慢持续牵伸，每次 30 秒×3~5 组、每日 2 次，避免弹震式牵拉。',
      '坚持良肢位摆放，夜间使用支具维持关节中立位，防止挛缩加重。',
      '口服抗痉挛药物按医嘱定时定量，不可自行停药（骤停可致反跳性痉挛加重）。',
      '肉毒毒素注射后 2~3 天开始被动活动与牵伸，1~2 周复诊评估；疗效一般维持 3~4 个月。',
      '出现新发疼痛、皮肤破损、压疮或泌尿系感染及时就诊，感染可诱发痉挛明显加重。',
      '每日进行拮抗肌主动训练与日常动作训练（穿衣、进食、转移）。',
      '轮椅使用者注意骨盆与髋周体位，避免长期屈曲模式。',
      '每 4 周复评改良 Ashworth 分级与护理操作时间。',
      '出现关节固定畸形、被动活动完全受限，需骨科评估手术。',
      '家属学习正确抱扶与转移方法，避免牵拉痉挛侧上肢。'
    ]
  },
  lymphedema: {
    name: '淋巴水肿（乳腺癌术后）',
    note: '依据《乳腺癌术后上肢淋巴水肿诊治指南与规范（2021 年版）》、中华护理学会 T/CNAS 14-2020 整理',
    items: [
      '每日佩戴定制压力袖套（20~40 mmHg），白天活动时佩戴，运动与乘机时升级压力。',
      '强化期按医嘱进行多层绷带包扎，每日约 23 小时，由治疗师指导更换与观察皮肤。',
      '患肢禁测血压、抽血、输液与针灸，避免蚊虫叮咬与外伤。',
      '每日清洁保湿，皮肤破损立即消毒覆盖；出现红肿热痛及时就诊（警惕丹毒）。',
      '穿戴压力袖套后进行肩前屈、外展与肘屈伸训练，每组 10~15 次、每日 2 组、每次 15~20 分钟。',
      '避免患肢提举超过 5 kg，避免长时间下垂与剧烈甩臂。',
      '睡眠时患肢垫枕抬高（高于心脏水平），避免患侧受压。',
      '控制体重（BMI <24），低盐饮食，坚持规律有氧运动。',
      '每周固定位置测量周径（腕上 10 cm、肘下 10 cm、肘上 10 cm）并记录。',
      '每 3 个月门诊复评，必要时重新进入综合消肿治疗强化期。',
      '避免患肢热水浸泡、桑拿与暴晒。'
    ]
  },
  osteoporosis: {
    name: '骨质疏松症康复',
    note: '依据《骨质疏松症康复治疗指南（2024 版）》《中国骨质疏松症及骨质疏松性骨折非药物干预防治指南（2025 年版）》整理',
    items: [
      '按专科方案规律使用抗骨质疏松药物，钙与维生素 D 按医嘱补充，勿自行停药。',
      '坚持抗阻训练每周 2~3 次，从低负荷起、循序渐进，重点训练髋周与下肢肌群。',
      '有氧与负重运动（健步走、广场舞）每周 3~5 次、每次 30 分钟，累计不少于 150 分钟/周。',
      '平衡与防跌倒训练每周不少于 4 次（单腿站立、脚跟脚尖走、太极、八段锦）。',
      '避免反复弯腰、脊柱前屈拉伸与屈曲位核心训练，搬物时屈髋屈膝、保持腰背挺直。',
      '起床与转身动作放慢，夜间照明充足，浴室加装扶手与防滑垫。',
      '每年或每 2 年复查 DXA 骨密度；FRAX 评估为高危者需强化干预。',
      '保证每日蛋白质与日照，戒烟限酒，避免长期使用镇静催眠药物。',
      '出现新发剧烈背痛、身高骤降或不能翻身，及时就诊排除新发椎体骨折。',
      '脊柱后凸明显或疼痛持续者，可按医嘱使用脊柱矫形器缓解症状。',
      '跌倒后即使无明显疼痛也应就诊评估，避免隐匿骨折漏诊。'
    ]
  },
  sarcopenia: {
    name: '肌少症',
    note: '依据《肌少症基层筛查与综合管理指南（2025）》《中国肌肉减少症诊疗指南（2024 版）》整理',
    items: [
      '以抗阻训练为核心，每周 3~5 次，从 50%~70% 1RM 起、每组 8~15 次、3~5 组，坚持 12 周以上。',
      '训练前热身 5~10 分钟，训练后做整理活动；无评估不运动，出现胸闷头晕立即停止。',
      '每日蛋白质摄入 1.2~1.5 g/(kg·d)，均匀分配到三餐，优先优质蛋白（蛋、奶、鱼、瘦肉）。',
      '每日能量摄入 25~30 kcal/(kg·d)，体重过低或营养不良者可适当增加。',
      '维生素 D 缺乏者按医嘱补充；蛋白摄入不足者可补充乳清蛋白。',
      '每周至少 150 分钟中等强度有氧活动，并加入平衡训练。',
      '家中备握力计，每月自测一次握力并记录；每月测体重。',
      '避免长期卧床与久坐，每小时起身活动 3~5 分钟。',
      '1 个月、3 个月复评握力、步速与 5 次起坐时间。',
      '出现体重持续下降、进食明显减少，需及时复诊评估营养与原发病。'
    ]
  },
  neurogenicBladder: {
    name: '神经源性膀胱',
    note: '依据《神经源性膀胱综合管理临床实践指南（2024）》与神经源性膀胱护理指南整理',
    items: [
      '按计划执行清洁间歇导尿，一般每 4~6 小时一次，具体频次由医生按残余尿与尿动力学结果确定。',
      '导尿前洗手、清洁会阴，导尿管一次性使用；脊髓损伤男性建议使用亲水涂层导尿管。',
      '每日饮水量 1500~2000 mL，睡前 2 小时限制饮水，避免一次性大量饮水。',
      '记录排尿日记（导尿时间、尿量、漏尿情况），复诊时带给医生。',
      '盆底肌主动收缩功能尚存者，坚持盆底肌训练，可配合生物反馈或盆底电刺激。',
      '保持会阴与皮肤清洁干燥，穿棉质透气内裤，预防失禁性皮炎。',
      '出现发热、尿液浑浊、腰痛或血尿，及时就诊排查泌尿系感染与上尿路损害。',
      '按医嘱定期复查尿动力学与泌尿系超声，脊髓损伤者建议每年评估上尿路。',
      '反复泌尿系感染者，遵医嘱考虑膀胱灌注等预防措施，不自行使用抗生素。',
      '避免长期留置导尿；如临时留置，尽早评估拔除。'
    ]
  },
  pdoc: {
    name: '慢性意识障碍（促醒康复）',
    note: '依据《慢性意识障碍患者综合康复和无创神经调控促醒治疗中国专家共识（2025）》整理',
    items: [
      '坚持每日多感官刺激（视、听、触、嗅、味），音乐治疗每次 10~15 分钟、每日 2 次，避免过度刺激。',
      '按疗程完成神经调控治疗（rTMS 或 tDCS），疗程一般 10~20 天，可多疗程重复。',
      '每 2 小时翻身一次，使用减压垫，每日检查骶尾部、足跟等骨突处皮肤。',
      '保持良肢位摆放，每日被动活动各关节 2~3 次，预防挛缩与足下垂。',
      '气管切开者维持气道湿化，按需吸痰，气囊压力维持在 25~30 cmH₂O。',
      '鼻饲者抬高床头 30°~45°，喂食后保持体位 30 分钟，防止误吸。',
      '康复训练中出现血压 >180/110 mmHg、心率 <40 或 >130 次/分、SpO₂ <88% 应暂停并就诊。',
      '家属参与呼唤、触摸与音乐刺激，每日固定时间进行，记录反应变化。',
      '1 个月后门诊复评 CRS-R；意识状态出现明显变化随时就诊。',
      '出现发热、抽搐、呼吸急促或意识突然变差，立即就医。'
    ]
  },
  achilles: {
    name: '跟腱断裂修复术后',
    note: '依据跟腱断裂术后六阶段康复指南与《急性跟腱断裂微创手术加速康复外科实施流程专家共识（2026）》整理',
    items: [
      '按计划穿戴步行靴，术后 24 小时佩戴；术后第 4 周起每周去除 1 个楔子，直至靴内平放。',
      '术后 0~2 周严格非负重，拄拐活动；2~4 周在疼痛允许下部分负重，逐步脱拐。',
      '禁止主动背屈踝关节超过靴内允许范围，禁止暴力牵伸与突然跑跳（再断裂高发于术后 4~12 周）。',
      '每日抬高患肢、冰敷控制肿胀；保持髋、膝、足趾活动度，防止连带僵硬。',
      '4~8 周开始弹力带抗阻跖屈、内翻与外翻，坐位提踵，功率车训练。',
      '7~8 周可在鞋内加后跟垫替代步行靴，逐步过渡普通鞋；行走时避免用膝过伸代偿背屈不足。',
      '12 周后开始单腿提踵、单腿站立与摇板等本体感觉训练，逐步加入跳跃与慢跑。',
      '20 周后经评估（单足提踵次数、踝背屈差值、跳跃对称性）方可逐步重返运动。',
      '术后 4~12 周如突发跟腱区疼痛、无力或再次出现凹陷，立即制动并就诊。',
      '坚持踝泵与下肢活动，警惕小腿单侧肿胀疼痛（深静脉血栓）。',
      '术后 6 周、3 个月、6 个月门诊复查，评估活动度、肌力与步态。'
    ]
  },
  patellofemoral: {
    name: '髌骨脱位 / 髌股疼痛综合征',
    note: '依据 JOSPT 髌股疼痛临床实践指南、ESSKA 2024 首次髌骨脱位共识与膝关节疾病康复参数整理',
    items: [
      '急性期冰敷每次 20 分钟、每日 3~5 次；首次脱位者按医嘱支具伸直位固定。',
      '每日股四头肌等长收缩 20 次×4 组、直腿抬高 15 次×3 组、踝泵每日 1000 次分 10 组。',
      '3~6 周加入股内侧肌终末伸膝训练与臀中肌侧抬腿，各 15 次×3 组。',
      '训练进阶以疼痛 ≤3/10 为标准，疼痛超过则退回上一阶段，不加量。',
      '避免暴力屈膝、负重深蹲、膝外翻发力与剧烈跑跳；避免长时间屈膝久坐（每 30 分钟起身）。',
      '上下楼梯与下蹲时注意膝盖对准第二趾方向，避免膝内扣。',
      '7~12 周加入单腿蹲（0~45°）与单腿站立平衡训练，可配合髌骨贴扎或矫形鞋垫。',
      '3~6 个月逐步恢复慢跑、跳跃与变向，重返运动前需评估 Lysholm 评分与髌骨轨迹。',
      '首次脱位后复发率约 30%~50%，坚持髋膝力量训练可降低复发风险。',
      '出现膝关节明显肿胀、交锁或再次脱位，及时就诊。'
    ]
  },
  ankylosingSpondylitis: {
    name: '强直性脊柱炎',
    note: '依据强直性脊柱炎康复资料（运动康复知识库）与脊柱疾病康复参数整理',
    items: [
      '每日坚持关节活动度训练（颈椎各方向、胸椎伸展与旋转、髋伸展与外展），每个动作约 10 次、每日 1~2 次。',
      '每日做扩胸运动与膈肌呼吸训练，每次 5~10 分钟、每日 2 次，维持胸廓扩张度。',
      '睡硬板床、用低枕，以仰卧为主，避免长期侧卧蜷曲与高枕。',
      '避免长期低头、驼背坐姿，每 45~60 分钟起身活动一次。',
      '长途驾驶每小时休息一次，腰后垫枕维持腰椎前凸。',
      '每周 3~5 次游泳或快走，每次约 30 分钟，维持心肺与肌力。',
      '病情发作期改为轻柔伸展与休息，避免剧烈运动，并及时用药控制炎症。',
      '坚持锻炼日记记录，依从性是保持脊柱活动度的关键。',
      '定期复查 BASDAI、BASFI、胸廓扩张度与炎症指标，风湿科随诊调整用药。',
      '出现新发眼红眼痛（虹膜炎）、髋部剧痛或脊柱突然变形，及时就诊。'
    ]
  },
  shoulderInstability: {
    name: '肩关节不稳（含复发性脱位）',
    note: '依据肩关节不稳定康复资料与肩部康复计划整理',
    items: [
      '按医嘱佩戴吊带与外展枕（固定于肩胛骨平面），一般约 6 周，具体遵手术医师意见。',
      '第一阶段禁止超范围被动外旋与外展，禁止过顶推举与突然发力。',
      '被动活动限制：前屈 120°、外展 90°、内旋至腹部、外旋 30°（术后按医嘱）。',
      '每日冷疗 5~6 次控制疼痛肿胀；坚持肩袖与肩胛周围肌群等长收缩。',
      '训练进阶须满足：疼痛 ≤3/10、肩胛骨时钟运动无明显代偿、QuickDASH 达标。',
      '避免用患侧手撑床起身、提重物或做投掷动作直至肌力恢复。',
      '日常注意肩胛骨稳定性训练，避免耸肩代偿。',
      '出现突发剧痛、方肩畸形或再次脱位感，立即制动并就诊。',
      '3 个月内评估能否恢复非接触运动；手持测力计达健侧 80% 以上再考虑投掷训练。',
      '首次脱位后复发率较高，坚持肩袖与肩胛稳定训练可降低再脱位风险。'
    ]
  },
  hipFracture: {
    name: '髋部骨折术后（PFNA / 半髋）',
    note: '依据骨盆疾病综合诊疗康复总表与髋部骨折术后康复常规整理',
    items: [
      '按医嘱逐步负重行走，使用助行器，每日 3~4 次、每次 5~10 分钟渐增至 20 分钟。',
      '半髋置换者终身避免屈髋超过 90°、避免双腿交叉与患肢内旋。',
      '每日踝泵与股四头肌等长收缩训练，预防血栓与肌肉萎缩。',
      '坚持臀中肌训练（侧卧位外展、站立位重心转移），改善步态稳定性。',
      '居家防跌倒：清除地面障碍、浴室防滑垫与扶手、夜间照明。',
      '按专科方案坚持抗骨质疏松治疗与钙、维生素 D 补充。',
      '保证蛋白质摄入，促进伤口愈合与肌力恢复。',
      '出现患肢肿胀疼痛、切口红肿渗液或发热，及时就诊。',
      '术后 1 个月、3 个月复查 X 线评估内固定或假体位置与骨愈合。',
      '术后 3 个月争取恢复至伤前活动水平，避免长期卧床。'
    ]
  },
  aphasia: {
    name: '失语症',
    note: '依据常用康复治疗技术操作规范（言语治疗）与失语症评定常规整理',
    items: [
      '每日坚持语言训练 1~2 次、每次 30 分钟：命名卡、朗读、听指令执行、复述练习。',
      '家属沟通要点:放慢语速、给足反应时间、不替患者把话说完、多用是非问句。',
      '训练难度以正确率 70%~80% 为宜，过难易挫败、过易无进步。',
      '善用手势、图片、沟通板等替代方式表达基本需求，减少交流挫折。',
      '保持每日社交接触，鼓励参与家庭对话与团体活动，避免孤立。',
      '注意情绪变化，出现持续低落、兴趣减退需筛查抑郁并及时就诊。',
      '坚持阅读与书写练习（按能力选择字词、短句）。',
      '避免在疲劳或情绪激动时强行训练，训练后适当休息。',
      '1 个月、3 个月复评语言能力（AQ、命名正确率）。',
      '语言恢复是长期过程，家属需保持耐心并避免过度纠正发音。'
    ]
  },
  burn: {
    name: '烧伤后康复',
    note: '依据常用康复治疗技术操作规范（作业治疗）与烧伤康复常规整理',
    items: [
      '压力治疗需持续 6~12 个月至瘢痕成熟：压力衣或硅胶膜每日佩戴约 23 小时。',
      '瘢痕按摩每日 2 次、每次 10 分钟，力度以不破皮为度。',
      '保持抗挛缩体位（腋部外展、腕背伸、手指伸展），夜间佩戴静态支具。',
      '每日关节活动度训练 2~3 次、每次 20 分钟，牵伸每次 30 秒×3~5 组。',
      '坚持手功能训练：抓握、捏、对指与日常生活动作模拟。',
      '新愈合皮肤避免暴晒、摩擦与抓挠，瘙痒明显时冷敷或按医嘱用药。',
      '出现水疱、破溃或渗液应暂停压力治疗并换药，及时就诊。',
      '训练后皮肤发红超过 1 小时未消退，提示负荷过大，应减量。',
      '定期复评瘢痕（VSS）与关节活动度，必要时调整压力衣尺寸。',
      '注意外观改变带来的心理压力，必要时寻求心理支持。'
    ]
  },
  rheumatoidArthritis: {
    name: '类风湿关节炎（手功能康复）',
    note: '依据风湿免疫康复常规与关节保护技术整理',
    items: [
      '遵医嘱规律用药，不自行停药减量；定期复查 CRP、ESR 与 DAS28。',
      '训练安排在晨僵缓解后（上午或热敷后），避免清晨强行活动。',
      '每日轻柔全范围活动各关节约 10 次×2 组，避免暴力牵伸。',
      '急性肿胀期局部冷敷、减少负荷；晨僵明显时用热疗。',
      '急性期夜间可佩戴腕与手指休息位夹板，缓解后逐步减少。',
      '坚持关节保护：避免长时间握持与反复用力，用大关节替代小关节。',
      '使用加粗手柄餐具、开瓶器等辅助器具，减少小关节负荷。',
      '病情稳定后每周 3~5 次低冲击有氧（步行、水中运动、功率车），每次 20~30 分钟。',
      '出现关节突然红肿热痛加重、发热，及时就诊排除感染与急性发作。',
      '每 3 个月复评握力、HAQ 与 DAS28，调整康复方案。'
    ]
  },
  geriatric: {
    name: '老年慢病 / 老年综合征综合康复',
    note: '老年多病共存出院医嘱：控病、防跌倒、营养与用药安全并重',
    items: [
      '遵医嘱规律服用降压、降糖、调脂等慢病药物，用分药盒按日分装，家属协助核对，勿自行增减。',
      '居家每日固定时间测量血压、心率，每周至少测 2 次空腹与餐后血糖，记录后复诊时带给医师。',
      '起身、转体、如厕遵循“坐起 30 秒—站稳 30 秒—再行走”，夜间留一盏小灯，地面防滑、去除门槛与散落电线。',
      '使用助行器或拐杖时由家属在患侧陪护，避免独自上下楼梯与搬提重物。',
      '每日蛋白质摄入按每公斤体重 1.0–1.2 g 安排，鸡蛋、牛奶、鱼禽、豆制品分散到三餐，预防肌少症。',
      '坚持每周 3–5 次、每次 20–30 分钟的坐站训练与弹力带抗阻训练，以不引起明显疲劳为度。',
      '每日饮水 1500–2000 ml（心肾功能不全者遵医嘱限量），多食蔬菜与膳食纤维，保持大便通畅。',
      '每 3 个月复查肝肾功能、电解质、血糖血脂；服用抗凝或抗血小板药者按医嘱复查凝血与大便隐血。',
      '出现新发头晕、胸闷、乏力加重、食量明显下降、体重 1 个月下降超过 5%，及时门诊评估。',
      '建议家属每半年做一次居家环境与跌倒风险排查，必要时加装扶手、防滑垫与呼叫铃。'
    ]
  },
  spinal: {
    name: '脊髓损伤康复',
    note: '按损伤平面与 ASIA 分级执行；T6 以上重点防自主神经反射异常',
    items: [
      '遵医嘱服用营养神经、抗痉挛等药物，勿自行停药或调整剂量。',
      '每 2 小时翻身一次，骨突处（骶尾、足跟、坐骨结节）每日检查皮肤，发红处减压、勿按摩、勿热敷。',
      '使用轮椅者每 15–30 分钟做一次撑起减压（或前倾、侧倾减压），坐垫按评估结果选用。',
      '间歇导尿按既定次数执行，记录每次尿量与残余尿；出现尿色浑浊、发热、腰痛及时查尿常规。',
      '肠道管理固定时间（如早餐后）进行，配合腹部按摩、膳食纤维与充足饮水，必要时按医嘱用缓泻剂。',
      '痉挛明显时坚持每日手法牵伸与抗痉挛体位，避免突然牵拉；痉挛加重影响坐位或转移时复诊评估。',
      'T6 及以上损伤者：出现突发剧烈头痛、血压骤升、大汗、面部潮红，立即坐起、解除导尿或便秘等诱因并急诊就诊。',
      '坚持床上—坐位—站立—转移的阶梯训练，全程有人保护，防止跌倒与骨折（脊髓损伤后骨质疏松风险高）。',
      '感觉缺失部位避免热水袋、暖宝宝、烤灯直接接触，每日检查足部与臀部有无破损、烫伤。',
      '按损伤平面坚持呼吸训练与排痰（颈段损伤尤需），预防肺部感染。',
      '每 1–3 个月康复科复诊评估 ASIA、ADL 与轮椅/辅具适配；每年复查泌尿系超声与肾功能。'
    ]
  },
  parkinson: {
    name: '帕金森病康复',
    note: '训练安排在药效时间窗内；重点防跌倒与冻结步态',
    items: [
      '严格按医嘱时间服用左旋多巴等药物，饭前饭后时间固定，勿自行加量、减量或突然停药。',
      '记录每日“开期—关期”时间与药效变化，复诊时带给医师，作为调整方案的依据。',
      '训练安排在服药后药效最好的时段，每次 20–30 分钟，分上下午进行，避免疲劳。',
      '起步困难或冻结步态时，用“原地踏步—数节拍—迈大步—看前方目标”的方法破冰，家属在侧后方保护。',
      '转身、起坐放慢，避免急转急停；居家去掉地毯与矮凳，卫生间加扶手与防滑垫。',
      '坚持每日大幅度摆臂步行、躯干旋转与重心转移训练，改善步幅与平衡。',
      '存在吞咽困难者小口进食、坐直，餐后保持坐位 30 分钟，必要时复诊做吞咽评估。',
      '每日饮水充足、多食膳食纤维，规律排便；便秘加重时按医嘱用药，避免自行灌肠。',
      '声音变小、言语不清者坚持发音与朗读训练，家属放慢语速交流。',
      '出现异动症、幻觉、突然加重的僵硬或发热（警惕恶性综合征），立即就诊，勿自行停药。',
      '每 3 个月神经内科/康复科复诊，评估运动症状、平衡与用药方案；每年评估认知与情绪。'
    ]
  },
  frozenShoulder: {
    name: '肩周炎（冻结肩）康复',
    note: '按疼痛期—冻结期—解冻期分期训练，禁止暴力被动牵拉',
    items: [
      '遵医嘱口服或外用非甾体抗炎药，疼痛明显时按医嘱行关节腔注射，勿长期自行加量。',
      '疼痛期以缓解疼痛、维持现有活动度为主，避免强行上举、背后拉伸等暴力动作。',
      '每日做钟摆运动、桌面滑行、爬墙训练各 2–3 组，每组 8–10 次，以轻微疼痛可耐受为度。',
      '训练后疼痛在 2 小时内缓解属正常；若疼痛持续加重、夜间痛明显，减量并复诊。',
      '冻结期与解冻期逐步增加外旋、内旋、后伸方向的活动度训练，配合热敷 15–20 分钟后再练。',
      '睡眠避免患侧受压，可在患侧腋下垫薄枕，减少夜间痛醒。',
      '日常避免提重物、长时间伏案与患侧单肩负重，减少肩袖与关节囊刺激。',
      '合并糖尿病者严格控制血糖，血糖不稳会明显延长病程。',
      '每 4–6 周门诊复诊评估前屈、外展、外旋角度并调整训练强度。',
      '病程超过 6 个月、活动度仍明显受限者，复诊讨论麻醉下松解或其他干预。'
    ]
  },
  knee: {
    name: '膝骨关节炎康复',
    note: '以减重、股四头肌训练与关节保护为核心',
    items: [
      '遵医嘱用药，外用贴剂注意皮肤反应；疼痛加重时短期减少负重活动，勿长期依赖止痛药掩盖症状。',
      '控制体重，BMI 尽量降至 24 以下，每减轻 1 kg 体重可明显降低膝关节负荷。',
      '每日股四头肌等长收缩、直腿抬高、靠墙静蹲训练，每次 3 组、每组 10–15 次，避免深蹲与爬楼训练。',
      '坚持坐位伸膝与终末伸膝训练，保证膝关节能完全伸直，防止屈曲挛缩。',
      '避免长时间跪姿、盘腿、深蹲与爬山、上下楼梯负重，必要时使用手杖分担患侧负荷。',
      '步行以平地为主，单次 20–30 分钟；出现关节肿胀、发热时暂停并冰敷 15 分钟。',
      '注意膝部保暖，避免受凉；可选择游泳、骑车等低冲击有氧运动。',
      '关节明显肿胀、交锁、打软腿或突然不能负重，及时复诊排除积液、半月板或韧带损伤。',
      '每 3–6 个月复诊评估疼痛、步态与肌力；影像学按医师安排复查，不必频繁拍片。',
      '保守治疗 3–6 个月无效、疼痛影响睡眠与行走者，复诊讨论关节镜或置换手术评估。'
    ]
  },
  ankleSprain: {
    name: '踝关节扭伤康复',
    note: '按 Ottawa 标准已排除骨折者；重点本体感觉与复发预防',
    items: [
      '急性期（伤后 48–72 小时）遵循保护、适度负重、冰敷、加压、抬高原则，每次冰敷 15–20 分钟、间隔 2 小时。',
      '肿胀消退前避免热敷、揉搓与饮酒，防止出血与肿胀加重。',
      '按医嘱使用护踝或支具，负重进程遵医师安排，逐步从双拐过渡到单拐、再到独立行走。',
      '每日做踝泵、字母操（用踝写字母）维持活动度，逐步加入弹力带内外翻抗阻训练。',
      '肿胀基本消退后开始单腿站立、平衡垫站立等本体感觉训练，每日 2 次，每次 3–5 组。',
      '恢复跑跳前先完成提踵 20 次、单腿跳落地稳定等测试，避免过早急停、变向与跳跃。',
      '运动时佩戴护踝至少 3–6 个月，选择鞋帮支撑良好的运动鞋，避免穿拖鞋、高跟鞋行走。',
      '反复扭伤者需复诊评估慢性踝关节不稳，必要时做肌力与本体感觉专项训练。',
      '伤后 2 周、6 周复诊评估肿胀、活动度与稳定性；持续疼痛或打软腿需复查影像排除软骨与韧带损伤。'
    ]
  },
  chronicPain: {
    name: '慢性疼痛综合康复',
    note: '药物、运动、睡眠与心理四线并进，避免长期卧床',
    items: [
      '按医嘱规律服用镇痛、抗惊厥或抗抑郁类止痛药物，按时而非“痛了才吃”，勿自行增减或突然停药。',
      '记录疼痛日记：每日疼痛评分、部位、诱因、用药与活动量，复诊时带给医师。',
      '保持规律作息与适度活动，避免因疼痛长期卧床；活动量采用“少量多次、逐周递增”。',
      '每日进行 20–30 分钟低强度有氧（步行、骑车、水中运动）与牵伸、核心稳定训练。',
      '疼痛发作时先调整姿势、呼吸放松与热敷或冷敷，不急于追加止痛药。',
      '睡眠固定时间上床，睡前 1 小时远离手机，必要时按医嘱使用助眠药物。',
      '戒烟限酒，避免咖啡因过量；注意保暖，减少寒冷与潮湿诱发。',
      '如出现情绪低落、焦虑明显、对治疗失去信心，主动告知医师，可转心理或疼痛专科联合评估。',
      '每 4 周复诊评估疼痛评分、功能与用药不良反应；长期用镇痛药者按医嘱复查肝肾功能与大便隐血。',
      '出现新发剧烈疼痛、夜间痛醒、体重下降或肢体无力麻木，需尽快复诊排除其他病因。'
    ]
  },
  dementia: {
    name: '认知障碍 / 痴呆康复',
    note: '以居家安全、认知训练与照护者支持为主',
    items: [
      '遵医嘱规律服用改善认知与基础病药物，由家属保管并按日分发，防止漏服、重复服药。',
      '居家防走失：随身携带写有姓名、联系人、疾病与用药的卡片，必要时使用定位设备；门窗加装提醒装置。',
      '去除居家危险源：收起刀具、清洁剂、药品与打火机，热水器温度调至 45℃ 以下，夜间留灯。',
      '每日安排固定的认知训练：回忆当天日期与家人姓名、分类卡片、简单计算、朗读各 10–15 分钟。',
      '保持社交与活动：每周至少 3 次家属陪同外出散步，参加社区活动，避免长期独处。',
      '进食坐直、小口慢咽，餐具选择颜色对比明显的款式；吞咽呛咳明显者复诊做吞咽评估。',
      '规律排便与饮水，夜间减少饮水以防起夜跌倒，卫生间加扶手与防滑垫。',
      '出现情绪激动、幻觉、攻击行为时先安抚、转移注意力，勿争辩；持续加重需复诊调整药物。',
      '照护者每周至少安排 1 天轮换休息，关注自身情绪与睡眠，必要时寻求社区或专业照护支持。',
      '每 3–6 个月神经内科或记忆门诊复诊评估认知量表、用药与基础病；按医嘱复查头颅影像。',
      '出现突然加重的意识模糊、发热、跌倒后头痛呕吐、新发尿便失禁，需急诊排除感染、卒中与外伤。'
    ]
  },
  cerebralPalsy: {
    name: '脑性瘫痪儿童康复',
    note: '家庭训练与矫形器、痉挛管理、营养与癫痫防护并重',
    items: [
      '遵医嘱用药，抗痉挛药与抗癫痫药不可自行增减或停药；出现皮疹、嗜睡、抽搐加重立即就诊。',
      '每日按治疗师方案完成被动牵伸与主动游戏训练 2–3 次，每次 20–30 分钟，融入喂饭、洗澡、穿衣等日常。',
      '矫形器、助行器按处方佩戴与使用，每日检查皮肤压红与磨损，定期复诊调整尺寸。',
      '坚持姿势管理：坐位、站立位使用适配座椅与站立架，避免长期单一姿势导致挛缩与脊柱侧弯。',
      '喂养取坐直位、小口慢喂，选择适龄性状食物；呛咳、进食时间明显延长需复诊吞咽与营养评估。',
      '保证蛋白质与钙、维生素 D 摄入，定期监测身高体重与营养状况，避免肥胖加重负重关节负担。',
      '癫痫患儿记录发作时间、形式与诱因，避免高热、熬夜与强光刺激，按医嘱复查脑电图。',
      '家长学习家庭训练手法，每周记录抬头、独坐、站立、步行等里程碑变化，复诊时带给医师。',
      '每 3 个月儿童康复科复诊评估运动功能、肌张力与矫形器适配；每年评估视力、听力、言语与认知。',
      '出现关节挛缩加重、双腿不等长或步态异常（警惕髋半脱位）、反复肺炎，需尽快复诊。'
    ]
  },
  diabeticFoot: {
    name: '糖尿病足康复',
    note: '减压、控糖、创面与感染三线并重，禁止自行处理胼胝与嵌甲',
    items: [
      '严格控制血糖，按医嘱用药或胰岛素，每日监测并记录，糖化血红蛋白按医师要求复查。',
      '每日检查双足（足底、趾缝、足跟），用镜子或家属协助观察，发现破损、水疱、颜色改变立即就诊。',
      '选择宽松、鞋头宽、无接缝的减压鞋与棉袜，穿鞋前检查鞋内异物，禁止赤足行走。',
      '创面按医嘱换药，保持清洁干燥，勿用偏方、药酒、艾灸或自行剪除胼胝、处理嵌甲。',
      '感觉减退者禁止热水泡脚（水温不超过 37℃ 且由家属试温），禁用热水袋与电热毯，防烫伤。',
      '卧床或坐位时抬高患肢减轻水肿，避免长时间下垂；每 2 小时翻身，骨突处减压。',
      '戒烟，避免血管收缩加重缺血；出现静息痛、夜间痛、足趾发黑需立即血管外科评估。',
      '在创面稳定、无痛前提下做踝泵、股四头肌训练与非负重上肢运动，维持整体活动能力。',
      '每 1–2 周复诊评估创面（Wagner 分级）、感染指标与血运；按医嘱复查下肢血管超声与足部 X 线。',
      '出现发热、创面脓性分泌物增多、红肿范围扩大、异味，需急诊处理，警惕骨髓炎。'
    ]
  },
  paraplegia: {
    name: '截瘫康复（胸腰段脊髓损伤）',
    note: '轮椅生活为主；压疮、泌尿系感染、自主神经反射异常为重点',
    items: [
      '遵医嘱服药，勿自行停用抗痉挛、营养神经药物；用药调整需复诊。',
      '每 2 小时翻身，坐轮椅每 15–30 分钟撑起减压；骶尾、坐骨结节、足跟每日检查，压红处禁止按摩与热敷。',
      '间歇导尿按计划执行并记录尿量，每日饮水 1500–2000 ml；出现发热、尿浑浊、腰痛查尿常规。',
      '肠道管理固定时间进行，配合腹部按摩、膳食纤维与缓泻剂（按医嘱），避免粪便嵌塞。',
      'T6 以上损伤者警惕自主神经反射异常：突发剧烈头痛、血压升高、出汗，立即坐起并解除尿潴留、便秘等诱因，急诊就诊。',
      '坚持床上翻身、床边坐起、轮椅—床转移训练，全程使用转移板并有陪护，防止跌倒与皮肤剪切伤。',
      '每日做下肢被动或主动活动与牵伸，佩戴踝足矫形器防足下垂与跟腱挛缩。',
      '居家改造：门宽适配轮椅、去除门槛、卫生间加扶手与转移空间，地面防滑。',
      '感觉缺失部位避免烫伤、冻伤与外伤，鞋袜合脚，每日检查足部。',
      '每 1–3 个月康复科复诊评估 ADL、轮椅适配与痉挛；每年复查泌尿系超声、肾功能与骨密度。'
    ]
  },
  multipleSclerosis: {
    name: '多发性硬化康复',
    note: '避免过热与疲劳；疾病修饰治疗不可中断',
    items: [
      '按医嘱坚持疾病修饰治疗（DMT），不可自行停药或换药；注射部位轮换并记录反应。',
      '避免热水浴、桑拿、高温环境与剧烈运动后暴晒，环境温度高时使用降温背心或空调。',
      '采用能量节省策略：把重要活动安排在上午，每活动 30–40 分钟休息 10 分钟，避免连续疲劳。',
      '每日进行牵伸、核心稳定与有氧训练（水中运动、骑车），以不引起次日明显疲劳为度。',
      '步行不稳者使用手杖或助行器，居家去除障碍物，卫生间加扶手，夜间留灯防跌倒。',
      '膀胱管理：定时排尿、记录尿量，残余尿多者学习间歇导尿；便秘者增加饮水与膳食纤维。',
      '痉挛与震颤明显时坚持牵伸与抗痉挛体位，影响睡眠或行走时复诊调整药物。',
      '出现新发或加重的肢体无力、视力下降、复视、走路不稳持续超过 24 小时，警惕复发，尽快神经内科就诊。',
      '感染、发热、手术与情绪应激可诱发复发，注意保暖，接种疫苗前咨询医师。',
      '每 3–6 个月神经内科复诊评估 EDSS、复发与用药；按医嘱复查 MRI。'
    ]
  },
  tbi: {
    name: '颅脑损伤康复',
    note: '认知行为、情绪与癫痫防护并重；严禁过早驾驶与高风险运动',
    items: [
      '遵医嘱服药，抗癫痫药不可自行停药；出现皮疹、嗜睡加重及时就诊。',
      '保证规律作息与充足睡眠，避免熬夜、饮酒与情绪激动，减少癫痫与情绪波动诱因。',
      '每日进行认知训练：记忆卡片、注意力游戏、简单计算与阅读，每次 15–20 分钟，逐步增加难度。',
      '家属沟通放慢语速、一次一个指令，避免争辩与指责；情绪激动时先安抚、转移注意力。',
      '存在平衡或步态障碍者使用助行器并有陪护，居家去除尖锐家具边角，浴室加防滑垫与扶手。',
      '严禁在医师评估许可前驾驶机动车、骑车或进行接触性、高空运动。',
      '吞咽呛咳者小口慢咽、坐直进食，必要时复诊做吞咽评估与饮食性状调整。',
      '记录头痛、头晕、恶心、视物模糊等症状变化；出现意识改变、喷射性呕吐、抽搐立即急诊。',
      '每 1–3 个月康复科复诊评估认知、运动与 ADL；按神经外科医嘱复查头颅 CT 或 MRI。',
      '情绪低落、易怒、失眠持续 2 周以上，建议心理科评估；家属注意照护负担与自身休息。'
    ]
  },
  tha: {
    name: '全髋关节置换术后康复',
    note: '防脱位为第一要务；后外侧入路尤其注意屈髋与内旋限制',
    items: [
      '遵医嘱抗凝、镇痛与基础病用药，抗凝疗程不可自行提前停用；出现牙龈出血、黑便及时就诊。',
      '术后 6–12 周内避免屈髋超过 90°、患肢内收内旋、跷二郎腿与盘腿，坐位选择有扶手的高椅。',
      '翻身时两腿之间夹枕，患侧在上；侧卧、坐起、如厕使用助行器并按治疗师教的方法转移。',
      '坚持踝泵、股四头肌与臀肌等长收缩训练，每日 3 组；逐步过渡到直腿抬高、坐站训练。',
      '负重进程遵主管医师安排，通常术后即可部分负重，使用助行器 4–6 周后逐步过渡到手杖。',
      '保持切口清洁干燥，出现红肿、渗液、发热或患肢突然肿胀疼痛（警惕血栓）立即就诊。',
      '坐位不超过 1 小时即起身活动；卧床时患肢外展中立位，两腿间可放薄枕。',
      '控制体重，避免负重、爬山与跑跳；6 周内不做深蹲与下肢大幅度旋转动作。',
      '术后 2 周拆线，6 周与 3 个月复诊复查 X 线评估假体位置与骨长入；此后每年复查一次。',
      '出现髋部突发剧痛、患肢短缩外旋、不能负重，警惕假体脱位，立即制动并急诊。'
    ]
  },
  tka: {
    name: '全膝关节置换术后康复',
    note: '伸直与屈膝达标、股四头肌力量是三件核心事',
    items: [
      '遵医嘱抗凝、镇痛与基础病用药，抗凝疗程按医师安排完成；注意牙龈出血、黑便等出血迹象。',
      '每日冰敷 3–4 次、每次 15–20 分钟，减轻肿胀与疼痛；冰袋隔毛巾，避免冻伤。',
      '术后 4–6 周重点练伸直：坐位伸膝、终末伸膝、俯卧垂腿，每日多次，目标完全伸直（0°）。',
      '屈膝目标：术后 2 周 ≥90°、6 周 ≥110°；每日坐位滑墙、抱膝屈曲训练，避免暴力下压。',
      '股四头肌等长收缩、直腿抬高每日各 3 组、每组 10–15 次；逐步加入坐站、上下台阶训练。',
      '负重与助行器使用遵医嘱，通常术后当日即可负重；行走时目视前方、步幅均匀，防跌倒。',
      '避免跪姿、深蹲与长时间站立；上下楼梯遵循“好腿上、坏腿下”，一次一阶。',
      '切口保持干燥，出现红肿渗液、发热或小腿肿胀疼痛（警惕血栓）立即就诊。',
      '控制体重、戒烟，减少假体磨损与感染风险；牙科、皮肤感染灶需及时处理。',
      '术后 2 周拆线，6 周、3 个月、1 年复诊复查 X 线与活动度；活动度长期不达标需复诊评估手法松解。'
    ]
  },
  rotatorCuff: {
    name: '肩袖损伤修复术后康复',
    note: '按修复程度分期；早期禁止主动抬臂与抗阻',
    items: [
      '遵医嘱佩戴肩关节支具或悬吊带，佩戴时长按术式与医师安排，睡眠时保持肩关节中立位。',
      '术后早期（0–4 周）只做被动前屈、钟摆与外旋（在治疗师允许范围内），禁止主动抬臂、提物与抗阻。',
      '每日做握拳、腕肘活动与肩胛稳定训练，防止上肢远端僵硬与肌肉萎缩。',
      '按阶段逐步过渡到主动助力、主动活动与弹力带抗阻，任何阶段以不引起明显疼痛为度。',
      '睡眠避免患侧受压，可在患侧肘下垫枕；穿衣先穿患侧、脱衣先脱健侧。',
      '避免突然提重物、撑床起身、向后伸手取物等动作，至少 12 周内不做过头投掷与推举。',
      '切口保持清洁，出现红肿渗液、发热或肩部突发剧痛无力（警惕再撕裂）及时就诊。',
      '合并糖尿病者控制血糖，血糖不稳影响腱骨愈合。',
      '术后 6 周、3 个月、6 个月复诊评估活动度、肌力与修复愈合；按医嘱复查肩关节超声或 MRI。',
      '恢复日常生活活动通常在 3 个月左右；重返体育运动或重体力工作需 6 个月以上并经评估许可。'
    ]
  },
  acl: {
    name: '前交叉韧带重建术后康复',
    note: '以重返运动的客观门槛为准，不按“感觉好了”提前复出',
    items: [
      '遵医嘱佩戴支具，佩戴时长与负重进程按术式安排；术后早期使用拐杖，避免患肢完全负重。',
      '术后 1–2 周重点消肿与完全伸直：踝泵、股四头肌等长收缩、压腿伸膝，每日多次。',
      '每日冰敷 3–4 次、每次 15–20 分钟；休息时抬高患肢高于心脏水平。',
      '术后 4–6 周逐步加入屈膝活动度、直腿抬高、坐站与固定自行车训练，避免开链伸膝大负荷。',
      '术后 3 个月后逐步加入单腿蹲、平衡垫、跳箱等力量与本体感觉训练，须在治疗师指导下进阶。',
      '术后 6 个月内避免急停、急转、变向跑与对抗性运动；跑步开始时间由治疗师按测试结果决定。',
      '重返运动门槛：患侧股四头肌力量达健侧 90% 以上、单腿跳落地稳定、心理准备评估通过，并经医师许可。',
      '切口保持干燥，出现红肿渗液、发热、膝关节突然肿胀交锁及时就诊。',
      '术后 2 周、6 周、3 个月、6 个月、12 个月复诊评估活动度、稳定性（Lachman）与肌力；按医嘱复查 MRI。',
      '女性、青少年与反复扭伤者为再损伤高危人群，运动时使用护膝并坚持神经肌肉控制训练。'
    ]
  },
  distalRadius: {
    name: '桡骨远端骨折康复',
    note: '固定期练手指与肩肘，去除固定后练腕；警惕复杂区域疼痛综合征',
    items: [
      '遵医嘱维持石膏或支具固定，固定时长按骨折类型与复查结果决定，勿自行拆除。',
      '固定期间每日做手指屈伸、分指、对指与肩肘全范围活动，防止手指僵硬与肩肘挛缩。',
      '患肢持续抬高（高于心脏水平），做握拳—松开泵血动作减轻肿胀；肿胀明显时复诊调整固定松紧。',
      '固定期间禁止患肢负重、撑床与提物；洗漱、穿衣由家属协助，防止固定失效与移位。',
      '去除固定后逐步开始腕关节掌屈、背伸、桡尺偏与前臂旋转训练，配合热敷或温水浸泡后练习。',
      '骨折愈合后（通常 6–8 周，按复查 X 线判断）逐步加入握力、拧毛巾、拿杯子等日常负荷训练。',
      '注意手指颜色、温度、感觉变化：出现持续肿胀、皮肤发亮、剧痛、麻木，警惕复杂区域疼痛综合征，及时复诊。',
      '老年患者同时评估骨质疏松，按医嘱补充钙与维生素 D，防再次跌倒骨折。',
      '固定后 2 周、6 周、3 个月复查 X 线评估对位与愈合；腕部活动度长期受限需康复科评估。',
      '恢复驾驶、提重物与运动需经医师确认骨折愈合与握力恢复后逐步进行。'
    ]
  },
  peripheralNerve: {
    name: '周围神经损伤康复',
    note: '感觉缺失区防护与肌力维持并重；神经再生以月计，需长期随访',
    items: [
      '遵医嘱服用营养神经药物（如甲钴胺、维生素 B 族），勿自行停药；疼痛明显者按医嘱用镇痛药物。',
      '感觉减退或缺失区域每日检查皮肤，避免热水袋、烤灯、锐器与长时间受压，防烫伤、割伤与压疮。',
      '保持关节功能位，使用支具或矫形器防止垂腕、垂足与爪形手畸形，按评估定期调整。',
      '每日做受累肌群的被动活动与主动助力训练，维持关节活动度，防止挛缩。',
      '神经再生期（通常 3–18 个月）坚持低频电刺激、肌电生物反馈等物理治疗，按治疗师方案执行。',
      '肌力恢复后逐步加入抗阻与精细动作训练（捏、夹、系扣、拾豆），每日 2 次、每次 15–20 分钟。',
      '避免患肢长时间下垂、受压与寒冷刺激；糖尿病、酒精性神经病患者严格控制血糖并戒酒。',
      '疼痛呈烧灼、电击样并伴睡眠障碍时，复诊评估神经病理性疼痛并调整用药。',
      '每 1–3 个月复诊评估感觉（针刺、触觉、两点辨别）与肌力；按医嘱复查肌电图与神经传导。',
      '出现新发无力范围扩大、肌肉明显萎缩或创面不愈，需尽快复诊排除卡压加重或其他病因。'
    ]
  }
};

/* 训练项目清单定义移至 PLAN_PHRASES 之后（避免 TDZ） */

/* 治疗项短语库：全称 / 别名 / 分类。批量粘贴按全称+别名匹配并归一到全称；未命中项列清单交人工补录（K10）。只规范项目名，不自动生成剂量频次（K17）。 */
const PLAN_PHRASES = [
  // —— 运动治疗 PT ——
  { full: '偏瘫肢体综合训练', aliases: ['偏瘫训练', '综合训练', '运动疗法', '运动功能训练', 'PT'], cat: 'PT' },
  { full: '站立训练', aliases: ['站立平衡训练', '站起训练'], cat: 'PT' },
  { full: '运动控制训练', aliases: ['运动控制', '分离运动训练'], cat: 'PT' },
  { full: '关节松动训练', aliases: ['关节松动', '关节活动度训练', 'ROM训练'], cat: 'PT' },
  { full: '肌力训练', aliases: ['肌力强化', '抗阻训练', '力量训练'], cat: 'PT' },
  { full: '步态训练', aliases: ['步行训练', '步行'], cat: 'PT' },
  { full: '平衡训练', aliases: ['平衡功能训练', '平衡功能'], cat: 'PT' },
  { full: '核心稳定训练', aliases: ['核心训练', '躯干稳定训练'], cat: 'PT' },
  { full: '牵伸训练', aliases: ['拉伸', '软组织牵伸', '被动牵伸'], cat: 'PT' },
  { full: '悬吊训练（SET）', aliases: ['悬吊', 'SET', '悬吊运动治疗'], cat: 'PT' },
  { full: '本体感觉训练', aliases: ['本体感觉', '关节位置觉训练'], cat: 'PT' },
  { full: 'PNF 训练', aliases: ['PNF', '本体感觉神经肌肉促进技术'], cat: 'PT' },
  { full: 'Bobath 训练', aliases: ['Bobath', '神经发育疗法', 'NDT'], cat: 'PT' },
  { full: '镜像治疗', aliases: ['镜像训练', '镜像视觉反馈'], cat: 'PT' },
  { full: '虚拟现实训练', aliases: ['VR训练', '虚拟现实', 'VR'], cat: 'PT' },
  { full: '减重步行训练', aliases: ['减重步行', '减重跑台', '跑台训练'], cat: 'PT' },
  { full: '上下肢机器人训练', aliases: ['机器人训练', '外骨骼训练', '康复机器人'], cat: 'PT' },
  { full: '有氧训练', aliases: ['有氧运动', '心肺耐力训练', '功率车训练', '踏车训练', '床上踏车训练'], cat: 'PT' },
  { full: '呼吸训练', aliases: ['呼吸功能训练', '缩唇呼吸', '腹式呼吸', '呼吸操', '排痰', '呼吸训练与排痰'], cat: 'PT' },
  { full: '体位转移训练', aliases: ['转移训练', '床椅转移训练', '翻身训练'], cat: 'PT' },
  { full: '约束诱导运动治疗', aliases: ['CIMT', '强制性运动治疗', '强制性使用'], cat: 'PT' },
  { full: '水疗', aliases: ['水中运动', '水中步行'], cat: 'PT' },
  { full: '电动起立床站立训练', aliases: ['起立床训练', '站立架训练', '电动起立床', '倾斜床站立'], cat: 'PT' },
  // —— 作业治疗 OT ——
  { full: '作业治疗（ADL）', aliases: ['作业治疗', 'ADL训练', 'OT', '日常生活活动训练', '生活技能康复训练', '生活技能训练'], cat: 'OT' },
  { full: '手功能训练', aliases: ['手功能', '精细动作训练', '上肢功能训练'], cat: 'OT' },
  { full: '轮椅训练', aliases: ['轮椅操作训练', '轮椅使用训练'], cat: 'OT' },
  { full: '认知训练', aliases: ['认知康复', '记忆注意训练', '认知功能训练'], cat: 'OT' },
  { full: '职业训练', aliases: ['职业康复', '工作能力训练'], cat: 'OT' },
  { full: '压力治疗', aliases: ['压力衣', '弹力套'], cat: 'OT' },
  { full: '辅助器具适配', aliases: ['辅具适配', '助行器适配', '矫形器适配', '支具', '辅助器具使用训练', '辅具使用训练'], cat: 'OT' },
  { full: '家居环境改造指导', aliases: ['环境改造', '家居改造', '无障碍改造'], cat: 'OT' },
  { full: '感觉统合训练', aliases: ['感觉统合', '感统训练'], cat: 'OT' },
  // —— 言语吞咽 ST ——
  { full: '吞咽功能训练', aliases: ['吞咽训练', '吞咽康复', '吞咽治疗'], cat: 'ST' },
  { full: '言语训练', aliases: ['言语康复', '语言训练', '失语症训练'], cat: 'ST' },
  { full: '构音训练', aliases: ['构音障碍训练', '发音训练'], cat: 'ST' },
  { full: '摄食训练', aliases: ['进食训练', '摄食吞咽训练', '安全进食训练'], cat: 'ST' },
  { full: '口颜面及舌肌训练', aliases: ['唇舌颊肌训练', '舌肌训练', '口颜面训练', '冰刺激', '感觉刺激训练'], cat: 'ST' },
  { full: '球囊扩张术', aliases: ['导管球囊扩张', '环咽肌扩张术'], cat: 'ST' },
  { full: '间歇性经口置管管饲', aliases: ['IOE', '间歇经口管饲', '间歇管饲'], cat: 'ST' },
  // —— 物理因子 理疗 ——
  { full: '物理因子治疗', aliases: ['理疗', '电疗', '磁疗', '超声治疗'], cat: '理疗' },
  { full: '神经肌肉电刺激', aliases: ['NMES', '神经肌肉电刺激治疗', '功能性电刺激', 'FES'], cat: '理疗' },
  { full: '经皮电刺激镇痛', aliases: ['TENS', '经皮电刺激', '经皮神经电刺激'], cat: '理疗' },
  { full: '中频电疗', aliases: ['中频', '干扰电', '中频电'], cat: '理疗' },
  { full: '高频电疗', aliases: ['短波', '微波', '超短波'], cat: '理疗' },
  { full: '超声波治疗', aliases: ['超声治疗', '超声波'], cat: '理疗' },
  { full: '冲击波治疗', aliases: ['体外冲击波', '冲击波'], cat: '理疗' },
  { full: '蜡疗', aliases: ['石蜡疗法'], cat: '理疗' },
  { full: '热疗', aliases: ['红外线', '热敷'], cat: '理疗' },
  { full: '冷疗', aliases: ['冰敷', '冷敷'], cat: '理疗' },
  { full: '气压治疗', aliases: ['循环驱动', '气压', '间歇充气加压', 'IPC'], cat: '理疗' },
  { full: '牵引治疗', aliases: ['颈椎牵引', '腰椎牵引', '牵引'], cat: '理疗' },
  { full: '生物反馈治疗', aliases: ['肌电生物反馈', '生物反馈'], cat: '理疗' },
  { full: 'CPM 训练', aliases: ['持续被动运动', 'CPM机', 'CPM'], cat: '理疗' },
  { full: '电按摩', aliases: ['电动按摩', '电按摩治疗'], cat: '理疗' },
  { full: '局部肌肉震动治疗', aliases: ['肌肉震动', '振动治疗', '局部震动'], cat: '理疗' },
  // —— 神经调控 ——
  { full: '经颅磁刺激', aliases: ['rTMS', '经颅磁', '重复经颅磁刺激'], cat: '神经调控' },
  { full: '经颅直流电刺激', aliases: ['tDCS', '经颅直流电'], cat: '神经调控' },
  { full: '脊神经电刺激', aliases: ['SCS', '脊神经刺激', '脊髓电刺激'], cat: '神经调控' },
  // —— 中医 ——
  { full: '针刺', aliases: ['针灸', '毫针'], cat: '中医' },
  { full: '电针', aliases: ['电针疗法'], cat: '中医' },
  { full: '推拿', aliases: ['按摩', '手法推拿'], cat: '中医' },
  { full: '艾灸', aliases: ['灸法'], cat: '中医' },
  { full: '拔罐', aliases: ['火罐', '拔罐疗法'], cat: '中医' },
  { full: '中药熏蒸', aliases: ['熏蒸', '中药汽疗'], cat: '中医' },
  { full: '穴位贴敷', aliases: ['贴敷', '三伏贴'], cat: '中医' },
  // —— 护理与宣教 ——
  { full: '康复护理', aliases: ['护理指导', '体位护理'], cat: '护理' },
  { full: '体位管理', aliases: ['良肢位摆放', '体位摆放', '良肢位'], cat: '护理' },
  { full: '二便管理训练', aliases: ['膀胱训练', '排尿训练', '排便训练', '间歇导尿', '膀胱功能训练'], cat: '护理' },
  { full: '康复宣教', aliases: ['健康宣教', '康复指导', '患者教育'], cat: '护理' },
  { full: '盆底肌训练', aliases: ['凯格尔训练', '盆底康复', 'Kegel'], cat: '护理' },
  { full: '口腔护理', aliases: ['口腔清洁', '漱口护理'], cat: '护理' },
  { full: '会阴及尿道口护理', aliases: ['会阴护理', '尿道口护理', '会阴清洁'], cat: '护理' },
  { full: '引流管护理', aliases: ['管路护理', '引流管维护'], cat: '护理' },
  { full: '压力性损伤护理', aliases: ['压疮护理', '褥疮护理', '创面护理', '皮肤减压护理'], cat: '护理' },
  { full: '鼻饲及胃管护理', aliases: ['留置胃管护理', '胃管护理', '鼻饲护理'], cat: '护理' },
  { full: '膀胱冲洗', aliases: ['膀胱冲洗护理', '尿管冲洗'], cat: '护理' },
  { full: '拍背排痰护理', aliases: ['翻身拍背', '气道护理', '人工排痰', '吸痰护理'], cat: '护理' },
  { full: '雾化吸入护理', aliases: ['雾化治疗护理', '雾化吸入'], cat: '护理' },
  { full: '氧气吸入', aliases: ['吸氧', '吸氧护理'], cat: '护理' },
  { full: '肌内效贴', aliases: ['肌内效贴布', '肌贴', 'Kinesio'], cat: '理疗' },
  { full: '运动想象训练', aliases: ['运动想象', '动作想象', '想象训练'], cat: 'PT' },
  { full: '气道廓清技术', aliases: ['气道廓清', '主动循环呼吸技术', 'ACBT'], cat: '理疗' },
  { full: '振动排痰', aliases: ['振动排痰仪', '机械排痰'], cat: '理疗' },
  { full: '体位引流', aliases: ['重力引流', '体位排痰'], cat: '理疗' },
  { full: '冷热交替浴', aliases: ['冷热交替', '交替浴'], cat: '理疗' },
  { full: '假肢训练', aliases: ['假肢穿戴训练', '假肢步态训练', '义肢训练'], cat: 'PT' },
  { full: '瘢痕按摩', aliases: ['瘢痕松解', '疤痕按摩'], cat: 'OT' },
  { full: '感觉再训练', aliases: ['感觉再教育', '感觉训练', '脱敏训练'], cat: 'OT' },
  { full: '失语症训练', aliases: ['失语训练', '语言训练', '听说训练'], cat: 'ST' },
  { full: '语音清晰度训练', aliases: ['清晰度训练', '朗读训练'], cat: 'ST' },
  { full: '言语呼吸训练', aliases: ['呼吸控制训练', '言语呼吸'], cat: 'ST' },
  { full: '交流板与替代沟通训练', aliases: ['替代沟通', 'AAC', '交流板'], cat: 'ST' },
  { full: '小组言语训练', aliases: ['团体言语治疗', '小组训练'], cat: 'ST' },
  { full: '生物反馈训练', aliases: ['肌电生物反馈', '生物反馈'], cat: '神经调控' },
  { full: '镜像治疗', aliases: ['镜像疗法', 'mirror therapy'], cat: '神经调控' },
  { full: '功能性电刺激（FES）', aliases: ['FES', '功能性电刺激', '足下垂电刺激'], cat: '神经调控' },
  { full: '重复经颅磁刺激（rTMS）', aliases: ['rTMS', '经颅磁', '高频磁刺激'], cat: '神经调控' },
  { full: '经颅微电流刺激（CES）', aliases: ['CES', '微电流刺激'], cat: '神经调控' },
  { full: '中药辨证内服', aliases: ['中药内服', '汤剂', '辨证论治'], cat: '中医' },
  { full: '蜡疗', aliases: ['石蜡疗法', '蜡敷'], cat: '中医' },
  { full: '刮痧', aliases: ['刮痧治疗', '经络刮痧'], cat: '中医' },
  { full: '耳穴压豆', aliases: ['耳穴', '耳穴贴压'], cat: '中医' },
  { full: '传统功法训练（八段锦/太极）', aliases: ['八段锦', '太极', '传统功法'], cat: '中医' },
  { full: '手法淋巴引流', aliases: ['淋巴引流', 'MLD', '徒手淋巴引流'], cat: 'PT' },
  { full: '间歇充气加压治疗', aliases: ['IPC', '气压泵', '充气加压'], cat: '理疗' },
  { full: '多层绷带压力治疗', aliases: ['绷带包扎', '低弹性绷带', '多层包扎'], cat: '理疗' },
  { full: '气管切开堵管训练', aliases: ['堵管训练', '气切套管训练'], cat: 'ST' },
  { full: '呼吸肌训练', aliases: ['吸气肌训练', '阈值负荷训练', 'IMT'], cat: 'PT' },
  { full: '全身振动训练', aliases: ['振动训练', 'WBV', '全身振动'], cat: 'PT' }
];

/* 病程生成器训练项目清单：由 PLAN_PHRASES 派生，避免两处维护不一致 */
const TRAIN_ITEMS = PLAN_PHRASES.map((x) => x.full);

/* 日常病程内科并发症要点：按老年卧床 / 卒中康复常见问题分组，供勾选生成初稿；诊断、用药与剂量须由主管医师核实后归档 */
const MED_POINTS = [
  // 呼吸
  { key: 'resp-clear', group: '呼吸', label: '双肺呼吸音清', text: '双肺呼吸音清，未闻及明显干湿性啰音' },
  { key: 'resp-cough', group: '呼吸', label: '咳嗽咳痰、排痰不畅', text: '咳嗽、咳痰，痰液不易咳出，已加强翻身拍背排痰，指导呼吸训练与有效咳嗽' },
  { key: 'resp-pneumonia', group: '呼吸', label: '坠积性/肺部感染', text: '双肺闻及湿性啰音，考虑坠积性肺炎可能，已请相关科室会诊，按医嘱抗感染、化痰及气道廓清处理，加强翻身拍背' },
  { key: 'resp-sputum', group: '呼吸', label: '气道廓清/雾化', text: '痰液黏稠排出不畅，给予气道廓清及雾化吸入，鼓励主动咳嗽排痰' },
  { key: 'resp-choke', group: '呼吸', label: '饮水呛咳/误吸风险', text: '饮水及进食时有呛咳，吞咽功能欠佳，抬高床头进食，食物性状按吞咽评估调整，警惕误吸，必要时留置胃管' },
  // 泌尿
  { key: 'urin-normal', group: '泌尿', label: '小便正常', text: '小便正常，无尿频、尿急、尿痛' },
  { key: 'urin-catheter', group: '泌尿', label: '留置导尿', text: '留置导尿，尿量及尿色尚可，每日行尿道口护理，保持引流通畅、管路固定' },
  { key: 'urin-uti', group: '泌尿', label: '泌尿系感染', text: '尿常规提示白细胞升高，考虑泌尿系感染，已留取尿培养及药敏，按医嘱抗感染并加强尿道口护理' },
  { key: 'urin-urgency', group: '泌尿', label: '尿频尿急', text: '自诉尿频、尿急，嘱病情允许下多饮水、勤排尿，观察尿液性状与体温变化' },
  // 血管
  { key: 'vasc-normal', group: '血管', label: '双下肢无肿胀', text: '双下肢无肿胀疼痛，皮温、肤色正常，继续踝泵及气压治疗预防深静脉血栓' },
  { key: 'vasc-dvt', group: '血管', label: '下肢肿胀/DVT 可疑', text: '单侧下肢肿胀、皮温升高，考虑下肢深静脉血栓可能，已嘱抬高患肢、减少活动，按医嘱完善下肢血管超声并评估抗凝' },
  { key: 'vasc-ankle', group: '血管', label: '踝泵/弹力袜预防', text: '坚持踝泵运动，穿戴弹力袜或间歇充气加压，预防下肢深静脉血栓形成' },
  { key: 'vasc-bp', group: '血管', label: '血压偏高/高血压监测', text: '血压偏高，定时监测血压，低盐饮食，按医嘱规律服用降压药物，观察有无头晕、头痛' },
  // 消化排便
  { key: 'stool-normal', group: '消化排便', label: '大便正常', text: '大便正常，每日规律排便' },
  { key: 'stool-constipation', group: '消化排便', label: '便秘', text: '大便干结、排便困难，嘱增加膳食纤维与饮水，腹部顺时针按摩，按医嘱使用缓泻剂' },
  { key: 'stool-incontinence', group: '消化排便', label: '大便失禁', text: '大便失禁，注意肛周皮肤清洁保护，记录排便性状与次数' },
  { key: 'gi-reflux', group: '消化排便', label: '反酸/反流', text: '时有反酸、嗳气，考虑反流性食管炎可能，餐后保持坐位，按医嘱抑酸护胃治疗' },
  { key: 'gi-nausea', group: '消化排便', label: '纳差腹胀', text: '食欲欠佳、腹胀，予易消化饮食、少量多餐，观察腹部体征' },
  // 皮肤
  { key: 'skin-normal', group: '皮肤', label: '皮肤完整', text: '全身皮肤完整，骶尾部、足跟等骨突处无红肿破溃' },
  { key: 'skin-pressure', group: '皮肤', label: '压疮风险/创面', text: '骨突处皮肤受压发红，已以减压垫保护、定时翻身，避免拖拽摩擦；已形成创面者按分期换药处理' },
  // 化验与营养
  { key: 'lab-electrolyte', group: '化验营养', label: '电解质紊乱', text: '复查电解质提示低钾（低钠）血症，已按医嘱补充电解质并安排复查' },
  { key: 'lab-nutrition', group: '化验营养', label: '低蛋白/营养不良', text: '总蛋白、白蛋白偏低，存在营养不良风险，加强营养支持，指导优质蛋白摄入' },
  { key: 'lab-glucose', group: '化验营养', label: '血糖偏高', text: '血糖偏高，监测血糖，控制饮食，必要时请内分泌科会诊' },
  { key: 'lab-anemia', group: '化验营养', label: '贫血', text: '血红蛋白偏低，提示贫血可能，加强营养支持，按医嘱纠正贫血并复查血常规' },
  { key: 'lab-bone', group: '化验营养', label: '骨质疏松/骨痛', text: '既往骨质疏松，腰背及肢体骨痛，注意防跌倒，按医嘱补钙及维生素 D，指导负重与肌力训练' },
  // 睡眠情绪
  { key: 'mood-normal', group: '睡眠情绪', label: '情绪睡眠平稳', text: '情绪平稳，夜间睡眠尚可' },
  { key: 'mood-anxiety', group: '睡眠情绪', label: '焦虑情绪', text: '患者间断焦虑、情绪不稳，已予心理疏导，鼓励家属陪伴，必要时请心理科会诊' },
  { key: 'mood-sleep', group: '睡眠情绪', label: '睡眠障碍', text: '夜间睡眠差、易醒，调整作息与环境，减少日间卧床，按医嘱助眠处理' },
  // 饮食
  { key: 'diet-normal', group: '饮食', label: '软食、进食可', text: '进食软食，进食量可，无明显呛咳' },
  { key: 'diet-soft', group: '饮食', label: '半流质', text: '予半流质饮食，少量多餐' },
  { key: 'diet-ng', group: '饮食', label: '留置胃管鼻饲', text: '留置胃管鼻饲，鼻饲后保持坐位 30 分钟，防止误吸' },
  // 神经
  { key: 'neuro-conscious', group: '神经', label: '意识清楚/嗜睡', text: '患者神志清楚，精神可，对答切题，遵嘱配合，无头痛、恶心呕吐，瞳孔等大等圆、对光反射灵敏' },
  { key: 'neuro-cog', group: '神经', label: '认知下降', text: '患者近记忆减退，注意力维持时间短，执行功能较差，训练中需反复提示，予结构化任务与正向强化，家属陪护到位' },
  { key: 'neuro-speech', group: '神经', label: '言语不清/失语', text: '患者言语欠清，表达费力，听理解尚可，继续言语训练与短句交流练习，鼓励家属耐心倾听、避免打断' },
  { key: 'neuro-tone', group: '神经', label: '肌张力增高', text: '患者患肢肌张力偏高，改良 Ashworth 分级未见加重，已行良肢位摆放与手法牵伸，注意预防关节挛缩' },
  // 骨关节
  { key: 'ortho-rom', group: '骨关节', label: '关节活动度改善', text: '患者患侧关节活动度较前增加，训练后无明显肿胀加重，继续关节松动与主动活动度训练，训练后冷疗' },
  { key: 'ortho-pain', group: '骨关节', label: '活动时疼痛', text: '患者负重活动时局部疼痛，VAS 评分较前下降，训练强度按耐受调整，疼痛明显时暂停并复查' },
  { key: 'ortho-swell', group: '骨关节', label: '肢体肿胀', text: '患者患肢轻度肿胀，皮温不高，已抬高患肢、局部冷疗，观察肿胀变化及末梢血运' },
  { key: 'ortho-weight', group: '骨关节', label: '负重与助行', text: '患者在助行器辅助下部分负重步行，步态较前平稳，负重进度遵手术医师意见，全程陪护防跌倒' },
  // 循环
  { key: 'circ-vital', group: '循环', label: '生命体征平稳', text: '患者生命体征平稳，心率、血压在目标范围，训练前后无异常波动' },
  { key: 'circ-chest', group: '循环', label: '胸闷心悸', text: '患者训练中出现轻度胸闷，休息数分钟缓解，已降低训练强度并监测心率血压，必要时复查心电图' },
  { key: 'circ-edema', group: '循环', label: '下肢水肿', text: '患者双下肢无明显水肿，末梢循环良好，继续气压治疗预防静脉血栓' },
  // 康复训练
  { key: 'train-tolerant', group: '康复训练', label: '训练耐受良好', text: '患者训练耐受良好，无头晕、气促、心悸等不适主诉，训练后疲劳程度可接受，按计划继续并逐步增加训练量' },
  { key: 'train-fatigue', group: '康复训练', label: '训练后疲劳', text: '患者训练后疲劳明显，休息后缓解，已缩短单次训练时长、增加间歇，注意监测训练后心率与血氧' },
  // 睡眠情绪补充
  { key: 'mood-low', group: '睡眠情绪', label: '情绪低落', text: '患者情绪偏低落，对康复信心不足，已行心理疏导与家庭支持，必要时请心理专科评估' },
  { key: 'mood-adherence', group: '睡眠情绪', label: '依从性欠佳', text: '患者训练依从性欠佳，已向患者及家属说明康复目标与训练要点，制定可执行的每日小目标并随访完成情况' },
  // 管路补充
  { key: 'urin-gastric', group: '泌尿', label: '留置胃管', text: '患者留置胃管，鼻饲喂养耐受良好，无腹胀、反流，每日口腔护理，定期评估吞咽功能以争取尽早拔管' },
  { key: 'skin-rash', group: '皮肤', label: '皮肤瘙痒/皮疹', text: '躯干及四肢散在红色皮疹伴瘙痒，已请皮肤科会诊，暂缓局部理疗，保持皮肤清洁干燥，避免搔抓' },
  { key: 'skin-edema', group: '皮肤', label: '下肢水肿/皮肤紧绷', text: '双下肢轻度凹陷性水肿，皮肤紧绷发亮，已抬高患肢并固定位置测量周径，注意皮肤完整性' },
  { key: 'skin-fungal', group: '皮肤', label: '趾间真菌感染', text: '趾间浸渍发白、脱屑，考虑真菌感染，已予抗真菌外用，保持局部干燥，避免共用毛巾鞋袜' },
  { key: 'train-orthostatic', group: '康复训练', label: '体位性低血压', text: '由卧到坐、由坐到站时出现头晕，卧立位收缩压下降 __ mmHg，已改为分步起床、缩短站立时间并监测血压' },
  { key: 'train-fall', group: '康复训练', label: '训练中失衡/跌倒', text: '训练中出现失衡，已加强保护并复评跌倒风险，训练改为监护下进行，强化平衡与下肢力量训练' },
  { key: 'train-progress', group: '康复训练', label: '训练量进阶', text: '患者当前训练量耐受良好，按每周约 10% 幅度递增，出现疲劳加重或心率恢复延迟则暂缓加量' }
];


const FOLLOW_UP_OPTIONS = ['出院后 2 周门诊复诊', '出院后 1 个月门诊复诊', '定期监测血压、血糖', '继续社区康复训练', '不适随诊'];

// G3 康复处方频次选项；单次时长（分钟）与执行治疗师为自由录入，不在此枚举
const FREQ_OPTIONS = ['qd（每日1次）', 'bid（每日2次）', 'qod（隔日1次）', '每周5次', '每周3次', '每周2次', '每周1次', '按需'];

/* 报告解读 · 本地指标字典（成人常用参考区间，仅供对照，最终以报告单标注与医生判断为准） */
const REPORT_LIBRARY = [
  // 血常规
  { key: 'wbc', names: ['白细胞计数', '白细胞', 'WBC'], unit: '10^9/L', low: 3.5, high: 9.5, cat: '血常规', note: '白细胞常与感染、炎症及免疫状态相关；明显升高或偏低都需结合症状与复查判断。' },
  { key: 'rbc', names: ['红细胞计数', '红细胞', 'RBC'], unit: '10^12/L', low: 3.8, high: 5.8, sexRange: { m: [4.3, 5.8], f: [3.8, 5.1] }, cat: '血常规', note: '红细胞反映携氧能力，需结合血红蛋白综合判断；参考区间存在性别差异，以报告单标注为准。' },
  { key: 'hgb', names: ['血红蛋白', '血色素', 'HGB', 'Hb'], unit: 'g/L', low: 115, high: 175, sexRange: { m: [130, 175], f: [115, 150] }, cat: '血常规', note: '血红蛋白偏低常提示贫血可能；明显偏低伴乏力、气促时应及时就诊查明原因；男女参考区间不同。' },
  { key: 'plt', names: ['血小板计数', '血小板', 'PLT'], unit: '10^9/L', low: 125, high: 350, cat: '血常规', note: '血小板与止血凝血相关；明显减少需警惕出血倾向，明显增多需复查随访。' },
  { key: 'hct', names: ['红细胞压积', '红细胞比容', 'HCT'], unit: 'L/L', low: 0.35, high: 0.50, sexRange: { m: [0.40, 0.50], f: [0.35, 0.45] }, cat: '血常规', note: '红细胞压积随红细胞与血液浓缩程度变化，需结合脱水、补液等情况综合看；男女参考区间不同。' },
  { key: 'neut', names: ['中性粒细胞比例', '中性粒细胞百分比', 'NEUT%', 'NEUT'], unit: '%', low: 40, high: 75, cat: '血常规', note: '中性粒细胞比例偏高常与细菌感染等相关，需结合体温、症状与其他指标。' },
  { key: 'lymph', names: ['淋巴细胞比例', '淋巴细胞百分比', 'LYMPH%', 'LYMPH'], unit: '%', low: 20, high: 50, cat: '血常规', note: '淋巴细胞比例变化可见于病毒感染或免疫状态，需结合白细胞总数综合判断。' },
  // 肝肾功能
  { key: 'alt', names: ['谷丙转氨酶', '丙氨酸氨基转移酶', 'ALT', 'GPT'], unit: 'U/L', low: 7, high: 40, cat: '肝肾功能', note: '谷丙转氨酶主要反映肝细胞损伤情况，升高需结合用药、饮酒及其他肝功指标复查。' },
  { key: 'ast', names: ['谷草转氨酶', '天门冬氨酸氨基转移酶', 'AST', 'GOT'], unit: 'U/L', low: 13, high: 35, cat: '肝肾功能', note: '谷草转氨酶可见于肝脏及心肌、肌肉等损伤，需结合其他指标与症状判断。' },
  { key: 'tbil', names: ['总胆红素', 'TBIL'], unit: 'μmol/L', low: 3.4, high: 20.5, cat: '肝肾功能', note: '总胆红素与胆红素代谢相关，升高伴皮肤巩膜发黄时应及时就诊。' },
  { key: 'alb', names: ['白蛋白', 'ALB'], unit: 'g/L', low: 40, high: 55, cat: '肝肾功能', note: '白蛋白反映营养与肝脏合成状态，持续偏低需关注营养摄入与蛋白丢失情况。' },
  { key: 'bun', names: ['尿素氮', '尿素', 'BUN'], unit: 'mmol/L', low: 2.6, high: 7.5, cat: '肝肾功能', note: '尿素氮受肾功能、饮水与蛋白摄入影响，需结合肌酐等指标综合判断。' },
  { key: 'cr', names: ['肌酐', '血肌酐', 'Cr', 'CREA'], unit: 'μmol/L', low: 41, high: 111, sexRange: { m: [53, 106], f: [41, 80] }, cat: '肝肾功能', note: '血肌酐是评估肾功能的常用指标，升高需复查并结合尿量、血压等情况；男女参考区间不同，以报告单标注为准。' },
  { key: 'ua', names: ['尿酸', 'UA'], unit: 'μmol/L', low: 155, high: 428, sexRange: { m: [208, 428], f: [155, 357] }, cat: '肝肾功能', note: '尿酸偏高与代谢及饮食相关，长期偏高需关注痛风与肾脏情况；男女参考区间不同。' },
  // 电解质
  { key: 'k', names: ['血钾', '钾', 'K', 'K+'], unit: 'mmol/L', low: 3.5, high: 5.3, cat: '电解质', note: '血钾参与肌肉与心脏节律，明显异常伴乏力、心悸时应尽快就医处理。' },
  { key: 'na', names: ['血钠', '钠', 'Na', 'Na+'], unit: 'mmol/L', low: 137, high: 147, cat: '电解质', note: '血钠与水盐平衡相关，明显异常需结合补液、进食与症状复查。' },
  { key: 'cl', names: ['血氯', '氯', 'Cl', 'Cl-'], unit: 'mmol/L', low: 99, high: 110, cat: '电解质', note: '血氯常与血钠、酸碱平衡一起判断，单独轻度偏离意义有限。' },
  { key: 'ca', names: ['血钙', '总钙', 'Ca', 'Ca2+'], unit: 'mmol/L', low: 2.11, high: 2.52, cat: '电解质', note: '血钙与骨骼、肌肉神经兴奋性相关，明显异常需复查并结合维生素D、甲状旁腺等情况。' },
  // 血糖血脂
  { key: 'glu', names: ['空腹血糖', '血糖', 'GLU', 'GLU·'], unit: 'mmol/L', low: 3.9, high: 6.1, cat: '血糖血脂', note: '空腹血糖偏高需结合糖化血红蛋白与复查判断；有糖尿病史者按医嘱监测，勿自行调药。' },
  { key: 'hba1c', names: ['糖化血红蛋白', 'HbA1c', 'A1C'], unit: '%', low: 4.0, high: 6.0, cat: '血糖血脂', note: '糖化血红蛋白反映近 2–3 个月平均血糖水平，具体控制目标需由医生按病情制定。' },
  { key: 'tc', names: ['总胆固醇', 'TC', 'CHO'], unit: 'mmol/L', low: 0, high: 5.2, cat: '血糖血脂', note: '总胆固醇偏高属于血脂异常之一，需结合低密度脂蛋白与心血管风险综合评估。' },
  { key: 'tg', names: ['甘油三酯', 'TG'], unit: 'mmol/L', low: 0, high: 1.7, cat: '血糖血脂', note: '甘油三酯受近期饮食影响较大，明显升高需清淡饮食后复查并就医评估。' },
  { key: 'ldl', names: ['低密度脂蛋白胆固醇', '低密度脂蛋白', 'LDL-C', 'LDL'], unit: 'mmol/L', low: 0, high: 3.4, cat: '血糖血脂', note: '低密度脂蛋白与动脉粥样硬化风险相关，合并高血压、糖尿病、卒中史者目标值需由医生个体化制定。' },
  { key: 'hdl', names: ['高密度脂蛋白胆固醇', '高密度脂蛋白', 'HDL-C', 'HDL'], unit: 'mmol/L', low: 1.0, high: 2.0, cat: '血糖血脂', note: '高密度脂蛋白常被称为“好胆固醇”，偏低可通过规律运动、戒烟等生活方式改善。' },
  // 炎症与凝血
  { key: 'crp', names: ['C反应蛋白', 'CRP', 'C 反应蛋白'], unit: 'mg/L', low: 0, high: 10, cat: '炎症与凝血', note: 'C反应蛋白反映炎症活动程度，升高需结合感染、损伤等病因判断，不能单独定性。' },
  { key: 'esr', names: ['血沉', '红细胞沉降率', 'ESR'], unit: 'mm/h', low: 0, high: 20, cat: '炎症与凝血', note: '血沉是非特异性炎症指标，增快需结合症状与其他检查复查随访。' },
  { key: 'pt', names: ['凝血酶原时间', 'PT'], unit: 's', low: 11, high: 13.5, cat: '炎症与凝血', note: '凝血酶原时间反映外源性凝血途径，服用抗凝药者需按医嘱监测。' },
  { key: 'aptt', names: ['活化部分凝血活酶时间', 'APTT'], unit: 's', low: 28, high: 40, cat: '炎症与凝血', note: '活化部分凝血活酶时间反映内源性凝血途径，明显异常或有出血倾向应及时就诊。' },
  { key: 'inr', names: ['国际标准化比值', 'INR'], unit: '', low: 0.8, high: 1.2, cat: '炎症与凝血', note: 'INR 多用于抗凝治疗监测，治疗目标范围因人而异，务必按医嘱复查，勿自行调整抗凝药。' },
  // —— 心肌损伤与心功能（心脏康复 / 围手术期必查）——
  { key: 'ctni', names: ['肌钙蛋白I', '肌钙蛋白T', '肌钙蛋白', '超敏肌钙蛋白', 'hs-cTnI', 'hs-cTnT', 'cTnI', 'cTnT', 'TNI', 'TNT'], unit: 'ng/mL', low: 0, high: 0.04, cat: '心肌与心功能', note: '肌钙蛋白是心肌损伤的标志物，升高需结合胸痛症状、心电图与动态变化判断，不能仅凭一次结果定性。' },
  { key: 'ck', names: ['肌酸激酶', 'CK', 'CPK'], unit: 'U/L', low: 40, high: 200, sexRange: { m: [40, 200], f: [25, 170] }, cat: '心肌与心功能', note: '肌酸激酶来自骨骼肌与心肌，剧烈运动、肌注、肌肉损伤均可升高；康复训练强度评估时需结合训练史判断。' },
  { key: 'ckmb', names: ['肌酸激酶同工酶', 'CK-MB', 'CKMB'], unit: 'U/L', low: 0, high: 25, cat: '心肌与心功能', note: 'CK-MB 主要反映心肌损伤，需与肌钙蛋白联合判读；骨骼肌损伤时也可轻度升高。' },
  { key: 'bnp', names: ['B型钠尿肽', '脑钠肽', 'BNP', 'NT-proBNP', 'N末端脑钠肽前体'], unit: 'pg/mL', low: 0, high: 125, cat: '心肌与心功能', note: 'BNP/NT-proBNP 升高提示心功能不全可能，是心脏康复运动风险分层的重要参考，具体阈值需结合年龄与肾功能。' },
  { key: 'myo', names: ['肌红蛋白', 'MYO'], unit: 'ng/mL', low: 0, high: 70, cat: '心肌与心功能', note: '肌红蛋白升高出现早但特异性低，剧烈运动或肌肉损伤后也可明显升高。' },
  { key: 'hcy', names: ['同型半胱氨酸', 'HCY'], unit: 'μmol/L', low: 5, high: 15, cat: '心肌与心功能', note: '同型半胱氨酸升高与脑血管病风险相关，可通过补充叶酸、维生素 B12 等方式干预，需遵医嘱。' },

  // —— 动脉血气（肺康复 / 重症康复必查）——
  { key: 'ph', names: ['酸碱度', 'pH', 'PH值'], unit: '', low: 7.35, high: 7.45, cat: '动脉血气', note: 'pH 反映酸碱状态，需与 PaCO₂、HCO₃⁻ 联合判读；异常提示呼吸性或代谢性酸碱失衡，需结合临床处理。' },
  { key: 'pao2', names: ['动脉血氧分压', '氧分压', 'PaO2', 'PO2'], unit: 'mmHg', low: 80, high: 100, cat: '动脉血气', note: 'PaO₂ 反映氧合情况，低于 60 mmHg 属呼吸衰竭范畴；肺康复训练前后监测有助于评估运动性低氧风险。' },
  { key: 'paco2', names: ['动脉血二氧化碳分压', '二氧化碳分压', 'PaCO2', 'PCO2'], unit: 'mmHg', low: 35, high: 45, cat: '动脉血气', note: 'PaCO₂ 升高提示通气不足，慢阻肺患者可长期处于代偿性升高状态，需结合基础值与症状判断。' },
  { key: 'hco3', names: ['碳酸氢根', 'HCO3-', 'HCO3', '实际碳酸氢盐'], unit: 'mmol/L', low: 22, high: 27, cat: '动脉血气', note: '碳酸氢根反映代谢性酸碱分量，降低见于代谢性酸中毒，升高见于代谢性碱中毒或代偿。' },
  { key: 'sao2', names: ['动脉血氧饱和度', '血氧饱和度', 'SaO2', 'SO2'], unit: '%', low: 95, high: 98, cat: '动脉血气', note: 'SaO₂ 反映血红蛋白携氧饱和度；康复训练中出现明显下降应降低强度并评估氧疗需求。' },
  { key: 'lac', names: ['乳酸', '血乳酸', 'Lac'], unit: 'mmol/L', low: 0.5, high: 2.2, cat: '动脉血气', note: '乳酸升高提示组织灌注不足或代谢应激；运动后一过性升高常见，持续升高需警惕。' },
  { key: 'be', names: ['碱剩余', 'BE', '碱超'], unit: 'mmol/L', low: -3, high: 3, cat: '动脉血气', note: '碱剩余反映代谢性酸碱偏移，负值提示代谢性酸中毒，正值提示代谢性碱中毒。' },

  // —— 甲状腺功能（肌无力 / 乏力鉴别常用）——
  { key: 'tsh', names: ['促甲状腺激素', 'TSH'], unit: 'mIU/L', low: 0.27, high: 4.2, cat: '甲状腺功能', note: 'TSH 是甲状腺功能筛查的首选指标，异常需结合 FT3、FT4 判读；甲减可致乏力、肌痛，影响康复训练耐受。' },
  { key: 'ft3', names: ['游离三碘甲状腺原氨酸', '游离T3', 'FT3'], unit: 'pmol/L', low: 3.1, high: 6.8, cat: '甲状腺功能', note: 'FT3 反映甲状腺激素活性水平，需与 TSH、FT4 联合判读。' },
  { key: 'ft4', names: ['游离甲状腺素', '游离T4', 'FT4'], unit: 'pmol/L', low: 12, high: 22, cat: '甲状腺功能', note: 'FT4 反映甲状腺分泌功能，甲亢时升高、甲减时降低，需结合 TSH 判读。' },

  // —— 营养与代谢（老年康复 / 压疮 / 肌少症评估）——
  { key: 'palb', names: ['前白蛋白', 'PA', 'PAB'], unit: 'mg/L', low: 200, high: 400, cat: '营养与代谢', note: '前白蛋白半衰期短，能较早反映营养状况变化，偏低提示近期摄入不足或消耗增加。' },
  { key: 'tp', names: ['总蛋白', 'TP'], unit: 'g/L', low: 65, high: 85, cat: '营养与代谢', note: '总蛋白由白蛋白与球蛋白构成，需结合白蛋白、球蛋白比例判断营养与免疫状态。' },
  { key: 'vitd', names: ['25羟维生素D', '维生素D', '25-OH-VD', 'VD'], unit: 'ng/mL', low: 30, high: 100, cat: '营养与代谢', note: '维生素 D 不足与肌力下降、骨量减少、跌倒风险增加相关，补充剂量需遵医嘱，避免过量。' },
  { key: 'b12', names: ['维生素B12', 'VB12', 'B12'], unit: 'pg/mL', low: 200, high: 900, cat: '营养与代谢', note: '维生素 B12 缺乏可致周围神经损害与深感觉性共济失调，长期素食、胃部手术者需重点筛查。' },
  { key: 'folate', names: ['叶酸', 'FA'], unit: 'ng/mL', low: 3.1, high: 20, cat: '营养与代谢', note: '叶酸缺乏与贫血、同型半胱氨酸升高相关，孕期及卒中二级预防人群常需评估。' },
  { key: 'ferritin', names: ['铁蛋白', 'SF'], unit: 'ng/mL', low: 30, high: 400, sexRange: { m: [30, 400], f: [13, 150] }, cat: '营养与代谢', note: '铁蛋白反映体内铁储备，降低提示缺铁；但它是急性期反应蛋白，炎症时也可升高，需结合 CRP 判读。' },
  { key: 'fe', names: ['血清铁', 'SI', 'Fe'], unit: 'μmol/L', low: 11, high: 30, sexRange: { m: [11, 30], f: [9, 27] }, cat: '营养与代谢', note: '血清铁受进食与昼夜波动影响，需与铁蛋白、总铁结合力联合判断缺铁情况。' },

  // —— 凝血与感染补充（术后 / 卧床 / 压疮评估）——
  { key: 'ddimer', names: ['D-二聚体', 'D二聚体', 'D-Dimer', 'DD'], unit: 'mg/L FEU', low: 0, high: 0.55, cat: '凝血与感染', note: 'D-二聚体升高提示纤溶活跃，卧床、术后、感染均可升高；阴性对排除静脉血栓栓塞有较高价值，阳性需结合影像学。' },
  { key: 'fib', names: ['纤维蛋白原', 'FIB', 'Fbg'], unit: 'g/L', low: 2, high: 4, cat: '凝血与感染', note: '纤维蛋白原升高见于炎症、创伤与高凝状态，降低需警惕出血风险。' },
  { key: 'pct', names: ['降钙素原', 'PCT'], unit: 'ng/mL', low: 0, high: 0.05, cat: '凝血与感染', note: '降钙素原升高多提示细菌感染，可辅助判断感染严重程度与抗感染疗效，需结合临床。' },
  { key: 'il6', names: ['白介素6', '白细胞介素6', 'IL-6'], unit: 'pg/mL', low: 0, high: 7, cat: '凝血与感染', note: 'IL-6 是炎症反应的早期指标，升高见于感染、创伤与剧烈运动后，单次结果意义有限。' },

  // —— 肝肾功能补充 ——
  { key: 'ggt', names: ['γ-谷氨酰转肽酶', '谷氨酰转肽酶', 'GGT', 'r-GT'], unit: 'U/L', low: 10, high: 60, sexRange: { m: [10, 60], f: [7, 45] }, cat: '肝肾功能', note: 'GGT 升高见于胆道疾病、脂肪肝与酒精摄入，需结合 ALP、胆红素判读。' },
  { key: 'alp', names: ['碱性磷酸酶', 'ALP', 'AKP'], unit: 'U/L', low: 45, high: 125, cat: '肝肾功能', note: 'ALP 升高可见于胆道疾病，也可能来自骨代谢活跃（骨折愈合期、骨转移），需结合来源判断。' },
  { key: 'ldh', names: ['乳酸脱氢酶', 'LDH'], unit: 'U/L', low: 120, high: 250, cat: '肝肾功能', note: '乳酸脱氢酶广泛存在于心肌、骨骼肌、肝脏与红细胞，升高缺乏特异性，需结合其他指标定位。' },
  { key: 'egfr', names: ['估算肾小球滤过率', 'eGFR', 'GFR'], unit: 'mL/min/1.73m²', low: 90, high: 120, cat: '肝肾功能', note: 'eGFR 反映肾功能，低于 60 持续 3 个月以上提示慢性肾脏病；肾功能不全影响药物剂量与运动耐量。' },
  { key: 'cysc', names: ['胱抑素C', 'CysC', 'Cys-C'], unit: 'mg/L', low: 0.6, high: 1.0, cat: '肝肾功能', note: '胱抑素 C 较肌酐更少受肌肉量影响，适合肌少症或截肢患者的肾功能评估。' },

  // —— 电解质补充 ——
  { key: 'p', names: ['血磷', '无机磷', 'P'], unit: 'mmol/L', low: 0.81, high: 1.45, cat: '电解质', note: '血磷与骨代谢、能量代谢相关，长期卧床、营养不良与酒精依赖者易偏低。' },
  { key: 'mg', names: ['血镁', '镁', 'Mg'], unit: 'mmol/L', low: 0.75, high: 1.02, cat: '电解质', note: '低镁可致肌无力、抽搐与心律失常，常与低钾并存，补钾效果不佳时需考虑补镁。' },

  // —— 血常规补充 ——
  { key: 'mcv', names: ['平均红细胞体积', 'MCV'], unit: 'fL', low: 82, high: 100, cat: '血常规', note: 'MCV 用于贫血形态学分类，升高见于巨幼细胞性贫血，降低见于缺铁性贫血。' },
  { key: 'mch', names: ['平均红细胞血红蛋白量', 'MCH'], unit: 'pg', low: 27, high: 34, cat: '血常规', note: 'MCH 降低提示低色素性贫血，常与缺铁相关。' },
  { key: 'rdw', names: ['红细胞分布宽度', 'RDW'], unit: '%', low: 11.5, high: 14.5, cat: '血常规', note: 'RDW 升高提示红细胞大小不均，缺铁性贫血早期即可出现，也见于营养性混合性贫血。' },

  // —— 血糖与尿常规补充 ——
  { key: 'glu2h', names: ['餐后2小时血糖', '餐后两小时血糖', '2hPG', 'PBG'], unit: 'mmol/L', low: 3.9, high: 7.8, cat: '血糖血脂', note: '餐后 2 小时血糖反映糖负荷后的调节能力，是糖尿病诊断与疗效评估的常用指标。' },
  { key: 'upro', names: ['尿蛋白定量', '24小时尿蛋白', '尿蛋白'], unit: 'g/24h', low: 0, high: 0.15, cat: '尿常规', note: '尿蛋白定量升高提示肾小球滤过屏障受损，需结合血压、血糖与肾功能评估。' },
  { key: 'uwbc', names: ['尿白细胞', '尿WBC'], unit: '/HPF', low: 0, high: 5, cat: '尿常规', note: '尿白细胞增多提示尿路感染可能，留置尿管或间歇导尿患者需结合尿培养与症状判断。' },
  { key: 'urbc', names: ['尿红细胞', '尿RBC'], unit: '/HPF', low: 0, high: 3, cat: '尿常规', note: '尿红细胞增多需区分感染、结石与肾小球来源，建议复查并结合泌尿系超声。' },
  // —— 骨代谢与骨质疏松（骨折术后 / 长期卧床）——
  { key: 'pth', names: ['甲状旁腺激素', '全段甲状旁腺激素', 'PTH', 'iPTH'], unit: 'pg/mL', low: 15, high: 65, cat: '骨代谢', note: 'PTH 调节钙磷代谢；升高见于甲状旁腺功能亢进、慢性肾脏病与维生素 D 不足，降低见于甲状旁腺功能减退，需结合血钙、血磷与 25-羟维生素 D 判读。' },
  { key: 'bctx', names: ['β-胶原特殊序列', 'β-CTX', 'B-CTX', 'CTX'], unit: 'ng/L', low: 0, high: 600, cat: '骨代谢', note: 'β-CTX 反映骨吸收活跃程度，绝经后女性与长期卧床患者常升高；抗骨质疏松治疗前后对比更有意义，需空腹晨起采血并固定检测时间。' },
  { key: 'pinp', names: ['I型胶原氨基端前肽', '总I型胶原氨基端延长肽', 'PINP', 'P1NP'], unit: 'ng/mL', low: 15, high: 80, cat: '骨代谢', note: 'PINP 反映骨形成活跃程度，与 β-CTX 联合用于评估骨转换状态与抗骨质疏松治疗反应。' },
  { key: 'tpoab', names: ['甲状腺过氧化物酶抗体', 'TPOAb', '抗甲状腺过氧化物酶抗体', 'TgAb', '甲状腺球蛋白抗体'], unit: 'IU/mL', low: 0, high: 34, cat: '甲状腺功能', note: '甲状腺自身抗体升高提示桥本甲状腺炎等自身免疫性甲状腺病，可解释乏力、肌痛与运动耐受下降，需结合 TSH 判读。' },

  // —— 风湿与免疫（关节肿痛鉴别）——
  { key: 'rf', names: ['类风湿因子', 'RF'], unit: 'IU/mL', low: 0, high: 20, cat: '风湿免疫', note: '类风湿因子升高可见于类风湿关节炎，也可见于慢性感染、老年人；阴性不能排除类风湿关节炎，需结合抗 CCP 抗体与临床。' },
  { key: 'ccp', names: ['抗环瓜氨酸肽抗体', '抗CCP抗体', 'CCP', 'ACPA'], unit: 'U/mL', low: 0, high: 17, cat: '风湿免疫', note: '抗 CCP 抗体对类风湿关节炎特异性较高，阳性提示侵蚀性关节病变风险增加，需尽早由风湿免疫科评估。' },
  { key: 'hlab27', names: ['HLA-B27', 'B27'], unit: '', low: 0, high: 0, cat: '风湿免疫', note: 'HLA-B27 阳性与强直性脊柱炎相关，但健康人群也可阳性；需结合炎性腰背痛、骶髂关节影像综合判断。' },

  // —— 糖代谢补充（糖尿病足 / 心脏康复危险因素）——
  { key: 'ga', names: ['糖化白蛋白', 'GA'], unit: '%', low: 11, high: 17, cat: '血糖血脂', note: '糖化白蛋白反映近 2–3 周平均血糖，适合评估近期血糖调整效果；贫血、肾病等影响白蛋白代谢时会失真。' },
  { key: 'ins', names: ['空腹胰岛素', '胰岛素', 'INS'], unit: 'mIU/L', low: 2.6, high: 24.9, cat: '血糖血脂', note: '空腹胰岛素结合血糖可估算胰岛素抵抗程度；明显升高伴血糖正常提示胰岛素抵抗，需结合体重与生活方式干预。' },
  { key: 'cpep', names: ['C肽', 'C-肽', 'CP'], unit: 'ng/mL', low: 1.1, high: 4.4, cat: '血糖血脂', note: 'C 肽反映自身胰岛素分泌能力，不受外源胰岛素干扰；糖尿病分型与胰岛素治疗决策时常用。' },

  // —— 尿液补充（泌尿系感染 / 导尿管理）——
  { key: 'uglu', names: ['尿糖', '尿葡萄糖', 'GLU(尿)'], unit: '', low: 0, high: 0, cat: '尿常规', note: '尿糖阳性常见于血糖升高，也可见于肾糖阈降低；需结合血糖与糖化指标判断，不能单独作为糖尿病诊断依据。' },
  { key: 'uket', names: ['尿酮体', '酮体', 'KET'], unit: '', low: 0, high: 0, cat: '尿常规', note: '尿酮体阳性见于饥饿、剧烈运动、发热与糖尿病酮症；糖尿病患者出现阳性伴血糖明显升高需及时就医。' },
  { key: 'usg', names: ['尿比重', 'SG'], unit: '', low: 1.003, high: 1.030, cat: '尿常规', note: '尿比重反映尿液浓缩稀释能力；长期卧床、饮水不足或留置尿管患者常偏高，需结合出入量评估水化状态。' },

  // —— 凝血与消化道补充 ——
  { key: 'fdp', names: ['纤维蛋白降解产物', 'FDP'], unit: 'μg/mL', low: 0, high: 5, cat: '凝血与感染', note: 'FDP 升高提示纤溶系统激活，与 D-二聚体联合判读有助于评估血栓与出血风险。' },
  { key: 'at3', names: ['抗凝血酶Ⅲ', '抗凝血酶III', 'AT-III', 'AT3'], unit: '%', low: 80, high: 120, cat: '凝血与感染', note: '抗凝血酶Ⅲ降低提示高凝状态或消耗性降低，使用肝素类抗凝药时需关注其水平。' },
  { key: 'fobt', names: ['便隐血', '粪便隐血', '潜血', 'OB'], unit: '', low: 0, high: 0, cat: '尿常规', note: '便隐血阳性需排查消化道出血，长期服用抗血小板或抗凝药物者应定期筛查，阳性时复查并转消化科评估。' }
];

const INITIAL_PATIENTS = [
  {
    id: 'p1',
    name: '陈国安', gender: '男', age: 62, bed: '12-3', mrn: '2026-0417', dept: '康复医学科',
    status: '住院', admitDate: '2026-10-28', diagShort: '脑梗死恢复期 · 右侧偏瘫', side: '右',
    phone: '138****6721',
    record: {
      chief: '右侧肢体活动不利伴言语欠清 46 天。',
      present: '患者 46 天前突发右侧肢体无力，伴言语含糊，于外院查头颅 CT 提示左侧基底节区脑梗死，予溶栓及二级预防治疗，病情稳定后转入我科。现右侧肢体活动不利，可扶站，不能独立行走，右上肢抬举困难，手指抓握无力，言语欠清但可交流，饮水偶有呛咳，纳眠可，二便正常。',
      past: '高血压病史 12 年，最高 180/105 mmHg，长期口服苯磺酸氨氯地平 5 mg qd，血压控制一般；2 型糖尿病 6 年，二甲双胍 0.5 g bid。否认冠心病、房颤史。',
      personal: '吸烟 30 年，约 20 支/日，已戒 2 月；偶饮酒。退休前从事会计工作。',
      family: '父亲有高血压、脑卒中史。',
      allergy: '否认药物及食物过敏史。',
      tcm: {
        look: '神清，面色少华，形体适中，右侧肢体活动不利',
        tongueBody: '舌暗红，边有瘀斑',
        tongueCoating: '苔薄白腻',
        pulse: '脉弦滑',
        hearing: '语声欠清，无特殊气味',
        ask: '无恶寒发热，汗出正常，纳可，眠一般，二便调',
        pattern: '气虚血瘀，痰阻经络'
      },
      vitals: { t: '36.5', p: '78', r: '18', bp: '138/86', spo2: '97' },
      exam: '神志清，精神可，言语欠清，查体合作。双肺呼吸音清，未闻及干湿性啰音。心率 78 次/分，律齐，各瓣膜听诊区未闻及病理性杂音。腹软，无压痛。双下肢无水肿。',
      neuro: '右侧鼻唇沟变浅，伸舌右偏。右上肢近端肌力 2 级、远端 2 级，右下肢近端 3 级、远端 3 级；右侧肢体肌张力改良 Ashworth 肘屈肌 1+ 级、膝伸肌 1 级。右侧肢体浅感觉减退。右侧巴宾斯基征阳性。Brunnstrom 分期：上肢Ⅲ期、手Ⅱ期、下肢Ⅲ期。坐位平衡 2 级，不能独立站立。',
      diagnoses: ['脑梗死恢复期', '右侧偏瘫', '高血压病 2 级（很高危）', '2 型糖尿病'],
      problems: ['右侧肢体运动功能障碍（Brunnstrom Ⅲ 期）', '日常生活活动能力中度依赖（Barthel 45 分）', '平衡功能下降，跌倒风险高（Berg 18 分）', '吞咽功能可疑异常（洼田饮水试验 3 级）'],
      goalsShort: '2 周内：Barthel 指数由 45 分提高至 55 分；Berg 平衡由 18 分提高至 26 分；可在监护下完成床椅转移。',
      goalsLong: '4 周内：Barthel 指数提高至 70 分；Berg 平衡≥36 分；可在助行器辅助下独立步行 20 m；洼田饮水试验改善至 2 级。',
      plan: 'PT：偏瘫肢体综合训练、坐站转移及平衡训练 30 min qd；OT：上肢及手功能作业训练、ADL 训练 30 min qd；ST：吞咽功能训练 20 min qd；物理因子：神经肌肉电刺激（右上肢）20 min qd；中医：针刺（手足阳明经为主）、推拿各 1 次/日。'
    },
    assessments: [
      {
        date: '2026-11-04',
        mmt: { '肩前屈': [2, 2], '肘屈曲': [2, 2], '腕背伸': [2, 1], '髋屈曲': [3, 3], '膝伸展': [3, 3], '踝背屈': [3, 2] },
        mas: { '肘屈肌': ['1+', '1+'], '腕屈肌': ['1', '1'], '膝伸肌': ['1', '1'], '踝跖屈肌': ['1', '1'] },
        brunnstrom: { upper: 'Ⅲ', hand: 'Ⅱ', lower: 'Ⅲ' },
        barthel: { feeding: 5, bathing: 0, grooming: 0, dressing: 5, bowel: 10, bladder: 10, toilet: 5, transfer: 5, walking: 0, stairs: 0 },
        berg: [2, 2, 3, 2, 1, 1, 1, 1, 1, 1, 1, 0, 1, 0],
        mmse: { orientTime: 4, orientPlace: 4, memory: 2, attention: 3, recall: 1, language: 6 },
        kouda: 3, holden: 1, vas: 3,
      },
      {
        date: '2026-11-11',
        mmt: { '肩前屈': [3, 3], '肘屈曲': [3, 2], '腕背伸': [2, 2], '髋屈曲': [4, 3], '膝伸展': [4, 3], '踝背屈': [3, 3] },
        mas: { '肘屈肌': ['1+', '1+'], '腕屈肌': ['1', '1'], '膝伸肌': ['1', '1'], '踝跖屈肌': ['1', '1'] },
        brunnstrom: { upper: 'Ⅳ', hand: 'Ⅲ', lower: 'Ⅳ' },
        barthel: { feeding: 5, bathing: 0, grooming: 5, dressing: 5, bowel: 10, bladder: 10, toilet: 5, transfer: 10, walking: 5, stairs: 0 },
        berg: [3, 3, 4, 3, 3, 2, 2, 2, 2, 2, 2, 1, 1, 0],
        mmse: { orientTime: 5, orientPlace: 4, memory: 3, attention: 4, recall: 2, language: 7 },
        kouda: 3, holden: 2, vas: 2,
      }
    ],
    notes: [
      { id: 'n1', date: '2026-11-05', author: '王医师', text: '患者神志清，精神可，言语欠清，右侧肢体偏瘫，患肢肌力较入院提升，肘关节肌张力 1+ 级，可自主翻身，床椅转移需中等帮助，饮食二便正常，继续偏瘫肢体综合训练及吞咽功能训练。' },
      { id: 'n2', date: '2026-11-08', author: '王医师', text: '患者精神可，右上肢可抬至肩平，手指可集团抓握，右下肢站立负重时间延长，坐位平衡 3 级，Berg 评分较前提高，训练耐受良好，继续平衡及手功能训练，注意防跌倒。' }
    ],
    discharge: {
      date: '', summary: '', advice: [], followUp: '出院后 2 周门诊复诊',
      templateKey: '', checked: []
    }
  },
  {
    id: 'p2',
    name: '王秀兰', gender: '女', age: 68, bed: '08-2', mrn: '2026-0433', dept: '康复医学科',
    status: '住院', admitDate: '2026-11-03', diagShort: '腰椎间盘突出症（L4/5）', side: '左',
    phone: '139****3182',
    record: {
      chief: '腰痛伴左下肢放射痛 3 月，加重 1 周。',
      present: '患者 3 月前无明显诱因出现腰部酸痛，伴左下肢后外侧放射痛至小腿外侧，久坐、弯腰及咳嗽时加重，平卧休息后稍缓解。1 周前因搬重物症状加重，行走约 200 m 即需休息。曾于门诊行牵引、理疗，效果欠佳。纳眠一般，二便正常。',
      past: '否认高血压、糖尿病史。10 年前行阑尾切除术。',
      personal: '退休教师，久站久坐较多，缺乏规律锻炼。',
      family: '否认家族遗传病史。',
      allergy: '青霉素过敏（皮试阳性）。',
      tcm: {
        look: '神清，面色可，腰椎活动受限，步态缓慢',
        tongueBody: '舌淡红，边有齿痕',
        tongueCoating: '苔白',
        pulse: '脉沉细',
        hearing: '语声清晰，无特殊气味',
        ask: '无恶寒发热，汗出正常，纳可，眠可，二便调',
        pattern: '肝肾亏虚，风寒湿痹'
      },
      vitals: { t: '36.4', p: '76', r: '18', bp: '126/78', spo2: '98' },
      exam: '神志清，精神可。腰椎生理曲度变直，L4/5 棘突旁压痛（+），左侧直腿抬高试验 40°（+），加强试验（+），左侧跟腱反射减弱，左足外侧皮肤感觉减退。双下肢肌力 4 级，病理征未引出。',
      neuro: '左下肢肌力：髂腰肌 4 级、股四头肌 4 级、胫前肌 4 级、踇背伸肌 4 级；左小腿外侧感觉减退。',
      diagnoses: ['腰椎间盘突出症（L4/5）', '左侧坐骨神经痛', '腰背肌筋膜炎'],
      problems: ['腰痛伴左下肢放射痛（VAS 4 分）', '腰椎活动度受限', '腰背肌力及核心稳定性不足', '步行耐力下降'],
      goalsShort: '2 周内：VAS 疼痛评分由 4 分降至 2 分以下；腰椎前屈活动度增加 10°；可连续步行 500 m。',
      goalsLong: '4 周内：疼痛基本缓解；腰背肌力 5 级；掌握五点支撑、小燕飞家庭训练方法，恢复日常生活。',
      plan: '腰椎牵引 20 min qd；中频电疗、蜡疗各 1 次/日；推拿松解腰臀部软组织；核心稳定及腰背肌训练 30 min qd；健康宣教：避免弯腰负重。'
    },
    assessments: [
      {
        date: '2026-11-04',
        mmt: { '肩前屈': [5, 5], '肘屈曲': [5, 5], '腕背伸': [5, 5], '髋屈曲': [4, 4], '膝伸展': [4, 4], '踝背屈': [4, 4] },
        mas: { '肘屈肌': ['0', '0'], '腕屈肌': ['0', '0'], '膝伸肌': ['0', '0'], '踝跖屈肌': ['0', '0'] },
        brunnstrom: { upper: 'Ⅵ', hand: 'Ⅵ', lower: 'Ⅵ' },
        barthel: { feeding: 10, bathing: 5, grooming: 5, dressing: 10, bowel: 10, bladder: 10, toilet: 10, transfer: 15, walking: 10, stairs: 5 },
        berg: [4, 4, 4, 4, 4, 3, 3, 4, 3, 4, 3, 3, 3, 2],
        mmse: { orientTime: 5, orientPlace: 5, memory: 3, attention: 5, recall: 3, language: 8 },
        kouda: 1, holden: 4, vas: 6,
      },
      {
        date: '2026-11-10',
        mmt: { '肩前屈': [5, 5], '肘屈曲': [5, 5], '腕背伸': [5, 5], '髋屈曲': [4, 4], '膝伸展': [4, 4], '踝背屈': [4, 4] },
        mas: { '肘屈肌': ['0', '0'], '腕屈肌': ['0', '0'], '膝伸肌': ['0', '0'], '踝跖屈肌': ['0', '0'] },
        brunnstrom: { upper: 'Ⅵ', hand: 'Ⅵ', lower: 'Ⅵ' },
        barthel: { feeding: 10, bathing: 5, grooming: 5, dressing: 10, bowel: 10, bladder: 10, toilet: 10, transfer: 15, walking: 15, stairs: 5 },
        berg: [4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 3, 4, 3, 3],
        mmse: { orientTime: 5, orientPlace: 5, memory: 3, attention: 5, recall: 3, language: 8 },
        kouda: 1, holden: 4, vas: 4,
      }
    ],
    notes: [
      { id: 'n3', date: '2026-11-06', author: '李医师', text: '患者腰痛伴左下肢放射痛较前减轻，腰椎活动改善，直腿抬高试验左 60°，继续腰椎牵引、推拿及核心稳定训练。' }
    ],
    discharge: { date: '', summary: '', advice: [], followUp: '出院后 2 周门诊复诊', templateKey: '', checked: [] }
  },
  {
    id: 'p3',
    name: '李国强', gender: '男', age: 55, bed: '15-1', mrn: '2026-0441', dept: '康复医学科',
    status: '住院', admitDate: '2026-11-06', diagShort: '右膝全膝关节置换术后', side: '右',
    phone: '136****9045',
    record: {
      chief: '右膝全膝关节置换术后 12 天，右膝关节活动受限。',
      present: '患者因右膝重度骨性关节炎于 12 天前行右侧全膝关节置换术，术后切口愈合良好，无红肿渗液。现右膝关节屈曲约 90°、伸直 -5°，行走需助行器辅助，负重时膝周酸胀，VAS 3 分。纳眠可，二便正常。',
      past: '右膝骨性关节炎 8 年；高血压病史 5 年，口服缬沙坦 80 mg qd，血压控制可。',
      personal: '否认吸烟饮酒史。',
      family: '无特殊。',
      allergy: '否认药物过敏史。',
      vitals: { t: '36.6', p: '80', r: '18', bp: '132/80', spo2: '98' },
      exam: '右膝切口愈合良好，无红肿、皮温正常，髌周轻度肿胀，浮髌试验（-）。右膝主动屈曲 90°、被动 100°，伸直 -5°；右股四头肌肌力 4 级，腘绳肌 4 级。右下肢无明显深静脉血栓表现。',
      neuro: '双下肢感觉正常，病理征未引出。',
      diagnoses: ['右膝全膝关节置换术后', '右膝骨性关节炎', '高血压病 1 级'],
      problems: ['右膝关节活动度受限（屈 90°/伸 -5°）', '右股四头肌肌力下降（4 级）', '步态异常，需助行器辅助', '膝周疼痛（VAS 3 分）'],
      goalsShort: '2 周内：右膝主动屈曲≥110°、伸直 0°；股四头肌肌力 4+ 级；可在助行器辅助下独立步行 100 m。',
      goalsLong: '4 周内：右膝屈曲≥120°；肌力 5 级；弃助行器独立步行，上下楼梯需单手扶持。',
      plan: '关节松动术（髌骨松动、胫股关节前后向滑动）15 min qd；股四头肌等长/等张训练、直腿抬高训练；步态训练 20 min qd；冷疗 15 min bid；ROM 训练后测量记录。'
    },
    assessments: [
      {
        date: '2026-11-07',
        mmt: { '肩前屈': [5, 5], '肘屈曲': [5, 5], '腕背伸': [5, 5], '髋屈曲': [4, 4], '膝伸展': [5, 4], '踝背屈': [5, 5] },
        mas: { '肘屈肌': ['0', '0'], '腕屈肌': ['0', '0'], '膝伸肌': ['0', '0'], '踝跖屈肌': ['0', '0'] },
        brunnstrom: { upper: 'Ⅵ', hand: 'Ⅵ', lower: 'Ⅵ' },
        barthel: { feeding: 10, bathing: 5, grooming: 5, dressing: 5, bowel: 10, bladder: 10, toilet: 5, transfer: 10, walking: 10, stairs: 0 },
        berg: [3, 3, 4, 3, 3, 2, 2, 3, 2, 3, 2, 2, 2, 1],
        mmse: { orientTime: 5, orientPlace: 5, memory: 3, attention: 5, recall: 3, language: 8 },
        kouda: 1, holden: 2, vas: 5,
      },
      {
        date: '2026-11-11',
        mmt: { '肩前屈': [5, 5], '肘屈曲': [5, 5], '腕背伸': [5, 5], '髋屈曲': [4, 4], '膝伸展': [5, 4], '踝背屈': [5, 5] },
        mas: { '肘屈肌': ['0', '0'], '腕屈肌': ['0', '0'], '膝伸肌': ['0', '0'], '踝跖屈肌': ['0', '0'] },
        brunnstrom: { upper: 'Ⅵ', hand: 'Ⅵ', lower: 'Ⅵ' },
        barthel: { feeding: 10, bathing: 5, grooming: 5, dressing: 10, bowel: 10, bladder: 10, toilet: 10, transfer: 15, walking: 10, stairs: 0 },
        berg: [4, 4, 4, 4, 4, 3, 3, 3, 3, 3, 3, 3, 2, 1],
        mmse: { orientTime: 5, orientPlace: 5, memory: 3, attention: 5, recall: 3, language: 8 },
        kouda: 1, holden: 3, vas: 3,
      }
    ],
    notes: [
      { id: 'n4', date: '2026-11-09', author: '张医师', text: '患者右膝术后恢复平稳，切口愈合佳，无红肿渗液，膝关节屈曲较前增加，股四头肌肌力 4 级，步态训练耐受良好，继续关节松动及肌力训练。' }
    ],
    discharge: { date: '', summary: '', advice: [], followUp: '出院后 2 周门诊复诊', templateKey: '', checked: [] }
  },
  {
    id: 'p4',
    name: '周敏', gender: '女', age: 44, bed: '门诊', mrn: 'MZ-2026-1088', dept: '康复医学科门诊',
    status: '门诊', admitDate: '2026-11-10', diagShort: '神经根型颈椎病', side: '右',
    phone: '137****2280',
    record: {
      chief: '颈肩僵硬伴右上肢麻木 2 月。',
      present: '患者长期伏案工作，2 月前出现颈肩部僵硬酸痛，伴右上肢外侧麻木，长时间低头后加重，休息及热敷后稍缓解。无头晕、行走不稳，无持物坠落。纳眠可，二便正常。',
      past: '否认高血压、糖尿病史。',
      personal: '公司文员，每日伏案 8 小时以上，缺乏锻炼。',
      family: '无特殊。',
      allergy: '否认药物过敏史。',
      vitals: { t: '36.3', p: '72', r: '18', bp: '112/70', spo2: '99' },
      exam: '颈椎生理曲度变直，C5/6 棘突旁压痛（+），右侧椎间孔挤压试验（+），右侧臂丛神经牵拉试验（+），右上肢外侧感觉减退。右上肢肌力 5 级，腱反射对称。',
      neuro: '右上肢肌力 5 级，C6 皮节感觉减退，病理征未引出。',
      diagnoses: ['神经根型颈椎病（C5/6）', '颈肩部肌筋膜炎'],
      problems: ['颈肩疼痛伴右上肢麻木（VAS 5 分）', '颈椎活动度受限', '头前引、圆肩不良体态'],
      goalsShort: '2 周内：VAS 降至 2 分以下；颈椎前屈、后伸活动度各增加 10°；掌握居家颈部牵伸方法。',
      goalsLong: '4 周内：颈肩症状基本消失；体态改善；可维持每日伏案工作无明显不适。',
      plan: '颈椎松解手法 15 min，2 次/周；牵引 15 min；中频电疗 20 min；颈深屈肌训练、肩胛稳定训练；姿势矫正与工位宣教。'
    },
    assessments: [
      {
        date: '2026-11-10',
        mmt: { '肩前屈': [5, 5], '肘屈曲': [5, 5], '腕背伸': [5, 5], '髋屈曲': [5, 5], '膝伸展': [5, 5], '踝背屈': [5, 5] },
        mas: { '肘屈肌': ['0', '0'], '腕屈肌': ['0', '0'], '膝伸肌': ['0', '0'], '踝跖屈肌': ['0', '0'] },
        brunnstrom: { upper: 'Ⅵ', hand: 'Ⅵ', lower: 'Ⅵ' },
        barthel: { feeding: 10, bathing: 5, grooming: 5, dressing: 10, bowel: 10, bladder: 10, toilet: 10, transfer: 15, walking: 15, stairs: 10 },
        berg: [4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 3],
        mmse: { orientTime: 5, orientPlace: 5, memory: 3, attention: 5, recall: 3, language: 9 },
        kouda: 1, holden: 5, vas: 5,
      }
    ],
    notes: [],
    discharge: { date: '', summary: '', advice: [], followUp: '', templateKey: '', checked: [] }
  },
  {
    id: 'p5',
    name: '赵德海', gender: '男', age: 79, bed: '06-1', mrn: '2026-0398', dept: '康复医学科',
    status: '住院', admitDate: '2026-10-21', diagShort: '脑出血恢复期 · 左侧偏瘫', side: '左',
    phone: '135****7763',
    record: {
      chief: '左侧肢体活动不能伴吞咽呛咳 1 月余。',
      present: '患者 1 月余前突发左侧肢体无力，伴意识障碍，头颅 CT 提示右侧基底节区脑出血，量约 18 ml，予脱水降颅压、控制血压等保守治疗，意识转清后遗留左侧肢体活动不能、饮水呛咳。现卧床为主，可部分辅助下翻身，留置胃管鼻饲，痰多，二便失禁。',
      past: '高血压病史 20 年，未规律服药；房颤病史 5 年。',
      personal: '否认吸烟史，偶饮酒。',
      family: '否认家族遗传病史。',
      allergy: '否认药物过敏史。',
      vitals: { t: '36.7', p: '88', r: '20', bp: '146/88', spo2: '96' },
      exam: '神志清，精神弱，构音障碍，查体欠合作。双肺呼吸音粗，可闻及少许湿啰音。心率 88 次/分，律绝对不齐。骶尾部皮肤完整，Braden 14 分。左侧肢体肌力 1 级，肌张力改良 Ashworth 3 级，左侧巴宾斯基征阳性。',
      neuro: '左侧中枢性面舌瘫，左侧肢体肌力 0–1 级，肌张力 3 级，Brunnstrom Ⅰ–Ⅱ 期，左侧病理征阳性。洼田饮水试验 5 级（胃管鼻饲）。',
      diagnoses: ['脑出血恢复期', '左侧偏瘫', '吞咽障碍', '高血压病 3 级（很高危）', '心房颤动'],
      problems: ['左侧肢体运动功能障碍（Brunnstrom Ⅱ 期）', '吞咽障碍（洼田 5 级，留置胃管）', 'ADL 完全依赖（Barthel 20 分）', '压疮风险（Braden 14 分）', '跌倒/坠床风险'],
      goalsShort: '2 周内：保持皮肤完整，无压疮及肺部感染；坐位平衡达 2 级；洼田饮水试验改善至 4 级。',
      goalsLong: '4 周内：Barthel 提高至 35 分；可在辅助下完成床椅转移；拔除胃管，经口进食糊状食物。',
      plan: '良肢位摆放与体位管理 q2h；被动关节活动度训练 bid；坐位平衡训练；吞咽功能训练（冰刺激、空吞咽、门德尔松手法）每日；排痰护理；气压治疗预防下肢静脉血栓。'
    },
    assessments: [
      {
        date: '2026-10-22',
        mmt: { '肩前屈': [0, 0], '肘屈曲': [1, 1], '腕背伸': [0, 0], '髋屈曲': [1, 1], '膝伸展': [1, 1], '踝背屈': [0, 0] },
        mas: { '肘屈肌': ['2', '2'], '腕屈肌': ['2', '2'], '膝伸肌': ['3', '3'], '踝跖屈肌': ['3', '3'] },
        brunnstrom: { upper: 'Ⅰ', hand: 'Ⅰ', lower: 'Ⅱ' },
        barthel: { feeding: 0, bathing: 0, grooming: 0, dressing: 0, bowel: 0, bladder: 0, toilet: 0, transfer: 5, walking: 0, stairs: 0 },
        berg: [1, 0, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        mmse: { orientTime: 2, orientPlace: 2, memory: 1, attention: 1, recall: 0, language: 4 },
        kouda: 5, holden: 0, vas: 2,
      },
      {
        date: '2026-11-11',
        mmt: { '肩前屈': [1, 1], '肘屈曲': [2, 1], '腕背伸': [1, 1], '髋屈曲': [2, 2], '膝伸展': [2, 2], '踝背屈': [1, 1] },
        mas: { '肘屈肌': ['2', '2'], '腕屈肌': ['2', '2'], '膝伸肌': ['3', '3'], '踝跖屈肌': ['3', '3'] },
        brunnstrom: { upper: 'Ⅱ', hand: 'Ⅰ', lower: 'Ⅱ' },
        barthel: { feeding: 0, bathing: 0, grooming: 0, dressing: 0, bowel: 0, bladder: 0, toilet: 0, transfer: 5, walking: 0, stairs: 0 },
        berg: [1, 1, 2, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0 ],
        mmse: { orientTime: 3, orientPlace: 2, memory: 1, attention: 2, recall: 1, language: 5 },
        kouda: 4, holden: 0, vas: 2,
      }
    ],
    notes: [
      { id: 'n5', date: '2026-11-03', author: '王医师', text: '患者卧床平稳，无压疮，肢体被动活动到位，肌肉萎缩无加重，留置胃管鼻饲，痰量较多，继续预防并发症康复护理及吞咽功能训练。' }
    ],
    discharge: { date: '', summary: '', advice: [], followUp: '', templateKey: '', checked: [] }
  }
];

/* ============================================================
   病种识别关键词（粘贴病例文本自动识别，借鉴分享页「书写台」功能）
   ============================================================ */
/* 典型病例库（v1.29）：按病种给出脱敏、可用于教学与书写参考的完整病例。
   仅作参考展示，不写入病历、不参与自动填充；数值为示例，使用前须按实际患者修改。 */
const CASE_LIBRARY = [
  {
    key: 'stroke', title: '脑卒中偏瘫（右侧，发病 46 天）', meta: '男 62 岁 · 高血压 10 年 · 住院 21 天',
    chief: '右侧肢体活动不利伴言语欠清 46 天。',
    hpi: '46 天前晨起突发右侧肢体无力、言语含糊，急诊头颅 CT 示左侧基底节区脑梗死，予静脉溶栓后症状部分缓解，神经内科住院 3 周后转入康复。入院时右上肢抬举不能、手指不能抓握，可扶站 30 秒，监护下步行约 10 m，饮水偶有呛咳。',
    exam: '神清，右侧鼻唇沟变浅，右上肢近端肌力 2 级、远端 1 级，右下肢近端 3 级；改良 Ashworth 肘屈肌 1+ 级、膝伸肌 1 级；右侧巴氏征阳性；坐位平衡 3 级、站立平衡 2 级。',
    assess: 'Barthel 40 分（中度依赖）；Berg 28 分（跌倒风险高）；Brunnstrom 上肢 III 期、手 II 期、下肢 IV 期；洼田饮水试验 2 级；MMSE 26 分。',
    diag: '脑梗死恢复期（左侧基底节区）；右侧偏瘫；高血压病 3 级（很高危）。',
    plan: 'PT 偏瘫肢体综合训练 40 min qd、减重步行训练；OT 上肢与手功能训练 30 min qd；ST 吞咽与言语训练 20 min qd；物理因子神经肌肉电刺激；良肢位摆放与家属转移训练。',
    outcome: '21 天后 Barthel 70 分、Berg 40 分，监护下独立步行 50 m，右手可完成粗大抓握；转社区康复，2 周门诊复诊。',
    tip: '入院把 Barthel、Berg、Brunnstrom、洼田四项一起评，目标才有依据；手功能恢复常明显滞后于下肢，近期与远期目标要分开写。'
  },
  {
    key: 'neckback', title: '腰椎间盘突出（L4/5，伴神经根受压）', meta: '男 45 岁 · 久坐办公 · 住院 14 天',
    chief: '腰痛伴右下肢放射痛 3 个月，加重 1 周。',
    hpi: '3 个月前搬重物后出现腰痛，逐渐出现右下肢后外侧放射痛，久坐、弯腰及咳嗽时加重，卧床可减轻。曾行牵引、理疗，效果不稳定。1 周前症状加重，行走 200 m 即需休息。',
    exam: '腰椎生理曲度变直，L4/5 棘突旁压痛并向右下肢放射，右侧直腿抬高 40° 阳性、加强试验阳性，右足外侧痛觉减退，右拇背伸肌力 4 级。',
    assess: 'VAS 6 分；ODI 44%（重度功能障碍）；腰椎前屈 40°、后伸 10°；右直腿抬高 40°。',
    diag: '腰椎间盘突出症（L4/5，右侧神经根受压）；坐骨神经痛。',
    plan: '腰椎牵引 20 min qd；中频电疗、蜡疗各 1 次/日；推拿松解；核心稳定与腰背肌训练（五点支撑、小燕飞）30 min qd；神经滑动训练；宣教避免弯腰负重与久坐。',
    outcome: '14 天后 VAS 2 分、ODI 18%，直腿抬高 70°，可连续步行 800 m；出院继续核心训练，1 个月复诊。',
    tip: '放射痛伴皮节感觉减退和肌力下降要写进查体，是区别于单纯腰肌劳损的关键；ODI 比 VAS 更能反映功能变化。'
  },
  {
    key: 'ortho', title: '股骨颈骨折术后（内固定，部分负重）', meta: '女 74 岁 · 骨质疏松 · 住院 21 天',
    chief: '左髋部骨折内固定术后 12 天，不能站立。',
    hpi: '12 天前在家中滑倒致左髋部疼痛、不能站立，X 线示左股骨颈骨折，行空心钉内固定术。术后切口愈合良好，医嘱部分负重（约 20% 体重），现卧床为主，坐起需两人协助。',
    exam: '左髋部切口愈合良好，无红肿；左髋屈曲 60°、外展 20°；左股四头肌肌力 2 级、臀中肌 1 级；双下肢周径差 1 cm；足背动脉搏动可。',
    assess: 'Barthel 25 分（重度依赖）；VAS 4 分；Berg 未能完成站立项。',
    diag: '左股骨颈骨折内固定术后；骨质疏松症；高血压病 2 级。',
    plan: '踝泵与股四头肌等长训练 qd；髋周肌力训练；助行器下部分负重站立与步行训练；气压治疗预防深静脉血栓 bid；OT 床边 ADL 与穿袜器使用；抗骨质疏松治疗与防跌倒宣教。',
    outcome: '21 天后可在助行器下步行 30 m，Barthel 55 分；出院继续部分负重，6 周复查 X 线后调整负重。',
    tip: '负重进度必须写清遵手术医师意见并记录具体比例；老年骨折患者入院就要评骨质疏松与跌倒风险，不只评关节。'
  },
  {
    key: 'geriatric', title: '老年衰弱（多重慢病，活动耐量下降）', meta: '女 81 岁 · 高血压、糖尿病、骨质疏松 · 住院 14 天',
    chief: '乏力伴活动后气短 2 个月。',
    hpi: '2 个月来体力明显下降，平地行走 100 m 即需休息，起身与洗澡需家人帮助，食欲减退，近半年体重下降 3 kg。既往高血压 20 年、2 型糖尿病 15 年，用药不规律。',
    exam: '神清，消瘦，双肺呼吸音清，心律齐，双下肢无水肿；四肢肌力 4 级，握力 18 kg；起立-行走计时 18 s；单腿站立 3 s。',
    assess: 'Barthel 80 分（轻度依赖）；6 分钟步行 240 m；握力 18 kg；MNA-SF 9 分（营养不良风险）；Morse 55 分（跌倒高危）。',
    diag: '老年综合征（衰弱）；2 型糖尿病；高血压病 2 级；骨质疏松症；营养不良风险。',
    plan: '低-中强度有氧训练 20 min qd；弹力带抗阻 20 min qod；平衡与防跌倒训练 15 min qd；营养评估与蛋白补充（1.2 g/kg/d）；慢病用药梳理与血糖血压监测；居家环境改造指导。',
    outcome: '14 天后 6 分钟步行 320 m，握力 21 kg，起立-行走 13 s；Barthel 90 分，跌倒风险降至中危。',
    tip: '老年患者别只写乏力，要落到握力、步速、起立-行走这些可复测的指标；营养和用药梳理往往比训练更决定转归。'
  },
  {
    key: 'spinal', title: '颈髓损伤（C5，ASIA C）', meta: '男 38 岁 · 车祸伤 · 住院 28 天',
    chief: '外伤后四肢活动障碍伴二便困难 35 天。',
    hpi: '35 天前车祸致颈部疼痛、四肢不能活动，急诊 MRI 示 C5 椎体骨折伴脊髓受压，行椎管减压内固定术。术后双上肢近端可轻度活动，双下肢无自主运动，留置尿管，排便需辅助。',
    exam: 'C5 平面以下痛觉减退；三角肌肌力 3 级、肱二头肌 2 级、腕背伸 1 级、双下肢 0 级；改良 Ashworth 膝伸肌 1+ 级；球海绵体反射存在；骶尾部皮肤完整。',
    assess: 'ASIA C 级（运动评分 18 分、轻触觉 62 分）；Barthel 15 分；坐位平衡 2 级（需支撑）；洼田饮水试验 1 级。',
    diag: '颈髓损伤（C5，ASIA C）；颈椎骨折内固定术后；神经源性膀胱。',
    plan: '良肢位摆放 q2h；被动关节活动 bid；残存肌群（肩带、肱二头肌）强化；坐位平衡与床-轮椅转移；间歇导尿 q4~6h；气压治疗预防深静脉血栓；呼吸训练与有效咳嗽。',
    outcome: '28 天后可独立完成床-轮椅转移，轮椅下室内移动，间歇导尿自主执行，Barthel 45 分；出院转社区康复并继续门诊随访。',
    tip: '脊髓损伤入院必须先定 ASIA 分级与损伤平面，再谈目标；二便管理和压疮预防要单独成段写，这是出院后最主要的再入院原因。'
  },
  {
    key: 'parkinson', title: '帕金森病（H-Y 3 级，伴冻结步态）', meta: '男 68 岁 · 病程 6 年 · 住院 14 天',
    chief: '双下肢僵硬、行走困难 6 年，加重 3 个月。',
    hpi: '6 年前出现右手静止性震颤，逐渐波及双侧，伴运动迟缓、面具脸。近 3 个月出现起步困难与冻结步态，转身时易跌倒，近半年跌倒 2 次。服药后 2 小时症状改善，药效末期明显加重。',
    exam: '面具脸，双上肢静止性震颤，四肢齿轮样肌强直；前冲步态，起步困难，转身需 4 步以上；后拉试验阳性；Berg 34 分。',
    assess: 'Hoehn-Yahr 3 级；UPDRS-III 32 分；Berg 34 分；起立-行走计时 22 s；Morse 50 分。',
    diag: '帕金森病（Hoehn-Yahr 3 级）；冻结步态；跌倒高风险。',
    plan: '步态训练（节拍器与地面标记）30 min qd，安排在药效窗口内；姿势矫正与躯干旋转；平衡与重心转移训练；起坐与翻身训练；双任务训练；柔韧与牵伸（屈肌群）；防跌倒宣教。',
    outcome: '14 天后起立-行走 16 s，Berg 44 分，冻结步态发作减少；出院继续居家节拍器训练，1 个月复诊调整药效窗口。',
    tip: '训练时间要跟着药效走，病历里写清药效窗口内训练；冻结步态可用视觉或听觉提示，具体方法写进方案便于治疗师执行。'
  },
  {
    key: 'frozenShoulder', title: '冻结肩（右肩，疼痛期转入僵硬期）', meta: '女 52 岁 · 糖尿病 · 门诊为主 · 疗程 8 周',
    chief: '右肩疼痛伴活动受限 5 个月。',
    hpi: '5 个月前无明显诱因出现右肩酸痛，逐渐加重至夜间痛醒，穿衣、梳头困难。外院 MRI 排除肩袖全层撕裂，口服止痛药与理疗效果有限。近 1 个月疼痛减轻但活动度进一步下降。',
    exam: '右肩外旋 10°、前屈 90°、外展 80°、内旋至骶骨；主动与被动活动同步受限；冈上肌肌力 4 级；Neer 与 Hawkins 征阴性。',
    assess: 'VAS 4 分；Constant-Murley 48 分；肩关节外旋 10°（健侧 70°）。',
    diag: '右肩冻结肩（僵硬期）；2 型糖尿病。',
    plan: '关节松动术（Maitland III~IV 级，盂肱与肩胛胸壁关节）15 min qd；被动与助力活动度训练；牵伸（关节囊、胸小肌）bid；肩胛稳定与肩袖等长训练；训练后冷疗；居家爬墙与体操棒训练。',
    outcome: '8 周后外旋 45°、前屈 140°，Constant 78 分，可完成梳头与穿衣。',
    tip: '冻结肩要分清疼痛期与僵硬期，僵硬期以关节松动和牵伸为主；糖尿病患者恢复慢，病程预期要提前告知，避免患者中途放弃。'
  },
  {
    key: 'knee', title: '膝骨性关节炎（双膝，K-L 3 级）', meta: '女 64 岁 · 体重 78 kg · 门诊 · 疗程 6 周',
    chief: '双膝疼痛 5 年，加重 3 个月。',
    hpi: '5 年来双膝酸痛，上下楼与久蹲后加重，晨僵约 10 分钟。近 3 个月疼痛加重，行走 300 m 需休息，下蹲困难。X 线示双膝内侧间隙变窄、骨赘形成。',
    exam: '双膝内侧关节间隙压痛，轻度内翻畸形，浮髌试验阴性；股四头肌肌力 4 级；膝关节屈曲 110°、伸直 -5°；髌骨研磨试验阴性。',
    assess: 'VAS 5 分；WOMAC 42 分；6 分钟步行 310 m；BMI 30.2。',
    diag: '双膝骨性关节炎（Kellgren-Lawrence 3 级）。',
    plan: '股四头肌与腘绳肌等长至抗阻训练 30 min qd；关节松动与活动度训练；有氧训练（功率车、水中步行）20~30 min qd；闭链训练（靠墙静蹲、台阶）；中频电疗与蜡疗；体重管理与关节保护宣教。',
    outcome: '6 周后 VAS 2 分、WOMAC 22 分，6 分钟步行 420 m，体重下降 2.5 kg。',
    tip: 'WOMAC 分疼痛、僵硬、功能三维度，比只写 VAS 更能说明疗效；减重目标要写进方案，只练不减重效果有限。'
  },
  {
    key: 'ankleSprain', title: '慢性踝关节不稳（外侧副韧带损伤后）', meta: '男 24 岁 · 篮球爱好者 · 门诊 · 疗程 6 周',
    chief: '右踝反复扭伤伴不稳 8 个月。',
    hpi: '8 个月前打球落地时扭伤右踝，当时肿胀明显，X 线排除骨折，予护踝固定 2 周。此后 8 个月内扭伤 4 次，走不平路面与下楼时明显，不敢做变向动作。',
    exam: '右踝外侧轻度肿胀，距腓前韧带区压痛；前抽屉试验轻度松弛；单腿站立 12 s（健侧 45 s）；腓骨肌肌力 4 级。',
    assess: 'VAS 3 分；踝关节背屈 10°（健侧 20°）；单腿站立 12 s；足踝功能评分 FAAM 68%。',
    diag: '右踝慢性不稳定（外侧副韧带损伤后）；本体感觉障碍。',
    plan: '腓骨肌与胫前肌弹力带抗阻 30 min qd；本体感觉与平衡训练（单腿站立、平衡垫、不稳定面）20 min qd；踝关节松动与活动度训练；功能性训练（变向、落地控制）；运动前护踝与热身宣教。',
    outcome: '6 周后单腿站立 38 s，背屈 18°，可完成慢跑与变向训练，未再扭伤。',
    tip: '慢性不稳的核心是本体感觉与腓骨肌，不是单纯消肿；单腿站立时间是最省事的量化指标，前后对比一目了然。'
  },
  {
    key: 'chronicPain', title: '慢性腰背痛伴中枢敏化', meta: '女 41 岁 · 病程 2 年 · 门诊 · 疗程 8 周',
    chief: '腰背部弥漫性疼痛伴疲乏 2 年。',
    hpi: '2 年前起腰背部疼痛，范围逐渐扩大至肩背与臀部，呈酸胀与烧灼感，伴疲乏、睡眠浅、晨起僵硬。多次查血沉、C 反应蛋白与腰椎 MRI 未见明显异常，服止痛药效果不佳，情绪紧张时加重。',
    exam: '腰背广泛压痛、双侧对称，无明确扳机点；直腿抬高阴性；神经系统查体未见定位体征；皮肤无改变。',
    assess: 'VAS 6 分；广泛疼痛指数 11、症状严重度 7（符合纤维肌痛标准）；PHQ-9 12 分；PSQI 14 分。',
    diag: '慢性疼痛综合征（中枢敏化）；轻度抑郁；失眠。',
    plan: '分级运动疗法（低强度有氧与水中运动起步）30 min qd；渐进性肌肉放松与腹式呼吸；疼痛教育与认知行为干预；中频电疗与经皮电刺激；睡眠卫生指导；逐步减少卧床与保护行为。',
    outcome: '8 周后 VAS 4 分，6 分钟步行增加 90 m，PSQI 降至 8 分，止痛药用量减少。',
    tip: '这类患者最忌一开始就高强度训练；方案里要写清分级加量的节奏，并把睡眠与情绪一起纳入目标。'
  },
  {
    key: 'dementia', title: '阿尔茨海默病（中度，伴行为症状）', meta: '女 76 岁 · 病程 4 年 · 住院 14 天',
    chief: '记忆力下降 4 年，加重伴夜间游走 3 个月。',
    hpi: '4 年前出现近期记忆减退，重复提问、忘关煤气，逐渐出现外出迷路。近 3 个月夜间游走、情绪易激惹，日常生活需督促。头颅 MRI 示双侧海马萎缩、脑白质疏松。',
    exam: '神清，定向力部分缺失（不知日期、地点混淆）；近记忆明显减退；四肢肌力 5 级，步态缓慢；无局灶性神经体征。',
    assess: 'MMSE 16 分、MoCA 11 分；Barthel 65 分；起立-行走 20 s；Morse 60 分（跌倒高危）；NPI 提示中度行为症状。',
    diag: '阿尔茨海默病（中度）；行为与心理症状（BPSD）；跌倒高风险。',
    plan: '认知训练（记忆、定向、执行，由易到难）30 min qd；现实定向与怀旧治疗；ADL 分步训练；平衡与步行训练预防跌倒；照护者培训（沟通技巧、环境安全、游走应对）；音乐与手工团体活动。',
    outcome: '14 天后夜间游走减少，Barthel 70 分，照护者能独立完成居家安全管理；出院转社区日间照料。',
    tip: '认知障碍的康复目标要写照护者能做什么，而不只是患者分数；BPSD 先用非药物干预，方案里把环境与沟通写具体。'
  },
  {
    key: 'cerebralPalsy', title: '痉挛型双瘫脑瘫（GMFCS II 级）', meta: '男 6 岁 · 早产窒息史 · 住院 21 天',
    chief: '双下肢僵硬、行走尖足 4 年。',
    hpi: '患儿 30 周早产，出生后有窒息抢救史。运动发育落后：14 个月独坐、26 个月独走。行走时双膝内收、足尖着地，易跌倒，不能跑跳。曾在儿童康复机构间断训练。',
    exam: '双下肢肌张力增高（改良 Ashworth 内收肌 2 级、小腿三头肌 1+ 级），双足尖足、跟腱紧张；双膝腱反射亢进，踝阵挛 2 次；双上肢肌力与精细动作基本正常。',
    assess: 'GMFCS II 级；GMFM-88 站立区 62%；踝背屈被动 0°；10 米步行 18 s。',
    diag: '痉挛型双瘫型脑性瘫痪；跟腱挛缩；GMFCS II 级。',
    plan: '运动功能训练（坐站、行走分解训练）30 min qd；牵伸（跟腱、内收肌、腘绳肌）bid；姿势控制与核心稳定；踝足矫形器适配与佩戴；家长家庭训练指导；避免长期跪坐与尖足姿势。',
    outcome: '21 天后 10 米步行 14 s，GMFM 站立区 71%，矫形器佩戴下足跟着地改善；出院继续家庭训练并定期复评。',
    tip: '脑瘫要写清分型与 GMFCS，目标用 GMFM 分区量化；矫形器不是附属品，要写适配与每日佩戴时长。'
  },
  {
    key: 'diabeticFoot', title: '糖尿病足（Wagner 2 级，足底溃疡）', meta: '男 59 岁 · 糖尿病 12 年 · 住院 21 天',
    chief: '右足底溃疡 1 个月，行走疼痛。',
    hpi: '糖尿病 12 年，血糖控制不佳（HbA1c 9.2%）。1 个月前右足底水疱破溃后逐渐扩大，伴少量渗液，无明显发热。双足麻木发凉，行走后小腿酸胀。已行清创换药。',
    exam: '右足底第 1 跖骨头下溃疡 2.5×2 cm，创面肉芽色淡、少量渗液、无异味，探骨阴性；足背动脉搏动减弱，10 g 尼龙丝检查双足均减退。',
    assess: 'Wagner 2 级；ABI 右 0.82；VAS 3 分；HbA1c 9.2%；白蛋白 33 g/L。',
    diag: '糖尿病足（Wagner 2 级）；糖尿病周围神经病变；下肢动脉粥样硬化症；2 型糖尿病。',
    plan: '创面护理与减压（减压鞋、全接触支具，患足避免负重）；紫外线与激光促进创面愈合；非负重下肢肌力与关节活动度训练；间歇性步行训练与步态矫正；血糖监测与营养支持（蛋白 1.3 g/kg/d）；足部保护宣教。',
    outcome: '21 天后创面缩小至 0.8×0.5 cm，肉芽红润，ABI 未变；出院继续减压与换药，4 周复诊。',
    tip: '糖尿病足的关键不是多走路而是减压；病历必须写清 Wagner 分级、ABI、探骨结果，这三项决定方案。'
  },
  {
    key: 'paraplegia', title: '胸段截瘫（T10，ASIA A，轮椅生活重建）', meta: '男 47 岁 · 高处坠落 · 住院 28 天',
    chief: '外伤后双下肢瘫痪伴二便失禁 40 天。',
    hpi: '40 天前高处坠落致胸腰段骨折并脊髓损伤，急诊行减压内固定术。术后双下肢无运动、感觉丧失，留置尿管，排便需辅助。现生命体征平稳，骶尾部皮肤完整。',
    exam: 'T10 平面以下痛触觉消失；双下肢肌力 0 级，肌张力改良 Ashworth 膝伸肌 2 级；双下肢腱反射亢进，巴氏征阳性；球海绵体反射存在；坐位需支撑。',
    assess: 'ASIA A 级（运动评分 0、轻触觉 40 分）；Barthel 20 分；坐位平衡 1 级；Braden 13 分。',
    diag: '胸段脊髓损伤（T10，ASIA A）；神经源性膀胱与肠道；痉挛性截瘫。',
    plan: '良肢位摆放与翻身 q2h；被动关节活动与牵伸 bid；残存肌群（肩带、背阔肌、上肢）强化；坐位平衡与床-轮椅转移；轮椅操作与定时减压；间歇导尿与排便训练；气压治疗预防深静脉血栓；痉挛管理与并发症宣教。',
    outcome: '28 天后可独立完成轮椅转移与减压，间歇导尿自主执行，Barthel 45 分；出院回归家庭并改造居家环境。',
    tip: '截瘫患者的康复目标是生活重建，方案里要同时写移动、二便、皮肤、轮椅四项；只写肢体训练，出院就会出问题。'
  },
  {
    key: 'tbi', title: '颅脑外伤恢复期（左侧偏瘫伴认知障碍）', meta: '男 29 岁 · 车祸伤 52 天 · 住院 28 天',
    chief: '颅脑外伤术后意识转清 52 天，左侧肢体活动障碍伴反应迟钝。',
    hpi: '52 天前车祸致颅脑外伤，伤后昏迷，CT 示右颞顶硬膜下血肿与脑挫裂伤，行开颅血肿清除加去骨瓣减压术。术后 3 周意识转清，可遵嘱睁眼、简单对答。现左侧肢体活动少，坐立不稳，注意力维持差，情绪易激惹，偶有躁动，进食需协助。',
    exam: 'GCS 14 分（E4V4M6）；左侧鼻唇沟变浅，左上肢肌力 3 级、左下肢 4 级；肌张力偏低；左侧巴氏征阳性；坐位平衡 2 级；注意力与近记忆明显减退，执行功能差。',
    assess: 'GCS 14 分；MoCA 14 分；Barthel 45 分；坐位平衡 2 级；洼田饮水试验 2 级。',
    diag: '颅脑损伤恢复期；左侧偏瘫；认知功能障碍；创伤后情绪行为障碍。',
    plan: '体位管理与坐位平衡训练 qd；认知训练（注意、记忆、执行）30 min qd；肢体功能与转移训练 30 min qd；吞咽训练 20 min qd；情绪行为管理（环境结构化、正向强化）；防跌倒与防误吸护理。',
    outcome: '28 天后 GCS 15 分、MoCA 19 分，可监护下室内步行 30 m，Barthel 70 分，情绪较前稳定；家属掌握看护要点。',
    tip: '颅脑外伤要同时写 GCS 与 MoCA，前者看意识、后者看认知；情绪行为问题要写具体表现与应对方式，否则病房无法执行。'
  },
  {
    key: 'tha', title: '全髋关节置换术后（右侧，后外侧入路）', meta: '女 68 岁 · 股骨颈骨折 · 术后 10 天',
    chief: '右髋关节置换术后 10 天，行走需助行器。',
    hpi: '10 天前因右股骨颈骨折行右侧全髋关节置换术（后外侧入路），术后切口愈合良好。现助行器下步行约 30 m，负重时髋部酸痛（VAS 3 分），上下床需辅助，穿袜困难。',
    exam: '右髋切口愈合良好，无红肿；右髋屈曲 85°、外展 25°、后伸 5°；股四头肌肌力 4 级、臀中肌 3 级；双下肢周径差 0.5 cm；足背动脉搏动可。',
    assess: 'Harris 髋关节评分 62 分；Barthel 65 分；起立-行走计时 24 s；VAS 3 分。',
    diag: '右侧全髋关节置换术后；右股骨颈骨折（术后）；高血压病 2 级。',
    plan: '踝泵、股四头肌与臀中肌等长至等张训练 30 min qd；髋周肌力与关节活动度训练（屈髋不超过 90°，避免内收过中线与内旋）；助行器步态训练；冷疗 15 min bid；ADL 与穿袜器使用；防脱位宣教。',
    outcome: '21 天后助行器下步行 120 m，Harris 82 分，Barthel 90 分，可独立完成穿袜与如厕；出院继续居家训练，2 周复诊。',
    tip: '后外侧入路的三条禁忌（屈髋 >90°、内收过中线、内旋）要写进方案和出院医嘱；臀中肌力弱是跛行的主因，目标里要点名。'
  },
  {
    key: 'tka', title: '全膝关节置换术后（左侧，屈膝受限）', meta: '女 71 岁 · 膝 OA · 术后 8 天',
    chief: '左膝关节置换术后 8 天，屈膝受限、行走疼痛。',
    hpi: '8 天前因左膝骨性关节炎行左侧全膝关节置换术，术后切口愈合良好。现屈膝 75°、伸膝欠伸 10°，助行器下步行 20 m，负重时膝周疼痛（VAS 4 分），夜间偶痛，膝周轻度肿胀。',
    exam: '左膝切口愈合良好，皮温稍高，浮髌试验阴性；屈膝 75°、伸膝 -10°；股四头肌肌力 3 级；足背动脉搏动可，足背感觉正常。',
    assess: 'HSS 膝关节评分 58 分；WOMAC 46 分；Barthel 70 分；VAS 4 分。',
    diag: '左侧全膝关节置换术后；左膝骨性关节炎（术后）。',
    plan: '术后 24 h 内已开始踝泵、股四头肌与腘绳肌等长收缩、冷疗、抬高患肢；主动及主动辅助活动度训练 30 min qd；伸膝练习（沙袋压腿）bid；助行器步态训练；不常规使用 CPM；避免深蹲、盘腿、跪位。',
    outcome: '21 天后屈膝 100°、伸膝 0°，助行器下步行 100 m，HSS 76 分，WOMAC 28 分；出院继续居家训练，6 周复诊。',
    tip: '伸膝欠伸比屈膝角度更影响步态，方案里要单列伸膝练习；抬高患肢要写清角度与时限（髋 30°、膝 30~90°，连续不超过 6 小时）。'
  },
  {
    key: 'rotatorCuff', title: '肩袖修复术后（右侧，术后 4 周）', meta: '男 55 岁 · 冈上肌全层撕裂 · 术后 4 周',
    chief: '右肩袖修复术后 4 周，肩关节活动受限伴夜间痛。',
    hpi: '4 周前因右肩袖全层撕裂行关节镜下修复术，术后悬吊制动 4 周。现被动前屈 110°、外旋 30°，主动抬举明显受限，夜间痛影响睡眠（VAS 5 分），梳头与穿衣需健侧代偿。',
    exam: '右肩切口愈合良好；被动前屈 110°、外旋 30°、内旋至骶骨；冈上肌肌力 3 级；Neer 征阳性、Hawkins 征阴性；疼痛弧未测。',
    assess: 'Constant-Murley 评分 46 分；VAS 5 分；被动前屈 110°（健侧 165°）。',
    diag: '右肩袖损伤修复术后（冈上肌）；肩关节活动受限；肩袖肌群肌力下降。',
    plan: '进入中度保护期（3~7 周）：解除悬吊，主动助力活动度、关节松动、拉力器与治疗球肩胛稳定训练、等长与等张训练；继续被动前屈与外旋；训练后冷疗；避免主动抬高手臂与提重物。',
    outcome: '8 周后被动前屈 150°、外旋 50°，可完成梳头；12 周主动前屈 140°，Constant 78 分。',
    tip: '肩袖必须写清术后第几周、处于哪一期，方案才不会被套错；前 3 周禁止主动活动，这条要单独提示。'
  },
  {
    key: 'acl', title: '前交叉韧带重建术后（右膝，术后 4 周）', meta: '男 26 岁 · 足球运动损伤 · 术后 4 周',
    chief: '右膝前交叉韧带重建术后 4 周，屈膝受限、股四头肌萎缩。',
    hpi: '4 周前踢球时扭伤右膝，MRI 示前交叉韧带断裂，行关节镜下自体腘绳肌腱重建术。术后支具保护、部分负重。现屈膝 95°、伸膝 0°，股四头肌明显萎缩，行走跛行，下楼时膝软。',
    exam: '右膝轻度肿胀，切口愈合良好；屈膝 95°、伸膝 0°；股四头肌肌力 3 级；Lachman 试验稳定；大腿周径较健侧减少 2 cm。',
    assess: 'Lysholm 膝关节评分 58 分；VAS 3 分；大腿周径差 2 cm；单腿站立 8 s。',
    diag: '右膝前交叉韧带重建术后；股四头肌萎缩；膝关节功能障碍。',
    plan: '闭链训练（靠墙静蹲、迷你蹲）与股四头肌、腘绳肌训练 30 min qd；关节活动度训练（重点伸膝，目标 4 周被动 ≥90°、6 周主动 ≥90°）；髌骨活动；平衡与本体感觉训练；冷疗；支具与负重遵术者，避免主动伸膝 40°~0°。',
    outcome: '12 周屈膝 130°、伸膝 0°，大腿周径差 1 cm，单腿站立 30 s；14 周跳跃试验达健侧 78%，继续进阶训练。',
    tip: 'ACL 的目标要用活动度节点和跳跃试验写，不要只写时间；股四头肌抑制是早期关键，直腿抬高有无迟滞要记录。'
  },
  {
    key: 'distalRadius', title: '桡骨远端骨折术后（左侧，钢板内固定）', meta: '女 58 岁 · 跌倒致骨折 · 术后 6 周',
    chief: '左桡骨远端骨折术后 6 周，腕关节僵硬、握力下降。',
    hpi: '6 周前跌倒致左桡骨远端骨折，行切开复位钢板内固定术，现已拆线。现腕背伸 30°、掌屈 25°、前臂旋前 60°、旋后 50°，握力 8 kg，拧毛巾与端碗困难，手部轻度肿胀。',
    exam: '左腕轻度肿胀，切口愈合良好；腕背伸 30°、掌屈 25°、桡偏 10°、尺偏 15°；前臂旋前 60°、旋后 50°；握力 8 kg（健侧 24 kg）；手指血运与感觉正常。',
    assess: '握力 8 kg（健侧 24 kg）；QuickDASH 52 分；VAS 2 分；腕关节活动度见上。',
    diag: '左桡骨远端骨折术后；腕关节功能障碍；握力下降。',
    plan: '腕关节主动与被动活动度训练、关节松动（桡腕与腕中关节）、前臂旋转训练 30 min qd；握力与手指精细训练；冷疗与抬高患肢消肿；超声波与蜡疗；评估腕手矫形器需求；负重与活动进度遵手术医师意见。',
    outcome: '6 周后腕背伸 60°、掌屈 55°、旋前 75°、旋后 70°，握力 18 kg，QuickDASH 20 分，可完成拧毛巾与端碗。',
    tip: '腕关节要分开写背伸、掌屈、旋前、旋后四个方向，只写一个角度看不出问题；握力双侧对比是最直观的功能指标。'
  },
  {
    key: 'handInjury', title: '屈肌腱修复术后（右示中指，术后 5 周）', meta: '男 32 岁 · 玻璃割伤 · 术后 5 周',
    chief: '右手示中指屈肌腱修复术后 5 周，手指屈曲受限。',
    hpi: '5 周前被玻璃割伤右手掌侧，急诊行清创与示中指屈肌腱吻合术，术后支具保护 4 周，现固定期已结束。现患指 PIP 屈曲 50°、DIP 屈曲 20°、伸展欠伸 15°，握拳不全，握力 12 kg，瘢痕略硬。',
    exam: '右手掌侧切口愈合良好，瘢痕质硬、可活动；示指 TAM 130°、中指 TAM 140°；两点辨别觉 5 mm；握力 12 kg；手指血运正常。',
    assess: 'TAM 示指 130°、中指 140°；握力 12 kg（健侧 38 kg）；两点辨别觉 5 mm；QuickDASH 58 分。',
    diag: '右手示中指屈肌腱修复术后；指间关节活动受限；瘢痕粘连。',
    plan: '肌腱滑动训练与主动屈伸 30 min qd；关节松动与牵伸；瘢痕按摩；握力与捏力训练（软球、手治疗泥）；感觉再训练；超声波（瘢痕）；固定期后逐步加入抗阻，仍避免暴力抓握。',
    outcome: '8 周 TAM 示指 165°、中指 170°，握力 26 kg，可完成系扣与持筷，QuickDASH 24 分。',
    tip: '肌腱修复要写清手术日期、固定期是否结束、当前处于哪个滑动阶段；TAM 是手功能最标准的量化指标，务必分指记录。'
  },
  {
    key: 'amputation', title: '小腿截肢术后（右侧，假肢前训练）', meta: '男 61 岁 · 糖尿病足截肢 · 术后 6 周',
    chief: '右小腿截肢术后 6 周，残肢塑形与假肢训练需求。',
    hpi: '6 周前因糖尿病足坏疽行右小腿截肢术，切口愈合良好。现残肢长度 15 cm、呈锥形，残肢痛 VAS 3 分，幻肢感存在但无疼痛。坐-站转移需一人协助，轮椅代步，尚未装配假肢。',
    exam: '右残端切口愈合良好，无红肿渗液；残肢周径 32 cm，皮肤完整；右髋屈曲活动度 110°（轻度屈曲挛缩）；残肢肌力 3 级；健侧下肢肌力 5 级。',
    assess: 'Barthel 50 分；残肢周径 32 cm；VAS 3 分；坐位平衡 3 级；Braden 18 分。',
    diag: '右小腿截肢术后；残肢痛；糖尿病（2 型）。',
    plan: '弹力绷带塑形 qd；残肢肌力训练与关节活动度维持（俯卧位伸髋防屈曲挛缩）；核心与坐位平衡训练；床-轮椅独立转移；健侧肢体负荷指导；残肢皮肤护理；预约假肢评估。',
    outcome: '8 周后残肢周径稳定 30 cm，幻肢痛未出现，可独立完成床-轮椅转移，Barthel 70 分；完成临时假肢取型。',
    tip: '截肢患者要写清残肢长度、周径、形态三项，这是假肢取型的基础；幻肢感与幻肢痛要分开记录，处理方式不同。'
  },
  {
    key: 'copd', title: '慢阻肺肺康复（GOLD 3 级，急性加重后）', meta: '男 67 岁 · 吸烟 40 年 · 住院 14 天',
    chief: '慢性咳嗽咳痰 15 年，活动后气促加重 1 个月。',
    hpi: '15 年前诊断慢阻肺，长期吸入支气管扩张剂。近 1 个月气促加重，平地步行 80 m 即需休息，咳白色黏痰不易咳出。本次因急性加重住院，经抗感染、解痉、祛痰治疗后好转，仍运动耐力差。',
    exam: '桶状胸，双肺呼吸音低，可闻及散在干啰音；呼吸频率 22 次/分，静息 SpO₂ 92%；辅助呼吸肌参与呼吸；双下肢无水肿。',
    assess: '6 分钟步行 210 m；mMRC 3 级；CAT 24 分；Borg 4 级；FEV1 占预计值 38%。',
    diag: '慢性阻塞性肺疾病（GOLD 3 级）；慢性肺源性心脏病（待排）；运动耐力下降。',
    plan: '缩唇-腹式呼吸与有效咳嗽训练 20 min qd；有氧训练（步行）20~30 min qd，强度 Borg 12~14；抗阻训练（弹力带）20 min qod；气道廓清（体位引流、振动排痰）；训练前后监测 SpO₂ 与心率，SpO₂ <89% 时按医嘱氧疗（目标 88%~92%）。',
    outcome: '14 天后 6 分钟步行 300 m，CAT 16 分，mMRC 2 级，呼吸操掌握；出院继续居家训练，疗程至少 8 周。',
    tip: '肺康复必须写清运动强度依据（Borg 或 VO₂peak）与氧疗阈值；只写呼吸训练不写有氧，效果会大打折扣。'
  },
  {
    key: 'cardiac', title: '冠心病 PCI 术后心脏康复（Ⅱ 期）', meta: '男 58 岁 · 急性下壁心梗 · PCI 术后 4 周',
    chief: 'PCI 术后 4 周，活动后气促、不敢运动。',
    hpi: '4 周前因急性下壁心肌梗死行急诊 PCI，右冠状动脉植入支架 1 枚，术后规范二级预防用药。现上一层楼即感气促（Borg 3 级），无胸痛，因担心运动风险长期卧床为主。',
    exam: '双肺呼吸音清，心律齐，未闻及杂音；双下肢无水肿；桡动脉穿刺点愈合良好；静息心率 68 次/分、血压 128/76 mmHg。',
    assess: '6 分钟步行 320 m；Borg 3 级；危险分层为中危（LVEF 45%）；LDL-C 2.4 mmol/L；HbA1c 6.8%。',
    diag: '冠心病（PCI 术后）；心功能 2 级（NYHA）；高血压病 2 级；2 型糖尿病。',
    plan: '有氧训练（功率车/步行）30 min，靶心率按心率储备 50% 计算，每周 5 次；低负荷抗阻训练（上肢 30%~40% 1RM、下肢 50%~60% 1RM，3 次/周）；运动前中后监测心率、血压与症状；运动终止指征宣教；二级预防目标管理。',
    outcome: '12 周后 6 分钟步行 480 m，Borg 1 级，LDL-C 1.6 mmol/L，静息心率 60 次/分，恢复日常工作。',
    tip: '心脏康复必须写危险分层与运动终止指征，这既是安全底线也是病历质控要点；靶心率要写清计算方法，不能只写区间。'
  },
  {
    key: 'facialPalsy', title: '周围性面神经麻痹（右侧，病程 12 天）', meta: '女 39 岁 · 受凉后起病 · 门诊 · 疗程 6 周',
    chief: '右侧口角歪斜、闭目不全 12 天。',
    hpi: '12 天前晨起发现右侧面部僵硬、口角歪斜、闭目不全，伴耳后疼痛与味觉减退，无肢体无力与言语不清。外院诊断面神经炎，予糖皮质激素与营养神经治疗，症状部分改善。',
    exam: '右侧额纹变浅、眼裂闭合不全（露白 3 mm）、鼻唇沟变浅、口角下垂，鼓腮漏气，示齿不对称；Bell 征阳性；耳后乳突区轻压痛；四肢肌力正常，病理征阴性。',
    assess: 'House-Brackmann III 级；闭目露白 3 mm；味觉减退；VAS 2 分。',
    diag: '右侧周围性面神经麻痹（面神经炎）。',
    plan: '面部肌肉功能训练（抬眉、闭眼、耸鼻、鼓腮、示齿、吹气）20 min qd；穴位按压（阳白、四白、地仓、颊车、翳风）；眼部保护（人工泪液、睡眠眼罩）；按科室经验选择物理因子；避免过度用力致联动征。',
    outcome: '6 周后闭目完全，鼓腮漏气消失，House-Brackmann II 级，可完成笑与吹口哨。',
    tip: '面神经麻痹要写 House-Brackmann 分级与闭目露白毫米数，两者是复评的关键；眼部保护要写进方案，角膜损伤是最常见的疏漏。'
  },
  {
    key: 'vestibular', title: '良性阵发性位置性眩晕（右后半规管）', meta: '女 46 岁 · 起床诱发眩晕 · 门诊 · 疗程 4 周',
    chief: '发作性眩晕伴恶心 10 天。',
    hpi: '10 天前起床时突发旋转性眩晕，持续约 20 秒，伴恶心、出汗，无耳鸣与听力下降，无肢体无力。此后躺下、翻身时反复发作。头颅 MRI 未见异常。',
    exam: 'Dix-Hallpike 试验右侧阳性，诱发旋转性眼震（向上向扭转向），持续约 15 秒；Roll 试验阴性；闭目难立征阴性；自发性眼震阴性；听力粗测正常。',
    assess: 'DHI 46 分；单腿站立 10 s；起立-行走 12 s；眩晕 VAS 6 分。',
    diag: '良性阵发性位置性眩晕（右侧后半规管）。',
    plan: 'Epley 手法复位 1~2 次；前庭适应训练（Brandt-Daroff、凝视稳定 VOR×1）每日 3~5 次、累计 ≥20 min；平衡与步态训练（Romberg、单腿站立、转头行走）；复位后注意防跌倒，无需严格体位限制；避免长期使用前庭抑制药物。',
    outcome: '2 周后 Dix-Hallpike 转阴，DHI 12 分，单腿站立 25 s，无诱发眩晕；4 周随访无复发。',
    tip: 'BPPV 首选手法复位，康复是辅助；病历要写清哪一侧、哪个半规管，复位方法才对应；不推荐复位后长时间限制体位。'
  },
  {
    key: 'peripheralNerve', title: '腓总神经损伤（右侧，垂足）', meta: '男 35 岁 · 骨折后压迫 · 病程 8 周',
    chief: '右足下垂伴足背麻木 8 周。',
    hpi: '8 周前右小腿骨折石膏固定后出现足背麻木、抬足无力，拆除石膏后未恢复。肌电图示右侧腓总神经不完全性损伤（轴索损害为主）。现行走时足尖拖地，需抬高患肢跨阈行走。',
    exam: '右足背与小腿外侧痛觉减退，两点辨别觉 12 mm；胫前肌与拇长伸肌肌力 1 级，腓骨肌 2 级；Tinel 征位于腓骨小头下方；跟腱反射正常。',
    assess: '踝背伸肌力 1 级；两点辨别觉 12 mm；Tinel 征阳性；Berg 42 分；QuickDASH 不适用（下肢）。',
    diag: '右侧腓总神经损伤（不完全性）；右足下垂；右小腿骨折后。',
    plan: '神经肌肉电刺激（胫前肌、腓骨肌）20 min qd；肌力训练（等长起步）与踝关节活动度维持；感觉再训练（触觉、温度觉）；踝足矫形器适配与佩戴；步态训练；感觉减退区皮肤保护宣教。',
    outcome: '12 周后踝背伸肌力 3 级，两点辨别觉 8 mm，Tinel 征下移 4 cm，佩戴矫形器下步行稳定；继续训练并随访。',
    tip: '周围神经损伤要写 Seddon 分型与 Tinel 位置，随访时 Tinel 下移是再生的重要标志；矫形器佩戴时长要写清，否则容易出现跟腱挛缩。'
  },
  {
    key: 'multipleSclerosis', title: '多发性硬化（复发缓解型，EDSS 4.0）', meta: '女 34 岁 · 病程 5 年 · 住院 21 天',
    chief: '双下肢无力伴行走不稳 5 年，加重 2 个月。',
    hpi: '5 年前出现右眼视力下降与肢体麻木，激素治疗后缓解，此后复发 3 次。2 个月前再次出现双下肢无力、行走不稳与排尿急迫，激素冲击后部分改善。热环境下症状加重，疲劳明显。',
    exam: '双下肢肌力 4 级，肌张力轻度增高（Ashworth 1 级）；双下肢腱反射亢进，巴氏征阳性；Romberg 征阳性；指鼻试验稳准；双下肢振动觉减退。',
    assess: 'EDSS 4.0；Berg 38 分；起立-行走 20 s；6 分钟步行 280 m；MFIS 疲劳评分 48 分。',
    diag: '多发性硬化（复发缓解型，EDSS 4.0）；痉挛性截瘫；神经源性膀胱。',
    plan: '节能技术与疲劳管理（分段训练、避免过热）30 min qd；有氧训练（水中运动、功率车）20 min qd；平衡与共济失调训练；下肢肌力与步态训练；牵伸与痉挛管理；排尿管理指导；认知训练（信息处理速度）。',
    outcome: '21 天后 Berg 46 分，6 分钟步行 340 m，MFIS 32 分，可独立步行 100 m；出院继续居家训练，3 个月复诊。',
    tip: '多发性硬化要写 EDSS 与疲劳评分；运动处方必须避开高温，水温与室温要写清楚，否则训练后症状会一过性加重。'
  },
  {
    key: 'stroke', variant: '合并糖尿病', title: '脑卒中偏瘫（左侧，合并 2 型糖尿病）', meta: '男 68 岁 · 糖尿病 12 年 · 住院 21 天',
    chief: '右侧肢体活动不利 2 个月，血糖控制不佳。',
    hpi: '2 个月前脑梗死致右侧偏瘫，外院治疗后转入康复。糖尿病 12 年，HbA1c 9.1%，入院前曾于训练后出现心慌、出汗，测血糖 3.4 mmol/L。',
    exam: '右侧上肢肌力 3 级、下肢 4 级；右巴氏征阳性；双足 10 g 尼龙丝检查减退；坐位平衡 3 级。',
    assess: 'Barthel 55 分；Berg 36 分；HbA1c 9.1%；空腹血糖 9.8 mmol/L。',
    diag: '脑梗死恢复期；右侧偏瘫；2 型糖尿病（控制不佳）；糖尿病周围神经病变。',
    plan: 'PT 与 OT 同常规；训练安排在餐后 1~2 小时，避免空腹；训练前后测血糖，<5.6 mmol/L 先加餐；足部保护与鞋袜检查；与内分泌科协同调整降糖方案。',
    outcome: '21 天后 Barthel 70 分，HbA1c 8.2%，训练中未再发生低血糖。',
    tip: '合并糖尿病的卒中，最容易被忽略的是低血糖风险与足部保护；方案里要写清测血糖的时间点，不能只写监测血糖。'
  },
  {
    key: 'stroke', variant: '留置胃管', title: '脑卒中后重度吞咽障碍（留置胃管）', meta: '女 72 岁 · 脑干梗死 40 天 · 住院 28 天',
    chief: '饮水呛咳、不能经口进食 40 天。',
    hpi: '40 天前脑干梗死，遗留吞咽困难，饮水即呛，已留置胃管鼻饲。既往因误吸致吸入性肺炎 1 次。',
    exam: '洼田饮水试验 5 级（未能完成）；咽反射减弱；舌运动受限；构音障碍；右侧肢体肌力 3 级。',
    assess: '洼田 5 级；FOIS 3 级；EAT-10 28 分；BMI 20.1；白蛋白 34 g/L。',
    diag: '脑干梗死恢复期；重度吞咽障碍（球麻痹）；留置胃管；营养不良风险。',
    plan: '口腔护理 bid；吞咽器官功能训练（冰刺激、舌肌与口颜面训练、门德尔松手法）；摄食训练自糊状 3~5 mL 起；进食体位 30°~90°，餐后保持坐位 30 分钟；每周复评洼田与 FOIS；与营养科协同。',
    outcome: '4 周后洼田 3 级、FOIS 5 级，可经口进食糊状食物并逐步减少鼻饲量；6 周拔除胃管。',
    tip: '吞咽障碍要写清能不能经口、吃什么性状、一次多少量三件事；只写吞咽训练没有执行价值。'
  },
  {
    key: 'tha', variant: '合并骨质疏松', title: '全髋置换术后（合并骨质疏松与糖尿病）', meta: '女 76 岁 · 糖尿病 15 年 · 术后 14 天',
    chief: '左全髋置换术后 14 天，负重延迟。',
    hpi: '14 天前因左股骨颈骨折行全髋置换，术中见骨质稀疏。糖尿病 15 年，切口愈合偏慢，术后 12 天拆线。医嘱延迟负重至术后 4 周。',
    exam: '切口愈合尚可、无渗液；左髋屈曲 80°、外展 20°；股四头肌 3 级；足背动脉搏动可。',
    assess: 'Harris 52 分；Barthel 50 分；HbA1c 8.4%；骨密度 T 值 -3.1。',
    diag: '左全髋置换术后；骨质疏松症（T -3.1）；2 型糖尿病。',
    plan: '床上踝泵、等长收缩与髋周肌力训练；坐位与床边转移训练；延迟负重期间以非负重训练为主；抗骨质疏松治疗与血糖管理；营养支持（蛋白 1.2 g/kg/d，补钙与维生素 D）。',
    outcome: '4 周开始部分负重，6 周助行器步行 80 m，Harris 74 分。',
    tip: '骨质疏松加糖尿病的患者负重时间常比常规晚，方案要写遵术者并记录复查节点；抗骨质疏松治疗要写进康复方案，不能只当骨科的事。'
  },
  {
    key: 'tka', variant: '术后僵硬', title: '全膝置换术后关节僵硬（松解术后康复）', meta: '女 69 岁 · 术后 8 周屈膝 70° · 住院 14 天',
    chief: '右全膝置换术后 8 周，屈膝仅 70°。',
    hpi: '8 周前行右全膝置换，术后因疼痛训练不足，屈膝停留在 70°、伸膝欠伸 15°。3 天前行麻醉下手法松解，术后屈膝达 110°。',
    exam: '右膝轻肿，屈膝 105°、伸膝 -5°；股四头肌 3 级；髌骨活动度差。',
    assess: 'HSS 52 分；WOMAC 52 分；屈膝 105°。',
    diag: '右全膝置换术后关节僵硬（松解术后）。',
    plan: '松解后 48 小时内以维持活动度为主：CPM 与被动活动、冰敷、抬高；每日 3~4 次活动度训练；股四头肌与腘绳肌强化；髌骨松动；疼痛控制下渐进负重。',
    outcome: '14 天后屈膝 115°、伸膝 0°，HSS 68 分，独立步行 100 m。',
    tip: '松解术后的窗口期只有几周，活动度训练频次必须写清每日 3~4 次；只写 qd 会前功尽弃。'
  },
  {
    key: 'rotatorCuff', variant: '巨大撕裂', title: '肩袖巨大撕裂修复术后（保护期延长）', meta: '男 62 岁 · 撕裂 5.5 cm · 术后 6 周',
    chief: '左肩袖巨大撕裂修复术后 6 周，仍需保护。',
    hpi: '6 周前关节镜下行左肩袖巨大撕裂（5.5 cm）修复，术者要求保护期延长至 8 周。现被动前屈 90°、外旋 25°，禁止主动抬举。',
    exam: '左肩被动前屈 90°、外旋 25°；冈上肌等长收缩 2 级；Neer 征阳性。',
    assess: 'Constant 38 分；VAS 4 分；被动前屈 90°。',
    diag: '左肩袖巨大撕裂修复术后（保护期延长）。',
    plan: '继续悬吊与被动活动（前屈 ≤90°、外旋 ≤25°）；肘腕手主动活动；肩胛稳定训练；亚极量等长；禁止主动抬举至术后 8 周；训练后冰敷。',
    outcome: '8 周解除悬吊，12 周被动前屈 140°，24 周 Constant 72 分。',
    tip: '巨大撕裂的保护期与角度限制要按术者意见逐条写，不能套用常规肩袖方案，否则容易再撕裂。'
  },
  {
    key: 'acl', variant: '运动员回归', title: 'ACL 重建术后运动员回归运动评估', meta: '男 22 岁 · 足球专项 · 术后 9 个月',
    chief: '右膝 ACL 重建术后 9 个月，申请回归运动。',
    hpi: '9 个月前行右膝 ACL 重建，已完成分期康复。现无疼痛与肿胀，可完成慢跑与变向训练，希望回归比赛。',
    exam: '屈伸 0°~135°；Lachman 阴性；大腿周径差 0.5 cm；单腿跳对称指数 92%；Y 平衡测试前侧差值 3 cm。',
    assess: 'Lysholm 92 分；IKDC 88 分；跳跃试验患侧达健侧 92%；ACL-RSI 心理评分 76 分。',
    diag: '右膝 ACL 重建术后（回归运动期）。',
    plan: '专项变向与落地控制训练；离心力量与腘绳肌强化；平衡与反应性训练；逐步增加对抗强度；回归前完成等速肌力（≥90%）、跳跃试验（≥90%）与心理评估。',
    outcome: '4 周后跳跃对称指数 96%，经术者评估允许回归训练，佩戴护膝参加比赛。',
    tip: '重返运动不能只写时间，要写清肌力、跳跃对称指数与心理评分三条标准，这是病历里最容易被质控挑出的地方。'
  },
  {
    key: 'spinal', variant: '不完全性损伤', title: '颈髓损伤（C6，ASIA D）步行训练', meta: '男 44 岁 · 车祸伤 · 术后 10 周',
    chief: '外伤后四肢无力 10 周，可扶站。',
    hpi: '10 周前车祸致 C6 骨折伴脊髓损伤，行减压内固定。现双下肢可抗重力活动，可扶站 1 分钟，需助行器短距离行走。',
    exam: 'C6 以下痛觉减退；双下肢肌力 4 级、踝背屈 3 级；本体感觉减退；Romberg 征阳性；球海绵体反射存在。',
    assess: 'ASIA D 级（运动评分 68 分）；Barthel 65 分；10 米步行 28 s；Berg 32 分。',
    diag: '颈髓损伤（C6，ASIA D）；痉挛性截瘫；平衡障碍。',
    plan: '减重步行训练；下肢肌力与踝背屈强化；本体感觉与平衡训练（Romberg、单腿站立）；助行器至手杖过渡；痉挛管理与二便训练；跌倒预防。',
    outcome: '6 周后 10 米步行 16 s，Berg 44 分，手杖下室内独立行走。',
    tip: '不完全性损伤的重点是步行质量与跌倒风险，不是能否走；本体感觉与踝背屈决定步态，要在方案里点名。'
  },
  {
    key: 'tbi', variant: '颅骨缺损+癫痫', title: '颅脑外伤后颅骨缺损合并癫痫', meta: '男 34 岁 · 伤后 3 个月 · 住院 21 天',
    chief: '颅脑外伤去骨瓣减压术后 3 个月，右侧肢体无力伴发作性抽搐。',
    hpi: '3 个月前颅脑外伤行去骨瓣减压，术后 1 个月出现 2 次全面性抽搐，服抗癫痫药控制。现右侧肢体无力，认知反应慢，颅骨缺损区需保护。',
    exam: '右颞顶部颅骨缺损区凹陷；右上肢肌力 3 级、下肢 4 级；右巴氏征阳性；MoCA 20 分；GCS 15 分。',
    assess: 'MoCA 20 分；Barthel 60 分；右侧肌力 3~4 级。',
    diag: '颅脑损伤恢复期；颅骨缺损；外伤后癫痫；右侧偏瘫。',
    plan: '运动与认知训练同常规；颅骨缺损区避免受压与碰撞，训练时佩戴防护帽；制定癫痫发作应对流程并记录；避免过度疲劳与闪光刺激；抗癫痫药依从性宣教。',
    outcome: '21 天后 Barthel 75 分，MoCA 23 分，住院期间无癫痫发作。',
    tip: '颅骨缺损患者的体位与防护要写进护理计划；癫痫处理流程要写在方案里，不能只在病程里提醒一次。'
  },
  {
    key: 'copd', variant: '合并肺心病', title: '慢阻肺合并肺心病（家庭长期氧疗）', meta: '男 71 岁 · GOLD 4 级 · 住院 14 天',
    chief: '气促 8 年，加重伴下肢水肿 1 个月。',
    hpi: '慢阻肺 8 年，近 1 年反复加重。1 个月前出现双下肢水肿、夜间不能平卧，诊断肺心病。现静息 SpO₂ 89%，已开始长期家庭氧疗。',
    exam: '颈静脉充盈，桶状胸，双肺呼吸音低；心率 96 次/分，P2 亢进；双下肢凹陷性水肿（+）。',
    assess: '6 分钟步行 150 m；mMRC 4 级；CAT 28 分；静息 SpO₂ 89%；PaO₂ 54 mmHg。',
    diag: '慢阻肺（GOLD 4 级）；慢性肺源性心脏病；慢性呼吸衰竭。',
    plan: '长期氧疗每日 ≥15 h、流量 1~2 L/min，目标 SpO₂ 88%~92%；低强度间歇有氧（Borg 11~13）；呼吸训练与气道廓清；下肢水肿管理与利尿剂依从性宣教；禁止高流量吸氧。',
    outcome: '14 天后 6 分钟步行 190 m，SpO₂ 92%，水肿减轻；出院继续家庭氧疗。',
    tip: '肺心病患者吸氧浓度不能高，目标 88%~92% 要写死；运动强度降一档，间歇训练比持续训练安全。'
  },
  {
    key: 'cardiac', variant: 'CABG 术后', title: '冠脉搭桥术后心脏康复（胸骨愈合期）', meta: '男 63 岁 · 三支病变 · 术后 3 周',
    chief: '冠脉搭桥术后 3 周，活动后气促。',
    hpi: '3 周前三支病变行 CABG（左乳内动脉加大隐静脉），术后恢复平稳。现平地步行 200 m 感气促，胸骨切口处有牵拉感，不敢用力。',
    exam: '胸骨正中切口愈合良好；双肺清；心律齐；双下肢取血管区轻度肿胀；静息心率 76 次/分。',
    assess: '6 分钟步行 280 m；NYHA 2 级；危险分层中危（LVEF 48%）；Borg 3 级。',
    diag: '冠心病（CABG 术后）；心功能 2 级；高血压病 2 级。',
    plan: '术后 6~8 周内上肢提重物 ≤5 kg，避免扩胸与撑起动作；以步行为主的有氧训练 30 min、每周 5 次；下肢抗阻可早期开始，上肢抗阻延至 8 周后；呼吸训练与胸骨保护宣教；运动监测。',
    outcome: '12 周后 6 分钟步行 450 m，NYHA 1 级，恢复轻体力工作。',
    tip: 'CABG 康复的关键差别在上肢负荷限制与胸骨保护，方案里必须写清 6~8 周内不提重物。'
  },
  {
    key: 'amputation', variant: '大腿截肢', title: '大腿截肢术后（假肢能耗高、心血管风险）', meta: '男 64 岁 · 糖尿病足截肢 · 术后 8 周',
    chief: '左大腿截肢术后 8 周，假肢训练中易疲劳。',
    hpi: '8 周前因糖尿病足坏疽行左大腿截肢，残肢长度 22 cm。已装配临时假肢，步行 50 m 即感气促、出汗。',
    exam: '左残端愈合良好；残肢周径 45 cm；髋屈曲 20°、后伸 5°；残肢肌力 3 级；健侧肌力 5 级。',
    assess: 'Barthel 55 分；假肢下 6 分钟步行 60 m；Borg 5 级；LVEF 52%。',
    diag: '左大腿截肢术后；残肢屈曲挛缩；2 型糖尿病。',
    plan: '残肢塑形与肌力训练；俯卧位伸髋与髋伸肌强化；假肢步态训练分次进行（每次 10~15 min，每日 2~3 次）；有氧训练（轮椅、上肢功率车）提升心肺；能量保存技术与心血管监测。',
    outcome: '8 周后假肢步行 150 m，Borg 3 级，Barthel 70 分。',
    tip: '大腿截肢的步行能耗明显高于小腿，训练要分次短时；心肺评估不能省，很多患者是被心血管风险而不是残肢限制的。'
  },
  {
    key: 'handInjury', variant: '肌腱+神经', title: '手部肌腱合并神经损伤术后', meta: '男 38 岁 · 电锯伤 · 术后 6 周',
    chief: '右腕掌侧切割伤术后 6 周，手指屈曲受限伴麻木。',
    hpi: '6 周前电锯伤致右腕掌侧屈肌腱与正中神经断裂，行一期修复。固定期已结束，现患指屈曲不全，拇食中指麻木。',
    exam: '切口愈合良好，瘢痕质硬；示中指 TAM 120°；拇食中指掌侧痛觉减退，两点辨别觉 10 mm；大鱼际肌轻度萎缩；握力 10 kg。',
    assess: 'TAM 示指 120°；两点辨别觉 10 mm；握力 10 kg；QuickDASH 66 分。',
    diag: '右手屈肌腱合并正中神经损伤修复术后；感觉障碍；瘢痕粘连。',
    plan: '肌腱滑动与主动屈伸训练；瘢痕按摩与超声波；正中神经感觉再训练（触觉定位、材质辨别）；大鱼际肌电刺激与肌力训练；支具保护与感觉保护宣教；术后 12 周内避免暴力抓握。',
    outcome: '12 周后 TAM 165°，两点辨别觉 6 mm，握力 22 kg，可完成持筷与系扣。',
    tip: '肌腱加神经损伤要分别写运动与感觉两条线，恢复节奏不同；感觉丧失区的保护宣教必须写。'
  },
  {
    key: 'facialPalsy', variant: '重度+糖尿病', title: '重度面神经麻痹（HB V 级，合并糖尿病）', meta: '女 56 岁 · 糖尿病 8 年 · 病程 3 周',
    chief: '右侧口角歪斜、闭目不能 3 周。',
    hpi: '3 周前受凉后出现右面部完全性瘫痪，闭目不能，进食漏饭。糖尿病 8 年，血糖控制一般。已用激素与营养神经治疗。',
    exam: '右额纹消失、眼裂闭合不全（露白 6 mm）、鼻唇沟消失、口角明显下垂，鼓腮严重漏气；Bell 征阳性；House-Brackmann V 级。',
    assess: 'House-Brackmann V 级；闭目露白 6 mm；角膜荧光素染色见点状着色。',
    diag: '右侧重度周围性面神经麻痹（HB V 级）；2 型糖尿病；角膜上皮损伤。',
    plan: '眼部保护优先：人工泪液每 2 小时、夜间眼膏加眼罩，眼科随诊；面部肌肉功能训练低强度、避免过度用力；穴位按压；血糖管理与营养神经；3 个月复评，必要时行电生理评估。',
    outcome: '8 周后 HB III 级，闭目露白 2 mm，角膜着色消失。',
    tip: '重度面瘫第一优先是保角膜，不是练表情；糖尿病患者恢复慢且易留联动征，训练强度与预期都要写清楚。'
  },
  {
    key: 'vestibular', variant: '复位后残余症状', title: 'BPPV 复位后残余头晕（PPPD 倾向）', meta: '女 49 岁 · 复位后 3 周 · 门诊 · 疗程 6 周',
    chief: '耳石复位后仍有头昏、行走不稳 3 周。',
    hpi: '5 周前诊断右后半规管 BPPV，行 Epley 复位 2 次，变位试验已转阴。但仍有持续头昏、走路发飘，超市等人多环境加重，逐渐不敢出门。',
    exam: 'Dix-Hallpike 与 Roll 试验均阴性；无自发性眼震；Romberg 睁眼阴性、闭眼阳性；原地踏步偏斜；动态视敏度下降。',
    assess: 'DHI 52 分；单腿站立 8 s；HADS-A 11 分；动态步态指数 18/24。',
    diag: 'BPPV 复位后残余头晕；持续性姿势-知觉性头晕（PPPD）倾向；焦虑状态。',
    plan: '前庭康复：凝视稳定与习服训练每日 3~5 次；平衡与步态训练（多感觉条件、双重任务）；渐进暴露于诱发环境（超市、商场）；认知行为干预与放松训练；避免长期使用前庭抑制药。',
    outcome: '6 周后 DHI 18 分，单腿站立 20 s，可独立外出购物。',
    tip: '复位成功但患者仍晕，要考虑 PPPD，关键在渐进暴露加认知行为；只做复位或只开药都不会好。'
  },
  {
    key: 'neckback', variant: '椎间盘术后残余', title: '腰椎间盘髓核摘除术后（残余根性症状）', meta: '男 45 岁 · 术后 6 周 · 住院 18 天',
    chief: '腰椎术后右下肢麻木、行走乏力 6 周。',
    hpi: '6 周前因 L4/5 椎间盘突出行后路髓核摘除，术后腰痛明显缓解，但右小腿外侧麻木未消退，行走约 300 m 即感右下肢沉重。术后以卧床为主，未系统康复。',
    exam: '腰骶部手术瘢痕愈合良好，无红肿渗出；右侧 L5 支配区针刺觉减退；右胫前肌 4 级、踇背伸 4 级；直腿抬高右 60°，加强试验阴性。',
    assess: 'ODI 38%；NRS 腰痛 2 分、腿麻 4 分；6 分钟步行 260 m；单腿站立右 8 秒（健侧 22 秒）。',
    diag: '腰椎间盘突出症术后；右侧 L5 神经根残余症状；核心肌力下降。',
    plan: '术后 6 周起核心稳定训练（腹横肌与多裂肌激活、dead bug、鸟狗），每日 1 组；神经滑动训练（坐骨神经 slider）每日 2 组×10 次；步行耐力从 300 m 渐进至 1000 m；避免弯腰搬重物与连续久坐超过 40 分钟；宣教“术后麻木消退常晚于疼痛”。',
    outcome: '18 天后 ODI 22%，6 分钟步行 480 m，右小腿麻木范围缩小至外踝上。',
    tip: '术后病例的关键不是手术做得好不好，而是残余症状怎么归因、训练进度怎么排；要写清“术后第几周、能做什么、暂时不能做什么”。'
  },
  {
    key: 'ortho', variant: '合并深静脉血栓', title: '下肢骨折术后合并深静脉血栓（抗凝中康复）', meta: '女 58 岁 · 胫骨平台骨折术后 24 天 · 住院 21 天',
    chief: '左膝术后活动受限 24 天，小腿肿胀 5 天。',
    hpi: '24 天前行左胫骨平台骨折切开复位内固定，术后石膏固定 3 周。5 天前出现左小腿肿胀、胀痛，血管超声示腘静脉部分阻塞性血栓，已启动抗凝治疗。',
    exam: '左小腿周径较健侧 +3.2 cm，皮温略高，Homans 征可疑；左膝屈 55°、伸 -10°；股四头肌 3 级；足背动脉搏动可扪及。',
    assess: '左膝 ROM 55°/-10°；小腿周径差 3.2 cm；D-二聚体 2.8 mg/L；NRS 3 分。',
    diag: '左胫骨平台骨折术后；左下肢深静脉血栓（腘静脉，抗凝中）；膝关节功能障碍。',
    plan: '抗凝期间以踝泵、股四头肌等长收缩为主，暂不做强力被动牵伸、患肢按摩与长时间患肢下垂；医用弹力袜 20~30 mmHg；抬高患肢，避免膝下垫枕；每日固定位置测小腿周径；出现胸痛、气促、咯血立即停止训练并报告；抗凝达标后逐步增加负重与关节活动训练。',
    outcome: '3 周后小腿周径差 1.0 cm，膝 ROM 0°~95°，助行器下部分负重行走。',
    tip: '碰到深静脉血栓的病例，方案里必须写“哪些动作暂时不能做”——按摩、强力牵伸、患肢久站都会增加血栓脱落风险。'
  },
  {
    key: 'geriatric', variant: '跌倒后卧床衰弱', title: '高龄衰弱老人跌倒后（保守治疗、多重用药）', meta: '女 84 岁 · 跌倒后卧床 3 周 · 合并 6 种慢病 · 住院 20 天',
    chief: '跌倒后不能站立 3 周，乏力、食欲差。',
    hpi: '3 周前家中跌倒，家属拒绝手术，股骨颈骨折保守治疗，长期卧床。近 1 周咳嗽、食欲下降，体重下降 2 kg。长期服用降压、降糖、镇静催眠等 7 种药物。',
    exam: '神清但表情淡漠，回答切题；双肺底少量湿啰音；骶尾部 2 cm×1.5 cm 压红不褪（1 期压疮）；双下肢肌力 3 级；不能独坐。',
    assess: 'Barthel 25 分；Morse 跌倒评分 65 分（高危）；MNA-SF 7 分（营养不良）；握力 12 kg；起立-行走试验不能完成。',
    diag: '股骨颈骨折（保守治疗）；衰弱综合征；营养不良；骶尾部 1 期压疮；多重用药。',
    plan: '床上—坐—站渐进离床流程（摇高床头 30°→45°→床边坐 10 分钟→辅助站立）；坐位弹力带抗阻 2 组×10 次；蛋白质 1.2 g/kg/d 并口服营养补充；每 2 小时翻身、使用减压垫；与药师共同梳理镇静药与降压药（防体位性低血压）；出院前完成居家防跌倒改造清单。',
    outcome: '20 天后可床边坐 30 分钟、辅助下站立 30 秒，Barthel 40 分，压疮未进展。',
    tip: '高龄病例要写清“能不能离床、一天离几次”，而不是只写肌力训练；营养与用药梳理不进方案，训练量根本加不上去。'
  },
  {
    key: 'parkinson', variant: '冻结步态跌倒', title: '帕金森病（H-Y 3 期，冻结步态、反复跌倒）', meta: '男 71 岁 · 病程 8 年 · 近半年跌倒 4 次 · 住院 21 天',
    chief: '行走变慢、起步困难 3 年，近半年反复跌倒。',
    hpi: '8 年前诊断帕金森病，目前美多巴 250 mg 每日 4 次。近 3 年出现起步迟疑，近半年跌倒 4 次（其中 2 次在转身时）。家属诉“药效一过就走不动”。',
    exam: '面具脸，双上肢静止性震颤；双下肢肌张力齿轮样增高；H-Y 3 期；UPDRS-Ⅲ 34 分；后拉试验后退 3 步；10 米步行 18 秒；360° 转身 6 步。',
    assess: 'UPDRS-Ⅲ 34 分（开期）；Berg 34 分；TUG 22 秒；Morse 60 分。',
    diag: '帕金森病（H-Y 3 期）；冻结步态；跌倒高风险；剂末现象。',
    plan: '节律性听觉提示（节拍器 100 次/分）配合步态训练；大幅度动作训练（LSVT-BIG 改良）每日 30 分钟；转身分解训练（数拍分步转）；冻结发作时用重心转移+视觉地标跨步；训练安排在开期，记录开/关期与用药时间反馈神经内科；居家移除地毯、加装扶手。',
    outcome: '3 周后 TUG 16 秒，360° 转身 4 步，住院期间无跌倒。',
    tip: '帕金森的关键在开期关期——训练必须写在开期做，方案里要写清几点吃药、几点训练，否则家属照着做一定失败。'
  },
  {
    key: 'frozenShoulder', variant: '合并糖尿病', title: '冻结肩（合并 2 型糖尿病，双侧先后发病）', meta: '女 54 岁 · 糖尿病 8 年 · 右肩痛 5 个月 · 住院 14 天',
    chief: '右肩疼痛伴抬举受限 5 个月，夜间痛醒。',
    hpi: '5 个月前无明显诱因出现右肩痛，逐渐抬举困难，近 2 个月夜间痛醒 2~3 次。糖尿病 8 年，HbA1c 8.4%。左肩 3 年前有类似发作，自行缓解。',
    exam: '右肩主动与被动前屈 85°、外展 70°、外旋 10°（主动被动一致）；肩周多处压痛；三角肌无萎缩；Neer 与 Hawkins 试验阴性。',
    assess: '右肩 ROM 前屈 85°/外展 70°/外旋 10°；SPADI 68 分；NRS 夜间 6 分；HbA1c 8.4%。',
    diag: '右肩关节周围炎（冻结期）；2 型糖尿病（控制不佳）。',
    plan: '疼痛期以关节松动（Ⅰ~Ⅱ 级）、理疗与夜间体位为主，不做强力牵伸；钟摆与爬墙训练每日 3 组；外旋用毛巾棒辅助，痛感控制在 NRS ≤4；与内分泌科协同控制血糖（HbA1c 目标 <7.5%）；宣教病程 12~18 个月、合并糖尿病者恢复更慢。',
    outcome: '14 天后夜间痛 3 分，外旋 25°、前屈 105°，可完成梳头动作。',
    tip: '冻结肩合并糖尿病，一定要写“疼痛期不强行牵伸”和血糖控制——血糖不降，炎症期拉长，练了也白练。'
  },
  {
    key: 'knee', variant: '肥胖合并膝内翻', title: '双膝骨关节炎（肥胖、膝内翻，术前康复）', meta: '女 62 岁 · BMI 32.4 · 双膝 OA 5 年 · 住院 21 天',
    chief: '双膝疼痛、下蹲困难 5 年，近 1 年加重。',
    hpi: '双膝疼痛 5 年，上下楼明显，近 1 年步行约 200 m 即痛、需扶手。5 年内体重增加 12 kg。骨科建议减重后考虑关节置换。',
    exam: '双膝内翻约 8°，内侧关节线压痛；左膝屈 110°、右膝屈 100°，双膝过伸 -5°；股四头肌 4 级；浮髌试验阴性。',
    assess: 'WOMAC 52 分；步行 NRS 6 分；6 分钟步行 240 m；BMI 32.4。',
    diag: '双膝骨关节炎（K-L Ⅲ 级）；肥胖；膝内翻；股四头肌力量下降。',
    plan: '低冲击有氧（功率车、水中步行）每周 5 次、每次 30 分钟；股四头肌与臀中肌渐进抗阻，从 30% 1RM 起；膝内翻者试用足弓垫与内侧楔形垫；6 个月减重 5%~10%（约 5~8 kg），配合营养门诊；避免深蹲、爬楼与长时间跪位。',
    outcome: '3 周后 WOMAC 36 分，6 分钟步行 330 m，体重下降 2.1 kg。',
    tip: '骨关节炎病例最有说服力的是体重与步行距离两个数字；把减重写进康复方案，比多开两个理疗项目管用得多。'
  },
  {
    key: 'ankleSprain', variant: '慢性踝不稳', title: '慢性踝关节不稳（反复扭伤，业余篮球）', meta: '男 26 岁 · 右踝 2 年内扭伤 5 次 · 住院 12 天',
    chief: '右踝反复扭伤 2 年，运动时打软腿。',
    hpi: '2 年内右踝扭伤 5 次，最近一次 1 个月前，休息 1 周自行好转。现打球变向时踝部发虚、易再次扭伤，不敢全力跑动。',
    exam: '右外踝前下方轻压痛，前抽屉试验较健侧松弛，距骨倾斜试验阳性；单腿提踵 15 次（健侧 25 次）；单腿闭眼站立 8 秒（健侧 25 秒）。',
    assess: 'CAIT 14 分；单腿闭眼站立 8 秒；Y 平衡测试前伸差 6 cm；提踵 15/25 次。',
    diag: '右踝慢性不稳（功能性）；距腓前韧带陈旧损伤；腓骨肌力量下降。',
    plan: '平衡与本体感觉训练（单腿站→闭眼→软垫→抛接球）每日 10 分钟；腓骨肌抗阻（弹力带外翻）3 组×15 次；落地控制与变向训练；运动前贴扎或护踝过渡 3 个月；重返运动标准：单腿跳对称指数 ≥90%、Y 平衡三方向差 <4 cm。',
    outcome: '12 天后 CAIT 22 分，单腿闭眼站立 20 秒，提踵 22/25 次。',
    tip: '踝扭伤最怕“不痛就算好了”；慢性不稳的病例要写重返运动的具体阈值，不能写“恢复后可运动”这种空话。'
  },
  {
    key: 'chronicPain', variant: '合并焦虑与阿片减量', title: '慢性腰背痛（合并焦虑，阿片类药物减量期）', meta: '女 49 岁 · 腰痛 3 年 · 曲马多 1 年 · 住院 28 天',
    chief: '腰背部持续疼痛 3 年，伴入睡困难、情绪低落。',
    hpi: '3 年前搬重物后腰痛，逐年加重，多处就诊未见明确结构病变。1 年前开始服曲马多，现每日 200 mg，仍诉 NRS 7 分。近半年情绪低落、易惊醒，因痛明显减少活动。',
    exam: '腰椎活动度前屈 40°、后伸 10°；腰骶部广泛压痛但无明确痛点；直腿抬高阴性；神经系统查体阴性；Waddell 征部分阳性。',
    assess: 'NRS 7 分；ODI 56%；PHQ-9 14 分；GAD-7 12 分；CSI 62 分；睡眠 4 小时/夜。',
    diag: '慢性非特异性腰背痛；焦虑抑郁状态；阿片类药物依赖（减量期）；中枢敏化。',
    plan: '疼痛教育（解释中枢敏化与“越不动越痛”）；分级活动与步行配额（从每日 1500 步起、每周加 10%）；渐进抗阻与呼吸放松训练；睡眠卫生指导；与精神科、疼痛科协同制定曲马多每周减 20% 的计划；不把被动理疗作为主要手段。',
    outcome: '4 周后 NRS 4 分，ODI 38%，步行 4500 步/日，曲马多减至 80 mg/日。',
    tip: '慢性疼痛的病例不能只列理疗项目，要写“怎么让他动起来”的配额与心理协同；阿片减量必须有时间表和牵头科室。'
  },
  {
    key: 'dementia', variant: '血管性伴吞咽与跌倒', title: '血管性痴呆（合并吞咽障碍与反复跌倒）', meta: '男 78 岁 · 多发腔隙性梗死 · 近 1 年跌倒 3 次 · 住院 21 天',
    chief: '记忆力下降 2 年，近半年加重伴行走不稳。',
    hpi: '2 年前出现近事遗忘，呈阶梯式加重（每次小卒中后变差）。近半年行走拖步、跌倒 3 次，进食偶有呛咳。家属诉夜间起床找不到厕所。',
    exam: 'MMSE 17 分、MoCA 12 分；双下肢肌力 4 级，步态宽基拖步；双侧巴氏征阳性；洼田饮水试验 3 级。',
    assess: 'MMSE 17/30；MoCA 12/30；Barthel 55 分；洼田 3 级；Morse 55 分；TUG 24 秒。',
    diag: '血管性痴呆；脑小血管病；吞咽障碍（轻度）；跌倒高风险。',
    plan: '认知训练（定向、记忆卡片、日常事务排序）每日 20 分钟；步态与平衡训练（节拍提示、跨越障碍）；居家环境改造（夜间照明、防滑、床边便器）；进食糊状、慢速、每口 5 mL；照顾者培训（走失防范、跌倒后处理流程）；不安排高强度有氧。',
    outcome: '3 周后 Barthel 65 分，TUG 19 秒，无跌倒，洼田改善至 2 级。',
    tip: '痴呆病例的疗效真正落在照顾者身上——方案里必须有家属培训和环境改造，否则出院就回到原点。'
  },
  {
    key: 'cerebralPalsy', variant: '跟腱延长术后', title: '痉挛型双瘫脑瘫（双侧跟腱延长术后）', meta: '男 9 岁 · GMFCS Ⅱ 级 · 术后 3 周 · 住院 28 天',
    chief: '双足尖足行走 6 年，术后需恢复步行。',
    hpi: '出生时早产缺氧，2 岁会走后逐渐出现双足尖足、剪刀步。3 周前行双侧跟腱延长+内收肌松解，术后短腿石膏固定 2 周已拆除。',
    exam: '双踝背屈 0°（术前 -15°）；膝屈挛缩 20°；内收肌 Ashworth 2 级；独走 10 m 需监护、剪刀步；足跟可着地。',
    assess: 'GMFCS Ⅱ 级；GMFM-88 站立区 62%；踝背屈 0°；10 米步行 32 秒。',
    diag: '痉挛型双瘫脑性瘫痪（GMFCS Ⅱ）；双侧跟腱延长术后；双下肢痉挛。',
    plan: '术后 3 周开始渐进负重与站立训练；夜间踝足矫形器维持背屈 5°；腘绳肌与内收肌牵伸每日 2 次、每次 30 秒×3；步态训练重点足跟着地与步宽；肌力训练以臀中肌、胫前肌为主；用游戏化训练维持配合度。',
    outcome: '4 周后独走 50 m，10 米步行 22 秒，踝背屈 5°，GMFM 站立区 74%。',
    tip: '儿童病例要写清年龄、GMFCS 分级与术后第几周，训练要游戏化；矫形器佩戴时间比训练项目更容易被家长漏掉。'
  },
  {
    key: 'diabeticFoot', variant: '截趾后骨髓炎', title: '糖尿病足（第 1 趾截趾术后，伴骨髓炎）', meta: '男 63 岁 · 糖尿病 16 年 · 截趾术后 10 天 · 住院 30 天',
    chief: '右足第 1 趾截除术后 10 天，创面渗液。',
    hpi: '糖尿病 16 年，3 个月前右足底溃疡，自行换药未愈，进展为湿性坏疽，10 天前行第 1 趾截除。术后创面渗液较多，静脉抗生素治疗中。',
    exam: '右足第 1 趾残端创面 3 cm×2 cm、少量脓性渗出、周围红肿；足背动脉搏动减弱；10 g 尼龙丝检查双足均减退；足底压力集中于第 2~3 跖骨头。',
    assess: '创面 3 cm×2 cm；Wagner 3 级；ABI 右 0.72；HbA1c 9.3%；白蛋白 30 g/L。',
    diag: '糖尿病足（Wagner 3 级，第 1 趾截趾术后）；糖尿病周围神经病变；下肢动脉病变；营养不良。',
    plan: '免负重（前足减压鞋或全接触石膏，创面愈合前不直接负重）；创面换药每日或隔日、避免碘伏浸泡；踝泵与股四头肌训练维持近端肌力；定制鞋垫分散第 2~3 跖骨头压力；血糖与营养协同；每日检查足部皮肤。',
    outcome: '30 天后创面缩小至 1.2 cm×0.8 cm，无脓性渗出，HbA1c 8.1%，可穿减压鞋短距离行走。',
    tip: '糖尿病足的康复不是“练走路”，而是“什么时候不能练走路”——免负重期与减压方案写不清，创面永远不愈合。'
  },
  {
    key: 'paraplegia', variant: '合并压疮与泌尿感染', title: '胸段完全性脊髓损伤（合并骶尾部压疮与泌尿系感染）', meta: '男 41 岁 · T6 ASIA A · 伤后 4 个月 · 住院 30 天',
    chief: '双下肢不能活动 4 个月，骶尾部破溃 3 周。',
    hpi: '4 个月前车祸致 T6 骨折脱位、脊髓完全损伤。伤后长期卧床，3 周前骶尾部出现破溃，近 2 天发热 38.2℃、尿液浑浊。',
    exam: 'T6 以下感觉运动消失（ASIA A）；骶尾部 3 cm×4 cm Ⅲ 期压疮，达皮下、无骨外露；双下肢肌张力 Ashworth 2 级；留置导尿，尿液浑浊。',
    assess: 'ASIA A（T6）；压疮 3 cm×4 cm；体温 38.2℃；WBC 13.6×10⁹/L；CRP 68 mg/L；Barthel 20 分。',
    diag: 'T6 脊髓损伤（ASIA A）；骶尾部Ⅲ期压疮；泌尿系感染；神经源性膀胱。',
    plan: '感染期以床上被动活动、体位管理与抗感染为主，暂缓坐起加压；压疮减压（每 2 小时翻身、气垫床、患处免压）；感染控制后逐步床头抬高训练坐位耐受（每日 3 次、每次 15 分钟）；上肢抗阻与轮椅驱动训练；间歇导尿每 4~6 小时一次并记录残余尿；斜立床预防骨质疏松。',
    outcome: '4 周后体温正常、CRP 12 mg/L，压疮缩小至 2 cm×2.5 cm，可轮椅坐 2 小时，Barthel 35 分。',
    tip: '脊髓损伤合并压疮与感染时，训练要给减压与抗感染让路；坐起训练必须等感染控制和创面稳定，硬练只会加重。'
  },
  {
    key: 'distalRadius', variant: '合并 CRPS', title: '桡骨远端骨折术后（合并复杂性区域疼痛综合征）', meta: '女 56 岁 · 骨折术后 8 周 · 住院 21 天',
    chief: '右腕术后疼痛、肿胀明显 8 周，手指僵硬。',
    hpi: '8 周前右桡骨远端骨折行掌侧钢板内固定，术后 4 周起腕手肿胀加重，疼痛呈烧灼样，轻触即痛，夜间加重。外院理疗效果不佳。',
    exam: '右腕及手背弥漫性肿胀，皮肤发亮、皮温略高；轻触即痛（触诱发痛）；腕屈 20°、背伸 15°；手指近端指间关节屈曲受限；指甲与汗毛生长改变。',
    assess: 'NRS 8 分；PRWE 78 分；腕 ROM 屈 20°/伸 15°；手体积较健侧 +18%；符合 CRPS Budapest 标准 3 项。',
    diag: '右桡骨远端骨折术后；复杂性区域疼痛综合征（CRPS Ⅰ型）；腕手功能障碍。',
    plan: '与疼痛科协同（评估交感神经阻滞）；温和脱敏训练（棉絮→毛巾→不同质地）每日 3 次；镜像治疗每日 10~15 分钟；水肿控制（抬高、气压治疗、轻柔向心按摩）；关节活动在不诱发剧痛的范围内进行，不强拉；疼痛教育与心理支持。',
    outcome: '3 周后 NRS 4 分，手体积差 +8%，腕背伸 35°，PRWE 52 分。',
    tip: 'CRPS 最忌“痛就多练”——方案要写明脱敏的顺序与强度，以及什么情况下要转疼痛科做神经阻滞。'
  },
  {
    key: 'peripheralNerve', variant: '桡神经损伤', title: '桡神经损伤（肱骨骨折术后垂腕）', meta: '男 34 岁 · 肱骨中段骨折术后 3 个月 · 住院 24 天',
    chief: '右上肢外伤后手腕不能抬起 3 个月。',
    hpi: '3 个月前右肱骨中段骨折行钢板内固定，术后即出现垂腕、手指不能伸直、虎口区麻木。肌电图示桡神经不完全损伤。',
    exam: '右腕背伸 0 级、指总伸 1 级；肱桡肌 2 级；虎口区针刺觉减退；腕被动活动正常；上臂中段 Tinel 征阳性。',
    assess: '腕背伸 MMT 0 级、指总伸 1 级；握力 8 kg（健侧 42 kg）；DASH 62 分；EMG 示桡神经部分轴索损伤。',
    diag: '右桡神经损伤（肱骨骨折术后）；垂腕；虎口区感觉障碍。',
    plan: '腕手矫形器维持腕背伸 30°、掌指关节 0°；神经肌肉电刺激伸腕与伸指肌群每日 20 分钟；被动维持各关节活动度防挛缩；感觉再教育（闭眼辨识不同质地）；每 4~6 周复查肌力与 Tinel 进展；3~6 个月无恢复转手外科评估神经探查。',
    outcome: '6 周后腕背伸 3 级、指总伸 2 级，Tinel 征下移 4 cm，握力 16 kg。',
    tip: '周围神经损伤必须写清“观察窗口”和“复查节点”——3~6 个月不恢复要不要手术，是家属最关心也最容易拖的问题。'
  },
  {
    key: 'multipleSclerosis', variant: '复发后激素冲击', title: '多发性硬化（复发缓解型，急性期激素冲击后）', meta: '女 32 岁 · 病程 4 年（第 3 次复发） · 住院 25 天',
    chief: '左下肢无力、行走不稳 3 周。',
    hpi: '4 年前诊断多发性硬化，此前 2 次复发（视神经炎、右下肢麻木）恢复良好。3 周前感冒后出现左下肢无力、踩棉花感，已行甲泼尼龙 1 g×5 天冲击，症状部分缓解。',
    exam: '左下肢肌力 4 级；Romberg 睁眼尚稳、闭眼不稳；左下肢振动觉减退；跟膝胫试验左侧笨拙；Lhermitte 征阳性。',
    assess: 'EDSS 4.0；左下肢 MMT 4 级；TUG 18 秒；Berg 42 分；MFIS 58 分（疲劳明显）；6 分钟步行 320 m。',
    diag: '多发性硬化（复发缓解型，第 3 次复发，激素冲击后）；左下肢运动与本体感觉障碍；疲劳。',
    plan: '疲劳管理（能量节省技术、分段训练、避免高温）；核心与下肢渐进训练，单次不超过 30 分钟、RPE 11~13；平衡与本体感觉训练（闭眼站立、软垫、重心转移）；降温措施（训练环境 <25℃）；与神经内科协同疾病修饰治疗；情绪与睡眠筛查。',
    outcome: '25 天后 EDSS 3.0，TUG 13 秒，6 分钟步行 420 m，MFIS 40 分。',
    tip: '多发性硬化有两条红线要写进方案：别在高温下练（体温升高 0.5℃ 就可使症状加重），疲劳管理优先于加量。'
  }
,
  {
    key: 'spineSurgery', title: '腰椎后路减压融合术后（L4/5，术后 5 天）', meta: '男 58 岁 · 腰椎管狭窄症 · 术后 5 天 · 住院 21 天',
    chief: '腰椎术后 5 天，腰背部疼痛伴行走受限。',
    hpi: '5 天前因 L4/5 椎管狭窄行后路减压椎间植骨融合内固定术，切口愈合良好，引流管术后 2 天拔除。现腰背部疼痛 VAS 5 分，翻身与坐起时加重，腰围保护下可床旁站立约 3 分钟。术前右下肢麻木较术后减轻，二便正常。',
    exam: '腰骶部切口愈合甲级，无红肿渗出；椎旁肌紧张，L4/5 棘突旁轻压痛；腰部活动度前屈 20°、后伸 5°；双下肢肌力 5 级；右小腿外侧针刺觉较术前改善；直腿抬高左 70°、右 60°；病理征未引出。',
    assess: 'VAS 5 分；腰部前屈 20°；腰围保护下 6 分钟步行 60 m；ODI 56%；Barthel 65 分。',
    diag: '腰椎管狭窄症术后（L4/5 后路减压融合内固定）；脊柱术后疼痛；核心肌群力量下降。',
    plan: '第一阶段（0~2 周）：踝泵 5 分钟/组×2 组、每日 3 次；股四头肌等长 10 秒×15 个、每日 3 次；轴向翻身与正确起坐训练；腰围保护下每日下地 3~4 次、每次 10~20 分钟；坐位不超过 30 分钟，不举超过 2 kg。多模式镇痛，踝泵与间歇充气加压预防血栓。',
    outcome: '21 天后 VAS 2 分，腰围保护下连续行走 500 m，坐位耐受 45 分钟，ODI 32%，独立完成床椅转移。',
    tip: '脊柱术后的方案要写清三件事：第几周、每次几个几秒、坐多久能不能弯腰。只写"腰背肌功能锻炼"既没法执行，也容易练出假关节。',
  },
  {
    key: 'spineSurgery', variant: '高龄长节段融合', title: '腰椎长节段融合术后（合并骨质疏松，术后 3 天）', meta: '女 76 岁 · 骨质疏松 T 值 -3.1 · 术后 3 天 · 住院 28 天',
    chief: '腰椎长节段融合术后 3 天，不能独立坐起。',
    hpi: '3 天前因退变性腰椎侧弯行 T10~L4 长节段融合，术中出血约 800 mL。骨密度 T 值 -3.1，既往椎体压缩骨折 1 次。术后引流已拔，现以卧床为主，翻身需协助。',
    exam: '切口愈合良好，引流口干燥；腰围保护下可床旁坐 5 分钟，起立时头晕；双下肢肌力 4 级、无肿胀；跟腱反射减弱。',
    assess: 'VAS 6 分；坐位耐受 5 分钟；MRC 总分 44 分；Barthel 35 分；Morse 跌倒评分 65 分；白蛋白 31 g/L。',
    diag: '退变性腰椎侧弯长节段融合术后；骨质疏松症（T 值 -3.1）；术后活动能力下降。',
    plan: '长节段手术后下地时间可延至 72 小时再评估；分步离床（床头 30°→45°→床边坐→辅助站立），每次监测血压防体位性低血压；腰围严格佩戴；床上踝泵、股四头肌等长与上肢抗阻维持肌力；抗骨质疏松药物与营养支持协同；防跌倒与环境改造；术后 5 周内避免腰部任何主动活动。',
    outcome: '28 天后可辅助下站立 1 分钟、助行器行走 100 m，坐位耐受 30 分钟，住院期间未跌倒。',
    tip: '长节段融合的高龄患者，下地不是越早越好——共识里短节段 24 小时、长节段可延至 72 小时。方案要写清分步离床与血压监测，否则第一次坐起就可能晕倒。',
  },
  {
    key: 'shoulderArthroplasty', title: '反式全肩关节置换术后（肩袖巨大撕裂，术后 3 周）', meta: '女 67 岁 · 肩袖巨大撕裂 · 术后 3 周 · 住院 14 天',
    chief: '右肩置换术后 3 周，主动抬举不能。',
    hpi: '3 周前因肩袖巨大撕裂合并肩关节骨关节炎行反式全肩关节置换，术后佩戴外展吊带。现被动前屈约 85°、主动前屈约 30°，夜间痛 VAS 4 分，切口愈合良好。',
    exam: '右肩切口愈合甲级；被动前屈 85°、外展 70°、外旋 20°；主动前屈 30°；三角肌肌力 3 级；腋神经支配区感觉正常；远端血运良好。',
    assess: '被动前屈 85°、外旋 20°；主动前屈 30°；VAS 4 分；Constant-Murley 32 分；DASH 62 分。',
    diag: '右反式全肩关节置换术后；肩关节活动受限；三角肌与肩袖肌力下降。',
    plan: '继续佩戴外展吊带至术后 4 周；被动前屈限制在肩胛平面 90° 内，禁纯外展超过 30°、禁后伸与内收过中线；6 周内不做主动内旋；4 周起三角肌等长训练，6 周起主动活动度，12 周起三角肌强化；冷敷每次 20 分钟、每日 3 次；肩胛骨稳定性训练。',
    outcome: '14 天后被动前屈 100°、外旋 30°，夜间痛 2 分，可完成健手辅助进食与梳洗。',
    tip: '反式置换不是"换个关节就能抬胳膊"——它的活动平面是肩胛平面，禁忌比全肩置换更多。方案里必须写清"禁纯外展超过 30°、禁手放背后"，方向写错可能把假体练脱位。',
  },
  {
    key: 'shoulderArthroplasty', variant: '合并糖尿病', title: '全肩关节置换术后（骨关节炎，合并糖尿病）', meta: '男 62 岁 · 2 型糖尿病 10 年 · 术后 5 周 · 住院 18 天',
    chief: '左肩置换术后 5 周，主动活动度进展缓慢。',
    hpi: '5 周前因原发性肩关节骨关节炎行全肩关节置换，术后按医嘱佩戴固定器 4 周。糖尿病 10 年，HbA1c 8.6%，切口愈合偏慢。现主动前屈 70°、外旋 15°，训练后肩部肿胀明显。',
    exam: '切口愈合乙级、已结痂；主动前屈 70°、外展 60°、外旋 15°，被动前屈 105°、外旋 30°；三角肌肌力 3+ 级；肩周轻压痛。',
    assess: '主动前屈 70°、外旋 15°；VAS 3 分；HbA1c 8.6%；Constant-Murley 48 分。',
    diag: '左全肩关节置换术后；2 型糖尿病（控制不佳）；肩关节活动受限。',
    plan: '以主动辅助活动为主并逐步过渡至主动活动；训练后冷敷与抬高控制肿胀；6 周起低负荷抗阻（弹力带从 30% 强度起）；与内分泌科协同控制血糖（HbA1c 目标 <7.5%）；训练安排在餐后 1~2 小时；每周评估切口愈合。',
    outcome: '18 天后主动前屈 95°、外旋 25°，肿胀减轻，HbA1c 7.9%，可完成穿衣与梳头。',
    tip: '肩置换合并糖尿病，最容易忽略的是"肿胀—活动度"的恶性循环：血糖不控、肿胀不退，活动度就上不去。方案里把血糖目标与冷敷抬高写在一起。',
  },
  {
    key: 'icuRehab', title: '脓毒症后 ICU 获得性衰弱（机械通气 12 天）', meta: '男 54 岁 · 脓毒症休克 · 机械通气 12 天 · 住院 30 天',
    chief: '重症救治后四肢无力 8 天，不能独坐。',
    hpi: '1 个月前因重症肺炎继发脓毒症休克入住 ICU，机械通气 12 天、镇静 9 天，已脱机拔管 8 天。现四肢无力，MRC 总分 36 分，床上翻身与坐起均需协助，进食需部分帮助。',
    exam: '神志清，可遵指令；双肺呼吸音低，未闻及明显湿啰音；四肢肌肉萎缩，MRC 总分 36 分；腱反射减弱；Braden 16 分；双下肢无水肿。',
    assess: 'MRC 36 分；RASS 0 分；CAM-ICU 阴性；握力右 12 kg、左 11 kg；坐位耐受 5 分钟；Barthel 25 分；白蛋白 30 g/L。',
    diag: 'ICU 获得性衰弱（ICU-AW）；重症肺炎恢复期；活动耐力下降；营养不良。',
    plan: '逐次核对开始标准（心率 40~120、收缩压 90~180、SpO₂ ≥90%、FiO₂ ≤60%）；床上被动关节活动每日 2~3 次，配合主动与辅助主动训练；床头抬高 30°→45°→60° 渐进坐位并监测血压；生命体征平稳且 48 小时无进展后使用斜立床；呼吸训练与有效咳嗽每日 2~3 次；蛋白质 1.2~1.5 g/(kg·d)。',
    outcome: '30 天后 MRC 52 分，床边坐 30 分钟，辅助下步行 80 m，6 分钟步行 180 m，Barthel 60 分。',
    tip: 'ICU-AW 的关键是每天算一次安全线：心率、血压、SpO₂、FiO₂、PEEP、升压药剂量，任一项超了当天就退一档。方案里不写这些数值，床旁根本不敢让患者下地。',
  },
  {
    key: 'icuRehab', variant: '气管切开伴吞咽障碍', title: '重症康复（气管切开状态，合并吞咽障碍）', meta: '女 71 岁 · 脑干出血术后 · 气管切开 · 住院 35 天',
    chief: '气切状态下四肢无力 20 天，不能经口进食。',
    hpi: '20 天前脑干出血行血肿清除，术后气管切开，机械通气 9 天后脱机，现气切套管留置（可堵管 30 分钟）。四肢无力，饮水呛咳，留置胃管鼻饲。',
    exam: '神志清楚、可遵指令；气切套管在位，分泌物中等；双肺底少量湿啰音；MRC 总分 32 分；咽反射减弱；四肢肌力 3 级。',
    assess: 'MRC 32 分；RASS 0 分；FOIS 2 级；EAT-10 26 分；白蛋白 31 g/L；坐位耐受 10 分钟。',
    diag: '脑干出血术后；气管切开状态；重度吞咽障碍；ICU 获得性衰弱。',
    plan: '气切管理（分泌物吸引、湿化、堵管训练每日 2 次逐步延长）；吞咽器官训练（冰刺激、舌肌与口颜面训练、门德尔松手法）；摄食训练自糊状 3~5 mL 起，体位 30°~90°，餐后保持坐位 30 分钟；呼吸训练与有效咳嗽；床上—坐位—斜立床渐进；营养支持协同。',
    outcome: '35 天后成功拔除气切套管，洼田 3 级（可进糊状 100 mL），MRC 44 分，辅助下站立 1 分钟。',
    tip: '气切加吞咽障碍的康复顺序不能反：先解决分泌物与气道保护，再谈经口进食。方案里写清堵管训练次数与进食体位，否则家属一喂就呛。',
  },
  {
    key: 'elbowStiffness', title: '肱骨远端骨折术后肘关节僵硬（术后 8 周）', meta: '女 45 岁 · 肱骨远端骨折 ORIF 术后 8 周 · 住院 21 天',
    chief: '右肘术后屈伸受限 8 周。',
    hpi: '8 周前跌倒致右肱骨远端骨折，行切开复位双钢板内固定，术后石膏固定 3 周。现肘屈 75°、伸 -35°，前臂旋前 60°、旋后 45°，活动后疼痛 VAS 5 分，梳头与系扣困难。',
    exam: '右肘屈 75°、伸 -35°（屈伸弧 40°）；旋前 60°、旋后 45°；肘后外侧轻压痛，无明显积液；尺神经支配区感觉正常，肘管 Tinel 阴性；握力 14 kg（健侧 26 kg）。',
    assess: '屈伸弧 40°（健侧 145°）；前臂旋转 60°/45°；VAS 5 分；DASH 58 分；握力 14 kg。',
    diag: '右肱骨远端骨折术后；肘关节僵硬；上肢功能受限。',
    plan: '抗重力主动与辅助主动屈伸每日 3~4 次、每次 10 个；轻柔被动每方向 3 组×10 个、每动作 10~20 秒，禁暴力；等长收缩 10 秒×20 次；夜间佩戴静态进展型夹板；瘢痕交叉按摩；训练后冰敷 20 分钟并抬高患肢；X 线确认骨折愈合后再逐步加抗阻。',
    outcome: '21 天后屈伸弧 75°（屈 110°、伸 -35°），前臂旋转 65°/55°，VAS 2 分，可完成梳头与系扣。',
    tip: '肘关节最容易"越练越僵"——粗暴被动推拿会诱发骨化性肌炎，活动度反而倒退。方案里要写轻柔被动、屈伸分开、每次 10~20 秒，还要写清出现尺侧麻木就停。',
  },
  {
    key: 'elbowStiffness', variant: '合并尺神经症状', title: '尺骨鹰嘴骨折术后（合并尺神经刺激症状）', meta: '男 38 岁 · 尺骨鹰嘴骨折张力带内固定 · 术后 6 周 · 住院 18 天',
    chief: '左肘术后屈伸受限，伴小指麻木 2 周。',
    hpi: '6 周前因尺骨鹰嘴骨折行张力带钢丝内固定，术后长臂石膏固定 4 周。近 2 周出现左小指与环指麻木，屈肘超过 90° 时加重。现屈 85°、伸 -30°。',
    exam: '左肘屈 85°、伸 -30°；肘后尺神经沟处 Tinel 征阳性；小指与环指针刺觉减退；手内在肌肌力 4 级；无明显爪形手。',
    assess: '屈伸弧 55°；尺神经支配区感觉减退；VAS 4 分；DASH 52 分；握力 18 kg。',
    diag: '左尺骨鹰嘴骨折术后；肘关节僵硬；尺神经卡压（轻度）。',
    plan: '停止持续屈曲位牵伸与长时间屈肘训练，改为屈伸交替、每次不超过 10~20 秒的轻柔活动；夜间伸肘位支具维持；营养神经药物与局部理疗；肌电图评估尺神经肘段传导；2 周无改善或肌力下降转手外科评估松解；避免肘后直接受压。',
    outcome: '18 天后麻木范围缩小，屈伸弧 80°，Tinel 征减弱，握力 22 kg。',
    tip: '肘部术后出现小指麻木，第一反应不是"多活动就好了"，而是先停持续屈曲。方案里把"停什么"写在"练什么"前面。',
  },
  {
    key: 'spasticity', title: '脑卒中后上肢痉挛（肉毒毒素注射后）', meta: '男 60 岁 · 脑梗死 8 个月 · MAS 3 级 · 住院 21 天',
    chief: '左侧肢体僵硬、屈肘屈腕明显 8 个月。',
    hpi: '8 个月前脑梗死致左侧偏瘫，近 3 个月屈肘与屈腕肌张力进行性增高，穿衣与清洗掌心困难，夜间偶有痉挛性疼痛。已完成 A 型肉毒毒素注射（屈肘、屈腕肌群），现为注射后第 5 天。',
    exam: '改良 Ashworth：屈肘 3 级、屈腕 3 级、膝伸 2 级、踝跖屈 2 级；Tardieu 踝 R1 0° / R2 10°；腱反射亢进；掌心潮湿、皱褶处轻度浸渍；Brunnstrom 上肢 Ⅲ 期。',
    assess: 'MAS 屈肘 3 级（注射前 4 级）；被动伸肘 -45°；Fugl-Meyer 上肢 22 分；护理操作时间约 15 分钟；痉挛痛 VAS 4 分。',
    diag: '脑梗死恢复期；左侧肢体痉挛状态（MAS 3 级）；掌心皮肤浸渍。',
    plan: '注射后 2~3 天开始目标肌群缓慢牵伸（每次 30 秒×3~5 组、每日 2 次）；良肢位摆放与夜间伸肘支具；拮抗肌（伸肘、伸腕）主动训练与任务导向训练；掌心清洁干燥与分指支具；1~2 周疗效达峰时强化穿衣与进食训练；每 4 周复评 MAS 与目标达成度。',
    outcome: '21 天后 MAS 屈肘 2 级、屈腕 2 级，被动伸肘 -20°，护理操作时间缩短至 6 分钟，痉挛痛 1 分。',
    tip: '肉毒毒素不是打完就完事——真正的窗口在注射后 1~2 周的达峰期，这段不做功能训练，药效就浪费了。方案里写清第几天开始牵伸、第几周强化。',
  },
  {
    key: 'spasticity', variant: '脊髓损伤下肢痉挛', title: '胸段脊髓损伤后下肢痉挛（合并踝关节挛缩）', meta: '男 35 岁 · T8 ASIA B · 伤后 10 个月 · 住院 28 天',
    chief: '双下肢僵硬、抽动 6 个月，踝背屈受限。',
    hpi: '10 个月前车祸致 T8 骨折脱位，ASIA B。近 6 个月双下肢痉挛频繁（每日约 10 次），影响轮椅转移与会阴清洁，夜间痉挛影响睡眠，踝背屈逐渐受限。',
    exam: '改良 Ashworth：膝伸 2 级、踝跖屈 3 级；踝被动背屈 -5°（R1 -10° / R2 0°）；踝阵挛持续 8 秒；皮肤完整；留置导尿管理中。',
    assess: 'MAS 踝跖屈 3 级；踝背屈 -5°；痉挛频次 10 次/日；Penn 痉挛频率评分 3 分；睡眠 5 小时/夜；SCIM Ⅲ 42 分。',
    diag: 'T8 脊髓损伤（ASIA B）；双下肢痉挛状态；踝关节跖屈挛缩。',
    plan: '先排查诱因（尿路感染、便秘、压疮、嵌甲）；踝跖屈肌群缓慢牵伸每次 30 秒×5 组、每日 2 次，配合夜间踝足矫形器维持中立位；膝伸肌与髋内收肌牵伸；站立架负重每日 2 次、每次 20 分钟；口服巴氯芬按医嘱调整；评估踝跖屈肌群肉毒毒素注射；膀胱管理与排便训练协同。',
    outcome: '28 天后踝背屈 5°，MAS 踝跖屈 2 级，痉挛频次降至 4 次/日，夜间睡眠 7 小时。',
    tip: '脊髓损伤的痉挛先找诱因：尿路感染、便秘、压疮、嵌甲，任何一个没处理，加多少抗痉挛药都压不住。方案第一条应该写"排查诱因"。',
  },
  {
    key: 'lymphedema', title: '乳腺癌术后右上肢淋巴水肿（Ⅱ 期）', meta: '女 52 岁 · 改良根治术+腋窝清扫+放疗 · 术后 14 个月 · 住院 20 天',
    chief: '右上肢肿胀 8 个月，伴沉重感。',
    hpi: '14 个月前因右乳腺癌行改良根治术并腋窝淋巴结清扫，术后完成化疗 6 周期与放疗。8 个月前出现右上肢肿胀，晨轻暮重，近 2 个月加重，衣袖变紧、戒指难以佩戴。曾自购压力袖套但佩戴不规律。',
    exam: '右上肢周径较健侧：腕上 10 cm +3.6 cm、肘下 10 cm +4.2 cm、肘上 10 cm +2.8 cm；皮肤略发硬，无红斑与皮温升高；Stemmer 征阳性；右肩前屈 120°、外展 110°；腋窝瘢痕轻度粘连。',
    assess: '周径差（腕上/肘下/肘上）3.6 / 4.2 / 2.8 cm；肩前屈 120°；握力 18 kg（健侧 26 kg）；DASH 42 分。',
    diag: '乳腺癌术后右上肢淋巴水肿（Ⅱ 期）；右肩关节活动受限；腋窝瘢痕粘连。',
    plan: 'CDT 强化期 2 周：手法淋巴引流每日 1 次、每次 40 分钟；多层低弹性绷带包扎（远端 30~40 mmHg、近端 15~20 mmHg），每日约 23 小时；皮肤清洁保湿，患肢禁测血压与抽血；穿戴绷带做肩前屈、外展与肘屈伸，每组 10~15 次、每日 2 组；腋窝瘢痕按摩；维持期改压力袖套 20~40 mmHg。',
    outcome: '20 天后周径差缩小至 1.8 / 2.2 / 1.4 cm，肩前屈 145°，可全天佩戴压力袖套，沉重感明显减轻。',
    tip: '淋巴水肿的核心是压力、引流、运动三件套同时做，只买压力袖套又不规律佩戴，等于没治。方案里写清每天戴几小时、什么时候升级压力。',
  },
  {
    key: 'lymphedema', variant: '反复丹毒发作', title: '淋巴水肿（反复丹毒发作，合并肩关节僵硬）', meta: '女 63 岁 · 保乳+腋窝清扫 · 丹毒 2 次 · 住院 24 天',
    chief: '左上肢肿胀 3 年，反复红肿发热 2 次。',
    hpi: '3 年前因左乳腺癌行保乳术加腋窝淋巴结清扫及放疗。术后 1 年出现左上肢肿胀，近 2 年丹毒发作 2 次（均需静脉抗感染），每次发作后肿胀加重。现肩前屈 95°，穿衣困难。',
    exam: '左上肢周径较健侧：腕上 10 cm +4.8 cm、肘下 10 cm +5.4 cm、肘上 10 cm +3.6 cm；皮肤增厚、色素沉着，无活动性红肿；Stemmer 征阳性；左肩前屈 95°、外展 85°、外旋 15°。',
    assess: '周径差 4.8 / 5.4 / 3.6 cm；肩前屈 95°；DASH 58 分；握力 14 kg；既往丹毒 2 次。',
    diag: '乳腺癌术后左上肢淋巴水肿（Ⅲ 期）；反复丹毒发作史；左肩关节僵硬。',
    plan: '先控制感染风险：皮肤每日清洁保湿、避免一切穿刺与外伤、做好指甲护理；丹毒发作期禁按摩与压力治疗，抗感染后再启动；CDT 强化期延长至 3~4 周，绷带压力从远端 20~30 mmHg 起步逐步递增；肩关节以主动辅助活动为主，配合 Ⅰ~Ⅱ 级关节松动；长期压力袖套 30~40 mmHg；体重管理与低盐饮食。',
    outcome: '24 天后周径差缩小至 3.4 / 3.8 / 2.6 cm，肩前屈 120°，住院期间无丹毒发作，掌握皮肤自查方法。',
    tip: '有丹毒史的淋巴水肿是"高危中的高危"：压力不能一上来就给足，感染期更不能按摩。方案要写清发作期停什么、缓解后从多大压力起步。',
  }
,
  {
    key: 'osteoporosis', title: '骨质疏松性椎体压缩骨折（T12，保守治疗）', meta: '女 72 岁 · 骨质疏松 T 值 -3.2 · 跌倒后 10 天 · 住院 21 天',
    chief: '跌倒后腰背痛 10 天，翻身困难。',
    hpi: '10 天前在卫生间滑倒臀部着地，随后腰背部剧痛，翻身与起坐困难。X 线示 T12 椎体压缩约 30%，MRI 压脂序列示新鲜骨折。DXA 示腰椎 T 值 -3.2、股骨颈 -2.8。既往无骨折史，长期户外活动少。',
    exam: '脊柱后凸，T12 棘突叩击痛阳性；身高较年轻时降低 4 cm；腰椎前屈 40°、后伸 5°；双下肢肌力 5 级、感觉正常；病理征阴性；Berg 24 分；MORSE 55 分。',
    assess: 'VAS 7 分；Berg 24 分；6 m 步速 0.62 m/s；握力 18 kg；FRAX 10 年主要骨折风险 32%。',
    diag: '骨质疏松性椎体压缩骨折（T12，新鲜）；原发性骨质疏松症（T 值 -3.2）；跌倒高风险。',
    plan: '急性期以镇痛、脊柱矫形器与体位管理为主，避免弯腰与脊柱前屈；床上踝泵与股四头肌等长训练；疼痛缓解后逐步离床，起坐采用轴线翻身侧起；2 周后启动低负荷抗阻（弹力带 50% 1RM）与平衡训练；抗骨质疏松药物加钙与维生素 D；居家防跌倒改造。',
    outcome: '21 天后 VAS 3 分，Berg 42 分，6 m 步速 0.85 m/s，支具保护下独立行走 300 m。',
    tip: '骨质疏松骨折最怕"痛就躺着"——卧床一周肌力就掉一截，还会加重骨丢失。方案里要写清几天内离床、怎么起坐，而不是只写"卧床休息"。',
  },
  {
    key: 'osteoporosis', variant: '激素性多发骨折', title: '糖皮质激素性骨质疏松（多发椎体压缩骨折）', meta: '女 58 岁 · 系统性红斑狼疮激素 8 年 · 3 处椎体骨折 · 住院 24 天',
    chief: '腰背痛反复 1 年，近 1 个月加重。',
    hpi: '系统性红斑狼疮长期口服泼尼松 15 mg/d 共 8 年。近 1 年反复腰背痛，1 个月前无明显外伤后加重。MRI 示 T8、L1、L3 三处压缩骨折（新旧不一），DXA 示腰椎 T 值 -2.9。',
    exam: '明显后凸，胸腰段多处叩击痛；身高较年轻时降低 7 cm；腰椎活动度前屈 35°、后伸 0°；双下肢肌力 4+ 级；Berg 20 分。',
    assess: 'VAS 8 分；Berg 20 分；6 m 步速 0.55 m/s；FRAX 10 年主要骨折风险 41%；MORSE 65 分。',
    diag: '糖皮质激素性骨质疏松；多发椎体压缩骨折（T8、L1、L3）；系统性红斑狼疮（激素维持中）。',
    plan: '与风湿科协同将激素减至最低有效剂量；支具保护与分段活动；避免任何脊柱前屈负荷训练，核心训练改为卧位等长与抗伸展模式；下肢抗阻与非负重有氧；强化平衡与防跌倒；抗骨质疏松药物按专科方案；补充钙与维生素 D。',
    outcome: '24 天后 VAS 4 分，Berg 36 分，助行器辅助下行走 200 m，未再新发骨折。',
    tip: '激素性骨质疏松的骨折风险独立于骨密度，T 值 -2.9 也可能多发骨折。方案里必须写"与风湿科协同减激素"，否则练得再好也追不上骨丢失。',
  },
  {
    key: 'sarcopenia', title: '肌少症（老年，握力与步速下降）', meta: '男 76 岁 · 2 型糖尿病 12 年 · 住院 21 天',
    chief: '乏力、行走变慢 2 年，近半年加重。',
    hpi: '近 2 年自觉乏力、提物困难、行走变慢，近半年体重下降 3 kg。每日蛋白质摄入约 45 g，久坐少动，无规律锻炼。',
    exam: '四肢肌肉体积减少，股四头肌明显；握力左 22 kg、右 24 kg；小腿围左 31 cm、右 31.5 cm；5 次起坐 14.2 s；6 m 步速 0.78 m/s；SPPB 7 分。',
    assess: '握力 24 kg（<28）；小腿围 31.5 cm（<34）；步速 0.78 m/s；SPPB 7 分；SARC-CalF 12 分；SMI（BIA）6.8 kg/m²；白蛋白 33 g/L。',
    diag: '肌少症（严重肌少症）；2 型糖尿病；营养不良风险。',
    plan: '抗阻训练每周 3 次（50%~70% 1RM、3 组×10~15 次），配合有氧 20 分钟与平衡 10 分钟；蛋白质提高至 1.2~1.5 g/(kg·d)（约 75~90 g/d）、三餐均匀分配，训练后补充乳清蛋白 20 g；补充维生素 D；训练安排在餐后 1~2 小时并监测血糖。',
    outcome: '21 天后握力 27 kg，5 次起坐 11.5 s，步速 0.92 m/s，SPPB 9 分，体重增加 1.2 kg。',
    tip: '肌少症的核心处方只有两味：抗阻训练和足够蛋白。方案里要写清每周几次、几组几次、每天几克蛋白——写"加强营养、适当运动"等于没写。',
  },
  {
    key: 'sarcopenia', variant: '合并CKD与肿瘤治疗后', title: '肌少症（合并慢性肾脏病与肿瘤治疗后）', meta: '女 68 岁 · 结肠癌术后化疗后 · CKD 3 期 · 住院 24 天',
    chief: '体重下降 6 kg，乏力明显 6 个月。',
    hpi: '结肠癌术后 1 年，完成辅助化疗 6 周期。近 6 个月体重由 58 kg 降至 52 kg，食欲差，行走 200 m 即需休息。eGFR 48 mL/min/1.73m²。',
    exam: '消瘦，四肢肌肉萎缩；握力左 15 kg、右 16 kg；小腿围 29 cm；5 次起坐 16 s；步速 0.65 m/s；SPPB 5 分。',
    assess: '握力 16 kg（<18）；小腿围 29 cm（<33）；SPPB 5 分；SMI 5.1 kg/m²；白蛋白 31 g/L；CRP 8 mg/L；eGFR 48 mL/min/1.73m²。',
    diag: '肌少症（严重）；结肠癌术后化疗后；慢性肾脏病 3 期；营养不良。',
    plan: '蛋白质按 1.2 g/(kg·d) 给予（CKD 3 期无需严格限蛋白），优先优质蛋白；能量 30 kcal/(kg·d)；抗阻训练从 40%~50% 1RM 起步、每周 2~3 次、2 组×10 次，配合步行；口服营养补充每日 2 次；监测肾功能与电解质；肿瘤随访同步。',
    outcome: '24 天后握力 19 kg，步速 0.78 m/s，SPPB 7 分，体重增加 0.8 kg。',
    tip: '合并慢性肾脏病的肌少症，最容易搞错的是蛋白量——CKD 3 期不是限蛋白的理由，1.2 g/(kg·d) 是安全的，但必须监测肾功能与电解质。',
  },
  {
    key: 'neurogenicBladder', title: '脊髓损伤后神经源性膀胱（过渡至间歇导尿）', meta: '男 42 岁 · T10 ASIA A · 伤后 5 个月 · 住院 28 天',
    chief: '双下肢不能活动 5 个月，留置导尿反复感染。',
    hpi: '5 个月前车祸致 T10 骨折脱位、脊髓完全损伤。伤后持续留置导尿，近 3 个月泌尿系感染 3 次，其中 2 次伴发热。',
    exam: 'T10 以下感觉运动消失（ASIA A）；留置导尿中，尿液浑浊；耻骨上无明显膨隆；肛门括约肌张力增高；球海绵体反射阳性；双下肢肌张力 Ashworth 2 级。',
    assess: '夹管试验残余尿 420 mL；膀胱容量 350 mL；尿常规 WBC 35/HP；尿培养大肠埃希菌 >10⁵ CFU/mL；SCIM Ⅲ 38 分。',
    diag: 'T10 脊髓损伤（ASIA A）；神经源性膀胱（逼尿肌-括约肌协同失调）；复发性泌尿系感染。',
    plan: '先按药敏抗感染 7~10 天控制感染；随后拔除留置导尿、过渡至清洁间歇导尿（每 4~6 小时一次，单次导尿量控制在 400 mL 以内）；使用亲水涂层导尿管；饮水计划每日 1800 mL、睡前 2 小时限水；盆底肌训练与排尿日记；完善尿动力学评估逼尿肌压力与顺应性。',
    outcome: '28 天后自主导尿 5 次/日，残余尿 180 mL，尿常规恢复正常，无发热，SCIM 提高至 46 分。',
    tip: '从留置导尿转间歇导尿，顺序是"先抗感染、再拔管、再定频次"。方案里要写清每次导尿量上限（400 mL）与饮水量，否则膀胱过度充盈会把上尿路拖坏。',
  },
  {
    key: 'neurogenicBladder', variant: '卒中后合并糖尿病', title: '脑卒中后神经源性膀胱（合并糖尿病）', meta: '女 69 岁 · 脑梗死 3 个月 · 糖尿病 14 年 · 住院 21 天',
    chief: '尿频、尿急伴漏尿 2 个月。',
    hpi: '3 个月前脑梗死致左侧偏瘫，近 2 个月出现尿频尿急、夜间漏尿，每夜起夜 4~5 次。糖尿病 14 年，HbA1c 8.9%，未留置导尿。',
    exam: '神清，左侧肢体肌力 3 级；下腹无膨隆；会阴部感觉正常；肛门括约肌张力正常；球海绵体反射正常。',
    assess: '残余尿 85 mL；排尿日记日间排尿 12 次、夜尿 5 次；尿常规 WBC 8/HP；HbA1c 8.9%；Barthel 55 分。',
    diag: '脑卒中后神经源性膀胱（逼尿肌过度活动）；2 型糖尿病；左侧偏瘫。',
    plan: '记录排尿日记并进行饮水管理（白天定时饮水、睡前 2 小时限水）；膀胱训练（定时排尿与延迟排尿，从 1 小时逐步延长至 3 小时）；盆底肌训练（主动收缩存在）；抗胆碱能药物按医嘱评估；血糖控制（HbA1c 目标 <7.5%）；残余尿持续 >100 mL 时评估间歇导尿。',
    outcome: '21 天后日间排尿 8 次、夜尿 2 次，漏尿明显减少，残余尿 45 mL，Barthel 65 分。',
    tip: '卒中后尿失禁不一定是"膀胱问题"，也可能与认知、移动能力和便秘有关。方案里要先写定时排尿与饮水管理，再谈药物，顺序反了效果很差。',
  },
  {
    key: 'pdoc', title: '脑外伤后慢性意识障碍（MCS，促醒治疗）', meta: '男 34 岁 · 颅脑外伤 4 个月 · CRS-R 11 分 · 住院 30 天',
    chief: '颅脑外伤后意识障碍 4 个月。',
    hpi: '4 个月前车祸致重型颅脑损伤，行去骨瓣减压。目前可自发睁眼、有睡眠-觉醒周期，对呼唤偶有转头，疼痛刺激可定位。气管切开已拔管，胃管鼻饲。',
    exam: 'GCS 8 分（E4V1M3）；CRS-R 11 分（听觉 2、视觉 3、运动 4、口部运动 1、交流 0、觉醒 1）；瞳孔对光反射存在；四肢肌张力增高（Ashworth 2 级）；病理征阳性；骶尾部皮肤完整。',
    assess: 'CRS-R 11 分（10 天内 5 次评估取最优）；微意识状态（MCS）；Braden 14 分；白蛋白 34 g/L。',
    diag: '慢性意识障碍（微意识状态 MCS）；颅脑外伤后遗症；吞咽障碍（鼻饲）。',
    plan: '多感官刺激（视、听、触、嗅、味）每日 2 次；音乐治疗每次 12 分钟、每日 2 次；rTMS 10 Hz 刺激左侧 DLPFC（80% RMT、每次 1000 脉冲、每日 1 次、连续 15 天）；被动关节活动每日 2~3 次；良肢位与每 2 小时翻身；吞咽与营养管理；家属参与呼唤训练。',
    outcome: '30 天后 CRS-R 15 分（出现稳定视觉追踪与遵嘱睁闭眼），可间歇堵管，无新发肺部感染。',
    tip: '促醒病例的疗效判断只有一个可靠指标：CRS-R。方案里要写清 10 天内评 5 次取最优——单次评分很容易把 MCS 误判成植物状态。',
  },
  {
    key: 'pdoc', variant: '气管切开植物状态', title: '脑出血后慢性意识障碍（气管切开，植物状态）', meta: '女 62 岁 · 脑出血 3 个月 · 气管切开 · 住院 35 天',
    chief: '脑出血后意识障碍 3 个月，气管切开。',
    hpi: '3 个月前高血压性脑出血行血肿清除加去骨瓣减压，术后气管切开。现可自发睁眼但无视觉追踪，疼痛刺激仅回缩，无遵嘱动作。',
    exam: 'GCS 6 分（E4V1M1）；CRS-R 6 分（听觉 1、视觉 1、运动 2、口部运动 1、交流 0、觉醒 1）；气管切开套管在位、痰量多；四肢肌张力 Ashworth 3 级；骶尾部 1 期压红。',
    assess: 'CRS-R 6 分（无反应觉醒综合征 UWS）；痰培养铜绿假单胞菌；白蛋白 30 g/L；Braden 12 分；双侧踝阵挛阳性。',
    diag: '慢性意识障碍（无反应觉醒综合征 UWS）；脑出血后遗症；气管切开状态；营养不良。',
    plan: '气道管理优先（气囊压力 25~30 cmH₂O、每日评估痰液性状、按需吸痰）；抗感染与气道廓清；多感官刺激与音乐治疗；被动关节活动每日 3 次，防挛缩与足下垂；每 2 小时翻身并使用气垫床；tDCS 阳极刺激 DLPFC（2 mA、20 分钟、每日 1 次、连续 15 天）；营养支持（25~30 kcal/(kg·d)、蛋白 1.2~1.5 g/(kg·d)）；家属沟通预后。',
    outcome: '35 天后 CRS-R 8 分（出现疼痛定位），痰量减少，压红消退，无新发肺炎。',
    tip: '植物状态的康复不是"天天做刺激"，而是先把气道、皮肤、营养三件事做扎实——一次并发症就能把几个月的促醒成果抹掉。',
  }
,
  {
    key: 'achilles', title: '跟腱断裂微创修复术后（术后 6 周）', meta: '男 32 岁 · 羽毛球运动中断裂 · 术后 6 周 · 住院 14 天',
    chief: '右跟腱修复术后 6 周，踝背屈受限、行走跛行。',
    hpi: '6 周前羽毛球后退蹬地时突发右足跟断裂感，当日行微创修复术。术后步行靴固定，第 4 周起去除楔子，现靴内已平放，可拄单拐行走，切口愈合良好。',
    exam: '右跟腱走行轻压痛、修复处增厚；踝跖屈 40°、背屈 0°（健侧 50°/20°）；单足提踵不能完成；小腿周径较健侧 -2.5 cm。',
    assess: '踝背屈 0°（健侧 20°）、跖屈 40°；小腿周径差 2.5 cm；单足提踵 0 次；VISA-A 32 分。',
    diag: '右跟腱断裂修复术后；踝关节背屈受限；小腿三头肌萎缩。',
    plan: '脱靴后做轻柔主动跖屈至全范围，背屈不超过靴内允许范围；弹力带抗阻跖屈、内翻、外翻各 15 次×3 组；坐位提踵 15 次×3 组；功率车 15 分钟；步态再教育纠正膝过伸；7~8 周脱靴改鞋内后跟垫；冰敷每日 2 次。',
    outcome: '14 天后踝背屈 8°、跖屈 48°，可穿加垫普通鞋行走 200 m，坐位提踵 20 次，VISA-A 51 分。',
    tip: '跟腱术后的坑几乎都在时间点上：几周去楔子、几周脱靴、几周能跑，差一周就可能再断。方案里要写清第几周做什么，不能只写"逐步负重"。',
  },
  {
    key: 'achilles', variant: '保守治疗合并糖尿病', title: '跟腱断裂保守治疗（功能康复方案，合并糖尿病）', meta: '女 58 岁 · 非手术功能康复 · 糖尿病 9 年 · 伤后 4 周',
    chief: '左跟腱断裂保守治疗 4 周，行走困难。',
    hpi: '4 周前下楼梯时左跟腱断裂，因拒绝手术选择功能康复方案（步行靴加逐步负重）。糖尿病 9 年，HbA1c 8.2%，局部皮肤无破损。现靴内可部分负重，踝背屈受限。',
    exam: '左跟腱连续性可触及、无明显凹陷；踝跖屈 35°、背屈 -5°；小腿周径较健侧 -2.0 cm；足背动脉搏动可；足部皮肤完整，10 g 尼龙丝检查正常。',
    assess: '踝背屈 -5°、跖屈 35°；周径差 2.0 cm；HbA1c 8.2%；VISA-A 28 分。',
    diag: '左跟腱断裂（保守治疗中）；2 型糖尿病；踝关节活动受限。',
    plan: '按功能康复方案继续靴内负重与去楔子（每周 1 个）；避免主动背屈超范围；血糖控制（HbA1c 目标 <7.5%）以利腱愈合；足部每日检查与保护；第 6 周起弹力带抗阻；加强血栓预防与肿胀管理。',
    outcome: '4 周后踝背屈 5°、跖屈 45°，可脱靴短距离行走，HbA1c 7.6%。',
    tip: '保守治疗的跟腱断裂更依赖血糖与负重进度；糖尿病患者的腱愈合慢，去楔子节奏要比常规更保守，方案里要写清血糖目标。',
  },
  {
    key: 'patellofemoral', title: '首次髌骨外侧脱位（保守治疗 3 周）', meta: '女 19 岁 · 篮球运动受伤 · 保守治疗 3 周 · 住院 12 天',
    chief: '右膝髌骨脱位复位后 3 周，膝前痛伴不稳感。',
    hpi: '3 周前篮球变向时右膝髌骨外侧脱位，现场手法复位。MRI 示内侧髌股韧带部分撕裂、滑车发育正常（TT-TG 14 mm）。支具伸直位固定 2 周后开始活动。',
    exam: '右膝轻度肿胀，髌骨恐惧试验阳性、外推试验 2+；J 征可疑；股四头肌 4 级、臀中肌 3+ 级；单腿蹲诱发疼痛；浮髌试验阴性。',
    assess: 'VAS 4 分；Lysholm 62 分；Kujala 64 分；股四头肌 LSI 78%；单腿蹲疼痛 5/10。',
    diag: '右膝首次髌骨外侧脱位；内侧髌股韧带部分撕裂；股内侧肌与臀中肌力量不足。',
    plan: '股四头肌等长 20 次×4 组/日；直腿抬高 15 次×3 组；股内侧肌终末伸膝（0~15°）15 次×3 组；臀中肌侧抬腿 15 次×3 组；微蹲 0~30° 每次 30 秒×5 组；髌骨轨迹训练；冰敷每日 3 次；避免深蹲与膝内扣。',
    outcome: '12 天后 VAS 1 分，微蹲无痛，Lysholm 78 分，单腿蹲疼痛 1/10，臀中肌 4 级。',
    tip: '首次脱位的复发率约 30%~50%，能不能不再脱，取决于臀中肌和股内侧肌练到什么程度。方案里要写清组次与"疼痛 ≤3/10 才进阶"。',
  },
  {
    key: 'patellofemoral', variant: '跑者膝前痛', title: '髌股疼痛综合征（长跑爱好者，伴动态膝内扣）', meta: '男 34 岁 · 跑量每周 50 km · 病程 4 个月 · 住院 12 天',
    chief: '双膝前侧疼痛 4 个月，跑量增加后加重。',
    hpi: '4 个月前将跑量增至每周 50 km 后出现双膝前痛，下楼梯与久坐后起身明显，休息 2~3 天可缓解，恢复跑量后再发。无外伤与肿胀。',
    exam: '双膝 Q 角 18°；髌骨研磨试验双侧阳性；J 征阴性；股四头肌 4+ 级、臀中肌 3+ 级；单腿蹲至 30° 时出现膝内扣；足弓轻度塌陷。',
    assess: 'VAS 5 分（跑步时）；Lysholm 74 分；单腿蹲疼痛 4/10；Y 平衡前伸差 6 cm；跑量 50 km/周。',
    diag: '双侧髌股疼痛综合征；臀中肌力量不足伴动态膝内扣；轻度扁平足。',
    plan: '阶段性减量（跑量降至 50%、隔日跑）；股四头肌与臀中肌渐进强化（侧抬腿、蚌式、单腿硬拉 15 次×3 组）；单腿蹲纠正膝内扣（膝对准第二趾）；试用髌骨贴扎与矫形鞋垫；跑姿与步频指导；进阶标准为疼痛 ≤3/10 且单腿蹲无痛后每周加量不超过 10%。',
    outcome: '12 天后疼痛 2/10，Lysholm 86 分，单腿蹲无痛，跑量恢复至 30 km/周无加重。',
    tip: '跑者的髌股疼痛，减量和练臀一样重要——只练不停疼痛下不去，只停不练恢复跑量立刻复发。方案里要把每周加量不超过 10% 写死。',
  }
,
  {
    key: 'ankylosingSpondylitis', title: '强直性脊柱炎（中轴型，脊柱活动受限）', meta: '男 29 岁 · 病程 6 年 · BASDAI 5.8 · 住院 21 天',
    chief: '腰背部疼痛伴晨僵 6 年，颈背僵硬加重 3 个月。',
    hpi: '23 岁起腰骶部疼痛，晨僵约 60 分钟，活动后减轻。HLA-B27 阳性，骶髂关节 MRI 见双侧骨髓水肿。长期服塞来昔布，近 3 个月颈背僵硬加重、转颈受限。',
    exam: '颈椎前屈 35°、后伸 20°；Schober 试验 5.2 cm；枕壁距 4 cm；胸廓扩张度 2.5 cm；腰椎侧屈 15°；双髋“4”字试验阳性。',
    assess: 'BASDAI 5.8；BASFI 3.4；BASMI 4.2；胸廓扩张度 2.5 cm；CRP 18 mg/L；ESR 32 mm/h；6 分钟步行 420 m。',
    diag: '强直性脊柱炎（中轴型，活动期）；脊柱活动度与胸廓扩张受限。',
    plan: '关节活动度训练（颈椎各方向、胸椎伸展与旋转、髋伸展外展）每个动作 10 次、每日 2 次；扩胸与膈肌呼吸每次 8 分钟、每日 2 次；背伸肌群与髋伸肌训练；游泳每周 3 次；硬板床低枕与姿势教育；继续非甾体抗炎药并与风湿科讨论生物制剂。',
    outcome: '21 天后晨僵 25 分钟，BASDAI 3.9，胸廓扩张度 3.4 cm，枕壁距 2 cm，颈椎后伸 28°。',
    tip: '强直性脊柱炎最怕"痛就不动"，脊柱一旦融合就回不去了。方案里三件事必须每日常规：活动度、呼吸、姿势；随访要用胸廓扩张度和枕壁距做量化。',
  },
  {
    key: 'ankylosingSpondylitis', variant: '晚期强直伴髋受累', title: '强直性脊柱炎（晚期，脊柱强直伴髋关节受累）', meta: '男 48 岁 · 病程 22 年 · 胸廓扩张度 1.2 cm · 住院 24 天',
    chief: '腰背僵硬、弯腰转颈困难 10 余年，近 1 年髋部疼痛。',
    hpi: '26 岁起病，未规律锻炼，逐渐出现脊柱强直与后凸。近 1 年右髋疼痛、下蹲困难。X 线见双侧骶髂关节融合、腰椎竹节样改变、右髋关节间隙变窄。',
    exam: '颈椎各方向活动度约为正常的 20%；Schober 试验 2.0 cm；枕壁距 8 cm；胸廓扩张度 1.2 cm；右髋屈 70°、外展 15°、内旋 5°；双下肢肌力 4+ 级。',
    assess: 'BASDAI 3.2；BASFI 6.8；BASMI 7.4；胸廓扩张度 1.2 cm；6 分钟步行 280 m；肺功能 FVC 为预计值 68%。',
    diag: '强直性脊柱炎（晚期，脊柱强直）；右髋关节受累；限制性通气功能障碍。',
    plan: '以维持残留功能与呼吸训练为重点：呼吸训练（扩胸、膈肌、 incentivometer 式深吸气训练）每次 10 分钟、每日 3 次；颈椎与胸廓轻柔活动度训练，不追求幅度；髋周肌力与活动度训练；水中运动减轻负荷；评估髋关节置换指征并与风湿科、骨科协同；防跌倒与家居改造。',
    outcome: '24 天后胸廓扩张度 1.6 cm，6 分钟步行 340 m，FVC 提高至预计值 74%，右髋屈 85°。',
    tip: '晚期强直的康复目标要改：不是恢复活动度，而是保住呼吸功能和残留活动。方案里呼吸训练排在活动度前面，FVC 和胸廓扩张度才是关键指标。',
  },
  {
    key: 'shoulderInstability', title: '复发性肩关节前不稳（保守治疗）', meta: '男 24 岁 · 右肩脱位 4 次 · 病程 3 年 · 住院 14 天',
    chief: '右肩反复脱位 3 年，投掷时不敢发力。',
    hpi: '3 年前打篮球摔倒手撑地致右肩前脱位，手法复位。此后 3 年内再脱位 3 次（均为投掷或防守动作）。现抬举与外旋到末端时有要脱出去的感觉。',
    exam: '右肩主动前屈 165°、外展 160°、外旋 65°（被动 75°）；恐惧试验阳性、复位试验阳性；前抽屉试验 2+；Jobe 5 级；轻度肩胛动力异常。',
    assess: '恐惧试验阳性；外旋肌力 4+ 级（健侧 5 级）；QuickDASH 32%；WOSI 58%；既往脱位 4 次。',
    diag: '右复发性肩关节前不稳；盂唇损伤（Bankart）；肩袖与肩胛稳定肌力量不足。',
    plan: '第一阶段（0~2 周）：避免过顶与外旋末端动作，冷疗每日 3 次；肩袖与肩胛等长收缩（次最大力量）；姿势与肩胛稳定教育。第二阶段（3~6 周）：主动辅助到主动活动度，弹力带低负荷抗阻（内旋、外旋、划船各 15 次×3 组）；肩胛骨时钟运动。第三阶段（7~12 周）：渐进抗阻与本体感觉训练（闭链、振动棒），手持测力计评估。第四阶段：逐步加入投掷程序。',
    outcome: '14 天后恐惧试验减弱，外旋肌力 5 级，QuickDASH 16%，WOSI 78%，可完成非接触训练。',
    tip: '复发性脱位能不能不手术，取决于外旋肌力和肩胛控制练到什么程度。方案里必须写清禁止过顶与外旋末端发力，否则练一次脱一次。',
  },
  {
    key: 'shoulderInstability', variant: 'Bankart术后', title: '肩关节镜 Bankart 修复术后（术后 6 周）', meta: '男 31 岁 · 关节镜 Bankart 修复 · 术后 6 周 · 住院 12 天',
    chief: '右肩 Bankart 修复术后 6 周，外旋受限。',
    hpi: '6 周前行关节镜 Bankart 修复，术后吊带固定 3 周。现被动前屈 140°、外旋 40°，主动前屈 120°，无夜间痛，切口愈合良好。',
    exam: '右肩被动前屈 140°、外展 120°、外旋 40°；主动前屈 120°、外展 105°；外旋肌力 4 级；恐惧试验阴性。',
    assess: '外旋 40°（健侧 70°）；外旋肌力 4 级；QuickDASH 28%；Constant-Murley 68 分。',
    diag: '右肩关节镜 Bankart 修复术后；外旋活动度与肌力下降。',
    plan: '继续主动与主动辅助活动度训练，外旋逐步推进至 60°；弹力带内旋与外旋抗阻 15 次×3 组、每日 1 次；肩胛稳定训练；6 周起无限制 ADL，2 个月开始 2 kg 以内哑铃训练，3 个月俯卧撑；6 个月内避免过顶投掷。',
    outcome: '12 天后外旋 52°，主动前屈 145°，QuickDASH 14%，Constant 82 分。',
    tip: 'Bankart 术后的时间表是硬的：2 个月小哑铃、3 个月俯卧撑、6 个月才谈投掷。方案里把月份写死，比写"循序渐进"有用得多。',
  },
  {
    key: 'hipFracture', title: '股骨粗隆间骨折 PFNA 术后（术后 5 天）', meta: '女 78 岁 · 跌倒致粗隆间骨折 · 术后 5 天 · 住院 24 天',
    chief: '右髋骨折术后 5 天，不能独立站立。',
    hpi: '5 天前家中跌倒致右股骨粗隆间骨折，行 PFNA 内固定。术后第 2 天坐起，现助行器辅助下可站立约 30 秒。既往高血压、骨质疏松（T 值 -3.0）。',
    exam: '右髋切口愈合甲级；患髋屈 70°、外展 20°；患肢无明显短缩；股四头肌 3 级、臀中肌 3 级；双下肢无肿胀；骶尾部皮肤完整。',
    assess: 'Berg 12 分；MORSE 65 分；VAS 4 分；Barthel 35 分；骨密度 T 值 -3.0。',
    diag: '右股骨粗隆间骨折 PFNA 术后；骨质疏松症；跌倒高风险。',
    plan: '踝泵与股四头肌等长收缩每日 3 组；床上屈髋与主动助动训练；助行器下渐进负重行走每日 3~4 次、每次 5~10 分钟；臀中肌训练（侧卧外展、站立重心转移）；转移与如厕训练；居家防跌倒改造；抗骨质疏松治疗；间歇充气加压预防血栓。',
    outcome: '24 天后助行器独立行走 120 m，Berg 38 分，Barthel 65 分，可独立完成床椅转移与如厕。',
    tip: '髋部骨折术后最怕躺出并发症：卧床一周肌力掉两成，肺炎、血栓、压疮全来了。方案里要把下地次数和每次时长写清，而不是写"鼓励下床"。',
  },
  {
    key: 'hipFracture', variant: '合并认知障碍', title: '股骨颈骨折半髋置换术后（合并认知障碍）', meta: '女 85 岁 · 半髋置换 · 轻度认知障碍 · 术后 7 天',
    chief: '左髋半髋置换术后 7 天，配合训练困难。',
    hpi: '7 天前跌倒致左股骨颈骨折行半髋置换。既往阿尔茨海默病（MMSE 18），术后曾出现夜间谵妄。现需两人协助坐起。',
    exam: '左髋切口愈合良好；患髋屈 60°、外展 15°；股四头肌 3 级；MMSE 18；CAM 阴性；骶尾部 1 期压红。',
    assess: 'MMSE 18；Barthel 25 分；Morse 70 分；坐位耐受 5 分钟；白蛋白 32 g/L。',
    diag: '左股骨颈骨折半髋置换术后；阿尔茨海默病（轻度）；术后活动能力下降。',
    plan: '半髋禁忌体位宣教（屈髋 ≤90°、避免内收过中线与内旋），用图示并与家属同步；分步离床（床头 30°→45°→床边坐→辅助站立）；每日 3 次短时训练（每次 10 分钟）优于单次长时间；防跌倒与防脱位并重；每日 CAM 谵妄筛查；营养与蛋白质补充；照顾者培训。',
    outcome: '24 天后可辅助下站立 1 分钟、助行器行走 30 m，Barthel 40 分，无谵妄复发。',
    tip: '认知障碍患者的髋部骨折康复，训练要短、频、看得懂：一次 10 分钟、一天 3 次，配图示和家属同步。写"每日康复训练 1 小时"根本执行不了，还容易诱发谵妄。',
  },
  {
    key: 'aphasia', title: '脑卒中后 Broca 失语（表达困难）', meta: '男 56 岁 · 左侧额下回梗死 2 个月 · AQ 52 · 住院 28 天',
    chief: '脑卒中后不能说话 2 个月。',
    hpi: '2 个月前突发右侧肢体无力伴不能言语，CT 示左侧额下回后部梗死。现可发单音节与少量单词，能听懂简单指令，右手不能持物。',
    exam: '神志清；右侧中枢性面舌瘫；右上肢肌力 2 级；能执行一步指令；自发语非流畅、电报式；复述差；命名 4/20；阅读部分保留；书写不能。',
    assess: 'WAB：自发语 6、听理解 8.4、复述 4.2、命名 3.6、阅读 6.8、书写 2.0（AQ 52）；BDAE 2 级；PHQ-9 11 分。',
    diag: '脑卒中后 Broca 失语；右侧偏瘫；抑郁状态（轻度）。',
    plan: '听理解训练（单词与图片匹配、2~3 步指令）；命名训练（语义特征加音素提示）；旋律语调治疗；组句训练（由 2 词到 3 词）；沟通板辅助表达；家属培训（放慢语速、给足时间、不替患者说完）；每日 2 次、每次 30 分钟；PHQ-9 随访。',
    outcome: '28 天后命名 9/20，可完成 3 词短句，AQ 61，能用沟通板表达需求，PHQ-9 7 分。',
    tip: '失语症的训练强度要按正确率调：70%~80% 最合适，太难患者会放弃、太易没有进步。方案里写清每次 30 分钟、每日 2 次，比写"加强语言训练"有用。',
  },
  {
    key: 'aphasia', variant: 'Wernicke失语', title: '脑卒中后 Wernicke 失语（听理解障碍为主）', meta: '女 68 岁 · 左侧颞上回梗死 3 个月 · AQ 48 · 住院 28 天',
    chief: '脑卒中后听不懂话、答非所问 3 个月。',
    hpi: '3 个月前脑梗死，家属诉她能说但内容混乱，也听不懂别人说话。现言语流畅但内容空洞，常答非所问。',
    exam: '神志清；无偏瘫；自发语流畅但空洞、有错语；听理解差（不能完成一步指令）；复述差；命名 3/20；阅读与书写严重受损。',
    assess: 'WAB：自发语 9、听理解 4.2、复述 3.0、命名 3.0、阅读 3.5、书写 1.8（AQ 48）；BDAE 2 级。',
    diag: '脑卒中后 Wernicke 失语；听理解与语义处理障碍。',
    plan: '听理解训练从单字与实物匹配起始，配合手势与视觉提示；语义网络训练（分类、特征描述）；交流伴侣训练（图片、手势、简化句）；避免长句与快速指令；环境降噪；每日 2 次、每次 30 分钟；家属沟通策略培训。',
    outcome: '28 天后可完成 2 步指令，命名 7/20，AQ 55，能用图片表达 3 项需求。',
    tip: 'Wernicke 失语的关键不是让她多说，而是先把听理解补上来——听都听不懂，说得越多错得越多。方案里先写听理解训练，再写表达。',
  },
  {
    key: 'burn', title: '双手深度烧伤植皮术后（瘢痕挛缩）', meta: '男 34 岁 · 火焰烧伤 25% TBSA · 植皮术后 3 个月 · 住院 30 天',
    chief: '双手烧伤后瘢痕增生、手指屈曲受限 3 个月。',
    hpi: '3 个月前火焰烧伤 25% TBSA（深二度至三度），双手与双前臂行切痂植皮。创面已愈合，现瘢痕隆起发红、瘙痒明显，手指屈曲挛缩，不能完全握拳与伸指。',
    exam: '双手瘢痕面积约 6%，色红、厚度约 3 mm，VSS 11 分；瘙痒 NRS 6 分；腕背伸 20°（健侧 70°）；手指 TAM 120°（正常约 260°）；握力 6 kg。',
    assess: 'VSS 11 分；瘙痒 NRS 6 分；TAM 120°；握力 6 kg；DASH 72 分。',
    diag: '双手深度烧伤植皮术后；瘢痕增生；手指屈曲挛缩。',
    plan: '压力治疗（定制压力手套 20~25 mmHg、每日约 23 小时）加硅胶膜；抗挛缩位支具（腕背伸、掌指关节与指间关节伸展）夜间佩戴；瘢痕按摩每日 2 次、每次 10 分钟；关节活动度训练每日 3 次、每次 20 分钟，牵伸每次 30 秒×5 组；手功能训练（抓握、捏、对指、ADL 模拟）；超声波软化瘢痕、蜡疗改善活动度；冷敷与抗组胺药物缓解瘙痒。',
    outcome: '30 天后 VSS 8 分，瘙痒 3 分，TAM 175°，握力 11 kg，可完成进食与系扣。',
    tip: '烧伤瘢痕的康复是压力、支具、活动三件套，压力衣每天要戴 23 小时、坚持 6~12 个月，这一点最容易被患者放弃。方案里要写清佩戴时长与复诊调压时间。',
  },
  {
    key: 'burn', variant: '下肢烧伤合并PTSD', title: '双下肢烧伤后康复（合并关节挛缩与创伤后应激）', meta: '女 27 岁 · 热液烧伤 18% TBSA · 伤后 5 个月',
    chief: '双下肢烧伤后瘢痕紧绷、下蹲困难 5 个月。',
    hpi: '5 个月前热液烫伤双下肢 18% TBSA，部分区域植皮。创面愈合后瘢痕紧绷，腘窝与踝部挛缩，下蹲受限；夜间反复梦见受伤场景，回避谈论。',
    exam: '双下肢瘢痕面积约 10%，色暗红、厚度 2.5 mm，VSS 10 分；膝屈 100°（健侧 135°）；踝背屈 0°（健侧 20°）；膝屈曲挛缩 15°。',
    assess: 'VSS 10 分；膝屈 100°；踝背屈 0°；PCL-5 38 分（提示 PTSD 可能）；6 分钟步行 260 m。',
    diag: '双下肢烧伤后瘢痕增生；腘窝与踝关节挛缩；创伤后应激障碍（疑似）。',
    plan: '压力裤（20~25 mmHg、每日约 23 小时）；夜间膝关节与踝足静态支具维持伸展；腘窝与踝部牵伸每次 30 秒×5 组、每日 2 次；渐进负重与下蹲训练；水中运动减轻负荷；瘢痕按摩与超声波；PCL-5 阳性转心理科行创伤聚焦治疗；睡眠与情绪支持。',
    outcome: '30 天后膝屈 125°、踝背屈 8°，VSS 8 分，6 分钟步行 340 m，PCL-5 26 分。',
    tip: '大面积烧伤患者里，PTSD 比关节挛缩更常被漏掉——反复闪回、回避话题，会直接拖垮训练依从性。方案里加一条 PCL-5 筛查，比多练十分钟更有价值。',
  },
  {
    key: 'rheumatoidArthritis', title: '类风湿关节炎（双手，疾病活动期）', meta: '女 48 岁 · 病程 5 年 · DAS28 4.8 · 住院 21 天',
    chief: '双手小关节肿痛、晨僵 5 年，握持困难 3 个月。',
    hpi: '5 年前诊断类风湿关节炎，双手近端指间关节与掌指关节对称性肿痛，晨僵约 90 分钟。近 3 个月握力下降，拧毛巾与系扣困难。现服甲氨蝶呤 15 mg/周。',
    exam: '双手近端指间关节与掌指关节肿胀 8 个、压痛 12 个；晨僵 90 分钟；握力左 10 kg、右 12 kg；捏力 3 kg；腕背伸 40°；TAM 200°；无尺偏畸形。',
    assess: 'DAS28 4.8；HAQ 1.5；CRP 22 mg/L；ESR 42 mm/h；握力 12 kg。',
    diag: '类风湿关节炎（活动期，DAS28 4.8）；手关节功能障碍。',
    plan: '与风湿科协同调整用药；训练安排在晨僵缓解后；关节保护技术（大关节替代小关节、加粗手柄餐具）；轻柔全范围活动每关节 10 次×2 组；等长收缩起始，稳定后弹力带 30%~50% 1RM、10~15 次×2 组；低冲击有氧每周 3 次、每次 20 分钟；急性肿胀关节冷敷、夜间休息位夹板。',
    outcome: '21 天后晨僵 40 分钟，握力 16 kg，DAS28 3.6，HAQ 1.1，可完成系扣与拧毛巾。',
    tip: '类风湿的康复不能和药物抢时间：晨僵没缓解就练，只会加重炎症。方案第一句应该写训练安排在晨僵缓解后，第二句才是练什么。',
  },
  {
    key: 'rheumatoidArthritis', variant: '合并间质性肺病', title: '类风湿关节炎合并间质性肺病（运动耐量下降）', meta: '女 62 岁 · 病程 12 年 · 间质性肺病 · 住院 24 天',
    chief: '关节痛 12 年，活动后气促 1 年。',
    hpi: '12 年前诊断类风湿关节炎，长期用药。近 1 年活动后气促，爬 2 层楼即需休息，HRCT 示双下肺间质纤维化。双手关节畸形（尺偏）。',
    exam: '双手掌指关节尺偏、天鹅颈畸形；握力左 6 kg、右 8 kg；双下肺 Velcro 啰音；SpO₂ 静息 95%、步行后 88%；6 分钟步行 280 m。',
    assess: 'DAS28 3.9；HAQ 2.1；FVC 预计值 62%、DLCO 48%；6 分钟步行 280 m（SpO₂ 最低 88%）。',
    diag: '类风湿关节炎（合并间质性肺病）；限制性通气功能障碍；手关节畸形。',
    plan: '运动处方以间歇性低强度有氧为主（步行 3 分钟加休息 1 分钟，共 20 分钟），SpO₂ <88% 时吸氧或停止；呼吸训练（缩唇、腹式）每日 2 次；手功能以关节保护与辅助器具为主，避免高强度握力训练；监测血氧与疲劳；与呼吸科协同。',
    outcome: '24 天后 6 分钟步行 340 m，最低 SpO₂ 91%，HAQ 1.8，可完成日常自理。',
    tip: '类风湿合并肺纤维化，训练强度的天花板是血氧不是关节。方案里要写清 SpO₂ <88% 停止与间歇训练法，否则很容易练出低氧。',
  }

];

const DISEASE_KEYWORDS = [
  /* 新增病种的关键词故意收窄（只认术式/特征词），避免把普通脑卒中、糖尿病抢走 */
  { key: 'distalRadius', name: '桡骨远端骨折术后',
    words: ['桡骨远端', 'Colles', '史密斯骨折', '腕部骨折术后', '桡骨远端骨折', '腕部骨折', 'Colles骨折', '腕关节僵硬', '桡骨远端内固定', '腕屈伸受限', '握力下降'] },
  { key: 'lumbarPostop', name: '腰椎术后',
    words: ['腰椎术后', '椎间盘摘除', '椎管扩大', '腰椎融合', '腰椎内固定'] },
  { key: 'facialPalsy', name: '特发性面神经炎',
    words: ['面神经炎', '周围性面瘫', '面瘫', '闭目不全', 'House-Brackmann', '贝尔麻痹', '面神经麻痹', 'Bell麻痹', '额纹变浅', '鼻唇沟变浅', '面部僵硬', '鼓腮漏气', '示齿不对称'] },
  { key: 'shoulderHand', name: '肩手综合征',
    words: ['肩手综合征', '反射性交感神经'] /* 移除"CRPS"：与 chronicPain 撞词，数组前者 shoulderHand 误胜；CRPS 是更宽类目归 chronicPain。移除"手部肿胀"：外伤/感染/淋巴水肿都可能手肿，属泛化症状词，单看会把非肩手综合征患者误标；肩手综合征靠"肩手综合征/反射性交感神经"识别 */ },
  { key: 'dpgp', name: '糖尿病周围神经病变',
    words: ['糖尿病周围神经', '袜套样', '痛性神经病变', 'DPN'] },
  { key: 'icuAw', name: '重症后康复（ICU-AW）',
    /* 'ICU获得性' 与 'ICU 获得性' 只差一个空格，比对时已归一，保留一条即可（两条会双倍计分抢走 icuRehab） */
    words: ['ICU获得性', '重症后', '脓毒症后'] },
  { key: 'stroke', name: '脑卒中（偏瘫）',
    words: ['偏瘫', '肢体无力', '肢体活动不利', '言语不清', '吞咽障碍', '吞咽困难', '呛咳', '脑梗', '脑出血', '脑卒中', '半身不遂', '口角歪斜', '构音障碍', '脑梗死', '脑干梗死', '小脑梗死', '中风'] /* 移除"失语"：正主是 aphasia；加"吞咽困难/脑干梗死/小脑梗死"：前者与"吞咽障碍"同义，后两者"脑"与"梗"之间被字隔开，"脑梗"子串匹配不到 */ },
  { key: 'neckback', name: '颈肩腰腿痛',
    words: ['腰痛', '腰椎间盘', '颈椎', '坐骨神经', '放射痛', '颈肩', '腰突', '腿部麻木', '下肢麻木', '腰肌劳损', '颈椎病'] /* 移除"肩周"：正主是 frozenShoulder */ },
  { key: 'ortho', name: '骨科术后',
    words: ['置换', '骨折', '内固定', '关节镜', '半月板', '韧带重建'] /* 移除"术后/术后恢复"：泛化词会抢走所有带"术后"的专病（截肢/肩袖/脊柱等） */ },
  { key: 'geriatric', name: '老年慢病',
    words: ['糖尿病', '高血压', '冠心病', '老年', '乏力', '头晕', '慢病', '老年病',
      '癫痫', '症状性癫痫', '贫血', '缺铁性贫血', '睡眠障碍', '失眠', '动脉狭窄', '血管狭窄', '血管闭塞',
      '低钾', '低钠', '电解质紊乱', '反流性食管炎', '便秘', '泌尿系感染', '尿路感染', '泌尿道感染'] /* 移除与专病冲突的词：骨质疏松→osteoporosis、关节僵硬/挛缩→elbowStiffness/spasticity、肌张力障碍→spasticity、颅骨/植入物过泛 */ },
  { key: 'spinal', name: '脊髓损伤',
    words: ['脊髓损伤', '截瘫', '四肢瘫', '脊髓炎', '颈髓损伤', '胸髓损伤', '完全性瘫痪', '不完全性瘫痪', '尿潴留', '留置尿管'] },
  { key: 'parkinson', name: '帕金森病',
    words: ['帕金森', '肌强直', '运动迟缓', '姿势步态障碍', '面具脸', '小写征', '前冲步态'] /* 移除"震颤"：泛化症状词，特发性震颤/小脑性震颤等都含，单看会把非帕金森患者误标；靠"帕金森"病名及运动迟缓/肌强直等特异体征识别 */ },
  { key: 'frozenShoulder', name: '肩周炎（冻结肩）',
    words: ['肩周炎', '冻结肩', '肩关节活动受限', '上举困难', '外展受限', '五十肩', '粘连性关节囊炎', '梳头困难', '手背后受限', '肩关节周围炎'] /* 移除"肩痛/夜间肩痛"：症状词与 rotatorCuff 撞词，且"肩痛"让 frozenShoulder 双倍计分抢走肩袖患者；冻结肩靠"肩周炎/冻结肩/粘连性关节囊炎"等病名识别，夜间肩痛归 rotatorCuff */ },
  { key: 'knee', name: '膝骨性关节炎',
    words: ['骨性关节炎', '膝关节炎', '膝痛', '关节退变', '关节间隙变窄', '骨刺', '上下楼痛', '上下楼梯痛', '蹲起困难', '膝关节僵硬', '骨关节炎', '膝骨关节炎'] },
  { key: 'ankleSprain', name: '踝关节扭伤/不稳',
    words: ['踝关节扭伤', '踝扭伤', '外侧副韧带', '距腓前韧带', '反复扭伤', '踝不稳', '崴脚', '踝部肿痛', '踝关节松动', '反复崴脚'] },
  { key: 'chronicPain', name: '慢性疼痛综合征',
    words: ['慢性疼痛', '慢性肌痛', '纤维肌痛', '慢性疲劳', '复杂区域疼痛', 'CRPS', '带状疱疹后遗', '神经病理性疼痛'] },
  { key: 'dementia', name: '老年性认知障碍',
    words: ['认知障碍', '痴呆', '阿尔茨海默', '血管性痴呆', '记忆力下降', '定向障碍', '认知减退'] /* 移除"MMSE"：量表分在很多患者文本里都会出现，单看 MMSE 会把非痴呆患者误判为痴呆 */ },
  { key: 'cerebralPalsy', name: '脑性瘫痪',
    words: ['脑瘫', '脑性瘫痪', '痉挛型', '不随意运动型', '手足徐动', '剪刀步态', '踝阵挛', '运动发育落后', '尖足', '足尖着地', '肌张力高'] },
  { key: 'diabeticFoot', name: '糖尿病足',
    words: ['糖尿病足', '足部溃疡', '下肢血管病变', '坏疽', '足病', '足溃疡', '足趾发黑', '截趾', '足底胼胝', '足部破溃'] /* 移除"周围神经病变"：正主是 dpgp */ },
  { key: 'paraplegia', name: '截瘫',
    words: ['截瘫', '下肢瘫痪', '痉挛性截瘫', '双下肢无力', '二便失禁', '脊髓型颈椎病', '胸腰段', '下肢痉挛', '轮椅转移', '二便障碍', '截瘫康复'] },
  { key: 'multipleSclerosis', name: '多发性硬化',
    words: ['多发性硬化', '缓解复发', '时间多发性', '空间多发性', '视神经脊髓炎', 'NMO', '激素冲击', '视神经炎', 'EDSS', '寡克隆带', 'DMT', '多发硬化'] /* 移除裸"MS"：2 字符子串会撞上"MMSE"（m-MS-e）等，把只提了量表分的患者误判为多发硬化；特异词"多发性硬化/多发硬化/EDSS/寡克隆带"仍在，真患者不会漏 */ },
  { key: 'tbi', name: '颅脑外伤',
    words: ['颅脑外伤', '脑外伤', '颅脑损伤', '脑挫裂伤', '硬膜下血肿', '硬膜外血肿', '弥漫性轴索损伤', '去骨瓣减压', '创伤性脑损伤', 'TBI'] },
  { key: 'tha', name: '全髋关节置换术后',
    words: ['髋关节置换', '全髋关节置换', '髋关节置换术后', '全髋置换', '人工髋关节', '髋关节假体', '髋关节骨性关节炎', '半髋', 'THA'] /* 移除"半髋置换/股骨颈骨折"：半髋置换多用于股骨颈骨折，正主是 hipFracture */ },
  { key: 'tka', name: '全膝关节置换术后',
    words: ['膝关节置换', '全膝关节置换', '膝关节置换术后', '全膝置换', '人工膝关节', '人工膝关节置换', '膝关节假体', '膝关节骨性关节炎', 'TKA'] },
  { key: 'rotatorCuff', name: '肩袖修复术后',
    words: ['肩袖修复', '肩袖修补', '肩袖撕裂', '肩袖损伤术后', '肩峰成形', '肩关节镜术后', '肩袖修补术后', '外展无力', '抬举无力', '夜间肩痛', '肩袖损伤'] },
  { key: 'acl', name: '前交叉韧带重建术后',
    words: ['前交叉韧带', 'ACL重建', '交叉韧带重建', 'ACL术后', '韧带重建术后', '前交叉韧带断裂', '打软腿', '膝关节不稳', 'ACL 损伤', '运动时膝痛'] },
  { key: 'handInjury', name: '手外伤 / 肌腱修复术后',
    words: ['手外伤', '肌腱修复', '肌腱吻合', '屈肌腱损伤', '伸肌腱损伤', '指骨骨折', '断指再植', '手部开放性损伤', '手部挤压伤'] },
  { key: 'amputation', name: '截肢术后',
    words: ['截肢', '假肢', '义肢', '残肢', '残端痛', '幻肢痛', '小腿截肢', '大腿截肢', '前臂截肢', '截肢术后'] },
  { key: 'copd', name: '慢阻肺肺康复',
    words: ['慢阻肺', '慢性阻塞性肺疾病', '慢性阻塞性肺', '肺康复', '肺气肿', '呼吸康复', 'COPD', 'GOLD'] },
  { key: 'cardiac', name: '心脏康复（PCI / CABG 术后）',
    words: ['心脏康复', '冠脉支架', '支架植入', '冠脉搭桥', '冠状动脉旁路', '经皮冠状动脉', 'PCI术后', 'CABG', '心梗后', '心肌梗死后', '心梗', 'PCI'] },
  { key: 'vestibular', name: '前庭康复（眩晕）',
    words: ['眩晕', '发作性眩晕', '位置性眩晕', '耳石症', 'BPPV', '前庭', '后半规管', '变位试验', 'Dix-Hallpike', '眼震', '头晕伴恶心'] },
  { key: 'peripheralNerve', name: '周围神经损伤',
    words: ['周围神经损伤', '桡神经损伤', '尺神经损伤', '正中神经损伤', '腓总神经损伤', '神经断裂', '神经卡压', '垂腕', '垂足'] },
  { key: 'spineSurgery', name: '脊柱术后康复',
    words: ['腰椎术后', '脊柱术后', '融合术后', '椎间植骨', '腰椎管狭窄术后', '颈椎术后', '椎管扩大成形', '脊柱内固定', '腰围保护', '腰椎减压术后', '脊柱侧弯', '腰椎融合'] },
  { key: 'shoulderArthroplasty', name: '肩关节置换术后',
    words: ['肩关节置换', '反式肩关节置换', '全肩置换', '肩关节假体', 'rTSA', '肩置换术后', '肩关节置换术后'] },
  { key: 'icuRehab', name: '重症康复（ICU 获得性衰弱）',
    words: ['ICU获得性衰弱', 'ICU-AW', '重症康复', '脱机困难', '机械通气后', '四肢无力', '危重症', '气管切开', '长期卧床', '获得性衰弱', '重症监护'] },
  { key: 'elbowStiffness', name: '肘关节僵硬 / 肘部骨折术后',
    words: ['肘关节僵硬', '肘关节骨折术后', '肱骨远端骨折', '尺骨鹰嘴骨折', '桡骨头骨折', '肘关节松解', '肘部术后', '肘关节活动受限'] },
  { key: 'spasticity', name: '痉挛状态',
    words: ['痉挛状态', '肌张力增高', '改良 Ashworth', '肉毒毒素', '痉挛性', '关节挛缩', '巴氯芬', '肌张力障碍', '痉挛'] },
  { key: 'lymphedema', name: '淋巴水肿',
    words: ['淋巴水肿', '上肢肿胀', '乳腺癌术后', '腋窝淋巴结清扫', '压力袖套', '综合消肿', '患肢肿胀', '淋巴回流'] },
  { key: 'osteoporosis', name: '骨质疏松症',
    words: ['骨质疏松', '骨密度低', '脆性骨折', '椎体压缩性骨折', '抗骨质疏松', '骨量减少', '骨松', '跌倒骨折'] },
  { key: 'sarcopenia', name: '肌少症',
    words: ['肌少症', '肌肉减少', '骨骼肌指数', '握力下降', '小腿围', 'SARC-CalF', '肌肉衰减'] },
  { key: 'neurogenicBladder', name: '神经源性膀胱',
    words: ['神经源性膀胱', '排尿困难', '残余尿', '间歇导尿', '尿潴留', '膀胱管理', '膀胱功能障碍'] },
  { key: 'pdoc', name: '慢性意识障碍',
    words: ['慢性意识障碍', '植物状态', '微意识状态', '促醒', 'CRS-R', '意识障碍', '最小意识状态'] },
  { key: 'achilles', name: '跟腱断裂修复术后',
    words: ['跟腱断裂', '跟腱修复', '跟腱术后', '步行靴', 'Thompson', '跟腱断裂术后', '小腿三头肌', '提踵无力'] },
  { key: 'patellofemoral', name: '髌骨脱位 / 髌股疼痛',
    words: ['髌骨脱位', '髌股疼痛', '膝前痛', '髌骨不稳', '髌骨软化', '股内侧肌', '髌骨轨迹'] },
  { key: 'ankylosingSpondylitis', name: '强直性脊柱炎',
    words: ['强直性脊柱炎', '中轴型脊柱关节炎', 'HLA-B27', '骶髂关节炎', '竹节样脊柱', 'BASDAI', '晨僵'] },
  { key: 'shoulderInstability', name: '肩关节不稳',
    words: ['肩关节不稳', '复发性脱位', '肩关节脱位', 'Bankart', '恐惧试验', '盂唇损伤', '肩不稳'] },
  { key: 'hipFracture', name: '髋部骨折术后',
    words: ['髋部骨折', '股骨粗隆间骨折', 'PFNA', '半髋置换', '股骨颈骨折术后', '髋部术后', '股骨颈骨折'] },
  { key: 'aphasia', name: '失语症',
    words: ['失语', '失语症', '言语不能', '命名障碍', 'Broca', 'Wernicke', '找词困难'] },
  { key: 'burn', name: '烧伤后康复',
    words: ['烧伤', '烫伤', '瘢痕增生', '压力衣', '植皮', 'TBSA', '瘢痕挛缩'] },
  { key: 'rheumatoidArthritis', name: '类风湿关节炎',
    words: ['类风湿', '类风湿关节炎', '抗CCP', 'DAS28', '小关节肿痛', '对称性关节痛'] }
];
/* 匹配前归一：去空格与中英文标点，避免「PCI 术后」与「PCI术后」、「Colles 骨折」与「Colles骨折」因排版空格失配。
   只动用于比对的副本，原文与病历内容不受影响。 */
const normMatchText = (s) => String(s || '').toLowerCase().replace(/[\s，。；、,.!?！？\-–—()（）/／:：·]/g, '');
const detectDisease = (text) => {
  const t = normMatchText(text);
  let best = null, score = 0;
  DISEASE_KEYWORDS.forEach((d) => {
    let s = 0;
    d.words.forEach((w) => {
      const hit = t.indexOf(normMatchText(w)) >= 0;
      if (hit) s += w.length >= 4 ? 2 : 1; // 更长、更特异的关键词权重翻倍
    });
    if (s > score) { score = s; best = d.key; }
  });
  // 补充：bingli 模板 alias（268 条，来自 bingli 开源 57 份模板的 alias 字段）
  // 这些 alias 是各科室标准术语，如"心梗""房颤""STEMI""社区获得性肺炎"等。
  // 注意：只匹配能通过 DEPT_MAP 反查到我们康复科病种 key 的 alias。
  // DEPT_MAP 没覆盖的科室（cardiology/respiratory 等）的患者一般不会到康复科，
  // 所以反查不到就跳过，用我们自己的病种关键词兜底。
  // 来源：/tmp/bingli/packages/domain/src/template-data.ts（License: MIT）
  if (typeof BINGLI_ALIAS_HINTS !== 'undefined' && typeof DEPT_MAP !== 'undefined') {
    // 先预构建反向索引：dept → our keys[]（可能一个 dept 对多个 our key）
    const deptToOurKeys = {};
    Object.entries(DEPT_MAP).forEach(([ourKey, dept]) => {
      if (!deptToOurKeys[dept]) deptToOurKeys[dept] = [];
      deptToOurKeys[dept].push(ourKey);
    });
    Object.entries(BINGLI_ALIAS_HINTS).forEach(([dept, aliases]) => {
      const ourKeys = deptToOurKeys[dept];
      if (!ourKeys || !ourKeys.length) return; // 没覆盖的科室跳过
      let s = 0;
      (aliases || []).forEach((w) => {
        if (t.indexOf(normMatchText(w)) >= 0) s += w.length >= 4 ? 2 : 1;
      });
      if (s > 0 && s > score) {
        score = s;
        // 如果一个 dept 对应多个 our key，优先选分数最高的那个 our key 也匹配上的
        // 简单做法：取第一个 our key（DEPT_MAP 里顺序）
        best = ourKeys[0];
      }
    });
  }
  /* 未命中返回 null，不再静默套用「老年慢病」：调用方据此提示医生手选病种，
     而不是把一份老年慢病模板顶到膝关节炎、面瘫这类明确病种头上。 */
  return best || null;
};

/* ============================================================
   入院记录病种模板（一键预填，医生只改数字与细节）
   模板为临床书写范例骨架，具体数值需按患者实际修改
   ============================================================ */
const ADMIT_TEMPLATES = {
  stroke: {
    name: '脑卒中偏瘫',
    chief: '肢体活动不利伴言语欠清 __ 天。',
    present: '患者 __ 天前突发一侧肢体无力（伴言语含糊 / 饮水呛咳），于外院查头颅 CT 提示脑梗死（/脑出血），予相应治疗，病情稳定后转入我科。现患侧肢体活动不利，可扶站 / 不能独立行走，上肢抬举困难，手指抓握无力，言语欠清但可交流，饮水偶有呛咳，纳眠可，二便正常。',
    presentAlt: '患者 __ 天前无明显诱因出现一侧肢体活动不利，伴言语不清 / 饮水呛咳，于当地医院就诊，查头颅 CT / MRI 明确为脑血管病，予溶栓 / 抗血小板 / 改善循环等治疗，症状部分缓解。为进一步康复转入我科。病程中神志清，精神可，进食偶呛咳，大小便基本正常。',
    past: '高血压病史 __ 年，最高 ___/___ mmHg；糖尿病 __ 年。否认冠心病、房颤史。',
    personal: '吸烟 __ 年，约 __ 支/日；偶饮酒。',
    family: '家族史：__。',
    allergy: '否认药物及食物过敏史。',
    vitals: { t: '36.5', p: '78', r: '18', bp: '138/86', spo2: '97' },
    exam: '神志清，精神可，查体合作。双肺呼吸音清，未闻及干湿性啰音。心律齐，各瓣膜听诊区未闻及病理性杂音。腹软，无压痛。双下肢无水肿。',
    neuro: '患侧鼻唇沟变浅，伸舌偏斜。患侧上肢近端肌力 __ 级、下肢近端肌力 __ 级；肌张力改良 Ashworth __ 级；患侧肢体浅感觉减退；病理征（+ / -）。Brunnstrom 分期：上肢 __ 期、手 __ 期、下肢 __ 期。坐位平衡 __ 级。',
    tcm: { look: '神清，面色__，形体适中', tongueBody: '舌质__', tongueCoating: '苔__', pulse: '脉__', hearing: '语声欠清，无特殊气味', ask: '无恶寒发热，汗出正常，纳可，眠一般，二便调', pattern: '__证' },
    diagnoses: ['脑梗死恢复期', '偏瘫', '高血压病'],
    problems: ['患侧肢体运动功能障碍', '日常生活活动能力依赖（Barthel __ 分）', '平衡功能下降，跌倒风险高', '吞咽功能可疑异常'],
    goalsShort: '2 周内：Barthel 指数由 __ 分提高至 __ 分；可在监护下完成床椅转移。',
    goalsLong: '4 周内：可在助行器辅助下独立步行 __ m；回归家庭生活。',
    plan: 'PT：偏瘫肢体综合训练、坐站转移及平衡训练 30 min qd；OT：上肢及手功能作业训练、ADL 训练 30 min qd；ST：吞咽功能训练 20 min qd；物理因子：神经肌肉电刺激 20 min qd；中医：针刺、推拿各 1 次/日。'
  },
  neckback: {
    name: '颈肩腰腿痛',
    chief: '腰痛伴下肢放射痛 __ 月，加重 __ 天。',
    present: '患者 __ 前出现腰部（/颈肩部）疼痛，伴下肢（/上肢）放射痛，久坐、弯腰及咳嗽时加重，休息后稍缓解。曾行牵引、理疗，效果欠佳。纳眠一般，二便正常。',
    presentAlt: '患者 __ 前因劳累 / 退变出现腰背部酸胀疼痛，逐渐出现单侧肢体麻木、放射痛，行走及翻身时加重，卧床可减轻。自行口服止痛药物 / 外用膏药，症状反复。为系统康复就诊。纳眠可，二便正常。',
    past: '否认高血压、糖尿病史。',
    personal: '久坐 / 久站工作，缺乏规律锻炼。',
    family: '否认家族遗传病史。',
    allergy: '否认药物及食物过敏史。',
    vitals: { t: '36.4', p: '76', r: '18', bp: '126/78', spo2: '98' },
    exam: '神志清，精神可。脊柱生理曲度改变，病变节段棘突旁压痛（+），直腿抬高试验 __°（+），加强试验（+），患侧皮肤感觉减退。双下肢肌力 __ 级，病理征未引出。',
    neuro: '颈椎生理曲度变直，棘突旁压痛（__）；Spurling 试验（±）、臂丛牵拉试验（±）；直腿抬高左 __°、右 __°，加强试验（±）；股神经牵拉试验（±）；下肢肌力 __ 级，L4 / L5 / S1 支配区针刺觉（正常 / 减退），膝反射与跟腱反射（正常 / 减弱）；病理征未引出。',
    tcm: { look: '神清，面色可，步态缓慢', tongueBody: '舌淡红，边有齿痕', tongueCoating: '苔白', pulse: '脉沉细', hearing: '语声清晰，无特殊气味', ask: '无恶寒发热，汗出正常，纳可，眠可，二便调', pattern: '肝肾亏虚，风寒湿痹' },
    diagnoses: ['腰椎间盘突出症（__/__）', '坐骨神经痛'],
    problems: ['疼痛（VAS __ 分）', '腰椎活动度受限', '腰背肌力及核心稳定性不足', '步行耐力下降'],
    goalsShort: '2 周内：VAS 由 __ 分降至 __ 分以下；可连续步行 __ m。',
    goalsLong: '4 周内：疼痛基本缓解；掌握核心稳定及家庭训练方法，恢复日常生活。',
    plan: '牵引治疗（颈椎 15–20 min、腰椎 20–30 min）qd；中频电疗、蜡疗各 1 次/日；推拿松解软组织 qd；核心稳定与腰背肌训练（五点支撑、小燕飞）30 min qd；神经滑动与牵伸训练；物理因子：超声波（局部粘连）；宣教：避免久坐久站与弯腰负重，每 30–40 分钟变换体位，选择合适枕具、睡硬板床。'
  },
  ortho: {
    name: '骨科术后',
    chief: '关节置换 / 骨折内固定术后 __ 天，关节活动受限。',
    present: '患者因 __ 于 __ 天前行 __ 术，术后切口愈合良好，无红肿渗液。现关节屈曲约 __°、伸直 __°，行走需助行器辅助，负重时酸胀。纳眠可，二便正常。',
    presentAlt: '患者 __ 前因关节退变 / 外伤行手术治疗，术后按医嘱制动休养。近期复查切口愈合可，已拆线。现患肢活动度受限，肌力偏弱，行走及上下楼梯需辅助，负重时局部酸痛，无明显肿胀发热。为术后功能康复转入我科。',
    past: '原发关节病 __ 年；否认高血压、糖尿病史。',
    personal: '否认吸烟饮酒史。',
    family: '无特殊。',
    allergy: '否认药物过敏史。',
    vitals: { t: '36.6', p: '80', r: '18', bp: '132/80', spo2: '98' },
    exam: '切口愈合良好，无红肿、皮温正常，关节周围轻度肿胀。关节主动屈曲 __°、被动 __°，伸直 __°；股四头肌肌力 __ 级。',
    neuro: '术区切口愈合 __（甲级 / 乙级），无红肿渗出；患肢周径较健侧 __ cm；邻近关节主动 ROM __°~__°，被动 __°~__°；患肢肌力 __ 级；远端血运与感觉正常，毛细血管充盈 __ 秒；病理征未引出。',
    tcm: { look: '神清，面色可', tongueBody: '舌淡红', tongueCoating: '苔薄白', pulse: '脉弦', hearing: '语声清晰', ask: '纳可，眠可，二便调', pattern: '气滞血瘀' },
    diagnoses: ['关节置换 / 骨折内固定术后', '骨性关节炎 __ 期'],
    problems: ['关节活动度受限', '肌力下降', '步态异常，需助行器辅助', '局部疼痛（VAS __ 分）'],
    goalsShort: '2 周内：主动屈曲 ≥__°、伸直 0°；肌力 4+ 级；助行器辅助下步行 __ m。',
    goalsLong: '4 周内：弃助行器独立步行，上下楼梯需单手扶持。',
    plan: 'PT：关节活动度训练与关节松动 15 min qd、肌力训练（等长→等张→抗阻）、转移与下肢负重训练、助行器下步态训练 30 min qd；物理因子：训练后冷疗 15 min bid、神经肌肉电刺激；OT：ADL 训练与辅助器具（穿袜器、拾物器）使用指导；护理：抬高患肢消肿、切口观察、防跌倒与防脱位宣教；宣教：负重进度遵手术医师意见，训练后肿胀明显加重需减量并复诊。'
  },
  geriatric: {
    name: '老年慢病',
    chief: '乏力伴__ __ 天。',
    present: '患者 __ 天前出现乏力（/头晕 / 肢体酸痛），活动后加重，休息后稍缓解，伴纳差、睡眠欠佳。既往慢性病史多年，规律服药。纳眠一般，二便正常。',
    presentAlt: '患者老年，既往多种慢性病史，长期居家休养。近期自觉体力下降，活动耐量减低，伴肢体酸软 / 头晕，食欲及睡眠一般，生活自理能力较前减退。无明确急性外伤史。为改善体能、维持日常生活能力来院康复。',
    past: '高血压 / 糖尿病 / 冠心病等慢病史 __ 年，规律服药，控制情况__。',
    personal: '否认吸烟饮酒史。',
    family: '无特殊。',
    allergy: '否认药物过敏史。',
    vitals: { t: '36.5', p: '72', r: '18', bp: '135/82', spo2: '96' },
    exam: '神志清，精神稍弱，查体合作。心肺腹查体未见明显异常。四肢肌力 __ 级，无水肿。',
    neuro: '神志清，反应略迟缓；握力左 __ kg、右 __ kg；5 次起坐 __ 秒；起立-行走试验 __ 秒；单腿站立 __ 秒；Morse 跌倒评分 __ 分；MNA-SF __ 分；MMSE __ 分；病理征未引出。',
    tcm: { look: '神清，面色少华', tongueBody: '舌淡', tongueCoating: '苔薄白', pulse: '脉细弱', hearing: '语声低微', ask: '无恶寒发热，汗出正常，纳差，眠差，二便调', pattern: '气血两虚' },
    diagnoses: ['老年综合征（衰弱）', '原发慢病（高血压 / 糖尿病等）'],
    problems: ['体能下降，活动耐力差', '日常生活能力依赖', '跌倒风险', '慢病控制欠佳'],
    goalsShort: '2 周内：6 分钟步行距离提高 __ m；Barthel 提高 __ 分。',
    goalsLong: '4 周内：体能改善，可在社区环境独立活动，慢病指标达标。',
    plan: '低-中强度有氧训练（步行、功率车）20–30 min qd；抗阻训练（弹力带、坐站训练）20 min qod；平衡与防跌倒训练（单腿站立、重心转移、跨越障碍）15 min qd；柔韧性与关节活动度训练；慢病用药与指标监测（血压、血糖）；营养评估与蛋白补充建议；宣教：居家环境改造、夜间照明、辅助器具使用。'
  },
  spinal: {
    name: '脊髓损伤',
    chief: '外伤后肢体瘫痪伴二便障碍 __ 天。',
    present: '患者 __ 天前因 __ 致颈/胸脊髓损伤，受伤后立即出现损伤平面以下肢体瘫痪、感觉丧失，伴大小便失禁/尿潴留，已行 __ 手术/保守治疗，病情稳定后转入我科。现卧床为主，留置尿管/间歇导尿，二便管理困难，下肢痉挛明显。',
    presentAlt: '患者 __ 前因外伤 / 疾病致脊髓损伤，损伤平面以下运动、感觉功能障碍，经急性期救治后生命体征平稳。目前卧床，翻身、转移需辅助，下肢肌张力增高，排尿排便需导管或他人协助。为脊髓损伤恢复期康复转入我科。',
    past: '否认高血压、糖尿病史。',
    personal: '否认吸烟饮酒史。',
    family: '无特殊。',
    allergy: '否认药物过敏史。',
    vitals: { t: '36.6', p: '82', r: '18', bp: '128/76', spo2: '97' },
    exam: '神志清，精神可。损伤平面以下感觉丧失，双下肢肌力 0–1 级，肌张力痉挛性增高。病理征：损伤平面以下反射亢进。骶尾部皮肤完整。',
    neuro: '损伤平面（__ 节段）以下肢体痉挛性瘫痪，肌张力改良 Ashworth __ 级，感觉完全/不完全丧失，球海绵体反射 __，提睾反射 __。',
    tcm: { look: '神清，面色少华，肢体瘫软', tongueBody: '舌淡', tongueCoating: '苔白', pulse: '脉弱', hearing: '语声低微', ask: '无恶寒发热，纳可，眠可，二便异常', pattern: '督脉损伤，气虚血瘀' },
    diagnoses: ['脊髓损伤（__ 节段，完全/不完全性）', '痉挛性瘫痪', '二便障碍', '深静脉血栓高危'],
    problems: ['损伤平面以下运动/感觉功能完全/部分丧失', '痉挛（MAS __ 级）', '二便失禁/尿潴留', '皮肤压疮风险', '深静脉血栓高风险'],
    goalsShort: '2 周内：控制痉挛，无压疮/DVT；坐位平衡达 __ 级；间歇导尿依从性提高。',
    goalsLong: '3–6 个月：获得最大残存功能；掌握轮椅操作与转移技术；重建二便管理能力。',
    plan: '良肢位摆放与体位管理 q2h；各关节被动活动训练 bid（全范围、避免过牵）；牵伸训练预防挛缩；间歇性导尿 q4–6h 并记录尿量；气压治疗预防深静脉血栓 bid；痉挛管理（手法牵伸、抗痉挛体位，必要时按医嘱用药）；呼吸训练与有效咳嗽（颈段损伤者重点）；坐位平衡与轮椅减压训练；皮肤护理与压疮预防宣教。'
  },
  parkinson: {
    name: '帕金森病',
    chief: '肢体震颤伴运动迟缓 __ 年，加重 __ 月。',
    present: '患者 __ 年前无明显诱因出现一侧肢体静止性震颤、运动迟缓，逐渐波及双侧，伴肌强直、面具脸、前冲步态、小写征，日常生活动作变慢，影响穿衣、吃饭、行走。曾服 __ 药物，疗效__。纳眠可，二便正常。',
    presentAlt: '患者 __ 前出现右手动作变慢、写字变小，逐渐出现行走拖步、起步困难、翻身费力，伴便秘与嗅觉减退。服用左旋多巴后症状有改善，但出现药效波动。为步态与平衡训练入院。',
    past: '高血压 __ 年；否认糖尿病史。',
    personal: '否认吸烟饮酒史。',
    family: '否认家族遗传病史。',
    allergy: '否认药物过敏史。',
    vitals: { t: '36.5', p: '68', r: '18', bp: '130/80', spo2: '97' },
    exam: '神志清，面具脸，瞬目减少。双上肢静止性震颤（3–4 Hz），齿轮样肌强直，下肢铅管样强直。前冲步态，启步困难，转身缓慢。书写示小写征。',
    neuro: '四肢肌张力增高（改良 Ashworth 肘 __、膝 __ 级），静止性震颤（双侧），平衡功能差（Berg __ 分），UPDRS-Ⅲ __ 分。',
    tcm: { look: '神清，面具脸，步态前冲', tongueBody: '舌淡', tongueCoating: '苔白腻', pulse: '脉沉', hearing: '语声低微', ask: '无恶寒发热，纳可，眠可，二便调', pattern: '肝肾阴虚，虚风内动' },
    diagnoses: ['帕金森病（Hoehn-Yahr __ 级）', '冻结步态'],
    problems: ['静止性震颤（双侧）', '肌强直（上肢齿轮样/下肢铅管样）', '运动迟缓，日常生活动作慢', '步态异常（前冲步态，易跌倒）'],
    goalsShort: '2 周内：运动迟缓改善，穿衣、吃饭时间缩短 __%；步行安全提高。',
    goalsLong: '4 周内：掌握冻结步态启动技巧；回归家庭独立生活。',
    plan: '步态训练（视觉与听觉提示、节拍器、地面标记）30 min qd；姿势矫正与躯干旋转训练；平衡与重心转移训练；起坐与翻身训练；双任务训练；柔韧性与牵伸（屈肌群为重点）；训练安排在药效窗口内并记录开关期表现；宣教：居家清除障碍物、防跌倒、避免久坐，鼓励规律有氧运动。'
  },
  frozenShoulder: {
    name: '肩周炎（冻结肩）',
    chief: '肩关节疼痛伴活动受限 __ 月。',
    present: '患者 __ 月前无明显诱因出现肩关节酸痛，逐渐加重，夜间痛醒，主动和被动活动均明显受限（上举 __°、外展 __°、旋后 __°），梳头、穿衣、系腰带困难。曾口服非甾体抗炎药、理疗，效果欠佳。',
    presentAlt: '患者 __ 前肩部受凉或轻微外伤后出现疼痛，逐渐加重至夜间痛醒，穿衣、梳头、如厕困难，主动与被动活动均受限，外旋受限最明显。外院 MRI 排除肩袖全层撕裂，予理疗与口服药效果不佳。为关节松动与功能训练入院。',
    past: '高血压 __ 年；否认糖尿病史。',
    personal: '否认吸烟饮酒史。',
    family: '无特殊。',
    allergy: '否认药物过敏史。',
    vitals: { t: '36.4', p: '74', r: '18', bp: '122/74', spo2: '98' },
    exam: '肩关节前外侧压痛，三角肌轻度萎缩，主动上举 __°、被动 __°，外展 __°、被动 __°，旋后受限。Neer 征、Hawkins-Kennedy 征（+），疼痛弧 __°。',
    neuro: '患肩主动 / 被动前屈 __°、外展 __°、外旋 __°、内旋（手背后达 __ 椎体水平），主被动差值 __°；肩周压痛（结节间沟 / 冈下窝 / 肩峰下）；三角肌萎缩（±）；Neer 试验（±）、Hawkins 试验（±）；上肢肌力 __ 级，感觉正常。',
    tcm: { look: '神清，步态正常，肩活动受限', tongueBody: '舌淡红', tongueCoating: '苔白', pulse: '脉弦', hearing: '语声清晰', ask: '无恶寒发热，纳可，眠一般，二便调', pattern: '风寒湿痹，经络阻滞' },
    diagnoses: ['肩周炎（冻结肩）', '肩袖损伤（__ 级）'],
    problems: ['肩痛（VAS __ 分，夜间影响睡眠）', '肩关节活动严重受限（上举 __°）', 'ADL 依赖（穿衣、梳头困难）', '三角肌萎缩'],
    goalsShort: '2 周内：VAS 降至 __ 分以下；上举活动度增加 __°。',
    goalsLong: '4 周内：上举 ≥140°；ADL 独立完成。',
    plan: '关节松动术（Maitland III–IV 级，盂肱与肩胛胸壁关节）15 min qd；被动与助力活动度训练（前屈、外展、外旋、内旋）；牵伸训练（关节囊与胸小肌）bid；肩胛稳定与肩袖等长训练；训练后冷疗 15 min；物理因子：超声波、冲击波（按科室条件）；宣教：以耐受为度、避免暴力被动牵拉，坚持居家爬墙与体操棒训练。'
  },
  knee: {
    name: '膝骨性关节炎',
    chief: '膝关节疼痛伴活动受限 __ 年，加重 __ 月。',
    present: '患者 __ 年出现双膝/单膝酸痛，上下楼梯、久坐站起时加重，活动后缓解，近年逐渐加重，关节活动度减小，休息痛、夜间痛。X 线示关节间隙变窄、骨刺形成。保守治疗效果欠佳。',
    presentAlt: '患者 __ 前起病，单膝或双膝疼痛，上下楼与久蹲后加重，晨起僵硬多在 30 分钟内缓解，近 __ 月出现内翻畸形、行走距离缩短，长距离行走需扶手。X 线示 __。曾行理疗与关节腔注射，效果逐渐减弱。为综合康复入院。',
    past: '高血压 __ 年；否认糖尿病史。',
    personal: '否认吸烟饮酒史。',
    family: '无特殊。',
    allergy: '否认药物过敏史。',
    vitals: { t: '36.5', p: '78', r: '18', bp: '126/78', spo2: '97' },
    exam: '膝关节骨性膨大，髌骨上囊轻度肿胀，浮髌试验（-/+），髌股关节面压痛，McMurray 试验（+/-），研磨试验（+）。关节屈曲 __°、伸直 __°；股四头肌肌力 __ 级。',
    neuro: '双膝内翻 / 外翻 __°；屈 __°、伸 __°（过伸 __°）；关节线压痛（内侧 / 外侧）；浮髌试验（±）；髌骨研磨试验（±）；股四头肌 __ 级，大腿围度较健侧 __ cm；足背动脉搏动可。',
    tcm: { look: '神清，步态缓慢，膝骨性膨大', tongueBody: '舌暗红', tongueCoating: '苔白腻', pulse: '脉沉涩', hearing: '语声清晰', ask: '无恶寒发热，纳可，眠可，二便调', pattern: '肝肾亏虚，瘀血阻络' },
    diagnoses: ['膝关节骨性关节炎（Kellgren-Lawrence __ 级）'],
    problems: ['膝痛（VAS __ 分，上下楼加重）', '关节活动度受限（屈 __°/伸 __°）', '股四头肌肌力下降（__ 级）', '步行耐力下降'],
    goalsShort: '2 周内：VAS 降至 __ 分以下；可连续步行 __ m。',
    goalsLong: '4 周内：疼痛基本缓解；掌握股四头肌等长收缩家庭训练。',
    plan: '股四头肌与腘绳肌等长→抗阻训练 30 min qd；关节活动度与关节松动训练；有氧训练（功率车、水中步行）20–30 min qd；闭链训练（靠墙静蹲、台阶训练）；物理因子：中频电疗、蜡疗、超声波；OT：ADL 与关节保护技术指导；宣教：控制体重、避免久蹲与爬山，长距离行走使用手杖分担负荷。'
  },
  ankleSprain: {
    name: '踝关节扭伤/不稳',
    chief: '踝关节反复扭伤伴不稳 __ 月。',
    present: '患者 __ 月前首次踝关节外侧扭伤，当时肿胀、疼痛明显，未予正规康复，此后 __ 个月内反复扭伤 __ 次，快走、不平路面行走时明显，踝关节外侧不稳定感。现踝关节活动度尚可，但本体感觉差。',
    presentAlt: '患者 __ 前运动或行走时扭伤踝关节，外院 X 线排除骨折，予冷敷与护踝固定，症状缓解后未坚持训练。近 __ 月反复打软腿、扭伤 __ 次，走不平路面与下楼时明显，踝外侧轻度肿胀、压痛，单腿站立不稳。为改善踝关节稳定性与本体感觉转入我科。',
    past: '否认高血压、糖尿病史。',
    personal: '否认吸烟饮酒史。',
    family: '无特殊。',
    allergy: '否认药物过敏史。',
    vitals: { t: '36.4', p: '72', r: '18', bp: '118/72', spo2: '98' },
    exam: '踝关节外侧轻度肿胀，距腓前韧带起止点压痛（+），前抽屉试验（+/-），内翻应力试验（+/-）。ROM：踝背屈 __°、跖屈 __°、内翻 __°、外翻 __°。单腿平衡 __ 秒。',
    neuro: '外踝前下方压痛（±）；前抽屉试验（±）、距骨倾斜试验（±）；踝背屈 __°、跖屈 __°；单腿提踵 __ 次（健侧 __ 次）；单腿闭眼站立 __ 秒；外踝肿胀（±），皮肤完整。',
    tcm: { look: '神清，步态略跛行', tongueBody: '舌淡红', tongueCoating: '苔薄白', pulse: '脉缓', hearing: '语声清晰', ask: '无恶寒发热，纳可，眠可，二便调', pattern: '筋脉损伤，气血瘀阻' },
    diagnoses: ['踝关节慢性不稳定（外侧副韧带损伤后）'],
    problems: ['踝关节外侧不稳定（前抽屉试验 __）', '本体感觉差（单腿平衡 __ 秒）', '反复扭伤高风险', '距腓前韧带压痛（+）'],
    goalsShort: '2 周内：单腿平衡 ≥30 秒；本体感觉训练达标。',
    goalsLong: '4 周内：无主观不稳定感；可完成快走、跑步。',
    plan: '腓骨肌与胫前肌肌力训练（弹力带抗阻）30 min qd；本体感觉与平衡训练（单腿站立、平衡垫、不稳定面）20 min qd；踝关节活动度与关节松动训练；物理因子：超声波、中频电疗、训练后冷疗；功能性训练（变向、跳跃落地控制）；宣教：运动前佩戴护踝并充分热身，避免在不平路面快走。'
  },
  chronicPain: {
    name: '慢性疼痛综合征',
    chief: '慢性持续性疼痛伴疲劳 __ 月。',
    present: '患者 __ 月前出现全身/局部持续性疼痛，VAS 平均 __ 分，影响睡眠、工作、日常活动。曾于多科就诊，影像学及化验未见明显器质性病变。疲劳、晨僵、情绪低落伴发。纳眠一般，二便正常。',
    presentAlt: '患者 __ 前起病，疼痛范围逐渐扩大，呈持续酸胀或烧灼感，伴疲乏、睡眠浅、晨起僵硬，情绪紧张时加重。多次查血沉、C 反应蛋白与影像学未见明显异常，曾服止痛药效果不佳。为系统疼痛管理与功能训练入院。',
    past: '否认高血压、糖尿病史。无明确外伤史。',
    personal: '否认吸烟饮酒史。',
    family: '无特殊。',
    allergy: '否认药物过敏史。',
    vitals: { t: '36.5', p: '76', r: '18', bp: '128/78', spo2: '98' },
    exam: '神志清，查体欠合作，多部位压痛、结节，无肌力、感觉异常，病理征（-）。',
    neuro: '腰椎前屈 __°、后伸 __°；压痛点分布（广泛 / 局限），Waddell 征 __ 项阳性；直腿抬高试验阴性；神经系统查体未见定位体征；疼痛 NRS __ 分；睡眠 __ 小时 / 夜。',
    tcm: { look: '神清，面色少华', tongueBody: '舌黯', tongueCoating: '苔白', pulse: '脉弦细', hearing: '语声可', ask: '无恶寒发热，纳可，眠差，二便调', pattern: '肝郁脾虚，瘀血阻络' },
    diagnoses: ['慢性疼痛综合征 / 纤维肌痛'],
    problems: ['慢性持续性疼痛（VAS __ 分）', '睡眠障碍', '抑郁/焦虑躯体化', '功能受限'],
    goalsShort: '2 周内：VAS 降低 __ 分；睡眠质量改善。',
    goalsLong: '4 周内：疼痛控制良好（VAS __ 分以下）；恢复日常活动。',
    plan: '分级运动疗法（低强度有氧与水中运动起步，逐步加量）30 min qd；牵伸与放松训练（渐进性肌肉放松、腹式呼吸）；疼痛教育与认知行为干预；物理因子：中频电疗、热疗、经皮电刺激镇痛；OT：节律调整与能量保存技术、睡眠卫生指导；宣教：避免长期卧床与过度保护，建立规律作息与活动节律。'
  },
  dementia: {
    name: '老年性认知障碍',
    chief: '记忆力下降伴定向障碍 __ 年。',
    present: '患者 __ 年出现记忆力下降，忘记人名、刚发生的事、数字（如钱包钥匙），逐渐出现定向障碍（找不到家、走错楼），计算力、语言表达力下降。MMSE 入院 __ 分。日常生活能力下降，需家人监护。',
    presentAlt: '家属代述：患者 __ 前起病，近期记忆减退明显，重复提问、忘关煤气，外出迷路，情绪易激惹、夜间游走，日常生活需督促。头颅 MRI 示 __（脑萎缩 / 多发腔隙灶）。为认知康复与照护指导入院。',
    past: '高血压 __ 年；否认糖尿病史。',
    personal: '否认吸烟饮酒史。',
    family: '母亲/父亲有阿尔茨海默病史。',
    allergy: '否认药物过敏史。',
    vitals: { t: '36.6', p: '80', r: '18', bp: '132/82', spo2: '96' },
    exam: '神志清，记忆、定向、计算明显减退，语言流利性下降，命名 __/10，听理解可。四肢肌力 5 级，共济运动正常。病理征（-）。',
    neuro: 'MMSE __ 分、MoCA __ 分；定向力（时间 / 地点 / 人物）__；近事记忆 __；执行功能（画钟 / 连线）__；洼田饮水试验 __ 级；步态（宽基 / 拖步）；病理征（±）。',
    tcm: { look: '神清，反应迟钝', tongueBody: '舌淡', tongueCoating: '苔白', pulse: '脉沉细', hearing: '语声少', ask: '无恶寒发热，纳可，眠一般，二便调', pattern: '髓海不足，肾精亏虚' },
    diagnoses: ['阿尔茨海默病 / 血管性痴呆', '认知功能障碍（重度）'],
    problems: ['记忆力下降（近事记忆明显）', '定向障碍（时间/地点/人物）', 'ADL 依赖（Barthel __ 分）', '潜在走失/跌倒风险'],
    goalsShort: '2 周内：保持现有认知水平不衰退；家属照护能力提升。',
    goalsLong: '长期：维持 ADL 基本独立；延缓认知功能衰退速度。',
    plan: '认知训练（记忆、注意、定向、执行，由易到难）30 min qd；现实定向与怀旧治疗；日常生活能力训练（穿衣、进食、如厕分步提示）；肢体功能与平衡步行训练预防跌倒；音乐与手工等团体活动；照护者培训（沟通技巧、环境安全、行为问题应对）；宣教：居家标识化、防走失措施、规律作息。'
  },
  cerebralPalsy: {
    name: '脑性瘫痪',
    chief: '肢体痉挛伴运动发育落后 __ 年。',
    present: '患者出生时因 __（早产 / 窒息 / 黄疸）出现脑损伤，遗留痉挛型脑瘫（左侧偏瘫 / 双瘫 / 四肢瘫），表现为肢体肌张力增高、运动模式异常（剪刀步态 / 踝关节跖屈），运动发育落后于同龄儿。现 __ 岁，运动能力 __。',
    presentAlt: '患儿出生 __ 后有窒息抢救史，运动发育落后（__ 月抬头、__ 月独坐、__ 岁独走），双下肢肌张力增高、足尖着地，行走时双膝内收交叉、易跌倒。曾在儿童康复机构间断训练，效果有限。为进一步康复入院。',
    past: '早产儿 / 缺氧缺血性脑病 / 胆红素脑病病史。',
    personal: '无。',
    family: '无特殊。',
    allergy: '否认药物过敏史。',
    vitals: { t: '36.5', p: '86', r: '18', bp: '118/74', spo2: '98' },
    exam: '精神发育状态 __。四肢（单侧/双侧）肌张力增高（改良 Ashworth __ 级），病理性联合反应、共同运动，剪刀步态，踝阵挛（+/-）。GMFM __ 分。',
    neuro: 'GMFCS __ 级；双下肢肌张力 Ashworth __ 级；内收肌角 __°、腘窝角 __°、踝背屈 __°；剪刀步（±）、足尖着地（±）；病理征（±）；GMFM-88 __%。',
    tcm: { look: '神清，肢体痉挛', tongueBody: '舌淡', tongueCoating: '苔白', pulse: '脉细', hearing: '语声少', ask: '无恶寒发热，纳可，眠可，二便调', pattern: '肝肾不足，筋脉失养' },
    diagnoses: ['脑性瘫痪（痉挛型 __ 瘫）'],
    problems: ['肢体痉挛（MAS __ 级）', '运动模式异常（剪刀步态/踝跖屈）', '运动发育落后（GMFM __）', '平衡功能差'],
    goalsShort: '2 周内：痉挛改善（MAS 降 __ 级）；站立平衡稳定。',
    goalsLong: '6 个月：GMFM 提高 __ 分；独立行走距离延长。',
    plan: '运动功能训练（抬头、翻身、坐、站、行走分解训练）30 min qd；肌张力管理与牵伸（跟腱、内收肌、腘绳肌）bid；姿势控制与核心稳定训练；作业治疗（手功能、进食与穿衣）；矫形器与辅助器具适配（踝足矫形器、助行器）；家长训练指导与家庭康复计划；宣教：避免长期跪坐与尖足姿势，定期评估发育与关节情况。'
  },
  diabeticFoot: {
    name: '糖尿病足',
    chief: '糖尿病史 __ 年，足部溃疡 __ 月。',
    present: '患者糖尿病史 __ 年，血糖控制 __（良好/一般/较差），__ 月前出现足趾/足底溃疡，范围约 __，创面有/无感染、渗出、发热。下肢周围神经病变（麻木、感觉减退）、血管病变（发凉、间歇性跛行）。',
    presentAlt: '患者糖尿病 __ 年，血糖控制不佳（糖化血红蛋白 __%），__ 前足底水疱破溃后逐渐扩大，伴少量渗液，无明显发热。双下肢麻木、发凉，行走后小腿酸胀。已行清创换药，创面 __。为创面管理与功能康复入院。',
    past: '糖尿病 __ 年；高血压 __ 年。',
    personal: '吸烟 __ 年。',
    family: '无特殊。',
    allergy: '否认药物过敏史。',
    vitals: { t: '36.8', p: '84', r: '20', bp: '142/88', spo2: '96' },
    exam: '双下肢皮肤发凉、干燥，足趾/足底 __ 溃疡，面积约 __ cm²，周围红肿/色素沉着。足背动脉搏动 __。踝肱指数 __。单丝触觉 __。',
    neuro: '足部创面 __ cm×__ cm，Wagner __ 级；10 g 尼龙丝检查 __/10 点；VPT __ V；足背动脉搏动（减弱 / 消失），ABI __；皮肤（干燥 / 皲裂 / 胼胝）；足底压力峰值 __ kPa。',
    tcm: { look: '神清，足部溃疡', tongueBody: '舌暗', tongueCoating: '苔黄腻', pulse: '脉弦数', hearing: '语声可', ask: '无恶寒发热，纳可，眠一般，二便调', pattern: '气阴两虚，热毒内蕴' },
    diagnoses: ['糖尿病足（Wagner __ 级）', '下肢周围血管病变', '周围神经病变', '2 型糖尿病'],
    problems: ['足部溃疡（__ cm²，Wagner __ 级）', '周围神经病变（感觉减退）', '下肢血管病变（ABI __）', '糖尿病控制欠佳'],
    goalsShort: '2 周内：感染控制，溃疡面积缩小 __%；血糖控制达标。',
    goalsLong: '6–8 周：溃疡完全愈合；足部防护及生活方式改善。',
    plan: '创面护理与减压（减压鞋、全接触支具，避免患足负重）；物理因子：紫外线、激光促进创面愈合（按科室条件）；下肢肌力与关节活动度训练（非负重）；间歇性步行训练与步态矫正；平衡训练防跌倒；血糖监测与饮食宣教；周围神经病变者行感觉保护宣教；宣教：每日足部检查、避免赤足行走与烫伤。'
  },
  paraplegia: {
    name: '截瘫',
    chief: '外伤后双下肢瘫痪伴二便失禁 __ 天。',
    present: '患者 __ 天前因 __ 外伤致脊髓损伤，双下肢瘫痪、感觉丧失，伴大小便失禁，已行 __ 治疗，病情稳定后转入我科。现留置尿管，下肢痉挛明显，无法独立坐、站、行。',
    presentAlt: '患者 __ 前高处坠落或车祸致胸腰段脊柱骨折并脊髓损伤，急诊行椎管减压内固定术，术后双下肢运动感觉未恢复，留置尿管，排便需辅助。现生命体征平稳，坐位需支撑，骶尾部皮肤完整。为脊髓损伤康复入院。',
    past: '否认高血压、糖尿病史。',
    personal: '否认吸烟饮酒史。',
    family: '无特殊。',
    allergy: '否认药物过敏史。',
    vitals: { t: '36.6', p: '78', r: '18', bp: '126/76', spo2: '97' },
    exam: '颈/胸 __ 节段以下痉挛性截瘫，肌张力 Ashworth __ 级，双下肢肌力 0–1 级，感觉丧失，二便失禁。骶尾部皮肤完整。',
    neuro: 'ASIA 分级 __（感觉平面 __、运动平面 __）；球海绵体反射（±），肛门括约肌张力（±）；双下肢 Ashworth __ 级；坐位平衡 __ 级；骶尾部皮肤（完整 / 压红 / 破溃 __ cm）；膀胱管理方式 __。',
    tcm: { look: '神清，双下肢瘫软', tongueBody: '舌淡', tongueCoating: '苔白', pulse: '脉弱', hearing: '语声低微', ask: '无恶寒发热，纳可，眠可，二便异常', pattern: '督脉损伤，阴阳失调' },
    diagnoses: ['外伤后截瘫（完全/不完全性，__ 节段）', '二便失禁', '下肢痉挛'],
    problems: ['下肢痉挛性瘫痪', '感觉丧失', '二便失禁', '皮肤压疮高危', '深静脉血栓高危'],
    goalsShort: '2 周内：痉挛控制；无并发症；建立间歇导尿规律。',
    goalsLong: '6 个月：获得最大残存功能；掌握轮椅独立操作与转移。',
    plan: '良肢位摆放与定时翻身 q2h；被动关节活动与牵伸训练 bid；残存肌群肌力强化（肩带、背阔肌、上肢）；坐位平衡与床-轮椅转移训练；轮椅操作与定时减压技术；间歇导尿与排便管理训练；气压治疗预防深静脉血栓；痉挛与并发症预防宣教；心理支持与社会回归指导。'
  },
  multipleSclerosis: {
    name: '多发性硬化',
    chief: '反复发作的神经系统症状 __ 年。',
    present: '患者 __ 年出现视力下降、肢体麻木、尿失禁等症状，缓解后再发，头颅/脊髓 MRI 示多发白质病灶，确诊多发性硬化。曾予激素冲击、干扰素/特立氟胺治疗。现主要遗留 __ 功能障碍。',
    presentAlt: '患者 __ 前首次发作，表现为单侧视力下降或肢体麻木，激素治疗后缓解，此后 __ 次复发。现遗留下肢无力、共济失调与排尿急迫，疲劳明显，热环境下症状加重。为功能训练与疲劳管理入院。',
    past: '否认高血压、糖尿病史。',
    personal: '否认吸烟饮酒史。',
    family: '无特殊。',
    allergy: '否认药物过敏史。',
    vitals: { t: '36.5', p: '76', r: '18', bp: '124/76', spo2: '97' },
    exam: '神志清，查体合作。神经科查体示 __（遗留体征：如轻瘫、共济失调、视野缺损、尿失禁）。',
    neuro: 'EDSS __ 分；双下肢肌力 __ 级；Romberg（睁眼 / 闭眼）__；跟膝胫试验 __；振动觉 __；Lhermitte 征（±）；疲劳 MFIS __ 分；TUG __ 秒。',
    tcm: { look: '神清，肢体无力', tongueBody: '舌黯', tongueCoating: '苔白', pulse: '脉弦', hearing: '语声可', ask: '无恶寒发热，纳可，眠可，二便调', pattern: '肝肾阴虚，气血瘀阻' },
    diagnoses: ['多发性硬化（复发-缓解型 / 继发进展型）'],
    problems: ['运动功能障碍（EDSS __）', '感觉异常（如麻木、疼痛）', '疲劳（MS 疲劳量表 __ 分）', '认知功能障碍'],
    goalsShort: '2 周内：疲劳改善；运动/感觉症状稳定。',
    goalsLong: '长期：维持现有功能水平；延缓疾病进展；改善生活质量。',
    plan: '节能技术与疲劳管理（分段训练、避免过热）30 min qd；有氧训练（水中运动、功率车，注意体温）20 min qd；平衡与共济失调训练；下肢肌力与步态训练；牵伸与痉挛管理；膀胱管理指导；认知训练（注意力与信息处理速度）；宣教：避免热水浴与高温环境、规律作息、识别复发征象。'
  },
  tbi: {
    name: '颅脑外伤（认知与运动障碍）',
    chief: '颅脑外伤后意识转清、肢体活动及反应能力下降 __ 天。',
    present: '患者 __ 天前因交通事故 / 跌倒致颅脑外伤，伤后即刻昏迷，于外院查头颅 CT 提示 __（脑挫裂伤 / 硬膜下血肿 / 蛛网膜下腔出血），行开颅血肿清除 / 去骨瓣减压术，术后予脱水降颅压、预防感染等治疗。现意识转清，可遵嘱睁眼、简单点头，左侧肢体活动少，坐立不稳，言语少而慢，情绪易激惹，偶有躁动。留置胃管 / 经口进食，二便需协助。',
    presentAlt: '患者 __ 天前外伤后出现头痛、呕吐、意识不清，急诊头颅 CT 示颅脑损伤并颅内血肿，行手术治疗。术后意识逐步恢复，现能简单对答，注意力维持差，近记忆减退，肢体活动较前增多但平衡与协调差，日常生活需较多帮助。为进一步康复转入我科。',
    past: '否认高血压、糖尿病、癫痫病史。',
    personal: '否认吸烟饮酒史。',
    family: '无特殊。',
    allergy: '否认药物及食物过敏史。',
    vitals: { t: '36.6', p: '78', r: '18', bp: '128/79', spo2: '97' },
    exam: '神志清，精神弱，查体欠合作。双侧瞳孔等大等圆，对光反射灵敏。额颞部可见手术切口，愈合良好，无渗液。四肢肌张力偏低，左侧肢体活动减少。生理反射存在，病理征（±）。',
    neuro: 'GCS __ 分（E__ V__ M__）；左侧肢体肌力 __ 级，右侧 __ 级；肌张力改良 Ashworth __ 级；左侧巴氏征（+）；坐位平衡 __ 级；注意力与近记忆减退，执行功能差，情绪易激惹。',
    tcm: { look: '神清，面色少华，目光略呆滞', tongueBody: '舌暗红', tongueCoating: '苔薄白', pulse: '脉弦细', hearing: '语声低弱，应答迟缓', ask: '无恶寒发热，纳可，眠差易醒，二便调', pattern: '瘀血阻窍，气虚血瘀' },
    diagnoses: ['颅脑损伤恢复期', '左侧偏瘫', '认知功能障碍', '创伤后情绪行为障碍'],
    problems: ['意识与认知功能损害（GCS __ 分、MoCA __ 分）', '左侧肢体运动功能障碍', '坐位 / 站立平衡障碍', '情绪不稳、冲动行为，需看护', '吞咽与营养风险'],
    goalsShort: '2 周内：可维持坐位 30 min，能完成简单一步指令，无跌倒与误吸，MoCA 提高 __ 分。',
    goalsLong: '4–8 周：监护下室内步行 __ m，日常生活部分自理，情绪行为可控，家属掌握家庭训练与看护要点。',
    plan: 'PT：体位管理、坐位平衡、转移与步态训练 30 min qd；OT：认知训练（注意 / 记忆 / 执行）、ADL 训练 30 min qd；ST：听理解与命名训练 20 min qd；物理因子：神经肌肉电刺激 20 min qd；情绪行为管理：环境结构化、正向强化；护理：防跌倒、防误吸、二便管理。'
  },
  tha: {
    name: '全髋关节置换术后',
    chief: '__ 侧髋关节置换术后 __ 天，行走疼痛、活动受限。',
    present: '患者因股骨颈骨折 / 髋关节骨性关节炎于 __ 天前行 __ 侧全髋（半髋）关节置换术，术后切口愈合良好，无红肿渗液。现患髋负重时疼痛（VAS __ 分），需助行器辅助行走 __ m，屈髋约 __°，外展受限，上下床需辅助。纳眠可，二便正常。',
    presentAlt: '患者 __ 前因髋部疼痛、行走困难行人工髋关节置换术，术后按医嘱部分负重。复查切口愈合可，已拆线。现患髋活动时酸痛，屈髋与外展受限，需助行器辅助，穿袜、如厕困难。为术后功能康复转入我科。',
    past: '高血压病史 __ 年，规律服药，血压控制在 __/__ mmHg；否认糖尿病史。',
    personal: '否认吸烟饮酒史。',
    family: '无特殊。',
    allergy: '否认药物过敏史。',
    vitals: { t: '36.5', p: '78', r: '18', bp: '132/80', spo2: '98' },
    exam: '切口愈合良好，无红肿，皮温正常，患髋轻度肿胀。患髋主动屈曲 __°、外展 __°、后伸 __°；股四头肌肌力 __ 级，臀中肌 __ 级。双下肢周径差 __ cm。',
    neuro: '患肢感觉正常，足背动脉搏动可，病理征未引出。功能评定：Harris 髋关节评分 __ 分，Barthel 指数 __ 分，起立-行走计时 __ s。',
    tcm: { look: '神清，面色可', tongueBody: '舌淡暗', tongueCoating: '苔薄白', pulse: '脉弦', hearing: '语声清晰', ask: '纳可，眠可，二便调', pattern: '气滞血瘀，肝肾不足' },
    diagnoses: ['全髋关节置换术后（__ 侧）', '股骨颈骨折（术后）', '高血压病 __ 级'],
    problems: ['患髋活动度受限（屈曲 __°）', '臀中肌 / 股四头肌肌力下降，跛行', '负重疼痛（VAS __ 分）', '跌倒与假体脱位风险', '日常生活能力下降'],
    goalsShort: '2 周内：独立完成床-轮椅-厕所转移；助行器下步行 __ m；屈髋活动度达 90°（术后早期不超过 90°），掌握髋关节禁忌体位，无脱位与跌倒。',
    goalsLong: '6 周：无辅助装置下独立步行、步态基本正常，独立完成穿衣、如厕、洗澡；12 周：可上下台阶，起立-行走计时与单腿站立达同龄水平。',
    plan: 'PT：踝泵、股四头肌与臀中肌等长→等张训练、髋周肌力强化、关节活动度训练、转移与下肢负重训练、步行与助行器选择使用训练 30 min qd；物理因子：冷疗 15 min bid、神经肌肉电刺激；OT：ADL 训练（穿袜器、拾物器）与居家环境改造指导；护理：体位摆放（仰卧双膝间垫枕，不将枕垫于膝下）、防脱位宣教（屈髋不超过 90°、不内收过中线、不内旋、不坐矮凳、不翘二郎腿）。'
  },
  tka: {
    name: '全膝关节置换术后',
    chief: '__ 侧膝关节置换术后 __ 天，屈膝受限、行走疼痛。',
    present: '患者因膝关节骨性关节炎于 __ 天前行 __ 侧全膝关节置换术，术后切口愈合良好。现患膝屈曲 __°、伸直 __°（欠伸 __°），负重行走疼痛（VAS __ 分），需助行器辅助，上下楼梯困难，夜间偶有疼痛。纳眠一般，二便正常。',
    presentAlt: '患者 __ 前因膝关节疼痛、内翻畸形行人工膝关节置换术，术后按医嘱行功能锻炼。现患膝肿胀减轻，屈伸活动仍受限，行走需助行器，久站后膝周酸胀。为改善关节活动度与步态转入我科。',
    past: '膝关节骨性关节炎 __ 年；高血压病史 __ 年。',
    personal: '否认吸烟饮酒史。',
    family: '无特殊。',
    allergy: '否认药物过敏史。',
    vitals: { t: '36.6', p: '80', r: '18', bp: '130/78', spo2: '98' },
    exam: '切口愈合良好，膝周轻度肿胀，皮温稍高。患膝主动屈曲 __°、被动 __°，伸直 __°（欠伸 __°）；股四头肌肌力 __ 级，腘绳肌 __ 级。',
    neuro: '患肢感觉正常，足背动脉搏动可，病理征未引出。功能评定：HSS 膝关节评分 __ 分，WOMAC __ 分，Barthel 指数 __ 分。',
    tcm: { look: '神清，面色可', tongueBody: '舌淡红', tongueCoating: '苔薄白', pulse: '脉弦滑', hearing: '语声清晰', ask: '纳可，眠一般，二便调', pattern: '瘀血阻滞，筋骨失养' },
    diagnoses: ['全膝关节置换术后（__ 侧）', '膝骨性关节炎（术后）'],
    problems: ['膝关节活动度受限（屈 __° / 伸 __°）', '股四头肌肌力下降', '负重疼痛与步态异常', '跌倒风险'],
    goalsShort: '2 周内：屈膝达 90°、伸膝达 0°（欠伸 ≤5°），术后第 1 天下床，助行器步行 __ m，VAS ≤3 分。',
    goalsLong: '6 周：屈膝 ≥110°、伸膝 0°，独立步行与上下楼梯，屈伸肌力 4+ 级；12 周：步态与起立-行走计时达同龄水平。',
    plan: '术后 24 h 内：踝泵、股四头肌与腘绳肌等长收缩、冷疗、抬高患肢，术后第 1 天尽量下床；24~48 h 开始主动及主动辅助关节活动度训练、步态训练与肌力训练 30 min qd；物理因子：冷疗（24 h 内开始）、TENS、神经肌肉电刺激；不常规使用 CPM；OT：ADL 训练与居家计划（术后 1 天转移步行、2 天自理）；护理：抬高患肢（髋屈 30°、膝屈 30°~90°，连续不超过 6 h），避免深蹲、盘腿、跪位；疼痛按多模式镇痛管理，可辅以针刺、耳穴、推拿。'
  },
  rotatorCuff: {
    name: '肩袖修复术后',
    chief: '__ 侧肩袖修复术后 __ 周，肩关节活动受限伴疼痛。',
    present: '患者因肩袖撕裂于 __ 周前行肩关节镜下肩袖修复术，术后按阶段悬吊制动 __ 周。现肩关节前屈 __°、外展 __°、外旋 __°，主动活动时疼痛（VAS __ 分），夜间痛影响睡眠，梳头、穿衣受限。',
    presentAlt: '患者 __ 前因肩痛、上举无力行肩袖修复术，术后遵医嘱保护性活动。现疼痛较前减轻，但主动抬举明显受限，肩胛周围肌肉萎缩，日常生活动作需健侧代偿。为系统康复转入我科。',
    past: '否认高血压、糖尿病史。',
    personal: '否认吸烟史。',
    family: '无特殊。',
    allergy: '否认药物过敏史。',
    vitals: { t: '36.4', p: '74', r: '18', bp: '126/78', spo2: '98' },
    exam: '切口愈合良好，无红肿。肩关节主动前屈 __°、被动 __°，外展 __°，外旋 __°；冈上肌 / 冈下肌肌力 __ 级；Neer 征（±）、Hawkins 征（±）；疼痛弧（±）。',
    neuro: '患肢感觉正常，病理征未引出。功能评定：Constant-Murley 肩关节评分 __ 分，VAS __ 分，前屈与外旋活动度见上。',
    tcm: { look: '神清，面色可，患肩活动小心', tongueBody: '舌暗', tongueCoating: '苔薄白', pulse: '脉弦', hearing: '语声清晰', ask: '纳可，眠差（夜间痛），二便调', pattern: '气滞血瘀，筋脉失养' },
    diagnoses: ['肩袖损伤修复术后（__ 侧）', '肩关节活动受限', '肩袖肌群肌力下降'],
    problems: ['肩关节活动度受限', '肩袖肌群肌力下降', '疼痛影响睡眠与 ADL', '术后再撕裂风险（早期负荷过大）'],
    goalsShort: '0~3 周（最大保护期）：VAS ≤3 分，被动前屈达 120°、外旋 45°、内旋 45°，不进行主动抬举。',
    goalsLong: '3~7 周：前屈与外旋达 80%~100%，解除悬吊；7~13 周：被动全范围活动度，抬臂 90° 以下肩肱节律恢复；13~19 周：肩带肌力达 5 级；20~24 周：等速测试达健侧 85%，经术者允许后重返运动。',
    plan: '第一阶段（0~3 周，最大保护）：悬吊支具佩戴、冰敷、钟摆练习、助力与被动前屈（≤120°）、仰卧位体操棒行肩胛平面内外旋、肘腕手主动活动、侧卧位肩胛稳定性训练、中立位屈肘亚极量三角肌等长收缩；禁止主动活动患侧肩关节，不超出术者设定范围，训练后佩戴支具。第二阶段（3~7 周，中度保护）：解除悬吊，主动助力活动度、关节松动、拉力器与治疗球肩胛稳定训练、等长与等张训练；避免主动抬高手臂。第三阶段（7~13 周）：关节松动 III~IV 级、柔韧性与功能性活动度、肩带肌力量训练，限制上举过头。第四阶段（13~19 周）：肩袖与肩带肌等张力量、肩胛平面等速训练，近端稳定后再尝试上举过头。第五阶段（20~24 周）：等速训练与测试、功能性往复运动，术者允许后重返运动。'
  },
  acl: {
    name: '前交叉韧带重建术后',
    chief: '__ 侧前交叉韧带重建术后 __ 周，膝关节肿胀、活动受限。',
    present: '患者因运动损伤致前交叉韧带断裂，于 __ 周前行关节镜下前交叉韧带重建术（自体腘绳肌腱 / 髌腱），术后支具保护、部分负重。现患膝轻度肿胀，屈膝 __°、伸膝 __°（欠伸 __°），股四头肌萎缩，行走跛行，上下楼梯不稳。',
    presentAlt: '患者 __ 前打球时扭伤膝关节，MRI 示前交叉韧带断裂，行重建手术。术后按计划康复，现肿胀基本消退，但屈膝角度不足、股四头肌明显萎缩，快走与下楼时膝关节发软。为进一步康复转入我科。',
    past: '否认高血压、糖尿病史。',
    personal: '有规律运动习惯（__）。',
    family: '无特殊。',
    allergy: '否认药物过敏史。',
    vitals: { t: '36.5', p: '72', r: '18', bp: '124/76', spo2: '98' },
    exam: '膝关节轻度肿胀，皮温正常，切口愈合良好。屈膝 __°、伸膝 __°；股四头肌肌力 __ 级，腘绳肌 __ 级；Lachman 试验术后稳定性可；单腿跳试验暂未进行。',
    neuro: '患肢感觉正常，足背动脉搏动可。功能评定：Lysholm 膝关节评分 __ 分，VAS __ 分，大腿周径差 __ cm。',
    tcm: { look: '神清，体型健壮', tongueBody: '舌暗红', tongueCoating: '苔薄白', pulse: '脉弦', hearing: '语声清晰', ask: '纳可，眠可，二便调', pattern: '筋伤瘀阻，肝肾不足' },
    diagnoses: ['前交叉韧带重建术后（__ 侧）', '股四头肌萎缩', '膝关节功能障碍'],
    problems: ['膝关节肿胀与活动度受限', '股四头肌抑制与肌力下降', '本体感觉与平衡能力下降', '再损伤风险（早期扭转负荷）'],
    goalsShort: '2 周内：肿胀消退，伸膝达 0°、屈膝 0°~90°，直腿抬高无迟滞，支具锁定 0° 下部分负重步行。',
    goalsLong: '4 周被动活动度 ≥90°、6 周主动活动度 ≥90°；2~6 周恢复无痛步态并可迈上 20 cm 台阶；14 周恢复正常活动度；14~22 周跳跃试验达健侧 75%；22 周后达 85%，按功能标准而非时间决定重返运动。',
    plan: '术后即刻开始全关节活动度训练（尤其伸膝）、踝泵、股四头肌等长收缩与直腿抬高；以闭链运动为主（靠墙静蹲、迷你蹲），高强度开链训练不早于术后 6 周；早期避免主动伸膝 40°~0°，行走时支具锁定 0°；24~48 h 内冷疗、抬高患肢消肿；本体感觉、核心肌力与平衡训练贯穿全程；腘绳肌力量训练为重点；术后 4~6 周活动度受限可行手法松解加训练，8~12 周主动活动度仍不足 90° 需麻醉下松解评估。'
  },
  distalRadius: {
    name: '桡骨远端骨折术后',
    chief: '__ 侧桡骨远端骨折术后 __ 周，腕关节活动受限、握力下降。',
    present: '患者因跌倒致 __ 侧桡骨远端骨折，行切开复位钢板内固定 / 手法复位石膏固定，现已拆除石膏、切口愈合良好。现腕背伸 __°、掌屈 __°、前臂旋前 __°、旋后 __°，握力 __ kg，拧毛巾、端碗困难，手部轻度肿胀。',
    presentAlt: '患者 __ 前跌倒后腕部肿痛、畸形，X 线示桡骨远端骨折，予复位固定治疗。现骨折对位可，拆除外固定后腕关节僵硬、手指肿胀，握力明显下降，日常生活受影响。为手功能康复转入我科。',
    past: '骨质疏松 __ 年；否认糖尿病史。',
    personal: '否认吸烟饮酒史。',
    family: '无特殊。',
    allergy: '否认药物过敏史。',
    vitals: { t: '36.5', p: '76', r: '18', bp: '134/82', spo2: '98' },
    exam: '腕关节轻度肿胀，切口愈合良好，无红肿。腕背伸 __°、掌屈 __°、桡偏 __°、尺偏 __°；前臂旋前 __°、旋后 __°；握力 __ kg（健侧 __ kg）；手指血运与感觉正常。',
    neuro: '腕屈 __°、背伸 __°、尺偏 __°、桡偏 __°、旋前 __°、旋后 __°；握力 __ kg（健侧 __ kg）；正中神经支配区感觉（±），Tinel 征（±）；手指主动屈伸 __；手背肿胀（±）。',
    tcm: { look: '神清，面色可', tongueBody: '舌淡暗', tongueCoating: '苔薄白', pulse: '脉细涩', hearing: '语声清晰', ask: '纳可，眠可，二便调', pattern: '瘀血阻络，筋骨失养' },
    diagnoses: ['桡骨远端骨折术后（__ 侧）', '腕关节功能障碍', '握力下降'],
    problems: ['腕关节活动度受限', '握力与前臂旋转功能下降', '手部肿胀，ADL 受限', '复杂区域疼痛综合征风险'],
    goalsShort: '2 周内：腕背伸 ≥45°、掌屈 ≥40°，握力提高 __ kg，肿胀减轻。',
    goalsLong: '6–8 周：腕关节活动度接近健侧，可完成拧毛巾、端碗、书写，握力达健侧 80%。',
    plan: 'PT：腕关节主动与被动活动度训练、关节松动（桡腕与腕中关节）、前臂旋转训练、握力训练 30 min qd；冷疗与抬高患肢消肿；OT：手功能与 ADL 训练、精细动作训练；物理因子：超声波、蜡疗；评估并适配腕手矫形器与辅助器具（必要时）；关注骨折愈合与内固定稳定性，负重与活动进度遵手术医师意见。'
  },
  handInjury: {
    name: '手外伤 / 肌腱修复术后',
    chief: '__ 侧手部外伤术后 __ 周，手指活动受限、握持困难。',
    present: '患者因 __ 致手部开放性损伤 / 肌腱断裂，于 __ 周前行清创 + 肌腱（神经 / 骨折）修复术，切口愈合良好。现患指屈伸受限，指间关节僵硬，握拳不全，握力 __ kg，手部轻度肿胀，感觉 __（正常 / 减退）。',
    presentAlt: '患者 __ 前被锐器割伤手部，急诊行肌腱吻合术，术后支具保护。现伤口愈合，拆除支具后患指活动僵硬，抓握与捏持无力，持筷、系扣困难。为手功能康复转入我科。',
    past: '否认高血压、糖尿病史。',
    personal: '否认吸烟史（吸烟影响肌腱愈合，如有需重点宣教）。',
    family: '无特殊。',
    allergy: '否认药物过敏史。',
    vitals: { t: '36.4', p: '74', r: '18', bp: '125/77', spo2: '98' },
    exam: '手部切口愈合良好，无红肿渗液。患指 PIP 屈曲 __°、DIP 屈曲 __°、伸展 __°；总主动活动度（TAM）__°；握力 __ kg；两点辨别觉 __ mm；Tinel 征（±）。',
    neuro: '患指主动屈曲（指尖距掌横纹 __ cm）、主动伸直（欠伸 __°）；患指感觉（正常 / 减退 / 过敏），两点辨别觉 __ mm；血运良好，毛细血管充盈 __ 秒；瘢痕（柔软 / 僵硬）；握力 __ kg。',
    tcm: { look: '神清，面色可', tongueBody: '舌暗', tongueCoating: '苔薄白', pulse: '脉弦细', hearing: '语声清晰', ask: '纳可，眠可，二便调', pattern: '瘀血阻滞，筋脉拘急' },
    diagnoses: ['手部肌腱修复术后（__ 指）', '手部开放性外伤术后', '指间关节僵硬'],
    problems: ['手指屈伸活动度受限（TAM __°）', '握力与精细动作下降', '手部肿胀与瘢痕粘连', '感觉障碍 / 感觉过敏'],
    goalsShort: '2 周内：肿胀减轻，伤口无感染；肌腱修复者维持保护性制动，TAM 维持 __°；骨折内固定者可开始邻近关节活动。',
    goalsLong: '肌腱修复术后固定 4~6 周后逐步功能锻炼，6~8 周 TAM 达健侧 80%；钢板内固定术后 2~3 天介入、克氏针固定 4~6 周稳定后介入；感觉再训练按神经恢复进程推进。',
    plan: '体位摆放：抬高患肢、功能位支具、避免压迫；物理因子：急性期冷疗消肿镇痛，肌电生物反馈与功能性电刺激改善肌力，紫外线、激光、磁疗促进创面与骨折愈合；功能训练：早期被动活动与牵伸、术后 CPM、僵硬期关节松动、固定期等长收缩、愈合后渐进抗阻、脱敏与感觉再教育（定位觉、辨别觉）、握力与捏力及手治疗泥训练；综合干预：瘢痕管理、疼痛肿胀管理、职业训练；辅助技术：支具与自助具适配；肌腱修复术后固定 4~6 周内不做主动抗阻训练。'
  },
  amputation: {
    name: '截肢术后（残肢与假肢训练）',
    chief: '__ 因 __ 行 __ 侧 __ 截肢术后 __ 周，残肢塑形与步行能力重建。',
    present: '患者因糖尿病足 / 外伤 / 下肢血管病变于 __ 周前行 __ 侧小腿 / 大腿截肢术，术后切口愈合良好，残肢无明显红肿。现残肢长度 __ cm，呈 __（锥形 / 圆柱形），残肢痛 VAS __ 分，幻肢痛（±）。坐-站转移需辅助，尚未装配假肢 / 已装配临时假肢，行走需双拐或轮椅。',
    presentAlt: '患者 __ 前因 __ 行截肢手术，术后按医嘱残肢加压包扎塑形。现残肢肿胀较前减轻，髋 / 膝关节屈曲挛缩 __°，核心与健侧下肢肌力不足，日常生活需较多辅助。为假肢装配前训练转入我科。',
    past: '糖尿病 __ 年，血糖控制 __；否认高血压史。',
    personal: '否认吸烟史（吸烟影响残肢血运与伤口愈合）。',
    family: '无特殊。',
    allergy: '否认药物过敏史。',
    vitals: { t: '36.5', p: '80', r: '18', bp: '135/80', spo2: '97' },
    exam: '残肢切口愈合良好，无红肿渗液；残肢长度 __ cm，周径 __ cm，形态 __；残肢皮肤完整，无压疮与溃疡；髋（膝）关节屈曲挛缩 __°；残肢肌力 __ 级，健侧下肢肌力 __ 级。',
    neuro: '残肢长度 __ cm；残端形状（圆柱 / 锥形），瘢痕（柔软 / 粘连）；残端感觉（正常 / 减退 / 过敏），Tinel 征（±）；幻肢感（±）、幻肢痛（±）；髋 / 膝关节 ROM __°；残肢肌力 __ 级。',
    tcm: { look: '神清，面色少华，形体偏瘦', tongueBody: '舌淡暗', tongueCoating: '苔薄白', pulse: '脉细弱', hearing: '语声低微', ask: '纳可，眠一般，二便调', pattern: '气血两虚，瘀血阻络' },
    diagnoses: ['__ 侧小腿 / 大腿截肢术后', '残肢痛', '幻肢痛（±）', '糖尿病（__ 型）'],
    problems: ['残肢肿胀与塑形需求', '髋 / 膝关节屈曲挛缩风险', '残肢肌力与核心稳定不足', '平衡与转移能力下降', '幻肢痛 / 残肢痛', '假肢适配与使用训练需求'],
    goalsShort: '2 周内：残肢周径稳定、塑形良好，髋（膝）无挛缩加重，独立完成床-轮椅转移。',
    goalsLong: '6–8 周：临时假肢下监护步行 __ m，独立完成假肢穿脱与残肢护理，日常生活基本自理。',
    plan: 'PT：残肢肌力训练、关节活动度维持（俯卧位伸髋防屈曲挛缩）、核心与平衡训练、假肢步态训练 30 min qd；残肢塑形：弹力绷带 / 硬质接受腔 qd；OT：ADL 与假肢穿脱训练；疼痛管理：镜像治疗、经皮电刺激；护理：残肢皮肤护理与宣教。'
  },
  copd: {
    name: '慢阻肺肺康复',
    chief: '慢性咳嗽咳痰 __ 年，活动后气促 __ 月，加重 __ 天。',
    present: '患者 __ 年前诊断慢性阻塞性肺疾病（GOLD __ 级），长期吸入支气管扩张剂治疗。近 __ 月活动后气促加重，平地步行 __ m 即需休息，伴咳嗽、咳白色黏痰，冬季易急性加重。本次因急性加重住院，经抗感染、解痉、祛痰治疗后气促缓解，仍运动耐力差。',
    presentAlt: '患者有长期吸烟史，慢性咳嗽咳痰多年，肺功能检查示阻塞性通气功能障碍（FEV1 占预计值 __%）。近期因受凉后气促加重住院治疗，症状好转后仍稍动即喘，痰液不易咳出，为进一步肺康复转入我科。',
    past: '慢性阻塞性肺疾病 __ 年；高血压 __ 年。',
    personal: '吸烟 __ 年，约 __ 支/日（已戒 __ 年 / 未戒）。',
    family: '无特殊。',
    allergy: '否认药物过敏史。',
    vitals: { t: '36.7', p: '88', r: '22', bp: '138/82', spo2: '92' },
    exam: '桶状胸，肋间隙增宽，双肺呼吸音低，可闻及散在干啰音；呼吸浅快，辅助呼吸肌参与呼吸；口唇无发绀；双下肢无水肿。',
    neuro: '神志清，桶状胸，双肺呼吸音（减弱 / 粗糙），__ 干湿啰音；mMRC __ 级，CAT __ 分；6 分钟步行 __ m；Borg __ 级；静息 SpO₂ __%；病理征未引出。',
    tcm: { look: '神清，面色少华，口唇略暗', tongueBody: '舌淡胖', tongueCoating: '苔白腻', pulse: '脉细滑', hearing: '语声低微，时有咳嗽', ask: '无恶寒发热，纳差，眠可，二便调', pattern: '肺脾气虚，痰浊阻肺' },
    diagnoses: ['慢性阻塞性肺疾病（GOLD __ 级）', '慢性肺源性心脏病（±）', '运动耐力下降'],
    problems: ['活动后气促，运动耐力下降（6MWT __ m）', '呼吸模式异常（浅快呼吸、辅助肌参与）', '痰液清除能力下降', '急性加重与跌倒风险', '营养不良与肌少症风险'],
    goalsShort: '2 周内：掌握缩唇-腹式呼吸与有效咳嗽，6MWT 提高 __ m，Borg 下降 1~2 分，无运动诱发低氧。',
    goalsLong: '8 周：6MWT ≥__ m，ADL 气促减轻，完成每日呼吸操与抗阻训练，急性加重次数减少。',
    plan: '有氧训练（步行、功率车）：强度 RPE 12~14、呼吸困难 3~4 分或 60%~80% VO2peak，3~5 次/周、每次 30~60 min；抗阻训练：50%~70% 1RM、8~15 次、2~3 次/周、每次 10~20 min，覆盖 10~15 个主要肌群；柔韧性训练 3~5 次/周、每部位 30~60 s；呼吸肌训练（腹式呼吸、缩唇呼吸、呼吸操），疗程至少 8 周；训练前后监测 SpO₂、心率与 Borg；静息 SpO₂ <89% 或 PaO₂ <55 mmHg 者按医嘱氧疗，起始 1~2 L/min，目标 SpO₂ 88%~92%，长期氧疗每日 ≥15 h；营养：急性期蛋白 1.5 g/(kg·d)，25-(OH)D 低下者补充；心理：SAS/SDS 筛查；吞咽：洼田饮水试验筛查；评估含 mMRC、CAT、6MWT、PCF、MIP/MEP。'
  },
  cardiac: {
    name: '心脏康复（PCI / CABG 术后）',
    chief: '__ 后活动后胸闷气短 __ 周（冠心病介入 / 搭桥术后）。',
    present: '患者因急性冠脉综合征于 __ 周前行经皮冠状动脉介入（支架植入）/ 冠状动脉旁路移植术，术后规范服用抗血小板、他汀、β 受体阻滞剂等二级预防药物。现平地步行 __ m 或上一层楼即感气促（Borg __ 级），无胸痛、无夜间阵发性呼吸困难。',
    presentAlt: '患者 __ 前因胸痛行冠脉造影并植入支架 / 行搭桥手术，术后恢复平稳，切口愈合良好。现日常活动耐量明显低于病前，上两层楼需休息，对运动安全性存在顾虑。为心脏康复二期转入我科。',
    past: '冠心病 __ 年；高血压 __ 年；2 型糖尿病 __ 年。',
    personal: '吸烟 __ 年（已戒 __ 年 / 未戒）。',
    family: '父亲有冠心病史。',
    allergy: '否认药物过敏史。',
    vitals: { t: '36.5', p: '72', r: '18', bp: '126/76', spo2: '97' },
    exam: '双肺呼吸音清，未闻及干湿啰音；心律齐，各瓣膜听诊区未闻及病理性杂音；双下肢无水肿；桡动脉穿刺点 / 胸骨切口愈合良好。',
    neuro: '神志清，颈静脉无充盈，双肺底（无 / 少量）湿啰音，双下肢无水肿；NYHA __ 级；6 分钟步行 __ m；静息心率 __ 次/分、血压 __/__ mmHg；Borg __ 级。',
    tcm: { look: '神清，面色略暗', tongueBody: '舌暗红', tongueCoating: '苔薄白', pulse: '脉弦细', hearing: '语声清晰', ask: '偶有胸闷，无胸痛，纳可，眠可，二便调', pattern: '气虚血瘀，心脉痹阻' },
    diagnoses: ['冠心病（PCI / CABG 术后）', '心功能 __ 级（NYHA）', '高血压病 __ 级', '2 型糖尿病'],
    problems: ['运动耐量下降（6MWT __ m）', '心血管危险因素管理（血压 / 血脂 / 血糖）', '运动相关心血管事件风险', '疾病认知不足与运动恐惧'],
    goalsShort: '2 周内：完成运动风险评估与危险分层，掌握靶心率与运动终止指征，6MWT 提高 __ m，无运动相关不适。',
    goalsLong: '12 周：每周 5~7 次、每次 30~60 min 有氧运动（累计中等强度 ≥150 min/周），6MWT ≥__ m，LDL-C、血压、HbA1c 达标。',
    plan: '运动风险评估（6MWT 或 CPET）并做危险分层；有氧训练：5~7 次/周、每次 30~60 min（每日中等强度 30~45 min×5 天，或高强度 15 min×3 天），靶心率按心率储备法（最大心率−静息心率）×40%~60%＋静息心率，或静息心率＋20~30 次/分，RPE 11~13；抗阻训练：上肢 30%~40% 1RM、下肢 50%~60% 1RM，4 组×20 次，3 次/周，同一肌群间隔 ≥48 h；柔韧与平衡训练（八段锦、太极）3~5 次/周；中危患者运动中心电血压监护，高危转三级医院；运动终止指征：ST 段抬高 >1.0 mV、收缩压下降 >10 mmHg、ST 压低 >1.0 mV 伴胸闷、中重度心绞痛、头晕等中枢症状、持续室速；二级预防目标：LDL-C <1.8 mmol/L（极高危）或 <2.6 mmol/L（高危）、血压 <140/80 mmHg、HbA1c ≤7.0%、静息心率 55~60 次/分、BMI 18.5~23.9。'
  },
  facialPalsy: {
    name: '周围性面神经麻痹',
    chief: '__ 侧口角歪斜、闭目不全 __ 天。',
    present: '患者 __ 天前晨起发现一侧面部僵硬、口角歪斜、闭目不全，伴耳后疼痛 / 味觉减退，无肢体无力、无言语不清、无饮水呛咳。外院诊断为面神经炎，予糖皮质激素、抗病毒及营养神经治疗，症状部分改善。现患侧额纹变浅、闭目露白 __ mm、鼓腮漏气。',
    presentAlt: '患者 __ 前受凉后出现面部麻木、口角向健侧歪斜，进食时患侧漏饭，抬眉困难。头颅 CT 未见异常，诊断为周围性面神经麻痹，药物治疗后进入恢复期，面部表情动作恢复不完全。为面肌功能训练转入我科。',
    past: '否认高血压、糖尿病史。',
    personal: '否认吸烟饮酒史。',
    family: '无特殊。',
    allergy: '否认药物过敏史。',
    vitals: { t: '36.4', p: '76', r: '18', bp: '122/78', spo2: '98' },
    exam: '患侧额纹变浅，眼裂闭合不全（露白 __ mm），鼻唇沟变浅，口角下垂，鼓腮漏气，示齿不对称；Bell 征（±）；耳后乳突区压痛（±）；四肢肌力正常，病理征未引出。',
    neuro: '面神经：患侧额纹、眼轮匝肌、口轮匝肌功能减退；角膜反射（±）；其余脑神经未见异常；四肢感觉运动正常。功能评定：House-Brackmann __ 级，闭目露白 __ mm。',
    tcm: { look: '神清，面色可，患侧面部肌肉松弛', tongueBody: '舌淡红', tongueCoating: '苔薄白', pulse: '脉浮弦', hearing: '语声清晰', ask: '无恶寒发热，纳可，眠可，二便调', pattern: '风痰阻络，气血不和' },
    diagnoses: ['周围性面神经麻痹（__ 侧）', '面神经炎'],
    problems: ['面部表情肌运动障碍（House-Brackmann __ 级）', '闭目不全，角膜暴露风险', '进食漏饭、言语清晰度受影响', '外观改变致社交心理压力'],
    goalsShort: '2 周内：闭目露白缩小至 __ mm，鼓腮漏气减轻，House-Brackmann 改善 1 级，无角膜损伤。',
    goalsLong: '多数 2~4 周开始恢复、3~4 个月完全恢复：静态面部对称、闭目完全，可完成笑、鼓腮、吹口哨；3 个月无好转需复查影像。',
    plan: '面部肌肉功能训练（抬眉、闭眼、耸鼻、鼓腮、示齿、吹气）20 min qd，尽早开始；手法按摩与穴位按压（阳白、四白、地仓、颊车、翳风）；眼部保护：人工泪液或眼膏、睡眠时眼罩，必要时请眼科协助；物理因子与针刺按科室经验选择（疗效与时机尚无一致证据）；药物由神经内科按急性期方案管理（糖皮质激素 30~60 mg/d 连用 5 天后减量，重症可联合抗病毒）；发病 1~2 周可行神经电生理检查辅助判断预后；出现双侧受累、同侧复发、仅部分分支受累或伴其他脑神经体征，以及 3 个月无好转者需复查 MRI 或高分辨率 CT。'
  },
  vestibular: {
    name: '前庭康复（BPPV / 眩晕）',
    chief: '发作性眩晕伴恶心 __ 天 / 月。',
    present: '患者 __ 前出现体位改变（躺下、翻身、起床）时发作性眩晕，持续 __ 秒，伴恶心、出汗，无耳鸣及听力下降，无肢体无力与言语不清。外院变位试验提示 __（右侧后半规管 BPPV），行手法复位后眩晕减轻，仍有头昏、行走不稳、转头时不适。',
    presentAlt: '患者 __ 前起床时突发旋转性眩晕，伴恶心呕吐，持续约 __ 秒后缓解，此后反复发作。查头颅 MRI 未见异常，Dix-Hallpike 试验阳性，诊断良性阵发性位置性眩晕。复位治疗后残留头昏与行走不稳。为前庭康复转入我科。',
    past: '否认高血压、糖尿病史；否认头部外伤史。',
    personal: '否认吸烟饮酒史。',
    family: '无特殊。',
    allergy: '否认药物过敏史。',
    vitals: { t: '36.5', p: '74', r: '18', bp: '124/78', spo2: '98' },
    exam: 'Dix-Hallpike 试验（__ 侧阳性，伴旋转性眼震，持续 <1 min）；Roll 试验（±）；闭目难立征（±）；原地踏步试验（±）；自发性眼震（-）；听力粗测正常；四肢肌力与病理征正常。',
    neuro: '脑神经未见异常；指鼻试验稳准；Romberg 征（±）；未见中枢性眼震。功能评定：DHI __ 分，单腿站立 __ s，起立-行走计时 __ s。',
    tcm: { look: '神清，面色可', tongueBody: '舌淡红', tongueCoating: '苔白滑', pulse: '脉弦滑', hearing: '语声清晰', ask: '无恶寒发热，纳可，眠差（发作时），二便调', pattern: '风痰上扰，清阳不升' },
    diagnoses: ['良性阵发性位置性眩晕（__ 侧 __ 半规管）', '前庭功能紊乱', '平衡功能障碍'],
    problems: ['位置性眩晕与眼震', '行走不稳、跌倒风险', '前庭-眼反射适应不良', '焦虑与活动回避'],
    goalsShort: '1 周内：复位后眩晕发作减少，可独立完成 Brandt-Daroff 与凝视稳定训练，DHI 改善。',
    goalsLong: '4~6 周：无诱发眩晕，单腿站立 ≥15 s，动态步态与起立-行走计时改善，恢复正常行走与日常活动。',
    plan: 'BPPV 首选手法复位（后半规管 Epley 或 Semont，水平半规管 Barbecue 或 Gufoni）；前庭康复作为复位后的辅助手段：凝视稳定训练（VOR×1 水平与垂直转头凝视静止靶标、VOR×2 靶标与头动反向）、习服训练（Brandt-Daroff，垂直半规管用标准版、水平半规管用改良版）、平衡与步态训练（Romberg、单腿站立、行走转头、双重任务、多感觉条件训练）；处方：急性与亚急性期每日 ≥3 次、累计 ≥12 min，慢性期每日 3~5 次、累计 ≥20 min，持续 4~6 周，每 1~2 周门诊监督 2~3 次并调整方案，起病 2 周内开始效果更好；复位后注意安全防跌倒，无需严格体位限制；评估用 DHI、VAS、动态视敏度、Romberg、单腿站立、起立-行走计时、Berg 平衡；长期使用前庭抑制药物、病程长、合并焦虑者恢复较慢。'
  },
  peripheralNerve: {
    name: '周围神经损伤',
    chief: '__ 侧肢体麻木无力、握持 / 行走受限 __ 周。',
    present: '患者 __ 前因外伤 / 骨折 / 长时间压迫出现 __ 神经支配区麻木、无力，伴 __（垂腕 / 垂足 / 爪形手），无明显诱因疼痛。肌电图提示 __ 神经 __（不完全性 / 完全性）损伤。现握力 __ kg，腕背伸 / 踝背伸肌力 __ 级。',
    presentAlt: '患者 __ 前外伤后出现手部 / 足部麻木与活动障碍，外院肌电图示周围神经损伤，经营养神经治疗部分改善。现支配区感觉减退，靶肌萎缩，精细动作与步行受影响。为神经功能康复转入我科。',
    past: '否认糖尿病史（如有糖尿病需重点控制血糖）。',
    personal: '否认吸烟饮酒史。',
    family: '无特殊。',
    allergy: '否认药物过敏史。',
    vitals: { t: '36.5', p: '78', r: '18', bp: '126/78', spo2: '98' },
    exam: '__ 神经支配区痛觉减退，两点辨别觉 __ mm；__ 肌肌力 __ 级，肌萎缩（±）；Tinel 征（±，位于 __）；腱反射减弱；关节活动度 __。',
    neuro: '感觉：支配区痛觉、触觉、温度觉（减退 / 消失）；运动：靶肌肌力 __ 级，可见（肌萎缩 / 肌束颤动）；反射：相应腱反射（减弱 / 消失）；Tinel 征（±）；两点辨别觉 __ mm；未见上运动神经元体征。',
    tcm: { look: '神清，面色可，患肢肌肉略萎缩', tongueBody: '舌淡暗', tongueCoating: '苔薄白', pulse: '脉细涩', hearing: '语声清晰', ask: '纳可，眠可，二便调', pattern: '气虚血瘀，筋脉失养' },
    diagnoses: ['__ 神经损伤（__ 侧，不完全性 / 完全性）', '肌力下降', '周围神经病理性疼痛（±）'],
    problems: ['神经支配区感觉障碍', '靶肌肌力下降与肌萎缩', '关节活动度受限与畸形风险', '感觉丧失致外伤 / 烫伤风险'],
    goalsShort: '2 周内：完成感觉保护宣教，关节维持功能位无挛缩，靶肌肌力提高 1 级，Tinel 征无后移。',
    goalsLong: '8~12 周：两点辨别觉缩小，肌力 ≥4 级，可完成精细动作或安全步行；功能进入平台期即达出院标准。',
    plan: '关节功能位摆放与支具（腕手矫形器、踝足矫形器）；受累肢体被动与主动活动；物理因子治疗（神经肌肉电刺激、超声波、红外线）；肌力训练（等长→渐进抗阻）；作业治疗与感觉训练（过敏期脱敏、定位觉与辨别觉训练）；ADL 训练；健康教育及心理干预；按 Seddon 分型（神经失用、轴索断裂、神经断裂）制定感觉与运动再训练计划；并发症处理：感染、疼痛、关节挛缩。'
  },
  spineSurgery: {
    name: '脊柱术后康复（腰椎融合 / 颈椎术后）',
    chief: '脊柱术后 __ 天，腰背部疼痛伴活动受限。',
    present: '患者 __ 天前因腰椎间盘突出症 / 腰椎管狭窄症行后路减压椎间植骨融合内固定术（/颈椎后路单开门椎管扩大成形术），术后切口愈合良好，引流管已拔除。现腰背部疼痛 VAS __ 分，翻身与坐起时加重，可在腰围保护下短距离行走约 __ m。双下肢无麻木加重，二便正常。',
    presentAlt: '患者 __ 前因腰腿痛 / 颈肩痛伴肢体麻木行脊柱手术（腰椎后路减压融合 / 颈椎前路减压融合 / 颈椎后路椎管扩大成形），术后 __ 天转入我科。现佩戴腰围（/颈托），可床旁坐起 __ 分钟，需协助下地。纳眠可，二便正常。',
    past: '高血压病史 __ 年，血压控制 __；否认糖尿病、冠心病史。既往脊柱手术史：__（无 / 有）。',
    personal: '吸烟 __ 年，约 __ 支/日（已戒烟 __ 月）；长期久坐职业。',
    family: '否认家族遗传病史。',
    allergy: '否认药物及食物过敏史。',
    vitals: { t: '36.5', p: '78', r: '18', bp: '132/82', spo2: '97' },
    exam: '脊柱生理曲度变直，腰背部（/颈后）手术切口愈合 __（甲级），无红肿渗出；切口周围肌肉紧张，椎旁压痛（±）；腰部活动度前屈 __°、后伸 __°（术后早期受限）；双下肢肌力 __ 级；直腿抬高左 __°、右 __°；病理征未引出。',
    neuro: '双下肢关键肌：髂腰肌 __ 级、股四头肌 __ 级、胫前肌 __ 级、踇背伸 __ 级、跖屈 __ 级；L4 / L5 / S1 支配区针刺觉（正常 / 减退）；膝反射、跟腱反射（正常 / 减弱）；直腿抬高试验（±）。颈椎术后者：上肢肌力 __ 级，Hoffmann 征（±），握力左 __ kg、右 __ kg。',
    tcm: { look: '神清，面色__，形体适中', tongueBody: '舌质__', tongueCoating: '苔__', pulse: '脉__', hearing: '语声正常，无特殊气味', ask: '无恶寒发热，纳可，眠一般，二便调', pattern: '__证' },
    diagnoses: ['腰椎间盘突出症术后（后路减压融合内固定）', '脊柱术后疼痛', '核心肌群与下肢肌力下降'],
    problems: ['术后疼痛（VAS __ 分）', '腰部活动受限，轴向翻身与转移依赖', '核心肌群与下肢肌力下降', '跌倒与植骨不融合风险'],
    goalsShort: '2 周内：VAS 降至 __ 分以下，腰围保护下独立完成轴向翻身与床椅转移，连续行走 100 m。',
    goalsLong: '6 周内：坐位耐受 45 分钟，独立连续行走 1 km；12 周内日常生活自理，逐步恢复轻工作。',
    plan: '第一阶段（术后 0~2 周）：踝泵 5 分钟/组×2 组、每日 3 次；股四头肌等长绷紧 10 秒×10~15 个、每日 3 次；轴向翻身与正确起坐训练；腰围保护下每日下地 3~4 次、每次 10~20 分钟；严禁腰部屈伸、侧弯与旋转，坐位不超过 20~30 分钟，不举超过 2 kg 物品。第二阶段（3~5 周）：背肌等长 6~10 秒×30 个、每日 2 次；被动直腿抬高滑动神经练习（仰卧抬高 >70° 为正常，家属辅助每日 2~3 次、每次 10 个、每个 5~10 秒，禁暴力）；站立位重心转移 5~10 分钟、每日 2 次；步行渐增至连续 20 分钟或 1 km。第三阶段（6~8 周起）：腰椎稳定性训练（提肛收下颌、卧位腰压床、对角线支撑、双腿搭桥）；步行渐至 30 分钟或 2 km（时速 2.5~3 km/h）。全程：多模式镇痛、踝泵与间歇充气加压预防血栓；宣教持续腰痛或下肢麻木加重即刻联系手术医师。'
  },
  shoulderArthroplasty: {
    name: '肩关节置换术后',
    chief: '肩关节置换术后 __ 周，肩部疼痛伴主动抬举受限。',
    present: '患者 __ 前因肩关节骨关节炎 / 肩袖巨大撕裂 / 肱骨近端骨折行全肩关节置换（/反式全肩关节置换），术后佩戴肩部固定器（/外展吊带）。现肩部疼痛 VAS __ 分，主动前屈 __°、外展 __°，被动前屈 __°；切口愈合良好，无红肿渗出。',
    presentAlt: '患者肩关节疼痛伴活动受限多年，保守治疗无效后行肩关节置换术。术后按医嘱使用肩部固定器，现转入康复治疗。夜间痛较术前减轻，可在健手辅助下完成进食与洗漱。',
    past: '糖尿病 __ 年，血糖控制 __；否认冠心病史。',
    personal: '否认吸烟史；退休前从事 __ 工作。',
    family: '否认家族遗传病史。',
    allergy: '否认药物及食物过敏史。',
    vitals: { t: '36.4', p: '76', r: '18', bp: '128/80', spo2: '97' },
    exam: '患肩切口愈合甲级，无红肿渗出；肩周轻压痛；主动前屈 __°、外展 __°、外旋 __°，被动前屈 __°、外旋 __°；三角肌与肩袖肌力 __ 级；远端血运与感觉正常。',
    neuro: '上肢肌力：三角肌 __ 级、冈上肌 __ 级、冈下肌 __ 级、肩胛下肌 __ 级；腋神经支配区（三角肌区）感觉（正常 / 减退）；握力 __ kg；病理征未引出。',
    tcm: { look: '神清，面色__，形体适中', tongueBody: '舌质__', tongueCoating: '苔__', pulse: '脉__', hearing: '语声正常，无特殊气味', ask: '无恶寒发热，纳可，眠一般，二便调', pattern: '__证' },
    diagnoses: ['肩关节置换术后（全肩 / 反式）', '肩关节活动受限', '肩周肌力下降'],
    problems: ['术后肩痛', '主动活动度受限，需保护性被动训练', '三角肌与肩袖肌力下降', '假体脱位与松动风险'],
    goalsShort: '4 周内：疼痛 VAS ≤3 分；被动前屈达 90°（反式置换者在肩胛平面），可完成健手辅助进食与个人卫生。',
    goalsLong: '12 周内：主动前屈 ≥120°、外旋 ≥30°，三角肌肌力 4 级；独立完成穿衣、梳头与过顶取物。',
    plan: '反式置换（rTSA）：术后 3~4 周佩戴外展吊带或固定器；早期仅在肩胛平面做被动前屈至 90°（外展 30°、前屈 30°、旋转中立位）；纯外展超过 30° 禁忌；避免肩后伸与内收过中线；术后前 6 周不做主动内旋，12 周内避免手放背后等内收内旋伸展动作；上入路病例 4 周起三角肌等长、6 周起主动活动度、12 周起三角肌强化。全肩置换（TSA）：第一周白天佩戴固定器、首月夜间佩戴、共约 4 周吊带；早期以被动前屈与外旋为主，6 周起主动辅助活动，8~12 周渐入抗阻。通用：冷敷每次 20 分钟、每日 3~4 次控制疼痛肿胀；早期开始肩胛骨稳定性训练；按医嘱 X 线随访评估假体位置与松动。'
  },
  icuRehab: {
    name: '重症康复（ICU 获得性衰弱）',
    chief: '重症疾病后四肢无力 __ 天，不能独立坐起。',
    present: '患者因 __（重症肺炎 / 脓毒症 / 术后呼吸衰竭）入住 ICU __ 天，机械通气 __ 天，现已脱机（/气管切开状态）。现四肢无力，MRC 肌力总分 __ 分，不能独立坐起，床上活动需协助。意识清楚，可配合指令。',
    presentAlt: '患者重症疾病救治后转入康复，病程中长时间卧床与镇静，出现明显肌肉萎缩与活动耐力下降。现可在辅助下床上坐起 __ 分钟，活动时需监测血氧与心率。',
    past: '高血压 / 糖尿病 __ 年；既往 __。',
    personal: '否认吸烟史（/吸烟 __ 年，已戒烟 __）。',
    family: '否认家族遗传病史。',
    allergy: '否认药物及食物过敏史。',
    vitals: { t: '36.8', p: '92', r: '20', bp: '128/76', spo2: '96' },
    exam: '神志清，气管切开（/已拔管），可遵指令活动；双肺呼吸音 __，__ 干湿啰音；四肢肌肉萎缩，MRC 总分 __ 分（<48 分提示 ICU-AW）；四肢肌力 __ 级；腱反射（减弱 / 正常）；Braden 压疮评分 __ 分；双下肢无水肿。',
    neuro: 'MRC 肌力总分 __ 分（肩外展、屈肘、腕背伸、屈髋、伸膝、踝背屈，左右各 __ 级）；握力 __ kg；RASS __ 分；CAM-ICU（阴性 / 阳性）；四肢感觉（正常 / 减退）；腱反射（减弱）；病理征（±）。',
    tcm: { look: '神清，面色__，形体消瘦', tongueBody: '舌质__', tongueCoating: '苔__', pulse: '脉__', hearing: '语声低微，无特殊气味', ask: '无恶寒发热，纳差，眠一般，二便调', pattern: '__证' },
    diagnoses: ['ICU 获得性衰弱（ICU-AW）', '重症肺炎恢复期', '气管切开状态（/已拔管）', '活动耐力下降'],
    problems: ['四肢肌力下降（MRC __ 分），不能独立坐站', '呼吸肌力量与咳嗽能力下降', '误吸与肺部感染风险', '压疮与深静脉血栓风险'],
    goalsShort: '2 周内：床上主动活动与辅助坐位达 30 分钟，MRC 总分提高 ≥4 分，可在辅助下完成床边站立。',
    goalsLong: '4~6 周内：独立完成坐站转移，辅助下步行 50~100 m，6 分钟步行距离较入院提高 ≥30%。',
    plan: '开始与暂停标准（任一不满足即暂停）：心率 40~120 次/分；收缩压 90~180 mmHg、平均动脉压 ≥65 mmHg；呼吸 ≤35 次/分；SpO₂ ≥90%；FiO₂ ≤60%；PEEP ≤10 cmH₂O；多巴胺 ≤10 μg/(kg·min)、去甲肾上腺素或肾上腺素 ≤0.1 μg/(kg·min)。分级方案：①床上：良肢位摆放、每 2 小时翻身，被动关节活动每日 2~3 次，床上主动与辅助主动训练；②坐位：床头抬高 30°→45°→60°，再至床边坐，逐步增加角度以防体位性低血压；③站立：生命体征平稳且 48 小时内病情无进展后，借助斜立床或站立架；④步行：辅助下步行与转移训练。呼吸康复：缩唇呼吸、腹式呼吸、气道廓清与有效咳嗽训练每日 2~3 次；吞咽评估通过后逐步经口进食。营养支持与蛋白质摄入协同；训练全程监测血压、心率、SpO₂ 与疲劳度（Borg ≤13）。'
  },
  elbowStiffness: {
    name: '肘关节僵硬 / 肘部骨折术后',
    chief: '肘部外伤术后 __ 周，屈伸受限伴疼痛。',
    present: '患者 __ 前因肱骨远端骨折（/尺骨鹰嘴骨折、桡骨头骨折、肘关节脱位）行切开复位内固定，术后支具保护 __ 周。现肘关节屈 __°、伸 __°（健侧屈 __°、伸 __°），活动后疼痛 VAS __ 分，前臂旋转 __°。切口愈合良好，无红肿渗出。',
    presentAlt: '患者肘部外伤术后因疼痛与肿胀未系统活动，逐渐出现关节僵硬。现梳头、系扣等动作受限，夜间偶有酸胀。',
    past: '否认高血压、糖尿病史（/高血压 __ 年）。',
    personal: '否认吸烟史；__（体力劳动 / 办公室工作）。',
    family: '否认家族遗传病史。',
    allergy: '否认药物及食物过敏史。',
    vitals: { t: '36.5', p: '76', r: '18', bp: '126/78', spo2: '98' },
    exam: '患肘屈 __°、伸 __°（屈伸弧 __°），前臂旋前 __°、旋后 __°；肘关节周围轻压痛，无明显积液；尺神经支配区（小指、环指）感觉（正常 / 麻木）；握力 __ kg；远端血运正常。',
    neuro: '尺神经支配区感觉（正常 / 麻木 / 减退），肘管处 Tinel 征（±）；手内在肌肌力 __ 级；前臂与手部肌力 __ 级；未见病理征。',
    tcm: { look: '神清，面色__，形体适中', tongueBody: '舌质__', tongueCoating: '苔__', pulse: '脉__', hearing: '语声正常，无特殊气味', ask: '无恶寒发热，纳可，眠一般，二便调', pattern: '__证' },
    diagnoses: ['肱骨远端骨折术后', '肘关节僵硬', '肘关节活动度受限'],
    problems: ['肘关节屈伸与旋转受限', '疼痛与肿胀影响训练', '上肢功能活动（梳头、系扣）受限', '骨化性肌炎与尺神经炎风险'],
    goalsShort: '4 周内：肘屈伸弧增加 ≥30°，疼痛 VAS ≤3 分，可完成健手辅助下进食与洗脸。',
    goalsLong: '12 周内：屈曲 ≥120°、伸展 ≤15°、旋前旋后各 ≥60°，肌力 4+ 级，恢复日常与轻工作。',
    plan: '第一阶段（术后 0~2 周）：抬高患肢、冰敷每次 20 分钟每日 3 次；未受累关节训练（手肌腱滑动每日 3 次每次 20 个、腕屈伸每日 3 次每次 20 个）；在医生允许范围内做主动辅助屈伸每日 3~4 次每次 10 个，严禁粗暴被动推拿。第二阶段（3~8 周）：抗重力主动与辅助主动活动；轻柔被动每日 1~2 次，屈伸分开，每方向 3 组每组 10 个、每动作 10~20 秒；等长收缩保持 10 秒重复 20 次；8 周后残留受限可配静态进展型夹板；瘢痕交叉按摩与深部按摩。第三阶段（9~24 周）：关节松动（Ⅱ~Ⅳ 级）、超声波每次 10 分钟、骨折愈合后终末牵伸与渐进抗阻（以次日不疲劳为度）；全身有氧训练。监测：屈伸连续 2 周无进步需加大牵伸或调整夹板；出现前臂与手部尺侧麻木立即停止持续屈曲练习并联系手术医师；肿胀僵硬加重复查 X 线排除骨化性肌炎；伤后 2 个月活动度仍低于 30° 或被动活动度高于主动超过 20° 时转诊评估。'
  },
  spasticity: {
    name: '痉挛状态管理（肌张力增高）',
    chief: '肢体痉挛性僵硬、活动困难 __ 月。',
    present: '患者 __ 前因脑卒中（/颅脑损伤、脊髓损伤）遗留 __ 侧肢体功能障碍，近 __ 月出现痉挛性僵硬、被动活动阻力随速度增大，影响清洁、穿衣与步行。改良 Ashworth __ 级，每日痉挛发作约 __ 次，伴疼痛（是 / 否）。',
    presentAlt: '患者外伤后肢体肌张力持续增高，夜间与情绪紧张时加重，已影响会阴清洁与轮椅转移，本次入院拟行痉挛综合管理。',
    past: '高血压病史 __ 年；__（有无癫痫、糖尿病）。',
    personal: '否认吸烟饮酒史（/吸烟 __ 年）。',
    family: '否认家族遗传病史。',
    allergy: '否认药物及食物过敏史。',
    vitals: { t: '36.6', p: '80', r: '18', bp: '134/84', spo2: '97' },
    exam: '改良 Ashworth 分级：屈肘 __ 级、屈腕 __ 级、膝伸 __ 级、踝跖屈 __ 级；Tardieu 分级 R1 __° / R2 __°（踝）；腱反射亢进，踝阵挛（±）；被动活动终末感（软 / 硬）；关节挛缩（无 / 有，部位 __）；皮肤皱褶处（干燥 / 浸渍）。',
    neuro: '目标肌群改良 Ashworth __ 级；Tardieu R1/R2 __°；Brunnstrom 分期 __ 期；上肢 Fugl-Meyer __ 分；坐位平衡 __ 级；转移能力 __；Babinski 征（±）。',
    tcm: { look: '神清，面色__，形体__', tongueBody: '舌质__', tongueCoating: '苔__', pulse: '脉__', hearing: '语声__，无特殊气味', ask: '无恶寒发热，纳可，眠一般，二便调', pattern: '__证' },
    diagnoses: ['脑卒中后遗症', '肢体痉挛状态（MAS __ 级）', '关节活动受限'],
    problems: ['肌张力增高影响清洁、穿衣与体位摆放', '痉挛相关性疼痛', '步行与转移效率下降', '挛缩与皮肤破损风险'],
    goalsShort: '2 周内：目标肌群改良 Ashworth 下降 ≥1 级，护理与清洁操作时间缩短，被动活动范围增加 ≥10°。',
    goalsLong: '8~12 周内：痉挛相关疼痛 VAS ≤3 分，可完成穿脱衣物与轮椅转移，步态稳定性或步行速度改善。',
    plan: '①体位管理：良肢位摆放，避免持续屈曲模式，夜间支具维持关节中立位；②牵伸：目标肌群缓慢持续牵伸每次 30 秒×3~5 组、每日 2 次，禁弹震式牵拉；③运动训练：拮抗肌向心与离心训练、任务导向性训练，结合日常生活动作；④物理因子：局部冷疗、拮抗肌经皮电刺激；⑤药物与注射：口服巴氯芬或替扎尼定需评估嗜睡与肝肾功能；局灶性痉挛首选 A 型肉毒毒素注射（剂量按痉挛肌群体积与体重个体化，由注射医师决定），注射后 2~3 天开始被动活动与牵伸、1~2 周疗效达峰时强化功能训练，疗效维持约 3~4 个月、按需重复；⑥手术：可矫正者伤后 1 年内评估软组织延长或肌腱切断，固定性畸形由骨科评估；⑦随访：每 4 周复评改良 Ashworth 与目标达成度（GAS）。'
  },
  lymphedema: {
    name: '淋巴水肿（乳腺癌术后上肢）',
    chief: '患侧上肢肿胀 __ 月，伴沉重感。',
    present: '患者 __ 前因乳腺癌行改良根治术（/保乳术联合腋窝淋巴结清扫）并接受放疗，术后 __ 月开始出现患肢肿胀，晨轻暮重，伴沉重与紧绷感。现患肢周径较健侧增粗 __ cm，皮肤（正常 / 略发硬），无红肿热痛。',
    presentAlt: '患者乳腺癌综合治疗后出现患侧上肢肿胀，近 __ 月加重，衣袖变紧、戒指难以佩戴。曾使用压力袖套，效果欠佳，为进一步消肿治疗就诊。',
    past: '乳腺癌术后 __ 年，已完成化疗 __ 周期、放疗 __；否认高血压、糖尿病史。',
    personal: '否认吸烟饮酒史；__（退休 / 在职）。',
    family: '否认家族遗传病史。',
    allergy: '否认药物及食物过敏史。',
    vitals: { t: '36.5', p: '78', r: '18', bp: '124/78', spo2: '98' },
    exam: '患肢周径（较健侧）：腕横纹上 10 cm +__ cm、肘下 10 cm +__ cm、肘上 10 cm +__ cm；皮肤（略发硬 / 橘皮样 / 完整），无红斑与皮温升高；Stemmer 征（±）；肩关节前屈 __°、外展 __°；握力 __ kg；腋窝瘢痕（柔软 / 粘连）。',
    neuro: '上肢肌力 __ 级；腕部 Tinel 征（±）；患肢感觉（正常 / 麻木）；未见病理征。',
    tcm: { look: '神清，面色__，形体__', tongueBody: '舌质__', tongueCoating: '苔__', pulse: '脉__', hearing: '语声正常，无特殊气味', ask: '无恶寒发热，纳可，眠一般，二便调', pattern: '__证' },
    diagnoses: ['乳腺癌术后患侧上肢淋巴水肿（Ⅱ 期）', '肩关节活动受限', '上肢淋巴回流障碍'],
    problems: ['患肢肿胀与沉重感，周径差 __ cm', '肩关节活动度受限', '皮肤感染（丹毒）风险', '形象与心理负担'],
    goalsShort: '强化期 2 周内：患肢周径差缩小 ≥1 cm，沉重感减轻，掌握自我引流与皮肤护理方法。',
    goalsLong: '8~12 周内：周径差缩小 ≥2 cm 并稳定，可全天佩戴压力袖套完成日常活动，无丹毒发作。',
    plan: '综合消肿治疗（CDT）四组分：①皮肤护理：每日清洁保湿，避免破损与蚊虫叮咬，患肢禁测血压、抽血与输液；②手法淋巴引流：按淋巴回流方向轻柔操作，每日 1 次、每次 30~60 分钟，禁暴力按压，感染期暂缓；③压力治疗：强化期用多层低弹性绷带包扎（远端 30~40 mmHg、近端 15~20 mmHg），每日包扎约 23 小时；维持期改用定制压力袖套 20~40 mmHg，运动与乘机时升级压力；④运动治疗：穿戴压力袖套后做肩前屈、外展与肘屈伸，每组 10~15 次、每日 2 组、每次 15~20 分钟，避免提举超过 5 kg 与上肢长时间下垂。辅助：抬高患肢、体重管理（BMI <24）、低盐饮食；每周固定位置测量周径并记录。警示：患肢突发红肿热痛或数小时内明显加重，警惕丹毒与蜂窝织炎，立即就医，禁止自行按摩与热敷。'
  },
  osteoporosis: {
    name: '骨质疏松症（康复干预）',
    chief: '腰背部疼痛、身高变矮 __ 年，__（跌倒后 / 无明显诱因）背痛加重 __ 天。',
    present: '患者 __ 年前发现骨密度下降，近年出现腰背酸痛，久坐及夜间加重，身高较年轻时降低 __ cm。__ 天前因轻微跌倒或搬物后腰背部疼痛加重，翻身与起坐困难。DXA 示腰椎 T 值 __、股骨颈 T 值 __，影像提示 __（有 / 无）椎体压缩性骨折。',
    presentAlt: '患者绝经后 / 老年男性，既往脆性骨折史 __，因腰背痛与活动能力下降就诊。DXA 示股骨颈 T 值 __，FRAX 评估 10 年主要骨质疏松性骨折风险 __%，已启动抗骨质疏松药物治疗，为进一步康复训练入院。',
    past: '高血压病史 __ 年；__（有无）长期糖皮质激素使用史；既往脆性骨折史：__（无 / 部位与次数）。',
    personal: '户外活动少、日照不足；__（不吸烟 / 吸烟 __ 年）。',
    family: '母亲有髋部骨折史（/否认家族骨折史）。',
    allergy: '否认药物及食物过敏史。',
    vitals: { t: '36.5', p: '76', r: '18', bp: '134/80', spo2: '98' },
    exam: '脊柱后凸加重，胸腰段叩击痛（±）；身高较年轻时降低 __ cm；Schober 试验 __ cm；腰椎活动度前屈 __°、后伸 __°；股四头肌肌力 __ 级；卧立位收缩压变化 __ mmHg；病理征未引出。',
    neuro: '下肢肌力 __ 级；双下肢感觉正常；腱反射正常；病理征未引出；Berg 平衡量表 __ 分；5 次起坐 __ 秒；6 m 步行速度 __ m/s；MORSE 跌倒评分 __ 分。',
    tcm: { look: '神清，面色__，形体偏瘦', tongueBody: '舌质__', tongueCoating: '苔__', pulse: '脉__', hearing: '语声正常，无特殊气味', ask: '无恶寒发热，纳可，眠一般，二便调', pattern: '__证' },
    diagnoses: ['原发性骨质疏松症（T 值 __）', '胸腰段椎体压缩性骨折（__ 个）', '跌倒高风险'],
    problems: ['腰背疼痛与活动受限', '骨密度下降，骨折风险高（FRAX __%）', '平衡与下肢肌力下降，跌倒风险', '脊柱后凸与姿势控制不良'],
    goalsShort: '4 周内：腰背痛 VAS 下降 ≥2 分；Berg 平衡提高 ≥6 分；掌握安全起坐、转身与跌倒后起身方法。',
    goalsLong: '12 周内：坚持每周 3 次抗阻与平衡训练，6 m 步行速度提高 ≥0.1 m/s，无新发跌倒与骨折。',
    plan: '运动处方：抗阻训练每周 2~3 次（对髋部骨密度获益最佳），从 50%~60% 1RM 起、2~3 组×8~12 次；负重与有氧（健步走、广场舞）每周 3~5 次、每次 30 分钟、累计 ≥150 分钟/周；平衡与防跌倒训练（单腿站、脚跟脚尖走、太极、八段锦）每周 ≥4 次，太极每周 >4 天、坚持 >10 个月效果最好。避免反复脊柱前屈与屈曲位核心训练（椎体骨折风险）。物理因子：全身振动可作为辅助；脉冲电磁场 8~100 Hz、1.2~5 mT、30~36 次、每次 30~60 分钟。评估：DXA 每年或每 2 年复查，FRAX 髋部 ≥3% 或主要骨折 ≥20% 属高危需强化干预。跌倒预防：Berg 与 MORSE 评估、居家环境改造、必要时髋保护具；脊柱矫形器可缓解背痛。抗骨质疏松药物与钙、维生素 D 遵专科方案。'
  },
  sarcopenia: {
    name: '肌少症',
    chief: '乏力、握力下降、行走变慢 __ 年。',
    present: '患者近年出现乏力、提物困难、上下楼费力和行走变慢，近 1 年体重下降 __ kg。握力 __ kg，小腿围 __ cm，5 次起坐 __ 秒，6 m 步行速度 __ m/s。DXA / BIA 示骨骼肌指数（SMI）__ kg/m²，SARC-CalF 评分 __ 分。',
    presentAlt: '患者老年、久坐少动，合并 __（糖尿病 / 慢性肾病 / 肿瘤），近半年体重与肌肉量明显下降，SARC-CalF 评分 __ 分（≥11 分为阳性），为进一步运动与营养干预入院。',
    past: '2 型糖尿病 __ 年；慢性肾脏病 __ 期；__（有无）长期卧床或制动史。',
    personal: '活动量少，每日蛋白质摄入约 __ g；__（不吸烟 / 吸烟 __ 年）。',
    family: '否认家族遗传病史。',
    allergy: '否认药物及食物过敏史。',
    vitals: { t: '36.4', p: '74', r: '18', bp: '128/76', spo2: '98' },
    exam: '四肢肌肉体积减少，以股四头肌与臀肌为著；握力左 __ kg、右 __ kg；小腿围左 __ cm、右 __ cm；5 次起坐 __ 秒；无下肢水肿。',
    neuro: '四肢肌力 __ 级；腱反射正常；感觉正常；病理征未引出；Berg 平衡 __ 分；起立-行走试验 __ 秒；SPPB __ 分。',
    tcm: { look: '神清，面色__，形体消瘦', tongueBody: '舌质__', tongueCoating: '苔__', pulse: '脉__', hearing: '语声低微，无特殊气味', ask: '无恶寒发热，纳差，眠一般，二便调', pattern: '__证' },
    diagnoses: ['肌少症（__ 期 / 严重肌少症）', '营养不良风险', '跌倒风险增加'],
    problems: ['骨骼肌质量与力量下降（握力 __ kg、SMI __ kg/m²）', '躯体功能下降（步速 __ m/s、SPPB __ 分）', '蛋白质摄入不足（约 __ g/d）', '跌倒与失能风险'],
    goalsShort: '4 周内：握力提高 ≥2 kg，5 次起坐缩短 ≥2 秒，每日蛋白质摄入达 1.2 g/(kg·d)。',
    goalsLong: '12 周内：SPPB 提高 ≥1 分，步速提高 ≥0.1 m/s，骨骼肌指数改善，体重稳定。',
    plan: '运动以抗阻训练为主（1A 推荐），功能性动作优先：频率 3~5 次/周、强度 50%~70% 1RM、每组 8~15 次、3~5 组、周期 >12 周；或高强度渐进抗阻 70%~85% 1RM、每组 6~8 次×3 组、每周负荷递增 5%~10%；组合方案为抗阻 30 分钟+有氧 20 分钟+平衡 10 分钟、每周 3 次。营养：能量 25~30 kcal/(kg·d)，蛋白质 1.2~1.5 g/(kg·d) 均匀分配三餐；维生素 D 缺乏者补充；蛋白摄入不足者补充乳清蛋白。不能主动运动者可用神经肌肉电刺激（75 Hz、通断比 10/15 秒、每次 20 分钟、每日 1 次、共 4 周）。安全：无评估不运动，热身 5~10 分钟，训练后整理活动。'
  },
  neurogenicBladder: {
    name: '神经源性膀胱',
    chief: '排尿困难 / 尿失禁 __ 月，需导尿辅助。',
    present: '患者 __ 前因脊髓损伤 / 脑卒中 / 糖尿病神经病变出现排尿功能障碍，表现为 __（尿潴留 / 尿失禁 / 排空不全），目前采用清洁间歇导尿每日 __ 次，单次导尿量 __ mL，残余尿 __ mL。近 __ 个月泌尿系感染 __ 次。',
    presentAlt: '患者神经疾病后遗留膀胱排空障碍，长期留置导尿并反复尿路感染，本次入院拟完善尿动力学评估并过渡至清洁间歇导尿。',
    past: '脊髓损伤 / 脑卒中 __ 年；糖尿病 __ 年；既往泌尿系感染 __ 次。',
    personal: '否认吸烟饮酒史。',
    family: '否认家族遗传病史。',
    allergy: '否认药物及食物过敏史。',
    vitals: { t: '36.6', p: '78', r: '18', bp: '126/76', spo2: '98' },
    exam: '下腹部膨隆（±），耻骨上叩诊浊音；留置导尿（/清洁间歇导尿中）；肛门括约肌张力 __；球海绵体反射（±）；会阴部感觉（减退 / 正常）；双下肢肌力 __ 级。',
    neuro: '骶反射：球海绵体反射（±）、肛门反射（±）；会阴部针刺觉（减退 / 正常）；下肢肌力 __ 级；残余尿 __ mL；ASIA / 神经功能分级 __。',
    tcm: { look: '神清，面色__，形体__', tongueBody: '舌质__', tongueCoating: '苔__', pulse: '脉__', hearing: '语声正常，无特殊气味', ask: '无恶寒发热，纳可，眠一般，小便依赖导尿，大便__', pattern: '__证' },
    diagnoses: ['神经源性膀胱（__ 型）', '脊髓损伤 / 脑卒中后遗症', '反复泌尿系感染'],
    problems: ['膀胱排空障碍，残余尿 __ mL', '尿失禁影响生活质量', '反复泌尿系感染', '上尿路损害风险'],
    goalsShort: '2 周内：独立掌握清洁间歇导尿操作，导尿间隔延长至 __ 小时，残余尿 <300 mL，无新发感染。',
    goalsLong: '8 周内：建立规律排尿方案（导尿 4~6 次/日），无泌尿系感染，肾功能与上尿路保持稳定。',
    plan: '清洁间歇导尿为金标准（1A）：按尿动力学与残余尿制定频次，一般每 4~6 小时一次，残余尿 >300 mL 或超过膀胱容量三分之一时导尿；脊髓损伤成年男性建议使用亲水涂层导尿管（1B）。饮水计划：每日 1500~2000 mL，睡前 2 小时限制饮水。膀胱训练：盆底肌训练（主动收缩功能尚存者，1C），可结合生物反馈或盆底电刺激（1B）；提示性排尿可用于老年尿失禁（2C）。评估：尿流动力学作为常规随访工具（1B），脊髓损伤等高危人群定期检查。感染预防：反复感染者可膀胱灌注透明质酸（1C），避免长期留置导尿。会阴与皮肤护理，记录排尿日记。'
  },
  pdoc: {
    name: '慢性意识障碍（促醒康复）',
    chief: '意识障碍 __ 月，呼之能睁眼但无交流。',
    present: '患者 __ 前因脑外伤 / 脑出血 / 缺氧性脑病致意识障碍，病程 __ 天（≥28 天属慢性意识障碍）。现可自发睁眼并有睡眠-觉醒周期，__（有 / 无）视觉追踪与遵嘱动作。CRS-R 多次评估最优 __ 分。气管切开（/已拔管），留置胃管鼻饲。',
    presentAlt: '患者重度脑损伤后意识恢复缓慢，已过急性期，生命体征平稳，为进一步促醒康复入院。家属诉对呼唤偶有反应，疼痛刺激可出现 __（定位 / 回缩）动作。',
    past: '高血压病史 __ 年；__（有无）癫痫病史。',
    personal: '家属代诉，否认吸烟饮酒史。',
    family: '否认家族遗传病史。',
    allergy: '否认药物及食物过敏史。',
    vitals: { t: '36.7', p: '82', r: '18', bp: '130/80', spo2: '97' },
    exam: '可自发睁眼，有睡眠-觉醒周期；GCS __ 分（E__V__M__）；CRS-R __ 分；瞳孔等大等圆、对光反射存在；四肢肌张力 __，腱反射 __，病理征（±）；气管切开状态（/已拔管）；骶尾部皮肤完整；双肺呼吸音 __。',
    neuro: 'CRS-R 分项：听觉 __、视觉 __、运动 __、口部运动 __、交流 __、觉醒 __（总分 __）；脑干反射存在；疼痛刺激反应（定位 / 回缩 / 无反应）；四肢肌张力改良 Ashworth __ 级；不能配合肌力测定。',
    tcm: { look: '神清，面色__，形体消瘦', tongueBody: '舌质__', tongueCoating: '苔__', pulse: '脉__', hearing: '不能言语，无特殊气味', ask: '家属代诉，无恶寒发热，鼻饲营养，二便__', pattern: '__证' },
    diagnoses: ['慢性意识障碍（UWS/VS / MCS）', '脑外伤 / 脑出血后遗症', '气管切开状态', '吞咽障碍（鼻饲）'],
    problems: ['意识水平低（CRS-R __ 分）', '气道与分泌物管理', '营养与吞咽障碍', '压疮、关节挛缩与深静脉血栓风险'],
    goalsShort: '4 周内：CRS-R 提高 ≥2 分（如出现视觉追踪或遵嘱），无新发肺部感染与压疮。',
    goalsLong: '12 周内：意识水平进一步提升或稳定，完成规范感官刺激与神经调控疗程，并发症零发生。',
    plan: '评估：以 CRS-R 为核心，10 天内多次评估（至少 5 次、取最优），结合脑电图、诱发电位与功能影像。多感官刺激：视、听、触、嗅、味觉刺激，音乐治疗每次 10~15 分钟、每日 ≥2 次，避免过度刺激。无创神经调控（除禁忌）：①rTMS 5~20 Hz 刺激 DLPFC、后顶叶或运动区，强度 80%~100% RMT，总脉冲 1000~1500 个，疗程 10~20 天，可多疗程；②tDCS 阳极刺激 DLPFC，电流密度 40~56 μA/cm²，每次 20 分钟、每日 2 次、疗程 10~20 天；③正中神经电刺激 40 Hz、10~20 mA、每分钟刺激 20~30 秒、连续 3~8 小时、每日 1 次、疗程 2 周。高压氧 0.05~0.1 MPa、每次 60~90 分钟、共 40~60 次。康复护理：气囊压力维持 25~30 cmH₂O、按需吸痰、每日评估气道；每 2 小时翻身与减压；良肢位摆放；被动关节活动每日 2~3 次。暂停指征：收缩压 >180 mmHg 或舒张压 >110 mmHg、平均动脉压 <65 mmHg、心率 <40 或 >130 次/分、呼吸 <5 或 >40 次/分、SpO₂ <88%、新发恶性心律失常。'
  },
  achilles: {
    name: '跟腱断裂修复术后',
    chief: '跟腱修复术后 __ 周，足踝活动受限、不能正常行走。',
    present: '患者 __ 前运动中（羽毛球 / 篮球）突发足跟部断裂感伴疼痛，当日行跟腱修复术。术后以短腿石膏或步行靴固定，现术后 __ 周，可拄拐部分负重，踝跖屈 __°、背屈 __°，小腿肌肉萎缩，切口愈合良好。',
    presentAlt: '患者运动中突发足跟部“啪”的断裂声并跌倒，MRI 证实跟腱完全断裂，行手术修复。术后按计划穿戴步行靴并逐步去除楔子，现转入康复以恢复踝关节活动度与肌力。',
    past: '否认高血压、糖尿病史；__（有无）既往跟腱疾病或喹诺酮类药物使用史。',
    personal: '运动习惯：每周 __ 次（跑步 / 球类）；__（不吸烟 / 吸烟 __ 年）。',
    family: '否认家族遗传病史。',
    allergy: '否认药物及食物过敏史。',
    vitals: { t: '36.5', p: '76', r: '18', bp: '126/78', spo2: '98' },
    exam: '患足跟切口愈合甲级，无红肿渗出；跟腱走行区轻压痛，修复处可触及增厚；踝跖屈 __°、背屈 __°（健侧跖屈 __°、背屈 __°）；单足提踵不能完成；小腿周径较健侧 -__ cm；足背动脉搏动可。',
    neuro: '踝背屈肌力 __ 级、跖屈肌力 __ 级；足趾感觉正常；跟腱反射（减弱 / 未引出）；腓肠肌萎缩，周径差 __ cm；未见病理征。',
    tcm: { look: '神清，面色__，形体适中', tongueBody: '舌质__', tongueCoating: '苔__', pulse: '脉__', hearing: '语声正常，无特殊气味', ask: '无恶寒发热，纳可，眠一般，二便调', pattern: '__证' },
    diagnoses: ['跟腱断裂修复术后', '踝关节活动受限', '小腿三头肌力量下降'],
    problems: ['踝关节背屈受限，步态异常', '小腿三头肌肌力下降与萎缩（周径差 __ cm）', '再断裂风险', '下肢深静脉血栓风险'],
    goalsShort: '4 周内：在步行靴内完成全范围跖屈，拄拐部分负重无痛，切口愈合良好。',
    goalsLong: '12 周内：脱靴穿普通鞋正常行走，踝背屈达健侧 90%，单足提踵 10 次；20 周后逐步重返运动。',
    plan: '第一阶段（0~2 周）：短腿石膏或步行靴 24 小时穿戴，非负重、拄拐活动；抬高患肢与冰敷控制肿胀；保持髋、膝、足趾活动度；严禁主动背屈。第二阶段（2~4 周）：步行靴内加 4~5 个楔子，第 4 周起每周去除 1 个；拄拐部分负重；脱靴做轻柔主动跖屈（靴内位置至全范围），背屈不超过靴内位置；瘢痕与腓肠肌按摩。第三阶段（4~8 周）：逐步脱拐；弹力带抗阻跖屈、内翻与外翻；坐位提踵；功率车；步态再教育（避免用膝过伸代偿背屈不足）；5~6 周争取全范围跖屈，7~8 周脱靴并在鞋内加后跟垫。第四阶段（8~12 周）：力量强化与本体感觉训练（单腿站立、摇板），背屈自然恢复。第五阶段（12~20 周）：开链到闭链渐进、单足提踵、双腿跳至单腿跳、蹦床慢跑、变向与专项训练。第六阶段（20 周以后）：爆发力与重返运动，评估单足提踵次数、踝背屈差值与跳跃对称性。全程：再断裂多发生在术后 4~12 周，禁止暴力背屈与突然加速跑跳。'
  },
  patellofemoral: {
    name: '髌骨脱位 / 髌股疼痛综合征',
    chief: '膝前痛 / 髌骨脱位后 __ 周，上下楼及下蹲时疼痛加重。',
    present: '患者 __ 前运动中屈膝扭转时出现髌骨外侧脱位（/近 __ 月反复膝前痛），经手法或自行复位。现膝前痛 VAS __ 分，上下楼与久坐后起身时加重，下蹲受限，__（有 / 无）髌骨不稳感。',
    presentAlt: '患者跑步或球类运动后出现膝前钝痛，久坐后起身明显，下蹲与下楼梯加重，无明显外伤与肿胀，休息后缓解。',
    past: '否认膝关节手术史；__（有无）既往髌骨脱位史。',
    personal: '运动项目：__（跑步 / 球类 / 健身）；__（有无）扁平足。',
    family: '否认家族遗传病史。',
    allergy: '否认药物及食物过敏史。',
    vitals: { t: '36.4', p: '74', r: '18', bp: '122/76', spo2: '98' },
    exam: '双膝外翻角 __；髌骨外推试验（±）、髌骨恐惧试验（±）、J 征（±）；髌骨研磨试验（±）；股四头肌 __ 级、臀中肌 __ 级；单腿蹲（±）诱发疼痛；浮髌试验阴性；Q 角 __°。',
    neuro: '下肢肌力 __ 级；感觉正常；腱反射正常；未见病理征；单腿站立 __ 秒；Y 平衡测试前伸差 __ cm。',
    tcm: { look: '神清，面色__，形体适中', tongueBody: '舌质__', tongueCoating: '苔__', pulse: '脉__', hearing: '语声正常，无特殊气味', ask: '无恶寒发热，纳可，眠一般，二便调', pattern: '__证' },
    diagnoses: ['髌骨脱位（首次 / 复发性）', '髌股疼痛综合征', '股四头肌与臀中肌力量不足'],
    problems: ['膝前痛（上下楼、下蹲加重，VAS __ 分）', '股内侧肌与臀中肌力量不足', '髌骨轨迹异常与不稳感', '复发脱位风险'],
    goalsShort: '4 周内：疼痛降至 ≤3/10，可完成无痛微蹲（0~30°）与上下楼梯。',
    goalsLong: '12 周内：股四头肌与臀中肌肌力达健侧 85%，单腿蹲无痛，Lysholm ≥85 分，逐步恢复跑跳。',
    plan: '第一阶段（0~2 周）：冰敷每次 20 分钟、每日 3~5 次；股四头肌等长收缩 20 次×4 组/日；直腿抬高 15 次×3 组；踝泵每日 1000 次分 10 组；首次脱位者支具伸直位固定。第二阶段（3~6 周）：股内侧肌终末伸膝（0~15°）训练 15 次×3 组；臀中肌侧抬腿 15 次×3 组；微蹲 0~30° 每次 30 秒×5 组；髌骨轨迹训练（直推与侧推）。第三阶段（7~12 周）：单腿蹲 0~45° 10 次×3 组；单腿站立平衡 30~60 秒×5 组；阶梯训练；可配合髌骨贴扎或矫形鞋垫。第四阶段（3~6 月）：慢跑、跳跃、变向渐进；重返运动前评估 Lysholm 与髌骨轨迹。禁忌：暴力屈膝、负重深蹲、膝外翻发力、剧烈跑跳、长时间屈膝久坐。'
  },
  ankylosingSpondylitis: {
    name: '强直性脊柱炎',
    chief: '腰背部疼痛、晨僵 __ 年，加重 __ 月。',
    present: '患者 __ 岁起出现腰骶部疼痛与晨僵，晨僵持续约 __ 分钟，活动后减轻、休息后加重。近年出现胸廓扩张受限与脊柱活动度下降，__（有 / 无）夜间痛醒。曾用非甾体抗炎药，疗效 __（良好 / 欠佳），__（有无）生物制剂治疗史。',
    presentAlt: '患者青年起病，腰背痛反复 __ 年，近 __ 月颈背部僵硬加重，转颈与弯腰受限。HLA-B27 阳性，骶髂关节 MRI 见骨髓水肿，为进一步康复入院。',
    past: 'HLA-B27 阳性；__（有无）虹膜炎、银屑病、炎症性肠病史。',
    personal: '__（不吸烟 / 吸烟 __ 年）；久坐办公为主。',
    family: '__（有无）强直性脊柱炎或银屑病关节炎家族史。',
    allergy: '否认药物及食物过敏史。',
    vitals: { t: '36.4', p: '78', r: '18', bp: '124/78', spo2: '98' },
    exam: '脊柱生理曲度改变，颈椎前屈 __°、后伸 __°；Schober 试验 __ cm；枕壁距 __ cm；胸廓扩张度 __ cm（<2 cm 提示胸椎活动受限）；腰椎侧屈 __°；骶髂关节压痛（±）；双髋“4”字试验（±）。',
    neuro: '四肢肌力 __ 级；感觉正常；腱反射正常；病理征未引出；BASDAI __ 分；BASFI __ 分；BASMI __ 分；6 分钟步行 __ m。',
    tcm: { look: '神清，面色__，形体偏瘦', tongueBody: '舌质__', tongueCoating: '苔__', pulse: '脉__', hearing: '语声正常，无特殊气味', ask: '无恶寒发热，纳可，眠一般，二便调', pattern: '__证' },
    diagnoses: ['强直性脊柱炎（中轴型脊柱关节炎）', '脊柱活动度与胸廓扩张受限', '慢性疼痛伴晨僵'],
    problems: ['腰背痛与晨僵（BASDAI __ 分）', '脊柱与胸廓活动度下降（胸廓扩张度 __ cm）', '姿势性后凸与呼吸功能受限', '疲劳与睡眠障碍'],
    goalsShort: '4 周内：晨僵时间缩短 ≥30 分钟，BASDAI 下降 ≥1 分，胸廓扩张度增加 ≥0.5 cm。',
    goalsLong: '12 周内：BASFI 改善 ≥1 分，维持脊柱与胸廓活动度，养成每日居家锻炼习惯。',
    plan: '三大核心为关节活动度训练、呼吸训练与姿势矫正，每日常规进行；发作期改为轻柔伸展、充分休息并结合药物控制。活动度训练：颈椎各方向活动、胸椎伸展与旋转、髋关节伸展与外展，动作缓慢、每个动作约 10 次、每日 1~2 次，以不加重疼痛为度。呼吸训练：扩胸运动与膈肌呼吸每次 5~10 分钟、每日 2 次，用于维持胸廓扩张度。姿势与睡姿：硬板床、低枕、以仰卧为主，避免长期低头与驼背坐姿；长途驾驶每小时休息一次并在腰后垫枕。肌力与有氧：背伸肌群与髋伸肌训练，游泳或快走每周 3~5 次、每次约 30 分钟。有监督或居家锻炼优于不干预，依从性是疗效关键，可用锻炼日记监控。'
  },
  shoulderInstability: {
    name: '肩关节不稳（含复发性脱位）',
    chief: '肩关节反复脱位 / 不稳感 __ 年，__（外伤后 / 过顶运动时）加重。',
    present: '患者 __ 前因 __（摔倒手撑地 / 投掷运动）出现肩关节前脱位，手法复位后恢复。此后 __（反复脱位 __ 次 / 出现抬举与投掷时的不稳与恐惧感），__（有 / 无）疼痛与夜间不适。现主动前屈 __°、外展 __°。',
    presentAlt: '患者过顶运动（游泳 / 羽毛球）后出现肩部深处疼痛与发力不实，动作到末端时有要脱出去的感觉，休息后可缓解。MRI 见盂唇损伤或关节囊松弛。',
    past: '否认肩部手术史（/有 __ 次 Bankart 修复术史）；__（有无）全身关节松弛。',
    personal: '运动项目 __；__（有无）投掷或过顶训练习惯。',
    family: '否认家族遗传病史。',
    allergy: '否认药物及食物过敏史。',
    vitals: { t: '36.5', p: '74', r: '18', bp: '122/76', spo2: '98' },
    exam: '患肩三角肌与冈下肌肌力 __ 级；主动前屈 __°、外展 __°、外旋 __°；恐惧试验（±）、复位试验（±）、加载移位试验（±）；前抽屉试验（±）；Jobe 与 Neer 试验（±）；肩胛骨动力异常（±）。',
    neuro: '上肢肌力：三角肌 __ 级、冈上肌 __ 级、冈下肌 __ 级、肩胛下肌 __ 级；腋神经支配区感觉正常；握力 __ kg；未见病理征。',
    tcm: { look: '神清，面色__，形体适中', tongueBody: '舌质__', tongueCoating: '苔__', pulse: '脉__', hearing: '语声正常，无特殊气味', ask: '无恶寒发热，纳可，眠一般，二便调', pattern: '__证' },
    diagnoses: ['复发性肩关节前不稳（/多向不稳）', '盂唇损伤（Bankart）', '肩袖与肩胛稳定肌力量不足'],
    problems: ['反复脱位与不稳感，恐惧试验阳性', '外旋与外展力量不足', '过顶与投掷功能受限', '再脱位风险'],
    goalsShort: '4 周内：疼痛 VAS ≤3 分，被动前屈达 120°、外展 90°、外旋 30°，肩胛骨时钟运动无明显代偿。',
    goalsLong: '12 周内：主动前屈与外展 ≥120°、外旋 ≥45°，手持测力计各方向达健侧 80% 以上，逐步恢复非接触运动。',
    plan: '非创伤性或多向不稳以保守治疗为主。第一阶段（0~2 周）：吊带与外展枕固定于肩胛骨平面，冷疗每日 5~6 次；其他关节主动活动与姿势教育；经医生许可后开始被动活动，限制为前屈 120°、外展 90°、内旋至腹部、外旋 30°；肩袖与肩胛胸肌等长收缩（次最大力量）。进入第二阶段标准：达到上述活动度、肩胛骨时钟运动无明显代偿、疼痛 ≤3/10、QuickDASH <60%。第二阶段（3~6 周）：主动辅助过渡到主动活动度（仰卧减重开始），约 6 周拆除吊带；强调肩袖正确激活，限制肱骨头异常上移。进入抗阻训练标准：主动活动度屈曲与外展 120°、外旋 45°，疼痛 <3/10，QuickDASH <40%，可在肩胛平面与外展 90° 完成 20 次不疲劳。第三阶段：弹力带渐进抗阻与肩胛稳定、本体感觉训练；进阶标准为测力计各方向 >80% 健侧、QuickDASH <20%。第四阶段：投掷与专项训练。第一阶段禁止超范围被动外旋与外展、禁止过顶推举；术后患者按术式与医嘱调整。'
  },
  hipFracture: {
    name: '髋部骨折术后（PFNA / 半髋）',
    chief: '髋部骨折术后 __ 天，不能独立站立行走。',
    present: '患者 __ 天前因跌倒致 __（股骨粗隆间骨折 / 股骨颈骨折）行 __（PFNA 内固定 / 半髋置换），现术后第 __ 天，可床边坐起，需助行器辅助站立约 __ 分钟。切口愈合良好，无红肿渗出。',
    presentAlt: '患者高龄跌倒后髋部骨折行手术治疗，术后疼痛控制尚可，因卧床出现下肢无力与活动恐惧，为进一步康复入院。',
    past: '高血压 __ 年；骨质疏松 __；__（有无）痴呆、糖尿病史。',
    personal: '否认吸烟史；__（独居 / 与家人同住）。',
    family: '否认家族遗传病史。',
    allergy: '否认药物及食物过敏史。',
    vitals: { t: '36.6', p: '80', r: '18', bp: '136/80', spo2: '97' },
    exam: '患髋切口愈合甲级；患髋屈 __°、外展 __°、内旋 __°；患肢短缩 __ cm；股四头肌 __ 级、臀中肌 __ 级；足跟与骶尾部皮肤完整；双下肢无肿胀。',
    neuro: '双下肢肌力 __ 级；感觉正常；病理征未引出；Berg __ 分；MORSE __ 分；起立-行走试验不能完成。',
    tcm: { look: '神清，面色__，形体偏瘦', tongueBody: '舌质__', tongueCoating: '苔__', pulse: '脉__', hearing: '语声正常，无特殊气味', ask: '无恶寒发热，纳可，眠一般，二便调', pattern: '__证' },
    diagnoses: ['股骨粗隆间骨折 PFNA 术后（/股骨颈骨折半髋置换术后）', '术后活动能力下降', '跌倒高风险', '骨质疏松症'],
    problems: ['不能独立站立与行走', '患髋活动度与臀中肌力量不足', '跌倒与再骨折风险', '压疮与深静脉血栓风险'],
    goalsShort: '2 周内：助行器下独立站立 1 分钟、行走 10 m，疼痛 VAS ≤3 分。',
    goalsLong: '6 周内：助行器独立行走 100 m，独立完成床椅转移与如厕；3 个月恢复至伤前活动水平。',
    plan: '术后早期即介入：踝泵与股四头肌等长收缩每日 3 组；床上屈髋训练（半髋置换者屈髋 ≤90°，避免内收过中线与内旋）与主动助动活动度训练；术后 1~2 天在耐受下坐起、床边站立（PFNA 内固定一般允许早期负重，半髋置换按医嘱）；助行器下渐进负重行走，每日 3~4 次、每次 5~10 分钟渐增至 20 分钟；臀中肌训练（侧卧位外展、站立位重心转移）；平衡与转移训练；防跌倒环境改造；抗骨质疏松治疗与营养支持；间歇充气加压或弹力袜预防血栓。'
  },
  aphasia: {
    name: '失语症（脑卒中 / 脑外伤后）',
    chief: '脑卒中后言语不能 / 表达困难 __ 月。',
    present: '患者 __ 前脑卒中后出现 __（完全不能言语 / 表达困难与找词困难 / 听不懂他人讲话），可发出单音节，能理解简单指令（/理解亦受损）。右手 __（利手）。头颅 CT 或 MRI 示 __ 侧大脑病灶。',
    presentAlt: '患者脑损伤后家属诉能听懂但说不出来，日常以手势交流，情绪易急躁。本次入院拟行系统言语评定与训练。',
    past: '高血压 / 心房颤动 __；__（有无）癫痫史。',
    personal: '文化程度 __；职业 __；__（有无）双语背景。',
    family: '否认家族遗传病史。',
    allergy: '否认药物及食物过敏史。',
    vitals: { t: '36.5', p: '76', r: '18', bp: '132/80', spo2: '98' },
    exam: '神志清，合作；右侧中枢性面舌瘫（±）；右上肢肌力 __ 级；可执行一步指令（/需重复与手势提示）；自发语（非流畅 / 流畅但空洞）；复述（±）；命名 __/20；阅读（±）；书写（±）。',
    neuro: '失语成套测验（WAB 或 ABC）：自发语 __、听理解 __、复述 __、命名 __、阅读 __、书写 __（AQ __）；BDAE 分级 __ 级；构音器官运动（±）；无意识障碍。',
    tcm: { look: '神清，面色__，形体适中', tongueBody: '舌质__', tongueCoating: '苔__', pulse: '脉__', hearing: '语声不能或欠清，无特殊气味', ask: '无恶寒发热，纳可，眠一般，二便调', pattern: '__证' },
    diagnoses: ['脑卒中后失语症（Broca / Wernicke / 命名性）', '右侧偏瘫', '交流障碍'],
    problems: ['口语表达受限，命名与复述困难', '听理解或阅读书写受损', '交流效率低、情绪易挫折', '社会参与减少'],
    goalsShort: '4 周内：命名正确率提高 ≥20%，可完成 2~3 词短句表达，能用手势或沟通板表达基本需求。',
    goalsLong: '12 周内：AQ 提高 ≥10 分，可在日常场景完成功能性交流（点餐、求助、打电话），家属掌握促进技巧。',
    plan: '先行成套评定（WAB 或 ABC、BDAE 分级）明确类型与严重度，训练以功能性交流为导向：①听理解训练（单词与图片匹配、指令执行，由一步到三步）；②命名训练（语义特征分析、音素提示、由命名到描述）；③复述与旋律语调治疗（适用于非流畅型）；④组句与语法训练；⑤阅读与书写训练；⑥替代与增强沟通（沟通板、图片、手势）。剂量为每日 1~2 次、每次 30 分钟、每周 5 次；难度以正确率 70%~80% 为宜，过低降级、过高升级。家属培训：放慢语速、给足反应时间、不替患者把话说完、多用是非问句辅助。同步进行情绪支持与团体交流活动，抑郁筛查（PHQ-9）阳性者转介。'
  },
  burn: {
    name: '烧伤后康复',
    chief: '烧伤创面愈合后 __ 月，关节活动受限 / 瘢痕增生。',
    present: '患者 __ 前因 __（火焰 / 热液 / 电）烧伤，烧伤面积约 __% TBSA，深度 __ 度，部位为 __（面颈 / 双手 / 四肢 / 躯干）。创面已愈合 __ 月，出现瘢痕增生、发红与痒痛，__（有 / 无）关节活动受限与挛缩。',
    presentAlt: '患者深度烧伤植皮术后创面基本愈合，现手部与腋部瘢痕挛缩影响抓握与抬举，为进一步康复入院。',
    past: '否认糖尿病史（/糖尿病 __ 年）；__（有无）吸入性损伤史。',
    personal: '否认吸烟史。',
    family: '否认家族遗传病史。',
    allergy: '否认药物及食物过敏史。',
    vitals: { t: '36.6', p: '78', r: '18', bp: '126/78', spo2: '98' },
    exam: '瘢痕部位 __、面积 __%，色泽（红 / 暗红），厚度（隆起 __ mm），温哥华瘢痕量表（VSS）__ 分；瘙痒与疼痛（有 / 无，NRS __）；肩前屈 __°、肘屈 __°、腕背伸 __°、手指总主动活动度（TAM）__°；握力 __ kg。',
    neuro: '受累肢体肌力 __ 级；感觉（减退 / 过敏）；末梢血运可；未见病理征。',
    tcm: { look: '神清，面色__，形体__', tongueBody: '舌质__', tongueCoating: '苔__', pulse: '脉__', hearing: '语声正常，无特殊气味', ask: '无恶寒发热，纳可，眠一般，二便调', pattern: '__证' },
    diagnoses: ['烧伤后瘢痕增生', '关节挛缩与活动受限', '手功能与日常生活活动受限'],
    problems: ['瘢痕增生、瘙痒与疼痛（VSS __ 分）', '关节活动度受限与挛缩风险', '手部抓握与精细动作受限', '外观改变与心理负担'],
    goalsShort: '4 周内：VSS 降低 ≥2 分，瘙痒 NRS 下降 ≥2 分，受累关节活动度增加 ≥10°。',
    goalsLong: '12 周内：瘢痕柔软度改善、关节活动度接近功能范围，可独立完成穿衣进食与轻工作。',
    plan: '①瘢痕管理：压力治疗（压力衣约 20~25 mmHg 或硅胶膜，每日佩戴约 23 小时、持续 6~12 个月至瘢痕成熟），瘢痕按摩每日 2 次、每次 10 分钟；②体位与支具：抗挛缩位摆放（腋部外展、腕背伸、手指伸展），夜间静态支具维持；③关节活动度：主动与主动辅助训练每日 2~3 次、每次 20 分钟，牵伸每次 30 秒×3~5 组；④肌力与功能：创面稳定后渐进抗阻，手功能训练（抓握、捏、对指、ADL 模拟）；⑤物理因子：超声波软化瘢痕、蜡疗改善关节活动度；⑥痒痛与心理：冷敷、抗组胺药物协同、心理支持与外观适应；⑦新愈合上皮避免过度摩擦与暴晒，训练中出现水疱或破溃应暂停并换药。'
  },
  rheumatoidArthritis: {
    name: '类风湿关节炎（手功能康复）',
    chief: '双手小关节肿痛、晨僵 __ 年，握持困难 __ 月。',
    present: '患者 __ 年前诊断类风湿关节炎，双手近端指间关节与掌指关节对称性肿痛，晨僵持续约 __ 分钟，活动后减轻。近年出现握力下降，拧毛巾与系扣困难。目前用药 __（甲氨蝶呤 / 生物制剂）。',
    presentAlt: '患者类风湿关节炎病程 __ 年，近期疾病活动度上升，双手关节肿胀、握力下降，为进一步功能康复入院。',
    past: '__（有无）间质性肺病、干燥综合征、贫血。',
    personal: '__（不吸烟 / 吸烟 __ 年）。',
    family: '__（有无）类风湿关节炎家族史。',
    allergy: '否认药物及食物过敏史。',
    vitals: { t: '36.5', p: '80', r: '18', bp: '128/78', spo2: '98' },
    exam: '双手近端指间关节与掌指关节肿胀 __ 个、压痛 __ 个；晨僵 __ 分钟；握力左 __ kg、右 __ kg；捏力 __ kg；腕背伸 __°、手指总主动活动度（TAM）__°；__（有 / 无）尺偏与天鹅颈畸形；足部压痛（±）。',
    neuro: '上肢肌力 __ 级；感觉正常；腕管 Tinel 征（±）；未见病理征；DAS28 __ 分；HAQ __ 分。',
    tcm: { look: '神清，面色__，形体偏瘦', tongueBody: '舌质__', tongueCoating: '苔__', pulse: '脉__', hearing: '语声正常，无特殊气味', ask: '无恶寒发热，纳可，眠一般，二便调', pattern: '__证' },
    diagnoses: ['类风湿关节炎（DAS28 __）', '手关节功能障碍', '握力与捏力下降'],
    problems: ['多关节肿痛与晨僵', '握力与捏力下降，日常生活活动受限', '关节畸形进展风险', '疾病活动与疲劳'],
    goalsShort: '4 周内：晨僵缩短 ≥30 分钟，握力提高 ≥2 kg，可完成系扣与拧毛巾。',
    goalsLong: '12 周内：DAS28 下降 ≥0.6，HAQ 改善，掌握关节保护技术与居家手功能训练。',
    plan: '①疾病活动控制优先：与风湿科协同调整用药，训练安排在晨僵缓解后（上午或热敷后）；②关节保护：避免长时间握持与反复用力，用大关节替代小关节，使用加粗手柄餐具与辅助器具；③活动度：每日轻柔全范围活动各关节约 10 次×2 组，避免暴力牵伸；④肌力：等长收缩起始，病情稳定后低负荷抗阻（弹力带 30%~50% 1RM、10~15 次×2~3 组）；⑤有氧：低冲击运动（步行、水中运动、功率车）每周 3~5 次、每次 20~30 分钟；⑥物理因子：急性肿胀期局部冷敷、晨僵用热疗，超声波；⑦腕与手指休息位夹板夜间使用（急性期）；⑧急性发作期减少负荷，以等长收缩与关节保护为主。'
  }
,
  facialPalsy: {
    name: '特发性面神经炎（周围性面瘫）',
    chief: '__ 侧口角歪斜、闭目不全 __ 天。',
    present: '患者 __ 天前 __（受凉 / 劳累后）出现 __ 侧耳后疼痛，继而口角向 __ 侧歪斜、闭目不全、饮水漏水，进食时食物滞留于患侧颊沟。无肢体无力、无言语不清、无头痛呕吐。外院予 __（激素 / 抗病毒 / 营养神经）治疗后症状部分缓解，仍闭目不全、额纹变浅。',
    presentAlt: '患者 __ 前晨起发现 __ 侧口角歪斜、漱口漏水，伴耳后疼痛，无听力下降及耳周疱疹。现患侧额纹消失、闭目露白、鼓腮漏气，为进一步康复入院。',
    past: '高血压病史 __ 年；糖尿病病史 __ 年；__（有无）中耳炎、耳部手术史。',
    personal: '__（不吸烟 / 吸烟 __ 年）；近期 __（有无）受凉、劳累。',
    family: '无特殊。',
    allergy: '否认药物及食物过敏史。',
    vitals: { t: '36.5', p: '76', r: '18', bp: '130/80', spo2: '98' },
    exam: '__ 侧额纹变浅、闭目不全（露白 __ mm）、鼻唇沟变浅、口角下垂；鼓腮漏气、示齿不对称；患侧耳后乳突区压痛（±）；外耳道无疱疹；House-Brackmann 分级 __ 级。',
    neuro: '四肢肌力 5 级，肌张力正常；双侧病理征未引出；面部痛温觉 __（正常 / 减退）；无眼球震颤，无复视。',
    diagnoses: ['特发性面神经炎（__ 侧，House-Brackmann __ 级）', '周围性面瘫'],
    problems: ['患侧面肌运动障碍（闭目不全、鼓腮漏气）', '角膜暴露与眼表损伤风险', '进食漏水与颊沟存食', '表情与社交受限'],
    goalsShort: '2 周内：闭目不全露白 ≤1 mm，鼓腮漏气减轻，House-Brackmann 提高 1 级；掌握眼部保护与面肌操。',
    goalsLong: '8~12 周：House-Brackmann 达 I~II 级，静态对称、联动与挛缩不明显，进食与表情基本正常。',
    plan: '①眼部保护：白天人工泪液、夜间眼膏 + 眼罩，睡眠时患侧眼睑闭合不全需遮盖，防暴露性角膜炎；②面肌功能训练：对着镜子做抬眉、闭眼、耸鼻、示齿、鼓腮、吹口哨、抿嘴，每个动作 10 次×3 组/日，动作缓慢、双侧同步、避免健侧代偿；③按摩与推拿：沿面肌走行自下而上轻柔按摩 5~10 分钟/日；④物理因子：急性期（1 周内）患侧乳突区超短波无热量、红外线或局部热敷，恢复期可低中频电刺激（避免过度刺激致联动）；⑤针灸：取阳白、四白、攒竹、地仓、颊车、翳风、合谷等，发病 1 周后开始为宜；⑥避免冷风直吹，注意面部保暖；⑦联动与挛缩预防：不做过度用力、过量重复的主动收缩，出现联动时改为轻柔被动与放松训练。'
  },
  distalRadius: {
    name: '桡骨远端骨折术后',
    chief: '__ 侧桡骨远端骨折术后 __ 天，腕关节活动受限伴肿痛。',
    present: '患者 __ 天前跌倒致 __ 侧腕部肿痛、畸形，X 线示桡骨远端骨折（__ 型），行 __（切开复位钢板内固定 / 闭合复位外固定），术后 __ 天。现腕背伸 __°、掌屈 __°、前臂旋前 __°、旋后 __°，握力 __ kg，腕周肿胀，手指活动基本正常。',
    presentAlt: '患者 __ 前因跌倒致 __ 侧桡骨远端骨折，已行内固定术，术后石膏 / 支具保护 __ 周。现骨折对位良好，腕部仍有肿胀与活动受限，握持无力，为进一步康复入院。',
    past: '高血压病史 __ 年；__（有无）骨质疏松。',
    personal: '__（不吸烟 / 吸烟 __ 年）。',
    family: '无特殊。',
    allergy: '否认药物及食物过敏史。',
    vitals: { t: '36.4', p: '78', r: '18', bp: '132/80', spo2: '98' },
    exam: '__ 侧腕部轻度肿胀，无压痛及反常活动，切口 / 钉道愈合良好；腕背伸 __°、掌屈 __°、尺偏 __°、桡偏 __°；前臂旋前 __°、旋后 __°；握力 __ kg（健侧 __ kg）；手指屈伸正常，末梢血运与感觉正常。',
    neuro: '患肢肌力 __ 级；正中神经支配区感觉 __（正常 / 减退）；Tinel 征（±）；病理征未引出；PRWE 评分 __ 分。',
    diagnoses: ['桡骨远端骨折术后（__ 侧）', '腕关节功能障碍', '握力下降'],
    problems: ['腕关节活动度受限（背伸 / 掌屈 / 旋转）', '腕周肿胀与疼痛', '握力与捏力下降', '正中神经受压风险'],
    goalsShort: '4 周内：腕背伸 ≥45°、掌屈 ≥45°，肿胀明显减轻，VAS ≤3 分，可完成拧毛巾与持筷。',
    goalsLong: '12 周内：腕背伸与掌屈各 ≥60°、旋转接近健侧，握力达健侧 70% 以上，恢复日常与工作动作。',
    plan: '①体位管理：患肢抬高（高于心脏）减轻肿胀，避免长时间下垂；②早期（0~2 周）：手指主动屈伸、肩肘活动、健侧辅助腕关节无痛范围活动，肿胀期冷敷；②中期（2~6 周，需术者确认骨折稳定）：腕关节各方向主动与助力活动、前臂旋转训练、轻负荷握力与捏力训练（软球、橡皮泥）、腕伸屈肌等长收缩；③后期（6~12 周）：渐进抗阻（弹力带 / 小哑铃）、腕关节松动、本体感觉与负重训练（推墙、四足位负重）、功能性任务（拧毛巾、开瓶盖、写字）；④物理因子：超声波、经皮电刺激、蜡疗；⑤作业治疗：ADL 适配与辅助器具，家务与工作动作分解训练；⑥监测正中神经症状（夜间麻木、Tinel 征），出现进行性加重及时告知术者。'
  },
  lumbarPostop: {
    name: '腰椎术后（椎间盘 / 椎管狭窄术后）',
    chief: '__ 侧下肢疼痛 / 麻木、行走受限，腰椎术后 __ 天。',
    present: '患者 __ 前因腰椎间盘突出 / 腰椎管狭窄行 __（椎间盘摘除 / 椎管扩大减压 / 融合内固定）术，术后 __ 天。现腰骶部酸胀，__ 侧下肢放射痛较术前明显减轻，仍有小腿外侧麻木，行走 __ m 后需休息。切口愈合良好，佩戴腰围下床活动。',
    presentAlt: '患者腰椎术后 __ 天，术后下肢放射痛缓解，但腰背肌无力、久坐及弯腰受限，行走耐力下降，为进一步康复入院。',
    past: '高血压病史 __ 年；糖尿病病史 __ 年；__（有无）腰椎手术史。',
    personal: '__（不吸烟 / 吸烟 __ 年）；职业 __（久坐 / 负重）。',
    family: '无特殊。',
    allergy: '否认药物及食物过敏史。',
    vitals: { t: '36.5', p: '78', r: '18', bp: '130/82', spo2: '98' },
    exam: '腰部切口愈合良好，腰骶部轻度压痛，椎旁肌紧张；直腿抬高试验 __ 侧 __°；__ 侧小腿外侧感觉减退；股四头肌 / 胫前肌 / 拇背伸肌力 __ 级；跟腱反射 __（存在 / 减弱）；佩戴腰围下床，步态 __。',
    neuro: '双下肢肌力 __ 级，病理征未引出；SLR __°；VAS 腰部 __ 分、下肢 __ 分；ODI __%；JOA __ 分。',
    diagnoses: ['腰椎术后（__ 术式）', '腰背肌无力', '残留神经根性症状（__ 侧）'],
    problems: ['腰背肌与核心肌力下降', '残留下肢麻木 / 放射痛', '弯腰与久坐受限，ADL 部分依赖', '术后复发与再损伤风险'],
    goalsShort: '2 周内：佩戴腰围独立步行 ≥300 m，腰部 VAS ≤3 分，掌握翻身、起坐与搬物姿势。',
    goalsLong: '12 周内：核心与腰背肌力明显改善，ODI 下降 ≥20%，可连续步行 ≥30 分钟，逐步脱腰围。',
    plan: '①术后早期（0~2 周）：以卧位 / 侧卧位为主，踝泵、股四头肌等长收缩、直腿抬高防神经粘连；轴向翻身、床边坐起训练；佩戴腰围下床短距离步行；②中期（2~6 周）：核心稳定训练（腹横肌、多裂肌激活，仰卧死虫、臀桥），腰背肌等长收缩，髋周肌力训练，水疗步行；避免腰椎屈曲 + 旋转组合动作；③后期（6~12 周）：渐进抗阻、硬拉与深蹲需术者许可，本体感觉与平衡训练，功能性搬抬训练；④物理因子：中频电、超声波、热疗缓解椎旁肌痉挛；⑤宣教：坐位 ≤30~40 分钟起身活动、正确搬物（屈髋屈膝、物体贴近躯干）、控制体重、戒烟；⑥腰围使用时间遵术者意见，逐步脱除并强化自身稳定肌。'
  },
  dpgp: {
    name: '糖尿病周围神经病变（DPN）',
    chief: '双足麻木、刺痛 __ 年，加重 __ 月。',
    present: '患者 2 型糖尿病 __ 年，血糖控制 __（良好 / 一般 / 差），近 __ 年出现双足对称性麻木、袜套样感觉减退，夜间刺痛与烧灼感明显，影响睡眠。近 __ 月行走时足底踩棉感，平衡变差，__（有 / 无）足部溃疡史。',
    presentAlt: '患者糖尿病病程 __ 年，近期双下肢麻木、针刺样疼痛加重，夜间为著，伴行走不稳，为进一步评估与康复入院。',
    past: '2 型糖尿病 __ 年，目前 __（口服药 / 胰岛素）治疗；高血压病史 __ 年；__（有无）糖尿病足、视网膜病变、肾病。',
    personal: '__（不吸烟 / 吸烟 __ 年）；饮酒 __ 年。',
    family: '糖尿病家族史（__）。',
    allergy: '否认药物及食物过敏史。',
    vitals: { t: '36.5', p: '80', r: '18', bp: '138/84', spo2: '98' },
    exam: '双足皮肤干燥、胼胝 __（有 / 无），足背动脉搏动 __（可 / 减弱）；10 g 尼龙丝检查双足 __ 点感觉减退；128 Hz 音叉振动觉减退；针刺觉、温度觉减退呈袜套样分布；踝反射 __（减弱 / 消失）；足部无溃疡。',
    neuro: '双下肢肌力 __ 级，远端为主；Romberg 征（±）；Berg 平衡量表 __ 分；MNSI 评分 __ 分；VAS 疼痛 __ 分；HbA1c __%。',
    diagnoses: ['糖尿病周围神经病变', '2 型糖尿病', '平衡功能障碍 / 跌倒风险', '糖尿病足高危足'],
    problems: ['双足感觉减退与神经性疼痛', '平衡与步态不稳，跌倒风险', '足部溃疡与感染风险', '血糖控制与生活方式管理'],
    goalsShort: '4 周内：疼痛 VAS 下降 ≥2 分，Berg 提高 ≥6 分，掌握每日足部检查与选鞋要点。',
    goalsLong: '12 周内：HbA1c 下降至 __% 以下，平衡与步行耐力改善，无足部溃疡发生。',
    plan: '①血糖与危险因素管理：与内分泌科协同控制 HbA1c <7%（个体化）、血压、血脂；②足部保护：每日自查足底与趾间（镜子辅助），温水（<37℃）洗脚后擦干趾间，不赤足行走、不用热水袋与暖足器，选宽头软底鞋、穿浅色棉袜，胼胝由专业人员处理；③感觉运动训练：平衡训练（单腿站、闭眼站立、软垫站立、重心转移）每日 2 次，步态与本体感觉训练；④肌力与耐力：下肢近端肌力训练、坐位蹬车 / 水中步行，每周 3~5 次；⑤疼痛管理：加巴喷丁 / 普瑞巴林等遵专科用药，物理因子（经皮电刺激、低强度激光）辅助；⑥有氧运动每周 ≥150 分钟中等强度，运动前后检查双足；⑦避免吸烟与久坐，减重。'
  },
  icuAw: {
    name: '重症后康复（ICU 获得性衰弱）',
    chief: '重症救治后四肢无力、不能独立坐站 __ 天。',
    present: '患者因 __（重症肺炎 / 脓毒症 / 呼吸衰竭）于 ICU 机械通气 __ 天，转出后出现四肢无力、握力下降、床上坐起与站立困难，需两人辅助转移。现神志清，可配合指令，经口进食 __（正常 / 部分依赖），二便 __。',
    presentAlt: '患者重症救治后 __ 天，脱机后仍四肢乏力、步行不能，日常生活明显依赖，为进一步康复入院。',
    past: '高血压病史 __ 年；糖尿病病史 __ 年；__（有无）慢性肺病、肾功能不全。',
    personal: '__（不吸烟 / 吸烟 __ 年）。',
    family: '无特殊。',
    allergy: '否认药物及食物过敏史。',
    vitals: { t: '36.8', p: '86', r: '20', bp: '128/76', spo2: '96' },
    exam: '神志清，精神弱，可遵指令；四肢肌肉萎缩，握力 __ kg（左）/ __ kg（右）；三角肌、股四头肌、胫前肌肌力 __ 级（MRC 总分 __/60）；四肢肌张力 __；深浅感觉 __；腱反射 __；病理征未引出。',
    neuro: 'MRC 肌力总分 __/60；Barthel 指数 __ 分；坐位平衡 __ 级；不可独立站立；无局灶性神经体征；CAM-ICU 阴性。',
    diagnoses: ['ICU 获得性衰弱 / 重症后肌无力', '__（原发病）恢复期', '运动功能障碍', '日常生活活动能力下降'],
    problems: ['四肢肌力下降与肌肉萎缩', '体位性低血压与活动耐力下降', '误吸与营养不良风险', 'ICU 后综合征（焦虑、睡眠障碍、认知影响）'],
    goalsShort: '2 周内：MRC 提高 ≥6 分，可在辅助下床边坐 10 分钟、站立 1 分钟，经口进食安全。',
    goalsLong: '6~8 周内：独立站立与短距离步行（≥50 m，助行器可），Barthel ≥60 分，出院回家或转下级机构。',
    plan: '①早期活动分级推进：床上被动 / 助力活动 → 床边坐位 → 坐站转移 → 辅助站立 → 步行，按耐受度每日 1~2 次、每次 20~30 分钟，监测心率、血压、SpO2，出现 SpO2 <90%、收缩压下降 >20 mmHg 或心率 >120 次/分即停止；②肌力训练：外周肌群渐进抗阻（弹力带 / 沙袋，从 30%~50% 1RM 起），呼吸肌训练（吸气肌阈值负荷）；③体位与并发症预防：抬高床头、定时翻身、踝泵与气压治疗防 DVT，深呼吸与排痰；④吞咽与营养：吞咽评估（饮水试验），必要时糊状饮食，营养科会诊保证蛋白质 1.2~1.5 g/kg/d；⑤心理与睡眠：筛查焦虑抑郁，睡眠管理，家属参与；⑥宣教：活动耐力自限原则、家庭改造与照护者转移技巧。'
  },
  shoulderHand: {
    name: '肩手综合征（卒中后 CRPS）',
    chief: '__ 侧肩痛、手部肿胀 __ 天（卒中后）。',
    present: '患者 __ 前脑卒中，遗留 __ 侧偏瘫。近 __ 天出现 __ 侧肩部疼痛，活动时加重，同侧手背及手指肿胀、皮温升高、肤色发红，握拳困难，夜间痛影响睡眠。',
    presentAlt: '患者脑卒中后 __ 周，近期患侧肩痛伴手部肿胀、皮肤发红，被动活动时疼痛明显，为缓解疼痛与肿胀入院。',
    past: '高血压病史 __ 年；糖尿病病史 __ 年；脑卒中 __ 次。',
    personal: '__（不吸烟 / 吸烟 __ 年）。',
    family: '无特殊。',
    allergy: '否认药物及食物过敏史。',
    vitals: { t: '36.6', p: '80', r: '18', bp: '134/82', spo2: '98' },
    exam: '__ 侧肩关节前屈 __°、外展 __°、外旋 __°（被动活动终末疼痛）；肩周压痛（+）；手背及手指凹陷性肿胀（+），皮温升高，皮肤发红；掌指关节与指间关节被动屈曲受限；腕背伸 __°。',
    neuro: '__ 侧上肢肌力 __ 级，肌张力改良 Ashworth __ 级；感觉 __（减退 / 过敏）；肩手综合征分期 __ 期；VAS __ 分。',
    diagnoses: ['肩手综合征（__ 侧，__ 期）', '脑卒中后偏瘫', '肩关节疼痛与活动受限'],
    problems: ['患侧肩痛与手部肿胀', '上肢关节活动度受限', '疼痛影响睡眠与训练耐受', '肩关节半脱位与挛缩风险'],
    goalsShort: '2 周内：肿胀减轻（手围缩小 ≥1 cm）、VAS ≤4 分，被动前屈 ≥90°且疼痛可耐受。',
    goalsLong: '8 周内：肿胀消退、疼痛 VAS ≤2 分，上肢被动活动接近正常范围，坐位下可辅助使用患手。',
    plan: '①体位：患肢抬高（手高于心脏，坐位时手放桌面 / 枕上），避免患侧输液与长时间下垂；②冷热交替浴（水温 10~15℃ 与 38~40℃ 交替，各 1~2 分钟），向心性缠绕压迫与轻柔向心按摩消肿；③避免过度牵拉与暴力被动活动，肩关节活动在无痛范围进行，防肩关节半脱位（坐位时用托板 / 臂托支撑）；④主动助力活动与双手握持训练（健手带动患手），腕背伸与指伸展训练；⑤疼痛管理：遵医嘱非甾体抗炎药 / 加巴喷丁，星状神经节阻滞或区域阻滞由疼痛科评估；⑥物理因子：超短波、经皮电刺激、低强度激光；⑦镜像治疗与感觉再训练；⑧宣教：避免患手负重、提物与外伤，日常保持抬高。'
  }
};

/* ============================================================
   鉴别诊断模板（按病种生成 6 条，借鉴分享页「鉴别诊断」tab）
   ============================================================ */
const DIFF_DX = {
  stroke: [
    { d: '脑出血', point: '起病更急，多伴头痛、呕吐、意识障碍，头颅 CT 早期即可见高密度影（脑梗死 CT 早期常无异常或低密度）；CT 见高密度灶 >30 mL 或伴中线移位时意识障碍更明显，GCS 常 ≤8 分。', against: '本例无剧烈头痛、喷射性呕吐与早期意识障碍，头颅 CT 未见高密度出血灶。', advice: '头颅 CT（必要时头颅 MRI）' },
    { d: '颅内占位性病变', point: '亚急性起病，症状在数周内进行性加重，伴头痛与视乳头水肿；增强 MRI 见环形或均匀强化灶，瘤周水肿直径常 >3 cm，占位效应在 1~2 周内加重。', against: '病程相对稳定，无进行性头痛、呕吐与视乳头水肿，影像未见占位效应与周围水肿。', advice: '头颅 MRI 增强扫描' },
    { d: '低血糖症', point: '发作性肢体无力伴出汗、心悸、饥饿感，急测血糖迅速鉴别，补糖后症状缓解；血糖 <3.9 mmol/L，补糖后 15 分钟内肌力改善。', against: '急测血糖在正常范围，无出汗、心悸、饥饿感，补糖后肢体功能无即刻改善。', advice: '急测指尖/静脉血糖，补糖后观察症状缓解' },
    { d: '癫痫发作后 Todd 麻痹', point: '有痫性发作史，肢体无力一过性，数小时至数日自行恢复，脑电图可辅助诊断；脑电图见局灶慢波或痫样放电，无力多在 24~48 小时内完全恢复。', against: '无癫痫发作史，肢体无力持续不缓解，不符合发作后一过性麻痹的特点。', advice: '脑电图；随访肌力恢复情况' },
    { d: '周围性面神经炎', point: '仅有面瘫而无肢体瘫痪，额纹消失、Bell 征阳性，闭目不全（睑裂闭合不全 >2 mm）；周围性者额纹消失，中枢性者额纹保留、仅口角漏气。', against: '除面瘫外尚有同侧肢体瘫痪与言语障碍，超出单纯周围性面神经支配范围。', advice: '头颅影像学（CT/MRI）' },
    { d: '多发性硬化', point: '症状时间与空间多发、缓解复发，MRI 示脑室旁多发白质病灶；诊断需满足 ≥2 个特征区域且新旧病灶并存，脑脊液寡克隆带阳性率约 85%。', against: '首次急性起病，无复发缓解史，影像未见脑室旁多发白质病灶。', advice: '头颅 MRI 白质病灶评估' }
  ],
  neckback: [
    { d: '腰椎管狭窄症', point: '间歇性跛行为主，直腿抬高试验多阴性，MRI 示椎管明显狭窄；行走 200~500 m 出现下肢酸胀需蹲坐缓解，MRI 椎管矢状径 <10 mm 提示狭窄。', against: '以静息痛与放射痛为主，无典型间歇性跛行，直腿抬高试验阳性更支持神经根受累。', advice: '腰椎 MRI；直腿抬高试验' },
    { d: '梨状肌综合征', point: '臀部疼痛为主，梨状肌紧张（FAIR）试验阳性率约 70%~80%，压痛位于髂后上棘与尾骨尖连线中点，腰椎 MRI 多无明显神经根压迫。', against: '疼痛以腰部与神经根走行区为主，臀部压痛不明显，梨状肌紧张试验未诱发出典型症状。', advice: '腰椎影像学；梨状肌紧张试验' },
    { d: '骶髂关节紊乱', point: '骶髂部疼痛，4 字试验阳性，X 线/CT 示骶髂关节改变。', against: '4 字试验阴性，压痛位于棘突旁与椎旁，不符合骶髂关节源性疼痛特点。', advice: '骨盆 X 线/CT；4 字试验' },
    { d: '强直性脊柱炎', point: '青年男性多见，晨僵、静息痛、活动后缓解，HLA-B27 及骶髂关节 MRI 可鉴别。', against: '年龄偏大，无长期晨僵与夜间静息痛，HLA-B27 阴性，骶髂关节影像未见侵蚀。', advice: 'HLA-B27；骶髂关节 MRI' },
    { d: '骨质疏松性椎体压缩骨折', point: '老年、轻微外伤史，X 线/MRI 示椎体楔形变，骨密度降低；骨密度 T 值 ≤-2.5，MRI 压脂像见椎体水肿信号提示新鲜骨折。', against: '无轻微外伤后突发剧痛病史，X 线未见椎体楔形变或高度丢失。', advice: '脊柱 X 线/MRI；骨密度测定' },
    { d: '肿瘤骨转移 / 脊柱结核', point: '夜间痛、进行性加重、消瘦，X 线/MRI、肿瘤标志物、血沉等可鉴别；夜间痛醒、3 个月体重下降 >5%，ESR >50 mm/h 或 CRP 明显升高需重点排查。', against: '无夜间静息痛、体重下降与低热盗汗，炎症指标与肿瘤标志物未见异常。', advice: '脊柱 X 线/MRI；肿瘤标志物、血沉' }
  ],
  ortho: [
    { d: '切口感染', point: '切口红肿热痛、渗液、发热，血常规 + CRP + 分泌物培养可鉴别；切口周围红肿 >2 cm、脓性渗液，CRP >50 mg/L 或 PCT 升高，分泌物培养阳性。', against: '切口愈合良好、无渗液，体温正常，白细胞与 C 反应蛋白未升高。', advice: '血常规、CRP、分泌物培养' },
    { d: '下肢深静脉血栓', point: '单侧下肢肿胀、疼痛、皮温升高，D-二聚体 + 下肢静脉彩超可鉴别；小腿周径差 >3 cm、Homans 征阳性，D-二聚体 >0.5 mg/L FEU，彩超见静脉不可压闭。', against: '双下肢周径基本对称、无皮温升高，D-二聚体正常，静脉彩超未见血栓。', advice: 'D-二聚体；下肢静脉彩超' },
    { d: '假体松动 / 脱位', point: '负重痛、关节活动异常或短缩，X 线正侧位可鉴别；X 线见假体周围连续透亮线 >2 mm 或假体移位，活动时突发剧痛。', against: 'X 线示假体位置良好、无周围透亮线，活动时无突发剧痛与短缩畸形。', advice: '关节 X 线正侧位' },
    { d: '关节僵硬（粘连）', point: '主动与被动活动度同时受限，被动 ROM 较健侧减少 >15°，终末感硬而韧；无红肿热痛，麻醉下松解后活动度可增加 >20°。', against: '活动度受限在镇痛与放松后明显改善，被动活动阻力不大，不符合纤维性粘连。', advice: '主被动关节活动度查体；必要时影像学复核' },
    { d: '痛风性关节炎', point: '突发红肿热痛、多在夜间，血尿酸升高，关节超声示双轨征；血尿酸 >420 μmol/L，关节液见尿酸盐结晶，超声见双轨征。', against: '血尿酸正常，无夜间突发单关节红肿热痛，关节超声未见双轨征。', advice: '血尿酸；关节超声' },
    { d: '类风湿关节炎', point: '对称性多关节肿痛、晨僵 >1 小时，RF、抗 CCP 抗体阳性。', against: '为单关节病变，无对称性多关节肿痛与晨僵，类风湿因子与抗 CCP 抗体阴性。', advice: 'RF、抗 CCP 抗体' }
  ],
  geriatric: [
    { d: '心力衰竭（心源性）', point: '活动后气促、夜间阵发性呼吸困难、下肢水肿；BNP >100 pg/mL 或 NT-proBNP >300 pg/mL、LVEF <50% 支持心源性气促。', against: '无夜间阵发性呼吸困难、端坐呼吸与下肢水肿，BNP 与心脏彩超未见异常。', advice: 'BNP；心脏彩超' },
    { d: '低蛋白血症', point: '营养不良史，白蛋白降低，水肿为凹陷性，补蛋白后改善；白蛋白 <35 g/L，凹陷性水肿，补充蛋白后 1~2 周水肿减轻。', against: '血清白蛋白在正常范围，无凹陷性水肿与营养不良表现。', advice: '血清白蛋白' },
    { d: '甲状腺功能减退', point: '畏寒、乏力、反应迟钝、黏液性水肿，甲功检查可鉴别；TSH >4.2 mIU/L 且 FT4 降低，替代治疗后乏力与反应迟钝改善。', against: 'TSH、FT3、FT4 均在正常范围，无畏寒、便秘与黏液性水肿。', advice: '甲状腺功能检查' },
    { d: '抑郁 / 焦虑躯体化', point: '情绪低落、兴趣减退，躯体症状多而客观检查阴性，量表筛查可辅助；PHQ-9 或 GAD-7 ≥10 分，躯体症状与客观检查结果不匹配。', against: 'PHQ-9 与 GAD-7 筛查阴性，乏力有贫血、电解质异常等客观指标支持。', advice: '情绪与抑郁量表筛查，结合客观检查阴性结果' },
    { d: '贫血', point: '乏力、头晕、面色苍白，血红蛋白降低，纠正贫血后症状改善；男性 Hb <130 g/L、女性 <115 g/L，纠正贫血后乏力改善。', against: '血红蛋白与红细胞参数正常，无面色苍白与活动后心悸。', advice: '血常规（血红蛋白）' },
    { d: '电解质紊乱（低钾等）', point: '乏力加重、心律失常，电解质检查可鉴别，纠正后症状缓解；血钾 <3.5 或 >5.3 mmol/L，心电图见 U 波或 T 波改变。', against: '血钾、血钠等电解质均在正常范围，纠正电解质后症状无变化。', advice: '血清电解质检查' }
  ],
  spinal: [
    { d: '脊髓炎', point: '急性起病，发热、脊柱痛，MRI 示脊髓炎症性改变，CSF 淋巴细胞升高，激素治疗有效；脑脊液白细胞 >10×10⁶/L、蛋白升高，MRI 脊髓 T2 高信号累及 ≥3 个节段。', against: '无发热与感染前驱史，MRI 未见脊髓肿胀或强化，脑脊液未见炎性改变。', advice: '脊髓 MRI；脑脊液（CSF）检查' },
    { d: '脊髓压迫症（肿瘤/椎间盘）', point: '症状在数周至数月内渐进加重，夜间痛 VAS 常 ≥6 分，可伴根性痛；MRI 增强见硬膜外或髓内强化占位，减压后功能可部分恢复。', against: 'MRI 未见椎管内占位或明显压迫，起病急骤而非慢性进行性加重。', advice: '脊髓 MRI' },
    { d: '格林-巴利综合征', point: '急性弛缓性四肢瘫，对称性，远端重于近端，CSF 蛋白细胞分离，EMG 示周围神经损害；脑脊液蛋白 >0.45 g/L 而细胞数正常，肌电图示传导速度减慢或传导阻滞。', against: '瘫痪为非对称性且伴明确感觉平面，脑脊液未见蛋白细胞分离，肌电图无广泛脱髓鞘改变。', advice: '脑脊液检查；肌电图（EMG）' },
    { d: '多发性硬化', point: '时间空间多发、缓解复发，MRI 示多发白质病灶；需 ≥2 个特征区域且新旧病灶并存，寡克隆带阳性率约 85%。', against: '无复发缓解史，MRI 未见脑室旁或脊髓多发脱髓鞘病灶。', advice: '头颅 MRI 白质病灶评估' },
    { d: '周期性瘫痪', point: '反复发作，发作时血钾降低（或正常/升高型），补钾后迅速缓解；低钾型血钾常 <3.0 mmol/L，补钾后数小时内恢复。', against: '为持续性瘫痪而非发作性，血钾正常，补钾后无快速恢复。', advice: '发作期血清钾测定' },
    { d: '重症肌无力', point: '波动性无力、眼肌常受累；新斯的明试验 30~60 分钟内明显改善，AChR 抗体阳性率约 80%。', against: '无力持续稳定无明显波动，无眼睑下垂与吞咽疲劳，新斯的明试验阴性。', advice: '新斯的明试验；AChR 抗体' },
    { d: '脊髓血管病', point: '突发起病，症状在数分钟至 12 小时内达高峰，可有脊柱痛前驱；DWI 见脊髓前部或中央高信号（ADC 减低），与血管分布区一致。', against: '有明确外伤史，MRI 未见脊髓梗死信号，起病与影像均不符合血管性病变。', advice: '脊髓 MRI' },
    { d: '亚急性联合变性', point: '后索损害为主（深感觉障碍、共济失调），维生素 B12 降低。', against: '以运动瘫痪为主，深感觉相对保留，血清维生素 B12 正常。', advice: '血清维生素 B12 测定' }
  ],
  parkinson: [
    { d: '继发性帕金森综合征（药物/毒物）', point: '有抗精神病药、胃复安等用药史或毒物接触史，停药后可恢复；用药后 4 周内出现对称性帕金森样症状，停药 2~3 个月逐渐缓解。', against: '无抗精神病药、胃复安等用药史与毒物接触史，症状不随停药改善。', advice: '用药史与毒物接触史回顾；停药后随访' },
    { d: '特发性震颤', point: '仅为姿势性震颤（无静止性），无肌强直、运动迟缓，有家族史；姿势性或动作性震颤，饮酒后减轻，无运动迟缓与强直，家族史阳性率约 50%。', against: '存在静止性震颤与肌强直、运动迟缓，而非单纯姿势性震颤。', advice: '神经系统查体；家族史询问' },
    { d: '多系统萎缩（MSA）', point: '早期出现自主神经功能障碍（体位性低血压、尿潴留）、小脑体征，对 L-DOPA 反应差；起病 3 年内出现站立收缩压下降 ≥30 mmHg 或尿失禁。', against: '无体位性低血压、尿失禁等早期自主神经障碍，无小脑性共济失调。', advice: '自主神经评估（卧立位血压）；头颅 MRI' },
    { d: '进行性核上性麻痹（PSP）', point: '垂直凝视障碍（下视困难）、躯干肌强直重于肢体，对 L-DOPA 反应差；起病 1~2 年内反复跌倒、下视受限，MRI 见中脑蜂鸟征。', against: '无下视困难与显著躯干强直，各方向眼球活动正常。', advice: '眼球凝视检查；头颅 MRI' },
    { d: '血管性帕金森综合征', point: '有明确卒中史，MRI 见基底节区腔隙灶 ≥3 个或白质病变 Fazekas ≥2 级；下肢症状重于上肢，多无静止性震颤，左旋多巴冲击试验改善 <30%。', against: '无脑血管病史，MRI 未见基底节区多发梗死灶。', advice: '头颅 MRI' },
    { d: '肝豆状核变性（Wilson）', point: '青少年起病，铜蓝蛋白降低，角膜 K-F 环阳性；血清铜蓝蛋白 <0.2 g/L，24 小时尿铜 >100 μg，K-F 环阳性率 >90%。', against: '发病年龄偏大，铜蓝蛋白正常，眼科检查未见 K-F 环，肝功能正常。', advice: '铜蓝蛋白；角膜 K-F 环；肝功能' },
    { d: '亨廷顿病', point: '舞蹈样动作、认知下降、精神行为改变，4 号染色体 CAG 重复扩增。', against: '无舞蹈样不自主运动与认知精神行为改变，无明确家族史。', advice: '基因检测（4 号染色体 CAG 重复）' },
    { d: '正常颅压脑积水', point: '三联征：认知障碍、步态异常、尿失禁，脑室扩大但颅内压正常，分流术有效；步态障碍出现最早（磁吸步态），腰穿放液 30~50 mL 后步态改善支持诊断。', against: '以震颤与强直为主，无尿失禁与明显认知下降，影像脑室未见显著扩大。', advice: '头颅 MRI/CT 评估脑室；必要时观察分流反应' }
  ],
  frozenShoulder: [
    { d: '肩袖损伤（冈上肌肌腱炎/撕裂）', point: '疼痛弧试验（60°–120°）阳性，Neer/Hawkins 征（+），MRI 示冈上肌肌腱信号改变。', against: '主动与被动活动度同步受限，MRI 未见肩袖全层撕裂，不符合以主动受限为主的特点。', advice: '疼痛弧、Neer/Hawkins 征；肩关节 MRI' },
    { d: '肱二头肌长头腱鞘炎', point: '结节间沟局限性压痛，Yergason 与 Speed 试验阳性（阳性率约 60%~70%）；肩外旋被动 ROM 多 >60°，与冻结肩的全局受限不同。', against: '结节间沟无明显压痛，Yergason 征阴性，疼痛不局限于肩前。', advice: '结节间沟压痛；Yergason 征' },
    { d: '肩峰下撞击综合征', point: '上举过程中肩痛，被动外旋可缓解，MRI 示肩峰下滑囊炎或冈上肌水肿；Neer 与 Hawkins 征阳性，肩峰下注射局麻药后疼痛缓解 >50%。', against: '疼痛弧不典型，Neer 与 Hawkins 征阴性，受限为全范围而非特定角度诱发。', advice: '肩关节 MRI' },
    { d: '钙化性肌腱炎', point: '突发剧痛，X 线示肩袖肌腱钙化影；X 线见肩袖区钙化影，急性期疼痛剧烈（VAS ≥8 分）。', against: 'X 线未见肩袖钙化影，起病隐匿渐进而非突发剧痛。', advice: '肩关节 X 线' },
    { d: '肩关节类风湿关节炎', point: '对称性多关节肿痛，X 线示关节间隙变窄与边缘性骨侵蚀；RF 阳性率约 70%、抗 CCP 约 65%。', against: '为单侧受累，无对称性多关节病变，类风湿因子与抗 CCP 阴性，X 线未见骨侵蚀。', advice: 'RF、抗 CCP 抗体；肩关节 X 线' },
    { d: '肩关节结核', point: '低热、盗汗、消瘦，影像见骨质疏松与关节间隙变窄；ESR >40 mm/h、结核菌素试验或 T-SPOT 阳性支持。', against: '无低热、盗汗与消瘦，血沉与 C 反应蛋白正常，影像未见骨质破坏。', advice: '肩关节 X 线；血沉（ESR）' },
    { d: '肩胛上神经卡压', point: '冈上、冈下肌 MMT 较健侧下降 ≥1 级，可见冈上窝与冈下窝肌萎缩；肌电图示肩胛上神经运动潜伏期延长 >3.5 ms 或见失神经电位，肩胛上切迹压痛。', against: '肩胛周围肌容积正常，无冈上肌萎缩，肌电图未见神经卡压。', advice: '肌电图（EMG）' }
  ],
  knee: [
    { d: '类风湿关节炎', point: '对称性多关节肿痛、晨僵 >1 小时，RF、抗 CCP 抗体阳性，X 线示关节间隙均匀变窄、骨侵蚀。', against: '为负重关节受累，无对称性腕、掌指关节肿痛，类风湿因子与抗 CCP 抗体阴性。', advice: 'RF、抗 CCP 抗体' },
    { d: '化脓性关节炎', point: '突发红肿热痛、发热，关节穿刺示脓性积液，血常规 CRP 升高；关节液白细胞 >50×10⁹/L、中性粒细胞 >90%，涂片或培养见病原菌。', against: '无高热与关节剧烈肿痛，关节腔无积液，白细胞与 C 反应蛋白仅轻度升高。', advice: '关节穿刺液检查；血常规、CRP' },
    { d: '痛风性关节炎', point: '夜间突发关节红肿热痛，血尿酸升高，关节超声示双轨征，秋水仙碱/降尿酸有效；血尿酸 >420 μmol/L，关节液见针状负双折射结晶。', against: '血尿酸正常，无夜间突发红肿热痛，关节超声未见双轨征。', advice: '血尿酸；关节超声' },
    { d: '半月板损伤', point: '有明确扭伤史、关节交锁与弹响，McMurray 试验阳性（阳性率约 60%）；MRI 见半月板内线状高信号达关节面提示撕裂。', against: '无明确扭伤史与关节交锁，McMurray 试验阴性，MRI 未见半月板信号异常。', advice: 'McMurray 试验；膝关节 MRI' },
    { d: '髌股关节疼痛综合征', point: '前膝痛、上下楼梯/久坐后痛，Q 角可能偏大，髌股关节研磨试验（+）；髌骨研磨或下蹲试验阳性，Q 角 >20° 提示力线异常。', against: '疼痛以内侧关节间隙与负重时为主，髌骨研磨试验阴性，不符合前膝痛特点。', advice: '髌股研磨试验；Q 角测量' },
    { d: '滑膜炎（色素绒毛结节性）', point: '单关节反复肿胀，关节穿刺液呈血性（含铁血黄素），MRI 见 T1、T2 均低信号的结节状滑膜增生；患病率 <1/10 万，确诊靠活检。', against: '无反复关节肿胀积血，关节液非血性，X 线未见分叶状软组织阴影。', advice: '关节液检查；X 线' },
    { d: '骨软骨瘤 / 滑膜软骨瘤病', point: 'X 线见关节内 2~10 mm 钙化游离体 ≥3 枚，可伴关节交锁与反复积液；滑膜软骨瘤病游离体常 >5 枚，MRI 见滑膜增厚伴低信号结节。', against: '无关节交锁与活动时弹响，X 线未见关节内游离体或骨赘。', advice: '膝关节 X 线' }
  ],
  ankleSprain: [
    { d: '踝关节骨折（第五跖骨基底部、外踝）', point: '外踝后缘或尖端 6 cm 内、第五跖骨基底部或舟骨压痛，伤后即刻及急诊不能负重行走 4 步（Ottawa 踝关节准则）；X 线见骨折线，必要时 CT。', against: 'X 线未见骨折线，外踝与第五跖骨基底无明显骨性压痛。', advice: '踝关节 X 线' },
    { d: '跟腱炎 / 跟腱部分撕裂', point: '跟腱止点上方 2~6 cm 局限性压痛、增粗，单足提踵次数较健侧减少 >30%；Thompson 试验阳性提示完全断裂，超声见腱纤维连续性中断 >50%。', against: '跟腱走行区无压痛，Thompson 试验阴性，踝跖屈力量正常。', advice: '跟腱 MRI' },
    { d: '距骨骨软骨损伤（OCD）', point: '反复扭伤后踝关节深部痛、肿胀，关节间隙压痛；MRI 见距骨顶软骨下骨髓水肿或软骨缺损（病灶 >15 mm² 或囊变 >5 mm 提示需手术评估）。', against: '疼痛位于外侧韧带区而非踝关节深部，MRI 未见距骨顶软骨信号改变。', advice: '踝关节 MRI' },
    { d: '踝关节骨性关节炎', point: '慢性踝关节疼痛、肿胀，X 线示关节间隙变窄、骨刺形成；X 线关节间隙 <2 mm、骨赘形成，多见于 50 岁以上。', against: '年龄较轻，无晨起僵硬与活动后加重的规律，X 线未见关节间隙变窄与骨赘。', advice: '踝关节 X 线' },
    { d: '痛风性关节炎（累及踝）', point: '夜间突发红肿热痛，血尿酸升高，关节超声示双轨征；血尿酸 >420 μmol/L，关节液见尿酸盐结晶。', against: '血尿酸正常，发作与扭伤明确相关，无夜间突发红肿热痛。', advice: '血尿酸；关节超声' },
    { d: '应力性骨折', point: '长期反复负重，局部疼痛，X 线早期阴性、骨扫描阳性；MRI 压脂像见局限性骨髓水肿线，2~3 周后 X 线可见骨膜反应。', against: '无近期跑跳训练量骤增史，局限性骨压痛不明显，X 线未见骨膜反应或骨折线。', advice: '骨扫描；随访 X 线' }
  ],
  chronicPain: [
    { d: '纤维肌痛综合征', point: '广泛肌肉骨骼疼痛、18 个压痛点中 ≥11 个阳性，疲劳、睡眠障碍。', against: '疼痛较局限，压痛点不呈对称分布，疲劳与睡眠障碍程度较轻。', advice: '18 个压痛点查体；疲劳与睡眠评估' },
    { d: '复杂区域疼痛综合征（CRPS）', point: '肢体疼痛伴交感神经功能障碍（皮肤温度、颜色改变），反射亢进或减弱；符合 Budapest 标准：与损伤不符的持续疼痛，且至少 3 类症状与 1 类体征。', against: '无明确肢体外伤史，无区域性皮温、出汗与肤色改变，肿胀不明显。', advice: '交感神经查体（皮温、皮色）；反射检查' },
    { d: '带状疱疹后遗神经痛', point: '先有带状疱疹皮疹，皮疹消退后遗留受累神经分布区持续神经病理性疼痛；皮疹愈合后疼痛持续 >3 个月，受累皮节存在痛觉过敏或异常性疼痛。', against: '无带状疱疹病史，疼痛不沿单侧皮节分布，皮肤无瘢痕与色素改变。', advice: '皮疹史回顾；神经查体' },
    { d: '躯体化障碍', point: '多种躯体症状而无器质性病变，与情绪相关，可有多系统症状；PHQ-15 ≥10 分，症状跨多个系统且病程 >6 个月。', against: '症状集中在疼痛与活动受限，未涉及多系统反复主诉，情绪筛查未见明显异常。', advice: '情绪评估；器质性疾病排查' },
    { d: '风湿性多肌痛', point: '近端肌群晨僵、酸痛，ESR/CRP 升高，激素治疗迅速缓解；年龄 ≥50 岁、ESR >40 mm/h 或 CRP 升高，小剂量激素 1 周内显著缓解。', against: '年龄偏轻，血沉与 C 反应蛋白正常，无肩髋带肌肉对称性晨僵与疼痛。', advice: 'ESR/CRP' },
    { d: '多发性肌炎 / 皮肌炎', point: '肌痛伴肌力下降、可有皮疹；CK 升高 2~5 倍以上，肌电图示肌源性损害，MRI 见肌肉水肿。', against: '肌酸激酶正常，无眶周紫红斑与近端肌无力，肌电图无肌源性损害。', advice: '肌酸激酶（CK）；皮疹查体；必要时肌活检' }
  ],
  dementia: [
    { d: '血管性痴呆', point: '阶梯式下降，与脑血管事件相关，MRI 示多发梗死灶或白质疏松；Hachinski 缺血评分 ≥7 分，MRI 见多发腔隙灶或 Fazekas ≥2 级白质高信号。', against: '进展隐匿平稳，无阶梯式恶化与明确卒中史，MRI 未见多发梗死灶。', advice: '头颅 MRI' },
    { d: '路易体痴呆', point: '认知波动（MMSE 日内波动 ≥2 分）、反复生动的视幻觉、帕金森综合征三者并存；DAT 显像示基底节摄取对称性减低（敏感度约 78%），对抗精神病药高度敏感。', against: '认知波动不明显，无视幻觉与帕金森样运动症状，无 REM 睡眠行为障碍。', advice: '认知与视幻觉观察；必要时影像学' },
    { d: '额颞叶痴呆', point: '行为变异型多在 45~65 岁起病，以脱抑制、淡漠、刻板行为起病，早期 MMSE 常 >24 而执行功能明显下降；MRI 见额叶与（或）前颞叶萎缩。', against: '以近记忆减退起病，人格与行为改变不突出，影像未见额颞叶局限性萎缩。', advice: '头颅 MRI' },
    { d: '正常颅压脑积水', point: '认知下降、步态异常、尿失禁三联征，脑室扩大、分流术有效；Evans 指数 >0.3，腰穿放液试验后步态改善。', against: '以记忆障碍为主，步态基本正常，无尿失禁，脑室未见明显扩大。', advice: '头颅 MRI/CT 评估脑室；必要时观察分流反应' },
    { d: '抑郁相关假性痴呆', point: '情绪低落、兴趣减退突出，认知障碍可逆，抗抑郁治疗后改善；抑郁量表 ≥10 分，认知测验呈努力不足，抗抑郁治疗 4~6 周改善。', against: '情绪筛查阴性，认知下降持续进展而非波动，抗抑郁治疗试验无改善。', advice: '情绪量表；抗抑郁治疗后随访认知变化' },
    { d: '代谢/营养性脑病（维生素 B12 缺乏、甲状腺功能减退、肝性脑病、Wernicke 脑病）', point: '基础疾病史，代谢指标异常，纠正后认知改善；B12 <200 pg/mL、TSH 升高或血氨升高，纠正后 MoCA 提高 ≥2 分。', against: '维生素 B12、甲状腺功能与肝功能均在正常范围，无营养不良与肝病史。', advice: '维生素 B12、甲功、肝功能等代谢指标' },
    { d: '药物/酒精中毒性脑病', point: '有用药/饮酒史，停药后部分可逆；抗胆碱能负荷评分高或有长期饮酒史，停药 2~4 周认知改善。', against: '无长期镇静药、抗胆碱能药使用与饮酒史，停药观察后认知无改善。', advice: '用药与饮酒史回顾' }
  ],
  cerebralPalsy: [
    { d: '遗传性痉挛性截瘫', point: '常染色体显性遗传家族史（SPG4 占 AD 型约 40%），多在 10 岁前起病，双下肢痉挛（Ashworth ≥2 级）伴剪刀步态，脑 MRI 多正常或见脊髓变细；SPG 基因检测可确诊。', against: '有明确围产期脑损伤史，病程静止而非缓慢进展，无家族史。', advice: '家族史；脑 MRI；基因检测' },
    { d: '脊髓小脑性共济失调（SCA）', point: '常染色体显性遗传，进行性小脑性共济失调、构音障碍与眼震，ICARS 评分 >10 分；基因检测见相应亚型 CAG 重复 >34 次，MRI 见小脑蚓部萎缩。', against: '病程静止，无进行性共济失调加重与家族史，MRI 未见小脑萎缩。', advice: '家族史；脑 MRI；基因检测' },
    { d: '婴儿期脊肌萎缩症（SMA）', point: '常染色体隐性遗传，出生后肌张力低下、进行性肌无力、肌萎缩，SMA1 型患儿通常 2 岁前死亡。', against: '以痉挛性瘫痪为主，肌张力增高而非低下，肌电图未见广泛失神经电位。', advice: '基因检测；肌电图' },
    { d: '发育性协调障碍（DCD）', point: '仅运动发育落后，无明显痉挛/瘫痪，认知正常，排除其他神经肌肉疾病；BOT-2 或 MABC 评分低于同龄第 5 百分位，肌张力与反射正常。', against: '存在明确肌张力增高与病理反射，运动发育里程碑明显落后，超出协调障碍范畴。', advice: '运动发育与认知评估；排除神经肌肉疾病' },
    { d: '获得性脑损伤（脑炎、脑外伤）后神经系统后遗症', point: '有明确脑炎、脑外伤或溺水等获得性事件及对应影像病灶，事件前发育里程碑正常（独走 ≤18 月龄、说话 ≤2 岁）；病程为“正常—受损”而非自出生即异常。', against: '无脑炎、脑外伤等明确后天获得性损伤事件，病史指向围产期损伤。', advice: '既往脑损伤病史回顾' },
    { d: '脑白质营养不良 / 遗传代谢病', point: '已获得的运动或认知能力进行性倒退（≥2 个发育里程碑丧失），可伴癫痫与视听觉损害；MRI 见对称性白质 T2 高信号，血尿代谢筛查、酶学或基因检测确诊。', against: '运动功能随年龄增长缓慢进步而非倒退，血尿代谢筛查未见异常。', advice: '头颅 MRI；血尿代谢筛查；遗传咨询' }
  ],
  diabeticFoot: [
    { d: '静脉性溃疡（瘀滞性溃疡）', point: '足背或小腿溃疡，周围色素沉着、曲张静脉；ABI 0.9~1.3，静脉彩超见反流 >0.5 s，溃疡多位于内踝上方。', against: '溃疡位于足底受压区而非小腿内侧，无静脉曲张与含铁血黄素沉着。', advice: '静脉彩超；ABI 测定' },
    { d: '动脉性溃疡（闭塞性动脉硬化症）', point: '好发于趾端，创面小、边界清楚，足背动脉搏动消失、ABI <0.9。', against: '足背动脉搏动可触及，踝肱指数正常，无静息痛与足趾坏疽。', advice: '足背动脉触诊；ABI；血管超声' },
    { d: '类风湿血管炎溃疡', point: '小腿伸侧多发（常 >3 处）、直径多 <2 cm 的痛性小溃疡，伴紫癜或结节，RF 阳性率 60%~70%、抗 CCP 可阳性；皮肤活检见白细胞碎裂性血管炎。', against: '无类风湿关节炎病史，类风湿因子阴性，无伸侧紫癜样皮疹。', advice: 'RF、抗 CCP 抗体' },
    { d: '外伤性溃疡（物理/化学损伤）', point: '有明确外伤、烫伤或化学损伤史，创面形态与致伤物一致（边界整齐、深度均匀）；去除原因后 2 周内面积缩小 >50%，感染控制相对容易。', against: '无明确外伤或化学灼伤史，溃疡位于糖尿病足常见受压部位。', advice: '外伤史回顾；创面评估' },
    { d: '溃疡继发感染 / 骨髓炎', point: '创面红肿热痛、脓性渗出增多伴发热，探骨试验阳性（敏感度约 0.87）；CRP >30 mg/L、ESR >70 mm/h，MRI 见骨髓水肿与骨皮质破坏，X 线改变常滞后 2 周。', against: '创面未见骨外露，探骨试验阴性，X 线未见骨质破坏与骨膜反应。', advice: 'CRP、WBC；足部 MRI' },
    { d: '糖尿病夏科关节病', point: '关节畸形、肿胀、不稳定，X 线示骨质破坏、关节脱位，常无明显疼痛；足部皮温较健侧升高 >2 ℃，X 线见跗跖关节破坏（Eichenholtz 分期）。', against: '足部无急性红肿热与骨性畸形，X 线未见关节面塌陷与骨碎片。', advice: '足部 X 线' }
  ],
  paraplegia: [
    { d: '脊髓肿瘤（硬膜外转移瘤 / 髓内室管膜瘤）', point: '慢性渐进性病程，根性痛夜间加重（VAS ≥6 分），咳嗽用力时加重；MRI 增强见硬膜外或髓内强化占位，伴椎体破坏时提示转移瘤。', against: '有明确外伤史，起病急骤，MRI 未见椎管内占位。', advice: '脊髓 MRI' },
    { d: '脊髓炎', point: '急性起病，发热、脊背痛，MRI 示脊髓炎症，激素治疗有效；脑脊液白细胞 >10×10⁶/L，MRI 髓内 T2 高信号累及 ≥3 个节段。', against: '无发热与感染前驱史，脑脊液未见细胞数升高，MRI 无脊髓肿胀强化。', advice: '脊髓 MRI；脑脊液（CSF）检查' },
    { d: '脊髓前动脉综合征', point: '突发双下肢瘫，呈分离性感觉障碍（痛温觉丧失、深感觉保留），括约肌障碍明显；DWI 见脊髓前部高信号，发病 6 小时内即可显示。', against: '有外伤史，感觉障碍为完全性而非痛温觉保留、深感觉丧失的分离模式。', advice: '脊髓 MRI' },
    { d: '脊髓型颈椎病（慢性）', point: '双侧下肢痉挛性无力，走路踩棉花感，颈 MRI 示脊髓压迫、T2WI 高信号。', against: '损伤平面在胸腰段，无长期颈肩痛与手部精细动作退化史。', advice: '颈椎 MRI' },
    { d: '多发性硬化（脊髓受累）', point: '时间与空间多发（≥2 次发作、≥2 个病灶），MRI 见脑室旁、近皮质或脊髓病灶，脑脊液寡克隆带阳性率 85%~95%；免疫治疗后年复发率下降。', against: '无复发缓解病程，颅内未见脱髓鞘病灶。', advice: '脑/脊髓 MRI' },
    { d: '痉挛性截瘫（遗传性）', point: '常染色体显性遗传，渐进性双下肢痉挛，MRI 无明确脊髓压迫；家族史阳性、病程 >5 年缓慢进展，基因检测确诊。', against: '为外伤后急性起病，无家族史与缓慢进展性痉挛病程。', advice: '家族史；脊髓 MRI；基因检测' },
    { d: '运动神经元病（ALS）', point: '上下运动神经元同时受累，进行性加重，无感觉障碍；肌电图示三个以上区域（颈、胸、腰、球）广泛神经源性损害，多在 12~24 个月内明显恶化。', against: '感觉障碍明确，无广泛肌束颤动与延髓麻痹表现，肌电图未见广泛前角损害。', advice: '肌电图（EMG）' }
  ],
  multipleSclerosis: [
    { d: '视神经脊髓炎（NMO）', point: '主要累及视神经和脊髓，MRI 示长节段脊髓病灶、视神经炎症，AQP4 抗体阳性。', against: 'AQP4 抗体阴性，脊髓病灶短于 3 个椎体节段，无严重视力丧失。', advice: '脊髓/视神经 MRI；AQP4 抗体' },
    { d: '急性播散性脑脊髓炎（ADEM）', point: '单相病程，发病前有感染或疫苗接种史，MRI 示多发白质病灶，激素治疗有效；发病前 1~4 周有感染或疫苗接种史，多为单相病程，激素治疗后数周内改善。', against: '发病前无感染或疫苗接种史，病程存在复发，不符合单相病程特点。', advice: '感染/疫苗接种史回顾；脑 MRI' },
    { d: '原发性干燥综合征神经系统受累', point: '口干眼干，Schirmer 试验 <5 mm/5 min，抗 SSA/SSB 阳性（SSA 约 60%~70%）；唇腺活检见灶性淋巴细胞浸润（灶性指数 ≥1）。', against: '无口干、眼干与腮腺肿大，抗 SSA/SSB 抗体阴性。', advice: '抗 SSA/SSB 抗体' },
    { d: '系统性红斑狼疮神经系统受累', point: '多系统损害，ANA、dsDNA 抗体阳性；ANA 阳性率 >95%，抗 dsDNA 特异性高，常伴肾脏与皮肤损害。', against: '无皮疹、关节炎与肾脏损害，ANA 与抗 dsDNA 抗体阴性。', advice: 'ANA、dsDNA 抗体' },
    { d: 'Behçet 病', point: '口腔溃疡、外阴溃疡、葡萄膜炎、神经系统受累（如脑干、脊髓）；口腔溃疡每年 ≥3 次、外阴溃疡与葡萄膜炎，针刺反应阳性。', against: '无反复口腔与外阴溃疡，无葡萄膜炎，针刺反应阴性。', advice: '口腔、外阴、眼部查体' },
    { d: '淋巴瘤样肉芽肿病', point: '血管中心性淋巴增殖性疾病，可累及中枢；伴肺结节（多 <3 cm）与皮肤损害，EBV 阳性，活检见血管中心性淋巴细胞浸润与坏死。', against: '无肺部结节与皮肤损害，影像未见血管中心性病变。', advice: '影像学；必要时组织活检' },
    { d: 'CNS 淋巴瘤', point: 'MRI 见均匀明显强化的单发或多发占位，LDH 可升高；糖皮质激素治疗后 1~2 周内病灶可缩小 >50%（“幽灵肿瘤”），确诊需立体定向活检。', against: '影像未见占位性病变与强化，乳酸脱氢酶正常，无激素治疗后病灶缩小现象。', advice: '头颅 MRI；LDH；组织活检' }
  ],
  tbi: [
    { d: '脑卒中（缺血 / 出血）', point: '卒中多为突发局灶性体征而无外伤痕迹；本例有明确外伤史、伤后即昏迷，头颅 CT 见脑挫裂伤、硬膜下或硬膜外血肿，GCS ≤8 持续 >6 小时与外伤程度相符。', against: '有明确外伤史与手术切口，伤后即刻昏迷，不符合卒中突发局灶体征的特点。', advice: '头颅 CT / MRI；外伤史与起病形式核对' },
    { d: '迟发性颅内血肿', point: '伤后出现中间清醒期后再恶化，伴头痛、呕吐、瞳孔变化，需警惕硬膜下或硬膜外血肿；伤后 24~72 小时复查 CT 见新发血肿，伴 GCS 下降 ≥2 分。', against: '无中间清醒期后再次恶化，复查头颅 CT 未见新发血肿。', advice: '复查头颅 CT（伤后 24–72 小时）' },
    { d: '颅内感染', point: '术后发热、颈抵抗、意识波动，脑脊液白细胞与蛋白升高；脑脊液白细胞 >10×10⁶/L、糖降低、蛋白升高，培养或测序见病原。', against: '体温正常、无颈抵抗，脑脊液细胞数与蛋白未见升高。', advice: '腰椎穿刺脑脊液检查；血常规、CRP、PCT' },
    { d: '创伤后癫痫', point: '发作性意识丧失、肢体抽搐、双眼上翻，脑电图可见痫样放电；伤后 1 周内出现抽搐为早期发作，脑电图见痫样放电。', against: '无抽搐发作史，脑电图未见痫样放电。', advice: '脑电图（必要时长程监测）' },
    { d: '代谢性脑病（电解质 / 血糖 / 酒精戒断）', point: '意识波动伴电解质紊乱、低血糖或有长期饮酒史，纠正代谢异常后好转；血钠 <125 mmol/L、血糖 <3.9 mmol/L 或血氨升高，纠正后意识改善。', against: '电解质、血糖与肝功能正常，无长期饮酒史。', advice: '血糖、电解质、肝功能；饮酒史询问' },
    { d: '创伤后谵妄', point: '注意力波动、昼夜颠倒、幻觉，症状在数小时至数日内起伏，CAM 评估阳性；CAM 阳性，注意力与意识水平波动，多在伤后 1~3 天出现。', against: '注意力与意识状态相对稳定，CAM 评估阴性，昼夜节律基本正常。', advice: 'CAM 谵妄评估；精神科会诊' }
  ],
  tha: [
    { d: '假体脱位', point: '突发髋部剧痛、患肢短缩外旋、活动完全受限，X 线示股骨头脱出髋臼；X 线见股骨头脱出髋臼，患肢短缩 ≥2 cm 并外旋。', against: '无患肢短缩与外旋畸形，X 线示假体在位。', advice: '髋关节 X 线正侧位；立即制动并联系手术医师' },
    { d: '假体周围骨折', point: '跌倒或负重后突发剧痛、不能负重，X 线或 CT 见假体周围骨皮质断裂（Vancouver 分型多位于假体柄远端或转子间），断面间隙 >2 mm 或假体柄下沉 >2 mm 提示不稳；无菌性松动则为渐进性痛、无外伤史。', against: 'X 线未见假体周围骨皮质断裂，负重时无突发剧痛。', advice: '髋关节 X 线 / CT' },
    { d: '切口感染 / 假体周围感染', point: '切口红肿渗液、发热、髋部持续疼痛，CRP、ESR、PCT 升高；CRP >50 mg/L、ESR >30 mm/h，分泌物培养阳性。', against: '切口愈合良好无渗液，体温正常，CRP 与 ESR 未升高。', advice: '血常规、CRP、ESR、PCT；必要时关节穿刺' },
    { d: '下肢深静脉血栓', point: '单侧下肢肿胀、疼痛、皮温升高，D-二聚体升高，静脉彩超见血栓；小腿周径差 >3 cm，D-二聚体 >0.5 mg/L FEU，彩超见静脉不可压闭。', against: '双下肢周径对称，D-二聚体正常，静脉彩超未见血栓。', advice: 'D-二聚体；下肢静脉彩超' },
    { d: '坐骨神经损伤', point: '术后足下垂、小腿外侧与足背感觉减退，踝背伸肌力下降；踝背伸肌力 ≤3 级、小腿外侧与足背感觉减退，肌电图见失神经电位。', against: '踝背伸肌力正常，小腿外侧与足背感觉正常，无足下垂。', advice: '神经系统查体；肌电图（必要时）' },
    { d: '异位骨化', point: '术后数周髋部僵硬、活动度进行性下降，X 线见关节周围骨化影；X 线见关节周围云絮状骨化影，碱性磷酸酶可升高，多在术后 4~12 周出现。', against: 'X 线未见关节周围骨化影，活动度随训练逐步改善。', advice: '髋关节 X 线；碱性磷酸酶' }
  ],
  tka: [
    { d: '假体周围感染', point: '膝部持续疼痛、肿胀发热、切口渗液，CRP、ESR 升高，关节液白细胞升高；关节液白细胞 >1.7×10⁹/L 或中性粒 >50%，CRP 持续 >10 mg/L。', against: '切口愈合良好，无发热与渗液，CRP、ESR 与关节液白细胞未见升高。', advice: '血常规、CRP、ESR；关节穿刺液检查' },
    { d: '下肢深静脉血栓', point: '小腿肿胀、压痛、皮温升高，D-二聚体升高，静脉彩超可确诊；小腿周径差 >3 cm，D-二聚体升高，彩超见血栓。', against: '小腿无肿胀压痛，D-二聚体正常，静脉彩超阴性。', advice: 'D-二聚体；下肢静脉彩超' },
    { d: '关节僵硬（纤维粘连）', point: '术后 6 周屈膝仍 <90°，被动活动阻力大，无感染征象。', against: '屈膝已超过 90°，被动活动阻力不大，活动度仍在改善中。', advice: '关节活动度测量；必要时麻醉下松解评估' },
    { d: '腓总神经麻痹', point: '足下垂、足背感觉减退、踝背伸无力，多与术中牵拉或血肿压迫有关；踝背伸肌力 ≤3 级、足背感觉减退，肌电图见腓总神经损害。', against: '踝背伸肌力正常，足背感觉无减退，无足下垂。', advice: '神经系统查体；肌电图' },
    { d: '假体松动', point: '负重时膝周持续疼痛、起步痛明显，X 线见假体周围透亮线；X 线见假体周围透亮线 >2 mm 且进行性增宽。', against: 'X 线未见假体周围透亮线，起步痛不明显。', advice: '膝关节 X 线正侧位' },
    { d: '复杂区域疼痛综合征', point: '疼痛程度与体征不符，伴皮温改变、出汗异常、痛觉过敏，肿胀弥漫；符合 Budapest 标准，双侧皮温差 >1 ℃，伴痛觉过敏。', against: '皮温正常，无痛觉过敏与弥漫性肿胀，疼痛与体征相符。', advice: '临床诊断为主；可结合三相骨扫描' }
  ],
  rotatorCuff: [
    { d: '术后再撕裂', point: '术后突然用力后疼痛加重、主动抬举明显无力，MRI 示肌腱连续性中断；MRI 见肌腱连续性中断，主动前屈肌力下降 ≥1 级。', against: '无突然用力后疼痛加重与主动抬举无力，MRI 示肌腱连续性良好。', advice: '肩关节 MRI' },
    { d: '粘连性关节囊炎（冻结肩）', point: '主动与被动活动均受限，外旋受限突出，无明显肌力下降；被动外旋 <30°，被动前屈较术后目标下降 >20°，外旋受限最突出。', against: '被动活动度优于主动，外旋受限不突出，不符合关节囊挛缩特点。', advice: '被动活动度测量；必要时肩关节 MRI' },
    { d: '肩峰下撞击综合征', point: '上举 60°–120° 疼痛弧阳性，Neer / Hawkins 征阳性。', against: '疼痛弧不典型，Neer 与 Hawkins 征阴性。', advice: 'Neer、Hawkins 征；肩关节超声' },
    { d: '肱二头肌长头腱炎', point: '结节间沟局限性压痛，Yergason 与 Speed 试验阳性（阳性率约 60%~70%），屈肘抗阻时肩前痛；超声见腱鞘积液、腱体增厚 >5.5 mm。', against: '结节间沟无压痛，Yergason 征阴性。', advice: '结节间沟压痛检查；肩关节超声' },
    { d: '肩关节感染', point: '术后发热、肩部红肿热痛、活动明显受限，CRP 与 ESR 升高；CRP >50 mg/L、ESR 升高，关节穿刺液白细胞明显升高。', against: '无发热与肩部红肿热痛，CRP、ESR 正常。', advice: '血常规、CRP、ESR；关节穿刺' },
    { d: '肩胛上神经损伤', point: '冈上肌、冈下肌萎缩，外旋与外展起始无力，肌电图示神经损害；肌电图见冈上或冈下肌失神经电位，外旋与外展起始肌力下降 ≥1 级。', against: '冈上肌与冈下肌容积正常，肌电图未见神经损害。', advice: '肌电图 / 神经传导' }
  ],
  acl: [
    { d: '术后关节纤维化（僵硬）', point: '术后 8 周屈伸仍明显受限、髌骨活动度差，无感染表现。', against: '屈伸角度按计划推进，髌骨活动度良好，未达关节僵硬标准。', advice: '关节活动度与髌骨滑动测量；必要时 MRI' },
    { d: '移植物再断裂', point: '再次扭伤后膝关节失稳、Lachman 试验松弛度增加，MRI 示移植物中断；Lachman 松弛度较术后增加，KT-1000 侧差 >5 mm，MRI 见移植物中断。', against: 'Lachman 试验稳定，无再次扭伤事件，MRI 示移植物连续。', advice: 'Lachman / 前抽屉试验；膝关节 MRI' },
    { d: '合并半月板损伤', point: '关节间隙局限性压痛，McMurray 试验阳性（特异度约 80%），可有交锁与弹响；MRI 见半月板内信号达关节面（Ⅲ级信号），撕裂长度 >5 mm 有意义。', against: '无关节交锁与间隙压痛，McMurray 试验阴性。', advice: 'McMurray 试验；膝关节 MRI' },
    { d: '髌股关节疼痛综合征', point: '前膝痛，上下楼与久坐后加重，髌骨研磨试验阳性；髌骨研磨试验阳性、下蹲痛，Q 角 >20°。', against: '前膝痛不明显，髌骨研磨试验阴性。', advice: '髌骨研磨试验；Q 角测量' },
    { d: '下肢深静脉血栓', point: '小腿肿胀压痛、皮温升高，D-二聚体升高；小腿周径差 >3 cm，D-二聚体 >0.5 mg/L FEU。', against: '小腿无肿胀压痛，D-二聚体正常。', advice: 'D-二聚体；下肢静脉彩超' },
    { d: '关节感染', point: '术后持续发热、关节肿胀积液、活动剧痛，CRP 明显升高；关节液白细胞 >50×10⁹/L，CRP >50 mg/L，伴发热。', against: '无发热与关节积液，CRP 正常，切口愈合良好。', advice: '血常规、CRP；关节穿刺液检查' }
  ],
  distalRadius: [
    { d: '复杂区域疼痛综合征（CRPS）', point: '疼痛与损伤程度不符，伴皮温改变、出汗异常、痛觉过敏与弥漫性肿胀；符合 Budapest 标准：双侧皮温差 >1 ℃、痛觉过敏、弥漫性肿胀。', against: '皮温与肤色正常，无痛觉过敏与弥漫性肿胀，疼痛与损伤程度相符。', advice: '临床诊断为主；可结合三相骨扫描' },
    { d: '腕管综合征', point: '拇食中指麻木、夜间加重，Tinel 征与 Phalen 征阳性，肌电图示正中神经受压；Phalen 试验 60 秒内出现麻木，肌电图见正中神经远端潜伏期延长。', against: '无夜间手指麻木，Tinel 与 Phalen 征阴性，肌电图未见正中神经受压。', advice: 'Tinel / Phalen 试验；肌电图' },
    { d: '骨折延迟愈合 / 不愈合', point: '持续腕部疼痛、负重痛，X 线示骨折线未闭合、骨痂不足；术后 3 个月 X 线骨折线仍清晰、无连续骨痂。', against: 'X 线示骨折线模糊、骨痂形成良好，无持续负重痛。', advice: '腕关节 X 线 / CT' },
    { d: '下尺桡关节不稳', point: '腕尺侧痛，旋转时弹响与无力，尺骨小头较健侧突出 >5 mm 或按压“琴键征”阳性；MRI 见三角纤维软骨复合体撕裂或尺骨变异 >2 mm。', against: '腕旋转无弹响与尺侧疼痛，影像下尺桡关节对位良好。', advice: '腕关节 X 线（旋前旋后位）；MRI' },
    { d: '伸拇长肌腱断裂', point: '保守治疗或内固定后突然不能主动伸拇指指间关节（垂拇），被动活动正常；超声见肌腱连续性中断，断裂间隙 >1 cm 需重建。', against: '拇指末节可主动伸展，无伸拇长肌腱断裂表现。', advice: '伸拇长肌腱功能检查；腕关节超声' },
    { d: '创伤性关节炎', point: '活动后腕痛、活动度受限，X 线示关节间隙变窄、关节面不平；X 线关节间隙 <2 mm、关节面不平，活动后持续疼痛。', against: 'X 线关节面平整、间隙正常，活动后无持续性腕痛。', advice: '腕关节 X 线' }
  ],
  handInjury: [
    { d: '肌腱粘连 / 再断裂', point: '主动屈伸明显小于被动活动度提示粘连；主动活动突然丧失提示再断裂；主动与被动活动度差 >20° 提示粘连，主动活动突然丧失提示再断裂。', against: '主动与被动活动度差距不显著，无主动活动突然丧失，肌腱连续性可。', advice: '主被动活动度对比；超声 / MRI' },
    { d: '指间关节挛缩', point: '关节被动活动亦受限，侧副韧带与掌板挛缩，常见于制动过久；被动活动度较正常减少 >20°，终末感硬。', against: '被动活动度明显优于主动，关节被动活动无明显阻力，不符合挛缩。', advice: '关节活动度测量；手部 X 线' },
    { d: '复杂性区域疼痛综合征', point: '手部弥漫性肿胀、皮色改变、痛觉过敏，疼痛与损伤程度不符；符合 Budapest 标准，双侧皮温差 >1 ℃。', against: '皮温与肤色正常，无痛觉过敏与弥漫性肿胀，疼痛程度与损伤相符。', advice: '临床诊断；必要时骨扫描' },
    { d: '手部感染', point: '切口红肿热痛、脓性渗液、发热，血常规与 CRP 升高；CRP >50 mg/L，分泌物培养阳性。', against: '切口愈合良好无渗液，无红肿热痛，白细胞与 C 反应蛋白正常。', advice: '血常规、CRP；分泌物培养' },
    { d: '周围神经损伤', point: '支配区感觉减退、两点辨别觉增大，可有爪形手或猿手畸形；两点辨别觉 >6 mm 为异常，肌电图见相应神经损害。', against: '两点辨别觉在正常范围，无爪形手或猿手畸形，肌力分布不符合单一神经支配区。', advice: '感觉与运动功能检查；肌电图' },
    { d: '瘢痕挛缩', point: '瘢痕条索牵拉致关节活动受限，皮肤紧张，多见于烧伤或跨关节伤口；瘢痕跨越关节、被动牵拉痛，活动度减少 >20°。', against: '瘢痕柔软、无条索牵拉，未跨越关节，关节被动活动不受限。', advice: '瘢痕评估；必要时康复矫形器' }
  ],
  amputation: [
    { d: '残肢感染 / 伤口不愈', point: '残端红肿热痛、渗液、异味，血常规与 CRP 升高；糖尿病与血管病变患者风险更高；CRP >50 mg/L，残端红肿范围 >2 cm 或脓性渗液。', against: '残端切口愈合良好，无红肿、渗液与异味，炎症指标正常。', advice: '血常规、CRP；分泌物培养；创面评估' },
    { d: '残肢神经瘤', point: '残端局限性剧痛、轻触即痛，Tinel 征点状阳性并向远端放射，VAS 常 ≥6 分；超声见残端神经增粗超过邻近段 2 倍，局部封闭后疼痛缓解 >50% 支持诊断。', against: '残端疼痛呈弥漫性而非点状剧痛，Tinel 征不典型，触压无放射痛。', advice: '残端查体；必要时超声 / MRI' },
    { d: '幻肢痛', point: '已切除肢体出现疼痛感，性质多样（烧灼、针刺、痉挛），常与残肢痛并存；疼痛位于已切除肢体，VAS ≥4 分并影响睡眠。', against: '仅有幻肢感（位置与形态感知）而无疼痛，未达幻肢痛诊断。', advice: '疼痛性质与部位评估；VAS / NRS 记录' },
    { d: '关节挛缩', point: '髋（膝）屈曲挛缩，被动伸展受限，多因残肢长期屈曲位摆放；髋（膝）被动伸展缺失 >10°。', against: '髋（膝）关节被动活动度基本正常，尚无固定性屈曲挛缩。', advice: '关节活动度测量；体位管理评估' },
    { d: '对侧肢体过度负荷损伤', point: '健侧膝痛、腰痛，与单侧负重和步态代偿相关；健侧膝痛 VAS ≥3 分，负重后加重。', against: '健侧膝关节无疼痛与肿胀，X 线未见明显退变加重。', advice: '健侧关节查体；必要时 X 线' },
    { d: '假肢接受腔不适 / 皮肤破损', point: '穿戴后局部压红、水疱或溃疡，多与接受腔适配不良有关；穿戴 30 分钟内出现压红不消退或水疱。', against: '穿戴后皮肤完整、无持续压红与水疱，接受腔适配基本良好。', advice: '接受腔适配评估；皮肤检查；联系假肢技师' }
  ],
  copd: [
    { d: '心力衰竭（心源性气促）', point: '夜间阵发性呼吸困难、端坐呼吸、双下肢水肿，BNP 升高，心脏彩超示射血分数下降；BNP >100 pg/mL 或 NT-proBNP >300 pg/mL，LVEF <50%。', against: '无夜间阵发性呼吸困难、端坐呼吸与下肢水肿，BNP 与心脏彩超正常。', advice: 'BNP / NT-proBNP；心脏彩超' },
    { d: '支气管哮喘', point: '发作性喘息、可逆性气流受限，支气管舒张试验阳性，多有过敏史；支气管舒张试验 FEV1 改善 ≥12% 且 ≥200 mL。', against: '无发作性喘息与过敏史，支气管舒张试验阴性，气流受限不完全可逆。', advice: '肺功能 + 支气管舒张试验；过敏史' },
    { d: '肺栓塞', point: '突发气促、胸痛、低氧血症，D-二聚体升高，CTPA 可确诊；D-二聚体 >0.5 mg/L FEU，CTPA 见充盈缺损。', against: '无突发胸痛与低氧血症加重，D-二聚体正常，无下肢深静脉血栓证据。', advice: 'D-二聚体；CTPA（必要时）' },
    { d: '贫血', point: '乏力、气促、面色苍白，血红蛋白降低，活动耐量下降与贫血程度相关；Hb <130 g/L（男）、<115 g/L（女）。', against: '血红蛋白正常，无面色苍白与心悸，气促与活动量相关而非贫血程度。', advice: '血常规（血红蛋白、MCV）' },
    { d: '间质性肺病', point: '进行性气促、干咳，双下肺爆裂音，高分辨率 CT 示网格影；HRCT 见网格影或蜂窝，DLCO <70% 预计值。', against: '双肺未闻及爆裂音，高分辨率 CT 未见网格影与蜂窝改变，弥散功能未见显著下降。', advice: '胸部高分辨率 CT；肺功能（弥散）' },
    { d: '自发性气胸', point: '突发一侧胸痛与气促，患侧呼吸音减低或消失、叩诊鼓音；X 线见胸膜线且肺压缩 >20%，CT 可发现少量气胸与肺大疱。', against: '双侧呼吸音对称，X 线未见气胸线与肺压缩。', advice: '胸部 X 线 / CT' }
  ],
  cardiac: [
    { d: '心绞痛复发 / 支架内再狭窄', point: '活动后胸闷胸痛，休息或含服硝酸甘油可缓解，心电图 ST 段动态改变；症状发作时 ST 段压低 ≥0.1 mV 或抬高，肌钙蛋白升高。', against: '无活动后典型胸痛，症状以气促为主，心电图未见 ST 段动态改变。', advice: '心电图（症状发作时）；心肌标志物；必要时冠脉造影' },
    { d: '心力衰竭失代偿', point: '活动耐量进行性下降、夜间不能平卧、下肢水肿，BNP 明显升高；BNP >300 pg/mL，3 天体重增加 >2 kg。', against: '无夜间不能平卧与下肢水肿，BNP 未见明显升高。', advice: 'BNP / NT-proBNP；心脏彩超' },
    { d: '心律失常', point: '心悸、脉搏不齐，动态心电图示房颤、频发室早或传导阻滞；动态心电图见频发室早 >10% 或阵发性房颤。', against: '心律齐，静息与运动心电图未见明显心律失常。', advice: '心电图 / 24 小时动态心电图' },
    { d: '运动性低血压', point: '运动中头晕、乏力、血压下降超过 10 mmHg，需调整运动强度与体位。', against: '运动前后血压平稳，无收缩压下降超过 10 mmHg 的表现。', advice: '运动前后血压监测；运动试验评估' },
    { d: '贫血', point: '乏力、气促、面色苍白，血红蛋白降低，可加重心肌缺血；Hb <130 g/L（男）、<115 g/L（女）。', against: '血红蛋白正常，无贫血相关乏力与心悸。', advice: '血常规' },
    { d: '肺部疾病所致气促', point: '咳嗽咳痰、哮鸣音，肺功能示阻塞性通气障碍，与心脏原因气促鉴别；FEV1/FVC <0.7，支气管舒张试验阴性。', against: '肺功能未见阻塞性通气障碍，双肺未闻及哮鸣音。', advice: '肺功能；胸部影像' }
  ],
  facialPalsy: [
    { d: '中枢性面瘫（脑卒中）', point: '仅下半面肌受累：额纹保留、闭目有力（睑裂完全闭合），仅口角下垂 2~3 mm、鼓腮漏气；常伴同侧肢体无力或言语不清，头颅 CT/MRI 见对应病灶。', against: '额纹变浅、闭目不全，属全面肌受累，不符合中枢性面瘫仅下半面受累的特点。', advice: '神经系统查体；头颅 CT / MRI' },
    { d: 'Ramsay-Hunt 综合征', point: '面瘫伴耳甲腔或耳道疱疹、剧烈耳痛（VAS ≥7 分），疱疹多在面瘫前后 1~3 天内出现，可伴听力下降、耳鸣与眩晕；HB 分级 ≥IV 级，可检出 VZV-IgM 或疱液 PCR 阳性。', against: '耳部无疱疹与剧烈疼痛，无听力下降与眩晕。', advice: '耳部查体；病毒学检测（必要时）' },
    { d: '听神经瘤', point: '渐进性（数月至数年）面瘫伴单侧感音神经性听力下降、耳鸣；纯音听阈 >30 dB、ABR 见Ⅰ~Ⅴ 波间期延长，MRI 增强见内听道或桥小脑角占位。', against: '无渐进性单侧听力下降与耳鸣，MRI 未见桥小脑角占位。', advice: '头颅 MRI 增强' },
    { d: '吉兰-巴雷综合征', point: '对称性弛缓性肢体无力、腱反射消失，多在 2 周内达高峰（4 周内）；脑脊液蛋白 >0.45 g/L 而细胞数 <10/μL（蛋白细胞分离），肌电图见传导阻滞。', against: '无对称性肢体无力与腱反射消失，脑脊液未见蛋白细胞分离。', advice: '脑脊液检查；肌电图' },
    { d: '糖尿病性单神经病', point: '有糖尿病史，面瘫恢复较慢，血糖控制不佳，需与特发性面神经炎鉴别；HbA1c ≥7% 且血糖控制不佳，恢复期延长。', against: '空腹血糖与糖化血红蛋白正常，无糖尿病史。', advice: '血糖、糖化血红蛋白' },
    { d: '桥小脑角占位 / 脑干病变', point: '面瘫伴其他脑神经（Ⅴ、Ⅵ、Ⅷ）损害、共济失调或锥体束征；纯音听阈 >30 dB 或 ABR Ⅰ~Ⅴ 波间期 >4.5 ms，MRI 增强见桥小脑角或脑干病灶。', against: '除面神经外其余脑神经未见异常，无共济失调与锥体束征，影像阴性。', advice: '头颅 MRI' }
  ],
  vestibular: [
    { d: '前庭神经炎', point: '急性持续性眩晕数天，伴自发性眼震与平衡障碍，无听力下降，冷热试验单侧减弱；持续眩晕 >24 小时，自发性眼震，冷热试验单侧减弱 >25%。', against: '眩晕为体位诱发、每次持续数十秒，非持续数天，未见自发性眼震。', advice: '前庭功能检查（冷热试验、vHIT）' },
    { d: '梅尼埃病', point: '发作性眩晕伴波动性听力下降、耳鸣与耳闷，发作持续 20 min 至数小时。', against: '无波动性听力下降、耳鸣与耳闷，纯音测听正常。', advice: '纯音测听；耳科评估' },
    { d: '中枢性眩晕（后循环缺血 / 小脑梗死）', point: '眩晕伴复视、构音障碍、共济失调或肢体无力；HINTS 见头脉冲试验正常、眼震方向随注视改变或眼偏斜（任一阳性提示中枢），DWI 见后循环梗死（发病 48 小时内敏感度约 80%）。', against: '无复视、构音障碍与共济失调，HINTS 检查未见中枢性征象，MRI 阴性。', advice: '头颅 MRI / MRA；神经科急会诊' },
    { d: '前庭性偏头痛', point: '反复眩晕伴偏头痛史，发作时有畏光畏声，可有视觉先兆；偏头痛史，发作伴畏光畏声，持续 5 分钟至 72 小时。', against: '无偏头痛病史，发作时不伴畏光、畏声与视觉先兆。', advice: '头痛病史询问；神经科评估' },
    { d: '体位性低血压', point: '由卧到立时头晕黑朦，血压下降 ≥20/10 mmHg，无旋转性眼震。', against: '卧立位血压变化在正常范围，无起身黑朦，症状由头位转动诱发。', advice: '卧立位血压测量' },
    { d: '颈性眩晕', point: '颈部活动诱发，伴颈痛与活动受限，影像示颈椎退变，需排除血管性因素；颈部旋转 30 秒内诱发，伴颈痛与活动受限。', against: '眩晕由躺下、翻身诱发而非颈部旋转，颈椎影像未见明显压迫。', advice: '颈椎影像；颈部血管超声' }
  ],
  peripheralNerve: [
    { d: '神经根病变（颈椎 / 腰椎）', point: '疼痛沿神经根皮节分布，Spurling 试验阳性（敏感度约 50%）、直腿抬高试验阳性（敏感度约 91%）；MRI 见椎间盘突出压迫神经根，与症状侧一致。', against: '疼痛不沿神经根走行放射，Spurling 与直腿抬高试验阴性，MRI 未见神经根受压。', advice: '脊柱 MRI；神经根张力试验' },
    { d: '脊髓病变', point: '伴上运动神经元体征（病理征阳性、腱反射亢进）与明确感觉平面（较健侧差 ≥1 个节段），可有二便障碍；MRI 见脊髓内异常信号，肌电图无周围神经受损表现。', against: '病理征阴性、腱反射减弱而非亢进，无明确感觉平面与二便障碍。', advice: '脊髓 MRI；神经系统查体' },
    { d: '臂丛 / 腰骶丛损伤', point: '多个神经支配区（≥2 条周围神经）同时受累，常有牵拉、撞击或产伤史；肌电图见丛性损害，MRI 神经成像见神经根撕脱或增粗。', against: '症状局限于单一神经支配区，肌电图未见丛性多神经损害。', advice: '肌电图 / 神经传导；MRI 神经成像' },
    { d: '糖尿病性周围神经病', point: '对称性袜套样感觉减退，有糖尿病史且血糖控制不佳，神经传导示轴索损害；HbA1c ≥7%，对称袜套样感觉减退，神经传导示轴索损害。', against: '无糖尿病史，血糖与糖化血红蛋白正常，感觉障碍呈单侧神经分布而非对称袜套样。', advice: '血糖、糖化血红蛋白；肌电图' },
    { d: '肌病（肌炎 / 肌营养不良）', point: '近端肌无力为主，肌酶升高，肌电图示肌源性损害，无感觉障碍；CK 升高 >2 倍，肌电图示肌源性损害。', against: '肌酸激酶正常，肌电图未见肌源性损害，感觉障碍不符合肌病。', advice: '肌酶（CK）；肌电图；必要时肌活检' },
    { d: '运动神经元病', point: '进行性肌萎缩与无力，可有肌束颤动，无感觉障碍与括约肌障碍；肌电图示 ≥3 个区域（颈、胸、腰、球）广泛神经源性损害，胸段椎旁肌受累有诊断价值。', against: '感觉障碍明确，无肌束颤动与延髓麻痹，肌电图未见广泛前角细胞损害。', advice: '肌电图（多节段）；神经科会诊' }
  ],
  spineSurgery: [
    { d: '术后椎管内血肿', point: '多在术后 24~72 小时内出现下肢肌力进行性下降、鞍区麻木或尿潴留；MRI 见椎管内占位压迫硬膜囊，血肿厚度 >10 mm 或伴马尾症状需急诊手术探查。', against: '本例术后神经功能稳定，双下肢肌力与术前相当，无鞍区麻木及排尿困难，切口引流液无异常增多。', advice: '急诊腰椎 MRI（含增强）；出凝血功能' },
    { d: '椎间隙感染 / 化脓性脊柱炎', point: '术后数天至数周出现发热、腰背剧痛、夜间痛明显；ESR >50 mm/h、CRP >30 mg/L，MRI 增强见椎间盘与终板强化，血培养阳性率约 30%~50%。', against: '体温正常，腰痛以活动时为主、夜间可缓解，CRP 与 ESR 无明显升高，切口无红肿渗出。', advice: '血常规、CRP、ESR、血培养；腰椎 MRI 增强' },
    { d: '植骨不融合 / 假关节形成', point: '术后 6 个月仍有负重痛，CT 见植骨块与终板间透亮带 >2 mm，动力位片示节段活动 >2 mm 或成角 >5°，内固定周围出现透亮线。', against: '本例为术后早期（不足 3 个月），尚未进入融合评估窗口，影像未见内固定移位与透亮带。', advice: '术后 3、6 个月复查 CT 重建与动力位 X 线' },
    { d: '邻近节段退变', point: '术后 1 年以上出现新发腰腿痛，影像见邻近节段椎间隙变窄、椎间盘突出或滑脱，5 年发生率约 10%~15%，与融合节段长度相关。', against: '本例术后时间短，症状局限在手术节段，影像未见邻近节段椎间隙变窄或新发突出。', advice: '腰椎 MRI 与过伸过屈位 X 线' },
    { d: '腰椎术后综合征（FBSS）', point: '术后持续腰腿痛但影像无明确神经压迫，VAS ≥5 分持续超过 3 个月，常伴睡眠与情绪问题，需多学科评估而非再次手术。', against: '本例术后疼痛随活动量增加而波动、休息可缓解，影像与查体均未提示残余压迫。', advice: '腰椎 MRI 复查；疼痛与心理量表（PHQ-9、CSI）' },
    { d: '下肢深静脉血栓', point: '术后单侧下肢肿胀、周径差 >3 cm、皮温升高，D-二聚体升高，超声见静脉管腔不可压闭；脊柱术后发生率约 1%~3%，高龄与长节段手术更高。', against: '双下肢周径对称、皮温正常，无单侧肿胀与压痛，D-二聚体在术后预期范围内。', advice: '双下肢静脉超声；D-二聚体' }
  ],
  shoulderArthroplasty: [
    { d: '假体脱位 / 不稳定', point: '突发肩部剧痛、方肩畸形、主动活动丧失；反式置换脱位风险高于全肩置换，X 线见肱骨头脱出关节盂，多与纯外展 >30° 或过早内旋有关。', against: '本例肩部外形正常，主动活动度与术后预期相符，X 线见假体位置良好，无突发剧痛史。', advice: '肩关节正位与腋位 X 线' },
    { d: '假体松动', point: '持续肩痛、活动时加重，X 线见假体周围透亮线 >2 mm 或进展性移位；全肩置换中盂侧松动约占并发症的三分之一，多在术后数年出现。', against: '本例术后时间短，疼痛与训练量相关、休息可缓解，X 线未见假体周围透亮线。', advice: '肩关节 X 线序列随访（6 周、3 个月、6 个月）' },
    { d: '假体周围骨折', point: '跌倒或外伤后突发剧痛、不能活动，X 线或 CT 见假体周围骨折线，多位于肱骨近端或肩胛盂；术后 1 年内发生率约 1%~3%，骨密度 T 值 ≤-2.5 者风险更高。', against: '本例无跌倒外伤史，肩部无畸形与骨擦感，X 线未见骨折线。', advice: '肩关节 X 线正侧位，必要时 CT' },
    { d: '术后肩袖撕裂', point: '主动抬举明显弱于被动（主动与被动差值 >30°），超声或 MRI 见肩袖连续性中断；为全肩置换术后第三大并发症。', against: '本例主动与被动活动度差值在 20° 以内，超声未见肩袖全层撕裂。', advice: '肩关节超声或 MRI' },
    { d: '腋神经损伤', point: '三角肌区麻木、外展无力（肌力 ≤3 级），肌电图见腋神经失神经电位；多数为神经失用，观察 3~6 个月多可恢复。', against: '本例三角肌区感觉正常，外展肌力随训练逐步改善，未见进行性肌萎缩。', advice: '肌电图与神经传导（术后 3~4 周后）' },
    { d: '关节僵硬', point: '主动与被动同时受限、终末感硬；术后 3 个月被动前屈仍 <90° 或外旋 <20°，需评估粘连与康复强度。', against: '本例被动活动度已达到该阶段预期（前屈 ≥90°），主动受限主要与疼痛和肌力相关。', advice: '被动活动度序列测量；必要时麻醉下松解评估' }
  ],
  icuRehab: [
    { d: '危重症多发性神经病（CIP）', point: '对称性弛缓性无力、腱反射减弱、脱机困难；肌电图见轴索性感觉运动神经病，与脓毒症及多器官功能障碍相关，常在重症后 2~5 天出现。', against: '本例肌力下降以近端为主、腱反射保留，肌电图未见轴索性感觉运动神经损害。', advice: '肌电图与神经传导；必要时神经活检' },
    { d: '危重症肌病（CIM）', point: '近端肌无力为主、肌肉萎缩明显，肌酸激酶多轻中度升高（常在 500 U/L 以内）；肌电图示肌源性损害，肌肉活检见肌纤维萎缩，多见于卧床超过 7 天并使用糖皮质激素者。', against: '本例肌酸激酶正常，肌力下降与卧床时间相符，主动训练后肌力逐日改善。', advice: '肌酸激酶、肌电图；必要时肌肉活检' },
    { d: '电解质紊乱致肌无力', point: '低钾（血钾 <3.0 mmol/L）、低磷（<0.5 mmol/L）或低镁（<0.6 mmol/L）均可致肌无力，纠正后 24~48 小时内肌力明显改善。', against: '本例血钾、血磷、血镁均在正常范围，肌力未见随电解质波动。', advice: '电解质（钾、钠、钙、磷、镁）' },
    { d: '吉兰-巴雷综合征', point: '前驱感染后 2~4 周起病，对称性弛缓性瘫、腱反射消失，脑脊液蛋白 >0.45 g/L 而细胞数 <10/μL（蛋白细胞分离），肌电图见传导阻滞。', against: '本例有明确重症疾病与长期卧床史，腱反射保留，无前驱感染后的进行性上升性瘫痪。', advice: '腰椎穿刺脑脊液检查；肌电图' },
    { d: '谵妄 / 意识障碍影响配合', point: 'RASS 与 CAM-ICU 评估异常，注意力波动、昼夜间断；GCS ≤8 提示重度意识障碍，需先处理谵妄再评定肌力。', against: '本例 RASS 0 分、CAM-ICU 阴性，可稳定遵指令完成动作，注意力持续。', advice: 'RASS、CAM-ICU、GCS 每日评估' },
    { d: '膈肌功能障碍', point: '脱机困难、呼吸浅快或矛盾呼吸，超声见膈肌增厚率 <20% 或移动度 <10 mm，最大吸气负压 <20 cmH₂O 提示呼吸肌无力。', against: '本例已顺利脱机，呼吸频率 20 次/分，无矛盾呼吸，血气分析氧合良好。', advice: '膈肌超声；最大吸气负压、血气分析' }
  ],
  elbowStiffness: [
    { d: '骨化性肌炎（异位骨化）', point: '肘部外伤后 2 个月内高发，表现为肿痛加重而活动度反而下降；X 线约 6 周可见钙化，AKP、ESR、CRP 可升高，发生率约占肘部外伤的 3%~20%。', against: '本例肿痛随训练后冰敷与抬高而缓解，活动度逐周增加，X 线未见关节周围钙化影。', advice: '肘关节 X 线；AKP、ESR、CRP' },
    { d: '尺神经炎', point: '小指与环指麻木、屈肘时加重，肘管处 Tinel 征阳性；肌电图见尺神经肘段传导速度 <50 m/s 或潜伏期延长。', against: '本例尺神经支配区感觉正常，肘管 Tinel 阴性，无夜间麻醒史。', advice: '肌电图与神经传导（尺神经肘段）' },
    { d: '内固定失效 / 再骨折', point: '活动时突发剧痛、畸形或异常活动，X 线见内固定移位、断裂或骨折线增宽 >2 mm；多见于过早负重或骨质疏疏松者。', against: '本例疼痛与训练量相关、休息可缓解，X 线见内固定位置良好、骨折线无增宽。', advice: '肘关节 X 线正侧位' },
    { d: '创伤性关节炎', point: '长期活动后疼痛、晨僵 <30 分钟，X 线见关节间隙 <2 mm、骨赘形成与软骨下硬化，多在伤后数年至十余年出现。', against: '本例术后时间短，X 线关节间隙基本正常，疼痛主要位于软组织而非关节线。', advice: '肘关节 X 线；必要时 MRI' },
    { d: '前臂缺血性肌挛缩', point: '被动伸指剧痛、手指苍白发凉、桡动脉搏动减弱，属急症；筋膜室压力 >30 mmHg 或与舒张压差 <30 mmHg 需紧急减压。', against: '本例手指颜色与皮温正常，桡动脉搏动良好，被动伸指无剧痛。', advice: '急诊评估筋膜室压力；血管超声' },
    { d: '关节感染', point: '切口红肿热痛、渗液、发热，CRP >50 mg/L、ESR 升高；关节穿刺液白细胞 >50×10⁹/L、中性粒细胞 >90% 提示化脓性关节炎。', against: '本例切口愈合甲级、无渗液，体温与 CRP 正常，关节无积液与皮温升高。', advice: 'CRP、ESR、血常规；必要时关节穿刺' }
  ],
  spasticity: [
    { d: '关节挛缩（软组织短缩）', point: '被动活动终末感硬，Tardieu R1 与 R2 差值 <5°、不随速度增加而变化；牵伸与支具效果有限，病程多在 6 个月以上。', against: '本例被动活动阻力随速度增加而增大（R1 与 R2 差值 >10°），缓慢牵伸后活动范围有改善。', advice: 'Tardieu 分级测量；关节活动度序列记录' },
    { d: '异位骨化', point: '关节周围肿胀、活动度进行性下降，X 线见关节周围骨化影，AKP 超过正常上限 1.5 倍；颅脑损伤后发生率约 10%~20%，多在伤后 1~4 个月出现。', against: '本例关节周围无肿胀与皮温升高，X 线未见骨化影，AKP 正常。', advice: 'X 线；AKP、ESR' },
    { d: '疼痛或感染诱发的屈曲保护姿势', point: '因压疮、泌尿系感染、便秘或隐匿骨折导致肌张力骤增，去除诱因后 24~48 小时内明显缓解；需查尿常规、皮肤与影像。', against: '本例无发热、尿路刺激征与皮肤破损，肌张力在数周内渐进增高而非骤增。', advice: '尿常规、血常规、CRP；皮肤与骨关节查体' },
    { d: '神经源性关节病（Charcot）', point: '关节明显肿胀、畸形但疼痛不明显，X 线见关节破坏、碎骨片与半脱位；糖尿病病程超过 10 年者风险升高，多见于足踝。', against: '本例关节无肿胀与畸形，X 线关节结构完整，疼痛与痉挛程度相关。', advice: '关节 X 线；必要时 MRI' },
    { d: '药物性肌张力增高', point: '有抗精神病药或止吐药使用史，表现为强直、震颤与运动迟缓，多在用药后 4~7 天至数周出现，停药或减量后 2~4 周缓解。', against: '本例无抗精神病药物使用史，肌张力增高呈速度依赖性且局限于卒中侧肢体。', advice: '用药史梳理；必要时药物调整后观察' },
    { d: '僵人综合征', point: '躯干与近端肢体持续性强直、惊吓或情绪刺激诱发痛性痉挛，抗 GAD 抗体阳性率约 60%~80%，肌电图见持续运动单位活动。', against: '本例强直局限于单侧肢体远端，无躯干受累与惊吓诱发痉挛，抗 GAD 抗体阴性。', advice: '抗 GAD 抗体；肌电图' }
  ],
  lymphedema: [
    { d: '深静脉血栓', point: '突发单侧肿胀、周径差 >3 cm、皮温升高与压痛，D-二聚体升高，超声见静脉管腔不可压闭；肿瘤患者血栓风险本身升高。', against: '本例肿胀呈晨轻暮重的慢性过程，起病缓慢，无皮温升高与压痛，D-二聚体正常。', advice: '双下肢与上肢静脉超声；D-二聚体' },
    { d: '丹毒 / 蜂窝织炎', point: '患肢红肿热痛、边界清楚、伴发热，WBC 与 CRP 升高；淋巴水肿患者年发生率约 5%~10%，需抗感染治疗并暂缓按摩。', against: '本例皮肤颜色正常、无发热与压痛，WBC 与 CRP 在正常范围。', advice: '血常规、CRP；必要时血培养' },
    { d: '肿瘤复发或腋窝转移', point: '肿胀进行性加重、伴结节或持续疼痛，超声或 CT 见腋窝、锁骨上或胸壁占位（短径 >10 mm 需警惕），需与原发肿瘤随访影像对照。', against: '本例肿胀程度与活动量相关、抬高后可减轻，查体及超声未见腋窝与锁骨上占位。', advice: '腋窝与锁骨上超声；肿瘤标志物与随访影像' },
    { d: '放疗后静脉回流障碍', point: '非凹陷性肿胀、皮肤色素沉着与纤维化，静脉超声或造影见腋静脉狭窄，多发生于放疗后 6 个月以上。', against: '本例以凹陷性肿胀为主、抬高后明显减轻，静脉超声未见明显狭窄。', advice: '上肢静脉超声；必要时静脉造影' },
    { d: '心肾源性水肿', point: '双侧对称性水肿，伴气促或尿量减少；BNP >100 pg/mL 或 NT-proBNP >300 pg/mL，肌酐升高，利尿后 3~5 天内明显减轻。', against: '本例为单侧上肢肿胀，无气促与尿量改变，BNP 与肌酐正常。', advice: 'BNP/NT-proBNP、肌酐、尿常规；心脏超声' },
    { d: '脂肪性水肿（lipedema）', point: '双侧对称、足背不受累、按压无凹陷，多见于女性；BMI 常 >30，规范消肿治疗 4~6 周周径无明显缩小。', against: '本例为单侧、按压有明显凹陷，与腋窝淋巴结清扫及放疗史相符。', advice: '查体与病史；必要时淋巴显像' }
  ],
  osteoporosis: [
    { d: '骨转移瘤 / 多发性骨髓瘤', point: '夜间痛明显且进行性加重，可伴贫血与高钙血症；X 线见溶骨性破坏而非普遍骨量减少，病灶直径常 >1 cm 或伴软组织肿块，MRI 见骨髓替代信号，血清 M 蛋白或尿本周蛋白阳性。', against: '本例疼痛与体位和活动相关、休息可缓解，无贫血与高钙血症，影像为普遍骨量减少伴压缩骨折，未见溶骨性破坏灶。', advice: '血常规、血钙、血清蛋白电泳与尿本周蛋白；脊柱 MRI；肿瘤标志物' },
    { d: '甲状旁腺功能亢进', point: '骨痛伴多发泌尿系结石与消化道症状；血钙 >2.6 mmol/L、PTH 升高、血磷降低，X 线见骨膜下骨吸收（多见于中指桡侧）。', against: '本例血钙与血磷正常，无结石病史与消化道症状，X 线未见骨膜下骨吸收。', advice: '血钙、血磷、PTH、24 小时尿钙' },
    { d: '骨软化症', point: '骨痛伴肌无力与摇摆步态；25-(OH)D <20 ng/mL、ALP 升高、血磷降低，骨密度可正常或降低，X 线可见假骨折线（Looser 带）。', against: '本例 25-(OH)D 在正常范围、血磷正常，步态异常与肌力下降可用疼痛与废用解释。', advice: '25-(OH)D、血磷、ALP、血钙' },
    { d: '糖皮质激素性骨质疏松', point: '长期口服泼尼松 ≥5 mg/d 超过 3 个月；骨密度下降以腰椎为著，骨折风险独立于骨密度，早期即出现椎体骨折。', against: '本例无长期糖皮质激素使用史，骨密度下降以股骨颈为著，符合原发性骨质疏松特点。', advice: '用药史梳理；复查 DXA 与 FRAX' },
    { d: '椎体感染或肿瘤浸润', point: '局部叩击痛明显，伴发热、盗汗或肿瘤病史；MRI 见椎体信号异常伴椎旁软组织影或硬膜外受累，CRP >30 mg/L、ESR >50 mm/h，降钙素原可升高。', against: '本例无发热与盗汗，CRP 与 ESR 正常，MRI 未见椎旁软组织影与硬膜外受压。', advice: 'CRP、ESR、血常规；脊柱 MRI 增强' },
    { d: '退变性后凸 / 陈旧性椎体骨折', point: '后凸畸形明显（Cobb 角常 >40°）但无急性疼痛，X 线见陈旧骨折线与骨痂，骨密度 T 值可 >-1.0；疼痛多与姿势和肌肉疲劳相关。', against: '本例有明确近期外伤诱因、局部叩击痛阳性，影像见骨折线未愈合，且 DXA 提示骨量减少。', advice: '脊柱 X 线（含陈旧骨折评估）；MRI 压脂序列判断骨折新鲜程度' }
  ],
  sarcopenia: [
    { d: '肿瘤恶液质', point: '6 个月内体重下降 >5%，或 BMI <20 且体重下降 >2%；伴持续炎症（CRP 升高）、食欲差，对抗阻训练反应差，预后与原发病相关。', against: '本例体重下降幅度未达恶液质标准，CRP 正常，食欲可，无活动性肿瘤证据。', advice: 'CRP、白蛋白、肿瘤标志物与影像随访；营养风险筛查 NRS-2002' },
    { d: '甲状腺功能亢进', point: '肌无力伴心悸、多汗、消瘦与手抖；TSH 降低、FT3 与 FT4 升高，肌酸激酶可升高，抗甲状腺治疗后肌力改善。', against: '本例无怕热多汗与心悸，心率与体重变化平稳，甲状腺功能正常。', advice: '甲状腺功能（TSH、FT3、FT4）' },
    { d: '皮质醇增多症', point: '近端肌无力为主，伴向心性肥胖、紫纹、血压升高与血糖异常；血皮质醇节律消失、24 小时尿游离皮质醇升高或小剂量地塞米松抑制试验不被抑制。', against: '本例体型无向心性肥胖与紫纹，血压血糖平稳，皮质醇节律正常。', advice: '血皮质醇节律、24 小时尿游离皮质醇；必要时地塞米松抑制试验' },
    { d: '慢性肾脏病相关蛋白质能量消耗', point: 'eGFR <60 mL/min/1.73m²，伴白蛋白下降、代谢性酸中毒与食欲减退；需与肌少症并存管理，蛋白质摄入需按肾功能调整。', against: '本例 eGFR 正常、白蛋白与碳酸氢根在正常范围，无代谢性酸中毒。', advice: '肾功能、eGFR、白蛋白、血气与电解质' },
    { d: '运动神经元病', point: '进行性肌萎缩与无力，可伴肌束颤动，腱反射亢进，无感觉障碍；肌电图示三个区域以上广泛神经源性损害，进展多在 12~24 个月内明显。', against: '本例肌力下降对称且与活动量相关，无肌束颤动，腱反射正常，肌电图未见神经源性损害。', advice: '肌电图与神经传导；必要时肌活检' },
    { d: '废用性肌萎缩', point: '有明确制动或卧床史超过 2 周；去除制动并开始训练后 4~8 周肌力与肌肉量明显恢复，无慢性炎症与代谢异常。', against: '本例无长期制动史，肌力下降呈慢性进展（超过 1 年），单纯废用难以解释骨骼肌指数下降。', advice: '病史梳理；康复训练 4~8 周后复评握力与 SMI' }
  ],
  neurogenicBladder: [
    { d: '良性前列腺增生（男性）', point: '下尿路症状伴前列腺体积增大（>30 mL）、IPSS 中重度、最大尿流率 <15 mL/s；PSA 与残余尿评估，可有肾积水。', against: '本例有明确神经系统疾病史，肛门括约肌张力与骶反射异常，残余尿量与神经病变相符，前列腺不大。', advice: '泌尿系超声（含残余尿、前列腺体积）、尿流率、PSA' },
    { d: '压力性尿失禁（女性）', point: '腹压增加（咳嗽、大笑、提重物）时漏尿，残余尿 <50 mL；尿动力学见漏尿点压力 <60 cmH₂O，膀胱顺应性正常，无神经病变体征。', against: '本例漏尿与腹压无明显关系，残余尿明显增多，伴骶反射与感觉异常，提示神经源性。', advice: '尿动力学检查；盆底超声' },
    { d: '糖尿病膀胱（周围神经病变）', point: '糖尿病病程 >10 年，排尿感觉减退、残余尿增多、膀胱容量增大；肛门括约肌张力多正常，无明确脊髓病变影像。', against: '本例糖尿病病程较短，且有明确脊髓 / 中枢病变与骶反射异常，膀胱功能障碍可由原发神经损伤解释。', advice: '尿动力学；糖化血红蛋白与神经传导' },
    { d: '膀胱过度活动症', point: '尿急、尿频与急迫性尿失禁，无明确神经病变；尿动力学见逼尿肌过度活动而残余尿少（<50 mL），抗胆碱能药物有效。', against: '本例残余尿明显增多、存在排空障碍，且伴神经系统体征，不符合单纯膀胱过度活动症。', advice: '排尿日记；尿动力学检查' },
    { d: '尿道梗阻（狭窄 / 结石）', point: '排尿费力、尿线细弱，可有急性尿潴留；最大尿流率 <10 mL/s、残余尿 >100 mL，超声见肾积水或膀胱结石，尿道造影或膀胱镜见狭窄段。', against: '本例排尿障碍呈慢性过程并与神经病变同步，超声未见结石与肾积水，导尿顺利无阻力。', advice: '泌尿系超声；尿道造影或膀胱镜' },
    { d: '药物性排尿障碍', point: '近期使用抗胆碱能药、阿片类或 α 受体激动剂；停药或换药后 48~72 小时排尿功能改善，残余尿下降。', against: '本例用药史无相关药物，症状持续数月，未因用药调整而变化。', advice: '用药史梳理；必要时停药观察 48~72 小时' }
  ],
  pdoc: [
    { d: '闭锁综合征', point: '意识清醒但四肢瘫（肌力 0 级）、构音不能，仅能通过眼球垂直运动或眨眼交流；脑电图示正常 8~13 Hz 清醒节律，fMRI 可见遵嘱性脑激活。', against: '本例无稳定的眼球垂直指令性交流，CRS-R 听觉与视觉分项未达遵嘱水平，影像见广泛皮质或脑干损伤。', advice: 'CRS-R 反复评估；脑电图与 fMRI 遵嘱范式' },
    { d: '癫痫后意识障碍', point: '近期有癫痫发作或持续状态史；脑电图见痫样放电或周期性放电，抗癫痫治疗后 24~72 小时意识逐步改善。', against: '本例无近期抽搐发作记录，脑电图未见痫样放电，抗癫痫药物未带来意识变化。', advice: '长程视频脑电图；抗癫痫药物浓度' },
    { d: '代谢性脑病', point: '血氨升高、肌酐显著升高或反复低血糖；纠正代谢紊乱后 24~72 小时意识改善，脑电图见弥漫性慢波。', against: '本例肝肾功能、血氨与血糖均在可接受范围，代谢纠正后意识无变化。', advice: '血氨、肝肾功能、血糖、电解质与血气' },
    { d: '镇静药物残留', point: '近期使用苯二氮䓬类、丙泊酚或阿片类药物；血药浓度可测出，停药后 24~72 小时意识水平提高。', against: '本例已停用镇静药物超过 2 周，血药浓度未检出，意识状态持续无改善。', advice: '镇静药物使用史与血药浓度；停药观察' },
    { d: '心因性无反应（转换障碍）', point: '睁眼存在、眼动追踪与脑干反射正常，脑电图示正常 8~13 Hz α 节律，但影像所示损伤范围与 CRS-R 评分明显不符；需精神科联合评估。', against: '本例影像见明确广泛结构性损伤，脑电图见弥漫性慢波，CRS-R 各项与损伤程度相符。', advice: '脑电图；精神科会诊；结构影像复核' },
    { d: '严重抑郁 / 缄默状态', point: '有抑郁或重大心理应激史，运动迟缓但无锥体束与脑干损害体征；抗抑郁治疗 4~8 周后交流能力改善。', against: '本例无精神疾病史，存在明确脑结构损伤与脑干反射异常，不符合单纯抑郁性缄默。', advice: '精神心理评估；抗抑郁治疗观察 4~8 周' }
  ],
  achilles: [
    { d: '腓肠肌内侧头撕裂（网球腿）', point: '小腿内侧中段突发疼痛，超声见肌腹与腱膜交界处撕裂而跟腱连续性完整；多见于 40 岁以上球类运动者，跖屈力部分保留，Thompson 试验阴性。', against: '本例断裂位于跟腱止点上方 2~6 cm、可触及凹陷，已由 MRI 证实跟腱完全断裂并手术修复，跖屈力明显减弱。', advice: '小腿超声或 MRI；Thompson 试验' },
    { d: '跟腱病（慢性跟腱炎）', point: '慢性前负荷痛与晨僵，无断裂声与凹陷；超声见腱体增厚 >6 mm、血流信号增多或钙化，Thompson 试验阴性，提踵试验可诱发疼痛。', against: '本例有明确急性断裂事件与手术史，超声见腱纤维连续性中断已修复，非慢性退变表现。', advice: '跟腱超声；提踵试验' },
    { d: '踝关节外侧韧带扭伤', point: '内翻扭伤机制，外踝前下方压痛，前抽屉试验移距 >5 mm 提示距腓前韧带断裂，距骨倾斜试验 >15° 提示合并跟腓韧带损伤；跟腱连续性正常，Thompson 试验阴性。', against: '本例为蹬地发力时受伤、无内翻机制，外踝无压痛，前抽屉试验阴性，断裂位于跟腱走行区。', advice: '踝关节 X 线；踝部超声' },
    { d: '跟骨后滑囊炎 / Haglund 畸形', point: '足跟后方疼痛伴骨性隆起，穿硬帮鞋加重；X 线见 Haglund 角 >75°，超声见滑囊积液深度 >2 mm 与腱止点增厚，Thompson 试验阴性。', against: '本例疼痛位于跟腱中段而非止点后方，无骨性隆起，影像未见滑囊积液。', advice: '足跟侧位 X 线；跟腱超声' },
    { d: '腓肠神经损伤', point: '足外侧麻木伴烧灼样疼痛，Tinel 征沿腓肠神经走行阳性；肌电图见腓肠神经感觉传导速度 <40 m/s 或波幅下降 >50%，运动功能基本保留。', against: '本例足部感觉正常，无麻木与放射痛，Tinel 征阴性。', advice: '肌电图与神经传导' },
    { d: '下肢深静脉血栓', point: '小腿肿胀、周径差 >3 cm、压痛与皮温升高，D-二聚体升高，超声见静脉管腔不可压闭；跟腱术后长期制动者风险升高。', against: '本例小腿肿胀以术后反应为主、周径差在 1 cm 内，无压痛与皮温升高，D-二聚体在术后预期范围。', advice: '双下肢静脉超声；D-二聚体' }
  ],
  patellofemoral: [
    { d: '髌腱病（跳跃膝）', point: '髌骨下极腱附着点局限性压痛，跳跃与落地后加重；超声见腱体增厚 >6 mm 或低回声区 >5 mm，无髌骨不稳与恐惧试验阳性。', against: '本例疼痛位于髌后与髌周而非髌腱附着点，恐惧试验与髌骨外推试验阳性，提示轨迹与稳定性问题。', advice: '髌腱超声；单腿蹲试验' },
    { d: '髌股关节骨关节炎', point: '中老年起病，髌后痛伴摩擦感与晨僵；X 线见髌股间隙 <3 mm 与骨赘，MRI 见软骨缺损或骨髓水肿，蹲起与上下楼加重。', against: '本例年龄较轻、起病与运动相关，X 线髌股间隙正常，无骨赘与软骨下硬化。', advice: '膝关节 X 线（髌骨轴位）；必要时 MRI' },
    { d: '半月板损伤', point: '关节间隙局限性压痛，McMurray 试验阳性，可有交锁与弹响；MRI 见半月板内信号达关节面（Ⅲ 级信号），撕裂长度 >5 mm 有意义。', against: '本例疼痛位于膝前而非关节间隙，无交锁与弹响，McMurray 试验阴性。', advice: '膝关节 MRI' },
    { d: '髂胫束综合征', point: '膝外侧疼痛，跑步下坡与屈膝 30° 时明显；Ober 试验阳性，髂胫束紧张，无髌骨轨迹异常与恐惧试验阳性。', against: '本例疼痛位于膝前与髌周，Ober 试验阴性，疼痛与上下楼、久坐相关而非跑步下坡。', advice: 'Ober 试验；髂胫束超声' },
    { d: '复发性髌骨不稳', point: '有 ≥2 次脱位史，恐惧试验与 J 征阳性；MRI 见内侧髌股韧带撕裂、滑车发育不良（滑车深度 <3 mm）或胫骨结节-滑车沟距离 >20 mm。', against: '本例为首次脱位（或仅为疼痛而无脱位史），影像未见内侧髌股韧带完全撕裂与明显滑车发育不良。', advice: '膝关节 MRI；下肢力线测量（TT-TG 距离）' },
    { d: '膝关节滑膜炎 / 痛风性关节炎', point: '关节肿胀积液、皮温升高，活动明显受限；穿刺液白细胞 >2000/μL 或见尿酸盐结晶，血尿酸升高，髌骨研磨试验阴性。', against: '本例无明显肿胀与积液，浮髌试验阴性，皮温正常，疼痛为机械性（负重与屈膝诱发）。', advice: '关节超声；血尿酸、CRP；必要时关节穿刺' }
  ],
  ankylosingSpondylitis: [
    { d: '非特异性机械性腰痛', point: '疼痛与负重和活动相关、休息后加重，晨僵 <30 分钟；骶髂关节影像正常，HLA-B27 阳性率与普通人群相近（约 6%~8%），无夜间痛醒。', against: '本例晨僵超过 30 分钟、活动后减轻而休息加重，有夜间痛醒，HLA-B27 阳性且骶髂关节 MRI 见骨髓水肿。', advice: '骶髂关节 X 线与 MRI；HLA-B27、CRP、ESR' },
    { d: '骶髂关节感染', point: '多为单侧剧痛伴发热，MRI 见关节周围水肿与积液，CRP 明显升高（常 >50 mg/L），抗感染治疗后症状迅速缓解。', against: '本例为双侧对称性慢性疼痛、无发热，CRP 轻度升高，影像为骨髓水肿而非积液与破坏。', advice: '血常规、CRP、血培养；骶髂关节 MRI 增强' },
    { d: '弥漫性特发性骨肥厚（DISH）', point: '连续 4 个以上椎体前缘骨化、椎间隙高度保留，骶髂关节正常，多见于 50 岁以上，晨僵较轻。', against: '本例年龄较轻、骶髂关节受累明显，影像未见连续 4 个椎体前缘骨化。', advice: '全脊柱 X 线；骶髂关节影像' },
    { d: '银屑病关节炎（中轴型）', point: '有银屑病皮损或指甲顶针样凹陷（常 >20 个），影像见不对称骶髂关节炎与非边缘性韧带骨赘，RF 阴性率约 80%，约 30% 患者有指炎（腊肠指）。', against: '本例无银屑病皮损与指甲改变，骶髂关节为对称性受累，未见非边缘性骨赘。', advice: '皮肤与指甲检查；手足 X 线；RF、抗 CCP' },
    { d: '致密性髂骨炎', point: '多见于产后女性，骶髂关节下 2/3 髂骨侧硬化而关节间隙正常，MRI 无骨髓水肿，疼痛与妊娠分娩相关。', against: '本例为男性、影像见关节周围骨髓水肿，不符合致密性髂骨炎的髂骨侧硬化特征。', advice: '骶髂关节 X 线与 MRI' },
    { d: '腰椎间盘突出症', point: '疼痛沿神经根皮节放射，直腿抬高试验阳性（敏感度约 91%），影像见椎间盘突出压迫神经根，晨僵不明显。', against: '本例疼痛位于腰骶部与臀部、无明确根性放射，直腿抬高阴性，晨僵显著。', advice: '腰椎 MRI；直腿抬高试验' }
  ],
  shoulderInstability: [
    { d: '肩峰下撞击综合征', point: '疼痛弧（外展 60°~120°）阳性、Neer 与 Hawkins 试验阳性，无脱位史与恐惧试验，肩关节被动活动度正常。', against: '本例有明确脱位史与反复不稳感，恐惧试验阳性，疼痛与特定末端位置相关而非疼痛弧。', advice: '肩关节 X 线（肩峰下间隙）；Neer 与 Hawkins 试验' },
    { d: '肩袖撕裂', point: '主动抬举明显弱于被动（差值 >30°），超声或 MRI 见肩袖连续性中断，夜间痛明显，Drop Arm 试验可阳性。', against: '本例主动与被动活动度差值在 20° 以内，超声未见肩袖全层撕裂，主要表现为不稳而非无力。', advice: '肩关节超声或 MRI' },
    { d: '冻结肩（粘连性关节囊炎）', point: '主动与被动活动度同时受限，外旋常 <30°、终末感硬，无脱位史与恐惧试验，病程呈疼痛期-冻结期-恢复期。', against: '本例被动活动度基本正常、以不稳与恐惧感为主，无全局性活动受限。', advice: '被动活动度测量；必要时关节腔造影' },
    { d: 'SLAP 损伤（上盂唇）', point: '过顶动作时肩深部疼痛，O Brien 试验阳性（敏感度约 60%~90%，特异度偏低），MRI 关节造影见上盂唇高信号或对比剂渗入；可无明确不稳与恐惧试验。', against: '本例恐惧试验与复位试验阳性，提示盂肱关节稳定性问题，而非单纯上盂唇病变。', advice: '肩关节 MRI 关节造影；O Brien 试验' },
    { d: '肩锁关节损伤', point: '肩锁关节局限性压痛，交叉内收试验阳性；X 线见肩锁关节间隙增宽 >5 mm 或喙锁间距增大。', against: '本例压痛位于肩前与盂肱关节周围，肩锁关节无压痛，X 线肩锁关节间隙正常。', advice: '肩关节正位与负重位 X 线' },
    { d: '神经根型颈椎病', point: '颈部活动诱发症状、Spurling 试验阳性（敏感度约 50%），上肢放射痛与麻木沿皮节分布，肩被动活动正常，肌电图见神经根性损害（椎旁肌失神经电位）。', against: '本例症状与肩部动作直接相关、颈部活动不诱发，Spurling 阴性，肩部恐惧试验阳性。', advice: '颈椎 MRI；肌电图与神经传导' }
  ],
  hipFracture: [
    { d: '假体周围骨折', point: '跌倒或负重后突发剧痛、不能负重，X 线或 CT 见假体周围骨皮质断裂（Vancouver 分型），术后 1 年内发生率约 1%~3%。', against: '本例无新发外伤，疼痛随训练逐步减轻，X 线见内固定或假体位置良好、无骨折线。', advice: '髋关节 X 线正侧位，必要时 CT' },
    { d: '假体脱位（半髋置换）', point: '突发剧痛、患肢外旋短缩畸形、主动活动丧失；X 线见股骨头脱出髋臼，多与屈髋 >90°、内收过中线或内旋有关。', against: '本例患肢无外旋短缩畸形，被动活动范围与术后预期相符，X 线见假体在位。', advice: '髋关节 X 线正侧位' },
    { d: '下肢深静脉血栓', point: '术后单侧下肢肿胀、周径差 >3 cm、皮温升高与压痛，D-二聚体升高，超声见静脉管腔不可压闭；髋部手术后发生率约 2%~5%。', against: '本例双下肢周径对称、皮温正常，无单侧肿胀与压痛，D-二聚体在术后预期范围。', advice: '双下肢静脉超声；D-二聚体' },
    { d: '切口或深部感染', point: '切口红肿渗液、发热，CRP >30 mg/L、ESR 升高；关节穿刺液白细胞 >50×10⁹/L 提示深部感染，需清创与抗生素治疗。', against: '本例切口愈合甲级、无渗液，体温与 CRP 正常，局部无压痛与皮温升高。', advice: 'CRP、ESR、血常规；必要时关节穿刺' },
    { d: '术后谵妄', point: '注意力波动、昼夜间断、幻觉或躁动，CAM 筛查阳性；多见于高龄、痴呆与多重用药患者，常在术后 1~3 天出现。', against: '本例意识清楚、注意力持续，CAM 阴性，能配合训练指令。', advice: 'CAM 筛查；电解质与血气；用药梳理' },
    { d: '坐骨神经损伤', point: '术后足下垂、小腿外侧与足背麻木，踝背伸肌力 ≤3 级；肌电图见坐骨神经或腓总神经损伤，多见于后入路或下肢过度牵引。', against: '本例踝背伸肌力 4 级以上、足背感觉正常，无足下垂。', advice: '肌电图与神经传导；下肢感觉运动查体' }
  ],
  aphasia: [
    { d: '构音障碍', point: '言语不清但用词与语法正确、无命名与听理解障碍；Frenchay 构音障碍评定提示异常，言语清晰度常 <70%，常伴面舌瘫、饮水呛咳与构音器官运动异常。', against: '本例存在明显找词困难与命名错误，用词与语法结构受损，超出单纯发音不清的范围。', advice: '构音器官运动检查；Frenchay 构音障碍评定' },
    { d: '言语失用', point: '发音位置与顺序错误、有明显试探性发音，复述正确率低于自发语 30% 以上，自动语（数数、唱歌）相对保留，无理解障碍。', against: '本例命名与理解同时受损，自发语与复述均差，不符合言语失用以复述为著的特点。', advice: '言语失用评定；复述与自发语对比' },
    { d: '右半球认知沟通障碍', point: '语用障碍（话题偏移、抓不住重点）、左侧忽视（线段二等分偏移 >10%）与情绪识别障碍，而语法、命名与复述相对保留，病灶位于右侧半球。', against: '本例病灶位于左半球，存在明确命名与复述障碍，不符合右半球沟通障碍的语言学特征。', advice: '忽略与语用评估；影像定位' },
    { d: '痴呆性语言障碍', point: '进行性起病，MMSE <24 且 6~12 个月内下降 ≥2 分，以记忆与定向受损为主，影像见弥漫性或颞叶萎缩，无急性卒中史。', against: '本例急性起病、有明确卒中病灶与偏瘫，病程稳定而非进行性恶化。', advice: '认知量表（MMSE、MoCA）；头颅 MRI' },
    { d: '抑郁性缄默', point: '有抑郁病史与情绪低落，语言能力评估结果不稳定，抗抑郁治疗 4~8 周后交流改善，无明确语言相关病灶。', against: '本例有明确左侧半球病灶与命名障碍，情绪低落继发于交流困难，抗抑郁治疗不能解释语言缺损模式。', advice: 'PHQ-9、汉密尔顿抑郁量表；抗抑郁治疗观察' },
    { d: '意识障碍影响配合', point: '不能稳定遵指令，GCS ≤12 或 CRS-R 未达微意识状态水平，注意力与觉醒水平波动，语言评估无法配合完成。', against: '本例意识清楚、可稳定执行一步指令，语言缺陷为特异性而非全面配合障碍。', advice: 'CRS-R、GCS；觉醒水平评估' }
  ],
  burn: [
    { d: '肥厚性瘢痕（非烧伤）', point: '有手术或外伤切口史，瘢痕局限于切口范围、沿切口线分布，厚度常 >2 mm、VSS ≥8 分，无大面积烧伤创面与植皮史。', against: '本例有明确烧伤史与大面积创面，瘢痕分布与烧伤深度区域一致。', advice: '病史与瘢痕分布评估；VSS 评分' },
    { d: '瘢痕疙瘩', point: '瘢痕超出原创面边界并持续生长，质地硬、瘙痒明显，单纯切除后复发率 >50%，与体质相关。', against: '本例瘢痕基本局限于原烧伤区域，边缘较清晰，未超出原创面范围。', advice: '瘢痕范围测量；必要时活检' },
    { d: '创面感染', point: '创面红肿、脓性渗出、异味伴发热，分泌物定量培养 >10⁵ CFU/g 组织，WBC 与 CRP（>30 mg/L）升高；需先控制感染再行康复训练。', against: '本例创面已愈合、无渗出与异味，体温与 CRP 正常，培养阴性。', advice: '创面分泌物培养；血常规、CRP' },
    { d: '下肢深静脉血栓', point: '下肢烧伤后长期制动者出现单侧肿胀、周径差 >3 cm、皮温升高，D-二聚体升高，超声见静脉不可压闭。', against: '本例双下肢周径对称、无皮温升高，D-二聚体正常。', advice: '双下肢静脉超声；D-二聚体' },
    { d: '异位骨化', point: '关节周围肿胀、活动度进行性下降，X 线见关节周围骨化影，AKP 超过正常上限 1.5 倍；大面积烧伤长期制动者发生率约 1%~3%。', against: '本例关节活动受限与瘢痕挛缩相符，X 线未见关节周围骨化。', advice: '关节 X 线；AKP' },
    { d: '创伤后应激障碍', point: '反复闪回、噩梦、回避与警觉性增高，PCL-5 评分 ≥33 分提示可能 PTSD，需心理专科干预。', against: '本例情绪反应以瘢痕瘙痒与外观困扰为主，无闪回与回避行为，PCL-5 未达阈值。', advice: 'PCL-5 筛查；心理专科评估' }
  ],
  rheumatoidArthritis: [
    { d: '手部骨关节炎', point: '远端指间关节受累为主（Heberden 结节），晨僵 <30 分钟，活动后加重；RF 与抗 CCP 阴性，X 线见骨赘与关节间隙不对称变窄。', against: '本例近端指间关节与掌指关节对称性受累、晨僵超过 30 分钟，RF 与抗 CCP 阳性。', advice: '手部 X 线；RF、抗 CCP' },
    { d: '银屑病关节炎', point: '有银屑病皮损或指甲顶针样凹陷（常 >20 个），远端指间关节受累，影像见笔帽样改变与指炎（腊肠指），RF 阴性率约 80%。', against: '本例无皮损与指甲改变，受累以近端指间关节与掌指关节为主，未见笔帽样改变。', advice: '皮肤与指甲检查；手足 X 线；RF、抗 CCP' },
    { d: '痛风性关节炎', point: '急性单关节红肿热痛（第一跖趾关节占 50% 以上），血尿酸 >420 μmol/L，关节液见针状负双折射尿酸盐结晶；发作间期完全缓解。', against: '本例为双手对称性多关节慢性肿痛，血尿酸正常，无急性单关节发作史。', advice: '血尿酸；关节液偏振光显微镜检查' },
    { d: '系统性红斑狼疮关节痛', point: '多系统受累（颧部皮疹、蛋白尿 >0.5 g/24h、血细胞减少），ANA 阳性率 >95%、抗 dsDNA 阳性，关节畸形多为可复性（Jaccoud 畸形）。', against: '本例无皮疹与肾脏受累，ANA 阴性，存在固定性关节肿胀与晨僵。', advice: 'ANA、抗 dsDNA、尿常规与补体' },
    { d: '腕管综合征', point: '夜间手麻醒、Tinel 与 Phalen 试验阳性，肌电图见正中神经传导速度 <40 m/s 或远端潜伏期延长，拇指外展肌萎缩。', against: '本例以关节肿痛与晨僵为主，Tinel 阴性，无夜间麻醒，肌电图未见正中神经受压。', advice: '肌电图与神经传导；腕部超声' },
    { d: '纤维肌痛', point: '广泛性疼痛伴疲劳、睡眠障碍与认知困扰，无关节肿胀，CRP 与 ESR 正常，广泛疼痛指数 WPI ≥7 且症状严重度 SSS ≥5。', against: '本例有明确关节肿胀与压痛（__ 个关节），CRP 与 ESR 升高，存在客观炎症证据。', advice: 'WPI 与 SSS 评估；CRP、ESR' }
  ]
};

/* ============================================================
   病程日程模板（按住院天数排病程，借鉴分享页「病程日程」tab）
   ============================================================ */
const COURSE_SCHEDULE = {
  stroke: [
    { day: '入院当日', text: '患者因「__」入院。入院评估：Barthel __ 分，Berg __ 分，患侧肌力 __ 级。制定康复方案并完成首次评定，行家属沟通及跌倒/压疮风险告知。' },
    { day: '第 2 天', text: '康复训练启动，患者训练耐受良好/较差，观察生命体征及训练后反应，继续按方案执行，注意训练强度循序渐进。' },
    { day: '第 3 天', text: '训练按计划进行，患肢肌力/耐力较前改善，无不适主诉，继续原方案，评估后调整训练量。' },
    { day: '第 5 天', text: '中期小结：功能较入院改善，Barthel 较前提高 __ 分，完成本周目标情况记录，调整下一阶段方案。' },
    { day: '第 7 天', text: '复查评估（肌力/平衡/ADL），与入院对比记录差值，明确现存问题及训练重点。' },
    { day: '第 10 天', text: '出院前评估：功能达目标情况、家庭环境及照护能力评估，制定家庭康复计划。' },
    { day: '第 14 天', text: '出院评估：Barthel __ 分，Berg __ 分，交代出院医嘱、复诊时间及家庭训练注意事项。' }
  ],
  neckback: [
    { day: '入院当日', text: '患者因「__」入院。评估：VAS __ 分，腰椎活动度 __，直腿抬高 __°。制定方案并完成首次评定。' },
    { day: '第 2 天', text: '行牵引、理疗及推拿治疗，疼痛较前缓解，继续核心稳定训练，注意循序渐进。' },
    { day: '第 3 天', text: '疼痛进一步减轻，活动度改善，训练耐受良好，继续原方案。' },
    { day: '第 5 天', text: '中期小结：VAS 降至 __ 分，腰椎活动度改善 __°，步行距离延长，调整训练强度。' },
    { day: '第 7 天', text: '复查评估（VAS/活动度/肌力），与入院对比记录差值，明确现存问题。' },
    { day: '第 10 天', text: '出院前评估：疼痛与功能达目标情况，制定家庭训练（五点支撑、小燕飞）计划。' },
    { day: '第 14 天', text: '出院评估：VAS __ 分，交代出院医嘱、复诊时间及姿势纠正注意事项。' }
  ],
  ortho: [
    { day: '入院当日', text: '患者因「__」入院。评估：关节屈曲 __°/伸直 __°，肌力 __ 级，VAS __ 分。制定方案并完成首次评定。' },
    { day: '第 2 天', text: '行关节松动及肌力训练，肿胀消退，活动度较前改善，继续冷疗及 ROM 训练。' },
    { day: '第 3 天', text: '屈曲角度达 __°，肌力提升，训练耐受良好，步态训练启动。' },
    { day: '第 5 天', text: '中期小结：屈曲 __°，伸直 __°，VAS 降至 __ 分，助行器步行 __ m，调整方案。' },
    { day: '第 7 天', text: '复查评估（ROM/肌力/步态），与入院对比记录差值，明确现存问题。' },
    { day: '第 10 天', text: '出院前评估：功能达目标情况，评估上下楼梯能力，制定家庭训练计划。' },
    { day: '第 14 天', text: '出院评估：屈曲 __°，独立步行 __ m，交代出院医嘱及复诊时间。' }
  ],
  geriatric: [
    { day: '入院当日', text: '患者因「__」入院。评估：Barthel __ 分，6 分钟步行 __ m，握力 __ kg。制定方案并完成首次评定，行防跌倒宣教。' },
    { day: '第 2 天', text: '低-中强度训练启动，训练耐受情况记录，监测心率、血压及疲劳程度。' },
    { day: '第 3 天', text: '体能较前改善，无不适主诉，继续原方案，酌情增加抗阻训练。' },
    { day: '第 5 天', text: '中期小结：6 分钟步行较前增加 __ m，Barthel 提高 __ 分，慢病指标复查记录。' },
    { day: '第 7 天', text: '复查评估（体能/ADL/平衡），与入院对比记录差值，明确现存问题。' },
    { day: '第 10 天', text: '出院前评估：功能达目标情况，评估居家环境安全性，制定家庭运动处方。' },
    { day: '第 14 天', text: '出院评估：6 分钟步行 __ m，Barthel __ 分，交代出院医嘱、复诊时间及用药管理。' }
  ],
  spinal: [
    { day: '入院当日', text: '脊髓损伤患者入院。评估：ASIA 分级 __，损伤平面 __ 节段，球海绵体反射 __。制定康复方案并完成首次评定，行良肢位摆放与压疮宣教，家属签字确认导尿方式。' },
    { day: '第 2 天', text: '启动被动关节活动训练与牵伸训练，观察生命体征及训练后血压变化。建立间歇导尿时间规律（q4–6h）。' },
    { day: '第 3 天', text: '训练耐受良好/较差，压疮预防记录，间歇导尿执行记录，痉挛控制（手法牵伸）。' },
    { day: '第 5 天', text: '中期小结：痉挛（MAS）较入院变化 __，是否出现深静脉血栓体征，残余功能较入院进展，调整训练强度。' },
    { day: '第 7 天', text: '复查评估（ASIA 分级、痉挛、残存功能），与入院对比记录差值，明确现存问题（痉挛、尿潴留、皮肤等）。' },
    { day: '第 10 天', text: '坐位平衡训练启动，评估轮椅适配需求，制定轮椅操作训练计划，评估辅助器具需求。' },
    { day: '第 14 天', text: '阶段评估：痉挛控制情况、二便管理依从性、无并发症（压疮、DVT、尿路感染），交代出院康复管理计划与复诊时间。' }
  ],
  parkinson: [
    { day: '入院当日', text: '帕金森病患者入院。评估：UPDRS-Ⅲ __ 分，Hoehn-Yahr __ 级，Berg 平衡 __ 分。制定姿势矫正及步态训练方案。' },
    { day: '第 2 天', text: '姿势矫正训练、步态训练（视觉提示）、上肢功能性训练启动，观察 L-DOPA 药效时间窗与训练配合。' },
    { day: '第 3 天', text: '训练耐受良好/较差，冻结步态发作情况记录，平衡训练启动。' },
    { day: '第 5 天', text: '中期小结：UPDRS-Ⅲ 较前变化 __，步行时间 __，穿衣/吃饭时间缩短 __%，调整训练量。' },
    { day: '第 7 天', text: '复查评估（UPDRS、Berg、步态速度），冻结步态启动技巧练习效果，明确现存问题。' },
    { day: '第 10 天', text: '出院前评估：药物疗效窗口与训练配合情况，家庭环境评估，制定居家运动处方。' },
    { day: '第 14 天', text: '阶段评估：训练目标达成情况，交代出院后步态、姿势、功能性训练注意事项及复诊计划。' }
  ],
  frozenShoulder: [
    { day: '入院当日', text: '肩周炎入院。评估：ROM 上举 __°/被动 __°、外展 __°，VAS __ 分。制定关节松动与牵伸方案。' },
    { day: '第 2 天', text: '关节松动（Maitland Ⅲ–Ⅳ级）、牵伸训练启动，观察疼痛反应，冷疗缓解疼痛。' },
    { day: '第 3 天', text: '训练耐受良好，ROM 较入院增加 __°，睡眠改善，继续原方案。' },
    { day: '第 5 天', text: '中期小结：ROM 上举 __°、VAS __ 分，ADL（穿衣、梳头）改善情况，调整松动强度。' },
    { day: '第 7 天', text: '复查评估（ROM、VAS、ADL），疼痛弧、Neer 征变化，明确现存问题。' },
    { day: '第 10 天', text: '出院前评估：ROM 目标达成情况，家庭牵伸方法教学，防复发宣教。' },
    { day: '第 14 天', text: '出院评估：ROM 上举 __°，交代出院后牵伸、运动处方及复诊计划。' }
  ],
  knee: [
    { day: '入院当日', text: '膝骨性关节炎入院。评估：ROM 屈 __°/伸 __°，股四头肌肌力 __ 级，VAS __ 分。制定股四头肌强化与关节松动方案。' },
    { day: '第 2 天', text: '股四头肌等长/等张训练、关节松动（髌骨/胫股）启动，观察训练后疼痛反应。' },
    { day: '第 3 天', text: '训练耐受良好/较差，ROM 较入院变化 __，VAS 变化 __，继续原方案。' },
    { day: '第 5 天', text: '中期小结：VAS __ 分、ROM __°、6 分钟步行 __ m，股四头肌肌力改善情况，调整训练强度。' },
    { day: '第 7 天', text: '复查评估（ROM、肌力、VAS、步行耐力），与入院对比，明确现存问题。' },
    { day: '第 10 天', text: '出院前评估：股四头肌力量达标情况，家庭训练方法教学（靠墙静蹲、直腿抬高）。' },
    { day: '第 14 天', text: '出院评估：VAS __ 分、ROM __°，交代家庭训练、体重管理及复诊计划。' }
  ],
  ankleSprain: [
    { day: '入院当日', text: '踝关节扭伤入院。评估：单腿平衡 __ 秒，前抽屉试验 __，ROM 踝背屈 __°。制定本体感觉训练计划。' },
    { day: '第 2 天', text: '本体感觉训练（平衡板、单腿站）、踝关节稳定训练启动，护踝保护。' },
    { day: '第 3 天', text: '训练耐受良好/较差，单腿平衡较入院增加 __ 秒，继续原方案。' },
    { day: '第 5 天', text: '中期小结：单腿平衡 __ 秒，侧向跨步 __ 次/10 秒，主观不稳定感改善，调整训练量。' },
    { day: '第 7 天', text: '复查评估（平衡、ROM、主观感受），明确现存问题。' },
    { day: '第 10 天', text: '功能性训练（侧向跨步、单腿跳）启动，运动回归准备，评估护具需求。' },
    { day: '第 14 天', text: '出院评估：主观不稳定感消失/减轻，护踝使用宣教，渐进运动计划制定。' }
  ],
  chronicPain: [
    { day: '入院当日', text: '慢性疼痛综合征入院。评估：VAS 平均 __ 分，抑郁/焦虑量表 __ 分，睡眠障碍评分 __。制定认知行为治疗 + 运动疗法方案。' },
    { day: '第 2 天', text: '认知行为治疗（疼痛教育）、低强度有氧 + 牵伸训练启动，睡眠卫生宣教。' },
    { day: '第 3 天', text: '训练耐受良好/较差，疼痛日记记录，睡眠改善情况。' },
    { day: '第 5 天', text: '中期小结：VAS 较前降低 __ 分，睡眠质量评分变化，情绪改善情况，调整训练量。' },
    { day: '第 7 天', text: '复查评估（VAS、睡眠、情绪、功能），明确现存问题。' },
    { day: '第 10 天', text: '出院前评估：疼痛控制目标达成情况，家庭运动处方与正念训练教学。' },
    { day: '第 14 天', text: '出院评估：VAS __ 分，交代出院后疼痛管理、运动处方及复诊计划。' }
  ],
  dementia: [
    { day: '入院当日', text: '认知障碍入院。评估：MMSE __ 分，Barthel __ 分，家属照护能力评估。制定认知训练 + 家属照护指导计划。' },
    { day: '第 2 天', text: '认知训练（记忆、定向、计算、言语）启动，家属照护技巧指导（沟通、防走失、防跌倒）。' },
    { day: '第 3 天', text: '训练耐受良好/较差，现实导向训练效果记录，家属焦虑/疲劳情况评估。' },
    { day: '第 5 天', text: '中期小结：MMSE 较前变化 __，ADL 保持/改善，家属照护知识掌握度，调整训练内容。' },
    { day: '第 7 天', text: '复查评估（MMSE、ADL、家属照护能力），明确现存问题。' },
    { day: '第 10 天', text: '出院前评估：家属照护能力、环境改造方案（贴字、时钟、照片）制定。' },
    { day: '第 14 天', text: '出院评估：认知水平保持稳定，交代照护要点、药物管理及随访计划。' }
  ],
  cerebralPalsy: [
    { day: '入院当日', text: '脑瘫入院。评估：GMFM __ 分，改良 Ashworth __ 级，Brunnstrom __。制定牵伸 + 姿势控制方案，评估 AFO 适配需求。' },
    { day: '第 2 天', text: '牵伸训练（痉挛肌群）、姿势控制训练、功能性电刺激启动。家属照护指导（良肢位摆放、日常生活护理）。' },
    { day: '第 3 天', text: '训练耐受良好/较差，牵伸后痉挛改善记录，ADL 训练启动。' },
    { day: '第 5 天', text: '中期小结：GMFM 较前提高 __ 分，MAS 较前降 __ 级，AFO 适配评估结果，调整训练量。' },
    { day: '第 7 天', text: '复查评估（GMFM、痉挛、平衡、ADL），明确现存问题。' },
    { day: '第 10 天', text: '出院前评估：辅助器具佩戴情况，家庭训练方法教学。' },
    { day: '第 14 天', text: '出院评估：痉挛控制、运动功能进展，交代家庭训练与定期随访计划。' }
  ],
  diabeticFoot: [
    { day: '入院当日', text: '糖尿病足入院。评估：溃疡面积 __ cm²，ABI __，VPT __ dB，血糖控制 __。制定创面处理 + 血糖强化 + 血管评估方案。' },
    { day: '第 2 天', text: '创面清创 + 换药（根据创面情况选择敷料），血糖强化管理（胰岛素方案）启动，足部护理宣教。' },
    { day: '第 3 天', text: '创面愈合情况记录（面积缩小/渗出减少），血糖达标情况，周围神经病变评估。' },
    { day: '第 5 天', text: '中期小结：溃疡面积较前变化 __，感染控制情况，血管病变进一步评估（CTA / 血管造影）结果，调整治疗方案。' },
    { day: '第 7 天', text: '复查评估（创面、血糖、血管），明确现存问题（创面感染、血管闭塞、血糖控制）。' },
    { day: '第 10 天', text: '出院前评估：创面愈合趋势，血管治疗方案（介入 / 旁路）确认，家庭足部护理计划。' },
    { day: '第 14 天', text: '出院评估：溃疡面积 __ cm²，血糖控制达标，交代足部防护、鞋具、血糖监测及定期随访（每 1–3 个月）计划。' }
  ],
  paraplegia: [
    { day: '入院当日', text: '截瘫入院。评估：损伤平面 __ 节段，ASIA 分级 __，球海绵体反射 __。制定良肢位 + 牵伸 + 间歇导尿方案。' },
    { day: '第 2 天', text: '启动被动关节活动训练、牵伸训练，建立间歇导尿时间规律，压疮预防记录。' },
    { day: '第 3 天', text: '训练耐受良好/较差，间歇导尿执行情况，痉挛控制，无并发症记录。' },
    { day: '第 5 天', text: '中期小结：痉挛较入院变化 __，残存功能进展，无压疮/DVT/尿路感染，调整训练强度。' },
    { day: '第 7 天', text: '复查评估（ASIA、痉挛、残余功能、二便），明确现存问题。' },
    { day: '第 10 天', text: '坐位平衡训练启动，轮椅操作训练，辅助器具适配评估。' },
    { day: '第 14 天', text: '出院评估：痉挛控制、二便管理依从性、轮椅独立操作情况，交代家庭康复计划。' }
  ],
  multipleSclerosis: [
    { day: '入院当日', text: '多发性硬化入院。评估：EDSS __ 分，疲劳量表 __ 分。制定有氧 + 平衡 + 认知训练方案，疾病修饰治疗（DMT）管理回顾。' },
    { day: '第 2 天', text: '有氧训练（踏车/游泳）、平衡训练、疲劳管理（能量守恒、任务分解）启动。' },
    { day: '第 3 天', text: '训练耐受良好/较差，疲劳改善记录，认知训练启动。' },
    { day: '第 5 天', text: '中期小结：EDSS 较前变化 __，疲劳量表改善，调整训练强度。' },
    { day: '第 7 天', text: '复查评估（EDSS、疲劳、认知、情绪），明确现存问题。' },
    { day: '第 10 天', text: '出院前评估：运动/感觉症状稳定情况，疾病修饰治疗方案确认，家庭运动处方。' },
    { day: '第 14 天', text: '出院评估：症状稳定，交代 DMT 坚持、定期复查 MRI 与神经科随访计划。' }
  ],
  tbi: [
    { day: '住院第 1 天（初期评定）', text: '颅脑损伤恢复期患者入院。完成 GCS、MoCA、肌力与肌张力、坐位平衡、吞咽功能（洼田饮水试验）评定，行防跌倒、防误吸与躁动看护告知，制定康复方案。' },
    { day: '住院第 2~3 天', text: '体位管理与坐位平衡训练、认知训练（注意与记忆）启动，观察意识、瞳孔与生命体征；情绪躁动时予环境结构化与正向引导。' },
    { day: '住院第 4~8 天', text: '认知训练难度递进，肢体活动与转移训练加入，家属参与照护培训，评估吞咽与营养状况。' },
    { day: '住院第 9~11 天（中期评定）', text: 'GCS、MoCA、肌力与平衡复评，与入院对比记录差值，调整训练量与认知任务难度，明确现存问题（认知、平衡、情绪行为）。' },
    { day: '住院第 12~14 天', text: '站立与步行训练、ADL 训练，提出居家环境改造与看护方案建议。' },
    { day: '出院前日（末期评定）', text: '完成末期评定，制定家庭训练与看护计划，交代复诊时间。' },
    { day: '出院日', text: '交代出院后注意事项、用药与康复计划，办理出院。' }
  ],
  tha: [
    { day: '住院第 1 天（初期评定）', text: '患者因「__」入院。完成病史采集与体格检查，行初期康复评定：伤口情况、下肢周径与血液循环、髋关节活动度、下肢肌力、转移与负重能力、步态、ADL。制定康复方案，行防脱位体位宣教（屈髋不超过 90°、不内收过中线、不内旋）与跌倒、血栓风险告知。' },
    { day: '住院第 2~3 天', text: '开始物理因子治疗与基础运动治疗：踝泵、股四头肌与臀中肌等长收缩、关节活动度训练、转移与下肢负重训练。训练后无髋部疼痛加重，切口无红肿渗液，继续观察下肢肿胀与皮温。' },
    { day: '住院第 4~8 天', text: '助行器下步行距离延长，屈髋角度改善，臀中肌收缩可触及；强化关节活动度与髋周肌力，评估居家环境（马桶高度、扶手、防滑）与辅助器具需求。' },
    { day: '住院第 9~11 天（中期评定）', text: '完成中期康复评定（活动度、肌力、步态、Barthel），与初期对比记录差值，调整负重进度与训练强度，明确现存问题（臀中肌力弱、跛行）。' },
    { day: '住院第 12~19 天', text: '进阶功能训练：上下台阶、ADL 训练、穿袜器与拾物器使用；完成出院前检查（髋关节 X 线、血常规与生化、下肢静脉超声），指导居家与社区康复。' },
    { day: '出院前日（末期评定）', text: '完成末期康复评定，制定出院后居家/社区康复计划，再次交代防脱位注意事项与复诊时间。' },
    { day: '出院日', text: '向患者及家属交代出院后注意事项与家庭康复方案，办理出院。出院标准：无手术相关感染，下肢功能改善或进入平台期。2 周后门诊复诊。' }
  ],
  tka: [
    { day: '住院第 1 天（初期评定）', text: '患者因「__」入院。完成病史采集与体格检查，行初期康复评定：伤口、膝周肿胀与皮温、膝关节活动度与欠伸、股四头肌与腘绳肌肌力、负重与步态、ADL。制定方案，交代术后早期活动与深静脉血栓预防。' },
    { day: '住院第 2~3 天', text: '术后 24 h 内已开始踝泵、股四头肌与腘绳肌等长收缩、冷疗与抬高患肢，第 1 天尽量下床；24~48 h 开始主动及主动辅助关节活动度训练与步态训练。不常规使用 CPM。观察肿胀与切口。' },
    { day: '住院第 4~8 天', text: '加大关节活动度与肌力训练量，助行器下步行距离延长，伸膝欠伸减小；训练后冷疗，抬高患肢（髋屈 30°、膝屈 30°~90°，连续不超过 6 h）。' },
    { day: '住院第 9~11 天（中期评定）', text: '完成中期康复评定（屈伸角度、肌力、步态、Barthel），与初期对比记录差值，调整伸膝练习与负重进度，明确现存问题（伸膝迟滞、步态异常）。' },
    { day: '住院第 12~19 天', text: '进阶训练：上下楼梯、ADL 与居家计划；完成出院前检查（膝关节 X 线、血常规与生化、下肢静脉超声）；指导压腿、靠墙静蹲等居家训练。' },
    { day: '出院前日（末期评定）', text: '完成末期康复评定，制定出院后居家/社区康复计划，交代避免深蹲、盘腿、跪位。' },
    { day: '出院日', text: '交代出院后训练频次、肿胀处理与复诊时间，办理出院。出院标准：无手术相关感染，下肢功能改善或进入平台期。2 周后门诊复诊。' }
  ],
  rotatorCuff: [
    { day: '住院第 1 天（初期评定）', text: '肩袖修复术后患者入院。确认术后周数及所处阶段（0~3、3~7、7~13、13~19、20~24 周），评定主动与被动活动度、VAS、肩袖与肩胛肌力、Neer 与 Hawkins 征；0~3 周交代禁止主动活动患侧肩关节。' },
    { day: '住院第 2~3 天', text: '钟摆练习、助力与被动前屈（≤120°）、仰卧位体操棒肩胛平面内外旋、肘腕手主动活动、侧卧位肩胛稳定性训练，训练后冰敷。' },
    { day: '住院第 4~8 天', text: '被动活动度推进，观察夜间痛与疼痛弧；进入 3~7 周者解除悬吊，加入主动助力活动与关节松动。' },
    { day: '住院第 9~11 天（中期评定）', text: '主动与被动活动度、VAS、肌力复评，与入院对比记录差值，判断能否进入下一阶段（前屈与外旋达 80%~100%）。' },
    { day: '住院第 12~14 天', text: '肩带肌力量与肩肱节律训练；限制上举过头，避免提重物与猛烈活动。' },
    { day: '出院前日（末期评定）', text: '完成末期评定，给出分阶段训练计划与阶段转换标准：7~13 周被动全范围活动度、13~19 周肩带肌力 5 级、20~24 周等速达健侧 85%。' },
    { day: '出院日', text: '交代各阶段时间点、禁忌动作与复诊时间，办理出院。' }
  ],
  acl: [
    { day: '住院第 1 天（初期评定）', text: '前交叉韧带重建术后患者入院。确认术后周数、移植物类型与术者要求，评定活动度、肿胀、股四头肌抑制、步态与负重情况，交代行走支具锁定 0° 与部分负重进度。' },
    { day: '住院第 2~3 天', text: '踝泵、股四头肌等长收缩、直腿抬高、全关节活动度训练（尤其伸膝）、冷疗与抬高患肢消肿。' },
    { day: '住院第 4~8 天', text: '闭链训练（靠墙静蹲、迷你蹲）、髌骨活动与步态训练；避免主动伸膝 40°~0°。' },
    { day: '住院第 9~11 天（中期评定）', text: '活动度、肿胀、肌力与步态复评，核对术后 4 周被动活动度 ≥90° 的目标，与入院对比记录差值，调整训练量。' },
    { day: '住院第 12~14 天', text: '本体感觉与平衡训练（单腿站立、平衡垫）、腘绳肌力量训练；开链训练评估，高强度开链不早于术后 6 周。' },
    { day: '出院前日（末期评定）', text: '完成末期评定，给出分阶段计划与重返运动评估节点：14~22 周跳跃试验达健侧 75%，22 周后达 85%，按功能标准而非时间决定。' },
    { day: '出院日', text: '交代居家训练、支具与负重进度（遵术者意见）与复诊时间，办理出院。' }
  ],
  distalRadius: [
    { day: '住院第 1 天（初期评定）', text: '患者因「__」入院。阅读 X 线/CT 评估骨折愈合与内固定稳定性，48 h 内完成初期康复评定：骨折愈合情况、腕关节活动度、肌力、肢体长度与周径、感觉功能、ADL。制定方案，交代患肢保护原则。' },
    { day: '住院第 2~3 天', text: '运动疗法、关节松动训练与物理因子治疗启动；抬高患肢消肿、冷疗，观察手指血运、感觉与肿胀变化。' },
    { day: '住院第 4~10 天', text: '腕关节活动度、前臂旋转与握力训练推进，作业治疗（端碗、拧毛巾、书写）加入；复查异常化验指标。' },
    { day: '住院第 11~15 天（中期评定）', text: '完成中期康复评定（活动度、握力、围径、ADL），与初期对比记录差值，调整训练强度；评估矫形器与辅助器具需求，关注 CRPS 征象（皮温、出汗、痛觉过敏）。' },
    { day: '住院第 16~20 天', text: '强化手功能与 ADL 训练，出院前复查 X 线评估骨折愈合，指导患肢安全活动方法。' },
    { day: '出院前日（末期评定）', text: '完成末期康复评定，交代居家训练频次与复诊时间。' },
    { day: '出院日', text: '办理出院。出院标准：临床病情稳定，肢体功能逐步恢复良好，理解并掌握患肢安全活动方法。' }
  ],
  handInjury: [
    { day: '住院第 1 天（初期评定）', text: '患者因「__」入院。完成初期康复评定：伤口愈合与瘢痕粘连、骨折稳定性、疼痛与肿胀、关节活动度、肌力、感觉功能、神经功能与循环、ADL。明确损伤分型：肌腱损伤术后固定 4~6 周后逐步功能锻炼；骨折钢板内固定术后 2~3 天介入、克氏针固定 4~6 周稳定后介入；神经损伤按 Seddon 分型制定计划。' },
    { day: '住院第 2~3 天', text: '体位摆放（抬高患肢、功能位支具、避免压迫），物理因子治疗（急性期冷疗消肿镇痛、促进创面与骨折愈合），非制动关节主动活动；观察患肢远端感觉与运动。' },
    { day: '住院第 4~10 天', text: '运动疗法、作业疗法、关节松动、手功能训练与上肢综合运动训练按分型推进；瘢痕管理与肿胀控制；等长收缩与感觉再教育按阶段加入。' },
    { day: '住院第 11~15 天（中期评定）', text: '完成中期康复评定（TAM、握力与捏力、两点辨别觉、手功能评定、ADL），与初期对比记录差值，调整训练强度；肌腱修复者核对固定期是否结束。' },
    { day: '住院第 16~20 天', text: '强化手功能与 ADL、职业功能训练；必要时复查 X 线/CT；按需行等速肌力测定与电诊断、职业能力评定。' },
    { day: '出院前日（末期评定）', text: '完成末期康复评定，指导居家康复（体位摆放、主动抗阻训练、手功能使用与辅助具应用）。' },
    { day: '出院日', text: '办理出院。出院标准：伤口愈合好、无感染征象，手功能恢复达到预期目标。2 周后门诊复诊。' }
  ],
  amputation: [
    { day: '住院第 1 天（初期评定）', text: '截肢术后患者入院。评定残肢长度、周径、形态、皮肤与瘢痕，残肢痛与幻肢痛（VAS），关节活动度（有无屈曲挛缩）、肌力、平衡与 ADL。' },
    { day: '住院第 2~3 天', text: '弹力绷带或硬质接受腔塑形，残肢肌力训练与关节活动度维持（俯卧位伸髋防屈曲挛缩），床-轮椅转移训练。' },
    { day: '住院第 4~8 天', text: '核心稳定与坐位平衡、轮椅操作训练，健侧肢体负荷与步态代偿指导，观察残端皮肤完整性。' },
    { day: '住院第 9~11 天（中期评定）', text: '残肢周径、肌力、平衡与 ADL 复评，与入院对比记录差值，评估假肢装配条件与辅助器具需求。' },
    { day: '住院第 12~14 天', text: '假肢穿脱与残肢护理训练（或预约假肢评估），居家环境、门槛与卫生间改造建议。' },
    { day: '出院前日（末期评定）', text: '完成末期评定，制定残肢护理与假肢随访计划。' },
    { day: '出院日', text: '交代残肢皮肤护理、疼痛管理与复诊时间，办理出院。' }
  ],
  copd: [
    { day: '住院第 1 天（初期评定）', text: '慢阻肺患者入院。评定 6MWT、静息 SpO₂、Borg、mMRC、CAT，核对动脉血气与肺功能；完成运动风险评估，交代训练监测与停止指征。' },
    { day: '住院第 2~3 天', text: '缩唇-腹式呼吸、有效咳嗽与气道廓清训练，低强度有氧训练（Borg 12~14）启动，训练前后测 SpO₂ 与心率。' },
    { day: '住院第 4~8 天', text: '有氧训练时间延长至 30 min，加入抗阻训练（50%~70% 1RM，2~3 次/周）与柔韧性训练。' },
    { day: '住院第 9~11 天（中期评定）', text: '6MWT、Borg、CAT 复评，与入院对比记录差值，调整训练强度；评估氧疗指征（静息 SpO₂ <89% 或 PaO₂ <55 mmHg）。' },
    { day: '住院第 12~14 天', text: '呼吸操与家庭训练指导；营养宣教（急性期蛋白 1.5 g/(kg·d)）、戒烟宣教，处理 SAS/SDS 筛查结果。' },
    { day: '出院前日（末期评定）', text: '完成末期评定，交代长期氧疗（每日 ≥15 h，目标 SpO₂ 88%~92%）与急性加重识别。' },
    { day: '出院日', text: '交代肺康复疗程至少 8 周、门诊继续训练与复诊时间，办理出院。' }
  ],
  cardiac: [
    { day: '住院第 1 天（初期评定）', text: '心脏康复患者入院。完成 6MWT 或 CPET、静息心率与血压，进行危险分层，告知运动禁忌与终止指征；场地备除颤仪与急救药品。' },
    { day: '住院第 2~3 天', text: '低强度有氧训练启动（靶心率按 40% 心率储备），运动前中后监测心率、血压与症状。' },
    { day: '住院第 4~8 天', text: '强度上调至 50%~60% 心率储备，加入低负荷抗阻训练（上肢 30%~40% 1RM、下肢 50%~60% 1RM，3 次/周）。' },
    { day: '住院第 9~11 天（中期评定）', text: '6MWT、心率血压反应与 Borg 复评，与入院对比记录差值，核对 LDL-C、血压、HbA1c 等危险因素控制情况。' },
    { day: '住院第 12~14 天', text: '运动处方个体化调整，宣教自我监测（脉搏与症状）、硝酸甘油使用与急救流程。' },
    { day: '出院前日（末期评定）', text: '完成末期评定，制定二期康复计划与随访安排（30、60、90 天）。' },
    { day: '出院日', text: '交代每周 5~7 次、每次 30~60 min 有氧运动，累计中等强度 ≥150 min/周，办理出院。' }
  ],
  facialPalsy: [
    { day: '住院第 1 天（初期评定）', text: '周围性面神经麻痹患者入院。评定 House-Brackmann 分级、闭目露白、鼓腮漏气、示齿对称性、味觉与听觉；行眼部保护宣教（人工泪液、睡眠时眼罩）。' },
    { day: '住院第 2~3 天', text: '面部肌肉功能训练（抬眉、闭眼、耸鼻、鼓腮、示齿、吹气）与穴位按压启动。' },
    { day: '住院第 4~8 天', text: '训练强度递进，观察有无联动征，记录面部对称性与进食漏饭改善情况。' },
    { day: '住院第 9~11 天（中期评定）', text: '面部各肌群功能与 House-Brackmann 分级复评，与入院对比记录差值。' },
    { day: '住院第 12~14 天', text: '表情协调训练与日常生活表情练习，心理支持与外观适应指导。' },
    { day: '出院前日（末期评定）', text: '完成末期评定，制定居家面肌训练计划；提示多数 2~4 周开始恢复、3~4 个月完全恢复，3 个月无好转需复查影像。' },
    { day: '出院日', text: '交代避免受凉吹风、避免过度用力做表情，办理出院。' }
  ],
  vestibular: [
    { day: '住院第 1 天（初期评定）', text: '眩晕患者入院。完成 Dix-Hallpike 与 Roll 试验、自发性眼震、Romberg、单腿站立、Fukuda 试验与 DHI 评定；行安全防跌倒宣教。' },
    { day: '住院第 2~3 天', text: '按受累半规管行手法复位（后半规管 Epley 或 Semont，水平半规管 Barbecue 或 Gufoni），复位后观察眼震与症状变化；教学 Brandt-Daroff 训练。' },
    { day: '住院第 4~8 天', text: '凝视稳定训练（VOR×1、VOR×2）、习服训练、平衡与步态训练，每日累计 ≥12~20 min。' },
    { day: '住院第 9~11 天（中期评定）', text: '变位试验、DHI、平衡与起立-行走计时复评，与入院对比记录差值，判断是否需再次复位。' },
    { day: '住院第 12~14 天', text: '平衡与步态强化（转头行走、双重任务、多感觉条件训练），居家训练与防跌倒环境指导。' },
    { day: '出院前日（末期评定）', text: '完成末期评定，交代前庭康复每日 3~5 次、持续 4~6 周，每 1~2 周门诊监督 2~3 次。' },
    { day: '出院日', text: '交代复发识别（体位诱发眩晕）、避免长期使用前庭抑制药物，办理出院。' }
  ],
  peripheralNerve: [
    { day: '住院第 1 天（初期评定）', text: '患者因「__」入院。完成初期康复评定：肌力、关节活动范围、感觉功能、患肢周径、反射、自主神经功能、神经干叩击试验（Tinel）、ADL 与电诊断（针极肌电图、神经传导速度、体感诱发电位）。确定 Seddon 分型与康复目标，签署知情同意。' },
    { day: '住院第 2~3 天', text: '关节功能位摆放与支具适配；受累肢体被动与主动活动、物理因子治疗启动；宣教感觉丧失区皮肤保护与防烫伤。' },
    { day: '住院第 4~8 天', text: '肌力训练（等长收缩起步）、作业治疗、感觉训练（过敏期脱敏）与 ADL 训练推进；观察有无关节挛缩与疼痛加重。' },
    { day: '住院第 9~12 天（中期评定）', text: '完成中期康复评定（肌力、ROM、感觉、Tinel 位置），与初期对比记录差值，调整训练负荷；复查异常化验指标。' },
    { day: '住院第 13~20 天', text: '强化肌力（渐进抗阻）、感觉再训练与功能性任务训练；评估矫形器适配与居家环境；处理感染、疼痛、关节挛缩等并发症。' },
    { day: '出院前日（末期评定）', text: '完成末期康复评定，交代出院带药、康复指导与复诊时间。' },
    { day: '出院日', text: '办理出院。出院标准：达到预期康复目标、功能进入平台期，无严重并发症或已有效控制。' }
  ],
  spineSurgery: [
    { day: '入院当日', text: '患者因「__」入院。入院评估：VAS __ 分，腰部活动度前屈 __°，双下肢肌力 __ 级。核对手术方式、内固定节段与影像；检查切口愈合与下肢神经功能；宣教腰围佩戴、轴向翻身与禁弯腰扭转、不举超过 2 kg。' },
    { day: '第 2~3 天', text: '床上踝泵与股四头肌等长训练启动；腰围保护下床旁坐起 10~20 分钟，观察有无体位性头晕与腰痛加重；开始踝泵与间歇充气加压预防血栓。' },
    { day: '第 4~8 天', text: '腰围保护下每日下地 3~4 次、每次 10~20 分钟，练习正确起坐、站立与短距离行走；评估疼痛与下肢神经症状变化，切口换药观察。' },
    { day: '第 9~11 天', text: '中期小结：VAS 由 __ 降至 __ 分，步行距离延长至 __ m；加背肌等长与站立重心转移训练；复查血常规、D-二聚体，评估是否需调整镇痛方案。' },
    { day: '第 12~19 天', text: '步行延长至连续 20 分钟或 1 km；核心稳定训练入门（提肛收下颌、卧位腰压床、对角线支撑、双腿搭桥）；宣教居家训练与复查节点。' },
    { day: '出院前日', text: '末期评定：VAS __ 分，步行 __ m，坐位耐受 __ 分钟，腰椎稳定性动作完成情况。确认腰围佩戴时间、居家训练剂量与联系手术医师的预警征象。' },
    { day: '出院日', text: '交代出院医嘱、复查时间（术后 1、3、6 个月）与用药；强调出现下肢肌力下降、鞍区麻木或二便功能障碍须立即急诊。' }
  ],
  shoulderArthroplasty: [
    { day: '入院当日', text: '患者因「__」入院。评估切口、肩关节主动与被动活动度、三角肌与肩袖肌力；核对手术方式（全肩 / 反式）与假体类型，明确本阶段允许的活动范围与禁忌。' },
    { day: '第 2~3 天', text: '控制疼痛与肿胀（冷敷每次 20 分钟、每日 3~4 次）；开始肩胛平面被动前屈与肩胛骨稳定性训练；指导健手辅助进食与洗漱。' },
    { day: '第 4~8 天', text: '被动活动度渐进（反式置换前屈至 90°）；开始肘、腕、手主动活动；评估吊带佩戴依从性与夜间痛，调整冷敷与体位。' },
    { day: '第 9~11 天', text: '中期小结：VAS __ 分，被动前屈 __°、外旋 __°；复查切口，评估是否可减少吊带佩戴时间（遵手术医师意见）。' },
    { day: '第 12~19 天', text: '反式置换 4 周起三角肌等长收缩，全肩置换 6 周起主动辅助活动；强化宣教禁忌动作（纯外展 >30°、手放背后、过早内旋）。' },
    { day: '出院前日', text: '末期评定：被动前屈 __°、外旋 __°，疼痛 VAS __ 分，三角肌肌力 __ 级；制定分阶段居家训练表与复查节点。' },
    { day: '出院日', text: '交代吊带佩戴时间、禁忌动作、冷敷方法与复查（术后 6 周、3 个月、6 个月）；出现突发剧痛、畸形或主动活动丧失立即就诊。' }
  ],
  icuRehab: [
    { day: '入院当日', text: '患者因「__」入院。评估意识（RASS）、MRC 肌力总分、呼吸状态与吞咽功能、压疮与血栓风险；逐条核对开始康复的安全标准（心率、血压、呼吸、SpO₂、FiO₂、PEEP、血管活性药剂量）。' },
    { day: '第 2~3 天', text: '良肢位摆放与被动关节活动每日 2~3 次；床头抬高 30° 训练坐位耐受，监测血压、心率与 SpO₂；呼吸训练与有效咳嗽每日 2~3 次。' },
    { day: '第 4~8 天', text: '坐位角度渐增至 45°~60°，床边坐 10~20 分钟；开始床上主动与辅助主动训练；评估吞咽，调整饮食性状。' },
    { day: '第 9~11 天', text: '中期小结：MRC 由 __ 升至 __ 分，坐位耐受 __ 分钟；复查血气、电解质与白蛋白，评估营养支持是否达标。' },
    { day: '第 12~19 天', text: '辅助下床边站立（斜立床或站立架），逐步过渡至辅助步行；监测训练前后血压与血氧，Borg 评分控制在 13 以内。' },
    { day: '出院前日', text: '末期评定：MRC __ 分，6 分钟步行 __ m，独立转移能力与 Barthel 评分；制定居家活动递增计划与营养方案。' },
    { day: '出院日', text: '交代呼吸训练、营养与活动量递增方案；安排 2 周后门诊复评肌力与步行距离；出现发热、痰量增多或气促加重及时就诊。' }
  ],
  elbowStiffness: [
    { day: '入院当日', text: '患者因「__」入院。评估肘关节屈伸与旋转、疼痛、肿胀、尺神经功能；核对骨折固定稳定性与允许活动范围，明确是否可早期活动。' },
    { day: '第 2~3 天', text: '抬高患肢与冰敷（每次 20 分钟、每日 3 次）；未受累关节训练（手肌腱滑动、腕屈伸每日 3 次每次 20 个）；允许范围内做主动辅助屈伸。' },
    { day: '第 4~8 天', text: '抗重力主动与辅助主动屈伸每日 3~4 次每次 10 个；轻柔被动训练每方向 3 组每组 10 个、每动作 10~20 秒；瘢痕按摩开始。' },
    { day: '第 9~11 天', text: '中期小结：屈伸弧由 __° 增至 __°，VAS __ 分；评估是否需配静态进展型夹板，复查 X 线确认固定稳定。' },
    { day: '第 12~19 天', text: '等长收缩训练（保持 10 秒×20 次）；关节松动自 Ⅱ 级起逐步升级；监测尺神经症状与肿胀变化。' },
    { day: '出院前日', text: '末期评定：屈 __°、伸 __°、旋前旋后 __°、握力 __ kg；确认夹板佩戴方案与居家训练剂量。' },
    { day: '出院日', text: '交代训练频次与冰敷方法、尺神经预警症状（小指环指麻木）；复查节点为术后 1、3、6 个月。' }
  ],
  spasticity: [
    { day: '入院当日', text: '患者因「__」入院。评估改良 Ashworth、Tardieu 分级、关节活动度与皮肤状况；与患者及家属共同确定功能目标（清洁、穿衣、步行、转移）。' },
    { day: '第 2~3 天', text: '良肢位摆放与缓慢牵伸（每次 30 秒×3~5 组、每日 2 次）；开始拮抗肌主动训练与坐位平衡训练。' },
    { day: '第 4~8 天', text: '任务导向性训练结合日常动作；物理因子（局部冷疗、拮抗肌电刺激）；排查压疮、尿路感染、便秘等痉挛加重诱因。' },
    { day: '第 9~11 天', text: '中期小结：目标肌群 MAS 由 __ 降至 __ 级，被动活动范围增加 __°；与注射医师讨论肉毒毒素指征、目标肌群与注射时机。' },
    { day: '第 12~19 天', text: '注射后 2~3 天开始被动活动与牵伸，1~2 周疗效达峰时强化功能训练；同步评估口服抗痉挛药物的疗效与不良反应。' },
    { day: '出院前日', text: '末期评定：MAS __ 级，被动活动范围 __°，护理操作时间 __ 分钟；制定维持期训练方案与重复注射时间。' },
    { day: '出院日', text: '交代牵伸与体位管理要点、药物服用注意事项；4 周门诊复评，肉毒毒素疗效一般维持 3~4 个月后评估重复注射。' }
  ],
  lymphedema: [
    { day: '入院当日', text: '患者因「__」入院。测量双侧周径（腕横纹上 10 cm、肘下 10 cm、肘上 10 cm），评估皮肤状况、肩关节活动度与感染征象，记录基线。' },
    { day: '第 2~3 天', text: '开始手法淋巴引流（每日 1 次、每次 30~60 分钟）与皮肤护理宣教；指导患肢保护（禁测血压、抽血、输液）与抬高方法。' },
    { day: '第 4~8 天', text: '多层低弹性绷带包扎（远端 30~40 mmHg、近端 15~20 mmHg，每日约 23 小时）；穿戴绷带后进行肩前屈、外展与肘屈伸训练。' },
    { day: '第 9~11 天', text: '中期小结：周径差由 __ cm 缩小至 __ cm；评估绷带耐受性与皮肤情况，调整压力与训练量。' },
    { day: '第 12~19 天', text: '维持期压力袖套试配（20~40 mmHg）；强化肩关节活动度与上肢肌力训练；体重管理与低盐饮食指导。' },
    { day: '出院前日', text: '末期评定：周径差 __ cm，肩前屈 __°、外展 __°，握力 __ kg；确认袖套佩戴时间与自我引流方案。' },
    { day: '出院日', text: '交代压力袖套佩戴、患肢禁忌与周径自测方法；每 3 个月门诊复评，出现红肿热痛立即就诊（警惕丹毒）。' }
  ],
  osteoporosis: [
    { day: '入院当日', text: '患者因「__」入院。评估 VAS __ 分、Berg __ 分、MORSE __ 分、握力 __ kg、6 m 步速 __ m/s；核对 DXA 与 FRAX 结果及椎体骨折情况；宣教避免弯腰搬物与反复脊柱前屈，落实防跌倒措施。' },
    { day: '第 2~3 天', text: '疼痛控制（理疗、热敷）与体位指导；床上踝泵、股四头肌等长训练；坐起与站立转移训练，测卧立位血压排除体位性低血压。' },
    { day: '第 4~8 天', text: '抗阻训练启动（弹力带，50%~60% 1RM 起、2~3 组×8~12 次）；平衡训练（单腿站、脚跟脚尖走）；步行与姿势再教育。' },
    { day: '第 9~11 天', text: '中期小结：VAS __ 分、Berg __ 分；复查卧立位血压与跌倒风险；评估是否需要脊柱矫形器或髋保护具。' },
    { day: '第 12~19 天', text: '有氧与负重训练（健步走 30 分钟）；太极、八段锦入门；完成居家环境改造清单与家属防跌倒宣教。' },
    { day: '出院前日', text: '末期评定：VAS、Berg、6 m 步速、握力；确认家庭处方（抗阻 2~3 次/周、平衡 ≥4 次/周、有氧累计 ≥150 分钟/周）。' },
    { day: '出院日', text: '交代抗骨质疏松药物与钙、维生素 D 用法；DXA 每 1~2 年复查；出现新发剧烈背痛（疑似新发骨折）及时就诊。' }
  ],
  sarcopenia: [
    { day: '入院当日', text: '患者因「__」入院。复核筛查（小腿围、握力、SARC-CalF），评估 SPPB 与 6 m 步速；记录膳食蛋白质摄入量；梳理合并症与用药。' },
    { day: '第 2~3 天', text: '完成体能评估后启动低强度抗阻与步行训练；营养会诊，制定蛋白质 1.2~1.5 g/(kg·d)、三餐均匀分配的方案。' },
    { day: '第 4~8 天', text: '抗阻训练每周 3 次（50%~70% 1RM、3~5 组×8~15 次）；有氧 20 分钟；平衡训练 10 分钟；监测训练后疲劳与心率恢复。' },
    { day: '第 9~11 天', text: '中期小结：握力 __ kg、5 次起坐 __ 秒、SPPB __ 分；评估蛋白摄入达标情况与口服营养补充耐受性。' },
    { day: '第 12~19 天', text: '训练负荷递增 5%~10%；加入功能性动作（起立、上下楼、提物）；调整营养补充方案。' },
    { day: '出院前日', text: '末期评定：握力、步速、SPPB、体重与骨骼肌指数；制定 12 周渐进训练方案（周期 >12 周）与复评节点。' },
    { day: '出院日', text: '交代家庭抗阻计划与蛋白摄入目标；1 个月、3 个月复评握力与步速；提醒无评估不运动、训练前热身 5~10 分钟。' }
  ],
  neurogenicBladder: [
    { day: '入院当日', text: '患者因「__」入院。评估排尿方式、导尿频次与残余尿量，留取尿常规；核对神经病变与用药；开始记录排尿日记与饮水计划。' },
    { day: '第 2~3 天', text: '制定饮水计划（每日 1500~2000 mL，睡前 2 小时限制饮水）；开展清洁间歇导尿操作培训（患者与家属同步）。' },
    { day: '第 4~8 天', text: '按残余尿量调整导尿间隔；盆底肌训练（主动收缩功能尚存者）结合生物反馈；会阴与皮肤护理。' },
    { day: '第 9~11 天', text: '中期小结：残余尿 __ mL、导尿 __ 次/日；复查尿常规；评估是否需要完善尿动力学检查。' },
    { day: '第 12~19 天', text: '巩固自主导尿操作；开展膀胱训练与提示性排尿（适用者）；预防泌尿系感染宣教。' },
    { day: '出院前日', text: '末期评定：独立导尿能力、残余尿量、尿常规；确认随访与尿动力学复查时间。' },
    { day: '出院日', text: '交代导尿频次与手卫生、饮水计划与感染预警（发热、尿液浑浊、腰痛）；定期泌尿外科随访。' }
  ],
  pdoc: [
    { day: '入院当日', text: '患者因「__」入院。完成 CRS-R 首次评估（10 天内至少 5 次取最优）；核对气道、营养、皮肤与二便情况；与家属沟通预后与康复目标。' },
    { day: '第 2~3 天', text: '启动多感官刺激方案（视、听、触、嗅、味）；被动关节活动每日 2~3 次；良肢位摆放；气道护理与按需吸痰。' },
    { day: '第 4~8 天', text: '音乐治疗每日 2 次、每次 10~15 分钟；rTMS 或 tDCS 疗程启动（除外禁忌、测定 RMT）；持续皮肤与二便管理。' },
    { day: '第 9~11 天', text: '中期小结：CRS-R __ 分（较入院 ±__ 分）；评估并发症与营养指标；调整刺激与调控方案。' },
    { day: '第 12~19 天', text: '继续神经调控疗程（10~20 天）；有条件的加做正中神经电刺激或高压氧；指导家属参与感官刺激训练。' },
    { day: '出院前日', text: '末期评定：CRS-R 最优评分、并发症发生情况、营养状态；制定居家刺激与随访计划。' },
    { day: '出院日', text: '交代居家感官刺激与体位管理、气道护理要点；1 个月后复评 CRS-R；出现发热、抽搐或意识突然变化及时就诊。' }
  ],
  achilles: [
    { day: '入院当日', text: '患者因「__」入院。评估切口愈合、踝跖屈与背屈角度、小腿周径差与单足提踵能力；核对术后周数与固定方式（石膏 / 步行靴及楔子数量）；宣教 24 小时穿靴、禁主动背屈与拄拐非负重。' },
    { day: '第 2~3 天', text: '患肢抬高与冰敷控制肿胀；保持髋、膝、足趾活动度；开始股四头肌等长与直腿抬高；确认楔子去除计划（第 4 周起每周 1 个）。' },
    { day: '第 4~8 天', text: '在靴内允许范围内做轻柔主动跖屈；拄拐部分负重训练；瘢痕按摩与腓肠肌轻柔按摩；评估疼痛与肿胀变化。' },
    { day: '第 9~11 天', text: '中期小结：踝跖屈 __°、背屈 __°（靴内），小腿周径差 __ cm；复查切口；确认负重进度与拐杖使用是否正确。' },
    { day: '第 12~19 天', text: '弹力带抗阻跖屈、内翻与外翻；坐位提踵；功率车；步态再教育，纠正膝过伸代偿；逐步减少拐杖。' },
    { day: '出院前日', text: '末期评定：脱靴后踝跖屈与背屈角度、单足提踵次数、步态对称性；制定分阶段居家训练表（4~8 周、8~12 周、12~20 周）。' },
    { day: '出院日', text: '交代继续穿步行靴或加后跟垫的时间节点、禁止暴力背屈与跑跳（再断裂高发于术后 4~12 周）；术后 6 周、3 个月、6 个月复查。' }
  ],
  patellofemoral: [
    { day: '入院当日', text: '患者因「__」入院。评估膝前痛 VAS、髌骨外推与恐惧试验、J 征、股四头肌与臀中肌肌力、单腿蹲诱发痛；核对是否首次脱位与影像结果。' },
    { day: '第 2~3 天', text: '冰敷每次 20 分钟、每日 3~5 次；股四头肌等长 20 次×4 组/日；直腿抬高 15 次×3 组；脱位者支具伸直位固定；宣教避免深蹲与长时间屈膝久坐。' },
    { day: '第 4~8 天', text: '股内侧肌终末伸膝（0~15°）训练 15 次×3 组；臀中肌侧抬腿 15 次×3 组；微蹲 0~30° 每次 30 秒×5 组；髌骨轨迹训练（直推与侧推）。' },
    { day: '第 9~11 天', text: '中期小结：VAS __ 分、微蹲耐受 __ 秒、股四头肌 __ 级；评估髌骨轨迹与贴扎效果，调整训练量。' },
    { day: '第 12~19 天', text: '单腿蹲 0~45° 10 次×3 组；单腿站立平衡 30~60 秒×5 组；阶梯训练；必要时配矫形鞋垫。' },
    { day: '出院前日', text: '末期评定：VAS、Lysholm 评分、单腿蹲疼痛、股四头肌与臀中肌肌力；制定 3~6 个月重返运动计划。' },
    { day: '出院日', text: '交代居家训练剂量与进阶标准（疼痛 ≤3/10 方可进阶）、禁忌动作（深蹲、膝外翻发力、剧烈跑跳）；4 周、3 个月复查。' }
  ],
  ankylosingSpondylitis: [
    { day: '入院当日', text: '患者因「__」入院。评估 BASDAI、BASFI、BASMI、胸廓扩张度、Schober 试验与枕壁距；记录晨僵时间与用药；宣教硬板床低枕、避免驼背坐姿。' },
    { day: '第 2~3 天', text: '启动关节活动度训练（颈椎各方向、胸椎伸展与旋转、髋伸展外展）与扩胸、膈肌呼吸训练；疼痛明显者配合热疗与药物。' },
    { day: '第 4~8 天', text: '加入背伸肌群与髋伸肌训练；游泳或快走有氧训练；姿势再教育与作业治疗（关节保护、人体工程学）。' },
    { day: '第 9~11 天', text: '中期小结：晨僵 __ 分钟、BASDAI __ 分、胸廓扩张度 __ cm；复查 CRP 与 ESR，评估疾病活动度。' },
    { day: '第 12~19 天', text: '强化脊柱活动度与呼吸训练；指导居家锻炼计划与锻炼日记；必要时与风湿科讨论生物制剂调整。' },
    { day: '出院前日', text: '末期评定：BASDAI、BASFI、BASMI、胸廓扩张度与 6 分钟步行；确认居家每日训练方案（活动度+呼吸+姿势）。' },
    { day: '出院日', text: '交代每日锻炼与睡姿要求、发作期处理（轻柔伸展、休息、及时用药）；定期风湿科随访与影像复查。' }
  ],
  shoulderInstability: [
    { day: '入院当日', text: '患者因「__」入院。评估主动与被动活动度、恐惧试验与复位试验、肩袖与肩胛肌力、肩胛动力；核对脱位次数与影像（盂唇、骨性缺损）。' },
    { day: '第 2~3 天', text: '吊带与外展枕固定于肩胛骨平面，冷疗每日 5~6 次；其他关节主动活动与姿势教育；开始肩袖与肩胛胸肌等长收缩（次最大力量）。' },
    { day: '第 4~8 天', text: '经医生许可开始被动活动（前屈 120°、外展 90°、内旋至腹部、外旋 30°内）；肩胛骨时钟运动训练，减少代偿。' },
    { day: '第 9~11 天', text: '中期小结：疼痛 __ 分、被动前屈 __°、外旋 __°、QuickDASH __%；评估是否达到进入第二阶段标准（疼痛 ≤3/10、QuickDASH <60%）。' },
    { day: '第 12~19 天', text: '主动辅助过渡到主动活动度（仰卧减重开始）；6 周左右评估拆除吊带；开始弹力带低负荷抗阻。' },
    { day: '出院前日', text: '末期评定：主动屈曲与外展角度、外旋、恐惧试验、手持测力计对比；制定抗阻与肩胛稳定训练方案。' },
    { day: '出院日', text: '交代吊带佩戴与禁忌（禁止超范围被动外旋、过顶推举）；3 个月评估能否恢复非接触运动，测力计达健侧 80% 后再谈投掷训练。' }
  ],
  hipFracture: [
    { day: '入院当日', text: '患者因「__」入院。评估切口、患髋活动度、下肢肌力与周径、Berg 与 MORSE；核对术式（PFNA / 半髋）与负重医嘱。' },
    { day: '第 2~3 天', text: '踝泵与股四头肌等长训练；床上屈髋与主动助动活动；耐受下坐起与床边站立（半髋者屈髋 ≤90°、避免内收过中线与内旋）。' },
    { day: '第 4~8 天', text: '助行器下渐进负重行走，每日 3~4 次、每次 5~10 分钟；臀中肌训练与重心转移；转移与如厕训练。' },
    { day: '第 9~11 天', text: '中期小结：站立 __ 秒、行走 __ m、VAS __ 分；复查血常规与 D-二聚体，评估压疮与血栓风险。' },
    { day: '第 12~19 天', text: '行走距离延长至 100 m；台阶与转弯训练；平衡与跌倒预防强化；抗骨质疏松治疗与营养支持落实。' },
    { day: '出院前日', text: '末期评定：助行器行走距离、Berg、转移独立性；确认居家环境改造与辅助器具。' },
    { day: '出院日', text: '交代负重进度与防跌倒措施（半髋者终身避免屈髋 >90° 与内收内旋）；抗骨质疏松药物；1 个月、3 个月复查。' }
  ],
  aphasia: [
    { day: '入院当日', text: '患者因「__」入院。完成失语成套测验（WAB / ABC）与 BDAE 分级，明确类型与严重度；评估听理解、命名、复述、阅读书写与构音器官。' },
    { day: '第 2~3 天', text: '启动听理解与命名训练（单词-图片匹配、语义特征提示），每次 30 分钟、每日 1 次；家属沟通技巧培训。' },
    { day: '第 4~8 天', text: '加入复述与旋律语调训练（非流畅型）；组句与语法训练；难度以正确率 70%~80% 调整。' },
    { day: '第 9~11 天', text: '中期小结：命名 __/20、AQ __、可完成 __ 词短句；评估情绪状态（PHQ-9）与训练依从性。' },
    { day: '第 12~19 天', text: '功能性交流训练（点餐、求助、打电话）；引入沟通板或图片等替代沟通手段；团体交流活动。' },
    { day: '出院前日', text: '末期评定：AQ 变化、功能性交流能力、家属促进技巧掌握度；制定居家训练与复评计划。' },
    { day: '出院日', text: '交代每日家庭训练（命名卡、朗读、对话练习）与家属沟通要点；1 个月、3 个月复评；持续情绪支持。' }
  ],
  burn: [
    { day: '入院当日', text: '患者因「__」入院。评估瘢痕部位与面积、VSS 评分、瘙痒疼痛 NRS、各关节活动度与握力；核对植皮与创面愈合情况。' },
    { day: '第 2~3 天', text: '开始瘢痕按摩与压力治疗（压力衣或硅胶膜，每日约 23 小时）；抗挛缩体位摆放与夜间静态支具。' },
    { day: '第 4~8 天', text: '主动与主动辅助关节活动训练每日 2~3 次、每次 20 分钟；牵伸每次 30 秒×3~5 组；手功能训练（抓握、捏、对指）。' },
    { day: '第 9~11 天', text: '中期小结：VSS __ 分、瘙痒 NRS __、关节活动度增加 __°；评估压力衣贴合度与皮肤耐受。' },
    { day: '第 12~19 天', text: '加入渐进抗阻与 ADL 模拟训练；超声波软化瘢痕、蜡疗改善活动度；心理支持与外观适应。' },
    { day: '出院前日', text: '末期评定：VSS、关节活动度、TAM、握力与 ADL 独立性；确认压力衣与支具使用方案。' },
    { day: '出院日', text: '交代压力治疗需持续 6~12 个月至瘢痕成熟、避免暴晒与摩擦；出现水疱破溃及时就诊；定期复评瘢痕与关节活动度。' }
  ],
  rheumatoidArthritis: [
    { day: '入院当日', text: '患者因「__」入院。评估关节肿胀与压痛数、晨僵时间、握力与捏力、DAS28 与 HAQ；核对用药与疾病活动度。' },
    { day: '第 2~3 天', text: '晨僵缓解后开始轻柔全范围活动（每关节 10 次×2 组）；关节保护技术宣教与辅助器具适配；急性肿胀关节冷敷。' },
    { day: '第 4~8 天', text: '等长收缩训练起始，逐步加入低负荷弹力带抗阻；手功能训练（系扣、拧毛巾、写字）；有氧步行或功率车。' },
    { day: '第 9~11 天', text: '中期小结：晨僵 __ 分钟、握力 __ kg、DAS28 __；复查 CRP 与 ESR，评估是否需要风湿科调整用药。' },
    { day: '第 12~19 天', text: '强化手功能与 ADL 训练；休息位夹板夜间佩戴（急性期）；水中运动或低冲击有氧。' },
    { day: '出院前日', text: '末期评定：DAS28、HAQ、握力与捏力、TAM；制定居家训练与关节保护方案。' },
    { day: '出院日', text: '交代用药依从性与风湿科随访、急性发作期减负荷、每日手功能训练；避免长时间握持与反复用力。' }
  ]
};
