// src/features/reports/ReportSummary.tsx
import type { IEmotionSummary } from '../../types';

interface Props { data: IEmotionSummary[] }

const ReportSummary: React.FC<Props> = ({ data }) => {
  if (data.length === 0) return null;

  const mostFelt = data.reduce((prev, current) => (prev.count > current.count) ? prev : current);
  
  return (
    <div style={{ padding: '20px', textAlign: 'center', lineHeight: 1.8 }}>
      <p>这段时间里，**「{mostFelt.emotion}」** 是你最常记录的情绪。</p>
      <p>认识并接纳每一种情绪，都是成长的一部分。为你鼓掌！</p>
    </div>
  );
};
export default ReportSummary;