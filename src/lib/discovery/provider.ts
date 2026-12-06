import type { Creator, DataSource, Platform } from './types';

/**
 * Provider adapter interface.
 *
 * Every candidate source — the Meta Creator Marketplace (where the account and
 * app hold the required access), an approved data provider, a creator-authorised
 * connection, creator self-registration, or manual research — implements this
 * shape. The discovery engine never talks to a source directly.
 *
 * Nothing in this file performs network calls by design: an adapter that has not
 * been given credentials and contractual permission returns `status: 'not_configured'`
 * rather than pretending to work.
 */

export type ProviderCapability =
  | 'discovery'
  | 'profile'
  | 'metrics'
  | 'content'
  | 'audience'
  | 'contact'
  | 'rates';

export type ProviderStatus = 'not_configured' | 'ready' | 'degraded' | 'disabled';

export type ProviderRequest = {
  platform: Platform;
  country: string;
  keywords: string[];
  hashtags: string[];
  followerRange: { min: number; max: number };
  lookbackDays: number;
  limit: number;
  cursor?: string;
};

export type ProviderResponse = {
  creators: Creator[];
  nextCursor: string | null;
  /** Which capabilities this response actually exercised. */
  capabilities: ProviderCapability[];
  /** Any records dropped for a documented reason (duplicates, eligibility). */
  rejected: { ref: string; reason: string }[];
};

export interface CreatorProvider {
  readonly id: string;
  readonly label: string;
  readonly source: DataSource;
  readonly capabilities: ProviderCapability[];
  /** Credentials and permissions the adapter needs before it can run. */
  readonly requirements: string[];
  status(): ProviderStatus;
  search(request: ProviderRequest): Promise<ProviderResponse>;
}

/** Raised when an adapter is asked to run without its access requirements met. */
export class ProviderNotConfiguredError extends Error {
  constructor(readonly providerId: string, readonly requirements: string[]) {
    super(
      `Provider "${providerId}" is not configured. Required before use: ${requirements.join('; ')}.`
    );
    this.name = 'ProviderNotConfiguredError';
  }
}

/**
 * Base class that enforces the honesty rule: an adapter cannot be used until it
 * declares itself ready, and it must name its requirements.
 */
export abstract class BaseProvider implements CreatorProvider {
  abstract readonly id: string;
  abstract readonly label: string;
  abstract readonly source: DataSource;
  abstract readonly capabilities: ProviderCapability[];
  abstract readonly requirements: string[];

  protected abstract isConfigured(): boolean;

  status(): ProviderStatus {
    return this.isConfigured() ? 'ready' : 'not_configured';
  }

  async search(request: ProviderRequest): Promise<ProviderResponse> {
    if (!this.isConfigured()) throw new ProviderNotConfiguredError(this.id, this.requirements);
    return this.run(request);
  }

  protected abstract run(request: ProviderRequest): Promise<ProviderResponse>;
}
