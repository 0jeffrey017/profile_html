(async () => {
  if (!window.mermaid) return;

  mermaid.initialize({
    startOnLoad: false,
    theme: 'base',
    themeVariables: {
      fontFamily: '"Noto Sans JP", sans-serif',
      fontSize: '15px',
      primaryColor: '#eeeee7',
      primaryTextColor: '#20221f',
      primaryBorderColor: '#bc431c',
      lineColor: '#bc431c'
    },
    flowchart: { htmlLabels: false, rankSpacing: 28, padding: 10, useMaxWidth: false }
  });

  const flows = {
    map: `model["Model · CurrentMap"] -->|R3 · SubscribeAwait| presenter["MapPresenter"]
      presenter -->|await| view["View · マップを更新"]
      view -->|表示完了後に通知| nav["NavMesh を再構築"]
      nav -->|await| items["アイテム・日輪草・祠と出口"]`,
    state: `queue["FSM · 遷移キュー"] -->|1件取得| exitState["現在の状態 · OnExit"]
      exitState -->|await| factory["次の状態を生成"]
      factory --> enterState["次の状態 · OnEnter"]
      enterState -->|await| done["遷移完了を通知"]
      done -->|次の要求あり| queue`,
    di: `container["VContainer"] -.->|依存性を注入| presenter["Presenter"]
      model["Model"] -->|R3 · 所持金の変更| presenter
      presenter -->|SetMoneyText| view["View · 所持金を表示"]`,
    items: `base["ScriptableObject"] -->|継承| item["ItemSOBase"]
      item -->|UseItem を実装| investment["Investment · 投資"]
      investment -->|結果を記録| flags["GameContext · フラグ"]
      flags -->|参照| game["ゲーム本体 · 倍率を反映"]`,
    jobs: `job["IJobParallelFor · Burst"] --> schedule["Schedule"]
      schedule --> a["Execute(0)"]
      schedule --> b["Execute(1) …"]
      a --> join["JobHandle.Complete"]
      b --> join
      join --> result["計算結果を反映"]`,
    pool: `pool["ObjectPool"] -->|Get| active["有効化・位置を設定"]
      active --> play["ゲーム内で使用"]
      play -->|Release| inactive["無効化"]
      inactive -->|再利用| pool
      inactive -->|上限超過| destroy["破棄"]`
  };

  for (const list of document.querySelectorAll('.engineering-overview, .engineering-flow')) {
    const labels = Array.from(list.children, item => item.lastChild.textContent.trim());
    const id = list.closest('article')?.id || 'overview';
    const direction = id === 'overview' && list.parentElement.clientWidth >= 500 ? 'LR' : 'TD';
    const steps = flows[id] ?? labels.map((label, i) => `n${i}["${label}"]`).join(' --> ');
    try {
      const { svg } = await mermaid.render(`flow-${id}`, `flowchart ${direction}\n${steps}`);
      const diagram = document.createElement('div');
      diagram.className = 'engineering-diagram';
      diagram.setAttribute('role', 'img');
      diagram.setAttribute('aria-label', list.getAttribute('aria-label') + '：' + labels.join(' → '));
      diagram.innerHTML = svg;
      list.replaceWith(diagram);
    } catch (error) {
      console.warn('処理の流れをリストで表示します。', error);
    }
  }
})();
