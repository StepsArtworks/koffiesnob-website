"use client";

import { useState, useEffect } from "react";

const STORAGE_KEY = "ks-runclub-loyalty-v1";

interface PunchCardState {
  count: number;
  updatedAt: string;
}

export function usePunchCard() {
  const [count, setCount] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const data: PunchCardState = JSON.parse(stored);
        setCount(data.count);
      } catch (e) {
        console.error("Failed to parse punch card data", e);
      }
    }
    setIsLoaded(true);
  }, []);

  const save = (newCount: number) => {
    const state: PunchCardState = {
      count: newCount,
      updatedAt: new Date().toISOString(),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    setCount(newCount);
  };

  const increment = () => {
    if (count < 10) {
      save(count + 1);
    }
  };

  const decrement = () => {
    if (count > 0) {
      save(count - 1);
    }
  };

  const reset = () => {
    save(0);
  };

  return {
    count,
    increment,
    decrement,
    reset,
    isLoaded,
  };
}
