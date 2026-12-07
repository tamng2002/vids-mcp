export function getOpenApiSpec(origin: string = "https://vids-mcp.welldevs.com.br") {
  return {
    openapi: "3.1.0",
    info: {
      title: "Google Vids MCP API",
      description: "API for generation, query and automation of Google Vids for ChatGPT and Claude.",
      version: "0.1.0"
    },
    servers: [
      {
        url: origin
      }
    ],
    paths: {
      "/api/health": {
        get: {
          summary: "Check if the MCP server is active",
          operationId: "healthCheck",
          responses: {
            "200": {
              description: "Server online",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: {
                      name: { type: "string" },
                      status: { type: "string" }
                    }
                  }
                }
              }
            }
          }
        }
      },
      "/api/status": {
        post: {
          summary: "Check the Google Vids session, job queue and projects",
          operationId: "vidsStatus",
          requestBody: {
            required: false,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {}
                }
              }
            }
          },
          responses: {
            "200": {
              description: "Session status and queue status",
              content: {
                "application/json": {
                  schema: {
                    type: "object"
                  }
                }
              }
            }
          }
        }
      },
      "/api/generate": {
        summary: "Queue clip or image generation in Google Vids",
        operationId: "vidsGenerate",
        post: {
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["project", "scenes"],
                  properties: {
                    project: { type: "string", description: "Project name / video" },
                    aspect: { type: "string", enum: ["16:9", "9:16"], default: "16:9" },
                    scenes: {
                      type: "array",
                      items: {
                        type: "object",
                        required: ["prompt"],
                        properties: {
                          prompt: { type: "string", description: "Visual description of the scene for Omni" },
                          duration_seconds: { type: "number", minimum: 3, maximum: 10, default: 6 },
                          type: { type: "string", enum: ["video", "still"], default: "video" }
                        }
                      }
                    }
                  }
                }
              }
            }
          },
          responses: {
            "200": {
              description: "Job IDs created",
              content: {
                "application/json": {
                  schema: {
                    type: "object"
                  }
                }
              }
            }
          }
        }
      },
      "/api/wait": {
        post: {
          summary: "Wait for completion of video jobs",
          operationId: "vidsWait",
          requestBody: {
            required: false,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    job_ids: {
                      type: "array",
                      items: { type: "string" }
                    },
                    timeout_seconds: { type: "number", default: 60 }
                  }
                }
              }
            }
          },
          responses: {
            "200": {
              description: "Result of completed jobs",
              content: {
                "application/json": {
                  schema: {
                    type: "object"
                  }
                }
              }
            }
          }
        }
      },
      "/api/outputs": {
        post: {
          summary: "List all videos and exported files",
          operationId: "vidsOutputs",
          requestBody: {
            required: false,
            content: {
              "application/json": {
                schema: {
                  type: "object"
                }
              }
            }
          },
          responses: {
            "200": {
              description: "List of generated files",
              content: {
                "application/json": {
                  schema: {
                    type: "object"
                  }
                }
              }
            }
          }
        }
      }
    }
  };
}
