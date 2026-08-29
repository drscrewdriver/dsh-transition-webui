#!/usr/bin/env node
/**
 * Example plugin — demonstrates how plugins register with dsh-shell.
 * 
 * Each plugin bundle should:
 * 1. Export a default function that receives (ctx, options)
 * 2. Call window.__DASH_PLUGINS__.set('plugin-id', exports)
 * 
 * In development, this is just a demonstration.
 * In production, this would be fetched as a script from /plugins/example/client.js
 */

// Simulated plugin registration (for demo purposes)
if (typeof window !== 'undefined' && window.__DASH_PLUGINS__) {
  window.__DASH_PLUGINS__.set('example-plugin', {
    name: 'example-plugin',
    version: '1.0.0',
    // Plugin hooks would go here
    onMessage: (message) => console.log('[example-plugin] received:', message),
  })
}

export const name = 'example-plugin'
export const version = '1.0.0'

export function examplePlugin(ctx, options = {}) {
  return {
    name: 'example-plugin',
    onMessage(message) {
      console.log('[example-plugin]', message)
    },
  }
}
