import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { describe, expect, it } from 'vitest';

const source = readFileSync('public/creditcardplanner/analytics.js', 'utf8');

function initialize(measurementId: string | null) {
  const appended: Record<string, unknown>[] = [];
  const window = {
    location: { origin: 'https://vybemoney.co.in', pathname: '/creditcardplanner/', search: '?income=100000', hash: '#private' },
    dataLayer: [] as unknown[],
  };
  const document = {
    currentScript: { getAttribute: () => measurementId },
    referrer: 'https://vybemoney.co.in/plan?income=100000#private',
    createElement: () => ({}),
    head: { appendChild: (script: Record<string, unknown>) => appended.push(script) },
  };
  const context = { window, document, URL };
  runInNewContext(source, context);
  return { context, window, appended };
}

describe('standalone planner Google Analytics', () => {
  it('initializes the connected Measurement ID exactly once', () => {
    const result = initialize('G-544148577');
    runInNewContext(source, result.context);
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

  it('does not start tracking without a valid Measurement ID', () => {
    expect(initialize(null).appended).toHaveLength(0);
    expect(initialize('invalid').window.dataLayer).toHaveLength(0);
  });
});