import React from "react";

/**
 * Iconos simples en SVG inline para evitar dependencias.
 * Mantenerlos minimalistas mejora performance y consistencia visual.
 */

export function IconGear({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 8.8a3.2 3.2 0 1 0 0 6.4a3.2 3.2 0 0 0 0-6.4Zm9.2 3.2c0-.5 0-1-.1-1.4l-2.1-.7a7.9 7.9 0 0 0-.8-1.9l1-2a10.2 10.2 0 0 0-2-2l-2 1a7.9 7.9 0 0 0-1.9-.8l-.7-2.1A12.6 12.6 0 0 0 12 2.8c-.5 0-1 0-1.4.1l-.7 2.1a7.9 7.9 0 0 0-1.9.8l-2-1a10.2 10.2 0 0 0-2 2l1 2a7.9 7.9 0 0 0-.8 1.9l-2.1.7A12.6 12.6 0 0 0 2.8 12c0 .5 0 1 .1 1.4l2.1.7c.2.7.5 1.3.8 1.9l-1 2c.6.8 1.3 1.5 2 2l2-1c.6.3 1.2.6 1.9.8l.7 2.1c.5.1 1 .1 1.4.1c.5 0 1 0 1.4-.1l.7-2.1c.7-.2 1.3-.5 1.9-.8l2 1c.8-.6 1.5-1.3 2-2l-1-2c.3-.6.6-1.2.8-1.9l2.1-.7c.1-.4.1-.9.1-1.4Z"
      />
    </svg>
  );
}

export function IconWrench({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M21.3 6.2a6.5 6.5 0 0 1-8.7 7.6l-6.6 6.6a1.6 1.6 0 0 1-2.2 0l-.2-.2a1.6 1.6 0 0 1 0-2.2l6.6-6.6A6.5 6.5 0 0 1 17.8 2.7l-3.2 3.2l2.1 2.1l3.2-3.2c.6.4 1.1.9 1.4 1.4Z"
      />
    </svg>
  );
}

export function IconBolt({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M13 2L3 14h7l-1 8l12-14h-7l-1-6Z"
      />
    </svg>
  );
}

export function IconCheck({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M9.2 16.6L4.9 12.3l1.4-1.4l2.9 2.9l8.5-8.5l1.4 1.4l-9.9 9.9Z"
      />
    </svg>
  );
}

export function IconChat({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M4 4h16v11H7.5L4 18.5V4Zm2 2v8.7L6.7 14H18V6H6Z"
      />
    </svg>
  );
}
