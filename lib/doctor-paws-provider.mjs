import { createDoctorPawsReply } from "./doctor-paws.mjs";

export function createMockDoctorPawsProvider() {
  return {
    name: "mock",
    async answer(question) {
      return createDoctorPawsReply(question);
    }
  };
}
