// src/pages/ReportPage.tsx
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowLeft } from 'react-icons/fa';
import type { IEmotionSummary } from '../types';
import * as reportApi from '../api/reportApi';
import type { Period } from '../api/reportApi';

import Loader from '../components/Loader';
import EmotionPieChart from '../features/reports/EmotionPieChart';
import ReportSummary from '../features/reports/ReportSummary';
import './ReportPage.css';

const ReportPage = () => {
  const [data, setData] = useState<IEmotionSummary[]>([]);
  const [period, setPeriod] = useState<Period>('weekly');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchReport = async () => {
      setIsLoading(true);
      try {
        const response = await reportApi.getEmotionSummary(period);
        setData(response);
      } catch (error) {
        console.error("Failed to fetch report:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchReport();
  }, [period]); // 当 period 改变时重新获取数据

  return (
    <div className="report-page">
      {/* Header */}
      <div className="report-header">
        <Link to="/timeline" className="back-button">
          <FaArrowLeft />
        </Link>
        <h2>情绪报告</h2>
        <div></div> {/* Spacer for centering */}
      </div>
      
      {/* Period Selector */}
      <div className="period-selector">
        <button onClick={() => setPeriod('weekly')} className={period === 'weekly' ? 'active' : ''}>
          本周
        </button>
        <button onClick={() => setPeriod('monthly')} className={period === 'monthly' ? 'active' : ''}>
          本月
        </button>
      </div>
      
      {/* Content */}
      {isLoading ? (
        <Loader />
      ) : (
        <>
          <EmotionPieChart data={data} />
          <ReportSummary data={data} />
        </>
      )}
    </div>
  );
};

export default ReportPage;