/**
 * CRIMIVEX Technology integration configuration readiness.
 *
 * This helper reports presence only. It never returns credential values and
 * does not claim that a configured service is reachable or authenticated.
 */
export type IntegrationService =
  | "crimibase"
  | "crimicel"
  | "crimihub"
  | "crimimail"
  | "crimiflare";

type ServiceConfig = {
  service: IntegrationService;
  required: string[];
  optional?: string[];
};

const SERVICE_CONFIG: ServiceConfig[] = [
  { service: "crimibase", required: ["CRIMIBASE_DATABASE_URL"], optional: ["CRIMIBASE_READONLY_DATABASE_URL"] },
  { service: "crimicel", required: ["CRIMICEL_BASE_URL", "CRIMICEL_SERVICE_TOKEN"] },
  { service: "crimihub", required: ["CRIMIHUB_BASE_URL"] },
  { service: "crimimail", required: ["CRIMIMAIL_API_URL", "CRIMIMAIL_API_KEY"] },
  { service: "crimiflare", required: ["CRIMIFLARE_SHARED_SECRET"] },
];

export type IntegrationReadiness = {
  service: IntegrationService;
  configured: boolean;
  missing: string[];
  check: "configuration-only";
};

export function getIntegrationReadiness(
  env: NodeJS.ProcessEnv = process.env,
): IntegrationReadiness[] {
  return SERVICE_CONFIG.map(({ service, required }) => {
    const missing = required.filter((name) => !env[name]?.trim());
    return {
      service,
      configured: missing.length === 0,
      missing,
      check: "configuration-only",
    };
  });
}
