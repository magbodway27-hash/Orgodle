// Reagent Route · Organic Chemistry I · Chapters 6–11
// Load this file before game.js. Reagent labels are classroom shorthand.
// Every row is [id, section, reaction type, reagents, starting material, product, rule].
// Some rules describe a major product or mixture. Always validate a concrete route.
// Chapters 6–7: course PowerPoints. Chapters 8–11: Canvas items 295891,
// 295894, 295896, 295900. Related reagent variants are grouped by mechanism.

const reactionRows = [
  // Chapters 6–7: reaction overview and electrophilic addition
  ["radical-chlorination", "6.6, 10.2", "Radical chlorination", "Cl₂, hν", "Alkane", "Alkyl chloride", "Radical chain substitution. Multiple sites and overchlorination can give mixtures."],
  ["ester-hydrolysis", "6.1", "Ester hydrolysis", "H₂O, H⁺", "Ester", "Carboxylic acid + alcohol", "Water replaces the ester alkoxy group via nucleophilic acyl substitution."],
  ["triose-isomerization", "6.1", "Biological rearrangement", "Triose phosphate isomerase", "Dihydroxyacetone phosphate", "Glyceraldehyde 3-phosphate", "Reversible isomerization through an enediol(ate)."],
  ["hbr", "6.4, 7.7–7.11", "Electrophilic hydrohalogenation", "HBr", "Alkene", "Alkyl bromide", "Markovnikov addition via a carbocation. Check for hydride or alkyl shifts."],
  ["alkene-hcl", "7.7–7.11", "Electrophilic hydrohalogenation", "HCl", "Alkene", "Alkyl chloride", "Check Markovnikov orientation and carbocation rearrangements."],
  ["alkene-hi", "7.7–7.11", "Electrophilic hydrohalogenation", "HI", "Alkene", "Alkyl iodide", "Check Markovnikov orientation and carbocation rearrangements."],
  ["alkene-acid-hydration", "7.7, 8.4, 8.12–8.13", "Acid-catalyzed hydration", "H₂O, dilute H₂SO₄", "Alkene", "Alcohol", "Markovnikov hydration. Carbocation rearrangements and stereoisomer mixtures are possible."],

  // Chapter 8: alkene preparation, addition and oxidation
  ["alcohol-dehydration", "6.1, 8.1", "Alcohol dehydration", "H₂SO₄, heat", "Alcohol", "Alkene", "Loss of water. Secondary and tertiary substrates can react via a rearrangeable carbocation."],
  ["alkene-br2", "8.2", "Anti halogenation", "Br₂", "Alkene", "Vicinal dibromide", "Bromonium formation followed by backside attack."],
  ["alkene-cl2", "8.2", "Anti halogenation", "Cl₂", "Alkene", "Vicinal dichloride", "Chloronium formation followed by backside attack."],
  ["bromohydrin", "8.3", "Halohydrin formation", "Br₂, H₂O", "Alkene", "Bromohydrin", "Anti addition. OH generally ends up on the more substituted carbon."],
  ["chlorohydrin", "8.3", "Halohydrin formation", "Cl₂, H₂O", "Alkene", "Chlorohydrin", "Anti addition. OH generally ends up on the more substituted carbon."],
  ["bromohydrin-nbs", "8.3", "Halohydrin formation", "NBS, aqueous DMSO", "Alkene", "Bromohydrin", "This NBS condition provides bromine in water for addition across C=C."],
  ["oxymercuration", "8.4", "Oxymercuration–demercuration", "1. Hg(OAc)₂, H₂O/THF  2. NaBH₄", "Alkene", "Alcohol", "Markovnikov hydration without a free carbocation or skeletal rearrangement."],
  ["hydroboration", "8.5", "Hydroboration–oxidation", "1. BH₃·THF  2. H₂O₂, NaOH", "Alkene", "Alcohol", "Syn addition of H and OH. OH goes to the less substituted carbon."],
  ["palladium", "8.6, 9.5", "Catalytic hydrogenation", "H₂, Pd/C", "Alkene or alkyne", "Alkane", "Hydrogen adds on the catalyst surface. Ordinary Pd/C can reduce an alkyne completely."],
  ["epoxidation", "8.7", "Concerted epoxidation", "mCPBA", "Alkene", "Epoxide", "Oxygen transfer preserves the alkene’s relative substituent geometry."],
  ["halohydrin-epoxide", "8.7", "Intramolecular SN2", "NaOH", "Halohydrin", "Epoxide", "An alkoxide displaces the neighboring halide and closes the ring."],
  ["epoxide-hydrolysis", "8.7", "Acid-catalyzed epoxide opening", "H₃O⁺", "Epoxide", "Vicinal diol", "Water opens the protonated epoxide by backside attack, giving anti opening."],
  ["syn-diol", "8.7", "Syn dihydroxylation", "1. OsO₄  2. NaHSO₃, H₂O", "Alkene", "Vicinal diol", "Both OH groups add to the same face."],
  ["alkene-ozone", "8.8", "Reductive ozonolysis", "1. O₃  2. Zn, AcOH", "Alkene", "Aldehyde and/or ketone fragments", "Split C=C and replace each end with C=O. A terminal CH₂ gives formaldehyde."],
  ["alkene-permanganate", "8.8", "Oxidative alkene cleavage", "KMnO₄, acid, heat", "Alkene", "Ketones, carboxylic acids and/or CO₂", "A double-bond carbon with H is oxidized further. Terminal CH₂ can give CO₂."],
  ["diol-cleavage", "8.8", "Periodate cleavage", "HIO₄", "Vicinal diol", "Carbonyl fragments", "Break the bond joining the two OH-bearing carbons. A cyclic diol may give one open-chain product."],
  ["dichlorocarbene", "8.9", "Dichlorocarbene cyclopropanation", "CHCl₃, KOH", "Alkene", "gem-Dichlorocyclopropane", "Adds a CCl₂ unit across the double bond and preserves alkene geometry."],
  ["simmons-smith", "8.9", "Simmons–Smith cyclopropanation", "CH₂I₂, Zn(Cu)", "Alkene", "Cyclopropane derivative", "Adds CH₂ across the alkene and preserves relative substituent geometry."],
  ["radical-polymerization", "6.6, 8.10", "Radical chain-growth polymerization", "Radical initiator, e.g. benzoyl peroxide", "Suitable vinyl monomer", "Addition polymer", "Use as a study card. Products have a distribution of chain lengths."],
  ["biological-radical-addition", "8.11", "Enzyme-mediated radical addition", "Enzyme-specific radical system", "Enzyme-bound alkene substrate", "Enzyme-specific radical adduct", "Study card. Specify the enzyme and substrate before using in a puzzle."],

  // Chapter 9: alkynes and carbon–carbon bond formation
  ["dihalide-elimination", "9.2", "Double dehydrohalogenation", "1. Excess NaNH₂  2. H₂O", "Suitable vicinal dihalide", "Alkyne", "Two eliminations form the triple bond. Quench restores H to a terminal acetylide."],
  ["alkyne-hbr-one", "9.3", "Alkyne hydrohalogenation", "HBr, 1 equiv", "Alkyne", "Vinyl bromide", "For a terminal alkyne, Br generally goes to the internal carbon."],
  ["alkyne-hbr-two", "9.3", "Alkyne double hydrohalogenation", "HBr, 2 equiv", "Terminal alkyne", "gem-Dibromide", "Both bromines end up on the same carbon."],
  ["alkyne-hcl-one", "9.3", "Alkyne hydrohalogenation", "HCl, 1 equiv", "Alkyne", "Vinyl chloride", "Internal unsymmetrical alkynes can give regioisomer mixtures."],
  ["alkyne-hcl-two", "9.3", "Alkyne double hydrohalogenation", "HCl, 2 equiv", "Terminal alkyne", "gem-Dichloride", "Both chlorines end up on the same carbon."],
  ["alkyne-br2-one", "9.3", "Alkyne halogenation", "Br₂, 1 equiv", "Alkyne", "Dibromoalkene", "One equivalent adds to the triple bond. Anti addition is common."],
  ["alkyne-br2-two", "9.3", "Alkyne double halogenation", "Br₂, 2 equiv", "Alkyne", "Tetrabromoalkane", "Two equivalents consume both π bonds."],
  ["alkyne-cl2-one", "9.3", "Alkyne halogenation", "Cl₂, 1 equiv", "Alkyne", "Dichloroalkene", "One equivalent retains a double bond."],
  ["alkyne-cl2-two", "9.3", "Alkyne double halogenation", "Cl₂, 2 equiv", "Alkyne", "Tetrachloroalkane", "Two equivalents consume both π bonds."],
  ["alkyne-mercury", "9.4", "Mercury-catalyzed hydration", "HgSO₄, H₂SO₄, H₂O", "Terminal alkyne other than acetylene", "Methyl ketone", "Markovnikov hydration forms an enol that tautomerizes. Unsymmetrical internal alkynes may yield mixtures."],
  ["alkyne-hydroboration", "9.4", "Alkyne hydroboration–oxidation", "1. (Sia)₂BH  2. H₂O₂, NaOH", "Terminal alkyne", "Aldehyde", "A bulky borane limits repeat addition. The enol tautomerizes to an aldehyde."],
  ["lindlar", "9.5", "Partial catalytic hydrogenation", "H₂, Lindlar catalyst", "Alkyne", "Alkene", "Syn reduction. An internal alkyne gives the cis alkene."],
  ["alkyne-trans", "9.5", "Dissolving-metal reduction", "Li, NH₃(l)", "Internal alkyne", "trans Alkene", "The net addition is anti. Use an internal alkyne to test cis versus trans."],
  ["alkyne-cleavage", "9.6", "Oxidative alkyne cleavage", "O₃, then H₂O", "Alkyne", "Carboxylic acids and/or CO₂", "An internal alkyne gives acids. A terminal carbon is oxidized to CO₂."],
  ["acetylide-formation", "9.7", "Terminal alkyne deprotonation", "NaNH₂", "Terminal alkyne", "Acetylide anion", "Only a terminal alkyne has the required C≡C–H proton."],
  ["acetylide-alkylation", "9.8, 11.3", "SN2 carbon–carbon bond formation", "Methyl or primary alkyl halide", "Acetylide anion", "Extended alkyne", "Attack the alkyl halide carbon. Secondary or tertiary halides favor elimination."],
  ["acetylide", "9.8, 11.3", "SN2 carbon–carbon bond formation", "Sodium acetylide (Na⁺ ⁻C≡CH)", "Methyl or unhindered primary alkyl halide", "Terminal alkyne", "The acetylide contributes two carbons. This is the same reaction viewed from the alkyl-halide substrate."],

  // Chapter 10: organohalides, Grignard reagents and coupling
  ["allylic-bromination", "10.3–10.4", "Radical allylic bromination", "NBS, hν", "Alkene with allylic H", "Allylic bromide", "Replace allylic H and retain a double bond. Radical resonance can give several products."],
  ["alcohol-hx", "10.5, 11.5", "Alcohol substitution", "HX, e.g. HCl or HBr", "Suitable alcohol", "Alkyl halide", "Protonation activates OH. Tertiary alcohols readily react by SN1."],
  ["alcohol-socl2", "10.5", "Alcohol chlorination", "SOCl₂, pyridine", "Primary or secondary alcohol", "Alkyl chloride", "Replaces OH with Cl. Pyridine conditions favor inversion at a reacting stereocenter."],
  ["alcohol-pbr3", "10.5", "Alcohol bromination", "PBr₃", "Primary or secondary alcohol", "Alkyl bromide", "Substitution at carbon gives inversion if that carbon is stereogenic."],
  ["alcohol-hf", "10.5", "Alcohol fluorination", "HF–pyridine", "Suitable primary or secondary alcohol", "Alkyl fluoride", "Net replacement of OH by F."],
  ["grignard-formation", "10.6", "Grignard reagent formation", "Mg, dry ether", "Suitable organic halide", "Organomagnesium halide", "The carbon bonded to Mg behaves as a strong base and nucleophile."],
  ["grignard-protonation", "10.6", "Grignard protonation", "H₂O", "Organomagnesium halide", "Hydrocarbon", "Replaces C–MgX with C–H."],
  ["gilman-formation", "10.7", "Gilman reagent formation", "CuI", "Organolithium reagent", "Lithium diorganocuprate", "Two organic groups transfer to copper in the textbook preparation."],
  ["gilman-coupling", "10.7", "Organocuprate coupling", "R₂CuLi", "Suitable alkyl, vinyl or aryl halide", "Carbon–carbon coupled product", "One organic group from the cuprate is transferred to the partner."],
  ["suzuki-coupling", "10.7", "Suzuki–Miyaura coupling", "Organoboronic acid, Pd catalyst, base", "Suitable aryl or vinyl halide", "Carbon–carbon coupled product", "Forms a bond between the carbon bearing the halide and the carbon bearing boron."],

  // Chapter 11: substitution and elimination
  ["tosylation", "11.3", "Alcohol activation", "TsCl, pyridine", "Alcohol", "Alkyl tosylate", "Reaction occurs at oxygen. Configuration at carbon is retained during activation."],
  ["sn2-iodide", "11.2–11.3", "SN2 halide exchange", "NaI, acetone", "Suitable primary alkyl chloride or bromide", "Alkyl iodide", "Backside attack. Acetone favors substitution and helps drive halide exchange."],
  ["sn2-hydroxide", "11.2–11.3", "SN2 substitution", "NaOH, aqueous conditions", "Unhindered primary alkyl halide", "Alcohol", "Check competition with E2, especially as substitution increases."],
  ["cyanide", "11.2–11.3", "SN2 cyanide substitution", "NaCN, polar aprotic solvent", "Unhindered primary alkyl halide", "Nitrile", "Cyanide attacks through carbon and adds one carbon to the chain."],
  ["sn2-acetate", "11.2–11.3", "SN2 acetate substitution", "Potassium acetate", "Unhindered primary alkyl halide", "Alkyl acetate ester", "Acetate replaces the leaving group through oxygen."],
  ["sn2-alkoxide", "11.2–11.3", "SN2 ether formation", "Sodium alkoxide (NaOR)", "Methyl or unhindered primary alkyl halide", "Ether", "Use the less hindered alkyl partner as the electrophile to reduce E2 competition."],
  ["sn2-hydrosulfide", "11.3", "SN2 sulfur substitution", "NaSH", "Unhindered primary alkyl halide", "Thiol", "Hydrosulfide attacks through sulfur."],
  ["sn1-water", "11.4–11.5", "SN1 solvolysis", "H₂O", "Suitable tertiary alkyl halide", "Alcohol", "Ionization precedes attack. Rearrangement, E1 and partial racemization can occur."],
  ["sn1-alcohol", "11.4–11.5", "SN1 solvolysis", "CH₃OH (solvent)", "Suitable tertiary alkyl halide", "Methyl ether", "Methanol traps the carbocation. Elimination can compete."],
  ["biological-methyl-transfer", "11.6", "Biological SN2 methyl transfer", "SAM, phenylethanolamine N-methyltransferase", "Norepinephrine", "Epinephrine", "Nitrogen attacks the methyl group on SAM."],
  ["e2-koh", "8.1, 11.7–11.9", "E2 dehydrohalogenation", "KOH, ethanol", "Alkyl halide with β-H", "Alkene", "A β-H and leaving group must align anti-periplanar. In a cyclohexane chair this means trans-diaxial."],
  ["e2-small-base", "11.7–11.9", "E2 elimination", "NaOEt, EtOH, heat", "Suitable alkyl halide with β-H", "Alkene", "The more substituted alkene often predominates when the required geometry is available."],
  ["e2-bulky-base", "11.7–11.9", "E2 with a bulky base", "KOtBu, tBuOH, heat", "Suitable alkyl halide with β-H", "Alkene", "A bulky base often favors access to the less hindered β-H. Check geometry first."],
  ["e1-solvolysis", "11.10", "E1 elimination", "Polar protic solvent, heat", "Substrate that forms a stable carbocation", "Alkene", "The leaving group departs first. Rearrangement and competing SN1 are possible."],
  ["e1cb", "11.10", "E1cB elimination", "Base, e.g. OH⁻", "Suitable β-hydroxy carbonyl", "α,β-Unsaturated carbonyl", "Remove the acidic proton first. The resulting anion expels the poor leaving group."],
  ["biological-elimination", "11.11", "Biological elimination", "Enolase", "2-Phosphoglycerate", "Phosphoenolpyruvate + H₂O", "Enzyme-catalyzed dehydration in glycolysis."]
];

