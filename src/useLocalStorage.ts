import { useState } from "react";

type LocalStorageSetValue = string;
type LocalStorageReturnValue = LocalStorageSetValue | null;

type UseLocalStorage = (key: string) => [
  value: LocalStorageReturnValue,
  {
    setItem: (value: LocalStorageSetValue) => void;
    removeItem: () => void;
  },
];

function getValueStorage(key:string): LocalStorageReturnValue {
  return JSON.stringify(localStorage.getItem(key));
}

export const useLocalStorage: UseLocalStorage = (key:LocalStorageSetValue) => {
  const [value, setValue] = useState<LocalStorageReturnValue>(() => getValueStorage(key));

  const setItem = (newValue: LocalStorageSetValue) => {
    localStorage.setItem(key, JSON.stringify(newValue));
    setValue(newValue);
  };
  const removeItem = () => {
    localStorage.removeItem(key);
    setValue(getValueStorage(key));
  };

  return [value, { setItem, removeItem }];
}
