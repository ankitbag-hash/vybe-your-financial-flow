import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { describe, expect, it } from 'vitest';

const source = readFileSync('public/creditcardplanner/analytics.js', 'utf8');

function initialize(measurementId: string | null, search = '?income=100000') {
  const appended: Record<string, unknown>[] = [];
  const listeners: Record<string, (() => void)[]> = {};
  const timers: (() => void)[] = [];
  const window = {
    addEventListener: (type: string, fn: () => void) => { (listeners[type] ||= []).push(fn); },
    location: { origin: 'https://vybemoney.co.in', pathname: '/creditcardplanner/', search, hash: '#private' },
    dataLayer: [] as unknown[],
  };
  const document = {
    readyState: 'loading',
    currentScript: { getAttribute: () => measurementId },
    referrer: 'https://vybemoney.co.in/plan?income=100000#private',
    createElement: () => ({}),
    head: { appendChild: (script: Record<string, unknown>) => appended.push(script) },
  };
  const setTimeout = (fn: () => void) => { timers.push(fn); return timers.length; };
  const context = { window, document, URL, URLSearchParams, setTimeout };
  runInNewContext(source, context);
  // the page finishes loading, then the deferred tag loads
  const finishLoading = () => { (listeners['load'] || []).splice(0).forEach((fn) => fn()); timers.splice(0).forEach((fn) => fn()); };
  return { context, window, appended, finishLoading };
}

describe('standalone planner Google Analytics', () => {
  it('initializes the connected Measurement ID exactly once', () => {
    const result = initialize('G-544148577');
    runInNewContext(source, result.context);
    expect(result.appended).toHaveLength(0); // Google's tag waits until the page has loaded
    result.finishLoading();
    expect(result.appended).toHaveLength(1);
    expect(result.appended[0]?.['src']).toBe('https://www.googletagmanager.com/gtag/js?id=G-544148577');
    const commands = result.window.dataLayer.map((command) => Array.from(command as ArrayLike<unknown>));
    expect(commands.filter((command) => command[0] === 'config')).toHaveLength(1);
  });

  it('does not include query strings, fragments, or financial inputs in tracking configuration', () => {
    const { window } = initialize('G-544148577');
    const commands = window.dataLayer.map((command) => Array.from(command as ArrayLike<unknown>));
    expect(commands.find((command) => command[0] === 'config')?.[2]).toEqual({
      page_location: 'https://vybemoney.co.in/creditcardplanner/',
      page_referrer: 'https://vybemoney.co.in/plan',
      page_title: 'Credit Card Planner · VybeMoney',
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    });
  });

  it('keeps only campaign tags from the address', () => {
    const { window } = initialize('G-544148577', '?utm_source=cheatsheet&utm_medium=share&income=100000&utm_campaign=<x>');
    const commands = window.dataLayer.map((command) => Array.from(command as ArrayLike<unknown>));
    const config = commands.find((command) => command[0] === 'config')?.[2] as Record<string, string>;
    expect(config.page_location).toBe('https://vybemoney.co.in/creditcardplanner/?utm_source=cheatsheet&utm_medium=share');
  });

  it('does not start tracking without a valid Measurement ID', () => {
    const none = initialize(null);
    none.finishLoading();
    expect(none.appended).toHaveLength(0);
    expect(initialize('invalid').window.dataLayer).toHaveLength(0);
  });
});