const reactionBank = Object.freeze(Object.fromEntries(reactionRows.map(
  ([id, section, type, label, substrate, product, rule]) => [
    id, Object.freeze({ id, section, type, label, substrate, product, rule })
  ]
)));

// Optional starter cards from the original hexanal game.
// DMP and Jones reagent are kept here separately from the slide catalog.
const starterCards = {
  dmp: { id: "dmp", label: "Dess–Martin periodinane (DMP)", type: "Alcohol oxidation" },
  jones: { id: "jones", label: "Jones reagent", type: "Alcohol oxidation" }
};

// Accepts card IDs in the order you want them displayed in the game.
function makeReactionCards(ids) {
  if (new Set(ids).size !== ids.length) {
    throw new Error("A card ID appears more than once in this puzzle.");
  }

  return ids.map(id => {
    const card = reactionBank[id] ?? starterCards[id];
    if (!card || card.id !== id) throw new Error("Unknown reaction card: " + id);
    return card;
  });
}

// Makes the exact id-to-type object used by the six-tile board.
function makeReactionTypes(cards) {
  return Object.fromEntries(cards.map(card => [card.id, card.type]));
}

// Example call for the existing hexanal puzzle:
// makeReactionCards(["hbr", "dmp", "acetylide", "jones",
//   "hydroboration", "cyanide", "lindlar", "palladium"]);

