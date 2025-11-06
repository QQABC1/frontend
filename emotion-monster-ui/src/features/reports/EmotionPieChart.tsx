// src/features/reports/EmotionPieChart.tsx
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type{ IEmotionSummary, EmotionType } from '../../types';

// 与 EventCard 保持一致的颜色映射
const emotionColorMap: Record<EmotionType, string> = {
  HAPPY: '#FFD700', SAD: '#DDA0DD', ANGRY: '#FFB3BA', ANXIOUS: '#7FDBCA'
};

interface Props { data: IEmotionSummary[] }

const EmotionPieChart: React.FC<Props> = ({ data }) => {
  const chartData = data.map(item => ({ name: item.emotion, value: item.count }));

  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie data={chartData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>
          {chartData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={emotionColorMap[entry.name as EmotionType]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
};
export default EmotionPieChart;