type LogLevel = 'debug' | 'info' | 'warn' | 'error';

function log(level: LogLevel, message: string, details?: unknown): void {
  const timestamp = new Date().toISOString();
  const output = `[${timestamp}] [${level.toUpperCase()}] ${message}`;
  if (details === undefined) {
    console[level === 'debug' ? 'log' : level](output);
  } else {
    console[level === 'debug' ? 'log' : level](output, details);
  }
}

export const logger = {
  debug: (message: string, details?: unknown) => log('debug', message, details),
  info: (message: string, details?: unknown) => log('info', message, details),
  warn: (message: string, details?: unknown) => log('warn', message, details),
  error: (message: string, details?: unknown) => log('error', message, details),
};