// Orgodle — puzzle data and game controls
const cards = {
  ...reactionBank, ...starterCards,
  "ethyl-alkylation": {label: "1. NaNH₂  2. CH₃CH₂Br", type: "Acetylide alkylation"},
  "aldehyde-reduction": {label: "1. NaBH₄  2. Aqueous workup", type: "Aldehyde reduction"},
  "nitrile-hydrolysis": {label: "H₃O⁺, heat", type: "Nitrile hydrolysis"}
};

const molecules = {
  bromobutane: ["1-Bromobutane", "CH₃(CH₂)₃Br"],
  hexyne: ["1-Hexyne", "HC≡C(CH₂)₃CH₃"],
  hexene: ["1-Hexene", "CH₂=CH(CH₂)₃CH₃"],
  hexanol: ["1-Hexanol", "CH₃(CH₂)₅OH"],
  hexanal: ["Hexanal", "CH₃(CH₂)₄CHO"],
  bromohexane: ["1-Bromohexane", "CH₃(CH₂)₅Br"],
  heptanenitrile: ["Heptanenitrile", "CH₃(CH₂)₅C≡N"],
  cyclohexanol: ["Cyclohexanol"],
  cyclohexene: ["Cyclohexene"],
  cyclohexeneOxide: ["Cyclohexene oxide"],
  transCyclohexanediol: ["trans-Cyclohexane-1,2-diol"],
  hexanedial: ["Hexane-1,6-dial", "OHC(CH₂)₄CHO"],
  dibromobutane: ["1,2-Dibromobutane", "BrCH₂CH(Br)CH₂CH₃"],
  butyne: ["1-Butyne", "HC≡CCH₂CH₃"],
  hex3yne: ["3-Hexyne", "CH₃CH₂C≡CCH₂CH₃"],
  cisHex3ene: ["cis-3-Hexene", "cis-CH₃CH₂CH=CHCH₂CH₃"],
  propanal: ["Propanal", "CH₃CH₂CHO"],
  bromopropane: ["1-Bromopropane", "CH₃CH₂CH₂Br"],
  pentyne: ["1-Pentyne", "HC≡CCH₂CH₂CH₃"],
  pentene: ["1-Pentene", "CH₂=CHCH₂CH₂CH₃"],
  penteneOxide: ["1,2-Epoxypentane"],
  pentanediol: ["Pentane-1,2-diol", "HOCH₂CH(OH)CH₂CH₂CH₃"],
  butanal: ["Butanal", "CH₃CH₂CH₂CHO"],
  butanol: ["1-Butanol", "CH₃CH₂CH₂CH₂OH"],
  hexanone: ["Hexan-2-one", "CH₃C(=O)CH₂CH₂CH₂CH₃"],
  pentanol: ["1-Pentanol", "CH₃(CH₂)₄OH"],
  pentylTosylate: ["Pentyl tosylate", "CH₃(CH₂)₄OTs"],
  hexanenitrile: ["Hexanenitrile", "CH₃(CH₂)₄C≡N"],
  hexanoicAcid: ["Hexanoic acid", "CH₃(CH₂)₄COOH"],
  but2yne: ["2-Butyne", "CH₃C≡CCH₃"],
  transBut2ene: ["trans-2-Butene", "trans-CH₃CH=CHCH₃"],
  racemicButanediol: ["Racemic butane-2,3-diol", "CH₃CH(OH)CH(OH)CH₃"],
  ethanal: ["Ethanal", "CH₃CHO"], ethanol: ["Ethanol", "CH₃CH₂OH"],
  cyclopentanol: ["Cyclopentanol"],
  cyclopentene: ["Cyclopentene"],
  cyclopentaneBromohydrin: ["trans-2-Bromocyclopentan-1-ol"],
  cyclopenteneOxide: ["Cyclopentene oxide"],
  transCyclopentanediol: ["trans-Cyclopentane-1,2-diol"],
  bromoethane: ["Bromoethane", "CH₃CH₂Br"],
  butylTosylate: ["Butyl tosylate", "CH₃(CH₂)₃OTs"]
};

