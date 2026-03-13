import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GEMINI_API_KEY!);

export const geminiModel = genAI.getGenerativeModel({
  model: "gemini-1.5-flash",
});

export type NoteType = "SOAP" | "DAP" | "Progress Note" | "Treatment Plan";

const NOTE_PROMPTS: Record<NoteType, string> = {
  SOAP: `You are an experienced clinical therapist. Generate a professional SOAP note based on the session highlights provided. Structure the note with the following sections:

**Subjective:** What the client reported, their mood, complaints, and self-reported symptoms.
**Objective:** Observable behaviors, affect, appearance, and clinical observations during the session.
**Assessment:** Clinical interpretation, progress toward goals, diagnosis-related observations.
**Plan:** Next steps, interventions planned, homework assignments, follow-up scheduling.

Use proper clinical terminology and maintain a professional, objective tone. Be thorough but concise.`,

  DAP: `You are an experienced clinical therapist. Generate a professional DAP note based on the session highlights provided. Structure the note with the following sections:

**Data:** Objective and subjective information gathered during the session, including client statements and therapist observations.
**Assessment:** Clinical interpretation of the data, progress toward treatment goals, and any diagnostic impressions.
**Plan:** Interventions to be used, homework assignments, referrals, and next session plans.

Use proper clinical terminology and maintain a professional, objective tone. Be thorough but concise.`,

  "Progress Note": `You are an experienced clinical therapist. Generate a professional Progress Note based on the session highlights provided. Include:

**Session Date & Duration**
**Presenting Issues:** Current concerns addressed in session.
**Interventions Used:** Therapeutic techniques and approaches applied.
**Client Response:** How the client responded to interventions.
**Progress Toward Goals:** Assessment of progress on treatment plan goals.
**Clinical Observations:** Notable behavioral, cognitive, or emotional observations.
**Next Steps:** Plans for continued treatment.

Use proper clinical terminology and maintain a professional, objective tone. Be thorough but concise.`,

  "Treatment Plan": `You are an experienced clinical therapist. Generate a professional Treatment Plan based on the session highlights and client information provided. Include:

**Diagnosis/Presenting Problems:** Primary concerns and diagnostic impressions.
**Treatment Goals:** Specific, measurable, achievable, relevant, and time-bound (SMART) goals.
**Objectives:** Concrete steps toward each goal.
**Interventions:** Therapeutic approaches and techniques to be used.
**Frequency & Duration:** Recommended session frequency and estimated treatment duration.
**Measurable Outcomes:** How progress will be measured.
**Review Date:** When the treatment plan will be reviewed.

Use proper clinical terminology and maintain a professional, objective tone. Be thorough but concise.`,
};

export async function generateNote(
  noteType: NoteType,
  sessionHighlights: string,
  clientInfo?: string
): Promise<string> {
  const systemPrompt = NOTE_PROMPTS[noteType];

  let userPrompt = `Session Highlights:\n${sessionHighlights}`;
  if (clientInfo) {
    userPrompt = `Client Information:\n${clientInfo}\n\n${userPrompt}`;
  }

  const result = await geminiModel.generateContent([
    systemPrompt,
    userPrompt,
  ]);

  const response = result.response;
  return response.text();
}
