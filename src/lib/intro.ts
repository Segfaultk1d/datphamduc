/* Chạy trong <head> trước khi trang hiện, để lần xem sau không bị nháy màn hình đen. */
export const introScript = `try{var s=localStorage.getItem('motion');if(sessionStorage.getItem('tv')||s==='off'||matchMedia('(prefers-reduced-motion:reduce)').matches)document.documentElement.classList.add('no-intro')}catch(e){}`;