// Use line structures for the original molecules, rings, and epoxides.
// Other acyclic compounds use condensed formulas.
const ring5 = "M73 30 H101 L111 48 L87 63 L63 48 Z";
const ring6 = "M73 30 H101 L113 48 L101 65 H73 L61 48 Z";
const bond = d => '<path d="' + d + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>';
const atom = (x, y, label) => '<text x="' + x + '" y="' + y + '">' + label + '</text>';
const wedge = '<polygon points="73,30 61,17 70,13"/>';
const dash = bond("M102 27 L104 28 M103 23 L107 25 M104 19 L110 22 M105 15 L113 19");
const lineDrawings = {
  bromobutane: bond("M18 43 L44 27 L70 43 L96 27 L117 39") + atom(121,45,"Br"),
  hexyne: bond("M18 43 H48 L72 27 L96 43 L120 27 L144 43 M18 39 H48 M18 47 H48"),
  hexene: bond("M18 27 L44 43 L70 27 L96 43 L122 27 L148 43 M20 33 L40 46"),
  hexanol: bond("M18 43 L42 27 L66 43 L90 27 L114 43 L138 27 L153 37") + atom(157,44,"OH"),
  hexanal: bond("M18 43 L42 27 L66 43 L90 27 L114 43 L138 27 M136 28 V15 M141 28 V15 M138 27 L154 38") + atom(133,13,"O") + atom(158,47,"H"),
  bromohexane: bond("M18 43 L42 27 L66 43 L90 27 L114 43 L138 27 L153 37") + atom(157,44,"Br"),
  heptanenitrile: bond("M12 43 L35 27 L58 43 L81 27 L104 43 L127 29 H161 M127 25 H161 M127 33 H161") + atom(165,34,"N"),
  cyclohexanol: bond(ring6 + " M73 30 L65 17") + atom(52,14,"OH"),
  cyclohexene: bond(ring6 + " M76 35 H98"),
  cyclohexeneOxide: bond(ring6 + " M73 30 L82 17 M101 30 L92 17") + atom(81,14,"O"),
  transCyclohexanediol: bond(ring6) + wedge + dash + atom(45,14,"OH") + atom(114,15,"OH"),
  cyclopentanol: bond(ring5 + " M73 30 L65 17") + atom(52,14,"OH"),
  cyclopentene: bond(ring5 + " M76 35 H98"),
  cyclopenteneOxide: bond(ring5 + " M73 30 L82 17 M101 30 L92 17") + atom(81,14,"O"),
  cyclopentaneBromohydrin: bond(ring5) + wedge + dash + atom(45,14,"OH") + atom(114,15,"Br"),
  transCyclopentanediol: bond(ring5) + wedge + dash + atom(45,14,"OH") + atom(114,15,"OH"),
  penteneOxide: bond("M31 39 H60 L84 26 L108 39 L132 26 M31 39 L40 22 M60 39 L51 22") + atom(40,19,"O")
};

