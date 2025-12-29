import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    // decisive reset to top on pathname change
    if (!hash) {
      window.scrollTo(0, 0);
    } else {
      // Small timeout to ensure element is in DOM if it's a dynamic load
      const scrollTimeout = setTimeout(() => {
        const element = document.getElementById(hash.replace("#", ""));
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 250);
      return () => clearTimeout(scrollTimeout);
    }
  }, [pathname, hash]);

  return null;
}
