// src/pages/TimelinePage.tsx
import { useState, useEffect, useCallback } from 'react';
import { useInView } from 'react-intersection-observer';
import { Link } from 'react-router-dom';
import { FaChartPie } from 'react-icons/fa';
import type { IEmotionEvent } from '../types';
import * as timelineApi from '../api/timelineApi';

import Loader from '../components/Loader';
import EventCard from '../features/timeline/EventCard';
import './TimelinePage.css';

const TimelinePage = () => {
  const [events, setEvents] = useState<IEmotionEvent[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  // ref for infinite scroll trigger
  const { ref, inView } = useInView({ threshold: 0.5 });

  const loadMoreEvents = useCallback(async () => {
    if (!hasMore) return;
    setIsLoading(true);
    try {
      const response = await timelineApi.getTimelineEvents(page);
      setEvents(prev => [...prev, ...response.content]);
      setPage(prev => prev + 1);
      setHasMore(!response.last); // last 是 Spring Page 的属性
    } catch (error) {
      console.error("Failed to fetch timeline events:", error);
    } finally {
      setIsLoading(false);
    }
  }, [page, hasMore]);

  useEffect(() => {
    if (inView) {
      loadMoreEvents();
    }
  }, [inView, loadMoreEvents]);

  return (
    <div className="timeline-page">
      {/* Header */}
      <div className="timeline-header">
        <div className="timeline-header-content">
          <h1>情绪时间线</h1>
          <p>记录你的情绪旅程</p>
        </div>
        <Link to="/reports" className="reports-link">
          <FaChartPie />
        </Link>
      </div>
      
      <div className="events-list">
        {events.map(event => <EventCard key={event.id} event={event} />)}
        
        {/* Infinite Scroll Trigger and Loader */}
        {hasMore && <div ref={ref}><Loader /></div>}
        
        {!isLoading && !hasMore && events.length === 0 && (
          <p className="empty-state">还没有任何记录哦。</p>
        )}
      </div>
    </div>
  );
};

export default TimelinePage;