// Each step gives the card ID, the resulting molecule, and the explanation.
const puzzles = [
  {
    start: "bromobutane", target: "hexanal",
    bank: ["epoxidation","dmp","acetylide","diol-cleavage","hydroboration","cyanide","lindlar","palladium"],
    steps: [
      ["acetylide","hexyne","Acetylide replaces bromide by SN2 and adds two carbons."],
      ["lindlar","hexene","Partial hydrogenation stops at the alkene."],
      ["hydroboration","hexanol","Hydroboration–oxidation places OH on the terminal carbon."],
      ["dmp","hexanal","DMP oxidizes the primary alcohol to an aldehyde."]
    ],
    hints: ["Which card adds two carbons?","Which catalyst stops at the alkene?","What functional group do you oxidize to make the aldehyde?"],
    question: "What would H₂, Pd/C give in step 2?",
    answer: "Hexane. Complete hydrogenation removes the double bond needed in step 3."
  },
  {
    start: "hexyne", target: "heptanenitrile",
    bank: ["cyanide","alkene-br2","hydroboration","alcohol-pbr3","alkyne-mercury","lindlar","palladium","e2-koh"],
    steps: [
      ["lindlar","hexene","Partial hydrogenation gives the terminal alkene."],
      ["hydroboration","hexanol","Hydroboration–oxidation gives a primary alcohol."],
      ["alcohol-pbr3","bromohexane","PBr₃ replaces OH with Br."],
      ["cyanide","heptanenitrile","Cyanide displaces bromide and adds one carbon."]
    ],
    hints: ["Which card supplies the extra carbon?","Which leaving group can cyanide replace?","Make an alkene, then place OH on the terminal carbon."],
    question: "Where does the seventh carbon come from?",
    answer: "Cyanide contributes the carbon in C≡N."
  },
  {
    start: "cyclohexanol", target: "hexanedial",
    bank: ["epoxide-hydrolysis","palladium","diol-cleavage","hbr","epoxidation","cyanide","alcohol-dehydration","alcohol-pbr3"],
    steps: [
      ["alcohol-dehydration","cyclohexene","Acid and heat remove water to form the alkene."],
      ["epoxidation","cyclohexeneOxide","mCPBA transfers oxygen across the double bond."],
      ["epoxide-hydrolysis","transCyclohexanediol","Backside opening gives the trans vicinal diol."],
      ["diol-cleavage","hexanedial","Periodate opens the ring by cleaving between the OH-bearing carbons."]
    ],
    hints: ["All six carbons remain, but the target is an open chain.","Which reagent cleaves a vicinal diol?","Make the vicinal diol by opening an epoxide."],
    question: "Why does cleavage give a single open-chain molecule?",
    answer: "The two ends are still connected by the other side of the former ring."
  },
  {
    start: "dibromobutane", target: "propanal",
    bank: ["alkene-ozone","alkyne-mercury","lindlar","palladium","ethyl-alkylation","alcohol-pbr3","dihalide-elimination","dmp"],
    steps: [
      ["dihalide-elimination","butyne","Double elimination gives the triple bond. Water reprotonates the terminal acetylide."],
      ["ethyl-alkylation","hex3yne","Deprotonation and SN2 with bromoethane add two carbons."],
      ["lindlar","cisHex3ene","Partial hydrogenation gives the cis alkene."],
      ["alkene-ozone","propanal","Reductive ozonolysis gives two molecules of propanal."]
    ],
    hints: ["What does double elimination make?","Look for a symmetrical six-carbon alkene that splits into two identical fragments.","Add an ethyl group before reducing the alkyne."],
    question: "How many propanal molecules form per molecule of cis-3-hexene?",
    answer: "Two, because the double bond has identical groups at either end."
  },
  {
    start: "bromopropane", target: "pentanediol",
    bank: ["epoxidation","alkyne-mercury","acetylide","palladium","epoxide-hydrolysis","cyanide","lindlar","jones"],
    steps: [
      ["acetylide","pentyne","Acetylide replaces bromide by SN2 and extends the chain."],
      ["lindlar","pentene","Partial hydrogenation gives the terminal alkene."],
      ["epoxidation","penteneOxide","mCPBA forms the three-membered epoxide."],
      ["epoxide-hydrolysis","pentanediol","Water opens the epoxide to give the vicinal diol as a racemic mixture."]
    ],
    hints: ["The product has two extra carbons.","Which card turns a double bond into an epoxide?","Which condition opens the epoxide with water?"],
    question: "What tells you that the precursor alkene was terminal?",
    answer: "The neighboring OH groups mark the original double-bond carbons, and one is at the end of the chain."
  },
  {
    start: "butanal", target: "hexanone",
    bank: ["alkyne-mercury","jones","alcohol-pbr3","cyanide","aldehyde-reduction","palladium","acetylide","alkyne-hydroboration"],
    steps: [
      ["aldehyde-reduction","butanol","Sodium borohydride reduces the aldehyde to a primary alcohol."],
      ["alcohol-pbr3","bromobutane","PBr₃ replaces OH with bromide."],
      ["acetylide","hexyne","Acetylide adds two carbons by SN2."],
      ["alkyne-mercury","hexanone","The Markovnikov enol tautomerizes to the methyl ketone."]
    ],
    hints: ["What reduces an aldehyde to a primary alcohol?","Install a leaving group before adding two carbons.","Which alkyne hydration gives a methyl ketone?"],
    question: "What would alkyne hydroboration–oxidation give in the last step?",
    answer: "Hexanal. That hydration places oxygen at the terminal carbon."
  },
  {
    start: "pentene", target: "hexanoicAcid",
    bank: ["hbr","cyanide","hydroboration","palladium","nitrile-hydrolysis","epoxidation","tosylation","dmp"],
    steps: [
      ["hydroboration","pentanol","Hydroboration–oxidation puts OH at the end of the chain."],
      ["tosylation","pentylTosylate","Tosylation converts OH into a good leaving group."],
      ["cyanide","hexanenitrile","Cyanide replaces the tosylate and adds a carbon."],
      ["nitrile-hydrolysis","hexanoicAcid","Acidic hydrolysis converts the nitrile into a carboxylic acid."]
    ],
    hints: ["Which card adds exactly one carbon?","Make a primary alcohol from the terminal alkene.","Convert OH into a tosylate before substitution."],
    question: "Which reagent supplies the final carboxyl carbon?",
    answer: "Cyanide supplies the carbon that first appears in the nitrile."
  },
  {
    start: "but2yne", target: "ethanol",
    bank: ["syn-diol","palladium","diol-cleavage","alkyne-trans","alkyne-mercury","dmp","aldehyde-reduction","alkene-cl2"],
    steps: [
      ["alkyne-trans","transBut2ene","Dissolving-metal reduction gives the trans alkene."],
      ["syn-diol","racemicButanediol","Syn addition gives the (2R,3R) and (2S,3S) enantiomers."],
      ["diol-cleavage","ethanal","Periodate cleaves the diol into two molecules of ethanal."],
      ["aldehyde-reduction","ethanol","Sodium borohydride reduces ethanal to ethanol."]
    ],
    hints: ["Split a symmetrical four-carbon intermediate into two-carbon fragments.","Periodate needs neighboring OH groups.","Reduce the aldehyde after cleavage."],
    question: "How many theoretical molecules of ethanol come from one molecule of 2-butyne?",
    answer: "Two, because cleavage yields two ethanal molecules."
  },
  {
    start: "cyclopentanol", target: "transCyclopentanediol",
    bank: ["epoxide-hydrolysis","alcohol-pbr3","bromohydrin","palladium","alcohol-dehydration","alkene-cl2","halohydrin-epoxide","dmp"],
    steps: [
      ["alcohol-dehydration","cyclopentene","Dehydration forms the cyclic alkene."],
      ["bromohydrin","cyclopentaneBromohydrin","Backside attack on bromonium gives the trans bromohydrin."],
      ["halohydrin-epoxide","cyclopenteneOxide","The alkoxide displaces bromide by intramolecular SN2."],
      ["epoxide-hydrolysis","transCyclopentanediol","Backside opening places the OH groups on opposite faces."]
    ],
    hints: ["Start by making a cyclic alkene.","Which card adds Br and OH across a double bond?","Make and open an epoxide."],
    question: "What gives the final OH groups their trans relationship?",
    answer: "Water attacks from the opposite face of the epoxide oxygen."
  },
  {
    start: "bromoethane", target: "butylTosylate",
    bank: ["tosylation","acetylide","alkyne-mercury","palladium","aldehyde-reduction","alcohol-pbr3","alkyne-hydroboration","dmp"],
    steps: [
      ["acetylide","butyne","Acetylide substitutes for bromide and contributes two carbons."],
      ["alkyne-hydroboration","butanal","The terminal enol tautomerizes to butanal."],
      ["aldehyde-reduction","butanol","Sodium borohydride reduces butanal to 1-butanol."],
      ["tosylation","butylTosylate","TsCl and pyridine convert OH into OTs."]
    ],
    hints: ["Add two carbons to bromoethane.","Choose the alkyne hydration that gives a terminal aldehyde.","Reduce the aldehyde, then make OTs."],
    question: "Why would mercury-catalyzed hydration give the wrong tosylate?",
    answer: "It gives butan-2-one. Reduction and tosylation would put OTs on carbon 2."
  }
];

