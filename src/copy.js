const Words = {
 en: {
  before:'Give a reason',commit:'Before the drop',rethink:'Edit prediction',
  beforeHint:'Choose the reason that best fits your prediction. After the drop you can revise it and compare both choices in the CSV.',
  classGuide:'<h3>Predict first</h3><p>Set a distance using the scene or the slider. Mark how sure you feel, then choose a reason before releasing the parcel. The first reason is saved at touchdown. Switch cameras and revise your explanation after the replay.</p><p>The plane moves right. The ruler measures shore positions. Ignore air drag and use 10 m/s² for gravity. Open this guide again after landing for the equations.</p>',
  guide:'Field guide',notes:'Lab notes',confidence:'How sure are you?',release:'Drop parcel',time:'Replay time',retry:'Try again',
  shore:'Shore',plane:'Plane',model:'No air drag · g ≈ 10 m/s² · axes scaled separately',
  zero:'Release',pin:'Pin',flag:'My pin',launch:'Drop at',landed:'Landed',
  levels:['Cruise','Brake','Rescue'],sure:['Guessing','Likely','Certain'],
  questions:['Where will the parcel land?','Does braking change the drop?','Can you meet a moving boat?'],
  prompts:['The plane keeps flying at the same speed. Place your flag where the parcel will touch the water.',
    'At release, the plane starts slowing by 4 m/s every second. Move the flag to predict where the parcel lands.',
    'Set the plane’s release point. The boat starts moving when you let go. Land within 2 m of its centre.'],
  data:['Plane speed','Height','Boat starts at','At release'], units:['m/s','m','m'],
  label:['Your landing prediction','Your release point'],left:'Move one metre left',right:'Move one metre right',
  instruction:['Drag the flag or tap the scene. The ruler shows metres from release.','Drag the plane or tap the scene. The ruler shows metres from the shore marker.'],
  camera:'Switch views and scrub time. Each dot marks one second.',
  translating:'Plane view · the ruler still marks shore positions',play:'Play',pause:'Pause',replay:'Replay',rate:'Change playback speed',
  next:['Brake test','Rescue run','New rescue'],close:'Close',start:'Start exploring',
  explain:'Check your reasoning',correct:'That explains it.',revise:'Look again.',
  claims:[
    ['Gravity removes the parcel’s forward speed.','It keeps the horizontal speed it had when released.','The plane pulls the parcel along after release.'],
    ['Only the plane feels the braking force.','The parcel and the plane have to slow down together.','The parcel gains forward speed because it falls.'],
    ['Aim for the boat’s starting position.','Line up above the boat and release immediately.','Let the parcel and boat travel for the same fall time.']
  ],
  rationale:[
    'Gravity acts down. With no drag, the parcel needs no forward push to keep moving. In the plane view it falls straight down because the two horizontal speeds match.',
    'A speed change needs a force. The plane slows, but no horizontal force acts on the released parcel. Their gap grows by 2t² metres in this experiment.',
    'First find the time to fall. Predict where the boat will be at that time, then subtract the distance the parcel covers during the same interval.'
  ],
  feedback:{
    hit:'Within 2 m. Check the explanation below to distinguish a good model from a lucky guess.',
    vertical:'That is where the parcel started. Releasing it removes the support under it, but it does not erase the forward speed it already has.',
    tied:'You found the plane’s final position. The brakes act on the plane. The parcel is already free, so it travels another 18 m beyond the plane.',
    backwards:'Falling does not reverse horizontal motion. The parcel travels right from the moment it leaves the plane.',
    short:'Your flag is short. Try following the one-second dots. The parcel covers the same horizontal distance on every beat.',
    long:'Your flag is too far ahead. Gravity adds downward speed every second, while horizontal speed stays constant.',
    stillBoat:'You aimed for the boat’s starting position. Account for the distance the boat travels while the parcel is in the air.',
    undershoot:'The parcel landed left of the boat. Move the release point to the right by the size of the miss.',
    overshoot:'The parcel landed right of the boat. Move the release point to the left by the size of the miss.'
  },
  gap:'ahead of the plane',same:'level with the plane horizontally',fall:'Fall time',travel:'Parcel travel',planeDist:'Plane travel',
  finalBoat:'Boat at impact',target:'Ideal release',mark:'Marked',actual:'Actual',offset:'Error',exact:'Exact',short:'left',long:'right',hit:'On target',
  observed:'Touchdown',at:'at',under:'The parcel lands directly below the plane.',brake:'The parcel lands 18 m ahead of the plane.',
  retryNote:'Your first prediction is saved in Lab notes.', record:'Saved on this device',temp:'Saved for this tab only',
  none:'Make a drop to start a record. Your first prediction stays visible when you retry.',
  export:'Save CSV',print:'Print',clear:'Clear notes',confirm:'Clear all my attempts',cancel:'Keep them',
  wrong:'Revisit',rightReason:'Explained',notYet:'Not answered',first:'First try',count:'Attempt',
  noData:'Notes stay in this browser. Download a copy before clearing site data.',
  statement:'The values in the ruler and notes are shore coordinates, even when the camera follows the plane.',
  guideText:`<h3>One parcel, two observers</h3>
   <ol><li><b>Predict.</b> Use the flag, the slider or its arrow keys. You can put the flag at zero. Choose a confidence level before the drop if you like.</li>
   <li><b>Observe.</b> Switch between shore and plane. Pause or drag the clock. Each dot is one second apart. The ruler stays fixed to the shore.</li>
   <li><b>Explain.</b> Pick a reason below the replay. Try braking. Then lead a moving boat in six rescue scenarios.</li></ol>
   <h3>The model</h3>
   <p>At release the parcel has the plane’s horizontal speed v and zero vertical speed. Air drag is neglected. Gravity is rounded to 10 m/s² for mental arithmetic. After t seconds, the parcel is at x₀ + vt and its height is h − 5t². The clock stops at water level.</p>
   <p>In Brake the plane travels vt − 2t². In Rescue the boat moves at constant signed speed u, starting at b. Release at b + (u − v)t to meet it. Left is negative. The drawings are schematic, with separate scales for distance and height. The boat target is its waterline centre.</p>
   <h3>For teachers</h3><p>Ask for a prediction first. Compare a confident miss with the first reasoning choice. For a transfer check, try a rescue with a left-moving boat, then export the anonymous session. The ±2 m window is for placement, not a grade. This tool has not been evaluated in a classroom.</p>
   <p>Background reading · <a href="https://pubmed.ncbi.nlm.nih.gov/6227681/" target="_blank" rel="noopener noreferrer">McCloskey, Washburn &amp; Felch (1983)</a> and <a href="https://openstax.org/books/college-physics/pages/3-4-projectile-motion" target="_blank" rel="noopener noreferrer">OpenStax College Physics 3.4</a>.</p>`
 },
 zh:{
  before:'选择理由',commit:'投放前的理由',rethink:'修改预测',
  beforeHint:'选出最符合你预测的理由。投放后可以修改解释，导出的 CSV 会保留两次选择。',
  classGuide:'<h3>先预测，再验证</h3><p>在画面上或用滑块设定距离，记录自己有多确定，再选一个理由。落水时会保存第一次选择。回放后可以切换视角、修改解释。</p><p>飞机向右飞，标尺为岸边坐标。忽略空气阻力，取重力加速度为 10 m/s²。落水后重新打开本指南可查看公式。</p>',
  guide:'实验指南',notes:'实验记录',confidence:'你有多确定？',release:'投放包裹',time:'回放时间',retry:'再试一次',
  shore:'岸边',plane:'飞机',model:'忽略空气阻力 · g ≈ 10 m/s² · 横纵轴比例不同',
  zero:'释放点',pin:'预测',flag:'预测',launch:'投放',landed:'落点',
  levels:['匀速飞行','飞机减速','海上救援'],sure:['猜的','有把握','很确定'],
  questions:['包裹会落在哪里？','飞机减速，包裹也会减速吗？','能让包裹落在移动的船上吗？'],
  prompts:['飞机保持匀速。请把小旗放到你认为包裹会落水的位置。','松开包裹时，飞机开始每秒减速 4 米/秒。请重新预测落点。','设置飞机投放包裹的位置。放手瞬间船开始移动，落点距船中心 2 米以内即成功。'],
  data:['飞机速度','投放高度','船的起点','初始速度'],units:['m/s','m','m'],
  label:['预测落点','选择投放点'],left:'向左一米',right:'向右一米',
  instruction:['拖动小旗或轻点画面。标尺表示与释放点的水平距离，单位为米。','拖动飞机或轻点画面。标尺表示岸边坐标，单位为米。'],
  camera:'切换视角或拖动时间轴。每个圆点代表一秒。',
  translating:'飞机视角 · 标尺仍标注岸边坐标',play:'播放',pause:'暂停',replay:'重播',rate:'切换速度',next:['飞机减速','海上救援','换一道题'],close:'关闭',start:'开始探索',
  explain:'检验你的推理',correct:'解释正确。',revise:'再想一想。',
  claims:[
    ['重力让包裹失去了向前的速度。','包裹保留了放手时的水平速度。','松手后，飞机仍在向前拉着包裹。'],
    ['只有飞机受到了使它减速的力。','飞机和包裹必须一起减速。','包裹下落时会增加水平速度。'],
    ['瞄准船出发时的位置。','等飞机到了船的正上方再投放。','在同一段下落时间里，同时计算包裹和船的运动。']
  ],
  rationale:[
    '重力竖直向下。忽略空气阻力时，包裹无需推力就能保持水平速度。飞机和包裹的水平速度相同，所以从飞机上看，包裹竖直下落。',
    '速度变化需要力。飞机减速了，离开飞机的包裹没有受到水平力。这次实验中，两者在第 t 秒的水平间距为 2t² 米。',
    '先求下落时间。预测这段时间后船的位置，再减去包裹在同一时间里的水平位移。'
  ],
  feedback:{
    hit:'误差在 2 米以内。再选一个理由，看看自己是否真的理解了规律。',vertical:'你标出了起点。放手只撤掉了支撑力，包裹原本就有的水平速度还在。',
    tied:'你找到了飞机的最终位置。飞机受到减速的力，脱离飞机的包裹仍匀速前进，最后领先 18 米。',backwards:'下落不会让水平运动反向。离开飞机后，包裹继续向右运动。',
    short:'你低估了水平距离。看一秒一个的圆点，包裹每秒向右移动的距离相同。',long:'你高估了水平距离。重力让向下的速度增加，水平速度保持不变。',
    stillBoat:'你瞄准了船的起点。还要考虑包裹在空中时船前进了多远。',undershoot:'包裹落在船的左边。将投放点向右移动相同的距离。',overshoot:'包裹落在船的右边。将投放点向左移动相同的距离。'
  },
  gap:'领先飞机',same:'在飞机正下方',fall:'下落时间',travel:'包裹水平位移',planeDist:'飞机水平位移',
  finalBoat:'船的最终位置',target:'理想投放点',mark:'预测',actual:'实际值',offset:'误差',exact:'正好',short:'偏左',long:'偏右',hit:'命中',
  observed:'落水时刻',at:'在',under:'包裹落在飞机正下方。',brake:'包裹落在飞机前方 18 米处。',retryNote:'第一次预测已保留在实验记录中。',
  record:'保存在本机',temp:'仅保存在当前标签页',none:'投放一次就会生成记录。重新尝试时，第一次的预测也会保留。',export:'导出 CSV',print:'打印',clear:'清空记录',confirm:'确定清空所有记录',cancel:'保留',
  wrong:'再想想',rightReason:'已解释',notYet:'未作答',first:'初次预测',count:'尝试',
  noData:'记录只保存在本浏览器。清理网站数据前可以先导出一份。',statement:'即使切换到飞机视角，标尺与记录里的数值仍表示相对岸边的位置。',
  guideText:`<h3>一个包裹，两种视角</h3><ol><li><b>先预测。</b>拖动小旗、滑块或按方向键。也可以选零米。投放前可以记录自己有多确定。</li><li><b>再观察。</b>切换岸边与飞机视角，暂停并拖动时间轴。相邻圆点相隔一秒，标尺固定在岸边。</li><li><b>给出理由。</b>在回放下方选出理由，然后试试飞机减速和六道船只救援题。</li></ol>
   <h3>物理模型</h3><p>松手时，包裹水平速度等于飞机速度 v，竖直速度为零。忽略空气阻力，取重力加速度为 10 m/s² 以方便心算。t 秒后包裹的横坐标为 x₀ + vt，高度为 h − 5t²。到达水面时停止计时。</p>
   <p>减速时飞机位移为 vt − 2t²。船从 b 出发，以速度 u 匀速运动。要与它相遇，应在 b + (u − v)t 投放。向左为负。画面为示意图，横纵比例不同。船的水线中心为目标。</p>
   <h3>教师提示</h3><p>请学生先预测，再对比自信却猜错的答案和第一次理由。换一道向左开船的新题看能否迁移。2 米容差只为方便操作。本工具尚未做课堂效果验证。</p>
   <p>延伸阅读 · <a href="https://pubmed.ncbi.nlm.nih.gov/6227681/" target="_blank" rel="noopener noreferrer">McCloskey 等（1983）</a> 与 <a href="https://openstax.org/books/college-physics/pages/3-4-projectile-motion" target="_blank" rel="noopener noreferrer">OpenStax 大学物理 3.4</a>。</p>`
 }
};
