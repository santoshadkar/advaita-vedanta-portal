// Hand-authored chunks mirroring the narrative (non-structured) prose on the site —
// the Learn pages, Teachers page, and Home — for retrieval by the Ask feature.
// Kept in sync manually with the corresponding page content.

export type NarrativeChunk = {
  id: string;
  title: string;
  url: string;
  text: string;
};

export const narrativeChunks: NarrativeChunk[] = [
  {
    id: "home-intro",
    title: "Home",
    url: "/",
    text: "Advaita Vedanta is a school of Indian philosophy, rooted in the Upanishads, that holds the innermost Self (Atman) and the ultimate reality (Brahman) to be one and the same, not similar or connected but non-different, and treats the apparent separateness of self and world as a case of mistaken identity to be corrected by knowledge, not belief.",
  },
  {
    id: "found-vedanta",
    title: "Foundations — What is Vedanta?",
    url: "/learn/foundations",
    text: "Vedanta literally means 'the end of the Veda.' The Upanishads, which form Vedanta's core, turn from the earlier Vedas' concern with ritual toward the question of what is ultimately real and what the self actually is. Vedanta is a family of schools, all grounded in the same texts, that agree liberation (moksha) is the highest goal but disagree about the exact relationship between the individual self, the world, and Brahman. This site focuses on Advaita Vedanta, associated with the 8th-century philosopher Adi Shankaracharya, which holds the individual self and Brahman to be identical.",
  },
  {
    id: "found-prasthanatraya",
    title: "Foundations — The three prasthanas",
    url: "/learn/foundations",
    text: "Every school of Vedanta grounds its authority in the prasthanatraya, the 'triple canon': the Upanishads (sruti-prasthana, the revealed basis, around thirteen principal texts), the Bhagavad Gita (smriti-prasthana, the remembered basis, a dialogue between Arjuna and Krishna embedded in the Mahabharata), and the Brahma Sutras (nyaya-prasthana, the systematic-reasoning basis, terse aphorisms attributed to Badarayana that organize the Upanishads' teaching). A philosopher establishes a new school of Vedanta by writing a formal commentary (bhashya) on all three.",
  },
  {
    id: "int-mahavakyas",
    title: "Intermediate — The Mahavakyas",
    url: "/learn/intermediate",
    text: "The mahavakyas are four 'great sentences,' one from each Veda, that state Advaita's central claim directly: prajnanam brahma ('consciousness is Brahman,' Aitareya Upanishad), ayam atma brahma ('this Self is Brahman,' Mandukya Upanishad), tat tvam asi ('you are That,' Chandogya Upanishad), and aham brahmasmi ('I am Brahman,' Brihadaranyaka Upanishad). They are reflected on under a teacher's guidance until their meaning is directly recognized, not merely accepted as a belief.",
  },
  {
    id: "int-adhyaropa-apavada",
    title: "Intermediate — Adhyaropa-apavada",
    url: "/learn/intermediate",
    text: "Because Brahman has no qualities or parts to describe, Vedanta teaches using adhyaropa-apavada: first superimpose (adhyaropa) a provisional, describable model of Brahman — as creator, as residing in the heart — and then retract (apavada) that model once it has oriented the student correctly, the way one thorn is used to remove another and both are then discarded. This is why Vedantic texts can describe Brahman with attributes in one passage and as beyond all attributes in another without being inconsistent.",
  },
  {
    id: "int-guru",
    title: "Intermediate — Guru and sampradaya",
    url: "/learn/intermediate",
    text: "Because knowing which teachings have been retracted requires guidance, and because identification with the body-mind is not usually dislodged by reading alone, Vedanta treats a qualified guru, situated within an unbroken teaching lineage (sampradaya), as effectively indispensable for serious study.",
  },
  {
    id: "int-three-states",
    title: "Intermediate — The three states of consciousness",
    url: "/learn/intermediate",
    text: "Vedanta examines ordinary experience across waking (jagrat), dream (svapna), and deep dreamless sleep (sushupti). Each state has entirely different content, yet something persists across all three: the simple fact of being, recognized afterward. Since the Self is present in every state while none of the states' contents survive from one to the next, the Self cannot be identical to the body, mind, or the contents of any state. This constant witnessing presence is called turiya, 'the fourth' — not a fourth state alongside the others, but the awareness in which all three occur.",
  },
  {
    id: "int-koshas",
    title: "Intermediate — The five sheaths (koshas)",
    url: "/learn/intermediate",
    text: "The Taittiriya Upanishad describes the Self as apparently covered by five koshas, nested like layers around a sword: annamaya kosha (the food/physical-body sheath), pranamaya kosha (the vital-energy/breath sheath), manomaya kosha (the mind sheath), vijnanamaya kosha (the intellect sheath), and anandamaya kosha (the bliss sheath). Each sheath is examined and found to be an object of awareness rather than awareness itself, so none of them can be the Self doing the observing.",
  },
  {
    id: "adv-three-schools",
    title: "Advanced — Three schools, one canon",
    url: "/learn/advanced",
    text: "Three major Vedanta schools share the same prasthanatraya but differ on the relationship between Brahman, the world, and the self. Advaita (Adi Shankaracharya, 8th century): Brahman alone is ultimately real; the self and world are Brahman appearing otherwise due to Maya. Vishishtadvaita, 'qualified non-dualism' (Ramanujacharya, 11th-12th century): Brahman is one but not undifferentiated; souls and matter are real, eternal attributes of Brahman, related to it as a body is to its soul; liberation is loving communion with a personal God, not strict identity. Dvaita, 'dualism' (Madhvacharya, 13th century): Brahman (Vishnu), souls, and matter are eternally and irreducibly distinct; liberation is eternal blissful nearness to God, never identity with God.",
  },
  {
    id: "adv-vivarta-parinama",
    title: "Advanced — Vivarta vs. parinama",
    url: "/learn/advanced",
    text: "Parinama, 'real transformation,' describes a cause that actually turns into and is used up by its effect, like milk becoming curd; Sankhya and Vishishtadvaita apply this model to how Brahman becomes the world. Shankaracharya instead proposes vivarta, 'apparent transformation': like a rope mistaken for a snake in dim light, the world does not deplete or modify Brahman; Brahman remains exactly what it always was, and the world is how Brahman appears under the condition of Maya, vanishing without residue once Brahman is directly known, just as the snake vanishes once a lamp is lit.",
  },
  {
    id: "adv-adhyasa",
    title: "Advanced — Adhyasa",
    url: "/learn/advanced",
    text: "Shankaracharya opens his Brahma Sutra commentary with an analysis of adhyasa, superimposition: attributing the qualities of one thing to another where they are confused, as mother-of-pearl is mistaken for silver. He argues ordinary experience rests on a constant mutual adhyasa between the Self and the body-mind — the Self's awareness is superimposed onto the body, and the body-mind's properties (birth, aging, death) are superimposed onto the Self. Because bondage is this kind of error rather than a real substantial condition, what removes it is correct knowledge, not action — the basis for Vedanta's claim that Self-knowledge is the direct means to moksha.",
  },
  {
    id: "adv-maya-anirvachaniya",
    title: "Advanced — The anirvachaniya nature of Maya",
    url: "/learn/advanced",
    text: "Maya and the world it produces are classified as anirvachaniya, indescribable as either simply real or simply unreal. Not simply real (sat), because what is truly real cannot cease to be, and the world is sublated (seen through and dissolved) once Brahman is directly known. Not simply unreal (asat), because unlike a strictly nonexistent thing (the traditional example: 'the son of a barren woman'), the world is consistently experienced and has practical effects. Maya occupies a third category, which is why vivarta (apparent, not real, transformation) is the fitting causal model for it.",
  },
  {
    id: "teachers-shankaracharya",
    title: "Teachers & Lineage — Adi Shankaracharya",
    url: "/teachers",
    text: "Adi Shankaracharya, traditionally dated to the 8th century CE, is the philosopher most responsible for Advaita Vedanta's systematic form. Born in Kaladi, Kerala, he took sannyasa young and traveled across India teaching and debating. His central scholarly achievement is his bhashya (commentary) on the prasthanatraya. He is also credited with independent treatises including Upadesha Sahasri (his only prose work of undisputed authenticity) and with organizing the Dashanami monastic order and four mathas at Sringeri, Dwarka, Puri, and Jyotirmath.",
  },
  {
    id: "teachers-parampara",
    title: "Teachers & Lineage — Guru-shishya parampara",
    url: "/teachers",
    text: "The guru-shishya parampara, or teacher-student lineage, is the traditional structure through which Advaita has been transmitted since before Shankaracharya and continues to be transmitted through the mathas and teaching lines tracing back to him. Shankaracharya's own commentaries name a lineage before him, including his teacher Govinda Bhagavatpada and Govinda's teacher Gaudapada, author of the Mandukya Karika, whose analysis of the three states of consciousness Shankaracharya draws on directly.",
  },
];