function startOrgodle() {
  const byId = id => document.getElementById(id);
  const slots = byId("slots");
  const bank = byId("bank");
  const submit = byId("submit");
  const hintButton = byId("hint");
  const returnButton = byId("return-card");
  const maxGuesses = 6;
  const feedback = {
    green: "✓ Correct and locked",
    yellow: "↔ Correct card, wrong step",
    gray: "× Returns to the bank"
  };

  let puzzleIndex = 0;
  let route, attempts, hintsUsed, selected, dragged, checking, gameOver, timer;
  const active = () => puzzles[puzzleIndex];
  const positionOf = id => route.findIndex(tile => tile?.id === id);
  const blocked = () => checking || gameOver;

  function structure(id) {
    const [name, formula] = molecules[id];
    const drawing = lineDrawings[id]
      ?? '<text x="95" y="36" text-anchor="middle">' + formula + '</text>';
    return '<svg class="molecule" viewBox="0 0 190 70" role="img" aria-label="' +
      name + '" fill="currentColor" font-size="14">' + drawing + '</svg>';
  }

  function addText(parent, tag, value) {
    const node = document.createElement(tag);
    node.textContent = value;
    parent.append(node);
    return node;
  }

  function button(className) {
    const node = document.createElement("button");
    node.type = "button";
    node.className = className;
    return node;
  }

  function showCard(node, id) {
    addText(node, "strong", cards[id].label);
    addText(node, "small", cards[id].type);
    node.classList.toggle("selected", selected === id);
    node.setAttribute("aria-pressed", String(selected === id));
  }

  function makeDraggable(node, id) {
    node.draggable = true;
    node.addEventListener("dragstart", event => {
      dragged = id;
      event.dataTransfer.setData("text/plain", id);
      event.dataTransfer.effectAllowed = "move";
    });
    node.addEventListener("dragend", () => { dragged = null; });
  }

  function acceptDrop(node, receive) {
    node.addEventListener("dragover", event => {
      if (!dragged || blocked()) return;
      event.preventDefault();
      event.dataTransfer.dropEffect = "move";
    });
    node.addEventListener("drop", event => {
      if (!dragged || blocked()) return;
      event.preventDefault();
      const id = dragged;
      dragged = null;
      receive(id);
    });
  }

  function focusCard(id) {
    bank.querySelector('[data-card-id="' + id + '"]')?.focus();
  }

  function move(id, destination) {
    if (blocked()) return;
    const source = positionOf(id);
    const displaced = route[destination];
    if (route[source]?.color === "green" || displaced?.color === "green") return;

    if (source !== destination) {
      if (source >= 0) route[source] = displaced ? {id: displaced.id} : null;
      route[destination] = {id};
    }
    selected = null;
    render();
    slots.children[destination].focus();
  }

  function returnCard(id) {
    const source = positionOf(id);
    if (blocked() || source < 0 || route[source].color === "green") return;
    route[source] = null;
    selected = null;
    render();
    focusCard(id);
  }

  function render() {
    slots.replaceChildren();
    bank.replaceChildren();

    route.forEach((tile, index) => {
      const node = button("tile");
      node.disabled = blocked() || tile?.color === "green";
      if (tile) {
        showCard(node, tile.id);
        if (tile.color) {
          node.classList.add(tile.color);
          addText(node, "small", feedback[tile.color]);
        }
        if (!node.disabled) makeDraggable(node, tile.id);
      } else {
        node.classList.add("empty");
        node.textContent = "Step " + (index + 1);
      }

      if (!node.disabled) {
        acceptDrop(node, id => move(id, index));
        node.addEventListener("click", () => {
          if (selected && selected !== tile?.id) {
            move(selected, index);
          } else if (tile) {
            selected = selected === tile.id ? null : tile.id;
            render();
            slots.children[index].focus();
          }
        });
      }
      slots.append(node);
    });

    for (const id of active().bank) {
      const node = button("card");
      node.dataset.cardId = id;
      node.disabled = blocked() || positionOf(id) >= 0;
      showCard(node, id);
      if (!node.disabled) makeDraggable(node, id);
      node.addEventListener("click", () => {
        selected = selected === id ? null : id;
        render();
        focusCard(id);
      });
      bank.append(node);
    }

    submit.disabled = blocked() || route.includes(null);
    hintButton.disabled = blocked() || hintsUsed === active().hints.length;
    returnButton.disabled = blocked() || positionOf(selected) < 0;
  }

  function recordGuess() {
    const entry = document.createElement("li");
    const row = document.createElement("div");
    row.className = "guess-row";
    for (const tile of route) {
      const result = addText(row, "span", cards[tile.id].label + " · " + feedback[tile.color]);
      result.className = tile.color;
    }
    entry.append(row);
    byId("history").append(entry);
  }

  function revealSolution() {
    const puzzle = active();
    for (const [id, product, explanation] of puzzle.steps) {
      const item = document.createElement("li");
      addText(item, "strong", cards[id].label + " → " + molecules[product][0]);
      const drawing = document.createElement("div");
      drawing.innerHTML = structure(product);
      item.append(drawing);
      addText(item, "p", explanation);
      byId("steps").append(item);
    }
    byId("question").textContent = puzzle.question;
    byId("answer").textContent = puzzle.answer;
    byId("review").hidden = false;
    byId("review-title").focus();
  }

  function finishGuess(won) {
    route = route.map(tile => tile.color === "gray" ? null : tile);
    checking = false;
    gameOver = won || attempts === maxGuesses;
    const remaining = maxGuesses - attempts;
    if (won) {
      byId("status").textContent = "Solved in " + attempts + " of " + maxGuesses + " guesses!";
    } else if (gameOver) {
      byId("status").textContent = "You used all six guesses. The solution is below.";
    } else {
      byId("status").textContent = remaining + (remaining === 1 ? " guess left." : " guesses left.");
    }
    render();
    if (gameOver) revealSolution();
    else bank.querySelector("button:enabled")?.focus();
  }

  function submitGuess() {
    if (blocked() || route.includes(null)) return;
    const solution = active().steps.map(([id]) => id);
    attempts += 1;
    selected = null;

    route = route.map(({id}, index) => {
      if (id === solution[index]) return {id, color: "green"};
      return {id, color: solution.includes(id) ? "yellow" : "gray"};
    });
    recordGuess();
    const won = route.every(tile => tile.color === "green");

    if (route.some(tile => tile.color === "gray")) {
      checking = true;
      byId("status").textContent = "Returning incorrect cards to the bank.";
      render();
      timer = setTimeout(() => finishGuess(won), 550);
    } else {
      finishGuess(won);
    }
  }

  function resetPuzzle() {
    clearTimeout(timer);
    route = Array(active().steps.length).fill(null);
    attempts = 0;
    hintsUsed = 0;
    selected = null;
    dragged = null;
    checking = false;
    gameOver = false;

    byId("history").replaceChildren();
    byId("steps").replaceChildren();
    byId("review").hidden = true;
    byId("hint-text").hidden = true;
    byId("check").open = false;
    byId("check").querySelector("details").open = false;
    byId("status").textContent = maxGuesses + " guesses left.";
    render();
  }

  function loadPuzzle() {
    const {start, target} = active();
    byId("puzzle-number").textContent = "Puzzle " + (puzzleIndex + 1) + " of " + puzzles.length;
    byId("start-name").textContent = molecules[start][0];
    byId("target-name").textContent = molecules[target][0];
    byId("start-structure").innerHTML = structure(start);
    byId("target-structure").innerHTML = structure(target);
    resetPuzzle();
  }

  submit.addEventListener("click", submitGuess);
  returnButton.addEventListener("click", () => returnCard(selected));
  byId("reset").addEventListener("click", resetPuzzle);
  byId("next").addEventListener("click", () => {
    puzzleIndex = (puzzleIndex + 1) % puzzles.length;
    loadPuzzle();
  });
  hintButton.addEventListener("click", () => {
    if (blocked() || hintsUsed >= active().hints.length) return;
    const hint = byId("hint-text");
    hint.textContent = "Hint " + (hintsUsed + 1) + " — " + active().hints[hintsUsed];
    hint.hidden = false;
    hintsUsed += 1;
    hintButton.disabled = hintsUsed === active().hints.length;
  });

  acceptDrop(bank, returnCard);
  loadPuzzle();
}

startOrgodle();
