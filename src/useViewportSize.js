import { useState } from "react";
import { useWindowEvent } from "./useWindowEvent";

export function useViewportSize() {
  const [viewPort, setViewPort] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  const resize = (e) => {
    setViewPort((prev) => ({
      ...prev,
      width: e.srcElement.innerWidth,
      height: e.srcElement.innerHeight,
    }));
  };
  useWindowEvent("resize", resize);
  return { ...viewPort };
}
