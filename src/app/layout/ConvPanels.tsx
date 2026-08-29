/**
 * ConvPanels — content for the 轨迹 (trace) and 上下文 (context) conversation
 * tabs, mirroring the reference `.lc-root` context panel and a static trace
 * (steps + tool calls) layout.
 */

/* ── 轨迹 (trace): steps / tool-call timeline ── */
const TRACE_STEPS = [
  { n: 1, title: '读取项目文件结构', status: 'done', dur: '0.8s', tools: ['list_directory'] },
  { n: 2, title: '分析目标文件', status: 'done', dur: '1.2s', tools: ['read_file'] },
  { n: 3, title: '定位瓶颈并修改', status: 'done', dur: '2.1s', tools: ['apply_patch'] },
  { n: 4, title: '运行测试验证', status: 'done', dur: '1.5s', tools: ['run_command'] },
]

export function TracePanel() {
  return (
    <div className="dsh-trace">
      <div className="dsh-card-title">
        <span className="dsh-card-title-text">轨迹</span>
        <span className="dsh-card-sub">本次会话的步骤与工具调用</span>
      </div>
      <div className="dsh-trace-steps">
        {TRACE_STEPS.map(s => (
          <div key={s.n} className="dsh-trace-step">
            <span className="dsh-trace-step-n">{s.n}</span>
            <div className="dsh-trace-step-body">
              <div className="dsh-trace-step-head">
                <span className="dsh-trace-step-title">{s.title}</span>
                <span className="dsh-trace-step-status">✓</span>
              </div>
              <div className="dsh-trace-step-meta">
                <span className="dsh-trace-step-dur">{s.dur}</span>
                <span className="dsh-trace-step-tools">{s.tools.join(', ')}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ── 上下文 (context): replicate `.lc-root` cards ── */
const CTX_STATS = [
  ['轮次', '1'], ['步数', '3'], ['注入', '2'], ['压缩', '0'],
  ['剪枝', '0'], ['工具调用', '2'], ['图片', '0'], ['缓存命中', '66.54%'],
]

const CTX_LEGEND = [
  { label: '系统提示词', color: '#6366f1', num: '≈2.4k', pct: '16%' },
  { label: '工具定义', color: '#f59e0b', num: '≈8.7k', pct: '57%' },
  { label: '用户消息', color: '#22c55e', num: '≈36', pct: '0%' },
  { label: '注入内容', color: '#a855f7', num: '≈3.8k', pct: '25%' },
  { label: '助手消息', color: '#3b82f6', num: '≈222', pct: '1%' },
  { label: '工具结果', color: '#14b8a6', num: '≈45', pct: '0%' },
]

const CTX_EVENTS = [
  { kind: '注入', label: '目录更新 · skill-catalog', at: '第 1 轮 · 第 1 步', tok: '+3.6k', time: '03:50:27' },
  { kind: '注入', label: '状态快照 · @deepseek-ai/dsh-system-prompt', at: '第 1 轮 · 第 1 步', tok: '+126', time: '03:50:27' },
]

export function ContextPanel() {
  return (
    <div className="lc-root">
      <div className="lc-cols lc-head">
        <div className="lc-card lc-col lc-col-stats">
          <div className="lc-card-title">
            <span className="lc-card-title-text">上下文统计</span>
            <span className="lc-card-sub">当前上下文存在和包含的内容</span>
          </div>
          <div className="lc-stats">
            {CTX_STATS.map(([label, value]) => (
              <div key={label} className="lc-stat">
                <span className="lc-stat-label">{label}</span>
                <b className="lc-stat-value">{value}</b>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="lc-cols">
        <div className="lc-col">
          <div className="lc-card">
            <div className="lc-card-title">
              <span className="lc-card-title-text">当前上下文</span>
              <span className="lc-card-sub">deepseek-v4-flash · deepseek-official</span>
            </div>
            <div className="lc-overview-num">
              <b>16.6k</b><span> / 1.0M tokens</span>
              <span className="lc-overview-pct"><b>2%</b>上下文已用</span>
            </div>
            <div className="lc-stacked-wrap">
              <div className="lc-stacked" style={{ height: 16 }}>
                {CTX_LEGEND.map(l => (
                  <div key={l.label} className="lc-stacked-seg" style={{ width: l.pct, background: l.color }} />
                ))}
                <div className="lc-stacked-free" style={{ width: '98%' }} />
              </div>
            </div>
            <div className="lc-legend">
              {CTX_LEGEND.map(l => (
                <span key={l.label} className="lc-chip" title="占已用上下文">
                  <i style={{ background: l.color }} />
                  <span className="lc-chip-label">{l.label}</span>
                  <span className="lc-chip-nums">{l.num}<em>{l.pct}</em></span>
                </span>
              ))}
            </div>
          </div>

          <div className="lc-card">
            <div className="lc-card-title">
              <span className="lc-card-title-text">上下文事件</span>
            </div>
            <div className="lc-events">
              {CTX_EVENTS.map((ev, i) => (
                <div key={i} className="lc-event">
                  <span className="lc-kind lc-kind-inject">{ev.kind}</span>
                  <span className="lc-event-label">{ev.label}</span>
                  <span className="lc-event-at">{ev.at}</span>
                  <span className="lc-event-tokens lc-up">{ev.tok}</span>
                  <span className="lc-event-time">{ev.time}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lc-card">
            <div className="lc-card-title">
              <span className="lc-card-title-text">文件活动</span>
              <span className="lc-card-sub">截至最新 · 跟随趋势图的选择</span>
            </div>
            <div className="lc-empty">该范围内没有文件读取、写入或搜索操作</div>
          </div>
        </div>
      </div>
    </div>
  )
}