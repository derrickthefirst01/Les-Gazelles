const KEY = 'lg_visitor_token';
export const getVisitorToken = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
export const saveVisitorToken = (token) => { try { localStorage.setItem(KEY, token); } catch {} };
export const clearVisitorToken = () => { try { localStorage.removeItem(KEY); } catch {} };
