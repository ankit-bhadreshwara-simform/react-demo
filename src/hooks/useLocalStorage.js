import { useEffect, useState } from "react";

// Custom hook: works like useState but keeps the value in localStorage
function useLocalStorage(key, initialValue) {
  // Lazy initial state: localStorage is read only on the first render
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved !== null ? JSON.parse(saved) : initialValue;
    } catch {
      return initialValue;
    }
  });

  // useEffect: save the value whenever it changes
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}

export default useLocalStorage;
