/**
 * Adapter catalog. Hand-curated from the published @openagentry/* manifests.
 * Mirrors what `agentry capabilities` reports against a workspace listing all
 * 13 packages.
 */

export type AdapterCategory =
  | 'auth'
  | 'db'
  | 'domain'
  | 'email'
  | 'host'
  | 'llm'
  | 'repo'
  | 'storage'
  | 'wiki';

export interface Adapter {
  id: string;
  package: string;
  category: AdapterCategory;
  provider: string;
  blurb: string;
  envVars: string[];
  capabilities: Record<string, string | boolean | number>;
  pattern: 'lazy' | 'eager';
  notes?: string;
}

export const adapters: Adapter[] = [
  {
    id: 'nextauth',
    package: '@openagentry/adapter-auth-nextauth',
    category: 'auth',
    provider: 'NextAuth',
    blurb: 'Session-based auth backed by NextAuth.js. JWT or database strategies; any provider.',
    envVars: ['NEXTAUTH_SECRET'],
    capabilities: { sessionStrategies: 'jwt+database', providers: 'any' },
    pattern: 'eager',
  },
  {
    id: 'neon',
    package: '@openagentry/adapter-db-neon',
    category: 'db',
    provider: 'Neon',
    blurb: 'Serverless Postgres with environment-as-branches. Snapshot via marker.',
    envVars: ['NEON_API_KEY'],
    capabilities: { engine: 'postgres', envBranches: true, snapshot: 'marker' },
    pattern: 'lazy',
  },
  {
    id: 'domain-namecheap',
    package: '@openagentry/adapter-domain-namecheap',
    category: 'domain',
    provider: 'Namecheap',
    blurb: 'Domain registration + DNS records (replace-all semantics) over HTTPS.',
    envVars: ['NAMECHEAP_API_USER', 'NAMECHEAP_API_KEY', 'NAMECHEAP_USERNAME', 'NAMECHEAP_CLIENT_IP'],
    capabilities: {
      dnsRecordTypes: 'A,AAAA,CNAME,TXT,MX,NS,SRV',
      purchase: true,
      transfer: true,
      premiumDomains: 'read-only',
      ipWhitelistRequired: true,
      sandbox: true,
    },
    pattern: 'lazy',
    notes: 'Namecheap requires IP whitelisting on the API key.',
  },
  {
    id: 'email-resend',
    package: '@openagentry/adapter-email-resend',
    category: 'email',
    provider: 'Resend',
    blurb: 'Transactional email via Resend. HTML, attachments, reply-to.',
    envVars: ['RESEND_API_KEY'],
    capabilities: {
      transport: 'https',
      attachments: true,
      html: true,
      replyTo: true,
      cc: false,
      bcc: false,
    },
    pattern: 'lazy',
  },
  {
    id: 'host-cloudflare',
    package: '@openagentry/adapter-host-cloudflare',
    category: 'host',
    provider: 'Cloudflare Pages',
    blurb: 'Deploy + manage projects on Cloudflare Pages. Git-source mode.',
    envVars: ['CLOUDFLARE_API_TOKEN', 'CLOUDFLARE_ACCOUNT_ID'],
    capabilities: {
      deployMode: 'git-source',
      rollbackMode: 'promote',
      logsTail: true,
      stateExport: true,
    },
    pattern: 'lazy',
  },
  {
    id: 'host-vercel',
    package: '@openagentry/adapter-host-vercel',
    category: 'host',
    provider: 'Vercel',
    blurb: 'Deploy + manage projects on Vercel. Git-source mode, env-scope-aware.',
    envVars: ['OA_VERCEL_TOKEN'],
    capabilities: {
      deployMode: 'git-source',
      rollbackMode: 'promote',
      logsTail: true,
      stateExport: true,
      domainAttachVerification: true,
    },
    pattern: 'lazy',
  },
  {
    id: 'llm-aigateway',
    package: '@openagentry/adapter-llm-aigateway',
    category: 'llm',
    provider: 'Vercel AI Gateway',
    blurb: 'Unified gateway for hosted models. Plain "provider/model" strings.',
    envVars: ['AI_GATEWAY_API_KEY'],
    capabilities: { transport: 'https', streaming: true },
    pattern: 'lazy',
  },
  {
    id: 'llm-cli',
    package: '@openagentry/adapter-llm-cli',
    category: 'llm',
    provider: 'Local CLI (claude / codex / gemini)',
    blurb: 'Shells out to a local CLI binary. Operator-flavored — no API key.',
    envVars: ['OA_LLM_CLI', 'OA_LLM_CLI_BIN'],
    capabilities: {
      supportedClis: 'claude,codex,gemini',
      streaming: true,
      operatorOnly: true,
    },
    pattern: 'eager',
    notes: 'No API key needed — uses whatever CLI is on PATH.',
  },
  {
    id: 'llm-openrouter',
    package: '@openagentry/adapter-llm-openrouter',
    category: 'llm',
    provider: 'OpenRouter',
    blurb: 'Hundreds of hosted models behind one OpenAI-compatible API.',
    envVars: ['OPENROUTER_API_KEY'],
    capabilities: { transport: 'https', streaming: true, manyProviders: true },
    pattern: 'lazy',
  },
  {
    id: 'repo-github',
    package: '@openagentry/adapter-repo-github',
    category: 'repo',
    provider: 'GitHub',
    blurb: 'Repository registrar — create, delete, get, derive remote URL.',
    envVars: ['OA_GITHUB_TOKEN', 'OA_GITHUB_ENDPOINT'],
    capabilities: { transport: 'https', enterpriseServer: true },
    pattern: 'lazy',
  },
  {
    id: 'storage-r2',
    package: '@openagentry/adapter-storage-r2',
    category: 'storage',
    provider: 'Cloudflare R2',
    blurb: 'S3-compatible object storage. Public/private buckets.',
    envVars: ['R2_ACCESS_KEY_ID', 'R2_SECRET_ACCESS_KEY', 'R2_ACCOUNT_ID'],
    capabilities: { transport: 's3', publicAccess: true },
    pattern: 'lazy',
  },
  {
    id: 'storage-vercel-blob',
    package: '@openagentry/adapter-storage-vercel-blob',
    category: 'storage',
    provider: 'Vercel Blob',
    blurb: 'Vercel-managed object storage. Public + private support.',
    envVars: ['BLOB_READ_WRITE_TOKEN'],
    capabilities: { transport: 'https', publicAccess: true, privateAccess: true },
    pattern: 'lazy',
  },
  {
    id: 'wiki-fs',
    package: '@openagentry/adapter-wiki-fs',
    category: 'wiki',
    provider: 'Local filesystem',
    blurb: 'Markdown + YAML frontmatter pages. Atomic writes, naive search.',
    envVars: ['OA_WIKI_FS_WORKSPACE', 'OA_WIKI_FS_PROJECT'],
    capabilities: {
      search: 'naive-substring',
      frontmatter: true,
      atomicWrites: true,
    },
    pattern: 'eager',
  },
];

export const adapterCategories: AdapterCategory[] = [
  'host',
  'db',
  'auth',
  'llm',
  'wiki',
  'repo',
  'storage',
  'email',
  'domain',
];

export const reservedCategories = ['kv', 'cron', 'billing', 'push'] as const;

export const categoryDescriptions: Record<AdapterCategory, string> = {
  auth: 'User authentication & session management.',
  db: 'Managed databases. Per-environment branching where supported.',
  domain: 'Domain registration & DNS records.',
  email: 'Transactional email transports.',
  host: 'Application hosting. Deploy, rollback, env, domain attach.',
  llm: 'Language model providers. Generate, stream, list models.',
  repo: 'Source-control registrars. Create, delete, get repository.',
  storage: 'Object storage. Public + private buckets.',
  wiki: 'Knowledge stores. Markdown pages with frontmatter.',
};

export function adaptersByCategory(): Record<AdapterCategory, Adapter[]> {
  const out = {} as Record<AdapterCategory, Adapter[]>;
  for (const cat of adapterCategories) out[cat] = [];
  for (const a of adapters) out[a.category].push(a);
  return out;
}
