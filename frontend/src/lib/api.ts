/**
 * Single source of truth for the backend base URL.
 *
 * - Local dev:   set NEXT_PUBLIC_API_URL=http://localhost:5000 in frontend/.env.local
 * - Production:  set NEXT_PUBLIC_API_URL in Vercel (falls back to the live Render API if unset)
 */
const resolveApiUrl = (): string => {
  if (process.env.NEXT_PUBLIC_API_URL) {
    return process.env.NEXT_PUBLIC_API_URL.replace(/\/+$/, '');
  }
  if (typeof window !== 'undefined') {
    const host = window.location.hostname;
    if (host !== 'localhost' && host !== '127.0.0.1') {
      return 'https://csx-backend.onrender.com';
    }
  }
  return 'http://localhost:5000';
};

export const API_URL = resolveApiUrl();

/** Helper to parse a cookie value */
function getCookie(name: string): string | null {
  if (typeof document === 'undefined') return null;
  const match = document.cookie.match(new RegExp('(^|;\\s*)(' + name + ')=([^;]*)'));
  return match ? decodeURIComponent(match[3]) : null;
}

/** 
 * Reads stored session token with multi-tier vault recovery.
 * Survives window close, browser restart, and system reboots.
 */
export const getToken = (): string | null => {
  if (typeof window === 'undefined') return null;
  let token = localStorage.getItem('matrix_token');
  if (!token) {
    // Restore from persistent admin backup vault
    token = localStorage.getItem('matrix_admin_vault') || getCookie('matrix_admin_vault');
    if (token) {
      localStorage.setItem('matrix_token', token);
      localStorage.setItem('userRole', 'admin');
    }
  }
  return token;
};

/** Permanently preserves administrator session across window closes & reboots */
export const persistAdminSession = (token: string) => {
  if (typeof window === 'undefined') return;
  localStorage.setItem('matrix_token', token);
  localStorage.setItem('userRole', 'admin');
  localStorage.setItem('matrix_admin_vault', token);
  // Multi-tier redundancy: 10-year persistent cookie
  document.cookie = `matrix_admin_vault=${encodeURIComponent(token)}; path=/; max-age=315360000; SameSite=Lax`;
};

/** Checks if a critical high-priority operation is active (Lockdown, DB Hold) */
export const isCriticalSecurityActive = async (): Promise<{ active: boolean; reason?: string }> => {
  try {
    const res = await fetch(`${API_URL}/api/security/status`);
    if (res.ok) {
      const { data } = await res.json();
      if (data?.lockdown) {
        return { 
          active: true, 
          reason: 'DEFCON 1 SYSTEM LOCKDOWN IS CURRENTLY ENGAGED.\nPublic access is sealed.' 
        };
      }
      if (data?.dbHeld) {
        return { 
          active: true, 
          reason: 'DATABASE CIRCUIT BREAKER IS CURRENTLY ACTIVE.\nDatabase transactions are frozen.' 
        };
      }
    }
  } catch {}
  return { active: false };
};

/** 
 * Enforces security protocol: Prevents admin from logging out or abandoning 
 * the terminal during critical high-priority operations.
 */
export const handleSafeAdminLogout = async (onSuccess: () => void): Promise<boolean> => {
  const role = typeof window !== 'undefined' ? localStorage.getItem('userRole') : null;
  
  if (role === 'admin') {
    const check = await isCriticalSecurityActive();
    if (check.active) {
      alert(
        `🚨 PROTOCOL DISCONNECT REJECTED — COMMAND ABANDONMENT PROHIBITED:\n\n${check.reason}\n\nSecurity Directive: An Administrator cannot log out while the platform is operating under an emergency defense protocol.\n\nYou MUST disarm the protocol in Cyber Defense before terminating your session.`
      );
      return false;
    }
  }

  if (!confirm('TERMINATE SESSION:\n\nAre you sure you want to disconnect and log out of the console?')) {
    return false;
  }

  if (typeof window !== 'undefined') {
    localStorage.removeItem('matrix_token');
    localStorage.removeItem('userRole');
    localStorage.removeItem('matrix_admin_vault');
    document.cookie = 'matrix_admin_vault=; path=/; max-age=0';
    // Broadcast session teardown so protocol caches & guards reset cleanly
    window.dispatchEvent(new Event('matrix_auth_changed'));
  }
  
  onSuccess();
  return true;
};

/** Builds an Authorization header object when a token exists. */
export const authHeaders = (token: string | null = getToken()): Record<string, string> =>
  token ? { Authorization: `Bearer ${token}` } : {};

/**
 * Resilient fetch wrapper engineered for cloud cold-starts (Render free-tier wakeups)
 * and transient edge network drops.
 *
 * - Retries ONLY on network failures, timeouts, or transient 502/504/503-without-DB-hold.
 * - Never retries genuine 4xx (400/401/403/404/409/423) responses so auth & security blocks stay instant.
 */
export async function fetchWithRetry(
  input: string,
  init: RequestInit = {},
  options: { retries?: number; timeoutMs?: number } = {}
): Promise<Response> {
  const maxRetries = options.retries ?? 2;
  const timeoutMs = options.timeoutMs ?? 20000;
  let lastError: unknown;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);

    // Respect caller's abort signal if provided
    if (init.signal) {
      if (init.signal.aborted) {
        clearTimeout(timer);
        throw new DOMException('Aborted', 'AbortError');
      }
      init.signal.addEventListener('abort', () => controller.abort(), { once: true });
    }

    try {
      const res = await fetch(input, { ...init, signal: controller.signal });
      clearTimeout(timer);

      // Retry transient proxy/cold-start errors (502, 504, or non-JSON 503 from Render wake-up)
      if ((res.status === 502 || res.status === 504) && attempt < maxRetries) {
        await new Promise(r => setTimeout(r, 1200 * (attempt + 1)));
        continue;
      }
      if (res.status === 503 && attempt < maxRetries) {
        const ct = res.headers.get('content-type') || '';
        // If backend returned JSON (e.g. DB_CONNECTION_HELD), do NOT retry
        if (!ct.includes('application/json')) {
          await new Promise(r => setTimeout(r, 1500 * (attempt + 1)));
          continue;
        }
      }

      return res;
    } catch (err) {
      clearTimeout(timer);
      lastError = err;
      if (init.signal?.aborted || attempt >= maxRetries) {
        throw err;
      }
      await new Promise(r => setTimeout(r, 1200 * (attempt + 1)));
    }
  }

  throw lastError;
}
