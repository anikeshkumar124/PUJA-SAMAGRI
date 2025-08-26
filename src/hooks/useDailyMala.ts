
"use client";

import { useState, useEffect, useCallback } from 'react';

const MALA_COUNT = 108;
const UNDO_TIMEOUT = 5000; // 5 seconds
const LS_KEY = 'dailyJaapHistory';

type JaapHistory = {
  [date: string]: number; // "YYYY-MM-DD": count
};

// Helper to get today's date string in YYYY-MM-DD format
const getTodayDateString = () => {
  const today = new Date();
  return today.toISOString().split('T')[0];
};

export function useDailyMala() {
  const [history, setHistory] = useState<JaapHistory>({});
  const [todayCount, setTodayCount] = useState(0);
  const [lastIncrementTime, setLastIncrementTime] = useState(0);
  const [canUndo, setCanUndo] = useState(false);

  // Load history from local storage on initial render
  useEffect(() => {
    let storedHistory: JaapHistory = {};
    try {
      const item = localStorage.getItem(LS_KEY);
      if (item) {
        storedHistory = JSON.parse(item);
      }
    } catch (error) {
      console.error("Failed to parse Jaap history from localStorage", error);
    }
    setHistory(storedHistory);
    const today = getTodayDateString();
    setTodayCount(storedHistory[today] || 0);
  }, []);

  // Effect to manage the undo timer
  useEffect(() => {
    if (Date.now() - lastIncrementTime < UNDO_TIMEOUT) {
      setCanUndo(true);
      const timer = setTimeout(() => {
        setCanUndo(false);
      }, UNDO_TIMEOUT - (Date.now() - lastIncrementTime));
      return () => clearTimeout(timer);
    } else {
      setCanUndo(false);
    }
  }, [todayCount, lastIncrementTime]);


  const updateCount = (newCount: number) => {
    const today = getTodayDateString();
    setTodayCount(newCount);
    const newHistory = { ...history, [today]: newCount };
    setHistory(newHistory);
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(newHistory));
    } catch (error) {
      console.error("Failed to save Jaap history to localStorage", error);
    }
  };

  const increment = () => {
    const newCount = todayCount + 1;
    updateCount(newCount);
    setLastIncrementTime(Date.now());
  };

  const undo = () => {
    if (canUndo) {
      const newCount = Math.max(0, todayCount - 1);
      updateCount(newCount);
      setLastIncrementTime(0); // Prevent further undos until next increment
    }
  };
  
  const malasCompleted = Math.floor(todayCount / MALA_COUNT);
  const beadsTowardsNextMala = todayCount % MALA_COUNT;
  
  const allTimeStats = Object.entries(history).reduce(
    (acc, [date, count]) => {
      acc.totalJaaps += count;
      return acc;
    },
    { totalJaaps: 0 }
  );

  const sortedHistory = Object.entries(history)
    .map(([date, count]) => ({ date, count }))
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());


  return {
    todayCount,
    malasCompleted,
    beadsTowardsNextMala,
    increment,
    canUndo,
    undo,
    history: sortedHistory,
    totalJaaps: allTimeStats.totalJaaps,
    totalMalas: Math.floor(allTimeStats.totalJaaps / MALA_COUNT),
  };
}
