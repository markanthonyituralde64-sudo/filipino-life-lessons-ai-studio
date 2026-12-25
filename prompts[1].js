// Mga permanenteng setting. Puwede mong palitan ang mga salita rito.
const STYLE = "High-quality 3D family-friendly animated movie style, expressive characters, cinematic lighting, detailed environment, vertical 9:16";

function gawinPrompt(aral, haba, luma) {
  return `Write an ORIGINAL Filipino life-lesson short story for a ${haba}-second vertical video.
Lesson/topic: ${aral}
Rules:
- Natural conversational Filipino/Tagalog with proper punctuation for the title, hook, story, ending and narration.
- The first scene must grab attention within 3 seconds.
- Emotional or meaningful ending. Fresh setting and conflict; avoid cliches.
- 6 to 8 scenes. Scene durations must add up to ${haba} seconds.
- Filipino voice-over narration only (no character dialogue audio). About 2 words per second or fewer.
- Character descriptions in English: age, face, hairstyle, body, exact clothing. Appearance never changes.
- imagePrompt: detailed English; refer to characters by name; do not repeat their appearance.
- videoPrompt: English image-to-video prompt with camera movement, character actions and environmental animation.
${luma.length ? "- Do NOT resemble these earlier stories: " + luma.join("; ") : ""}
Reply with ONLY valid JSON in this shape:
{"title":"","aral":"","hook":"","story":"","ending":"","characters":[{"name":"","description":""}],"scenes":[{"duration":6,"characters":["name"],"narration":"","imagePrompt":"","videoPrompt":""}]}`;
}
