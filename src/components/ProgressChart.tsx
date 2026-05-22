import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceDot,
} from 'recharts'
import type { ProgressPoint } from '../types'

interface ProgressChartProps {
  data: ProgressPoint[]
  metric: 'weight' | 'reps' | 'volume'
}

function formatDate(dateStr: string) {
  const d = new Date(dateStr + 'T00:00:00')
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

function formatValue(val: number, metric: ProgressChartProps['metric']) {
  if (metric === 'weight') return `${val} lb`
  if (metric === 'reps') return `${val} reps`
  return `${val.toFixed(0)} vol`
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function CustomTooltip({ active, payload, metric }: any) {
  if (!active || !payload?.length) return null
  const point = payload[0]?.payload as ProgressPoint
  const val = payload[0]?.value as number

  return (
    <div className="bg-surface-2 border border-border-strong rounded-lg px-3 py-2.5 shadow-xl">
      <p className="text-2xs text-secondary font-display uppercase tracking-wide mb-0.5">
        {formatDate(point.date)}
      </p>
      <p className="text-base font-display font-bold text-primary">
        {formatValue(val, metric)}
      </p>
      {point.isPR && (
        <p className="text-2xs font-display font-semibold text-accent tracking-wide mt-0.5">
          Personal Record
        </p>
      )}
    </div>
  )
}

export function ProgressChart({ data, metric }: ProgressChartProps) {
  if (data.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-40 gap-2">
        <div className="w-8 h-8 rounded-full border-2 border-dashed border-muted flex items-center justify-center">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="text-muted">
            <path d="M7 3v4l2.5 2.5" />
            <circle cx="7" cy="7" r="6" />
          </svg>
        </div>
        <p className="text-sm text-muted font-body text-center">
          No data yet. Log some sets to see progress.
        </p>
      </div>
    )
  }

  const getValue = (p: ProgressPoint) => {
    if (metric === 'weight') return p.maxWeight ?? 0
    if (metric === 'reps') return p.maxReps
    return p.totalVolume
  }

  const chartData = data.map((p) => ({ ...p, value: getValue(p) }))
  const prPoints = chartData.filter((p) => p.isPR)
  const latestPoint = chartData.length > 0 ? chartData[chartData.length - 1] : null

  const allValues = chartData.map((d) => d.value)
  const minVal = Math.min(...allValues)
  const maxVal = Math.max(...allValues)
  const padding = (maxVal - minVal) * 0.15 || 5
  const domainMin = Math.max(0, minVal - padding)
  const domainMax = maxVal + padding

  const currentPR = Math.max(...allValues)

  return (
    <div className="space-y-3">
      {/* PR callout */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-2xs text-secondary font-display uppercase tracking-wide">
            {metric === 'weight' ? 'Best weight' : metric === 'reps' ? 'Best reps' : 'Best volume'}
          </p>
          <p className="text-2xl font-display font-bold text-gradient leading-none mt-0.5">
            {metric === 'weight'
              ? `${currentPR} lb`
              : metric === 'reps'
              ? `${currentPR} reps`
              : `${currentPR.toFixed(0)}`}
          </p>
        </div>
        <div className="flex items-center gap-1.5 bg-accent-dim border border-accent/25 rounded-full px-3 py-1.5 pr-pulse">
          <span className="w-1.5 h-1.5 rounded-full bg-accent" />
          <span className="text-xs font-display font-semibold text-accent tracking-wide">
            Current PR
          </span>
        </div>
      </div>

      {/* Chart */}
      <div className="h-44">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 8, right: 8, bottom: 0, left: -16 }}>
            <defs>
              <linearGradient id="accentGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FF2D78" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#FF2D78" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis
              dataKey="date"
              tickFormatter={formatDate}
              tick={{ fill: '#808080', fontSize: 10, fontFamily: 'Syne, sans-serif' }}
              tickLine={false}
              axisLine={false}
              interval="preserveStartEnd"
            />
            <YAxis
              domain={[domainMin, domainMax]}
              tick={{ fill: '#808080', fontSize: 10, fontFamily: 'Syne, sans-serif' }}
              tickLine={false}
              axisLine={false}
              tickCount={4}
              tickFormatter={(v) => (metric === 'weight' ? `${v}` : `${v}`)}
            />
            <Tooltip content={<CustomTooltip metric={metric} />} />
            <Area
              type="monotone"
              dataKey="value"
              stroke="#FF2D78"
              strokeWidth={2}
              fill="url(#accentGrad)"
              dot={(props) => {
                const { cx, cy, payload } = props
                const isLatest = latestPoint && payload.date === latestPoint.date
                return (
                  <circle
                    cx={cx}
                    cy={cy}
                    r={isLatest ? 5 : 3}
                    fill={isLatest ? '#FFFFFF' : '#FF2D78'}
                    stroke={isLatest ? '#FF2D78' : 'none'}
                    strokeWidth={isLatest ? 2 : 0}
                  />
                )
              }}
              activeDot={{ fill: '#FF2D78', r: 6, strokeWidth: 0 }}
            />
            {/* PR markers */}
            {prPoints.map((p, i) => (
              <ReferenceDot
                key={i}
                x={p.date}
                y={p.value}
                r={6}
                fill="#FF2D78"
                stroke="#0C0C0C"
                strokeWidth={2}
              />
            ))}
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Session count */}
      <p className="text-2xs text-muted font-body text-right">
        {data.length} session{data.length !== 1 ? 's' : ''} logged
      </p>
    </div>
  )
}
