function pathFor(name) {
  const common = {
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    fill: "none",
  };

  switch (name) {
    case "shelf":
      return (
        <>
          <rect x="5" y="5" width="6" height="14" rx="2" {...common} />
          <rect x="13" y="7" width="6" height="12" rx="2" {...common} />
          <path d="M3 21h18" {...common} />
        </>
      );
    case "progress":
      return (
        <>
          <path d="M5 18a7 7 0 1 1 14 0" {...common} />
          <path d="M12 12l4-2" {...common} />
          <path d="M12 12v4" {...common} />
        </>
      );
    case "notes":
      return (
        <>
          <rect x="6" y="4" width="12" height="16" rx="3" {...common} />
          <path d="M9 9h6" {...common} />
          <path d="M9 13h6" {...common} />
          <path d="M9 17h4" {...common} />
        </>
      );
    case "journey":
      return (
        <>
          <path d="M5 18c4-8 10-8 14 0" {...common} />
          <path d="M7 10l3-3 3 3" {...common} />
          <path d="M14 8h5v5" {...common} />
        </>
      );
    case "stack":
      return (
        <>
          <path d="M4 8h16" {...common} />
          <path d="M6 12h14" {...common} />
          <path d="M4 16h16" {...common} />
          <path d="M7 20h13" {...common} />
        </>
      );
    case "open-book":
      return (
        <>
          <path d="M4 7a3 3 0 0 1 3-3h5v15H7a3 3 0 0 0-3 3Z" {...common} />
          <path d="M20 7a3 3 0 0 0-3-3h-5v15h5a3 3 0 0 1 3 3Z" {...common} />
        </>
      );
    case "pen-note":
      return (
        <>
          <rect x="5" y="4" width="11" height="16" rx="3" {...common} />
          <path d="M9 9h4" {...common} />
          <path d="M9 13h3" {...common} />
          <path d="m15 16 4-4 2 2-4 4-3 1Z" {...common} />
        </>
      );
    case "bookmark":
      return (
        <>
          <path d="M8 4h8a2 2 0 0 1 2 2v14l-6-4-6 4V6a2 2 0 0 1 2-2Z" {...common} />
        </>
      );
    case "stats":
      return (
        <>
          <path d="M5 19V9" {...common} />
          <path d="M12 19V5" {...common} />
          <path d="M19 19v-7" {...common} />
          <path d="M3 19h18" {...common} />
        </>
      );
    case "sparkle":
      return (
        <>
          <path d="m12 3 1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5Z" {...common} />
          <path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8Z" {...common} />
        </>
      );
    case "message":
      return (
        <>
          <path d="M5 7a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H10l-5 4v-4a3 3 0 0 1-2-3V7Z" {...common} />
        </>
      );
    case "shield":
      return (
        <>
          <path d="M12 3 5 6v5c0 4.5 3 7.6 7 10 4-2.4 7-5.5 7-10V6l-7-3Z" {...common} />
          <path d="m9.5 12 1.7 1.7 3.3-3.7" {...common} />
        </>
      );
    case "download":
      return (
        <>
          <path d="M12 4v10" {...common} />
          <path d="m8 10 4 4 4-4" {...common} />
          <path d="M5 20h14" {...common} />
        </>
      );
    default:
      return <circle cx="12" cy="12" r="7" {...common} />;
  }
}

function LibooIcon({ name, className = "" }) {
  return (
    <span className={`liboo-icon ${className}`.trim()} aria-hidden="true">
      <svg viewBox="0 0 24 24">{pathFor(name)}</svg>
    </span>
  );
}

export default LibooIcon;
