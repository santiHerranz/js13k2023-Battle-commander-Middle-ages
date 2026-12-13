'use strict';
// Minimal stand-in for `logalot`: ect-bin's install script only logs with it.
const log = level => (...args) => console[level === 'success' ? 'log' : level](`[ect-bin] ${level}:`, ...args);

module.exports = {
  success: log('success'),
  info: log('info'),
  warn: log('warn'),
  error: log('error'),
};
