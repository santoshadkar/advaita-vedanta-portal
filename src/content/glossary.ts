export type GlossaryEntry = {
  slug: string;
  term: string;
  devanagari: string;
  level: "foundations" | "intermediate" | "advanced";
  definition: string;
};

// All definitions below are original writing for this site, not quotations
// from any existing glossary or textbook.
export const glossary: GlossaryEntry[] = [
  {
    slug: "brahman",
    term: "Brahman",
    devanagari: "ब्रह्मन्",
    level: "foundations",
    definition:
      "The single, limitless reality that Advaita Vedanta holds to be the substrate of everything that exists. Brahman is not a being among beings or a god who created the universe from outside it — it is what the universe, examined closely enough, turns out to be. The Upanishads describe it as sat-chit-ananda: existence, consciousness, and fullness, without parts or a second thing beside it.",
  },
  {
    slug: "atman",
    term: "Atman",
    devanagari: "आत्मन्",
    level: "foundations",
    definition:
      "The innermost Self — the awareness by which you know anything at all, including your own thoughts, feelings, and body. Advaita's central and most provocative claim is that Atman and Brahman are not two things that resemble each other, but one and the same, and that most human suffering comes from failing to recognize this.",
  },
  {
    slug: "maya",
    term: "Maya",
    devanagari: "माया",
    level: "foundations",
    definition:
      "The power by which the one reality appears as the many — why an undivided Brahman shows up to ordinary experience as a world of separate objects, minds, and events. Maya is not exactly an illusion in the sense of not existing at all; it is more precisely described as anirvachaniya, indescribable as either simply real or simply unreal.",
  },
  {
    slug: "avidya",
    term: "Avidya",
    devanagari: "अविद्या",
    level: "foundations",
    definition:
      "Ignorance — specifically, the ordinary, near-universal mistake of taking the limited body-mind to be the Self, and the changing world of experience to be the whole of reality. Avidya is treated as the root problem in Advaita: not moral failing but a cognitive error, correctable by knowledge (vidya) rather than by effort or ritual alone.",
  },
  {
    slug: "jiva",
    term: "Jiva",
    devanagari: "जीव",
    level: "foundations",
    definition:
      "The individual, embodied self — you, considered as a particular person with a history, a body, and a point of view. Advaita treats the jiva as Atman as it appears when associated with a mind and body, the way a single space seems divided into many rooms by walls that are, from the standpoint of space itself, no real division at all.",
  },
  {
    slug: "moksha",
    term: "Moksha",
    devanagari: "मोक्ष",
    level: "foundations",
    definition:
      "Liberation — release from the cycle of ignorance and its consequences, achieved not by going anywhere or acquiring anything, but by recognizing what was already true: that the Self was never bound in the first place. Moksha is the traditional fourth and highest of the four aims of human life (purusharthas).",
  },
  {
    slug: "ishvara",
    term: "Ishvara",
    devanagari: "ईश्वर",
    level: "foundations",
    definition:
      "Brahman considered in relation to the world — as its intelligent cause, sustainer, and the object of devotion and worship. Ishvara is Brahman with attributes (saguna), a necessary and valid standpoint for practice and worship, which Advaita distinguishes from Brahman without attributes (nirguna), the final truth beyond all qualification.",
  },
  {
    slug: "prasthanatraya",
    term: "Prasthanatraya",
    devanagari: "प्रस्थानत्रय",
    level: "foundations",
    definition:
      "The 'triple canon' of Vedanta: the Upanishads (the revealed source, sruti-prasthana), the Bhagavad Gita (the remembered source, smriti-prasthana), and the Brahma Sutras (the systematic-reasoning source, nyaya-prasthana). Every major Vedanta school, including Advaita, establishes its authority by writing a commentary (bhashya) on all three.",
  },
  {
    slug: "upanishad",
    term: "Upanishad",
    devanagari: "उपनिषद्",
    level: "foundations",
    definition:
      "A genre of Vedic text, composed mostly as dialogue, that forms the philosophical closing portion of the Vedas — hence their other name, Vedanta, 'the end of the Veda.' Traditionally the word is explained as 'sitting down near' a teacher to receive knowledge that dissolves ignorance. Around thirteen Upanishads are considered principal (mukhya) and are commented on by Shankaracharya.",
  },
  {
    slug: "mahavakya",
    term: "Mahavakya",
    devanagari: "महावाक्य",
    level: "intermediate",
    definition:
      "One of four 'great sentences,' one drawn from each of the four Vedas, that Advaita treats as the most direct scriptural statements of the identity of Atman and Brahman: prajnanam brahma ('consciousness is Brahman'), ayam atma brahma ('this Self is Brahman'), tat tvam asi ('you are that'), and aham brahmasmi ('I am Brahman'). Reflecting on a mahavakya under a teacher's guidance is central to the traditional Advaita method.",
  },
  {
    slug: "adhyaropa-apavada",
    term: "Adhyaropa-Apavada",
    devanagari: "अध्यारोपापवाद",
    level: "intermediate",
    definition:
      "The teaching method characteristic of Vedanta: first superimpose (adhyaropa) provisional descriptions onto Brahman — as creator, as located somewhere, as having qualities — because the unqualified truth cannot be handed over directly in words; then retract (apavada) each description once it has done its job, the way a thorn is used to remove another thorn and then both are discarded.",
  },
  {
    slug: "sampradaya",
    term: "Sampradaya",
    devanagari: "सम्प्रदाय",
    level: "intermediate",
    definition:
      "A living lineage of teaching, transmitted from teacher to student (guru to shishya) in unbroken succession. Advaita treats sampradaya as important not for institutional authority but practically: a teaching this subtle and easy to misread as either nihilism or theism benefits from a lineage that has already made and corrected the common mistakes.",
  },
  {
    slug: "guru",
    term: "Guru",
    devanagari: "गुरु",
    level: "intermediate",
    definition:
      "A teacher qualified by both direct realization and command of scripture, traditionally considered indispensable in Advaita — not because the truth is hidden or secret, but because the mind's habitual identification with the body is so entrenched that it typically cannot be dislodged by reading alone.",
  },
  {
    slug: "turiya",
    term: "Turiya",
    devanagari: "तुरीय",
    level: "intermediate",
    definition:
      "Literally 'the fourth' — the state of pure awareness that underlies and witnesses the three ordinary states of consciousness (waking, dream, and deep sleep) without itself being a fourth state alongside them in the same sense. Turiya is identified with Atman itself: it is what is always present, in all three states, as the constant witness.",
  },
  {
    slug: "avastha-traya",
    term: "The Three States",
    devanagari: "अवस्थात्रय",
    level: "intermediate",
    definition:
      "The threefold analysis of ordinary experience — waking (jagrat), dream (svapna), and deep sleep (sushupti) — used in Advaita as an argument, not just a description: since the Self persists as witness across all three even though the body, world, and mind of each are entirely different, the Self cannot be identical with any of them.",
  },
  {
    slug: "kosha",
    term: "Kosha",
    devanagari: "कोश",
    level: "intermediate",
    definition:
      "A 'sheath' — one of five layers, described in the Taittiriya Upanishad, that appear to cover the Self the way sheaths cover a sword: the food sheath (annamaya), vital-energy sheath (pranamaya), mind sheath (manomaya), intellect sheath (vijnanamaya), and bliss sheath (anandamaya). Advaita uses the five-sheath model the same way it uses the three states: as a method for peeling back everything that is not the Self.",
  },
  {
    slug: "vivarta",
    term: "Vivarta",
    devanagari: "विवर्त",
    level: "advanced",
    definition:
      "Shankaracharya's specific account of how Brahman relates to the world: apparent transformation, in which Brahman only seems to become the world — the way a rope only seems to become a snake in dim light — without its own nature changing at all. Vivarta is the technical term that separates Advaita's causal theory from parinama, real transformation.",
  },
  {
    slug: "parinama",
    term: "Parinama",
    devanagari: "परिणाम",
    level: "advanced",
    definition:
      "Real, substantial transformation of a cause into its effect — milk actually becoming curd, for example. Sankhya philosophy and the Vishishtadvaita school apply this model to Brahman and the world; Advaita rejects it in that context, holding instead that Brahman undergoes vivarta, apparent rather than real change, since a truly infinite reality cannot literally become something finite.",
  },
  {
    slug: "adhyasa",
    term: "Adhyasa",
    devanagari: "अध्यास",
    level: "advanced",
    definition:
      "Superimposition — the technical name, central to Shankaracharya's philosophy, for mistaking one thing for another where they meet, as when a rope is mistaken for a snake, or mother-of-pearl for silver. Shankaracharya opens his Brahma Sutra commentary by arguing that all ordinary experience rests on adhyasa: the superimposition of the body-mind onto the Self, and of the Self onto the body-mind.",
  },
  {
    slug: "anirvachaniya",
    term: "Anirvachaniya",
    devanagari: "अनिर्वचनीय",
    level: "advanced",
    definition:
      "'Indescribable' — the precise logical status Advaita assigns to Maya and to the world of appearance generally. It cannot be called simply real, because it is sublated (contradicted and dissolved) by the knowledge of Brahman; it cannot be called simply unreal, because it is experienced and has practical effects, unlike, say, a barren woman's son. It falls into neither category cleanly, hence 'indescribable.'",
  },
  {
    slug: "advaita",
    term: "Advaita",
    devanagari: "अद्वैत",
    level: "foundations",
    definition:
      "'Not-two' — non-dualism: the position that Atman and Brahman are absolutely identical, and that the apparent multiplicity of the world does not compromise the essential oneness of reality. Advaita is one of several major Vedanta schools, most associated with Adi Shankaracharya (8th century CE).",
  },
  {
    slug: "vishishtadvaita",
    term: "Vishishtadvaita",
    devanagari: "विशिष्टाद्वैत",
    level: "advanced",
    definition:
      "'Qualified non-dualism' — the Vedanta school founded by Ramanujacharya (11th–12th century CE), which holds that Brahman is one but not undifferentiated: the world and individual souls are real, eternal modes or attributes of Brahman, related to it the way a body is related to its soul, rather than being ultimately identical with it as Advaita holds.",
  },
  {
    slug: "dvaita",
    term: "Dvaita",
    devanagari: "द्वैत",
    level: "advanced",
    definition:
      "'Dualism' — the Vedanta school founded by Madhvacharya (13th century CE), which holds that Brahman (identified with Vishnu), individual souls, and matter are eternally distinct realities, and that liberation means eternal blissful nearness to God rather than identity with God, in direct contrast to Advaita's central claim.",
  },
  {
    slug: "satchidananda",
    term: "Sat-Chit-Ananda",
    devanagari: "सच्चिदानन्द",
    level: "foundations",
    definition:
      "The traditional threefold description of Brahman's nature: sat (existence, being), chit (consciousness, awareness), and ananda (fullness or bliss, not as an emotion but as the completeness that needs nothing else). These are not three separate qualities Brahman happens to have, but three ways of pointing at the same single, undivided reality.",
  },
  {
    slug: "neti-neti",
    term: "Neti Neti",
    devanagari: "नेति नेति",
    level: "intermediate",
    definition:
      "'Not this, not this' — the method of negation used in the Upanishads (notably the Brihadaranyaka) to point at Brahman by systematically ruling out every describable thing it is not, since any positive description would wrongly limit what is, by definition, without limit.",
  },
  {
    slug: "jivanmukti",
    term: "Jivanmukti",
    devanagari: "जीवन्मुक्ति",
    level: "advanced",
    definition:
      "Liberation while still alive — the Advaita position that Self-knowledge dissolves ignorance immediately upon arising, so that a realized person (jivanmukta) continues to live in an apparent body for the remainder of that body's momentum, fully liberated, rather than liberation being something that only happens at death.",
  },
  {
    slug: "videhamukti",
    term: "Videhamukti",
    devanagari: "विदेहमुक्ति",
    level: "advanced",
    definition:
      "'Disembodied liberation' — the final dropping away of even the appearance of embodiment at the death of a jivanmukta's body. Since Advaita holds that bondage itself was never more than apparent, videhamukti adds nothing to the liberation already realized in life; it simply ends the appearance of a body to which liberation seemed relevant.",
  },
  {
    slug: "samsara",
    term: "Samsara",
    devanagari: "संसार",
    level: "foundations",
    definition:
      "The cycle of birth, death, and rebirth, driven by karma and sustained by avidya — specifically, by the jiva's continued identification with a body and mind. Advaita treats samsara as real only from the empirical standpoint (vyavaharika); from the standpoint of ultimate truth (paramarthika), the Self that seems to transmigrate never actually does.",
  },
  {
    slug: "karma",
    term: "Karma",
    devanagari: "कर्म",
    level: "foundations",
    definition:
      "Action, and the law by which action produces consequences that ripen for the one who acts, often across more than one lifetime. In Advaita, karma governs the empirical, embodied jiva; it has no purchase on Atman itself, which is why Self-knowledge, rather than an accumulation of good karma, is held to be the direct cause of liberation.",
  },
  {
    slug: "dharma",
    term: "Dharma",
    devanagari: "धर्म",
    level: "foundations",
    definition:
      "A word with a wide range spanning cosmic order, ethical duty, and the essential nature of a thing — what makes something what it is. In the Bhagavad Gita, Arjuna's dharma as a warrior is the concrete occasion for Krishna's teaching, which broadens the discussion from a particular duty to the nature of the Self and right action generally.",
  },
  {
    slug: "vedanta",
    term: "Vedanta",
    devanagari: "वेदान्त",
    level: "foundations",
    definition:
      "Literally 'the end of the Veda' — both in the sense of the Upanishads coming at the close of the Vedic corpus, and in the sense of representing its culminating teaching. Vedanta is not a single school but a family of philosophical traditions, all grounded in the Upanishads, Bhagavad Gita, and Brahma Sutras, that disagree with each other about the precise relationship between Brahman, the world, and the individual self.",
  },
  {
    slug: "nirguna-brahman",
    term: "Nirguna Brahman",
    devanagari: "निर्गुण ब्रह्म",
    level: "advanced",
    definition:
      "Brahman without attributes — the ultimate, unqualified reality as it is in itself, beyond any description, name, or form, including the description 'creator' or 'God.' Advaita treats nirguna Brahman as the final truth and saguna Brahman (Ishvara) as a real but provisional standpoint on the way to it.",
  },
  {
    slug: "saguna-brahman",
    term: "Saguna Brahman",
    devanagari: "सगुण ब्रह्म",
    level: "advanced",
    definition:
      "Brahman with attributes — Brahman as Ishvara, considered as creator, sustainer, and object of devotion, endowed with qualities like omniscience and compassion. Saguna Brahman is the appropriate and necessary standpoint for worship, ethics, and most spiritual practice, even though Advaita holds it to be logically secondary to the attributeless truth it points toward.",
  },
  {
    slug: "sadhana-chatushtaya",
    term: "Sadhana Chatushtaya",
    devanagari: "साधनचतुष्टय",
    level: "intermediate",
    definition:
      "The traditional 'four qualifications' considered prerequisite for taking up Vedantic study seriously: viveka (discrimination between the permanent and the impermanent), vairagya (dispassion toward the fruits of action here and hereafter), the shad-sampat or 'six treasures' (including calmness and self-control), and mumukshutva (an intense desire for liberation).",
  },
  {
    slug: "viveka",
    term: "Viveka",
    devanagari: "विवेक",
    level: "intermediate",
    definition:
      "Discrimination — specifically, the capacity to distinguish the permanent, real Self from the impermanent, changing not-self (body, mind, and world). Viveka is considered the foundational qualification for Vedantic inquiry: without it, a student cannot tell which parts of experience the teaching is actually talking about.",
  },
  {
    slug: "vairagya",
    term: "Vairagya",
    devanagari: "वैराग्य",
    level: "intermediate",
    definition:
      "Dispassion — a settled lack of craving for the results of action, whether worldly pleasures or heavenly rewards, arising from a clear-eyed recognition of their impermanence. Vairagya is not suppression or aversion but the natural consequence of viveka: once something is seen clearly as temporary, grasping at it loosens on its own.",
  },
  {
    slug: "mumukshutva",
    term: "Mumukshutva",
    devanagari: "मुमुक्षुत्व",
    level: "intermediate",
    definition:
      "An intense, settled longing for liberation (moksha) itself, rather than for any of the lesser goods liberation is sometimes confused with. Traditional teachers treat the strength of this longing as the single best predictor of whether Vedantic study will actually transform a student, rather than remain merely intellectual.",
  },
  {
    slug: "jnana-yoga",
    term: "Jnana Yoga",
    devanagari: "ज्ञानयोग",
    level: "intermediate",
    definition:
      "The 'path of knowledge' — the discipline of Self-inquiry, scriptural study, and reflection that Advaita treats as the direct means to liberation, since the problem to be solved (ignorance of one's true nature) is a cognitive one, correctable only by knowledge, not by action, however refined.",
  },
  {
    slug: "shravana-manana-nididhyasana",
    term: "Shravana, Manana, Nididhyasana",
    devanagari: "श्रवणमननिदिध्यासन",
    level: "intermediate",
    definition:
      "The three-stage traditional method of Vedantic study: shravana, hearing the teaching from a qualified teacher, especially the mahavakyas; manana, reasoning it through until intellectual doubts are resolved; and nididhyasana, sustained, meditative reflection until the teaching stops being a concept and becomes directly evident.",
  },
  {
    slug: "prakriti",
    term: "Prakriti",
    devanagari: "प्रकृति",
    level: "intermediate",
    definition:
      "Nature, or the material cause of the manifest world — the substrate of matter, energy, and mind considered as distinct from the Self (Purusha or Atman) that illuminates it. Advaita, unlike the dualist Sankhya school it borrows the term from, ultimately treats Prakriti itself as an appearance within, not alongside, Brahman.",
  },
  {
    slug: "purusha",
    term: "Purusha",
    devanagari: "पुरुष",
    level: "intermediate",
    definition:
      "The conscious principle or Self, as distinguished from Prakriti, unconscious matter-nature. In Sankhya philosophy Purusha and Prakriti are two eternally distinct realities; Vedanta absorbs the vocabulary but subordinates it to Brahman, treating both consciousness and matter as ultimately non-different from the one reality.",
  },
  {
    slug: "bhakti",
    term: "Bhakti",
    devanagari: "भक्ति",
    level: "intermediate",
    definition:
      "Devotion — loving orientation toward Ishvara (Brahman with attributes), expressed through worship, surrender, and remembrance. Advaita treats bhakti as a valid and often necessary preparatory path, purifying and steadying the mind for the more demanding work of Self-inquiry, rather than as opposed to jnana.",
  },
  {
    slug: "sannyasa",
    term: "Sannyasa",
    devanagari: "संन्यास",
    level: "intermediate",
    definition:
      "Formal renunciation of worldly life, family ties, and ritual obligation, traditionally the fourth and final stage (ashrama) of life, undertaken to pursue Self-knowledge without competing claims on one's attention. Shankaracharya, whose own teaching career began in sannyasa, is traditionally credited with organizing the Dashanami order of Advaita monastics.",
  },
  {
    slug: "acharya",
    term: "Acharya",
    devanagari: "आचार्य",
    level: "foundations",
    definition:
      "A teacher of high standing, one who not only knows the scriptures but embodies and transmits their meaning through personal conduct — hence its use as an honorific title, as in Shankaracharya, 'teacher Shankara.'",
  },
  {
    slug: "bhashya",
    term: "Bhashya",
    devanagari: "भाष्य",
    level: "advanced",
    definition:
      "A formal scholarly commentary on a scriptural text, typically composed line by line. Shankaracharya's bhashyas on the Upanishads, Bhagavad Gita, and Brahma Sutras (the prasthanatraya) are the foundational texts of the Advaita school; each later sub-tradition of Vedanta is likewise defined by its own founder's bhashya on the same three works.",
  },
];
