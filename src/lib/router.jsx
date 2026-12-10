import { createContext, useContext, useEffect, useState, useCallback } from 'react';

// A tiny history router: the site has a home page and a handful of project pages.
const RouterContext = createContext({ path: '/', navigate: () => {} });

const normalise = (p) => (p.length > 1 ? p.replace(/\/+$/, '') : p);

export function RouterProvider({ children }) {
  const [path, setPath] = useState(() => normalise(window.location.pathname));

  useEffect(() => {
    const onPop = () => setPath(normalise(window.location.pathname));
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const navigate = useCallback((to) => {
    const url = new URL(to, window.location.origin);
    const next = normalise(url.pathname);
    if (next === normalise(window.location.pathname) && url.hash) {
      document.getElementById(url.hash.slice(1))?.scrollIntoView();
      history.replaceState(null, '', url.pathname + url.hash);
      return;
    }
    history.pushState(null, '', url.pathname + url.hash);
    setPath(next);
    requestAnimationFrame(() => {
      if (url.hash) {
        document.getElementById(url.hash.slice(1))?.scrollIntoView();
      } else {
        window.scrollTo(0, 0);
      }
      // Move focus to the new page's main heading for screen-reader and keyboard users.
      const h = document.querySelector('main h1, main h2');
      if (h) {
        h.setAttribute('tabindex', '-1');
        h.focus({ preventScroll: true });
      }
    });
  }, []);

  return <RouterContext.Provider value={{ path, navigate }}>{children}</RouterContext.Provider>;
}

export const useRouter = () => useContext(RouterContext);

// Internal links: same-origin paths handled by the router; /terminal and /visualizer are separate apps, so they load normally.
export function Link({ to, children, onClick, ...rest }) {
  const { navigate } = useRouter();
  const external = to.startsWith('http') || to.startsWith('mailto:') || to.startsWith('/terminal') || to.startsWith('/visualizer') || /\.\w+$/.test(to);
  const handle = (e) => {
    onClick?.(e);
    if (e.defaultPrevented || external) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(to);
  };
  return (
    <a href={to} onClick={handle} {...rest}>
      {children}
    </a>
  );
}
