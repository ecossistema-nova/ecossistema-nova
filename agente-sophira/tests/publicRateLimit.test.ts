import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {
  createSlidingWindowRateLimiter,
  DEFAULT_PUBLIC_GENERATIVE_RULES,
  extractClientIp,
} from "../src/server/publicRateLimit.ts";

describe("Protecao interna anti-abuso e CORS 404 em /api/*", () => {
  it("permite conversa normal de 5 mensagens sem nenhum bloqueio", () => {
    const limiter = createSlidingWindowRateLimiter(DEFAULT_PUBLIC_GENERATIVE_RULES);
    const t0 = 1_700_000_000_000;
    for (let i = 0; i < 5; i++) {
      const res = limiter.check("203.0.113.10", t0 + i * 200);
      assert.equal(res.allowed, true, `mensagem ${i + 1} deveria passar`);
      assert.equal(res.retryAfterSeconds, 0);
    }
  });

  it("bloqueia rajada excessiva e libera apos a janela", () => {
    const limiter = createSlidingWindowRateLimiter(DEFAULT_PUBLIC_GENERATIVE_RULES);
    const t0 = 1_700_000_000_000;
    for (let i = 0; i < 8; i++) {
      assert.equal(limiter.check("203.0.113.11", t0 + i * 100).allowed, true);
    }
    const blocked = limiter.check("203.0.113.11", t0 + 900);
    assert.equal(blocked.allowed, false);
    assert.equal(blocked.triggeredWindow, "burst");
    assert.ok(blocked.retryAfterSeconds >= 1);

    // Outro IP não é afetado
    assert.equal(limiter.check("203.0.113.12", t0 + 900).allowed, true);

    // Após 10s libera novamente (dentro da janela de 20/min)
    assert.equal(limiter.check("203.0.113.11", t0 + 11_000).allowed, true);
  });

  it("bloqueia abuso sustentado acima do limite por minuto", () => {
    const limiter = createSlidingWindowRateLimiter(DEFAULT_PUBLIC_GENERATIVE_RULES);
    const t0 = 1_700_000_000_000;
    // Espaça 20 requisições em ~50s (sem disparar rajada de 8/10s)
    for (let i = 0; i < 20; i++) {
      assert.equal(limiter.check("203.0.113.13", t0 + i * 2_500).allowed, true);
    }
    const blocked = limiter.check("203.0.113.13", t0 + 51_000);
    assert.equal(blocked.allowed, false);
    assert.equal(blocked.triggeredWindow, "minute");
    assert.ok(blocked.retryAfterSeconds >= 1);

    // Após janela de 60s libera novamente
    assert.equal(limiter.check("203.0.113.13", t0 + 62_000).allowed, true);
  });

  it("normaliza IP de x-forwarded-for e IPv4 mapeado em IPv6", () => {
    assert.equal(extractClientIp({ "x-forwarded-for": "198.51.100.4, 10.0.0.1" }, "::1"), "198.51.100.4");
    assert.equal(extractClientIp({}, "::ffff:127.0.0.1"), "127.0.0.1");
    assert.equal(extractClientIp({}, undefined), "unknown");
  });

  it("aplica o mesmo limite em /api/sophira/chat e /ai/tools/execute (sophira_chat) e adiciona JSON 404 com CORS em /api/*", () => {
    const serverSrc = fs.readFileSync(path.join(process.cwd(), "server.ts"), "utf-8");
    assert.match(serverSrc, /app\.post\("\/api\/sophira\/chat"[\s\S]{0,120}enforcePublicGenerativeRateLimit\(req, res\)/);
    assert.match(serverSrc, /tool === "sophira_chat" && !enforcePublicGenerativeRateLimit\(req, res\)/);
    assert.match(serverSrc, /app\.use\("\/api", \(req, res\) => \{[\s\S]{0,420}status\(404\)\.json/);
    assert.match(serverSrc, /Access-Control-Allow-Origin/);
  });
});
