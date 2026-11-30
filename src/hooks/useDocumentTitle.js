import { useEffect } from "react";

// Custom hook: sets the browser tab title
function useDocumentTitle(title) {
  // useEffect: document.title is a side effect outside React
  useEffect(() => {
    document.title = title ? `${title} | Mini Store` : "Mini Store";
  }, [title]);
}

export default useDocumentTitle;
