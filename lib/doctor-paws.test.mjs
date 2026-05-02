import test from "node:test";
import assert from "node:assert/strict";

import { createDoctorPawsService } from "./doctor-paws-service.mjs";
import { createMockDoctorPawsProvider } from "./doctor-paws-provider.mjs";

test("doctor paws service returns structured advice from mock provider", async () => {
  const service = createDoctorPawsService({
    provider: createMockDoctorPawsProvider()
  });

  const reply = await service.answerQuestion("bé mèo bỏ ăn 2 ngày");

  assert.equal(reply.provider, "mock");
  assert.equal(reply.category, "appetite");
  assert.equal(reply.urgent, false);
  assert.ok(reply.answer.includes("Bạn có thể làm ngay:"));
  assert.ok(Array.isArray(reply.followUps));
  assert.ok(reply.followUps.length > 0);
});

test("doctor paws service flags urgent questions", async () => {
  const service = createDoctorPawsService({
    provider: createMockDoctorPawsProvider()
  });

  const reply = await service.answerQuestion("bé chó khó thở và không đứng dậy được");

  assert.equal(reply.provider, "mock");
  assert.equal(reply.urgent, true);
  assert.match(reply.answer, /đưa đi bác sĩ thú y ngay/i);
});
