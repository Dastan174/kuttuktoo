"use client";
import { useEffect } from "react";

const SnowBackground = () => {
  useEffect(() => {
    const container = document.getElementById("snow-container");
    if (!container) return;

    const createSnowflake = () => {
      const snowflake = document.createElement("span");
      snowflake.innerHTML = "❄";
      snowflake.className = "snowflake";

      snowflake.style.left = Math.random() * 100 + "vw";
      snowflake.style.animationDuration = 8 + Math.random() * 8 + "s";
      snowflake.style.fontSize = 10 + Math.random() * 14 + "px";
      snowflake.style.opacity = (0.3 + Math.random() * 0.5).toString();

      container.appendChild(snowflake);

      setTimeout(() => snowflake.remove(), 20000);
    };

    const interval = setInterval(createSnowflake, 600);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <div id="snow-container" />
      <style>{`
        #snow-container {
          position: fixed;
          inset: 0;
          pointer-events: none;
          overflow: hidden;
          z-index: 1;
        }

        .snowflake {
          position: absolute;
          top: -10px;
          color: rgba(255, 255, 255, 0.9);
          user-select: none;
          animation-name: snow-fall;
          animation-timing-function: linear;
          animation-iteration-count: 1;
          filter: drop-shadow(0 0 2px rgba(255,255,255,0.4));
        }

        @keyframes snow-fall {
          from {
            transform: translateY(0);
          }
          to {
            transform: translateY(110vh);
          }
        }
      `}</style>
    </>
  );
};

export default SnowBackground;
