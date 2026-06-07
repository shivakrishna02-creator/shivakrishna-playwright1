{
  "config": {
    "configFile": "C:\\PlayWright\\playwright.config.ts",
    "rootDir": "C:/PlayWright/tests",
    "forbidOnly": false,
    "fullyParallel": false,
    "globalSetup": null,
    "globalTeardown": "C:\\PlayWright\\global-teardown.ts",
    "globalTimeout": 0,
    "grep": {},
    "grepInvert": null,
    "maxFailures": 0,
    "metadata": {
      "actualWorkers": 1
    },
    "preserveOutput": "always",
    "reporter": [
      [
        "json",
        {
          "outputFile": "Reports/test-results.json"
        }
      ],
      [
        "html",
        null
      ],
      [
        "C:\\PlayWright\\node_modules\\allure-playwright\\dist\\cjs\\index.js",
        null
      ]
    ],
    "reportSlowTests": {
      "max": 5,
      "threshold": 300000
    },
    "quiet": false,
    "projects": [
      {
        "outputDir": "C:/PlayWright/test-results",
        "repeatEach": 1,
        "retries": 0,
        "metadata": {
          "actualWorkers": 1
        },
        "id": "smoke",
        "name": "smoke",
        "testDir": "C:/PlayWright/tests",
        "testIgnore": [],
        "testMatch": [
          "**/*.@(spec|test).?(c|m)[jt]s?(x)"
        ],
        "timeout": 30000
      }
    ],
    "shard": null,
    "updateSnapshots": "missing",
    "updateSourceMethod": "patch",
    "version": "1.56.1",
    "workers": 8,
    "webServer": null
  },
  "suites": [
    {
      "title": "TC01_PortalSmoke.spec.ts",
      "file": "TC01_PortalSmoke.spec.ts",
      "column": 0,
      "line": 0,
      "specs": [
        {
          "title": "TC01_PortalSmoke_@smoke",
          "ok": true,
          "tags": [
            "smoke"
          ],
          "tests": [
            {
              "timeout": 30000,
              "annotations": [],
              "expectedStatus": "passed",
              "projectId": "smoke",
              "projectName": "smoke",
              "results": [
                {
                  "workerIndex": 0,
                  "parallelIndex": 0,
                  "status": "passed",
                  "duration": 11377,
                  "errors": [],
                  "stdout": [
                    {
                      "text": "Dialog:Are you sure you want to exit InForm?  Click OK to exit.\n"
                    },
                    {
                      "text": "Dialog:Error: User name configadmin12 already exists\n"
                    }
                  ],
                  "stderr": [],
                  "retry": 0,
                  "startTime": "2026-03-25T15:22:56.068Z",
                  "annotations": [],
                  "attachments": [
                    {
                      "name": "screenshot",
                      "contentType": "image/png",
                      "path": "C:\\PlayWright\\test-results\\TC01_PortalSmoke-TC01-PortalSmoke-smoke-smoke\\test-finished-1.png"
                    }
                  ]
                }
              ],
              "status": "expected"
            }
          ],
          "id": "deba01f77d7170f8348d-b62e1e83ff1d109af83e",
          "file": "TC01_PortalSmoke.spec.ts",
          "line": 6,
          "column": 5
        }
      ]
    }
  ],
  "errors": [],
  "stats": {
    "startTime": "2026-03-25T15:22:54.418Z",
    "duration": 31981.059999999998,
    "expected": 1,
    "skipped": 0,
    "unexpected": 0,
    "flaky": 0
  }
}