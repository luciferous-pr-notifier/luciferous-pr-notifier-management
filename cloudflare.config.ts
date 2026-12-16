import type { CloudflareConfig } from "cf/config";

export default {
  worker: {
    name: "luciferous-pr-notifier-management",
    compatibilityDate: "2026-12-08",
    workersDev: false,
    previewUrls: false,
    observability: {
      enabled: true,
      logs: {
        enabled: true,
        invocationLogs: false,
      },
    },
    assets: {
      notFoundHandling: "single-page-application",
    },
  },
} satisfies CloudflareConfig;
