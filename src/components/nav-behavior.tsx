'use client';

import { useEffect } from 'react';

export function NavigationBehavior() {
  useEffect(() => {
    function closeMenus(event: MouseEvent) {
      document.querySelectorAll<HTMLDetailsElement>('.nav-popover[open]').forEach((menu) => {
        if (event.target instanceof Node && !menu.contains(event.target)) menu.open = false;
      });
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== 'Escape') return;
      document.querySelectorAll<HTMLDetailsElement>('.nav-popover[open]').forEach((menu) => {
        const restore = menu.contains(document.activeElement);
        menu.open = false;
        if (restore) menu.querySelector('summary')?.focus();
      });
    }
    document.addEventListener('click', closeMenus);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('click', closeMenus);
      document.removeEventListener('keydown', escape);
    };
  }, []);
  return null;
}
