import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/** Scrolls to the section in the URL hash, or to the top. Also re-runs when the same link is clicked again. */
export default function ScrollManager() {
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
    const target = hash ? document.getElementById(hash.slice(1)) : null;
    if (target) target.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname, hash, key]);
  return null;
}
