import { createMockDoctorPawsProvider } from "./doctor-paws-provider.mjs";

export function createDoctorPawsService({ provider = createMockDoctorPawsProvider() } = {}) {
  return {
    async answerQuestion(question) {
      const reply = await provider.answer(question);
      return {
        provider: provider.name || "unknown",
        ...reply
      };
    }
  };
}
