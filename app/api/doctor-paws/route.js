import { NextResponse } from "next/server";
import { createDoctorPawsService } from "@/lib/doctor-paws-service.mjs";

const doctorPawsService = createDoctorPawsService();

export async function POST(req) {
  const body = await req.json();
  const question = body?.question;

  if (!question || !String(question).trim()) {
    return NextResponse.json({ error: "Vui lòng nhập câu hỏi cho Bác sĩ Paws." }, { status: 400 });
  }

  const reply = await doctorPawsService.answerQuestion(question);
  return NextResponse.json({
    ok: true,
    question: String(question).trim(),
    ...reply
  });
}
