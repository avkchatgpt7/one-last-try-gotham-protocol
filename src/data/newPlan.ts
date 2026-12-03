import type { Subject } from "./types";

const RAW =[
  {
    "id": "neuro",
    "name": "Neuroanatomy",
    "code": "THE GRID",
    "tag": "Map the nervous system, one pathway at a time.",
    "hue": "#78baff",
    "protocol": [
      [
        "Anchor sheet",
        "Draw before reading; maintain a one-page spatial map and pathway page."
      ],
      [
        "Cranial nerve card",
        "Nuclei → brainstem exit → skull foramen → branches/course → function → lesion sign."
      ],
      [
        "Spatial method",
        "Draw axial, sagittal and coronal views; name neighbours aloud; inspect a relevant section."
      ]
    ],
    "handoff": [],
    "days": [
      {
        "title": "Tue 1 Dec. Foundations and spinal cord from outside",
        "load": "Standard",
        "tasks": [
          {
            "title": "Topic 122 — Topic 122 — Organisation and development of the nervous system",
            "guide": "## DAY 1: Tue 1 Dec. Foundations and spinal cord from outside\n **Topics 122, 123. Slides: none.**\n **Bridge-in:** none. This day builds the vocabulary.\n\n**Learn**\n - **Language:** planes and axes, nucleus vs ganglion, tract vs nerve, funiculus vs fasciculus vs lemniscus, grey vs white matter.\n - **Histology basics:**\n   - Neuron types (multipolar, pseudounipolar, bipolar), Nissl substance, neurofibrils, axon hillock.\n   - Glia: astrocytes (protoplasmic and fibrous), oligodendrocytes, microglia, ependyma.\n   - Myelin: oligodendrocyte in the CNS, Schwann cell in the PNS.\n   - Stains: HE, AgNO₃ (neurons and neurofibrils), Au sublimate (astrocytes).\n - **Ontogenesis and phylogenesis (122):**\n   - Neural plate → groove → tube, and neural crest derivatives.\n   - 3 → 5 vesicles with derivatives and cavities.\n   - Flexures (cephalic, pontine, cervical).\n   - Alar and basal plates, and the sulcus limitans.\n   - Principal structure: somatic vs autonomic, afferent vs efferent, the reflex arc.\n - **Cranial nerve template:** names I-XII, type (sensory, motor, mixed), and level (olfactory/optic, midbrain, pons, medulla). Exits come later.\n - **Spinal cord (123):**\n   - Length 42-45 cm, from the foramen magnum to L1-L2.\n   - Cervical and lumbosacral enlargements.\n   - Conus medullaris, filum terminale, cauda equina.\n   - 31 segments (8C, 12T, 5L, 5S, 1Co), and why the cord ends higher than the column.\n   - Fissura mediana anterior, sulcus medianus posterior, sulci laterales.\n - **Spinal meninges (outline):** dura, epidural space (fat and venous plexus), arachnoid, subarachnoid space, pia, denticulate ligaments, lumbar cistern.\n - **Spinal blood supply (outline):** anterior spinal artery, two posterior spinal arteries, radicular arteries, the great radicular artery of Adamkiewicz, venous drainage to the vertebral plexus.\n - **Skull orientation only:** finger-tour the three fossae and their boundaries (lesser wing of sphenoid, dorsum sellae and petrous ridges).\n**See**\n - Cord specimen: enlargements, conus, filum, cauda equina.\n - Strip the meninges layer by layer.\n - Skull: put a finger in each fossa and name it.\n**Draw:** the tube map (A), the cord from outside with segments against vertebrae, and the Anchor Sheet.\n**Pathway page:** just draw the empty frame: receptor → ganglion → cord → brainstem → thalamus → cortex.\n**Latin:** medulla spinalis, intumescentia cervicalis/lumbosacralis, conus medullaris, filum terminale, cauda equina, dura mater spinalis, spatium epidurale, cavum subarachnoideale, pia mater, ligamenta denticulata, a. spinalis anterior, aa. spinales posteriores, a. radicularis magna, fossa cranii anterior/media/posterior.\n**Closed-book questions**\n 1. Name the 5 vesicles with derivatives and cavities.\n 2. Where do alar and basal derivatives sit, and what does each do?\n 3. List the meningeal layers outside to in. Which space has fat and veins, and which has CSF?\n 4. Why does the cord end at L1-L2? Where is a lumbar puncture done, and why is it safe?\n**Bridge-out:** picture a cord cross-section. Which part is butterfly-shaped?",
            "kind": "theory",
            "ref": "122",
            "id": "gotham-atomic-neuro-01-001-topic-122-topic-122-organisation-a",
            "sourceRefs": [
              "122"
            ]
          },
          {
            "title": "Topic 123 — Topic 123 — Spinal cord: form, coverings and blood supply",
            "guide": "## DAY 1: Tue 1 Dec. Foundations and spinal cord from outside\n **Topics 122, 123. Slides: none.**\n **Bridge-in:** none. This day builds the vocabulary.\n\n**Learn**\n - **Language:** planes and axes, nucleus vs ganglion, tract vs nerve, funiculus vs fasciculus vs lemniscus, grey vs white matter.\n - **Histology basics:**\n   - Neuron types (multipolar, pseudounipolar, bipolar), Nissl substance, neurofibrils, axon hillock.\n   - Glia: astrocytes (protoplasmic and fibrous), oligodendrocytes, microglia, ependyma.\n   - Myelin: oligodendrocyte in the CNS, Schwann cell in the PNS.\n   - Stains: HE, AgNO₃ (neurons and neurofibrils), Au sublimate (astrocytes).\n - **Ontogenesis and phylogenesis (122):**\n   - Neural plate → groove → tube, and neural crest derivatives.\n   - 3 → 5 vesicles with derivatives and cavities.\n   - Flexures (cephalic, pontine, cervical).\n   - Alar and basal plates, and the sulcus limitans.\n   - Principal structure: somatic vs autonomic, afferent vs efferent, the reflex arc.\n - **Cranial nerve template:** names I-XII, type (sensory, motor, mixed), and level (olfactory/optic, midbrain, pons, medulla). Exits come later.\n - **Spinal cord (123):**\n   - Length 42-45 cm, from the foramen magnum to L1-L2.\n   - Cervical and lumbosacral enlargements.\n   - Conus medullaris, filum terminale, cauda equina.\n   - 31 segments (8C, 12T, 5L, 5S, 1Co), and why the cord ends higher than the column.\n   - Fissura mediana anterior, sulcus medianus posterior, sulci laterales.\n - **Spinal meninges (outline):** dura, epidural space (fat and venous plexus), arachnoid, subarachnoid space, pia, denticulate ligaments, lumbar cistern.\n - **Spinal blood supply (outline):** anterior spinal artery, two posterior spinal arteries, radicular arteries, the great radicular artery of Adamkiewicz, venous drainage to the vertebral plexus.\n - **Skull orientation only:** finger-tour the three fossae and their boundaries (lesser wing of sphenoid, dorsum sellae and petrous ridges).\n**See**\n - Cord specimen: enlargements, conus, filum, cauda equina.\n - Strip the meninges layer by layer.\n - Skull: put a finger in each fossa and name it.\n**Draw:** the tube map (A), the cord from outside with segments against vertebrae, and the Anchor Sheet.\n**Pathway page:** just draw the empty frame: receptor → ganglion → cord → brainstem → thalamus → cortex.\n**Latin:** medulla spinalis, intumescentia cervicalis/lumbosacralis, conus medullaris, filum terminale, cauda equina, dura mater spinalis, spatium epidurale, cavum subarachnoideale, pia mater, ligamenta denticulata, a. spinalis anterior, aa. spinales posteriores, a. radicularis magna, fossa cranii anterior/media/posterior.\n**Closed-book questions**\n 1. Name the 5 vesicles with derivatives and cavities.\n 2. Where do alar and basal derivatives sit, and what does each do?\n 3. List the meningeal layers outside to in. Which space has fat and veins, and which has CSF?\n 4. Why does the cord end at L1-L2? Where is a lumbar puncture done, and why is it safe?\n**Bridge-out:** picture a cord cross-section. Which part is butterfly-shaped?",
            "kind": "theory",
            "ref": "123",
            "id": "gotham-atomic-neuro-01-002-topic-123-topic-123-spinal-cord-fo",
            "sourceRefs": [
              "123"
            ]
          },
          {
            "title": "Neurohistology foundations — neurons, glia, myelin and stains",
            "guide": "**Learn**\n - **Language:** planes and axes, nucleus vs ganglion, tract vs nerve, funiculus vs fasciculus vs lemniscus, grey vs white matter.\n - **Histology basics:**\n   - Neuron types (multipolar, pseudounipolar, bipolar), Nissl substance, neurofibrils, axon hillock.\n   - Glia: astrocytes (protoplasmic and fibrous), oligodendrocytes, microglia, ependyma.\n   - Myelin: oligodendrocyte in the CNS, Schwann cell in the PNS.\n   - Stains: HE, AgNO₃ (neurons and neurofibrils), Au sublimate (astrocytes).\n - **Ontogenesis and phylogenesis (122):**\n   - Neural plate → groove → tube, and neural crest derivatives.\n   - 3 → 5 vesicles with derivatives and cavities.\n   - Flexures (cephalic, pontine, cervical).\n   - Alar and basal plates, and the sulcus limitans.\n   - Principal structure: somatic vs autonomic, afferent vs efferent, the reflex arc.\n - **Cranial nerve template:** names I-XII, type (sensory, motor, mixed), and level (olfactory/optic, midbrain, pons, medulla). Exits come later.\n - **Spinal cord (123):**\n   - Length 42-45 cm, from the foramen magnum to L1-L2.\n   - Cervical and lumbosacral enlargements.\n   - Conus medullaris, filum terminale, cauda equina.\n   - 31 segments (8C, 12T, 5L, 5S, 1Co), and why the cord ends higher than the column.\n   - Fissura mediana anterior, sulcus medianus posterior, sulci laterales.\n - **Spinal meninges (outline):** dura, epidural space (fat and venous plexus), arachnoid, subarachnoid space, pia, denticulate ligaments, lumbar cistern.\n - **Spinal blood supply (outline):** anterior spinal artery, two posterior spinal arteries, radicular arteries, the great radicular artery of Adamkiewicz, venous drainage to the vertebral plexus.\n - **Skull orientation only:** finger-tour the three fossae and their boundaries (lesser wing of sphenoid, dorsum sellae and petrous ridges).\n**See**\n - Cord specimen: enlargements, conus, filum, cauda equina.\n - Strip the meninges layer by layer.\n - Skull: put a finger in each fossa and name it.\n**Draw:** the tube map (A), the cord from outside with segments against vertebrae, and the Anchor Sheet.\n**Pathway page:** just draw the empty frame: receptor → ganglion → cord → brainstem → thalamus → cortex.\n**Latin:** medulla spinalis, intumescentia cervicalis/lumbosacralis, conus medullaris, filum terminale, cauda equina, dura mater spinalis, spatium epidurale, cavum subarachnoideale, pia mater, ligamenta denticulata, a. spinalis anterior, aa. spinales posteriores, a. radicularis magna, fossa cranii anterior/media/posterior.\n**Closed-book questions**\n 1. Name the 5 vesicles with derivatives and cavities.\n 2. Where do alar and basal derivatives sit, and what does each do?\n 3. List the meningeal layers outside to in. Which space has fat and veins, and which has CSF?\n 4. Why does the cord end at L1-L2? Where is a lumbar puncture done, and why is it safe?\n**Bridge-out:** picture a cord cross-section. Which part is butterfly-shaped?",
            "kind": "drill",
            "ref": "NEURO-PRACTICAL-1",
            "id": "gotham-atomic-neuro-01-003-neurohistology-foundations-neurons",
            "sourceRefs": [
              "NEURO-PRACTICAL-1"
            ]
          },
          {
            "title": "Practical identification — Cord specimen",
            "guide": "Cord specimen: enlargements, conus, filum, cauda equina.",
            "kind": "practical",
            "ref": "NEURO-SEE-D1-1",
            "sourceRefs": [
              "NEURO-SEE-D1-1"
            ],
            "id": "gotham-atomic-neuro-01-004-practical-identification-cord-spec"
          },
          {
            "title": "Practical identification — Strip the meninges layer by layer.",
            "guide": "Strip the meninges layer by layer.",
            "kind": "practical",
            "ref": "NEURO-SEE-D1-2",
            "sourceRefs": [
              "NEURO-SEE-D1-2"
            ],
            "id": "gotham-atomic-neuro-01-005-practical-identification-strip-the"
          },
          {
            "title": "Practical identification — Skull",
            "guide": "Skull: put a finger in each fossa and name it.",
            "kind": "practical",
            "ref": "NEURO-SEE-D1-3",
            "sourceRefs": [
              "NEURO-SEE-D1-3"
            ],
            "id": "gotham-atomic-neuro-01-006-practical-identification-skull"
          }
        ],
        "brief": [
          [
            "Anchor sheet",
            "Draw before reading; label in Latin; trace pathways and lesion consequences."
          ]
        ],
        "replacesRecall": false
      },
      {
        "title": "Wed 2 Dec. Spinal cord inside",
        "load": "Standard",
        "tasks": [
          {
            "title": "Topic 124 — Topic 124 — Spinal cord grey matter",
            "guide": "## DAY 2: Wed 2 Dec. Spinal cord inside\n **Topics 124, 125, 153. Slides 6, 7, 8, 9.**\n **Bridge-in:** Anchor Sheet and Day 1.\n\n**Learn**\n - **Grey matter (124):**\n   - Posterior horn: substantia gelatinosa, nucleus proprius, nucleus thoracicus (Clarke, C8-L3).\n   - Lateral horn: sympathetic T1-L2, parasympathetic S2-S4.\n   - Anterior horn: alpha and gamma motor neurons, Renshaw cells, phrenic nucleus C3-C5.\n   - Commissura grisea, canalis centralis, Rexed laminae at overview level only.\n - **White matter (125):**\n| Funiculus | Ascending | Descending |\n |---|---|---|\n | Posterior | Fasciculus gracilis (medial), cuneatus (lateral) | none |\n | Lateral | Spinocerebellar (dorsal, ventral), lateral spinothalamic | Lateral corticospinal, rubrospinal |\n | Anterior | Anterior spinothalamic | Anterior corticospinal, vestibulospinal, reticulospinal, tectospinal |\nAlso the fasciculi proprii and Lissauer's tract.\n - **Spinal nerve (153):** posterior root with ganglion, anterior root, mixed nerve, ramus dorsalis, ramus ventralis, ramus meningeus, rami communicantes. Dermatome and myotome.\n - **Reflex arcs:** monosynaptic and polysynaptic.\n - **Level differences:** cervical, thoracic, lumbar, sacral.\n**See:** blind identification of cord sections at the four levels, and the roots and ganglion on the specimen.\n**Slides (write a description for each)**\n - **6 Cord HE:**\n   - Butterfly-shaped grey matter and central canal lined by ependyma.\n   - Large multipolar motor neurons in the anterior horn, with Nissl bodies and a nucleolus.\n   - White matter with myelinated axons seen as rings or vacuoles.\n   - Anterior median fissure and posterior median septum.\n - **7 Cord AgNO₃:** neurons, dendrites and neurofibrils in brown/black, with axons in the white matter.\n - **8 Spinal ganglion HE:** large round pseudounipolar neurons with satellite cells, small neurons between them, nerve fibre bundles and a capsule.\n - **9 Spinal ganglion AgNO₃:** neurofibrils in the cell body, and the coiled initial process (glomerulus).\n**Draw:** the master cord cross-section (B) with colour-coded tracts, and the reflex arc.\n**Pathway page:** dorsal column, spinothalamic, spinocerebellar and corticospinal, in the cord only. Mark each decussation. Spinothalamic crosses in the anterior white commissure within 1-2 segments. The dorsal column does not cross in the cord. Corticospinal crosses in the medulla.\n**Latin:** cornu anterius/posterius/laterale, substantia gelatinosa, nucleus thoracicus, canalis centralis, funiculus anterior/lateralis/posterior, fasciculus gracilis/cuneatus, tractus spinothalamicus, tractus corticospinalis lateralis/anterior, ganglion spinale, radix dorsalis/ventralis, ramus dorsalis/ventralis.\n**Closed-book questions**\n 1. Why is the lateral horn only at T1-L2 and S2-S4?\n 2. Where does each tract cross? What would a hemisection give?\n 3. Why are spinal ganglion neurons pseudounipolar, and where is the first synapse?\n**Bridge-out:** the dorsal columns and the pyramids both change sides in the medulla. You will see where tomorrow.",
            "kind": "theory",
            "ref": "124",
            "id": "gotham-atomic-neuro-02-001-topic-124-topic-124-spinal-cord-gr",
            "sourceRefs": [
              "124"
            ]
          },
          {
            "title": "Topic 125 — Topic 125 — White-matter funiculi",
            "guide": "## DAY 2: Wed 2 Dec. Spinal cord inside\n **Topics 124, 125, 153. Slides 6, 7, 8, 9.**\n **Bridge-in:** Anchor Sheet and Day 1.\n\n**Learn**\n - **Grey matter (124):**\n   - Posterior horn: substantia gelatinosa, nucleus proprius, nucleus thoracicus (Clarke, C8-L3).\n   - Lateral horn: sympathetic T1-L2, parasympathetic S2-S4.\n   - Anterior horn: alpha and gamma motor neurons, Renshaw cells, phrenic nucleus C3-C5.\n   - Commissura grisea, canalis centralis, Rexed laminae at overview level only.\n - **White matter (125):**\n| Funiculus | Ascending | Descending |\n |---|---|---|\n | Posterior | Fasciculus gracilis (medial), cuneatus (lateral) | none |\n | Lateral | Spinocerebellar (dorsal, ventral), lateral spinothalamic | Lateral corticospinal, rubrospinal |\n | Anterior | Anterior spinothalamic | Anterior corticospinal, vestibulospinal, reticulospinal, tectospinal |\nAlso the fasciculi proprii and Lissauer's tract.\n - **Spinal nerve (153):** posterior root with ganglion, anterior root, mixed nerve, ramus dorsalis, ramus ventralis, ramus meningeus, rami communicantes. Dermatome and myotome.\n - **Reflex arcs:** monosynaptic and polysynaptic.\n - **Level differences:** cervical, thoracic, lumbar, sacral.\n**See:** blind identification of cord sections at the four levels, and the roots and ganglion on the specimen.\n**Slides (write a description for each)**\n - **6 Cord HE:**\n   - Butterfly-shaped grey matter and central canal lined by ependyma.\n   - Large multipolar motor neurons in the anterior horn, with Nissl bodies and a nucleolus.\n   - White matter with myelinated axons seen as rings or vacuoles.\n   - Anterior median fissure and posterior median septum.\n - **7 Cord AgNO₃:** neurons, dendrites and neurofibrils in brown/black, with axons in the white matter.\n - **8 Spinal ganglion HE:** large round pseudounipolar neurons with satellite cells, small neurons between them, nerve fibre bundles and a capsule.\n - **9 Spinal ganglion AgNO₃:** neurofibrils in the cell body, and the coiled initial process (glomerulus).\n**Draw:** the master cord cross-section (B) with colour-coded tracts, and the reflex arc.\n**Pathway page:** dorsal column, spinothalamic, spinocerebellar and corticospinal, in the cord only. Mark each decussation. Spinothalamic crosses in the anterior white commissure within 1-2 segments. The dorsal column does not cross in the cord. Corticospinal crosses in the medulla.\n**Latin:** cornu anterius/posterius/laterale, substantia gelatinosa, nucleus thoracicus, canalis centralis, funiculus anterior/lateralis/posterior, fasciculus gracilis/cuneatus, tractus spinothalamicus, tractus corticospinalis lateralis/anterior, ganglion spinale, radix dorsalis/ventralis, ramus dorsalis/ventralis.\n**Closed-book questions**\n 1. Why is the lateral horn only at T1-L2 and S2-S4?\n 2. Where does each tract cross? What would a hemisection give?\n 3. Why are spinal ganglion neurons pseudounipolar, and where is the first synapse?\n**Bridge-out:** the dorsal columns and the pyramids both change sides in the medulla. You will see where tomorrow.",
            "kind": "theory",
            "ref": "125",
            "id": "gotham-atomic-neuro-02-002-topic-125-topic-125-white-matter-f",
            "sourceRefs": [
              "125"
            ]
          },
          {
            "title": "Topic 153 — Topic 153 — Spinal nerve formation and ganglia",
            "guide": "## DAY 2: Wed 2 Dec. Spinal cord inside\n **Topics 124, 125, 153. Slides 6, 7, 8, 9.**\n **Bridge-in:** Anchor Sheet and Day 1.\n\n**Learn**\n - **Grey matter (124):**\n   - Posterior horn: substantia gelatinosa, nucleus proprius, nucleus thoracicus (Clarke, C8-L3).\n   - Lateral horn: sympathetic T1-L2, parasympathetic S2-S4.\n   - Anterior horn: alpha and gamma motor neurons, Renshaw cells, phrenic nucleus C3-C5.\n   - Commissura grisea, canalis centralis, Rexed laminae at overview level only.\n - **White matter (125):**\n| Funiculus | Ascending | Descending |\n |---|---|---|\n | Posterior | Fasciculus gracilis (medial), cuneatus (lateral) | none |\n | Lateral | Spinocerebellar (dorsal, ventral), lateral spinothalamic | Lateral corticospinal, rubrospinal |\n | Anterior | Anterior spinothalamic | Anterior corticospinal, vestibulospinal, reticulospinal, tectospinal |\nAlso the fasciculi proprii and Lissauer's tract.\n - **Spinal nerve (153):** posterior root with ganglion, anterior root, mixed nerve, ramus dorsalis, ramus ventralis, ramus meningeus, rami communicantes. Dermatome and myotome.\n - **Reflex arcs:** monosynaptic and polysynaptic.\n - **Level differences:** cervical, thoracic, lumbar, sacral.\n**See:** blind identification of cord sections at the four levels, and the roots and ganglion on the specimen.\n**Slides (write a description for each)**\n - **6 Cord HE:**\n   - Butterfly-shaped grey matter and central canal lined by ependyma.\n   - Large multipolar motor neurons in the anterior horn, with Nissl bodies and a nucleolus.\n   - White matter with myelinated axons seen as rings or vacuoles.\n   - Anterior median fissure and posterior median septum.\n - **7 Cord AgNO₃:** neurons, dendrites and neurofibrils in brown/black, with axons in the white matter.\n - **8 Spinal ganglion HE:** large round pseudounipolar neurons with satellite cells, small neurons between them, nerve fibre bundles and a capsule.\n - **9 Spinal ganglion AgNO₃:** neurofibrils in the cell body, and the coiled initial process (glomerulus).\n**Draw:** the master cord cross-section (B) with colour-coded tracts, and the reflex arc.\n**Pathway page:** dorsal column, spinothalamic, spinocerebellar and corticospinal, in the cord only. Mark each decussation. Spinothalamic crosses in the anterior white commissure within 1-2 segments. The dorsal column does not cross in the cord. Corticospinal crosses in the medulla.\n**Latin:** cornu anterius/posterius/laterale, substantia gelatinosa, nucleus thoracicus, canalis centralis, funiculus anterior/lateralis/posterior, fasciculus gracilis/cuneatus, tractus spinothalamicus, tractus corticospinalis lateralis/anterior, ganglion spinale, radix dorsalis/ventralis, ramus dorsalis/ventralis.\n**Closed-book questions**\n 1. Why is the lateral horn only at T1-L2 and S2-S4?\n 2. Where does each tract cross? What would a hemisection give?\n 3. Why are spinal ganglion neurons pseudounipolar, and where is the first synapse?\n**Bridge-out:** the dorsal columns and the pyramids both change sides in the medulla. You will see where tomorrow.",
            "kind": "theory",
            "ref": "153",
            "id": "gotham-atomic-neuro-02-003-topic-153-topic-153-spinal-nerve-f",
            "sourceRefs": [
              "153"
            ]
          },
          {
            "title": "Slide 6 — Spinal cord — H&E",
            "guide": "- Butterfly-shaped grey matter and central canal lined by ependyma.\n   - Large multipolar motor neurons in the anterior horn, with Nissl bodies and a nucleolus.\n   - White matter with myelinated axons seen as rings or vacuoles.\n   - Anterior median fissure and posterior median septum.\n - **7 Cord AgNO₃:**",
            "kind": "slide",
            "ref": "SLIDE-6",
            "id": "gotham-atomic-neuro-02-004-slide-6-spinal-cord-h-e",
            "sourceRefs": [
              "SLIDE-6"
            ]
          },
          {
            "title": "Slide 7 — Spinal cord — AgNO₃",
            "guide": "neurons, dendrites and neurofibrils in brown/black, with axons in the white matter.\n - **8 Spinal ganglion HE:**",
            "kind": "slide",
            "ref": "SLIDE-7",
            "id": "gotham-atomic-neuro-02-005-slide-7-spinal-cord-agno",
            "sourceRefs": [
              "SLIDE-7"
            ]
          },
          {
            "title": "Slide 8 — Spinal ganglion — H&E",
            "guide": "large round pseudounipolar neurons with satellite cells, small neurons between them, nerve fibre bundles and a capsule.\n - **9 Spinal ganglion AgNO₃:**",
            "kind": "slide",
            "ref": "SLIDE-8",
            "id": "gotham-atomic-neuro-02-006-slide-8-spinal-ganglion-h-e",
            "sourceRefs": [
              "SLIDE-8"
            ]
          },
          {
            "title": "Slide 9 — Spinal ganglion — AgNO₃",
            "guide": "neurofibrils in the cell body, and the coiled initial process (glomerulus).\n**Draw:** the master cord cross-section (B) with colour-coded tracts, and the reflex arc.\n**Pathway page:** dorsal column, spinothalamic, spinocerebellar and corticospinal, in the cord only. Mark each decussation. Spinothalamic crosses in the anterior white commissure within 1-2 segments. The dorsal column does not cross in the cord. Corticospinal crosses in the medulla.\n**Latin:** cornu anterius/posterius/laterale, substantia gelatinosa, nucleus thoracicus, canalis centralis, funiculus anterior/lateralis/posterior, fasciculus gracilis/cuneatus, tractus spinothalamicus, tractus corticospinalis lateralis/anterior, ganglion spinale, radix dorsalis/ventralis, ramus dorsalis/ventralis.\n**Closed-book questions**\n 1. Why is the lateral horn only at T1-L2 and S2-S4?\n 2. Where does each tract cross? What would a hemisection give?\n 3. Why are spinal ganglion neurons pseudounipolar, and where is the first synapse?\n**Bridge-out:** the dorsal columns and the pyramids both change sides in the medulla. You will see where tomorrow.",
            "kind": "slide",
            "ref": "SLIDE-9",
            "id": "gotham-atomic-neuro-02-007-slide-9-spinal-ganglion-agno",
            "sourceRefs": [
              "SLIDE-9"
            ]
          }
        ],
        "brief": [
          [
            "Anchor sheet",
            "Draw before reading; label in Latin; trace pathways and lesion consequences."
          ]
        ],
        "replacesRecall": false
      },
      {
        "title": "Thu 3 Dec. Medulla oblongata",
        "load": "Standard",
        "tasks": [
          {
            "title": "Topic 126 — Topic 126 — Medulla oblongata",
            "guide": "## DAY 3: Thu 3 Dec. Medulla oblongata\n **Topics 126, 130 (lower floor of the 4th ventricle), 184 (start). Slides: none.**\n **Bridge-in:** Anchor Sheet and Day 2.\n\n**Learn**\n - **External:**\n   - Anterior: pyramids, decussatio pyramidum, sulcus preolivaris (XII), olive, sulcus postolivaris (IX, X, XI).\n   - Posterior: gracile and cuneate tubercles, inferior cerebellar peduncle.\n   - Floor: trigonum n. hypoglossi, trigonum n. vagi, area postrema, obex.\n - **Internal at 3 levels:** pyramidal decussation, lemniscal decussation, olive.\n - **Nuclei (placed by the alar/basal rule):**\n   - Medial (basal): XII.\n   - Then: dorsal nucleus of X and nucleus ambiguus.\n   - Lateral (alar): nucleus tractus solitarii and the spinal trigeminal nucleus and tract.\n   - Others: gracile and cuneate nuclei, inferior olive (climbing fibres), reticular formation.\n - **CN IX-XII:** nuclei, exit, function.\n - **Blood supply:** anterior spinal artery (medial medulla), vertebral artery and PICA (lateral medulla).\n - **Lesion thinking:** Wallenberg (lateral medullary) syndrome and medial medullary syndrome.\n - **Gustatory pathway (start):** taste from VII, IX and X → nucleus tractus solitarii.\n**See**\n - Medulla surface and sections.\n - **Posterior fossa on the skull:** foramen magnum, foramen jugulare, canalis hypoglossalis, clivus, grooves for the sigmoid and transverse sinuses.\n**Draw:** 3 medulla sections (B) with the decussations, and add the posterior fossa rows to Diagram D.\n**Pathway page:** the two decussations and the spinal trigeminal tract.\n**Latin:** pyramis, decussatio pyramidum, oliva, sulcus preolivaris/postolivaris, tuberculum gracile/cuneatum, pedunculus cerebellaris inferior, nucleus olivaris, nucleus ambiguus, nucleus tractus solitarii, nucleus n. hypoglossi, nucleus dorsalis n. vagi, foramen magnum, foramen jugulare, canalis hypoglossalis.\n**Closed-book questions**\n 1. Why is the XII nucleus medial and the solitary nucleus lateral?\n 2. What does Wallenberg's syndrome lose, and which artery is involved?\n 3. What passes through the jugular foramen?\n**Bridge-out:** where do VI, VII and VIII exit, just above the medulla?",
            "kind": "theory",
            "ref": "126",
            "id": "gotham-atomic-neuro-03-001-topic-126-topic-126-medulla-oblong",
            "sourceRefs": [
              "126"
            ]
          },
          {
            "title": "Topic 130 — Topic 130 — Fourth ventricle",
            "guide": "## DAY 3: Thu 3 Dec. Medulla oblongata\n **Topics 126, 130 (lower floor of the 4th ventricle), 184 (start). Slides: none.**\n **Bridge-in:** Anchor Sheet and Day 2.\n\n**Learn**\n - **External:**\n   - Anterior: pyramids, decussatio pyramidum, sulcus preolivaris (XII), olive, sulcus postolivaris (IX, X, XI).\n   - Posterior: gracile and cuneate tubercles, inferior cerebellar peduncle.\n   - Floor: trigonum n. hypoglossi, trigonum n. vagi, area postrema, obex.\n - **Internal at 3 levels:** pyramidal decussation, lemniscal decussation, olive.\n - **Nuclei (placed by the alar/basal rule):**\n   - Medial (basal): XII.\n   - Then: dorsal nucleus of X and nucleus ambiguus.\n   - Lateral (alar): nucleus tractus solitarii and the spinal trigeminal nucleus and tract.\n   - Others: gracile and cuneate nuclei, inferior olive (climbing fibres), reticular formation.\n - **CN IX-XII:** nuclei, exit, function.\n - **Blood supply:** anterior spinal artery (medial medulla), vertebral artery and PICA (lateral medulla).\n - **Lesion thinking:** Wallenberg (lateral medullary) syndrome and medial medullary syndrome.\n - **Gustatory pathway (start):** taste from VII, IX and X → nucleus tractus solitarii.\n**See**\n - Medulla surface and sections.\n - **Posterior fossa on the skull:** foramen magnum, foramen jugulare, canalis hypoglossalis, clivus, grooves for the sigmoid and transverse sinuses.\n**Draw:** 3 medulla sections (B) with the decussations, and add the posterior fossa rows to Diagram D.\n**Pathway page:** the two decussations and the spinal trigeminal tract.\n**Latin:** pyramis, decussatio pyramidum, oliva, sulcus preolivaris/postolivaris, tuberculum gracile/cuneatum, pedunculus cerebellaris inferior, nucleus olivaris, nucleus ambiguus, nucleus tractus solitarii, nucleus n. hypoglossi, nucleus dorsalis n. vagi, foramen magnum, foramen jugulare, canalis hypoglossalis.\n**Closed-book questions**\n 1. Why is the XII nucleus medial and the solitary nucleus lateral?\n 2. What does Wallenberg's syndrome lose, and which artery is involved?\n 3. What passes through the jugular foramen?\n**Bridge-out:** where do VI, VII and VIII exit, just above the medulla?",
            "kind": "theory",
            "ref": "130",
            "id": "gotham-atomic-neuro-03-002-topic-130-topic-130-fourth-ventric",
            "sourceRefs": [
              "130"
            ]
          },
          {
            "title": "Topic 184 — Gustatory pathway",
            "guide": "## DAY 3: Thu 3 Dec. Medulla oblongata\n **Topics 126, 130 (lower floor of the 4th ventricle), 184 (start). Slides: none.**\n **Bridge-in:** Anchor Sheet and Day 2.\n\n**Learn**\n - **External:**\n   - Anterior: pyramids, decussatio pyramidum, sulcus preolivaris (XII), olive, sulcus postolivaris (IX, X, XI).\n   - Posterior: gracile and cuneate tubercles, inferior cerebellar peduncle.\n   - Floor: trigonum n. hypoglossi, trigonum n. vagi, area postrema, obex.\n - **Internal at 3 levels:** pyramidal decussation, lemniscal decussation, olive.\n - **Nuclei (placed by the alar/basal rule):**\n   - Medial (basal): XII.\n   - Then: dorsal nucleus of X and nucleus ambiguus.\n   - Lateral (alar): nucleus tractus solitarii and the spinal trigeminal nucleus and tract.\n   - Others: gracile and cuneate nuclei, inferior olive (climbing fibres), reticular formation.\n - **CN IX-XII:** nuclei, exit, function.\n - **Blood supply:** anterior spinal artery (medial medulla), vertebral artery and PICA (lateral medulla).\n - **Lesion thinking:** Wallenberg (lateral medullary) syndrome and medial medullary syndrome.\n - **Gustatory pathway (start):** taste from VII, IX and X → nucleus tractus solitarii.\n**See**\n - Medulla surface and sections.\n - **Posterior fossa on the skull:** foramen magnum, foramen jugulare, canalis hypoglossalis, clivus, grooves for the sigmoid and transverse sinuses.\n**Draw:** 3 medulla sections (B) with the decussations, and add the posterior fossa rows to Diagram D.\n**Pathway page:** the two decussations and the spinal trigeminal tract.\n**Latin:** pyramis, decussatio pyramidum, oliva, sulcus preolivaris/postolivaris, tuberculum gracile/cuneatum, pedunculus cerebellaris inferior, nucleus olivaris, nucleus ambiguus, nucleus tractus solitarii, nucleus n. hypoglossi, nucleus dorsalis n. vagi, foramen magnum, foramen jugulare, canalis hypoglossalis.\n**Closed-book questions**\n 1. Why is the XII nucleus medial and the solitary nucleus lateral?\n 2. What does Wallenberg's syndrome lose, and which artery is involved?\n 3. What passes through the jugular foramen?\n**Bridge-out:** where do VI, VII and VIII exit, just above the medulla?",
            "kind": "theory",
            "ref": "184",
            "id": "gotham-atomic-neuro-03-003-topic-184-gustatory-pathway",
            "sourceRefs": [
              "184"
            ]
          },
          {
            "title": "Medulla specimen and skull-landmark identification",
            "guide": "**Learn**\n - **External:**\n   - Anterior: pyramids, decussatio pyramidum, sulcus preolivaris (XII), olive, sulcus postolivaris (IX, X, XI).\n   - Posterior: gracile and cuneate tubercles, inferior cerebellar peduncle.\n   - Floor: trigonum n. hypoglossi, trigonum n. vagi, area postrema, obex.\n - **Internal at 3 levels:** pyramidal decussation, lemniscal decussation, olive.\n - **Nuclei (placed by the alar/basal rule):**\n   - Medial (basal): XII.\n   - Then: dorsal nucleus of X and nucleus ambiguus.\n   - Lateral (alar): nucleus tractus solitarii and the spinal trigeminal nucleus and tract.\n   - Others: gracile and cuneate nuclei, inferior olive (climbing fibres), reticular formation.\n - **CN IX-XII:** nuclei, exit, function.\n - **Blood supply:** anterior spinal artery (medial medulla), vertebral artery and PICA (lateral medulla).\n - **Lesion thinking:** Wallenberg (lateral medullary) syndrome and medial medullary syndrome.\n - **Gustatory pathway (start):** taste from VII, IX and X → nucleus tractus solitarii.\n**See**\n - Medulla surface and sections.\n - **Posterior fossa on the skull:** foramen magnum, foramen jugulare, canalis hypoglossalis, clivus, grooves for the sigmoid and transverse sinuses.\n**Draw:** 3 medulla sections (B) with the decussations, and add the posterior fossa rows to Diagram D.\n**Pathway page:** the two decussations and the spinal trigeminal tract.\n**Latin:** pyramis, decussatio pyramidum, oliva, sulcus preolivaris/postolivaris, tuberculum gracile/cuneatum, pedunculus cerebellaris inferior, nucleus olivaris, nucleus ambiguus, nucleus tractus solitarii, nucleus n. hypoglossi, nucleus dorsalis n. vagi, foramen magnum, foramen jugulare, canalis hypoglossalis.\n**Closed-book questions**\n 1. Why is the XII nucleus medial and the solitary nucleus lateral?\n 2. What does Wallenberg's syndrome lose, and which artery is involved?\n 3. What passes through the jugular foramen?\n**Bridge-out:** where do VI, VII and VIII exit, just above the medulla?",
            "kind": "practical",
            "ref": "NEURO-PRACTICAL-3",
            "id": "gotham-atomic-neuro-03-004-medulla-specimen-and-skull-landmar",
            "sourceRefs": [
              "NEURO-PRACTICAL-3"
            ]
          },
          {
            "title": "Practical identification — Medulla surface and sections.",
            "guide": "Medulla surface and sections.",
            "kind": "practical",
            "ref": "NEURO-SEE-D3-1",
            "sourceRefs": [
              "NEURO-SEE-D3-1"
            ],
            "id": "gotham-atomic-neuro-03-005-practical-identification-medulla-s"
          },
          {
            "title": "Practical identification — Posterior fossa on the skull",
            "guide": "**Posterior fossa on the skull:** foramen magnum, foramen jugulare, canalis hypoglossalis, clivus, grooves for the sigmoid and transverse sinuses.",
            "kind": "practical",
            "ref": "NEURO-SEE-D3-2",
            "sourceRefs": [
              "NEURO-SEE-D3-2"
            ],
            "id": "gotham-atomic-neuro-03-006-practical-identification-posterior"
          }
        ],
        "brief": [
          [
            "Anchor sheet",
            "Draw before reading; label in Latin; trace pathways and lesion consequences."
          ]
        ],
        "replacesRecall": false
      },
      {
        "title": "Fri 4 Dec. Pons",
        "load": "Standard",
        "tasks": [
          {
            "title": "Topic 127 — Topic 127 — Pons",
            "guide": "## DAY 4: Fri 4 Dec. Pons\n **Topics 127, 130 (upper floor), 145 (trigeminal pathway). Slides: none.**\n **Bridge-in:** Anchor Sheet, Day 3 and Day 1.\n\n**Learn**\n - **Metencephalon:** pons plus cerebellum (tomorrow).\n - **External:** sulcus basilaris, middle cerebellar peduncle, trigeminal exit, pontomedullary sulcus (VI medial, VII and VIII lateral), cerebellopontine angle.\n - **Internal:**\n   - Basilar part: pontine nuclei, longitudinal fibres, transverse pontocerebellar fibres.\n   - Tegmentum:\n     - Nuclei of V (motor, principal sensory, spinal, mesencephalic), VI, VII, and the cochlear and vestibular nuclei (anatomy only today).\n     - Tracts: trapezoid body, superior olive, lateral lemniscus, medial lemniscus, MLF.\n   - The facial nerve loops over the abducens nucleus and forms the facial colliculus.\n - **4th ventricle floor, upper half:** sulcus limitans, medial eminence, facial colliculus, vestibular area, locus coeruleus, striae medullares.\n - **Trigeminal pathway (145):** trigeminal ganglion → principal nucleus (touch) or spinal nucleus (pain and temperature) → crosses, trigeminal lemniscus → VPM → postcentral gyrus (face).\n - **Lesion thinking:** Millard-Gubler (VI and VII with contralateral hemiplegia).\n**See**\n - Pons sections, exits of V-VIII, the facial colliculus and the cerebellopontine angle.\n - **Skull, posterior fossa:** porus acusticus internus.\n - **Skull, middle fossa:** foramen rotundum, ovale, spinosum, lacerum, canalis caroticus, fissura orbitalis superior, impressio trigeminalis.\n - **Dura:** cavum trigeminale (Meckel's cave) and the cavernous sinus (III, IV, V1, V2 in the lateral wall; VI and the ICA inside).\n**Draw:** mid-pons and lower-pons sections, the full 4th ventricle floor with the nucleus under each landmark, and the cavernous sinus in coronal view.\n**Pathway page:** the trigeminal pathway complete, and the trapezoid body and lateral lemniscus as anatomy.\n**Latin:** pons, pars basilaris, tegmentum pontis, sulcus basilaris, pedunculus cerebellaris medius, colliculus facialis, locus caeruleus, striae medullares, area vestibularis, corpus trapezoideum, lemniscus lateralis/medialis, nuclei n. trigemini (motorius, sensorius principalis, spinalis, mesencephalicus), nucleus n. abducentis/facialis, nuclei cochleares/vestibulares, foramen rotundum/ovale/spinosum, porus acusticus internus, cavum trigeminale, sinus cavernosus.\n**Closed-book questions**\n 1. What forms the facial colliculus, and why can a pontine lesion give VI and VII signs together?\n 2. What lies in the cavernous sinus, and which nerve is free inside it?\n 3. Trace touch from the face to the cortex. Where does it cross?\n**Bridge-out:** the middle peduncle carries you into the cerebellum tomorrow.",
            "kind": "theory",
            "ref": "127",
            "id": "gotham-atomic-neuro-04-001-topic-127-topic-127-pons",
            "sourceRefs": [
              "127"
            ]
          },
          {
            "title": "Topic 130 — Topic 130 — Fourth ventricle",
            "guide": "## DAY 4: Fri 4 Dec. Pons\n **Topics 127, 130 (upper floor), 145 (trigeminal pathway). Slides: none.**\n **Bridge-in:** Anchor Sheet, Day 3 and Day 1.\n\n**Learn**\n - **Metencephalon:** pons plus cerebellum (tomorrow).\n - **External:** sulcus basilaris, middle cerebellar peduncle, trigeminal exit, pontomedullary sulcus (VI medial, VII and VIII lateral), cerebellopontine angle.\n - **Internal:**\n   - Basilar part: pontine nuclei, longitudinal fibres, transverse pontocerebellar fibres.\n   - Tegmentum:\n     - Nuclei of V (motor, principal sensory, spinal, mesencephalic), VI, VII, and the cochlear and vestibular nuclei (anatomy only today).\n     - Tracts: trapezoid body, superior olive, lateral lemniscus, medial lemniscus, MLF.\n   - The facial nerve loops over the abducens nucleus and forms the facial colliculus.\n - **4th ventricle floor, upper half:** sulcus limitans, medial eminence, facial colliculus, vestibular area, locus coeruleus, striae medullares.\n - **Trigeminal pathway (145):** trigeminal ganglion → principal nucleus (touch) or spinal nucleus (pain and temperature) → crosses, trigeminal lemniscus → VPM → postcentral gyrus (face).\n - **Lesion thinking:** Millard-Gubler (VI and VII with contralateral hemiplegia).\n**See**\n - Pons sections, exits of V-VIII, the facial colliculus and the cerebellopontine angle.\n - **Skull, posterior fossa:** porus acusticus internus.\n - **Skull, middle fossa:** foramen rotundum, ovale, spinosum, lacerum, canalis caroticus, fissura orbitalis superior, impressio trigeminalis.\n - **Dura:** cavum trigeminale (Meckel's cave) and the cavernous sinus (III, IV, V1, V2 in the lateral wall; VI and the ICA inside).\n**Draw:** mid-pons and lower-pons sections, the full 4th ventricle floor with the nucleus under each landmark, and the cavernous sinus in coronal view.\n**Pathway page:** the trigeminal pathway complete, and the trapezoid body and lateral lemniscus as anatomy.\n**Latin:** pons, pars basilaris, tegmentum pontis, sulcus basilaris, pedunculus cerebellaris medius, colliculus facialis, locus caeruleus, striae medullares, area vestibularis, corpus trapezoideum, lemniscus lateralis/medialis, nuclei n. trigemini (motorius, sensorius principalis, spinalis, mesencephalicus), nucleus n. abducentis/facialis, nuclei cochleares/vestibulares, foramen rotundum/ovale/spinosum, porus acusticus internus, cavum trigeminale, sinus cavernosus.\n**Closed-book questions**\n 1. What forms the facial colliculus, and why can a pontine lesion give VI and VII signs together?\n 2. What lies in the cavernous sinus, and which nerve is free inside it?\n 3. Trace touch from the face to the cortex. Where does it cross?\n**Bridge-out:** the middle peduncle carries you into the cerebellum tomorrow.",
            "kind": "theory",
            "ref": "130",
            "id": "gotham-atomic-neuro-04-002-topic-130-topic-130-fourth-ventric",
            "sourceRefs": [
              "130"
            ]
          },
          {
            "title": "Topic 145 — Topic 145 — Trigeminal touch and pressure",
            "guide": "## DAY 4: Fri 4 Dec. Pons\n **Topics 127, 130 (upper floor), 145 (trigeminal pathway). Slides: none.**\n **Bridge-in:** Anchor Sheet, Day 3 and Day 1.\n\n**Learn**\n - **Metencephalon:** pons plus cerebellum (tomorrow).\n - **External:** sulcus basilaris, middle cerebellar peduncle, trigeminal exit, pontomedullary sulcus (VI medial, VII and VIII lateral), cerebellopontine angle.\n - **Internal:**\n   - Basilar part: pontine nuclei, longitudinal fibres, transverse pontocerebellar fibres.\n   - Tegmentum:\n     - Nuclei of V (motor, principal sensory, spinal, mesencephalic), VI, VII, and the cochlear and vestibular nuclei (anatomy only today).\n     - Tracts: trapezoid body, superior olive, lateral lemniscus, medial lemniscus, MLF.\n   - The facial nerve loops over the abducens nucleus and forms the facial colliculus.\n - **4th ventricle floor, upper half:** sulcus limitans, medial eminence, facial colliculus, vestibular area, locus coeruleus, striae medullares.\n - **Trigeminal pathway (145):** trigeminal ganglion → principal nucleus (touch) or spinal nucleus (pain and temperature) → crosses, trigeminal lemniscus → VPM → postcentral gyrus (face).\n - **Lesion thinking:** Millard-Gubler (VI and VII with contralateral hemiplegia).\n**See**\n - Pons sections, exits of V-VIII, the facial colliculus and the cerebellopontine angle.\n - **Skull, posterior fossa:** porus acusticus internus.\n - **Skull, middle fossa:** foramen rotundum, ovale, spinosum, lacerum, canalis caroticus, fissura orbitalis superior, impressio trigeminalis.\n - **Dura:** cavum trigeminale (Meckel's cave) and the cavernous sinus (III, IV, V1, V2 in the lateral wall; VI and the ICA inside).\n**Draw:** mid-pons and lower-pons sections, the full 4th ventricle floor with the nucleus under each landmark, and the cavernous sinus in coronal view.\n**Pathway page:** the trigeminal pathway complete, and the trapezoid body and lateral lemniscus as anatomy.\n**Latin:** pons, pars basilaris, tegmentum pontis, sulcus basilaris, pedunculus cerebellaris medius, colliculus facialis, locus caeruleus, striae medullares, area vestibularis, corpus trapezoideum, lemniscus lateralis/medialis, nuclei n. trigemini (motorius, sensorius principalis, spinalis, mesencephalicus), nucleus n. abducentis/facialis, nuclei cochleares/vestibulares, foramen rotundum/ovale/spinosum, porus acusticus internus, cavum trigeminale, sinus cavernosus.\n**Closed-book questions**\n 1. What forms the facial colliculus, and why can a pontine lesion give VI and VII signs together?\n 2. What lies in the cavernous sinus, and which nerve is free inside it?\n 3. Trace touch from the face to the cortex. Where does it cross?\n**Bridge-out:** the middle peduncle carries you into the cerebellum tomorrow.",
            "kind": "theory",
            "ref": "145",
            "id": "gotham-atomic-neuro-04-003-topic-145-topic-145-trigeminal-tou",
            "sourceRefs": [
              "145"
            ]
          },
          {
            "title": "Pons specimen and cranial-nerve exit identification",
            "guide": "**Learn**\n - **Metencephalon:** pons plus cerebellum (tomorrow).\n - **External:** sulcus basilaris, middle cerebellar peduncle, trigeminal exit, pontomedullary sulcus (VI medial, VII and VIII lateral), cerebellopontine angle.\n - **Internal:**\n   - Basilar part: pontine nuclei, longitudinal fibres, transverse pontocerebellar fibres.\n   - Tegmentum:\n     - Nuclei of V (motor, principal sensory, spinal, mesencephalic), VI, VII, and the cochlear and vestibular nuclei (anatomy only today).\n     - Tracts: trapezoid body, superior olive, lateral lemniscus, medial lemniscus, MLF.\n   - The facial nerve loops over the abducens nucleus and forms the facial colliculus.\n - **4th ventricle floor, upper half:** sulcus limitans, medial eminence, facial colliculus, vestibular area, locus coeruleus, striae medullares.\n - **Trigeminal pathway (145):** trigeminal ganglion → principal nucleus (touch) or spinal nucleus (pain and temperature) → crosses, trigeminal lemniscus → VPM → postcentral gyrus (face).\n - **Lesion thinking:** Millard-Gubler (VI and VII with contralateral hemiplegia).\n**See**\n - Pons sections, exits of V-VIII, the facial colliculus and the cerebellopontine angle.\n - **Skull, posterior fossa:** porus acusticus internus.\n - **Skull, middle fossa:** foramen rotundum, ovale, spinosum, lacerum, canalis caroticus, fissura orbitalis superior, impressio trigeminalis.\n - **Dura:** cavum trigeminale (Meckel's cave) and the cavernous sinus (III, IV, V1, V2 in the lateral wall; VI and the ICA inside).\n**Draw:** mid-pons and lower-pons sections, the full 4th ventricle floor with the nucleus under each landmark, and the cavernous sinus in coronal view.\n**Pathway page:** the trigeminal pathway complete, and the trapezoid body and lateral lemniscus as anatomy.\n**Latin:** pons, pars basilaris, tegmentum pontis, sulcus basilaris, pedunculus cerebellaris medius, colliculus facialis, locus caeruleus, striae medullares, area vestibularis, corpus trapezoideum, lemniscus lateralis/medialis, nuclei n. trigemini (motorius, sensorius principalis, spinalis, mesencephalicus), nucleus n. abducentis/facialis, nuclei cochleares/vestibulares, foramen rotundum/ovale/spinosum, porus acusticus internus, cavum trigeminale, sinus cavernosus.\n**Closed-book questions**\n 1. What forms the facial colliculus, and why can a pontine lesion give VI and VII signs together?\n 2. What lies in the cavernous sinus, and which nerve is free inside it?\n 3. Trace touch from the face to the cortex. Where does it cross?\n**Bridge-out:** the middle peduncle carries you into the cerebellum tomorrow.",
            "kind": "practical",
            "ref": "NEURO-PRACTICAL-4",
            "id": "gotham-atomic-neuro-04-004-pons-specimen-and-cranial-nerve-ex",
            "sourceRefs": [
              "NEURO-PRACTICAL-4"
            ]
          },
          {
            "title": "Practical identification — Pons sections, exits of V-VIII, the facial colliculus and the cerebellopont",
            "guide": "Pons sections, exits of V-VIII, the facial colliculus and the cerebellopontine angle.",
            "kind": "practical",
            "ref": "NEURO-SEE-D4-1",
            "sourceRefs": [
              "NEURO-SEE-D4-1"
            ],
            "id": "gotham-atomic-neuro-04-005-practical-identification-pons-sect"
          },
          {
            "title": "Practical identification — Skull, posterior fossa",
            "guide": "**Skull, posterior fossa:** porus acusticus internus.",
            "kind": "practical",
            "ref": "NEURO-SEE-D4-2",
            "sourceRefs": [
              "NEURO-SEE-D4-2"
            ],
            "id": "gotham-atomic-neuro-04-006-practical-identification-skull-pos"
          },
          {
            "title": "Practical identification — Skull, middle fossa",
            "guide": "**Skull, middle fossa:** foramen rotundum, ovale, spinosum, lacerum, canalis caroticus, fissura orbitalis superior, impressio trigeminalis.",
            "kind": "practical",
            "ref": "NEURO-SEE-D4-3",
            "sourceRefs": [
              "NEURO-SEE-D4-3"
            ],
            "id": "gotham-atomic-neuro-04-007-practical-identification-skull-mid"
          },
          {
            "title": "Practical identification — Dura",
            "guide": "**Dura:** cavum trigeminale (Meckel's cave) and the cavernous sinus (III, IV, V1, V2 in the lateral wall; VI and the ICA inside).",
            "kind": "practical",
            "ref": "NEURO-SEE-D4-4",
            "sourceRefs": [
              "NEURO-SEE-D4-4"
            ],
            "id": "gotham-atomic-neuro-04-008-practical-identification-dura"
          }
        ],
        "brief": [
          [
            "Anchor sheet",
            "Draw before reading; label in Latin; trace pathways and lesion consequences."
          ]
        ],
        "replacesRecall": false
      },
      {
        "title": "Sat 5 Dec. Cerebellum, plus weekend add-on A",
        "load": "Heavy",
        "tasks": [
          {
            "title": "Topic 128 — Topic 128 — Microscopic structure of cerebellar cortex",
            "guide": "## DAY 5: Sat 5 Dec. Cerebellum, plus weekend add-on A\n **Topics 128, 129, 130 (roof and apertures), 174 (central), 146 (spinocerebellar). Slides 4, 5, plus redraw of 6-9.**\n **Bridge-in:** Anchor Sheet, Day 4 and Day 2.\n\n**Learn**\n - **External:** vermis, hemispheres, lobes (anterior, posterior, flocculonodular), fissura prima and posterolateralis, lingula, culmen, declive, folium, tuber, pyramis, uvula, nodulus, flocculus, tonsilla.\n - **Internal:** cortex, corpus medullare, arbor vitae, and the 4 nuclei from lateral to medial: dentate, emboliform, globose, fastigial (\"Don't Eat Greasy Food\").\n - **Peduncles:**\n   - Superior: mainly efferent (dentate → contralateral red nucleus and VL), plus the ventral spinocerebellar tract.\n   - Middle: afferent only.\n   - Inferior: dorsal spinocerebellar, cuneocerebellar, olivocerebellar, vestibulocerebellar and reticulocerebellar; efferent to the vestibular nuclei.\n - **Microstructure (128):**\n   - Molecular layer: stellate and basket cells.\n   - Purkinje layer: one row of large GABAergic cells.\n   - Granular layer: granule cells, Golgi cells, glomeruli.\n   - Mossy fibres excite granule cells. Climbing fibres (from the olive) go straight to Purkinje cells. Purkinje cells inhibit the nuclei.\n - **Functional lobes:** vestibulo-, spino- and cerebrocerebellum.\n - **Vestibular pathway (central):** vestibular nuclei → vestibulospinal tracts, MLF, cerebellar connections.\n - **Spinocerebellar tracts (146):** dorsal (Clarke, ipsilateral, inferior peduncle) and ventral (double crossing, superior peduncle).\n - **4th ventricle roof and exits:** superior and inferior medullary velum, tela choroidea, fastigium, lateral recesses, median aperture (Magendie), lateral apertures (Luschka).\n - **Dura and vessels:** tentorium cerebelli, falx cerebelli. Vertebral → basilar arteries; PICA, AICA and SCA with territories.\n**See**\n - Cerebellar surface and peduncles.\n - Sagittal section through the vermis.\n - Cut the peduncles, remove the right hemisphere and inspect the 4th ventricle floor.\n - Horizontal section: cortex, corpus medullare, nuclei.\n - Find the tentorium and falx cerebelli.\n**Slides**\n - **4 Cerebellum HE:** three layers, with the row of Purkinje cell bodies as the landmark, a pale molecular layer and a dense granular layer.\n - **5 Cerebellum AgNO₃:** Purkinje dendritic trees, basket fibres around Purkinje bodies, granular layer.\n - **Redraw slides 6-9 from memory** and compare them with your Day 2 descriptions.\n**Draw:** the cerebellar circuit, the cortex as on your slide, and the cerebellum with its 3 peduncles. Add the roof to Diagram A.\n**Pathway page:** spinocerebellar tracts, vestibular connections and the cerebro-ponto-cerebellar loop.\n**Latin:** vermis, hemispherium cerebelli, lobus anterior/posterior/flocculonodularis, fissura prima, tonsilla, flocculus, nodulus, corpus medullare, arbor vitae, nucleus dentatus/emboliformis/globosus/fastigii, pedunculus cerebellaris superior/medius/inferior, velum medullare superius/inferius, apertura mediana, aperturae laterales, tentorium cerebelli, falx cerebelli, a. cerebelli inferior posterior/anterior/superior.\n**Closed-book questions**\n 1. Where do mossy and climbing fibres end, and which is the only output cell?\n 2. A tumour in the right cerebellar hemisphere: which side shows the signs?\n 3. Which peduncle carries what?\n### Weekend add-on A (Saturday): clinical correlation\n These also act as the 3-day review of Day 2.\n - **Cord syndromes:** Brown-Séquard, syringomyelia (cape distribution), anterior spinal artery syndrome, tabes dorsalis. For each, redraw the cord cross-section and shade the damaged tracts.\n - **Cerebellar signs:** ataxia, dysmetria, intention tremor, nystagmus and hypotonia, always ipsilateral.\n**Bridge-out:** tomorrow you finish the brainstem.",
            "kind": "theory",
            "ref": "128",
            "id": "gotham-atomic-neuro-05-001-topic-128-topic-128-microscopic-st",
            "sourceRefs": [
              "128"
            ]
          },
          {
            "title": "Topic 129 — Topic 129 — Cerebellar fibres and deep nuclei",
            "guide": "## DAY 5: Sat 5 Dec. Cerebellum, plus weekend add-on A\n **Topics 128, 129, 130 (roof and apertures), 174 (central), 146 (spinocerebellar). Slides 4, 5, plus redraw of 6-9.**\n **Bridge-in:** Anchor Sheet, Day 4 and Day 2.\n\n**Learn**\n - **External:** vermis, hemispheres, lobes (anterior, posterior, flocculonodular), fissura prima and posterolateralis, lingula, culmen, declive, folium, tuber, pyramis, uvula, nodulus, flocculus, tonsilla.\n - **Internal:** cortex, corpus medullare, arbor vitae, and the 4 nuclei from lateral to medial: dentate, emboliform, globose, fastigial (\"Don't Eat Greasy Food\").\n - **Peduncles:**\n   - Superior: mainly efferent (dentate → contralateral red nucleus and VL), plus the ventral spinocerebellar tract.\n   - Middle: afferent only.\n   - Inferior: dorsal spinocerebellar, cuneocerebellar, olivocerebellar, vestibulocerebellar and reticulocerebellar; efferent to the vestibular nuclei.\n - **Microstructure (128):**\n   - Molecular layer: stellate and basket cells.\n   - Purkinje layer: one row of large GABAergic cells.\n   - Granular layer: granule cells, Golgi cells, glomeruli.\n   - Mossy fibres excite granule cells. Climbing fibres (from the olive) go straight to Purkinje cells. Purkinje cells inhibit the nuclei.\n - **Functional lobes:** vestibulo-, spino- and cerebrocerebellum.\n - **Vestibular pathway (central):** vestibular nuclei → vestibulospinal tracts, MLF, cerebellar connections.\n - **Spinocerebellar tracts (146):** dorsal (Clarke, ipsilateral, inferior peduncle) and ventral (double crossing, superior peduncle).\n - **4th ventricle roof and exits:** superior and inferior medullary velum, tela choroidea, fastigium, lateral recesses, median aperture (Magendie), lateral apertures (Luschka).\n - **Dura and vessels:** tentorium cerebelli, falx cerebelli. Vertebral → basilar arteries; PICA, AICA and SCA with territories.\n**See**\n - Cerebellar surface and peduncles.\n - Sagittal section through the vermis.\n - Cut the peduncles, remove the right hemisphere and inspect the 4th ventricle floor.\n - Horizontal section: cortex, corpus medullare, nuclei.\n - Find the tentorium and falx cerebelli.\n**Slides**\n - **4 Cerebellum HE:** three layers, with the row of Purkinje cell bodies as the landmark, a pale molecular layer and a dense granular layer.\n - **5 Cerebellum AgNO₃:** Purkinje dendritic trees, basket fibres around Purkinje bodies, granular layer.\n - **Redraw slides 6-9 from memory** and compare them with your Day 2 descriptions.\n**Draw:** the cerebellar circuit, the cortex as on your slide, and the cerebellum with its 3 peduncles. Add the roof to Diagram A.\n**Pathway page:** spinocerebellar tracts, vestibular connections and the cerebro-ponto-cerebellar loop.\n**Latin:** vermis, hemispherium cerebelli, lobus anterior/posterior/flocculonodularis, fissura prima, tonsilla, flocculus, nodulus, corpus medullare, arbor vitae, nucleus dentatus/emboliformis/globosus/fastigii, pedunculus cerebellaris superior/medius/inferior, velum medullare superius/inferius, apertura mediana, aperturae laterales, tentorium cerebelli, falx cerebelli, a. cerebelli inferior posterior/anterior/superior.\n**Closed-book questions**\n 1. Where do mossy and climbing fibres end, and which is the only output cell?\n 2. A tumour in the right cerebellar hemisphere: which side shows the signs?\n 3. Which peduncle carries what?\n### Weekend add-on A (Saturday): clinical correlation\n These also act as the 3-day review of Day 2.\n - **Cord syndromes:** Brown-Séquard, syringomyelia (cape distribution), anterior spinal artery syndrome, tabes dorsalis. For each, redraw the cord cross-section and shade the damaged tracts.\n - **Cerebellar signs:** ataxia, dysmetria, intention tremor, nystagmus and hypotonia, always ipsilateral.\n**Bridge-out:** tomorrow you finish the brainstem.",
            "kind": "theory",
            "ref": "129",
            "id": "gotham-atomic-neuro-05-002-topic-129-topic-129-cerebellar-fib",
            "sourceRefs": [
              "129"
            ]
          },
          {
            "title": "Topic 130 — Topic 130 — Fourth ventricle",
            "guide": "## DAY 5: Sat 5 Dec. Cerebellum, plus weekend add-on A\n **Topics 128, 129, 130 (roof and apertures), 174 (central), 146 (spinocerebellar). Slides 4, 5, plus redraw of 6-9.**\n **Bridge-in:** Anchor Sheet, Day 4 and Day 2.\n\n**Learn**\n - **External:** vermis, hemispheres, lobes (anterior, posterior, flocculonodular), fissura prima and posterolateralis, lingula, culmen, declive, folium, tuber, pyramis, uvula, nodulus, flocculus, tonsilla.\n - **Internal:** cortex, corpus medullare, arbor vitae, and the 4 nuclei from lateral to medial: dentate, emboliform, globose, fastigial (\"Don't Eat Greasy Food\").\n - **Peduncles:**\n   - Superior: mainly efferent (dentate → contralateral red nucleus and VL), plus the ventral spinocerebellar tract.\n   - Middle: afferent only.\n   - Inferior: dorsal spinocerebellar, cuneocerebellar, olivocerebellar, vestibulocerebellar and reticulocerebellar; efferent to the vestibular nuclei.\n - **Microstructure (128):**\n   - Molecular layer: stellate and basket cells.\n   - Purkinje layer: one row of large GABAergic cells.\n   - Granular layer: granule cells, Golgi cells, glomeruli.\n   - Mossy fibres excite granule cells. Climbing fibres (from the olive) go straight to Purkinje cells. Purkinje cells inhibit the nuclei.\n - **Functional lobes:** vestibulo-, spino- and cerebrocerebellum.\n - **Vestibular pathway (central):** vestibular nuclei → vestibulospinal tracts, MLF, cerebellar connections.\n - **Spinocerebellar tracts (146):** dorsal (Clarke, ipsilateral, inferior peduncle) and ventral (double crossing, superior peduncle).\n - **4th ventricle roof and exits:** superior and inferior medullary velum, tela choroidea, fastigium, lateral recesses, median aperture (Magendie), lateral apertures (Luschka).\n - **Dura and vessels:** tentorium cerebelli, falx cerebelli. Vertebral → basilar arteries; PICA, AICA and SCA with territories.\n**See**\n - Cerebellar surface and peduncles.\n - Sagittal section through the vermis.\n - Cut the peduncles, remove the right hemisphere and inspect the 4th ventricle floor.\n - Horizontal section: cortex, corpus medullare, nuclei.\n - Find the tentorium and falx cerebelli.\n**Slides**\n - **4 Cerebellum HE:** three layers, with the row of Purkinje cell bodies as the landmark, a pale molecular layer and a dense granular layer.\n - **5 Cerebellum AgNO₃:** Purkinje dendritic trees, basket fibres around Purkinje bodies, granular layer.\n - **Redraw slides 6-9 from memory** and compare them with your Day 2 descriptions.\n**Draw:** the cerebellar circuit, the cortex as on your slide, and the cerebellum with its 3 peduncles. Add the roof to Diagram A.\n**Pathway page:** spinocerebellar tracts, vestibular connections and the cerebro-ponto-cerebellar loop.\n**Latin:** vermis, hemispherium cerebelli, lobus anterior/posterior/flocculonodularis, fissura prima, tonsilla, flocculus, nodulus, corpus medullare, arbor vitae, nucleus dentatus/emboliformis/globosus/fastigii, pedunculus cerebellaris superior/medius/inferior, velum medullare superius/inferius, apertura mediana, aperturae laterales, tentorium cerebelli, falx cerebelli, a. cerebelli inferior posterior/anterior/superior.\n**Closed-book questions**\n 1. Where do mossy and climbing fibres end, and which is the only output cell?\n 2. A tumour in the right cerebellar hemisphere: which side shows the signs?\n 3. Which peduncle carries what?\n### Weekend add-on A (Saturday): clinical correlation\n These also act as the 3-day review of Day 2.\n - **Cord syndromes:** Brown-Séquard, syringomyelia (cape distribution), anterior spinal artery syndrome, tabes dorsalis. For each, redraw the cord cross-section and shade the damaged tracts.\n - **Cerebellar signs:** ataxia, dysmetria, intention tremor, nystagmus and hypotonia, always ipsilateral.\n**Bridge-out:** tomorrow you finish the brainstem.",
            "kind": "theory",
            "ref": "130",
            "id": "gotham-atomic-neuro-05-003-topic-130-topic-130-fourth-ventric",
            "sourceRefs": [
              "130"
            ]
          },
          {
            "title": "Topic 174 — Auditory pathway",
            "guide": "## DAY 5: Sat 5 Dec. Cerebellum, plus weekend add-on A\n **Topics 128, 129, 130 (roof and apertures), 174 (central), 146 (spinocerebellar). Slides 4, 5, plus redraw of 6-9.**\n **Bridge-in:** Anchor Sheet, Day 4 and Day 2.\n\n**Learn**\n - **External:** vermis, hemispheres, lobes (anterior, posterior, flocculonodular), fissura prima and posterolateralis, lingula, culmen, declive, folium, tuber, pyramis, uvula, nodulus, flocculus, tonsilla.\n - **Internal:** cortex, corpus medullare, arbor vitae, and the 4 nuclei from lateral to medial: dentate, emboliform, globose, fastigial (\"Don't Eat Greasy Food\").\n - **Peduncles:**\n   - Superior: mainly efferent (dentate → contralateral red nucleus and VL), plus the ventral spinocerebellar tract.\n   - Middle: afferent only.\n   - Inferior: dorsal spinocerebellar, cuneocerebellar, olivocerebellar, vestibulocerebellar and reticulocerebellar; efferent to the vestibular nuclei.\n - **Microstructure (128):**\n   - Molecular layer: stellate and basket cells.\n   - Purkinje layer: one row of large GABAergic cells.\n   - Granular layer: granule cells, Golgi cells, glomeruli.\n   - Mossy fibres excite granule cells. Climbing fibres (from the olive) go straight to Purkinje cells. Purkinje cells inhibit the nuclei.\n - **Functional lobes:** vestibulo-, spino- and cerebrocerebellum.\n - **Vestibular pathway (central):** vestibular nuclei → vestibulospinal tracts, MLF, cerebellar connections.\n - **Spinocerebellar tracts (146):** dorsal (Clarke, ipsilateral, inferior peduncle) and ventral (double crossing, superior peduncle).\n - **4th ventricle roof and exits:** superior and inferior medullary velum, tela choroidea, fastigium, lateral recesses, median aperture (Magendie), lateral apertures (Luschka).\n - **Dura and vessels:** tentorium cerebelli, falx cerebelli. Vertebral → basilar arteries; PICA, AICA and SCA with territories.\n**See**\n - Cerebellar surface and peduncles.\n - Sagittal section through the vermis.\n - Cut the peduncles, remove the right hemisphere and inspect the 4th ventricle floor.\n - Horizontal section: cortex, corpus medullare, nuclei.\n - Find the tentorium and falx cerebelli.\n**Slides**\n - **4 Cerebellum HE:** three layers, with the row of Purkinje cell bodies as the landmark, a pale molecular layer and a dense granular layer.\n - **5 Cerebellum AgNO₃:** Purkinje dendritic trees, basket fibres around Purkinje bodies, granular layer.\n - **Redraw slides 6-9 from memory** and compare them with your Day 2 descriptions.\n**Draw:** the cerebellar circuit, the cortex as on your slide, and the cerebellum with its 3 peduncles. Add the roof to Diagram A.\n**Pathway page:** spinocerebellar tracts, vestibular connections and the cerebro-ponto-cerebellar loop.\n**Latin:** vermis, hemispherium cerebelli, lobus anterior/posterior/flocculonodularis, fissura prima, tonsilla, flocculus, nodulus, corpus medullare, arbor vitae, nucleus dentatus/emboliformis/globosus/fastigii, pedunculus cerebellaris superior/medius/inferior, velum medullare superius/inferius, apertura mediana, aperturae laterales, tentorium cerebelli, falx cerebelli, a. cerebelli inferior posterior/anterior/superior.\n**Closed-book questions**\n 1. Where do mossy and climbing fibres end, and which is the only output cell?\n 2. A tumour in the right cerebellar hemisphere: which side shows the signs?\n 3. Which peduncle carries what?\n### Weekend add-on A (Saturday): clinical correlation\n These also act as the 3-day review of Day 2.\n - **Cord syndromes:** Brown-Séquard, syringomyelia (cape distribution), anterior spinal artery syndrome, tabes dorsalis. For each, redraw the cord cross-section and shade the damaged tracts.\n - **Cerebellar signs:** ataxia, dysmetria, intention tremor, nystagmus and hypotonia, always ipsilateral.\n**Bridge-out:** tomorrow you finish the brainstem.",
            "kind": "theory",
            "ref": "174",
            "id": "gotham-atomic-neuro-05-004-topic-174-auditory-pathway",
            "sourceRefs": [
              "174"
            ]
          },
          {
            "title": "Topic 146 — Spinocerebellar tracts and deep sensation",
            "guide": "## DAY 5: Sat 5 Dec. Cerebellum, plus weekend add-on A\n **Topics 128, 129, 130 (roof and apertures), 174 (central), 146 (spinocerebellar). Slides 4, 5, plus redraw of 6-9.**\n **Bridge-in:** Anchor Sheet, Day 4 and Day 2.\n\n**Learn**\n - **External:** vermis, hemispheres, lobes (anterior, posterior, flocculonodular), fissura prima and posterolateralis, lingula, culmen, declive, folium, tuber, pyramis, uvula, nodulus, flocculus, tonsilla.\n - **Internal:** cortex, corpus medullare, arbor vitae, and the 4 nuclei from lateral to medial: dentate, emboliform, globose, fastigial (\"Don't Eat Greasy Food\").\n - **Peduncles:**\n   - Superior: mainly efferent (dentate → contralateral red nucleus and VL), plus the ventral spinocerebellar tract.\n   - Middle: afferent only.\n   - Inferior: dorsal spinocerebellar, cuneocerebellar, olivocerebellar, vestibulocerebellar and reticulocerebellar; efferent to the vestibular nuclei.\n - **Microstructure (128):**\n   - Molecular layer: stellate and basket cells.\n   - Purkinje layer: one row of large GABAergic cells.\n   - Granular layer: granule cells, Golgi cells, glomeruli.\n   - Mossy fibres excite granule cells. Climbing fibres (from the olive) go straight to Purkinje cells. Purkinje cells inhibit the nuclei.\n - **Functional lobes:** vestibulo-, spino- and cerebrocerebellum.\n - **Vestibular pathway (central):** vestibular nuclei → vestibulospinal tracts, MLF, cerebellar connections.\n - **Spinocerebellar tracts (146):** dorsal (Clarke, ipsilateral, inferior peduncle) and ventral (double crossing, superior peduncle).\n - **4th ventricle roof and exits:** superior and inferior medullary velum, tela choroidea, fastigium, lateral recesses, median aperture (Magendie), lateral apertures (Luschka).\n - **Dura and vessels:** tentorium cerebelli, falx cerebelli. Vertebral → basilar arteries; PICA, AICA and SCA with territories.\n**See**\n - Cerebellar surface and peduncles.\n - Sagittal section through the vermis.\n - Cut the peduncles, remove the right hemisphere and inspect the 4th ventricle floor.\n - Horizontal section: cortex, corpus medullare, nuclei.\n - Find the tentorium and falx cerebelli.\n**Slides**\n - **4 Cerebellum HE:** three layers, with the row of Purkinje cell bodies as the landmark, a pale molecular layer and a dense granular layer.\n - **5 Cerebellum AgNO₃:** Purkinje dendritic trees, basket fibres around Purkinje bodies, granular layer.\n - **Redraw slides 6-9 from memory** and compare them with your Day 2 descriptions.\n**Draw:** the cerebellar circuit, the cortex as on your slide, and the cerebellum with its 3 peduncles. Add the roof to Diagram A.\n**Pathway page:** spinocerebellar tracts, vestibular connections and the cerebro-ponto-cerebellar loop.\n**Latin:** vermis, hemispherium cerebelli, lobus anterior/posterior/flocculonodularis, fissura prima, tonsilla, flocculus, nodulus, corpus medullare, arbor vitae, nucleus dentatus/emboliformis/globosus/fastigii, pedunculus cerebellaris superior/medius/inferior, velum medullare superius/inferius, apertura mediana, aperturae laterales, tentorium cerebelli, falx cerebelli, a. cerebelli inferior posterior/anterior/superior.\n**Closed-book questions**\n 1. Where do mossy and climbing fibres end, and which is the only output cell?\n 2. A tumour in the right cerebellar hemisphere: which side shows the signs?\n 3. Which peduncle carries what?\n### Weekend add-on A (Saturday): clinical correlation\n These also act as the 3-day review of Day 2.\n - **Cord syndromes:** Brown-Séquard, syringomyelia (cape distribution), anterior spinal artery syndrome, tabes dorsalis. For each, redraw the cord cross-section and shade the damaged tracts.\n - **Cerebellar signs:** ataxia, dysmetria, intention tremor, nystagmus and hypotonia, always ipsilateral.\n**Bridge-out:** tomorrow you finish the brainstem.",
            "kind": "theory",
            "ref": "146",
            "id": "gotham-atomic-neuro-05-005-topic-146-spinocerebellar-tracts-a",
            "sourceRefs": [
              "146"
            ]
          },
          {
            "title": "Slide 4 — Cerebellum — H&E",
            "guide": "three layers, with the row of Purkinje cell bodies as the landmark, a pale molecular layer and a dense granular layer.\n - **5 Cerebellum AgNO₃:**",
            "kind": "slide",
            "ref": "SLIDE-4",
            "id": "gotham-atomic-neuro-05-006-slide-4-cerebellum-h-e",
            "sourceRefs": [
              "SLIDE-4"
            ]
          },
          {
            "title": "Slide 5 — Cerebellum — AgNO₃",
            "guide": "Purkinje dendritic trees, basket fibres around Purkinje bodies, granular layer.\n - **Redraw slides 6-9 from memory** and compare them with your Day 2 descriptions.\n**Draw:** the cerebellar circuit, the cortex as on your slide, and the cerebellum with its 3 peduncles. Add the roof to Diagram A.\n**Pathway page:** spinocerebellar tracts, vestibular connections and the cerebro-ponto-cerebellar loop.\n**Latin:** vermis, hemispherium cerebelli, lobus anterior/posterior/flocculonodularis, fissura prima, tonsilla, flocculus, nodulus, corpus medullare, arbor vitae, nucleus dentatus/emboliformis/globosus/fastigii, pedunculus cerebellaris superior/medius/inferior, velum medullare superius/inferius, apertura mediana, aperturae laterales, tentorium cerebelli, falx cerebelli, a. cerebelli inferior posterior/anterior/superior.\n**Closed-book questions**\n 1. Where do mossy and climbing fibres end, and which is the only output cell?\n 2. A tumour in the right cerebellar hemisphere: which side shows the signs?\n 3. Which peduncle carries what?\n### Weekend add-on A (Saturday): clinical correlation\n These also act as the 3-day review of Day 2.\n - **Cord syndromes:** Brown-Séquard, syringomyelia (cape distribution), anterior spinal artery syndrome, tabes dorsalis. For each, redraw the cord cross-section and shade the damaged tracts.\n - **Cerebellar signs:** ataxia, dysmetria, intention tremor, nystagmus and hypotonia, always ipsilateral.\n**Bridge-out:** tomorrow you finish the brainstem.",
            "kind": "slide",
            "ref": "SLIDE-5",
            "id": "gotham-atomic-neuro-05-007-slide-5-cerebellum-agno",
            "sourceRefs": [
              "SLIDE-5"
            ]
          },
          {
            "title": "Slide 6 — Spinal cord — H&E (Redraw and identify)",
            "guide": "Redraw and identify Slide 6 independently. State the stain, identify the low-power architecture and high-power features, explain the ultrastructure and distinguish the closest lookalike.",
            "kind": "slide",
            "ref": "SLIDE-6-REVIEW-D5",
            "id": "gotham-atomic-neuro-05-008-slide-6-spinal-cord-h-e-redraw-and",
            "sourceRefs": [
              "SLIDE-6-REVIEW-D5"
            ]
          },
          {
            "title": "Slide 7 — Spinal cord — AgNO₃ (Redraw and identify)",
            "guide": "Redraw and identify Slide 7 independently. State the stain, identify the low-power architecture and high-power features, explain the ultrastructure and distinguish the closest lookalike.",
            "kind": "slide",
            "ref": "SLIDE-7-REVIEW-D5",
            "id": "gotham-atomic-neuro-05-009-slide-7-spinal-cord-agno-redraw-an",
            "sourceRefs": [
              "SLIDE-7-REVIEW-D5"
            ]
          },
          {
            "title": "Slide 8 — Spinal ganglion — H&E (Redraw and identify)",
            "guide": "Redraw and identify Slide 8 independently. State the stain, identify the low-power architecture and high-power features, explain the ultrastructure and distinguish the closest lookalike.",
            "kind": "slide",
            "ref": "SLIDE-8-REVIEW-D5",
            "id": "gotham-atomic-neuro-05-010-slide-8-spinal-ganglion-h-e-redraw",
            "sourceRefs": [
              "SLIDE-8-REVIEW-D5"
            ]
          },
          {
            "title": "Slide 9 — Spinal ganglion — AgNO₃ (Redraw and identify)",
            "guide": "Redraw and identify Slide 9 independently. State the stain, identify the low-power architecture and high-power features, explain the ultrastructure and distinguish the closest lookalike.",
            "kind": "slide",
            "ref": "SLIDE-9-REVIEW-D5",
            "id": "gotham-atomic-neuro-05-011-slide-9-spinal-ganglion-agno-redra",
            "sourceRefs": [
              "SLIDE-9-REVIEW-D5"
            ]
          },
          {
            "title": "Practical identification — Cerebellar surface and peduncles.",
            "guide": "Cerebellar surface and peduncles.",
            "kind": "practical",
            "ref": "NEURO-SEE-D5-1",
            "sourceRefs": [
              "NEURO-SEE-D5-1"
            ],
            "id": "gotham-atomic-neuro-05-012-practical-identification-cerebella"
          },
          {
            "title": "Practical identification — Sagittal section through the vermis.",
            "guide": "Sagittal section through the vermis.",
            "kind": "practical",
            "ref": "NEURO-SEE-D5-2",
            "sourceRefs": [
              "NEURO-SEE-D5-2"
            ],
            "id": "gotham-atomic-neuro-05-013-practical-identification-sagittal-"
          },
          {
            "title": "Practical identification — Cut the peduncles, remove the right hemisphere and inspect the 4th ventricl",
            "guide": "Cut the peduncles, remove the right hemisphere and inspect the 4th ventricle floor.",
            "kind": "practical",
            "ref": "NEURO-SEE-D5-3",
            "sourceRefs": [
              "NEURO-SEE-D5-3"
            ],
            "id": "gotham-atomic-neuro-05-014-practical-identification-cut-the-p"
          },
          {
            "title": "Practical identification — Horizontal section",
            "guide": "Horizontal section: cortex, corpus medullare, nuclei.",
            "kind": "practical",
            "ref": "NEURO-SEE-D5-4",
            "sourceRefs": [
              "NEURO-SEE-D5-4"
            ],
            "id": "gotham-atomic-neuro-05-015-practical-identification-horizonta"
          },
          {
            "title": "Practical identification — Find the tentorium and falx cerebelli.",
            "guide": "Find the tentorium and falx cerebelli.",
            "kind": "practical",
            "ref": "NEURO-SEE-D5-5",
            "sourceRefs": [
              "NEURO-SEE-D5-5"
            ],
            "id": "gotham-atomic-neuro-05-016-practical-identification-find-the-"
          },
          {
            "title": "Practical identification — 4 Cerebellum HE",
            "guide": "**4 Cerebellum HE:** three layers, with the row of Purkinje cell bodies as the landmark, a pale molecular layer and a dense granular layer.",
            "kind": "practical",
            "ref": "NEURO-SEE-D5-6",
            "sourceRefs": [
              "NEURO-SEE-D5-6"
            ],
            "id": "gotham-atomic-neuro-05-017-practical-identification-4-cerebel"
          },
          {
            "title": "Practical identification — 5 Cerebellum AgNO₃",
            "guide": "**5 Cerebellum AgNO₃:** Purkinje dendritic trees, basket fibres around Purkinje bodies, granular layer.",
            "kind": "practical",
            "ref": "NEURO-SEE-D5-7",
            "sourceRefs": [
              "NEURO-SEE-D5-7"
            ],
            "id": "gotham-atomic-neuro-05-018-practical-identification-5-cerebel"
          },
          {
            "title": "Practical identification — Redraw slides 6-9 from memory and compare them with your Day 2 descriptions",
            "guide": "**Redraw slides 6-9 from memory** and compare them with your Day 2 descriptions.",
            "kind": "practical",
            "ref": "NEURO-SEE-D5-8",
            "sourceRefs": [
              "NEURO-SEE-D5-8"
            ],
            "id": "gotham-atomic-neuro-05-019-practical-identification-redraw-sl"
          }
        ],
        "brief": [
          [
            "Anchor sheet",
            "Draw before reading; label in Latin; trace pathways and lesion consequences."
          ]
        ],
        "replacesRecall": false
      },
      {
        "title": "Sun 6 Dec. Midbrain, whole brainstem, dura synthesis, plus weekend add-on B",
        "load": "Heavy",
        "tasks": [
          {
            "title": "Topic 131 — Topic 131 — Midbrain",
            "guide": "## DAY 6: Sun 6 Dec. Midbrain, whole brainstem, dura synthesis, plus weekend add-on B\n **Topics 131, 147 (oculomotor), CN III and IV, 149 and 152 (synthesis), auditory pathway (173, to the thalamus). Slides: none.**\n **Bridge-in:** Anchor Sheet, Day 5 and Day 3.\n\n**Learn**\n - **External:** crus cerebri, fossa interpeduncularis, III exit (interpeduncular), IV exit (dorsal, below the inferior colliculus), colliculi and brachia.\n - **Internal:**\n   - Tectum: colliculi.\n   - Tegmentum: red nucleus, substantia nigra (compacta is dopaminergic), periaqueductal grey, nuclei III (with Edinger-Westphal) and IV, MLF, lemnisci, decussation of the superior peduncle.\n   - Crus cerebri: frontopontine (medial), corticospinal and corticonuclear (middle), parieto-temporo-occipitopontine (lateral).\n - **2 levels:** inferior colliculus and superior colliculus.\n - **Oculomotor system (147):** frontal eye field, superior colliculus, nuclei III, IV and VI, MLF, pupillary light reflex.\n - **Tracts:** rubrospinal and tectospinal.\n - **Auditory pathway (173):** cochlear nuclei → trapezoid body → lateral lemniscus → inferior colliculus → brachium → MGB (tomorrow completes it).\n - **Blood supply:** basilar bifurcation, PCA, SCA, posterior communicating artery. Weber's syndrome.\n - **Cisterns:** interpeduncular, ambient, quadrigeminal, and the tentorial incisure.\n**See**\n - **Preparation of n. oculomotorius and n. trochlearis.**\n - Midbrain sections at both levels, found blind.\n - **Base of the brain:** point to the exit of every cranial nerve (III-XII) in order.\n - Whole brainstem, sagittal, with all 3 levels.\n**Draw:** midbrain at 2 levels, **the whole brainstem on one page** (B complete), and the oculomotor system.\n**Pathway page:** MLF, tectospinal, rubrospinal, corticonuclear fibres in the crus, and the auditory pathway as far as the inferior colliculus.\n**Latin:** pedunculus cerebri, crus cerebri, fossa interpeduncularis, tegmentum/tectum mesencephali, colliculus superior/inferior, brachium colliculi, aqueductus cerebri, nucleus ruber, substantia nigra, substantia grisea centralis, nucleus n. oculomotorii/trochlearis, fasciculus longitudinalis medialis, incisura tentorii, a. cerebri posterior, a. communicans posterior, a. basilaris.\n**Closed-book questions**\n 1. Why does IV exit dorsally and cross?\n 2. Where is the lesion in Weber's syndrome, and what are its signs?\n 3. A posterior communicating artery aneurysm compresses III. Which pupil dilates, and why do the superficial parasympathetic fibres suffer first?\n### Weekend add-on B (Sunday): dura and sinus synthesis, plus brainstem synthesis\n 1. **Dura formations (149):** falx cerebri, tentorium cerebelli, falx cerebelli, diaphragma sellae, cavum trigeminale. Place each on a specimen or model and name what it separates.\n 2. **Venous sinus map, drawn on one page (152):**\n    - Superior sagittal, inferior sagittal, great cerebral vein, straight, confluence, transverse, sigmoid, internal jugular vein.\n    - Cavernous, superior and inferior petrosal.\n    - Learn the direction of flow. The superficial veins and arachnoid granulations are confirmed on specimen on Day 8.\n 3. **Arachnoid and cisterns so far:** cerebellomedullary, pontine, interpeduncular, ambient, quadrigeminal.\n 4. **Brainstem vascular syndromes, one page:** Weber, Millard-Gubler, Wallenberg, medial medullary. Shade each lesion on your section diagrams.\n 5. **Cranial nerve grid:** all 12 from memory with nucleus, level, exit and function. Check it against Diagram D.\n 6. **Weekly mock pin test:** posterior and middle fossae, brainstem, cerebellum, dura folds and sinuses.\n**Bridge-out:** the aqueduct opens into the 3rd ventricle, between the two thalami.",
            "kind": "theory",
            "ref": "131",
            "id": "gotham-atomic-neuro-06-001-topic-131-topic-131-midbrain",
            "sourceRefs": [
              "131"
            ]
          },
          {
            "title": "Topic 147 — Topic 147 — Pyramidal and oculomotor systems",
            "guide": "## DAY 6: Sun 6 Dec. Midbrain, whole brainstem, dura synthesis, plus weekend add-on B\n **Topics 131, 147 (oculomotor), CN III and IV, 149 and 152 (synthesis), auditory pathway (173, to the thalamus). Slides: none.**\n **Bridge-in:** Anchor Sheet, Day 5 and Day 3.\n\n**Learn**\n - **External:** crus cerebri, fossa interpeduncularis, III exit (interpeduncular), IV exit (dorsal, below the inferior colliculus), colliculi and brachia.\n - **Internal:**\n   - Tectum: colliculi.\n   - Tegmentum: red nucleus, substantia nigra (compacta is dopaminergic), periaqueductal grey, nuclei III (with Edinger-Westphal) and IV, MLF, lemnisci, decussation of the superior peduncle.\n   - Crus cerebri: frontopontine (medial), corticospinal and corticonuclear (middle), parieto-temporo-occipitopontine (lateral).\n - **2 levels:** inferior colliculus and superior colliculus.\n - **Oculomotor system (147):** frontal eye field, superior colliculus, nuclei III, IV and VI, MLF, pupillary light reflex.\n - **Tracts:** rubrospinal and tectospinal.\n - **Auditory pathway (173):** cochlear nuclei → trapezoid body → lateral lemniscus → inferior colliculus → brachium → MGB (tomorrow completes it).\n - **Blood supply:** basilar bifurcation, PCA, SCA, posterior communicating artery. Weber's syndrome.\n - **Cisterns:** interpeduncular, ambient, quadrigeminal, and the tentorial incisure.\n**See**\n - **Preparation of n. oculomotorius and n. trochlearis.**\n - Midbrain sections at both levels, found blind.\n - **Base of the brain:** point to the exit of every cranial nerve (III-XII) in order.\n - Whole brainstem, sagittal, with all 3 levels.\n**Draw:** midbrain at 2 levels, **the whole brainstem on one page** (B complete), and the oculomotor system.\n**Pathway page:** MLF, tectospinal, rubrospinal, corticonuclear fibres in the crus, and the auditory pathway as far as the inferior colliculus.\n**Latin:** pedunculus cerebri, crus cerebri, fossa interpeduncularis, tegmentum/tectum mesencephali, colliculus superior/inferior, brachium colliculi, aqueductus cerebri, nucleus ruber, substantia nigra, substantia grisea centralis, nucleus n. oculomotorii/trochlearis, fasciculus longitudinalis medialis, incisura tentorii, a. cerebri posterior, a. communicans posterior, a. basilaris.\n**Closed-book questions**\n 1. Why does IV exit dorsally and cross?\n 2. Where is the lesion in Weber's syndrome, and what are its signs?\n 3. A posterior communicating artery aneurysm compresses III. Which pupil dilates, and why do the superficial parasympathetic fibres suffer first?\n### Weekend add-on B (Sunday): dura and sinus synthesis, plus brainstem synthesis\n 1. **Dura formations (149):** falx cerebri, tentorium cerebelli, falx cerebelli, diaphragma sellae, cavum trigeminale. Place each on a specimen or model and name what it separates.\n 2. **Venous sinus map, drawn on one page (152):**\n    - Superior sagittal, inferior sagittal, great cerebral vein, straight, confluence, transverse, sigmoid, internal jugular vein.\n    - Cavernous, superior and inferior petrosal.\n    - Learn the direction of flow. The superficial veins and arachnoid granulations are confirmed on specimen on Day 8.\n 3. **Arachnoid and cisterns so far:** cerebellomedullary, pontine, interpeduncular, ambient, quadrigeminal.\n 4. **Brainstem vascular syndromes, one page:** Weber, Millard-Gubler, Wallenberg, medial medullary. Shade each lesion on your section diagrams.\n 5. **Cranial nerve grid:** all 12 from memory with nucleus, level, exit and function. Check it against Diagram D.\n 6. **Weekly mock pin test:** posterior and middle fossae, brainstem, cerebellum, dura folds and sinuses.\n**Bridge-out:** the aqueduct opens into the 3rd ventricle, between the two thalami.",
            "kind": "theory",
            "ref": "147",
            "id": "gotham-atomic-neuro-06-002-topic-147-topic-147-pyramidal-and-",
            "sourceRefs": [
              "147"
            ]
          },
          {
            "title": "Topic 149 — Topic 149 — Meninges",
            "guide": "## DAY 6: Sun 6 Dec. Midbrain, whole brainstem, dura synthesis, plus weekend add-on B\n **Topics 131, 147 (oculomotor), CN III and IV, 149 and 152 (synthesis), auditory pathway (173, to the thalamus). Slides: none.**\n **Bridge-in:** Anchor Sheet, Day 5 and Day 3.\n\n**Learn**\n - **External:** crus cerebri, fossa interpeduncularis, III exit (interpeduncular), IV exit (dorsal, below the inferior colliculus), colliculi and brachia.\n - **Internal:**\n   - Tectum: colliculi.\n   - Tegmentum: red nucleus, substantia nigra (compacta is dopaminergic), periaqueductal grey, nuclei III (with Edinger-Westphal) and IV, MLF, lemnisci, decussation of the superior peduncle.\n   - Crus cerebri: frontopontine (medial), corticospinal and corticonuclear (middle), parieto-temporo-occipitopontine (lateral).\n - **2 levels:** inferior colliculus and superior colliculus.\n - **Oculomotor system (147):** frontal eye field, superior colliculus, nuclei III, IV and VI, MLF, pupillary light reflex.\n - **Tracts:** rubrospinal and tectospinal.\n - **Auditory pathway (173):** cochlear nuclei → trapezoid body → lateral lemniscus → inferior colliculus → brachium → MGB (tomorrow completes it).\n - **Blood supply:** basilar bifurcation, PCA, SCA, posterior communicating artery. Weber's syndrome.\n - **Cisterns:** interpeduncular, ambient, quadrigeminal, and the tentorial incisure.\n**See**\n - **Preparation of n. oculomotorius and n. trochlearis.**\n - Midbrain sections at both levels, found blind.\n - **Base of the brain:** point to the exit of every cranial nerve (III-XII) in order.\n - Whole brainstem, sagittal, with all 3 levels.\n**Draw:** midbrain at 2 levels, **the whole brainstem on one page** (B complete), and the oculomotor system.\n**Pathway page:** MLF, tectospinal, rubrospinal, corticonuclear fibres in the crus, and the auditory pathway as far as the inferior colliculus.\n**Latin:** pedunculus cerebri, crus cerebri, fossa interpeduncularis, tegmentum/tectum mesencephali, colliculus superior/inferior, brachium colliculi, aqueductus cerebri, nucleus ruber, substantia nigra, substantia grisea centralis, nucleus n. oculomotorii/trochlearis, fasciculus longitudinalis medialis, incisura tentorii, a. cerebri posterior, a. communicans posterior, a. basilaris.\n**Closed-book questions**\n 1. Why does IV exit dorsally and cross?\n 2. Where is the lesion in Weber's syndrome, and what are its signs?\n 3. A posterior communicating artery aneurysm compresses III. Which pupil dilates, and why do the superficial parasympathetic fibres suffer first?\n### Weekend add-on B (Sunday): dura and sinus synthesis, plus brainstem synthesis\n 1. **Dura formations (149):** falx cerebri, tentorium cerebelli, falx cerebelli, diaphragma sellae, cavum trigeminale. Place each on a specimen or model and name what it separates.\n 2. **Venous sinus map, drawn on one page (152):**\n    - Superior sagittal, inferior sagittal, great cerebral vein, straight, confluence, transverse, sigmoid, internal jugular vein.\n    - Cavernous, superior and inferior petrosal.\n    - Learn the direction of flow. The superficial veins and arachnoid granulations are confirmed on specimen on Day 8.\n 3. **Arachnoid and cisterns so far:** cerebellomedullary, pontine, interpeduncular, ambient, quadrigeminal.\n 4. **Brainstem vascular syndromes, one page:** Weber, Millard-Gubler, Wallenberg, medial medullary. Shade each lesion on your section diagrams.\n 5. **Cranial nerve grid:** all 12 from memory with nucleus, level, exit and function. Check it against Diagram D.\n 6. **Weekly mock pin test:** posterior and middle fossae, brainstem, cerebellum, dura folds and sinuses.\n**Bridge-out:** the aqueduct opens into the 3rd ventricle, between the two thalami.",
            "kind": "theory",
            "ref": "149",
            "id": "gotham-atomic-neuro-06-003-topic-149-topic-149-meninges",
            "sourceRefs": [
              "149"
            ]
          },
          {
            "title": "Topic 152 — Topic 152 — Dural venous sinuses and cerebral veins",
            "guide": "## DAY 6: Sun 6 Dec. Midbrain, whole brainstem, dura synthesis, plus weekend add-on B\n **Topics 131, 147 (oculomotor), CN III and IV, 149 and 152 (synthesis), auditory pathway (173, to the thalamus). Slides: none.**\n **Bridge-in:** Anchor Sheet, Day 5 and Day 3.\n\n**Learn**\n - **External:** crus cerebri, fossa interpeduncularis, III exit (interpeduncular), IV exit (dorsal, below the inferior colliculus), colliculi and brachia.\n - **Internal:**\n   - Tectum: colliculi.\n   - Tegmentum: red nucleus, substantia nigra (compacta is dopaminergic), periaqueductal grey, nuclei III (with Edinger-Westphal) and IV, MLF, lemnisci, decussation of the superior peduncle.\n   - Crus cerebri: frontopontine (medial), corticospinal and corticonuclear (middle), parieto-temporo-occipitopontine (lateral).\n - **2 levels:** inferior colliculus and superior colliculus.\n - **Oculomotor system (147):** frontal eye field, superior colliculus, nuclei III, IV and VI, MLF, pupillary light reflex.\n - **Tracts:** rubrospinal and tectospinal.\n - **Auditory pathway (173):** cochlear nuclei → trapezoid body → lateral lemniscus → inferior colliculus → brachium → MGB (tomorrow completes it).\n - **Blood supply:** basilar bifurcation, PCA, SCA, posterior communicating artery. Weber's syndrome.\n - **Cisterns:** interpeduncular, ambient, quadrigeminal, and the tentorial incisure.\n**See**\n - **Preparation of n. oculomotorius and n. trochlearis.**\n - Midbrain sections at both levels, found blind.\n - **Base of the brain:** point to the exit of every cranial nerve (III-XII) in order.\n - Whole brainstem, sagittal, with all 3 levels.\n**Draw:** midbrain at 2 levels, **the whole brainstem on one page** (B complete), and the oculomotor system.\n**Pathway page:** MLF, tectospinal, rubrospinal, corticonuclear fibres in the crus, and the auditory pathway as far as the inferior colliculus.\n**Latin:** pedunculus cerebri, crus cerebri, fossa interpeduncularis, tegmentum/tectum mesencephali, colliculus superior/inferior, brachium colliculi, aqueductus cerebri, nucleus ruber, substantia nigra, substantia grisea centralis, nucleus n. oculomotorii/trochlearis, fasciculus longitudinalis medialis, incisura tentorii, a. cerebri posterior, a. communicans posterior, a. basilaris.\n**Closed-book questions**\n 1. Why does IV exit dorsally and cross?\n 2. Where is the lesion in Weber's syndrome, and what are its signs?\n 3. A posterior communicating artery aneurysm compresses III. Which pupil dilates, and why do the superficial parasympathetic fibres suffer first?\n### Weekend add-on B (Sunday): dura and sinus synthesis, plus brainstem synthesis\n 1. **Dura formations (149):** falx cerebri, tentorium cerebelli, falx cerebelli, diaphragma sellae, cavum trigeminale. Place each on a specimen or model and name what it separates.\n 2. **Venous sinus map, drawn on one page (152):**\n    - Superior sagittal, inferior sagittal, great cerebral vein, straight, confluence, transverse, sigmoid, internal jugular vein.\n    - Cavernous, superior and inferior petrosal.\n    - Learn the direction of flow. The superficial veins and arachnoid granulations are confirmed on specimen on Day 8.\n 3. **Arachnoid and cisterns so far:** cerebellomedullary, pontine, interpeduncular, ambient, quadrigeminal.\n 4. **Brainstem vascular syndromes, one page:** Weber, Millard-Gubler, Wallenberg, medial medullary. Shade each lesion on your section diagrams.\n 5. **Cranial nerve grid:** all 12 from memory with nucleus, level, exit and function. Check it against Diagram D.\n 6. **Weekly mock pin test:** posterior and middle fossae, brainstem, cerebellum, dura folds and sinuses.\n**Bridge-out:** the aqueduct opens into the 3rd ventricle, between the two thalami.",
            "kind": "theory",
            "ref": "152",
            "id": "gotham-atomic-neuro-06-004-topic-152-topic-152-dural-venous-s",
            "sourceRefs": [
              "152"
            ]
          },
          {
            "title": "Topic 173 — Auditory pathway",
            "guide": "## DAY 6: Sun 6 Dec. Midbrain, whole brainstem, dura synthesis, plus weekend add-on B\n **Topics 131, 147 (oculomotor), CN III and IV, 149 and 152 (synthesis), auditory pathway (173, to the thalamus). Slides: none.**\n **Bridge-in:** Anchor Sheet, Day 5 and Day 3.\n\n**Learn**\n - **External:** crus cerebri, fossa interpeduncularis, III exit (interpeduncular), IV exit (dorsal, below the inferior colliculus), colliculi and brachia.\n - **Internal:**\n   - Tectum: colliculi.\n   - Tegmentum: red nucleus, substantia nigra (compacta is dopaminergic), periaqueductal grey, nuclei III (with Edinger-Westphal) and IV, MLF, lemnisci, decussation of the superior peduncle.\n   - Crus cerebri: frontopontine (medial), corticospinal and corticonuclear (middle), parieto-temporo-occipitopontine (lateral).\n - **2 levels:** inferior colliculus and superior colliculus.\n - **Oculomotor system (147):** frontal eye field, superior colliculus, nuclei III, IV and VI, MLF, pupillary light reflex.\n - **Tracts:** rubrospinal and tectospinal.\n - **Auditory pathway (173):** cochlear nuclei → trapezoid body → lateral lemniscus → inferior colliculus → brachium → MGB (tomorrow completes it).\n - **Blood supply:** basilar bifurcation, PCA, SCA, posterior communicating artery. Weber's syndrome.\n - **Cisterns:** interpeduncular, ambient, quadrigeminal, and the tentorial incisure.\n**See**\n - **Preparation of n. oculomotorius and n. trochlearis.**\n - Midbrain sections at both levels, found blind.\n - **Base of the brain:** point to the exit of every cranial nerve (III-XII) in order.\n - Whole brainstem, sagittal, with all 3 levels.\n**Draw:** midbrain at 2 levels, **the whole brainstem on one page** (B complete), and the oculomotor system.\n**Pathway page:** MLF, tectospinal, rubrospinal, corticonuclear fibres in the crus, and the auditory pathway as far as the inferior colliculus.\n**Latin:** pedunculus cerebri, crus cerebri, fossa interpeduncularis, tegmentum/tectum mesencephali, colliculus superior/inferior, brachium colliculi, aqueductus cerebri, nucleus ruber, substantia nigra, substantia grisea centralis, nucleus n. oculomotorii/trochlearis, fasciculus longitudinalis medialis, incisura tentorii, a. cerebri posterior, a. communicans posterior, a. basilaris.\n**Closed-book questions**\n 1. Why does IV exit dorsally and cross?\n 2. Where is the lesion in Weber's syndrome, and what are its signs?\n 3. A posterior communicating artery aneurysm compresses III. Which pupil dilates, and why do the superficial parasympathetic fibres suffer first?\n### Weekend add-on B (Sunday): dura and sinus synthesis, plus brainstem synthesis\n 1. **Dura formations (149):** falx cerebri, tentorium cerebelli, falx cerebelli, diaphragma sellae, cavum trigeminale. Place each on a specimen or model and name what it separates.\n 2. **Venous sinus map, drawn on one page (152):**\n    - Superior sagittal, inferior sagittal, great cerebral vein, straight, confluence, transverse, sigmoid, internal jugular vein.\n    - Cavernous, superior and inferior petrosal.\n    - Learn the direction of flow. The superficial veins and arachnoid granulations are confirmed on specimen on Day 8.\n 3. **Arachnoid and cisterns so far:** cerebellomedullary, pontine, interpeduncular, ambient, quadrigeminal.\n 4. **Brainstem vascular syndromes, one page:** Weber, Millard-Gubler, Wallenberg, medial medullary. Shade each lesion on your section diagrams.\n 5. **Cranial nerve grid:** all 12 from memory with nucleus, level, exit and function. Check it against Diagram D.\n 6. **Weekly mock pin test:** posterior and middle fossae, brainstem, cerebellum, dura folds and sinuses.\n**Bridge-out:** the aqueduct opens into the 3rd ventricle, between the two thalami.",
            "kind": "theory",
            "ref": "173",
            "id": "gotham-atomic-neuro-06-005-topic-173-auditory-pathway",
            "sourceRefs": [
              "173"
            ]
          },
          {
            "title": "Slide 2 — Cerebrum — silver stain",
            "guide": "inferior colliculus and superior colliculus.\n - **Oculomotor system (147):** frontal eye field, superior colliculus, nuclei III, IV and VI, MLF, pupillary light reflex.\n - **Tracts:** rubrospinal and tectospinal.\n - **Auditory pathway (173):** cochlear nuclei → trapezoid body → lateral lemniscus → inferior colliculus → brachium → MGB (tomorrow completes it).\n - **Blood supply:** basilar bifurcation, PCA, SCA, posterior communicating artery. Weber's syndrome.\n - **Cisterns:** interpeduncular, ambient, quadrigeminal, and the tentorial incisure.\n**See**\n - **Preparation of n. oculomotorius and n. trochlearis.**\n - Midbrain sections at both levels, found blind.\n - **Base of the brain:** point to the exit of every cranial nerve (III-XII) in order.\n - Whole brainstem, sagittal, with all 3 levels.\n**Draw:** midbrain at 2 levels, **the whole brainstem on one page** (B complete), and the oculomotor system.\n**Pathway page:** MLF, tectospinal, rubrospinal, corticonuclear fibres in the crus, and the auditory pathway as far as the inferior colliculus.\n**Latin:** pedunculus cerebri, crus cerebri, fossa interpeduncularis, tegmentum/tectum mesencephali, colliculus superior/inferior, brachium colliculi, aqueductus cerebri, nucleus ruber, substantia nigra, substantia grisea centralis, nucleus n. oculomotorii/trochlearis, fasciculus longitudinalis medialis, incisura tentorii, a. cerebri posterior, a. communicans posterior, a. basilaris.\n**Closed-book questions**\n 1. Why does IV exit dorsally and cross?\n 2. Where is the lesion in Weber's syndrome, and what are its signs?\n 3. A posterior communicating artery aneurysm compresses III. Which pupil dilates, and why do the superficial parasympathetic fibres suffer first?\n### Weekend add-on B (Sunday): dura and sinus synthesis, plus brainstem synthesis\n 1. **Dura formations (149):** falx cerebri, tentorium cerebelli, falx cerebelli, diaphragma sellae, cavum trigeminale. Place each on a specimen or model and name what it separates.\n 2. **Venous sinus map, drawn on one page (152):**\n    - Superior sagittal, inferior sagittal, great cerebral vein, straight, confluence, transverse, sigmoid, internal jugular vein.\n    - Cavernous, superior and inferior petrosal.\n    - Learn the direction of flow. The superficial veins and arachnoid granulations are confirmed on specimen on Day 8.\n 3. **Arachnoid and cisterns so far:** cerebellomedullary, pontine, interpeduncular, ambient, quadrigeminal.\n 4. **Brainstem vascular syndromes, one page:** Weber, Millard-Gubler, Wallenberg, medial medullary. Shade each lesion on your section diagrams.\n 5. **Cranial nerve grid:** all 12 from memory with nucleus, level, exit and function. Check it against Diagram D.\n 6. **Weekly mock pin test:** posterior and middle fossae, brainstem, cerebellum, dura folds and sinuses.\n**Bridge-out:** the aqueduct opens into the 3rd ventricle, between the two thalami.",
            "kind": "slide",
            "ref": "SLIDE-2",
            "id": "gotham-atomic-neuro-06-006-slide-2-cerebrum-silver-stain",
            "sourceRefs": [
              "SLIDE-2"
            ]
          },
          {
            "title": "Specimen, pathway and essay integration",
            "guide": "**Learn**\n - **External:** crus cerebri, fossa interpeduncularis, III exit (interpeduncular), IV exit (dorsal, below the inferior colliculus), colliculi and brachia.\n - **Internal:**\n   - Tectum: colliculi.\n   - Tegmentum: red nucleus, substantia nigra (compacta is dopaminergic), periaqueductal grey, nuclei III (with Edinger-Westphal) and IV, MLF, lemnisci, decussation of the superior peduncle.\n   - Crus cerebri: frontopontine (medial), corticospinal and corticonuclear (middle), parieto-temporo-occipitopontine (lateral).\n - **2 levels:** inferior colliculus and superior colliculus.\n - **Oculomotor system (147):** frontal eye field, superior colliculus, nuclei III, IV and VI, MLF, pupillary light reflex.\n - **Tracts:** rubrospinal and tectospinal.\n - **Auditory pathway (173):** cochlear nuclei → trapezoid body → lateral lemniscus → inferior colliculus → brachium → MGB (tomorrow completes it).\n - **Blood supply:** basilar bifurcation, PCA, SCA, posterior communicating artery. Weber's syndrome.\n - **Cisterns:** interpeduncular, ambient, quadrigeminal, and the tentorial incisure.\n**See**\n - **Preparation of n. oculomotorius and n. trochlearis.**\n - Midbrain sections at both levels, found blind.\n - **Base of the brain:** point to the exit of every cranial nerve (III-XII) in order.\n - Whole brainstem, sagittal, with all 3 levels.\n**Draw:** midbrain at 2 levels, **the whole brainstem on one page** (B complete), and the oculomotor system.\n**Pathway page:** MLF, tectospinal, rubrospinal, corticonuclear fibres in the crus, and the auditory pathway as far as the inferior colliculus.\n**Latin:** pedunculus cerebri, crus cerebri, fossa interpeduncularis, tegmentum/tectum mesencephali, colliculus superior/inferior, brachium colliculi, aqueductus cerebri, nucleus ruber, substantia nigra, substantia grisea centralis, nucleus n. oculomotorii/trochlearis, fasciculus longitudinalis medialis, incisura tentorii, a. cerebri posterior, a. communicans posterior, a. basilaris.\n**Closed-book questions**\n 1. Why does IV exit dorsally and cross?\n 2. Where is the lesion in Weber's syndrome, and what are its signs?\n 3. A posterior communicating artery aneurysm compresses III. Which pupil dilates, and why do the superficial parasympathetic fibres suffer first?\n### Weekend add-on B (Sunday): dura and sinus synthesis, plus brainstem synthesis\n 1. **Dura formations (149):** falx cerebri, tentorium cerebelli, falx cerebelli, diaphragma sellae, cavum trigeminale. Place each on a specimen or model and name what it separates.\n 2. **Venous sinus map, drawn on one page (152):**\n    - Superior sagittal, inferior sagittal, great cerebral vein, straight, confluence, transverse, sigmoid, internal jugular vein.\n    - Cavernous, superior and inferior petrosal.\n    - Learn the direction of flow. The superficial veins and arachnoid granulations are confirmed on specimen on Day 8.\n 3. **Arachnoid and cisterns so far:** cerebellomedullary, pontine, interpeduncular, ambient, quadrigeminal.\n 4. **Brainstem vascular syndromes, one page:** Weber, Millard-Gubler, Wallenberg, medial medullary. Shade each lesion on your section diagrams.\n 5. **Cranial nerve grid:** all 12 from memory with nucleus, level, exit and function. Check it against Diagram D.\n 6. **Weekly mock pin test:** posterior and middle fossae, brainstem, cerebellum, dura folds and sinuses.\n**Bridge-out:** the aqueduct opens into the 3rd ventricle, between the two thalami.",
            "kind": "practical",
            "ref": "INTEGRATE-D6",
            "id": "gotham-atomic-neuro-06-007-specimen-pathway-and-essay-integra",
            "sourceRefs": [
              "INTEGRATE-D6"
            ]
          },
          {
            "title": "Practical identification — Preparation of n. oculomotorius and n. trochlearis.",
            "guide": "**Preparation of n. oculomotorius and n. trochlearis.**",
            "kind": "practical",
            "ref": "NEURO-SEE-D6-1",
            "sourceRefs": [
              "NEURO-SEE-D6-1"
            ],
            "id": "gotham-atomic-neuro-06-008-practical-identification-preparati"
          },
          {
            "title": "Practical identification — Midbrain sections at both levels, found blind.",
            "guide": "Midbrain sections at both levels, found blind.",
            "kind": "practical",
            "ref": "NEURO-SEE-D6-2",
            "sourceRefs": [
              "NEURO-SEE-D6-2"
            ],
            "id": "gotham-atomic-neuro-06-009-practical-identification-midbrain-"
          },
          {
            "title": "Practical identification — Base of the brain",
            "guide": "**Base of the brain:** point to the exit of every cranial nerve (III-XII) in order.",
            "kind": "practical",
            "ref": "NEURO-SEE-D6-3",
            "sourceRefs": [
              "NEURO-SEE-D6-3"
            ],
            "id": "gotham-atomic-neuro-06-010-practical-identification-base-of-t"
          },
          {
            "title": "Practical identification — Whole brainstem, sagittal, with all 3 levels.",
            "guide": "Whole brainstem, sagittal, with all 3 levels.",
            "kind": "practical",
            "ref": "NEURO-SEE-D6-4",
            "sourceRefs": [
              "NEURO-SEE-D6-4"
            ],
            "id": "gotham-atomic-neuro-06-011-practical-identification-whole-bra"
          }
        ],
        "brief": [
          [
            "Anchor sheet",
            "Draw before reading; label in Latin; trace pathways and lesion consequences."
          ]
        ],
        "replacesRecall": false
      },
      {
        "title": "Mon 7 Dec. Diencephalon and 3rd ventricle (the light day)",
        "load": "Standard",
        "tasks": [
          {
            "title": "Topic 132 — Topic 132 — Thalamus, epithalamus and metathalamus",
            "guide": "## DAY 7: Mon 7 Dec. Diencephalon and 3rd ventricle (the light day)\n **Topics 132, 133, 134, 188 (central), 173 (completion), thalamic relays of 143-146, and the reticular formation. Slides: none.**\n **Bridge-in:** Anchor Sheet, Day 6 and Day 4.\n\n**Learn**\n - **Thalamus:**\n   - Groups: anterior, medial (MD), lateral (dorsal tier LD, LP and pulvinar; ventral tier VA, VL, VPL, VPM), intralaminar (centromedian), reticular, and the internal medullary lamina.\n   - Relays:\n| Nucleus | Receives |\n |---|---|\n | VPL | Medial lemniscus and spinothalamic |\n | VPM | Trigeminal and gustatory |\n | VL | Cerebellum |\n | VA | Pallidum |\n | LGB | Vision |\n | MGB | Hearing |\n | Anterior | Mammillothalamic tract |\n | MD | Limbic and prefrontal |\n- Blood supply: thalamoperforating and thalamogeniculate arteries (PCA).\n - **Metathalamus, epithalamus, subthalamus:** LGB and MGB; pineal, habenula, posterior commissure; subthalamic nucleus and zona incerta.\n - **Hypothalamus:** nuclei (preoptic, supraoptic, paraventricular, suprachiasmatic, ventromedial, dorsomedial, arcuate, posterior, mammillary), neurohypophysis (tract) and adenohypophysis (portal system), functions.\n - **3rd ventricle (134):**\n   - Walls: thalamus and hypothalamus, sulcus hypothalamicus.\n   - Anterior: lamina terminalis, anterior commissure, fornix columns.\n   - Floor: chiasm, tuber cinereum, infundibulum, mammillary bodies.\n   - Roof: tela choroidea.\n   - Posterior: pineal, posterior commissure, aqueduct.\n   - Recesses, foramen of Monro, adhesio interthalamica.\n - **Visual pathway (central):** retina → nerve → chiasm → tract → LGB → radiation (Meyer's loop) → area 17. Field defects at each level.\n - **Auditory pathway (completion):** inferior colliculus → MGB → transverse temporal gyri.\n - **Reticular formation:** raphe (serotonin), locus coeruleus (noradrenaline), ascending activating system via the intralaminar thalamus, respiratory and swallowing centres.\n**See**\n - Sagittal brain: thalamus, hypothalamus, ventricle walls, adhesio, pineal, mammillary bodies, tela choroidea, foramen of Monro.\n - **Skull:**\n   - Anterior fossa: lamina cribrosa, crista galli, foramen caecum.\n   - Middle fossa: canalis opticus, chiasmatic groove, sella turcica.\n - **Dura:** diaphragma sellae (the infundibulum passes through it) and the chiasmatic cistern.\n**Draw:** coronal thalamus section, 3rd ventricle with all walls, and the visual pathway with field defects shaded.\n**Pathway page:** the relays (VPL, VPM, LGB, MGB) and the complete visual and auditory pathways.\n**Protected repair slot (Fix G):** take your weak list from Days 1-6. Pick the 5 weakest items. Redraw each from blank, check, and redraw again. Re-attempt any closed-book question you failed.\n**Mini-essay:** thalamus or hypothalamus using the 7-point skeleton.\n**Latin:** thalamus, adhesio interthalamica, corpus geniculatum laterale/mediale, corpus pineale, habenula, commissura posterior, nucleus subthalamicus, hypothalamus, tuber cinereum, infundibulum, corpora mammillaria, chiasma opticum, hypophysis, ventriculus tertius, foramen interventriculare, lamina terminalis, diaphragma sellae, lamina cribrosa, canalis opticus.\n**Closed-book questions**\n 1. Which nucleus receives the medial lemniscus, and which the trigeminal lemniscus?\n 2. A pituitary tumour compresses the chiasm. Which field defect results?\n 3. Which structures does CSF pass from the foramen of Monro to the aqueduct?\n**Bridge-out:** glance at a lateral view of the brain. Tomorrow is the cortex.",
            "kind": "theory",
            "ref": "132",
            "id": "gotham-atomic-neuro-07-001-topic-132-topic-132-thalamus-epith",
            "sourceRefs": [
              "132"
            ]
          },
          {
            "title": "Topic 133 — Topic 133 — Subthalamus and hypothalamus",
            "guide": "## DAY 7: Mon 7 Dec. Diencephalon and 3rd ventricle (the light day)\n **Topics 132, 133, 134, 188 (central), 173 (completion), thalamic relays of 143-146, and the reticular formation. Slides: none.**\n **Bridge-in:** Anchor Sheet, Day 6 and Day 4.\n\n**Learn**\n - **Thalamus:**\n   - Groups: anterior, medial (MD), lateral (dorsal tier LD, LP and pulvinar; ventral tier VA, VL, VPL, VPM), intralaminar (centromedian), reticular, and the internal medullary lamina.\n   - Relays:\n| Nucleus | Receives |\n |---|---|\n | VPL | Medial lemniscus and spinothalamic |\n | VPM | Trigeminal and gustatory |\n | VL | Cerebellum |\n | VA | Pallidum |\n | LGB | Vision |\n | MGB | Hearing |\n | Anterior | Mammillothalamic tract |\n | MD | Limbic and prefrontal |\n- Blood supply: thalamoperforating and thalamogeniculate arteries (PCA).\n - **Metathalamus, epithalamus, subthalamus:** LGB and MGB; pineal, habenula, posterior commissure; subthalamic nucleus and zona incerta.\n - **Hypothalamus:** nuclei (preoptic, supraoptic, paraventricular, suprachiasmatic, ventromedial, dorsomedial, arcuate, posterior, mammillary), neurohypophysis (tract) and adenohypophysis (portal system), functions.\n - **3rd ventricle (134):**\n   - Walls: thalamus and hypothalamus, sulcus hypothalamicus.\n   - Anterior: lamina terminalis, anterior commissure, fornix columns.\n   - Floor: chiasm, tuber cinereum, infundibulum, mammillary bodies.\n   - Roof: tela choroidea.\n   - Posterior: pineal, posterior commissure, aqueduct.\n   - Recesses, foramen of Monro, adhesio interthalamica.\n - **Visual pathway (central):** retina → nerve → chiasm → tract → LGB → radiation (Meyer's loop) → area 17. Field defects at each level.\n - **Auditory pathway (completion):** inferior colliculus → MGB → transverse temporal gyri.\n - **Reticular formation:** raphe (serotonin), locus coeruleus (noradrenaline), ascending activating system via the intralaminar thalamus, respiratory and swallowing centres.\n**See**\n - Sagittal brain: thalamus, hypothalamus, ventricle walls, adhesio, pineal, mammillary bodies, tela choroidea, foramen of Monro.\n - **Skull:**\n   - Anterior fossa: lamina cribrosa, crista galli, foramen caecum.\n   - Middle fossa: canalis opticus, chiasmatic groove, sella turcica.\n - **Dura:** diaphragma sellae (the infundibulum passes through it) and the chiasmatic cistern.\n**Draw:** coronal thalamus section, 3rd ventricle with all walls, and the visual pathway with field defects shaded.\n**Pathway page:** the relays (VPL, VPM, LGB, MGB) and the complete visual and auditory pathways.\n**Protected repair slot (Fix G):** take your weak list from Days 1-6. Pick the 5 weakest items. Redraw each from blank, check, and redraw again. Re-attempt any closed-book question you failed.\n**Mini-essay:** thalamus or hypothalamus using the 7-point skeleton.\n**Latin:** thalamus, adhesio interthalamica, corpus geniculatum laterale/mediale, corpus pineale, habenula, commissura posterior, nucleus subthalamicus, hypothalamus, tuber cinereum, infundibulum, corpora mammillaria, chiasma opticum, hypophysis, ventriculus tertius, foramen interventriculare, lamina terminalis, diaphragma sellae, lamina cribrosa, canalis opticus.\n**Closed-book questions**\n 1. Which nucleus receives the medial lemniscus, and which the trigeminal lemniscus?\n 2. A pituitary tumour compresses the chiasm. Which field defect results?\n 3. Which structures does CSF pass from the foramen of Monro to the aqueduct?\n**Bridge-out:** glance at a lateral view of the brain. Tomorrow is the cortex.",
            "kind": "theory",
            "ref": "133",
            "id": "gotham-atomic-neuro-07-002-topic-133-topic-133-subthalamus-an",
            "sourceRefs": [
              "133"
            ]
          },
          {
            "title": "Topic 134 — Topic 134 — Third ventricle",
            "guide": "## DAY 7: Mon 7 Dec. Diencephalon and 3rd ventricle (the light day)\n **Topics 132, 133, 134, 188 (central), 173 (completion), thalamic relays of 143-146, and the reticular formation. Slides: none.**\n **Bridge-in:** Anchor Sheet, Day 6 and Day 4.\n\n**Learn**\n - **Thalamus:**\n   - Groups: anterior, medial (MD), lateral (dorsal tier LD, LP and pulvinar; ventral tier VA, VL, VPL, VPM), intralaminar (centromedian), reticular, and the internal medullary lamina.\n   - Relays:\n| Nucleus | Receives |\n |---|---|\n | VPL | Medial lemniscus and spinothalamic |\n | VPM | Trigeminal and gustatory |\n | VL | Cerebellum |\n | VA | Pallidum |\n | LGB | Vision |\n | MGB | Hearing |\n | Anterior | Mammillothalamic tract |\n | MD | Limbic and prefrontal |\n- Blood supply: thalamoperforating and thalamogeniculate arteries (PCA).\n - **Metathalamus, epithalamus, subthalamus:** LGB and MGB; pineal, habenula, posterior commissure; subthalamic nucleus and zona incerta.\n - **Hypothalamus:** nuclei (preoptic, supraoptic, paraventricular, suprachiasmatic, ventromedial, dorsomedial, arcuate, posterior, mammillary), neurohypophysis (tract) and adenohypophysis (portal system), functions.\n - **3rd ventricle (134):**\n   - Walls: thalamus and hypothalamus, sulcus hypothalamicus.\n   - Anterior: lamina terminalis, anterior commissure, fornix columns.\n   - Floor: chiasm, tuber cinereum, infundibulum, mammillary bodies.\n   - Roof: tela choroidea.\n   - Posterior: pineal, posterior commissure, aqueduct.\n   - Recesses, foramen of Monro, adhesio interthalamica.\n - **Visual pathway (central):** retina → nerve → chiasm → tract → LGB → radiation (Meyer's loop) → area 17. Field defects at each level.\n - **Auditory pathway (completion):** inferior colliculus → MGB → transverse temporal gyri.\n - **Reticular formation:** raphe (serotonin), locus coeruleus (noradrenaline), ascending activating system via the intralaminar thalamus, respiratory and swallowing centres.\n**See**\n - Sagittal brain: thalamus, hypothalamus, ventricle walls, adhesio, pineal, mammillary bodies, tela choroidea, foramen of Monro.\n - **Skull:**\n   - Anterior fossa: lamina cribrosa, crista galli, foramen caecum.\n   - Middle fossa: canalis opticus, chiasmatic groove, sella turcica.\n - **Dura:** diaphragma sellae (the infundibulum passes through it) and the chiasmatic cistern.\n**Draw:** coronal thalamus section, 3rd ventricle with all walls, and the visual pathway with field defects shaded.\n**Pathway page:** the relays (VPL, VPM, LGB, MGB) and the complete visual and auditory pathways.\n**Protected repair slot (Fix G):** take your weak list from Days 1-6. Pick the 5 weakest items. Redraw each from blank, check, and redraw again. Re-attempt any closed-book question you failed.\n**Mini-essay:** thalamus or hypothalamus using the 7-point skeleton.\n**Latin:** thalamus, adhesio interthalamica, corpus geniculatum laterale/mediale, corpus pineale, habenula, commissura posterior, nucleus subthalamicus, hypothalamus, tuber cinereum, infundibulum, corpora mammillaria, chiasma opticum, hypophysis, ventriculus tertius, foramen interventriculare, lamina terminalis, diaphragma sellae, lamina cribrosa, canalis opticus.\n**Closed-book questions**\n 1. Which nucleus receives the medial lemniscus, and which the trigeminal lemniscus?\n 2. A pituitary tumour compresses the chiasm. Which field defect results?\n 3. Which structures does CSF pass from the foramen of Monro to the aqueduct?\n**Bridge-out:** glance at a lateral view of the brain. Tomorrow is the cortex.",
            "kind": "theory",
            "ref": "134",
            "id": "gotham-atomic-neuro-07-003-topic-134-topic-134-third-ventricl",
            "sourceRefs": [
              "134"
            ]
          },
          {
            "title": "Topic 188 — Visual pathway",
            "guide": "## DAY 7: Mon 7 Dec. Diencephalon and 3rd ventricle (the light day)\n **Topics 132, 133, 134, 188 (central), 173 (completion), thalamic relays of 143-146, and the reticular formation. Slides: none.**\n **Bridge-in:** Anchor Sheet, Day 6 and Day 4.\n\n**Learn**\n - **Thalamus:**\n   - Groups: anterior, medial (MD), lateral (dorsal tier LD, LP and pulvinar; ventral tier VA, VL, VPL, VPM), intralaminar (centromedian), reticular, and the internal medullary lamina.\n   - Relays:\n| Nucleus | Receives |\n |---|---|\n | VPL | Medial lemniscus and spinothalamic |\n | VPM | Trigeminal and gustatory |\n | VL | Cerebellum |\n | VA | Pallidum |\n | LGB | Vision |\n | MGB | Hearing |\n | Anterior | Mammillothalamic tract |\n | MD | Limbic and prefrontal |\n- Blood supply: thalamoperforating and thalamogeniculate arteries (PCA).\n - **Metathalamus, epithalamus, subthalamus:** LGB and MGB; pineal, habenula, posterior commissure; subthalamic nucleus and zona incerta.\n - **Hypothalamus:** nuclei (preoptic, supraoptic, paraventricular, suprachiasmatic, ventromedial, dorsomedial, arcuate, posterior, mammillary), neurohypophysis (tract) and adenohypophysis (portal system), functions.\n - **3rd ventricle (134):**\n   - Walls: thalamus and hypothalamus, sulcus hypothalamicus.\n   - Anterior: lamina terminalis, anterior commissure, fornix columns.\n   - Floor: chiasm, tuber cinereum, infundibulum, mammillary bodies.\n   - Roof: tela choroidea.\n   - Posterior: pineal, posterior commissure, aqueduct.\n   - Recesses, foramen of Monro, adhesio interthalamica.\n - **Visual pathway (central):** retina → nerve → chiasm → tract → LGB → radiation (Meyer's loop) → area 17. Field defects at each level.\n - **Auditory pathway (completion):** inferior colliculus → MGB → transverse temporal gyri.\n - **Reticular formation:** raphe (serotonin), locus coeruleus (noradrenaline), ascending activating system via the intralaminar thalamus, respiratory and swallowing centres.\n**See**\n - Sagittal brain: thalamus, hypothalamus, ventricle walls, adhesio, pineal, mammillary bodies, tela choroidea, foramen of Monro.\n - **Skull:**\n   - Anterior fossa: lamina cribrosa, crista galli, foramen caecum.\n   - Middle fossa: canalis opticus, chiasmatic groove, sella turcica.\n - **Dura:** diaphragma sellae (the infundibulum passes through it) and the chiasmatic cistern.\n**Draw:** coronal thalamus section, 3rd ventricle with all walls, and the visual pathway with field defects shaded.\n**Pathway page:** the relays (VPL, VPM, LGB, MGB) and the complete visual and auditory pathways.\n**Protected repair slot (Fix G):** take your weak list from Days 1-6. Pick the 5 weakest items. Redraw each from blank, check, and redraw again. Re-attempt any closed-book question you failed.\n**Mini-essay:** thalamus or hypothalamus using the 7-point skeleton.\n**Latin:** thalamus, adhesio interthalamica, corpus geniculatum laterale/mediale, corpus pineale, habenula, commissura posterior, nucleus subthalamicus, hypothalamus, tuber cinereum, infundibulum, corpora mammillaria, chiasma opticum, hypophysis, ventriculus tertius, foramen interventriculare, lamina terminalis, diaphragma sellae, lamina cribrosa, canalis opticus.\n**Closed-book questions**\n 1. Which nucleus receives the medial lemniscus, and which the trigeminal lemniscus?\n 2. A pituitary tumour compresses the chiasm. Which field defect results?\n 3. Which structures does CSF pass from the foramen of Monro to the aqueduct?\n**Bridge-out:** glance at a lateral view of the brain. Tomorrow is the cortex.",
            "kind": "theory",
            "ref": "188",
            "id": "gotham-atomic-neuro-07-004-topic-188-visual-pathway",
            "sourceRefs": [
              "188"
            ]
          },
          {
            "title": "Topic 173 — Auditory pathway",
            "guide": "## DAY 7: Mon 7 Dec. Diencephalon and 3rd ventricle (the light day)\n **Topics 132, 133, 134, 188 (central), 173 (completion), thalamic relays of 143-146, and the reticular formation. Slides: none.**\n **Bridge-in:** Anchor Sheet, Day 6 and Day 4.\n\n**Learn**\n - **Thalamus:**\n   - Groups: anterior, medial (MD), lateral (dorsal tier LD, LP and pulvinar; ventral tier VA, VL, VPL, VPM), intralaminar (centromedian), reticular, and the internal medullary lamina.\n   - Relays:\n| Nucleus | Receives |\n |---|---|\n | VPL | Medial lemniscus and spinothalamic |\n | VPM | Trigeminal and gustatory |\n | VL | Cerebellum |\n | VA | Pallidum |\n | LGB | Vision |\n | MGB | Hearing |\n | Anterior | Mammillothalamic tract |\n | MD | Limbic and prefrontal |\n- Blood supply: thalamoperforating and thalamogeniculate arteries (PCA).\n - **Metathalamus, epithalamus, subthalamus:** LGB and MGB; pineal, habenula, posterior commissure; subthalamic nucleus and zona incerta.\n - **Hypothalamus:** nuclei (preoptic, supraoptic, paraventricular, suprachiasmatic, ventromedial, dorsomedial, arcuate, posterior, mammillary), neurohypophysis (tract) and adenohypophysis (portal system), functions.\n - **3rd ventricle (134):**\n   - Walls: thalamus and hypothalamus, sulcus hypothalamicus.\n   - Anterior: lamina terminalis, anterior commissure, fornix columns.\n   - Floor: chiasm, tuber cinereum, infundibulum, mammillary bodies.\n   - Roof: tela choroidea.\n   - Posterior: pineal, posterior commissure, aqueduct.\n   - Recesses, foramen of Monro, adhesio interthalamica.\n - **Visual pathway (central):** retina → nerve → chiasm → tract → LGB → radiation (Meyer's loop) → area 17. Field defects at each level.\n - **Auditory pathway (completion):** inferior colliculus → MGB → transverse temporal gyri.\n - **Reticular formation:** raphe (serotonin), locus coeruleus (noradrenaline), ascending activating system via the intralaminar thalamus, respiratory and swallowing centres.\n**See**\n - Sagittal brain: thalamus, hypothalamus, ventricle walls, adhesio, pineal, mammillary bodies, tela choroidea, foramen of Monro.\n - **Skull:**\n   - Anterior fossa: lamina cribrosa, crista galli, foramen caecum.\n   - Middle fossa: canalis opticus, chiasmatic groove, sella turcica.\n - **Dura:** diaphragma sellae (the infundibulum passes through it) and the chiasmatic cistern.\n**Draw:** coronal thalamus section, 3rd ventricle with all walls, and the visual pathway with field defects shaded.\n**Pathway page:** the relays (VPL, VPM, LGB, MGB) and the complete visual and auditory pathways.\n**Protected repair slot (Fix G):** take your weak list from Days 1-6. Pick the 5 weakest items. Redraw each from blank, check, and redraw again. Re-attempt any closed-book question you failed.\n**Mini-essay:** thalamus or hypothalamus using the 7-point skeleton.\n**Latin:** thalamus, adhesio interthalamica, corpus geniculatum laterale/mediale, corpus pineale, habenula, commissura posterior, nucleus subthalamicus, hypothalamus, tuber cinereum, infundibulum, corpora mammillaria, chiasma opticum, hypophysis, ventriculus tertius, foramen interventriculare, lamina terminalis, diaphragma sellae, lamina cribrosa, canalis opticus.\n**Closed-book questions**\n 1. Which nucleus receives the medial lemniscus, and which the trigeminal lemniscus?\n 2. A pituitary tumour compresses the chiasm. Which field defect results?\n 3. Which structures does CSF pass from the foramen of Monro to the aqueduct?\n**Bridge-out:** glance at a lateral view of the brain. Tomorrow is the cortex.",
            "kind": "theory",
            "ref": "173",
            "id": "gotham-atomic-neuro-07-005-topic-173-auditory-pathway",
            "sourceRefs": [
              "173"
            ]
          },
          {
            "title": "Topic 143 — Touch and pressure pathways",
            "guide": "## DAY 7: Mon 7 Dec. Diencephalon and 3rd ventricle (the light day)\n **Topics 132, 133, 134, 188 (central), 173 (completion), thalamic relays of 143-146, and the reticular formation. Slides: none.**\n **Bridge-in:** Anchor Sheet, Day 6 and Day 4.\n\n**Learn**\n - **Thalamus:**\n   - Groups: anterior, medial (MD), lateral (dorsal tier LD, LP and pulvinar; ventral tier VA, VL, VPL, VPM), intralaminar (centromedian), reticular, and the internal medullary lamina.\n   - Relays:\n| Nucleus | Receives |\n |---|---|\n | VPL | Medial lemniscus and spinothalamic |\n | VPM | Trigeminal and gustatory |\n | VL | Cerebellum |\n | VA | Pallidum |\n | LGB | Vision |\n | MGB | Hearing |\n | Anterior | Mammillothalamic tract |\n | MD | Limbic and prefrontal |\n- Blood supply: thalamoperforating and thalamogeniculate arteries (PCA).\n - **Metathalamus, epithalamus, subthalamus:** LGB and MGB; pineal, habenula, posterior commissure; subthalamic nucleus and zona incerta.\n - **Hypothalamus:** nuclei (preoptic, supraoptic, paraventricular, suprachiasmatic, ventromedial, dorsomedial, arcuate, posterior, mammillary), neurohypophysis (tract) and adenohypophysis (portal system), functions.\n - **3rd ventricle (134):**\n   - Walls: thalamus and hypothalamus, sulcus hypothalamicus.\n   - Anterior: lamina terminalis, anterior commissure, fornix columns.\n   - Floor: chiasm, tuber cinereum, infundibulum, mammillary bodies.\n   - Roof: tela choroidea.\n   - Posterior: pineal, posterior commissure, aqueduct.\n   - Recesses, foramen of Monro, adhesio interthalamica.\n - **Visual pathway (central):** retina → nerve → chiasm → tract → LGB → radiation (Meyer's loop) → area 17. Field defects at each level.\n - **Auditory pathway (completion):** inferior colliculus → MGB → transverse temporal gyri.\n - **Reticular formation:** raphe (serotonin), locus coeruleus (noradrenaline), ascending activating system via the intralaminar thalamus, respiratory and swallowing centres.\n**See**\n - Sagittal brain: thalamus, hypothalamus, ventricle walls, adhesio, pineal, mammillary bodies, tela choroidea, foramen of Monro.\n - **Skull:**\n   - Anterior fossa: lamina cribrosa, crista galli, foramen caecum.\n   - Middle fossa: canalis opticus, chiasmatic groove, sella turcica.\n - **Dura:** diaphragma sellae (the infundibulum passes through it) and the chiasmatic cistern.\n**Draw:** coronal thalamus section, 3rd ventricle with all walls, and the visual pathway with field defects shaded.\n**Pathway page:** the relays (VPL, VPM, LGB, MGB) and the complete visual and auditory pathways.\n**Protected repair slot (Fix G):** take your weak list from Days 1-6. Pick the 5 weakest items. Redraw each from blank, check, and redraw again. Re-attempt any closed-book question you failed.\n**Mini-essay:** thalamus or hypothalamus using the 7-point skeleton.\n**Latin:** thalamus, adhesio interthalamica, corpus geniculatum laterale/mediale, corpus pineale, habenula, commissura posterior, nucleus subthalamicus, hypothalamus, tuber cinereum, infundibulum, corpora mammillaria, chiasma opticum, hypophysis, ventriculus tertius, foramen interventriculare, lamina terminalis, diaphragma sellae, lamina cribrosa, canalis opticus.\n**Closed-book questions**\n 1. Which nucleus receives the medial lemniscus, and which the trigeminal lemniscus?\n 2. A pituitary tumour compresses the chiasm. Which field defect results?\n 3. Which structures does CSF pass from the foramen of Monro to the aqueduct?\n**Bridge-out:** glance at a lateral view of the brain. Tomorrow is the cortex.",
            "kind": "theory",
            "ref": "143",
            "id": "gotham-atomic-neuro-07-006-topic-143-touch-and-pressure-pathw",
            "sourceRefs": [
              "143"
            ]
          },
          {
            "title": "Topic 146 — Spinocerebellar tracts and deep sensation",
            "guide": "## DAY 7: Mon 7 Dec. Diencephalon and 3rd ventricle (the light day)\n **Topics 132, 133, 134, 188 (central), 173 (completion), thalamic relays of 143-146, and the reticular formation. Slides: none.**\n **Bridge-in:** Anchor Sheet, Day 6 and Day 4.\n\n**Learn**\n - **Thalamus:**\n   - Groups: anterior, medial (MD), lateral (dorsal tier LD, LP and pulvinar; ventral tier VA, VL, VPL, VPM), intralaminar (centromedian), reticular, and the internal medullary lamina.\n   - Relays:\n| Nucleus | Receives |\n |---|---|\n | VPL | Medial lemniscus and spinothalamic |\n | VPM | Trigeminal and gustatory |\n | VL | Cerebellum |\n | VA | Pallidum |\n | LGB | Vision |\n | MGB | Hearing |\n | Anterior | Mammillothalamic tract |\n | MD | Limbic and prefrontal |\n- Blood supply: thalamoperforating and thalamogeniculate arteries (PCA).\n - **Metathalamus, epithalamus, subthalamus:** LGB and MGB; pineal, habenula, posterior commissure; subthalamic nucleus and zona incerta.\n - **Hypothalamus:** nuclei (preoptic, supraoptic, paraventricular, suprachiasmatic, ventromedial, dorsomedial, arcuate, posterior, mammillary), neurohypophysis (tract) and adenohypophysis (portal system), functions.\n - **3rd ventricle (134):**\n   - Walls: thalamus and hypothalamus, sulcus hypothalamicus.\n   - Anterior: lamina terminalis, anterior commissure, fornix columns.\n   - Floor: chiasm, tuber cinereum, infundibulum, mammillary bodies.\n   - Roof: tela choroidea.\n   - Posterior: pineal, posterior commissure, aqueduct.\n   - Recesses, foramen of Monro, adhesio interthalamica.\n - **Visual pathway (central):** retina → nerve → chiasm → tract → LGB → radiation (Meyer's loop) → area 17. Field defects at each level.\n - **Auditory pathway (completion):** inferior colliculus → MGB → transverse temporal gyri.\n - **Reticular formation:** raphe (serotonin), locus coeruleus (noradrenaline), ascending activating system via the intralaminar thalamus, respiratory and swallowing centres.\n**See**\n - Sagittal brain: thalamus, hypothalamus, ventricle walls, adhesio, pineal, mammillary bodies, tela choroidea, foramen of Monro.\n - **Skull:**\n   - Anterior fossa: lamina cribrosa, crista galli, foramen caecum.\n   - Middle fossa: canalis opticus, chiasmatic groove, sella turcica.\n - **Dura:** diaphragma sellae (the infundibulum passes through it) and the chiasmatic cistern.\n**Draw:** coronal thalamus section, 3rd ventricle with all walls, and the visual pathway with field defects shaded.\n**Pathway page:** the relays (VPL, VPM, LGB, MGB) and the complete visual and auditory pathways.\n**Protected repair slot (Fix G):** take your weak list from Days 1-6. Pick the 5 weakest items. Redraw each from blank, check, and redraw again. Re-attempt any closed-book question you failed.\n**Mini-essay:** thalamus or hypothalamus using the 7-point skeleton.\n**Latin:** thalamus, adhesio interthalamica, corpus geniculatum laterale/mediale, corpus pineale, habenula, commissura posterior, nucleus subthalamicus, hypothalamus, tuber cinereum, infundibulum, corpora mammillaria, chiasma opticum, hypophysis, ventriculus tertius, foramen interventriculare, lamina terminalis, diaphragma sellae, lamina cribrosa, canalis opticus.\n**Closed-book questions**\n 1. Which nucleus receives the medial lemniscus, and which the trigeminal lemniscus?\n 2. A pituitary tumour compresses the chiasm. Which field defect results?\n 3. Which structures does CSF pass from the foramen of Monro to the aqueduct?\n**Bridge-out:** glance at a lateral view of the brain. Tomorrow is the cortex.",
            "kind": "theory",
            "ref": "146",
            "id": "gotham-atomic-neuro-07-007-topic-146-spinocerebellar-tracts-a",
            "sourceRefs": [
              "146"
            ]
          },
          {
            "title": "Diencephalon specimen and pathway identification",
            "guide": "**Learn**\n - **Thalamus:**\n   - Groups: anterior, medial (MD), lateral (dorsal tier LD, LP and pulvinar; ventral tier VA, VL, VPL, VPM), intralaminar (centromedian), reticular, and the internal medullary lamina.\n   - Relays:\n| Nucleus | Receives |\n |---|---|\n | VPL | Medial lemniscus and spinothalamic |\n | VPM | Trigeminal and gustatory |\n | VL | Cerebellum |\n | VA | Pallidum |\n | LGB | Vision |\n | MGB | Hearing |\n | Anterior | Mammillothalamic tract |\n | MD | Limbic and prefrontal |\n- Blood supply: thalamoperforating and thalamogeniculate arteries (PCA).\n - **Metathalamus, epithalamus, subthalamus:** LGB and MGB; pineal, habenula, posterior commissure; subthalamic nucleus and zona incerta.\n - **Hypothalamus:** nuclei (preoptic, supraoptic, paraventricular, suprachiasmatic, ventromedial, dorsomedial, arcuate, posterior, mammillary), neurohypophysis (tract) and adenohypophysis (portal system), functions.\n - **3rd ventricle (134):**\n   - Walls: thalamus and hypothalamus, sulcus hypothalamicus.\n   - Anterior: lamina terminalis, anterior commissure, fornix columns.\n   - Floor: chiasm, tuber cinereum, infundibulum, mammillary bodies.\n   - Roof: tela choroidea.\n   - Posterior: pineal, posterior commissure, aqueduct.\n   - Recesses, foramen of Monro, adhesio interthalamica.\n - **Visual pathway (central):** retina → nerve → chiasm → tract → LGB → radiation (Meyer's loop) → area 17. Field defects at each level.\n - **Auditory pathway (completion):** inferior colliculus → MGB → transverse temporal gyri.\n - **Reticular formation:** raphe (serotonin), locus coeruleus (noradrenaline), ascending activating system via the intralaminar thalamus, respiratory and swallowing centres.\n**See**\n - Sagittal brain: thalamus, hypothalamus, ventricle walls, adhesio, pineal, mammillary bodies, tela choroidea, foramen of Monro.\n - **Skull:**\n   - Anterior fossa: lamina cribrosa, crista galli, foramen caecum.\n   - Middle fossa: canalis opticus, chiasmatic groove, sella turcica.\n - **Dura:** diaphragma sellae (the infundibulum passes through it) and the chiasmatic cistern.\n**Draw:** coronal thalamus section, 3rd ventricle with all walls, and the visual pathway with field defects shaded.\n**Pathway page:** the relays (VPL, VPM, LGB, MGB) and the complete visual and auditory pathways.\n**Protected repair slot (Fix G):** take your weak list from Days 1-6. Pick the 5 weakest items. Redraw each from blank, check, and redraw again. Re-attempt any closed-book question you failed.\n**Mini-essay:** thalamus or hypothalamus using the 7-point skeleton.\n**Latin:** thalamus, adhesio interthalamica, corpus geniculatum laterale/mediale, corpus pineale, habenula, commissura posterior, nucleus subthalamicus, hypothalamus, tuber cinereum, infundibulum, corpora mammillaria, chiasma opticum, hypophysis, ventriculus tertius, foramen interventriculare, lamina terminalis, diaphragma sellae, lamina cribrosa, canalis opticus.\n**Closed-book questions**\n 1. Which nucleus receives the medial lemniscus, and which the trigeminal lemniscus?\n 2. A pituitary tumour compresses the chiasm. Which field defect results?\n 3. Which structures does CSF pass from the foramen of Monro to the aqueduct?\n**Bridge-out:** glance at a lateral view of the brain. Tomorrow is the cortex.",
            "kind": "practical",
            "ref": "NEURO-PRACTICAL-7",
            "id": "gotham-atomic-neuro-07-008-diencephalon-specimen-and-pathway-",
            "sourceRefs": [
              "NEURO-PRACTICAL-7"
            ]
          },
          {
            "title": "Specimen, pathway and essay integration",
            "guide": "**Learn**\n - **Thalamus:**\n   - Groups: anterior, medial (MD), lateral (dorsal tier LD, LP and pulvinar; ventral tier VA, VL, VPL, VPM), intralaminar (centromedian), reticular, and the internal medullary lamina.\n   - Relays:\n| Nucleus | Receives |\n |---|---|\n | VPL | Medial lemniscus and spinothalamic |\n | VPM | Trigeminal and gustatory |\n | VL | Cerebellum |\n | VA | Pallidum |\n | LGB | Vision |\n | MGB | Hearing |\n | Anterior | Mammillothalamic tract |\n | MD | Limbic and prefrontal |\n- Blood supply: thalamoperforating and thalamogeniculate arteries (PCA).\n - **Metathalamus, epithalamus, subthalamus:** LGB and MGB; pineal, habenula, posterior commissure; subthalamic nucleus and zona incerta.\n - **Hypothalamus:** nuclei (preoptic, supraoptic, paraventricular, suprachiasmatic, ventromedial, dorsomedial, arcuate, posterior, mammillary), neurohypophysis (tract) and adenohypophysis (portal system), functions.\n - **3rd ventricle (134):**\n   - Walls: thalamus and hypothalamus, sulcus hypothalamicus.\n   - Anterior: lamina terminalis, anterior commissure, fornix columns.\n   - Floor: chiasm, tuber cinereum, infundibulum, mammillary bodies.\n   - Roof: tela choroidea.\n   - Posterior: pineal, posterior commissure, aqueduct.\n   - Recesses, foramen of Monro, adhesio interthalamica.\n - **Visual pathway (central):** retina → nerve → chiasm → tract → LGB → radiation (Meyer's loop) → area 17. Field defects at each level.\n - **Auditory pathway (completion):** inferior colliculus → MGB → transverse temporal gyri.\n - **Reticular formation:** raphe (serotonin), locus coeruleus (noradrenaline), ascending activating system via the intralaminar thalamus, respiratory and swallowing centres.\n**See**\n - Sagittal brain: thalamus, hypothalamus, ventricle walls, adhesio, pineal, mammillary bodies, tela choroidea, foramen of Monro.\n - **Skull:**\n   - Anterior fossa: lamina cribrosa, crista galli, foramen caecum.\n   - Middle fossa: canalis opticus, chiasmatic groove, sella turcica.\n - **Dura:** diaphragma sellae (the infundibulum passes through it) and the chiasmatic cistern.\n**Draw:** coronal thalamus section, 3rd ventricle with all walls, and the visual pathway with field defects shaded.\n**Pathway page:** the relays (VPL, VPM, LGB, MGB) and the complete visual and auditory pathways.\n**Protected repair slot (Fix G):** take your weak list from Days 1-6. Pick the 5 weakest items. Redraw each from blank, check, and redraw again. Re-attempt any closed-book question you failed.\n**Mini-essay:** thalamus or hypothalamus using the 7-point skeleton.\n**Latin:** thalamus, adhesio interthalamica, corpus geniculatum laterale/mediale, corpus pineale, habenula, commissura posterior, nucleus subthalamicus, hypothalamus, tuber cinereum, infundibulum, corpora mammillaria, chiasma opticum, hypophysis, ventriculus tertius, foramen interventriculare, lamina terminalis, diaphragma sellae, lamina cribrosa, canalis opticus.\n**Closed-book questions**\n 1. Which nucleus receives the medial lemniscus, and which the trigeminal lemniscus?\n 2. A pituitary tumour compresses the chiasm. Which field defect results?\n 3. Which structures does CSF pass from the foramen of Monro to the aqueduct?\n**Bridge-out:** glance at a lateral view of the brain. Tomorrow is the cortex.",
            "kind": "practical",
            "ref": "INTEGRATE-D7",
            "id": "gotham-atomic-neuro-07-009-specimen-pathway-and-essay-integra",
            "sourceRefs": [
              "INTEGRATE-D7"
            ]
          },
          {
            "title": "Practical identification — Sagittal brain",
            "guide": "Sagittal brain: thalamus, hypothalamus, ventricle walls, adhesio, pineal, mammillary bodies, tela choroidea, foramen of Monro.",
            "kind": "practical",
            "ref": "NEURO-SEE-D7-1",
            "sourceRefs": [
              "NEURO-SEE-D7-1"
            ],
            "id": "gotham-atomic-neuro-07-010-practical-identification-sagittal-"
          },
          {
            "title": "Practical identification — Skull",
            "guide": "**Skull:**",
            "kind": "practical",
            "ref": "NEURO-SEE-D7-2",
            "sourceRefs": [
              "NEURO-SEE-D7-2"
            ],
            "id": "gotham-atomic-neuro-07-011-practical-identification-skull"
          },
          {
            "title": "Practical identification — Anterior fossa",
            "guide": "Anterior fossa: lamina cribrosa, crista galli, foramen caecum.",
            "kind": "practical",
            "ref": "NEURO-SEE-D7-3",
            "sourceRefs": [
              "NEURO-SEE-D7-3"
            ],
            "id": "gotham-atomic-neuro-07-012-practical-identification-anterior-"
          },
          {
            "title": "Practical identification — Middle fossa",
            "guide": "Middle fossa: canalis opticus, chiasmatic groove, sella turcica.",
            "kind": "practical",
            "ref": "NEURO-SEE-D7-4",
            "sourceRefs": [
              "NEURO-SEE-D7-4"
            ],
            "id": "gotham-atomic-neuro-07-013-practical-identification-middle-fo"
          },
          {
            "title": "Practical identification — Dura",
            "guide": "**Dura:** diaphragma sellae (the infundibulum passes through it) and the chiasmatic cistern.",
            "kind": "practical",
            "ref": "NEURO-SEE-D7-5",
            "sourceRefs": [
              "NEURO-SEE-D7-5"
            ],
            "id": "gotham-atomic-neuro-07-014-practical-identification-dura"
          }
        ],
        "brief": [
          [
            "Anchor sheet",
            "Draw before reading; label in Latin; trace pathways and lesion consequences."
          ]
        ],
        "replacesRecall": false
      },
      {
        "title": "Tue 8 Dec. Cerebral cortex",
        "load": "Standard",
        "tasks": [
          {
            "title": "Topic 135 — Topic 135 — Telencephalon: sulci and gyri",
            "guide": "## DAY 8: Tue 8 Dec. Cerebral cortex\n **Topics 135, 136, 137. Slides 1, 2, 3, plus redraw of 4-5.**\n **Bridge-in:** Anchor Sheet, Day 7, Day 5, and **Day 1 rebuilt from a blank page**.\n\n**Learn**\n - **Lobes and sulci:** central, lateral, parieto-occipital, calcarine, cingulate, collateral, rhinal, precentral, postcentral, intraparietal, superior and inferior frontal and temporal sulci.\n - **Gyri:**\n   - Lateral: precentral, three frontal (inferior has pars orbitalis, triangularis and opercularis), postcentral, superior and inferior parietal lobules (supramarginal and angular), three temporal, transverse temporal (Heschl).\n   - Medial: cingulate, paracentral lobule, precuneus, cuneus, lingual, parahippocampal with the uncus.\n   - Inferior: gyrus rectus, orbital gyri, olfactory sulcus, fusiform.\n - **Insula:** opercula (frontal, parietal, temporal), short and long gyri, limen.\n - **Microstructure (136):**\n   - Six layers: molecular, external granular, external pyramidal, internal granular, internal pyramidal, multiform.\n   - Cells: pyramidal (Betz in area 4), stellate, fusiform, Martinotti.\n   - Myeloarchitecture: stripes of Baillarger and Gennari.\n   - Motor cortex is agranular. Sensory cortex is granular. Isocortex vs allocortex. Brodmann areas.\n - **Localization (137):** 4, 6, 8, 3-1-2, 5/7, 17/18/19, 41/42, 22 (Wernicke), 44/45 (Broca), 39/40, prefrontal, gustatory insula, homunculi. Asymmetry: language dominance and hemispatial neglect.\n - **Convexity arteries:** ACA (medial), MCA (lateral), PCA (occipital).\n - **Cortical ends of every pathway** you have drawn.\n**See**\n - Name every gyrus on the lateral, medial and inferior surfaces. Cover the labels and test yourself.\n - **Remove the opercula to show the insula.**\n - **Dura and veins on specimen:** falx cerebri, superior sagittal sinus, arachnoid granulations, superficial cerebral veins (Trolard, Labbé).\n**Slides**\n - **1 Cerebrum HE:** layered cortex, pyramidal cells, a pale molecular layer, white matter below.\n - **2 Cerebrum AgNO₃:** pyramidal neurons with long apical dendrites, and the fibre layers.\n - **3 Au sublimate:** astrocytes (protoplasmic in grey matter, fibrous in white), with perivascular end-feet.\n - **Redraw slides 4-5 from memory.**\n**Draw:** lateral and medial surfaces, the 6-layer cortex, and the functional map.\n**Pathway page:** the cortical ends (3-1-2, 4, 17, 41/42, insula).\n**Mini-essay:** the cerebral cortex.\n**Latin:** sulcus centralis/lateralis/parietooccipitalis/calcarinus/cinguli/collateralis, gyrus precentralis/postcentralis, gyrus frontalis superior/medius/inferior, lobulus parietalis superior/inferior, gyrus supramarginalis/angularis, gyrus temporalis superior/medius/inferior, gyri temporales transversi, gyrus cinguli, gyrus parahippocampalis, uncus, cuneus, precuneus, gyrus lingualis, lobulus paracentralis, insula, operculum frontale/parietale/temporale.\n**Closed-book questions**\n 1. Name the six layers. Which are thicker in motor and in sensory cortex?\n 2. Where is Broca's area, which artery supplies it, and what does a lesion cause?\n 3. Why does a stroke that causes leg weakness point to the ACA?\n**Bridge-out:** tomorrow you cut under the cortex into the white matter.",
            "kind": "theory",
            "ref": "135",
            "id": "gotham-atomic-neuro-08-001-topic-135-topic-135-telencephalon-",
            "sourceRefs": [
              "135"
            ]
          },
          {
            "title": "Topic 136 — Topic 136 — Microscopic structure of cerebral cortex",
            "guide": "## DAY 8: Tue 8 Dec. Cerebral cortex\n **Topics 135, 136, 137. Slides 1, 2, 3, plus redraw of 4-5.**\n **Bridge-in:** Anchor Sheet, Day 7, Day 5, and **Day 1 rebuilt from a blank page**.\n\n**Learn**\n - **Lobes and sulci:** central, lateral, parieto-occipital, calcarine, cingulate, collateral, rhinal, precentral, postcentral, intraparietal, superior and inferior frontal and temporal sulci.\n - **Gyri:**\n   - Lateral: precentral, three frontal (inferior has pars orbitalis, triangularis and opercularis), postcentral, superior and inferior parietal lobules (supramarginal and angular), three temporal, transverse temporal (Heschl).\n   - Medial: cingulate, paracentral lobule, precuneus, cuneus, lingual, parahippocampal with the uncus.\n   - Inferior: gyrus rectus, orbital gyri, olfactory sulcus, fusiform.\n - **Insula:** opercula (frontal, parietal, temporal), short and long gyri, limen.\n - **Microstructure (136):**\n   - Six layers: molecular, external granular, external pyramidal, internal granular, internal pyramidal, multiform.\n   - Cells: pyramidal (Betz in area 4), stellate, fusiform, Martinotti.\n   - Myeloarchitecture: stripes of Baillarger and Gennari.\n   - Motor cortex is agranular. Sensory cortex is granular. Isocortex vs allocortex. Brodmann areas.\n - **Localization (137):** 4, 6, 8, 3-1-2, 5/7, 17/18/19, 41/42, 22 (Wernicke), 44/45 (Broca), 39/40, prefrontal, gustatory insula, homunculi. Asymmetry: language dominance and hemispatial neglect.\n - **Convexity arteries:** ACA (medial), MCA (lateral), PCA (occipital).\n - **Cortical ends of every pathway** you have drawn.\n**See**\n - Name every gyrus on the lateral, medial and inferior surfaces. Cover the labels and test yourself.\n - **Remove the opercula to show the insula.**\n - **Dura and veins on specimen:** falx cerebri, superior sagittal sinus, arachnoid granulations, superficial cerebral veins (Trolard, Labbé).\n**Slides**\n - **1 Cerebrum HE:** layered cortex, pyramidal cells, a pale molecular layer, white matter below.\n - **2 Cerebrum AgNO₃:** pyramidal neurons with long apical dendrites, and the fibre layers.\n - **3 Au sublimate:** astrocytes (protoplasmic in grey matter, fibrous in white), with perivascular end-feet.\n - **Redraw slides 4-5 from memory.**\n**Draw:** lateral and medial surfaces, the 6-layer cortex, and the functional map.\n**Pathway page:** the cortical ends (3-1-2, 4, 17, 41/42, insula).\n**Mini-essay:** the cerebral cortex.\n**Latin:** sulcus centralis/lateralis/parietooccipitalis/calcarinus/cinguli/collateralis, gyrus precentralis/postcentralis, gyrus frontalis superior/medius/inferior, lobulus parietalis superior/inferior, gyrus supramarginalis/angularis, gyrus temporalis superior/medius/inferior, gyri temporales transversi, gyrus cinguli, gyrus parahippocampalis, uncus, cuneus, precuneus, gyrus lingualis, lobulus paracentralis, insula, operculum frontale/parietale/temporale.\n**Closed-book questions**\n 1. Name the six layers. Which are thicker in motor and in sensory cortex?\n 2. Where is Broca's area, which artery supplies it, and what does a lesion cause?\n 3. Why does a stroke that causes leg weakness point to the ACA?\n**Bridge-out:** tomorrow you cut under the cortex into the white matter.",
            "kind": "theory",
            "ref": "136",
            "id": "gotham-atomic-neuro-08-002-topic-136-topic-136-microscopic-st",
            "sourceRefs": [
              "136"
            ]
          },
          {
            "title": "Topic 137 — Topic 137 — Cortical function and cerebral asymmetry",
            "guide": "## DAY 8: Tue 8 Dec. Cerebral cortex\n **Topics 135, 136, 137. Slides 1, 2, 3, plus redraw of 4-5.**\n **Bridge-in:** Anchor Sheet, Day 7, Day 5, and **Day 1 rebuilt from a blank page**.\n\n**Learn**\n - **Lobes and sulci:** central, lateral, parieto-occipital, calcarine, cingulate, collateral, rhinal, precentral, postcentral, intraparietal, superior and inferior frontal and temporal sulci.\n - **Gyri:**\n   - Lateral: precentral, three frontal (inferior has pars orbitalis, triangularis and opercularis), postcentral, superior and inferior parietal lobules (supramarginal and angular), three temporal, transverse temporal (Heschl).\n   - Medial: cingulate, paracentral lobule, precuneus, cuneus, lingual, parahippocampal with the uncus.\n   - Inferior: gyrus rectus, orbital gyri, olfactory sulcus, fusiform.\n - **Insula:** opercula (frontal, parietal, temporal), short and long gyri, limen.\n - **Microstructure (136):**\n   - Six layers: molecular, external granular, external pyramidal, internal granular, internal pyramidal, multiform.\n   - Cells: pyramidal (Betz in area 4), stellate, fusiform, Martinotti.\n   - Myeloarchitecture: stripes of Baillarger and Gennari.\n   - Motor cortex is agranular. Sensory cortex is granular. Isocortex vs allocortex. Brodmann areas.\n - **Localization (137):** 4, 6, 8, 3-1-2, 5/7, 17/18/19, 41/42, 22 (Wernicke), 44/45 (Broca), 39/40, prefrontal, gustatory insula, homunculi. Asymmetry: language dominance and hemispatial neglect.\n - **Convexity arteries:** ACA (medial), MCA (lateral), PCA (occipital).\n - **Cortical ends of every pathway** you have drawn.\n**See**\n - Name every gyrus on the lateral, medial and inferior surfaces. Cover the labels and test yourself.\n - **Remove the opercula to show the insula.**\n - **Dura and veins on specimen:** falx cerebri, superior sagittal sinus, arachnoid granulations, superficial cerebral veins (Trolard, Labbé).\n**Slides**\n - **1 Cerebrum HE:** layered cortex, pyramidal cells, a pale molecular layer, white matter below.\n - **2 Cerebrum AgNO₃:** pyramidal neurons with long apical dendrites, and the fibre layers.\n - **3 Au sublimate:** astrocytes (protoplasmic in grey matter, fibrous in white), with perivascular end-feet.\n - **Redraw slides 4-5 from memory.**\n**Draw:** lateral and medial surfaces, the 6-layer cortex, and the functional map.\n**Pathway page:** the cortical ends (3-1-2, 4, 17, 41/42, insula).\n**Mini-essay:** the cerebral cortex.\n**Latin:** sulcus centralis/lateralis/parietooccipitalis/calcarinus/cinguli/collateralis, gyrus precentralis/postcentralis, gyrus frontalis superior/medius/inferior, lobulus parietalis superior/inferior, gyrus supramarginalis/angularis, gyrus temporalis superior/medius/inferior, gyri temporales transversi, gyrus cinguli, gyrus parahippocampalis, uncus, cuneus, precuneus, gyrus lingualis, lobulus paracentralis, insula, operculum frontale/parietale/temporale.\n**Closed-book questions**\n 1. Name the six layers. Which are thicker in motor and in sensory cortex?\n 2. Where is Broca's area, which artery supplies it, and what does a lesion cause?\n 3. Why does a stroke that causes leg weakness point to the ACA?\n**Bridge-out:** tomorrow you cut under the cortex into the white matter.",
            "kind": "theory",
            "ref": "137",
            "id": "gotham-atomic-neuro-08-003-topic-137-topic-137-cortical-funct",
            "sourceRefs": [
              "137"
            ]
          },
          {
            "title": "Slide 1 — Cerebrum — H&E",
            "guide": "layered cortex, pyramidal cells, a pale molecular layer, white matter below.\n - **2 Cerebrum AgNO₃:**",
            "kind": "slide",
            "ref": "SLIDE-1",
            "id": "gotham-atomic-neuro-08-004-slide-1-cerebrum-h-e",
            "sourceRefs": [
              "SLIDE-1"
            ]
          },
          {
            "title": "Slide 2 — Cerebrum — silver stain",
            "guide": "pyramidal neurons with long apical dendrites, and the fibre layers.\n - **3 Au sublimate:**",
            "kind": "slide",
            "ref": "SLIDE-2",
            "id": "gotham-atomic-neuro-08-005-slide-2-cerebrum-silver-stain",
            "sourceRefs": [
              "SLIDE-2"
            ]
          },
          {
            "title": "Slide 3 — Cerebrum — gold sublimate",
            "guide": "astrocytes (protoplasmic in grey matter, fibrous in white), with perivascular end-feet.\n - **Redraw slides 4-5 from memory.**\n**Draw:** lateral and medial surfaces, the 6-layer cortex, and the functional map.\n**Pathway page:** the cortical ends (3-1-2, 4, 17, 41/42, insula).\n**Mini-essay:** the cerebral cortex.\n**Latin:** sulcus centralis/lateralis/parietooccipitalis/calcarinus/cinguli/collateralis, gyrus precentralis/postcentralis, gyrus frontalis superior/medius/inferior, lobulus parietalis superior/inferior, gyrus supramarginalis/angularis, gyrus temporalis superior/medius/inferior, gyri temporales transversi, gyrus cinguli, gyrus parahippocampalis, uncus, cuneus, precuneus, gyrus lingualis, lobulus paracentralis, insula, operculum frontale/parietale/temporale.\n**Closed-book questions**\n 1. Name the six layers. Which are thicker in motor and in sensory cortex?\n 2. Where is Broca's area, which artery supplies it, and what does a lesion cause?\n 3. Why does a stroke that causes leg weakness point to the ACA?\n**Bridge-out:** tomorrow you cut under the cortex into the white matter.",
            "kind": "slide",
            "ref": "SLIDE-3",
            "id": "gotham-atomic-neuro-08-006-slide-3-cerebrum-gold-sublimate",
            "sourceRefs": [
              "SLIDE-3"
            ]
          },
          {
            "title": "Specimen, pathway and essay integration",
            "guide": "**Learn**\n - **Lobes and sulci:** central, lateral, parieto-occipital, calcarine, cingulate, collateral, rhinal, precentral, postcentral, intraparietal, superior and inferior frontal and temporal sulci.\n - **Gyri:**\n   - Lateral: precentral, three frontal (inferior has pars orbitalis, triangularis and opercularis), postcentral, superior and inferior parietal lobules (supramarginal and angular), three temporal, transverse temporal (Heschl).\n   - Medial: cingulate, paracentral lobule, precuneus, cuneus, lingual, parahippocampal with the uncus.\n   - Inferior: gyrus rectus, orbital gyri, olfactory sulcus, fusiform.\n - **Insula:** opercula (frontal, parietal, temporal), short and long gyri, limen.\n - **Microstructure (136):**\n   - Six layers: molecular, external granular, external pyramidal, internal granular, internal pyramidal, multiform.\n   - Cells: pyramidal (Betz in area 4), stellate, fusiform, Martinotti.\n   - Myeloarchitecture: stripes of Baillarger and Gennari.\n   - Motor cortex is agranular. Sensory cortex is granular. Isocortex vs allocortex. Brodmann areas.\n - **Localization (137):** 4, 6, 8, 3-1-2, 5/7, 17/18/19, 41/42, 22 (Wernicke), 44/45 (Broca), 39/40, prefrontal, gustatory insula, homunculi. Asymmetry: language dominance and hemispatial neglect.\n - **Convexity arteries:** ACA (medial), MCA (lateral), PCA (occipital).\n - **Cortical ends of every pathway** you have drawn.\n**See**\n - Name every gyrus on the lateral, medial and inferior surfaces. Cover the labels and test yourself.\n - **Remove the opercula to show the insula.**\n - **Dura and veins on specimen:** falx cerebri, superior sagittal sinus, arachnoid granulations, superficial cerebral veins (Trolard, Labbé).\n**Slides**\n - **1 Cerebrum HE:** layered cortex, pyramidal cells, a pale molecular layer, white matter below.\n - **2 Cerebrum AgNO₃:** pyramidal neurons with long apical dendrites, and the fibre layers.\n - **3 Au sublimate:** astrocytes (protoplasmic in grey matter, fibrous in white), with perivascular end-feet.\n - **Redraw slides 4-5 from memory.**\n**Draw:** lateral and medial surfaces, the 6-layer cortex, and the functional map.\n**Pathway page:** the cortical ends (3-1-2, 4, 17, 41/42, insula).\n**Mini-essay:** the cerebral cortex.\n**Latin:** sulcus centralis/lateralis/parietooccipitalis/calcarinus/cinguli/collateralis, gyrus precentralis/postcentralis, gyrus frontalis superior/medius/inferior, lobulus parietalis superior/inferior, gyrus supramarginalis/angularis, gyrus temporalis superior/medius/inferior, gyri temporales transversi, gyrus cinguli, gyrus parahippocampalis, uncus, cuneus, precuneus, gyrus lingualis, lobulus paracentralis, insula, operculum frontale/parietale/temporale.\n**Closed-book questions**\n 1. Name the six layers. Which are thicker in motor and in sensory cortex?\n 2. Where is Broca's area, which artery supplies it, and what does a lesion cause?\n 3. Why does a stroke that causes leg weakness point to the ACA?\n**Bridge-out:** tomorrow you cut under the cortex into the white matter.",
            "kind": "practical",
            "ref": "INTEGRATE-D8",
            "id": "gotham-atomic-neuro-08-007-specimen-pathway-and-essay-integra",
            "sourceRefs": [
              "INTEGRATE-D8"
            ]
          },
          {
            "title": "Slide 4 — Cerebellum — H&E (Redraw and identify)",
            "guide": "Redraw and identify Slide 4 independently. State the stain, identify the low-power architecture and high-power features, explain the ultrastructure and distinguish the closest lookalike.",
            "kind": "slide",
            "ref": "SLIDE-4-REVIEW-D8",
            "id": "gotham-atomic-neuro-08-008-slide-4-cerebellum-h-e-redraw-and-",
            "sourceRefs": [
              "SLIDE-4-REVIEW-D8"
            ]
          },
          {
            "title": "Slide 5 — Cerebellum — AgNO₃ (Redraw and identify)",
            "guide": "Redraw and identify Slide 5 independently. State the stain, identify the low-power architecture and high-power features, explain the ultrastructure and distinguish the closest lookalike.",
            "kind": "slide",
            "ref": "SLIDE-5-REVIEW-D8",
            "id": "gotham-atomic-neuro-08-009-slide-5-cerebellum-agno-redraw-and",
            "sourceRefs": [
              "SLIDE-5-REVIEW-D8"
            ]
          },
          {
            "title": "Practical identification — Name every gyrus on the lateral, medial and inferior surfaces. Cover the la",
            "guide": "Name every gyrus on the lateral, medial and inferior surfaces. Cover the labels and test yourself.",
            "kind": "practical",
            "ref": "NEURO-SEE-D8-1",
            "sourceRefs": [
              "NEURO-SEE-D8-1"
            ],
            "id": "gotham-atomic-neuro-08-010-practical-identification-name-ever"
          },
          {
            "title": "Practical identification — Remove the opercula to show the insula.",
            "guide": "**Remove the opercula to show the insula.**",
            "kind": "practical",
            "ref": "NEURO-SEE-D8-2",
            "sourceRefs": [
              "NEURO-SEE-D8-2"
            ],
            "id": "gotham-atomic-neuro-08-011-practical-identification-remove-th"
          },
          {
            "title": "Practical identification — Dura and veins on specimen",
            "guide": "**Dura and veins on specimen:** falx cerebri, superior sagittal sinus, arachnoid granulations, superficial cerebral veins (Trolard, Labbé).",
            "kind": "practical",
            "ref": "NEURO-SEE-D8-3",
            "sourceRefs": [
              "NEURO-SEE-D8-3"
            ],
            "id": "gotham-atomic-neuro-08-012-practical-identification-dura-and-"
          },
          {
            "title": "Practical identification — 1 Cerebrum HE",
            "guide": "**1 Cerebrum HE:** layered cortex, pyramidal cells, a pale molecular layer, white matter below.",
            "kind": "practical",
            "ref": "NEURO-SEE-D8-4",
            "sourceRefs": [
              "NEURO-SEE-D8-4"
            ],
            "id": "gotham-atomic-neuro-08-013-practical-identification-1-cerebru"
          },
          {
            "title": "Practical identification — 2 Cerebrum AgNO₃",
            "guide": "**2 Cerebrum AgNO₃:** pyramidal neurons with long apical dendrites, and the fibre layers.",
            "kind": "practical",
            "ref": "NEURO-SEE-D8-5",
            "sourceRefs": [
              "NEURO-SEE-D8-5"
            ],
            "id": "gotham-atomic-neuro-08-014-practical-identification-2-cerebru"
          },
          {
            "title": "Practical identification — 3 Au sublimate",
            "guide": "**3 Au sublimate:** astrocytes (protoplasmic in grey matter, fibrous in white), with perivascular end-feet.",
            "kind": "practical",
            "ref": "NEURO-SEE-D8-6",
            "sourceRefs": [
              "NEURO-SEE-D8-6"
            ],
            "id": "gotham-atomic-neuro-08-015-practical-identification-3-au-subl"
          },
          {
            "title": "Practical identification — Redraw slides 4-5 from memory.",
            "guide": "**Redraw slides 4-5 from memory.**",
            "kind": "practical",
            "ref": "NEURO-SEE-D8-7",
            "sourceRefs": [
              "NEURO-SEE-D8-7"
            ],
            "id": "gotham-atomic-neuro-08-016-practical-identification-redraw-sl"
          }
        ],
        "brief": [
          [
            "Anchor sheet",
            "Draw before reading; label in Latin; trace pathways and lesion consequences."
          ]
        ],
        "replacesRecall": false
      },
      {
        "title": "Wed 9 Dec. Deep telencephalon, arterial synthesis",
        "load": "Standard",
        "tasks": [
          {
            "title": "Topic 138 — Topic 138 — White-matter fibres and internal capsule",
            "guide": "## DAY 9: Wed 9 Dec. Deep telencephalon, arterial synthesis\n **Topics 138, 139, 141 (corpus callosum and commissures), 148, 151. Slides: redraw 6-9 and quick ID of 1-3.**\n **Bridge-in:** Anchor Sheet, Day 8, Day 6 and Day 2.\n\n**Learn**\n - **Association fibres:** arcuate fibres, superior and inferior longitudinal fasciculi, uncinate fasciculus, cingulum, occipitofrontal fasciculus.\n - **Commissural fibres:** corpus callosum (rostrum, genu, truncus, splenium, forceps, tapetum), anterior commissure, indusium griseum, longitudinal striae.\n - **Internal capsule (138):**\n| Part | Content |\n |---|---|\n | Anterior limb | Frontopontine, anterior thalamic radiation |\n | Genu | Corticonuclear |\n | Posterior limb | Corticospinal, thalamocortical sensory |\n | Retrolenticular | Optic radiation, parietopontine |\n | Sublenticular | Auditory radiation, temporopontine |\n- **Basal nuclei (139):** caudate (head, body, tail), putamen, globus pallidus, corpus striatum, lentiform nucleus, claustrum, amygdala, nucleus accumbens, capsula externa and extrema.\n - **Extrapyramidal system (148):** direct and indirect loops, substantia nigra input, subthalamic nucleus, and the rubro-, reticulo-, vestibulo- and tectospinal tracts. Parkinson, Huntington, hemiballismus.\n - **Arterial synthesis (151), one page.** You have met all of these already, so this is assembly.\n   - Vertebrals → basilar → PCAs.\n   - ICA → ACA, MCA, posterior communicating and anterior choroidal arteries.\n   - The circle of Willis with all its parts.\n   - Territories: ACA, MCA, PCA, and the deep branches (lenticulostriate, Heubner, thalamoperforating).\n   - Classic stroke syndromes for each.\n**See**\n - **Horizontal sections:** capsule limbs and genu, caudate, putamen, pallidum, claustrum.\n - **Fibre dissection of the left hemisphere:** arcuate fibres, longitudinal fasciculi, uncinate fasciculus, optic radiation, cingulum.\n - **Corpus callosum:** all parts, indusium griseum and striae.\n - **Clean the basal arteries:** vertebral, basilar, ICA, and the circle of Willis. Re-check the exits of the cranial nerves.\n**Draw:** the internal capsule map (horizontal section with every tract placed), the basal ganglia loops, and the arterial synthesis page.\n**Pathway page:** the corticospinal tract in the capsule and the extrapyramidal loops.\n**Mini-essay:** internal capsule or basal nuclei.\n**Latin:** capsula interna (crus anterius, genu, crus posterius), corpus callosum (rostrum, genu, truncus, splenium), commissura anterior, nucleus caudatus, putamen, globus pallidus, nucleus lentiformis, claustrum, corpus amygdaloideum, fibrae arcuatae, fasciculus longitudinalis superior/inferior, fasciculus uncinatus, cingulum, radiatio optica, aa. lenticulostriatae, a. choroidea anterior, circulus arteriosus cerebri, a. communicans anterior.\n**Closed-book questions**\n 1. Which part of the capsule carries face fibres, and which carries leg fibres?\n 2. Why does a small lacunar stroke in the posterior limb cause dense hemiplegia?\n 3. Why does loss of dopamine give rigidity and bradykinesia?\n**Bridge-out:** tomorrow you open the ventricle whose floor and walls you cut today.",
            "kind": "theory",
            "ref": "138",
            "id": "gotham-atomic-neuro-09-001-topic-138-topic-138-white-matter-f",
            "sourceRefs": [
              "138"
            ]
          },
          {
            "title": "Topic 139 — Topic 139 — Basal nuclei of the telencephalon",
            "guide": "## DAY 9: Wed 9 Dec. Deep telencephalon, arterial synthesis\n **Topics 138, 139, 141 (corpus callosum and commissures), 148, 151. Slides: redraw 6-9 and quick ID of 1-3.**\n **Bridge-in:** Anchor Sheet, Day 8, Day 6 and Day 2.\n\n**Learn**\n - **Association fibres:** arcuate fibres, superior and inferior longitudinal fasciculi, uncinate fasciculus, cingulum, occipitofrontal fasciculus.\n - **Commissural fibres:** corpus callosum (rostrum, genu, truncus, splenium, forceps, tapetum), anterior commissure, indusium griseum, longitudinal striae.\n - **Internal capsule (138):**\n| Part | Content |\n |---|---|\n | Anterior limb | Frontopontine, anterior thalamic radiation |\n | Genu | Corticonuclear |\n | Posterior limb | Corticospinal, thalamocortical sensory |\n | Retrolenticular | Optic radiation, parietopontine |\n | Sublenticular | Auditory radiation, temporopontine |\n- **Basal nuclei (139):** caudate (head, body, tail), putamen, globus pallidus, corpus striatum, lentiform nucleus, claustrum, amygdala, nucleus accumbens, capsula externa and extrema.\n - **Extrapyramidal system (148):** direct and indirect loops, substantia nigra input, subthalamic nucleus, and the rubro-, reticulo-, vestibulo- and tectospinal tracts. Parkinson, Huntington, hemiballismus.\n - **Arterial synthesis (151), one page.** You have met all of these already, so this is assembly.\n   - Vertebrals → basilar → PCAs.\n   - ICA → ACA, MCA, posterior communicating and anterior choroidal arteries.\n   - The circle of Willis with all its parts.\n   - Territories: ACA, MCA, PCA, and the deep branches (lenticulostriate, Heubner, thalamoperforating).\n   - Classic stroke syndromes for each.\n**See**\n - **Horizontal sections:** capsule limbs and genu, caudate, putamen, pallidum, claustrum.\n - **Fibre dissection of the left hemisphere:** arcuate fibres, longitudinal fasciculi, uncinate fasciculus, optic radiation, cingulum.\n - **Corpus callosum:** all parts, indusium griseum and striae.\n - **Clean the basal arteries:** vertebral, basilar, ICA, and the circle of Willis. Re-check the exits of the cranial nerves.\n**Draw:** the internal capsule map (horizontal section with every tract placed), the basal ganglia loops, and the arterial synthesis page.\n**Pathway page:** the corticospinal tract in the capsule and the extrapyramidal loops.\n**Mini-essay:** internal capsule or basal nuclei.\n**Latin:** capsula interna (crus anterius, genu, crus posterius), corpus callosum (rostrum, genu, truncus, splenium), commissura anterior, nucleus caudatus, putamen, globus pallidus, nucleus lentiformis, claustrum, corpus amygdaloideum, fibrae arcuatae, fasciculus longitudinalis superior/inferior, fasciculus uncinatus, cingulum, radiatio optica, aa. lenticulostriatae, a. choroidea anterior, circulus arteriosus cerebri, a. communicans anterior.\n**Closed-book questions**\n 1. Which part of the capsule carries face fibres, and which carries leg fibres?\n 2. Why does a small lacunar stroke in the posterior limb cause dense hemiplegia?\n 3. Why does loss of dopamine give rigidity and bradykinesia?\n**Bridge-out:** tomorrow you open the ventricle whose floor and walls you cut today.",
            "kind": "theory",
            "ref": "139",
            "id": "gotham-atomic-neuro-09-002-topic-139-topic-139-basal-nuclei-o",
            "sourceRefs": [
              "139"
            ]
          },
          {
            "title": "Topic 141 — Topic 141 — Corpus callosum, commissures and fornix",
            "guide": "## DAY 9: Wed 9 Dec. Deep telencephalon, arterial synthesis\n **Topics 138, 139, 141 (corpus callosum and commissures), 148, 151. Slides: redraw 6-9 and quick ID of 1-3.**\n **Bridge-in:** Anchor Sheet, Day 8, Day 6 and Day 2.\n\n**Learn**\n - **Association fibres:** arcuate fibres, superior and inferior longitudinal fasciculi, uncinate fasciculus, cingulum, occipitofrontal fasciculus.\n - **Commissural fibres:** corpus callosum (rostrum, genu, truncus, splenium, forceps, tapetum), anterior commissure, indusium griseum, longitudinal striae.\n - **Internal capsule (138):**\n| Part | Content |\n |---|---|\n | Anterior limb | Frontopontine, anterior thalamic radiation |\n | Genu | Corticonuclear |\n | Posterior limb | Corticospinal, thalamocortical sensory |\n | Retrolenticular | Optic radiation, parietopontine |\n | Sublenticular | Auditory radiation, temporopontine |\n- **Basal nuclei (139):** caudate (head, body, tail), putamen, globus pallidus, corpus striatum, lentiform nucleus, claustrum, amygdala, nucleus accumbens, capsula externa and extrema.\n - **Extrapyramidal system (148):** direct and indirect loops, substantia nigra input, subthalamic nucleus, and the rubro-, reticulo-, vestibulo- and tectospinal tracts. Parkinson, Huntington, hemiballismus.\n - **Arterial synthesis (151), one page.** You have met all of these already, so this is assembly.\n   - Vertebrals → basilar → PCAs.\n   - ICA → ACA, MCA, posterior communicating and anterior choroidal arteries.\n   - The circle of Willis with all its parts.\n   - Territories: ACA, MCA, PCA, and the deep branches (lenticulostriate, Heubner, thalamoperforating).\n   - Classic stroke syndromes for each.\n**See**\n - **Horizontal sections:** capsule limbs and genu, caudate, putamen, pallidum, claustrum.\n - **Fibre dissection of the left hemisphere:** arcuate fibres, longitudinal fasciculi, uncinate fasciculus, optic radiation, cingulum.\n - **Corpus callosum:** all parts, indusium griseum and striae.\n - **Clean the basal arteries:** vertebral, basilar, ICA, and the circle of Willis. Re-check the exits of the cranial nerves.\n**Draw:** the internal capsule map (horizontal section with every tract placed), the basal ganglia loops, and the arterial synthesis page.\n**Pathway page:** the corticospinal tract in the capsule and the extrapyramidal loops.\n**Mini-essay:** internal capsule or basal nuclei.\n**Latin:** capsula interna (crus anterius, genu, crus posterius), corpus callosum (rostrum, genu, truncus, splenium), commissura anterior, nucleus caudatus, putamen, globus pallidus, nucleus lentiformis, claustrum, corpus amygdaloideum, fibrae arcuatae, fasciculus longitudinalis superior/inferior, fasciculus uncinatus, cingulum, radiatio optica, aa. lenticulostriatae, a. choroidea anterior, circulus arteriosus cerebri, a. communicans anterior.\n**Closed-book questions**\n 1. Which part of the capsule carries face fibres, and which carries leg fibres?\n 2. Why does a small lacunar stroke in the posterior limb cause dense hemiplegia?\n 3. Why does loss of dopamine give rigidity and bradykinesia?\n**Bridge-out:** tomorrow you open the ventricle whose floor and walls you cut today.",
            "kind": "theory",
            "ref": "141",
            "id": "gotham-atomic-neuro-09-003-topic-141-topic-141-corpus-callosu",
            "sourceRefs": [
              "141"
            ]
          },
          {
            "title": "Topic 148 — Topic 148 — Extrapyramidal motor systems",
            "guide": "## DAY 9: Wed 9 Dec. Deep telencephalon, arterial synthesis\n **Topics 138, 139, 141 (corpus callosum and commissures), 148, 151. Slides: redraw 6-9 and quick ID of 1-3.**\n **Bridge-in:** Anchor Sheet, Day 8, Day 6 and Day 2.\n\n**Learn**\n - **Association fibres:** arcuate fibres, superior and inferior longitudinal fasciculi, uncinate fasciculus, cingulum, occipitofrontal fasciculus.\n - **Commissural fibres:** corpus callosum (rostrum, genu, truncus, splenium, forceps, tapetum), anterior commissure, indusium griseum, longitudinal striae.\n - **Internal capsule (138):**\n| Part | Content |\n |---|---|\n | Anterior limb | Frontopontine, anterior thalamic radiation |\n | Genu | Corticonuclear |\n | Posterior limb | Corticospinal, thalamocortical sensory |\n | Retrolenticular | Optic radiation, parietopontine |\n | Sublenticular | Auditory radiation, temporopontine |\n- **Basal nuclei (139):** caudate (head, body, tail), putamen, globus pallidus, corpus striatum, lentiform nucleus, claustrum, amygdala, nucleus accumbens, capsula externa and extrema.\n - **Extrapyramidal system (148):** direct and indirect loops, substantia nigra input, subthalamic nucleus, and the rubro-, reticulo-, vestibulo- and tectospinal tracts. Parkinson, Huntington, hemiballismus.\n - **Arterial synthesis (151), one page.** You have met all of these already, so this is assembly.\n   - Vertebrals → basilar → PCAs.\n   - ICA → ACA, MCA, posterior communicating and anterior choroidal arteries.\n   - The circle of Willis with all its parts.\n   - Territories: ACA, MCA, PCA, and the deep branches (lenticulostriate, Heubner, thalamoperforating).\n   - Classic stroke syndromes for each.\n**See**\n - **Horizontal sections:** capsule limbs and genu, caudate, putamen, pallidum, claustrum.\n - **Fibre dissection of the left hemisphere:** arcuate fibres, longitudinal fasciculi, uncinate fasciculus, optic radiation, cingulum.\n - **Corpus callosum:** all parts, indusium griseum and striae.\n - **Clean the basal arteries:** vertebral, basilar, ICA, and the circle of Willis. Re-check the exits of the cranial nerves.\n**Draw:** the internal capsule map (horizontal section with every tract placed), the basal ganglia loops, and the arterial synthesis page.\n**Pathway page:** the corticospinal tract in the capsule and the extrapyramidal loops.\n**Mini-essay:** internal capsule or basal nuclei.\n**Latin:** capsula interna (crus anterius, genu, crus posterius), corpus callosum (rostrum, genu, truncus, splenium), commissura anterior, nucleus caudatus, putamen, globus pallidus, nucleus lentiformis, claustrum, corpus amygdaloideum, fibrae arcuatae, fasciculus longitudinalis superior/inferior, fasciculus uncinatus, cingulum, radiatio optica, aa. lenticulostriatae, a. choroidea anterior, circulus arteriosus cerebri, a. communicans anterior.\n**Closed-book questions**\n 1. Which part of the capsule carries face fibres, and which carries leg fibres?\n 2. Why does a small lacunar stroke in the posterior limb cause dense hemiplegia?\n 3. Why does loss of dopamine give rigidity and bradykinesia?\n**Bridge-out:** tomorrow you open the ventricle whose floor and walls you cut today.",
            "kind": "theory",
            "ref": "148",
            "id": "gotham-atomic-neuro-09-004-topic-148-topic-148-extrapyramidal",
            "sourceRefs": [
              "148"
            ]
          },
          {
            "title": "Topic 151 — Topic 151 — Cerebral and cerebellar arteries",
            "guide": "## DAY 9: Wed 9 Dec. Deep telencephalon, arterial synthesis\n **Topics 138, 139, 141 (corpus callosum and commissures), 148, 151. Slides: redraw 6-9 and quick ID of 1-3.**\n **Bridge-in:** Anchor Sheet, Day 8, Day 6 and Day 2.\n\n**Learn**\n - **Association fibres:** arcuate fibres, superior and inferior longitudinal fasciculi, uncinate fasciculus, cingulum, occipitofrontal fasciculus.\n - **Commissural fibres:** corpus callosum (rostrum, genu, truncus, splenium, forceps, tapetum), anterior commissure, indusium griseum, longitudinal striae.\n - **Internal capsule (138):**\n| Part | Content |\n |---|---|\n | Anterior limb | Frontopontine, anterior thalamic radiation |\n | Genu | Corticonuclear |\n | Posterior limb | Corticospinal, thalamocortical sensory |\n | Retrolenticular | Optic radiation, parietopontine |\n | Sublenticular | Auditory radiation, temporopontine |\n- **Basal nuclei (139):** caudate (head, body, tail), putamen, globus pallidus, corpus striatum, lentiform nucleus, claustrum, amygdala, nucleus accumbens, capsula externa and extrema.\n - **Extrapyramidal system (148):** direct and indirect loops, substantia nigra input, subthalamic nucleus, and the rubro-, reticulo-, vestibulo- and tectospinal tracts. Parkinson, Huntington, hemiballismus.\n - **Arterial synthesis (151), one page.** You have met all of these already, so this is assembly.\n   - Vertebrals → basilar → PCAs.\n   - ICA → ACA, MCA, posterior communicating and anterior choroidal arteries.\n   - The circle of Willis with all its parts.\n   - Territories: ACA, MCA, PCA, and the deep branches (lenticulostriate, Heubner, thalamoperforating).\n   - Classic stroke syndromes for each.\n**See**\n - **Horizontal sections:** capsule limbs and genu, caudate, putamen, pallidum, claustrum.\n - **Fibre dissection of the left hemisphere:** arcuate fibres, longitudinal fasciculi, uncinate fasciculus, optic radiation, cingulum.\n - **Corpus callosum:** all parts, indusium griseum and striae.\n - **Clean the basal arteries:** vertebral, basilar, ICA, and the circle of Willis. Re-check the exits of the cranial nerves.\n**Draw:** the internal capsule map (horizontal section with every tract placed), the basal ganglia loops, and the arterial synthesis page.\n**Pathway page:** the corticospinal tract in the capsule and the extrapyramidal loops.\n**Mini-essay:** internal capsule or basal nuclei.\n**Latin:** capsula interna (crus anterius, genu, crus posterius), corpus callosum (rostrum, genu, truncus, splenium), commissura anterior, nucleus caudatus, putamen, globus pallidus, nucleus lentiformis, claustrum, corpus amygdaloideum, fibrae arcuatae, fasciculus longitudinalis superior/inferior, fasciculus uncinatus, cingulum, radiatio optica, aa. lenticulostriatae, a. choroidea anterior, circulus arteriosus cerebri, a. communicans anterior.\n**Closed-book questions**\n 1. Which part of the capsule carries face fibres, and which carries leg fibres?\n 2. Why does a small lacunar stroke in the posterior limb cause dense hemiplegia?\n 3. Why does loss of dopamine give rigidity and bradykinesia?\n**Bridge-out:** tomorrow you open the ventricle whose floor and walls you cut today.",
            "kind": "theory",
            "ref": "151",
            "id": "gotham-atomic-neuro-09-005-topic-151-topic-151-cerebral-and-c",
            "sourceRefs": [
              "151"
            ]
          },
          {
            "title": "Deep telencephalon specimen and arterial identification",
            "guide": "**Learn**\n - **Association fibres:** arcuate fibres, superior and inferior longitudinal fasciculi, uncinate fasciculus, cingulum, occipitofrontal fasciculus.\n - **Commissural fibres:** corpus callosum (rostrum, genu, truncus, splenium, forceps, tapetum), anterior commissure, indusium griseum, longitudinal striae.\n - **Internal capsule (138):**\n| Part | Content |\n |---|---|\n | Anterior limb | Frontopontine, anterior thalamic radiation |\n | Genu | Corticonuclear |\n | Posterior limb | Corticospinal, thalamocortical sensory |\n | Retrolenticular | Optic radiation, parietopontine |\n | Sublenticular | Auditory radiation, temporopontine |\n- **Basal nuclei (139):** caudate (head, body, tail), putamen, globus pallidus, corpus striatum, lentiform nucleus, claustrum, amygdala, nucleus accumbens, capsula externa and extrema.\n - **Extrapyramidal system (148):** direct and indirect loops, substantia nigra input, subthalamic nucleus, and the rubro-, reticulo-, vestibulo- and tectospinal tracts. Parkinson, Huntington, hemiballismus.\n - **Arterial synthesis (151), one page.** You have met all of these already, so this is assembly.\n   - Vertebrals → basilar → PCAs.\n   - ICA → ACA, MCA, posterior communicating and anterior choroidal arteries.\n   - The circle of Willis with all its parts.\n   - Territories: ACA, MCA, PCA, and the deep branches (lenticulostriate, Heubner, thalamoperforating).\n   - Classic stroke syndromes for each.\n**See**\n - **Horizontal sections:** capsule limbs and genu, caudate, putamen, pallidum, claustrum.\n - **Fibre dissection of the left hemisphere:** arcuate fibres, longitudinal fasciculi, uncinate fasciculus, optic radiation, cingulum.\n - **Corpus callosum:** all parts, indusium griseum and striae.\n - **Clean the basal arteries:** vertebral, basilar, ICA, and the circle of Willis. Re-check the exits of the cranial nerves.\n**Draw:** the internal capsule map (horizontal section with every tract placed), the basal ganglia loops, and the arterial synthesis page.\n**Pathway page:** the corticospinal tract in the capsule and the extrapyramidal loops.\n**Mini-essay:** internal capsule or basal nuclei.\n**Latin:** capsula interna (crus anterius, genu, crus posterius), corpus callosum (rostrum, genu, truncus, splenium), commissura anterior, nucleus caudatus, putamen, globus pallidus, nucleus lentiformis, claustrum, corpus amygdaloideum, fibrae arcuatae, fasciculus longitudinalis superior/inferior, fasciculus uncinatus, cingulum, radiatio optica, aa. lenticulostriatae, a. choroidea anterior, circulus arteriosus cerebri, a. communicans anterior.\n**Closed-book questions**\n 1. Which part of the capsule carries face fibres, and which carries leg fibres?\n 2. Why does a small lacunar stroke in the posterior limb cause dense hemiplegia?\n 3. Why does loss of dopamine give rigidity and bradykinesia?\n**Bridge-out:** tomorrow you open the ventricle whose floor and walls you cut today.",
            "kind": "practical",
            "ref": "NEURO-PRACTICAL-9",
            "id": "gotham-atomic-neuro-09-006-deep-telencephalon-specimen-and-ar",
            "sourceRefs": [
              "NEURO-PRACTICAL-9"
            ]
          },
          {
            "title": "Specimen, pathway and essay integration",
            "guide": "**Learn**\n - **Association fibres:** arcuate fibres, superior and inferior longitudinal fasciculi, uncinate fasciculus, cingulum, occipitofrontal fasciculus.\n - **Commissural fibres:** corpus callosum (rostrum, genu, truncus, splenium, forceps, tapetum), anterior commissure, indusium griseum, longitudinal striae.\n - **Internal capsule (138):**\n| Part | Content |\n |---|---|\n | Anterior limb | Frontopontine, anterior thalamic radiation |\n | Genu | Corticonuclear |\n | Posterior limb | Corticospinal, thalamocortical sensory |\n | Retrolenticular | Optic radiation, parietopontine |\n | Sublenticular | Auditory radiation, temporopontine |\n- **Basal nuclei (139):** caudate (head, body, tail), putamen, globus pallidus, corpus striatum, lentiform nucleus, claustrum, amygdala, nucleus accumbens, capsula externa and extrema.\n - **Extrapyramidal system (148):** direct and indirect loops, substantia nigra input, subthalamic nucleus, and the rubro-, reticulo-, vestibulo- and tectospinal tracts. Parkinson, Huntington, hemiballismus.\n - **Arterial synthesis (151), one page.** You have met all of these already, so this is assembly.\n   - Vertebrals → basilar → PCAs.\n   - ICA → ACA, MCA, posterior communicating and anterior choroidal arteries.\n   - The circle of Willis with all its parts.\n   - Territories: ACA, MCA, PCA, and the deep branches (lenticulostriate, Heubner, thalamoperforating).\n   - Classic stroke syndromes for each.\n**See**\n - **Horizontal sections:** capsule limbs and genu, caudate, putamen, pallidum, claustrum.\n - **Fibre dissection of the left hemisphere:** arcuate fibres, longitudinal fasciculi, uncinate fasciculus, optic radiation, cingulum.\n - **Corpus callosum:** all parts, indusium griseum and striae.\n - **Clean the basal arteries:** vertebral, basilar, ICA, and the circle of Willis. Re-check the exits of the cranial nerves.\n**Draw:** the internal capsule map (horizontal section with every tract placed), the basal ganglia loops, and the arterial synthesis page.\n**Pathway page:** the corticospinal tract in the capsule and the extrapyramidal loops.\n**Mini-essay:** internal capsule or basal nuclei.\n**Latin:** capsula interna (crus anterius, genu, crus posterius), corpus callosum (rostrum, genu, truncus, splenium), commissura anterior, nucleus caudatus, putamen, globus pallidus, nucleus lentiformis, claustrum, corpus amygdaloideum, fibrae arcuatae, fasciculus longitudinalis superior/inferior, fasciculus uncinatus, cingulum, radiatio optica, aa. lenticulostriatae, a. choroidea anterior, circulus arteriosus cerebri, a. communicans anterior.\n**Closed-book questions**\n 1. Which part of the capsule carries face fibres, and which carries leg fibres?\n 2. Why does a small lacunar stroke in the posterior limb cause dense hemiplegia?\n 3. Why does loss of dopamine give rigidity and bradykinesia?\n**Bridge-out:** tomorrow you open the ventricle whose floor and walls you cut today.",
            "kind": "practical",
            "ref": "INTEGRATE-D9",
            "id": "gotham-atomic-neuro-09-007-specimen-pathway-and-essay-integra",
            "sourceRefs": [
              "INTEGRATE-D9"
            ]
          },
          {
            "title": "Slide 6 — Spinal cord — H&E (Cumulative slide recall)",
            "guide": "Cumulative slide recall Slide 6 independently. State the stain, identify the low-power architecture and high-power features, explain the ultrastructure and distinguish the closest lookalike.",
            "kind": "slide",
            "ref": "SLIDE-6-REVIEW-D9",
            "id": "gotham-atomic-neuro-09-008-slide-6-spinal-cord-h-e-cumulative",
            "sourceRefs": [
              "SLIDE-6-REVIEW-D9"
            ]
          },
          {
            "title": "Slide 7 — Spinal cord — AgNO₃ (Cumulative slide recall)",
            "guide": "Cumulative slide recall Slide 7 independently. State the stain, identify the low-power architecture and high-power features, explain the ultrastructure and distinguish the closest lookalike.",
            "kind": "slide",
            "ref": "SLIDE-7-REVIEW-D9",
            "id": "gotham-atomic-neuro-09-009-slide-7-spinal-cord-agno-cumulativ",
            "sourceRefs": [
              "SLIDE-7-REVIEW-D9"
            ]
          },
          {
            "title": "Slide 8 — Spinal ganglion — H&E (Cumulative slide recall)",
            "guide": "Cumulative slide recall Slide 8 independently. State the stain, identify the low-power architecture and high-power features, explain the ultrastructure and distinguish the closest lookalike.",
            "kind": "slide",
            "ref": "SLIDE-8-REVIEW-D9",
            "id": "gotham-atomic-neuro-09-010-slide-8-spinal-ganglion-h-e-cumula",
            "sourceRefs": [
              "SLIDE-8-REVIEW-D9"
            ]
          },
          {
            "title": "Slide 9 — Spinal ganglion — AgNO₃ (Cumulative slide recall)",
            "guide": "Cumulative slide recall Slide 9 independently. State the stain, identify the low-power architecture and high-power features, explain the ultrastructure and distinguish the closest lookalike.",
            "kind": "slide",
            "ref": "SLIDE-9-REVIEW-D9",
            "id": "gotham-atomic-neuro-09-011-slide-9-spinal-ganglion-agno-cumul",
            "sourceRefs": [
              "SLIDE-9-REVIEW-D9"
            ]
          },
          {
            "title": "Slide 1 — Cerebrum — H&E (Cumulative slide recall)",
            "guide": "Cumulative slide recall Slide 1 independently. State the stain, identify the low-power architecture and high-power features, explain the ultrastructure and distinguish the closest lookalike.",
            "kind": "slide",
            "ref": "SLIDE-1-REVIEW-D9",
            "id": "gotham-atomic-neuro-09-012-slide-1-cerebrum-h-e-cumulative-sl",
            "sourceRefs": [
              "SLIDE-1-REVIEW-D9"
            ]
          },
          {
            "title": "Slide 2 — Cerebrum — silver stain (Cumulative slide recall)",
            "guide": "Cumulative slide recall Slide 2 independently. State the stain, identify the low-power architecture and high-power features, explain the ultrastructure and distinguish the closest lookalike.",
            "kind": "slide",
            "ref": "SLIDE-2-REVIEW-D9",
            "id": "gotham-atomic-neuro-09-013-slide-2-cerebrum-silver-stain-cumu",
            "sourceRefs": [
              "SLIDE-2-REVIEW-D9"
            ]
          },
          {
            "title": "Slide 3 — Cerebrum — gold sublimate (Cumulative slide recall)",
            "guide": "Cumulative slide recall Slide 3 independently. State the stain, identify the low-power architecture and high-power features, explain the ultrastructure and distinguish the closest lookalike.",
            "kind": "slide",
            "ref": "SLIDE-3-REVIEW-D9",
            "id": "gotham-atomic-neuro-09-014-slide-3-cerebrum-gold-sublimate-cu",
            "sourceRefs": [
              "SLIDE-3-REVIEW-D9"
            ]
          },
          {
            "title": "Practical identification — Horizontal sections",
            "guide": "**Horizontal sections:** capsule limbs and genu, caudate, putamen, pallidum, claustrum.",
            "kind": "practical",
            "ref": "NEURO-SEE-D9-1",
            "sourceRefs": [
              "NEURO-SEE-D9-1"
            ],
            "id": "gotham-atomic-neuro-09-015-practical-identification-horizonta"
          },
          {
            "title": "Practical identification — Fibre dissection of the left hemisphere",
            "guide": "**Fibre dissection of the left hemisphere:** arcuate fibres, longitudinal fasciculi, uncinate fasciculus, optic radiation, cingulum.",
            "kind": "practical",
            "ref": "NEURO-SEE-D9-2",
            "sourceRefs": [
              "NEURO-SEE-D9-2"
            ],
            "id": "gotham-atomic-neuro-09-016-practical-identification-fibre-dis"
          },
          {
            "title": "Practical identification — Corpus callosum",
            "guide": "**Corpus callosum:** all parts, indusium griseum and striae.",
            "kind": "practical",
            "ref": "NEURO-SEE-D9-3",
            "sourceRefs": [
              "NEURO-SEE-D9-3"
            ],
            "id": "gotham-atomic-neuro-09-017-practical-identification-corpus-ca"
          },
          {
            "title": "Practical identification — Clean the basal arteries",
            "guide": "**Clean the basal arteries:** vertebral, basilar, ICA, and the circle of Willis. Re-check the exits of the cranial nerves.",
            "kind": "practical",
            "ref": "NEURO-SEE-D9-4",
            "sourceRefs": [
              "NEURO-SEE-D9-4"
            ],
            "id": "gotham-atomic-neuro-09-018-practical-identification-clean-the"
          }
        ],
        "brief": [
          [
            "Anchor sheet",
            "Draw before reading; label in Latin; trace pathways and lesion consequences."
          ]
        ],
        "replacesRecall": false
      },
      {
        "title": "Thu 10 Dec. Lateral ventricle, limbic system, CSF circuit, consolidation",
        "load": "Heavy",
        "tasks": [
          {
            "title": "Topic 142 — Topic 142 — Lateral ventricle",
            "guide": "## DAY 10: Thu 10 Dec. Lateral ventricle, limbic system, CSF circuit, consolidation\n **Topics 142, 140, 141 (fornix), 183, 150, and integration of 143-148. Slides: all 1-9.**\n **Bridge-in:** Anchor Sheet **plus the full Day 1 rebuild from blank**, Day 9, Day 7 and Day 3.\n\n**Learn**\n - **Lateral ventricle (142):** anterior horn, central part, posterior horn, inferior horn, choroid plexus and fissure, foramen of Monro, collateral eminence and trigone, bulb and calcar avis, hippocampus and pes hippocampi, fimbria. Walls: caudate head, septum pellucidum, corpus callosum, thalamus.\n - **Fornix:** crura, body, columns to the mammillary bodies.\n - **Limbic system (140):**\n   - Components: cingulate and parahippocampal gyri, hippocampal formation (CA1-3, dentate gyrus, subiculum), amygdala, septal nuclei, mammillary bodies, anterior thalamus.\n   - Papez circuit: hippocampus → fornix → mammillary body → mammillothalamic tract → anterior thalamus → cingulate gyrus → parahippocampal gyrus → hippocampus.\n - **Olfactory pathway and rhinencephalon (183):**\n   - Bulb, tract, trigone, anterior perforated substance, piriform lobe, uncus.\n   - Neuron 1: bipolar cells of the epithelium. Neuron 2: mitral and tufted cells.\n   - **No thalamic relay** before the cortex.\n   - Revise the gustatory pathway (solitary nucleus → VPM → insula).\n - **CSF circuit (150), end to end:**\n   - Choroid plexuses → lateral ventricles → foramen of Monro → 3rd ventricle → aqueduct → 4th ventricle → median and lateral apertures → subarachnoid space and cisterns → arachnoid granulations → superior sagittal sinus.\n   - About 500 mL/day, about 150 mL in circulation. Hydrocephalus at each possible block.\n - **Pathway integration (143-148):**\n| System | Neuron 1 | Neuron 2 | Neuron 3 | Cortex |\n |---|---|---|---|---|\n | Touch and pressure | Spinal ganglion | Gracile/cuneate nuclei (medial lemniscus) | VPL | Postcentral |\n | Pain and temperature | Spinal ganglion | Posterior horn (spinothalamic) | VPL | Postcentral |\n | Trigeminal | Trigeminal ganglion | Principal/spinal nucleus | VPM | Postcentral |\n | Proprioception | Spinal ganglion | Gracile/cuneate or Clarke | VPL / cerebellum | Cortex / cerebellum |\nFor each, ask: \"what is lost if it is cut at the cord, brainstem or capsule?\"\n**See**\n - **Open the right lateral ventricle:** horns, plexus, foramen of Monro.\n - **Open the inferior horn:** pes hippocampi, collateral trigone, calcar avis, gyrus fasciolaris, gyrus dentatus, fornix (columns, body, crura).\n - Separate the temporal lobe to show the limbic lobe and the parahippocampal and occipitotemporal gyri.\n**Consolidation**\n - **Timed mock pin test:** skull (fossae and foramina), meninges, circle of Willis, gyri and sulci, ventricles, brainstem, each named in Latin.\n - **Slide drill, 1-9:** identify each without the label and give 5 recognition features.\n - **One full CNS essay**, timed, on a topic you did not write before (the exam will not choose for you).\n - Repair the last weak items.\n**Draw:** the lateral ventricle in 3D, the Papez circuit, the CSF circuit, and one page per pathway.\n**Latin:** cornu anterius/posterius/inferius, pars centralis, plexus choroideus, septum pellucidum, trigonum collaterale, calcar avis, hippocampus, pes hippocampi, gyrus dentatus, gyrus fasciolaris, fimbria, fornix (columna, corpus, crus), bulbus/tractus olfactorius, lobus piriformis, area subcallosa, cisterna cerebellomedullaris/pontis/interpeduncularis/chiasmatica, sinus sagittalis superior, sinus rectus, sinus transversus, sinus sigmoideus.\n### CNS essay skeleton\n 1. Position and development\n 2. Macroscopic structure (Latin)\n 3. Microscopic structure (cells, layers, nuclei, fibre systems)\n 4. Connections (afferent and efferent)\n 5. Cavity and coverings\n 6. Blood supply\n 7. Function and clinical relevance\n**Closed-book questions**\n 1. Draw the Papez circuit. What does a bilateral hippocampal lesion cause?\n 2. Where would a block cause hydrocephalus, and which ventricles enlarge?\n 3. How does the olfactory pathway differ from every other sensory pathway?",
            "kind": "theory",
            "ref": "142",
            "id": "gotham-atomic-neuro-10-001-topic-142-topic-142-lateral-ventri",
            "sourceRefs": [
              "142"
            ]
          },
          {
            "title": "Topic 140 — Topic 140 — Rhinencephalon and limbic system",
            "guide": "## DAY 10: Thu 10 Dec. Lateral ventricle, limbic system, CSF circuit, consolidation\n **Topics 142, 140, 141 (fornix), 183, 150, and integration of 143-148. Slides: all 1-9.**\n **Bridge-in:** Anchor Sheet **plus the full Day 1 rebuild from blank**, Day 9, Day 7 and Day 3.\n\n**Learn**\n - **Lateral ventricle (142):** anterior horn, central part, posterior horn, inferior horn, choroid plexus and fissure, foramen of Monro, collateral eminence and trigone, bulb and calcar avis, hippocampus and pes hippocampi, fimbria. Walls: caudate head, septum pellucidum, corpus callosum, thalamus.\n - **Fornix:** crura, body, columns to the mammillary bodies.\n - **Limbic system (140):**\n   - Components: cingulate and parahippocampal gyri, hippocampal formation (CA1-3, dentate gyrus, subiculum), amygdala, septal nuclei, mammillary bodies, anterior thalamus.\n   - Papez circuit: hippocampus → fornix → mammillary body → mammillothalamic tract → anterior thalamus → cingulate gyrus → parahippocampal gyrus → hippocampus.\n - **Olfactory pathway and rhinencephalon (183):**\n   - Bulb, tract, trigone, anterior perforated substance, piriform lobe, uncus.\n   - Neuron 1: bipolar cells of the epithelium. Neuron 2: mitral and tufted cells.\n   - **No thalamic relay** before the cortex.\n   - Revise the gustatory pathway (solitary nucleus → VPM → insula).\n - **CSF circuit (150), end to end:**\n   - Choroid plexuses → lateral ventricles → foramen of Monro → 3rd ventricle → aqueduct → 4th ventricle → median and lateral apertures → subarachnoid space and cisterns → arachnoid granulations → superior sagittal sinus.\n   - About 500 mL/day, about 150 mL in circulation. Hydrocephalus at each possible block.\n - **Pathway integration (143-148):**\n| System | Neuron 1 | Neuron 2 | Neuron 3 | Cortex |\n |---|---|---|---|---|\n | Touch and pressure | Spinal ganglion | Gracile/cuneate nuclei (medial lemniscus) | VPL | Postcentral |\n | Pain and temperature | Spinal ganglion | Posterior horn (spinothalamic) | VPL | Postcentral |\n | Trigeminal | Trigeminal ganglion | Principal/spinal nucleus | VPM | Postcentral |\n | Proprioception | Spinal ganglion | Gracile/cuneate or Clarke | VPL / cerebellum | Cortex / cerebellum |\nFor each, ask: \"what is lost if it is cut at the cord, brainstem or capsule?\"\n**See**\n - **Open the right lateral ventricle:** horns, plexus, foramen of Monro.\n - **Open the inferior horn:** pes hippocampi, collateral trigone, calcar avis, gyrus fasciolaris, gyrus dentatus, fornix (columns, body, crura).\n - Separate the temporal lobe to show the limbic lobe and the parahippocampal and occipitotemporal gyri.\n**Consolidation**\n - **Timed mock pin test:** skull (fossae and foramina), meninges, circle of Willis, gyri and sulci, ventricles, brainstem, each named in Latin.\n - **Slide drill, 1-9:** identify each without the label and give 5 recognition features.\n - **One full CNS essay**, timed, on a topic you did not write before (the exam will not choose for you).\n - Repair the last weak items.\n**Draw:** the lateral ventricle in 3D, the Papez circuit, the CSF circuit, and one page per pathway.\n**Latin:** cornu anterius/posterius/inferius, pars centralis, plexus choroideus, septum pellucidum, trigonum collaterale, calcar avis, hippocampus, pes hippocampi, gyrus dentatus, gyrus fasciolaris, fimbria, fornix (columna, corpus, crus), bulbus/tractus olfactorius, lobus piriformis, area subcallosa, cisterna cerebellomedullaris/pontis/interpeduncularis/chiasmatica, sinus sagittalis superior, sinus rectus, sinus transversus, sinus sigmoideus.\n### CNS essay skeleton\n 1. Position and development\n 2. Macroscopic structure (Latin)\n 3. Microscopic structure (cells, layers, nuclei, fibre systems)\n 4. Connections (afferent and efferent)\n 5. Cavity and coverings\n 6. Blood supply\n 7. Function and clinical relevance\n**Closed-book questions**\n 1. Draw the Papez circuit. What does a bilateral hippocampal lesion cause?\n 2. Where would a block cause hydrocephalus, and which ventricles enlarge?\n 3. How does the olfactory pathway differ from every other sensory pathway?",
            "kind": "theory",
            "ref": "140",
            "id": "gotham-atomic-neuro-10-002-topic-140-topic-140-rhinencephalon",
            "sourceRefs": [
              "140"
            ]
          },
          {
            "title": "Topic 141 — Topic 141 — Corpus callosum, commissures and fornix",
            "guide": "## DAY 10: Thu 10 Dec. Lateral ventricle, limbic system, CSF circuit, consolidation\n **Topics 142, 140, 141 (fornix), 183, 150, and integration of 143-148. Slides: all 1-9.**\n **Bridge-in:** Anchor Sheet **plus the full Day 1 rebuild from blank**, Day 9, Day 7 and Day 3.\n\n**Learn**\n - **Lateral ventricle (142):** anterior horn, central part, posterior horn, inferior horn, choroid plexus and fissure, foramen of Monro, collateral eminence and trigone, bulb and calcar avis, hippocampus and pes hippocampi, fimbria. Walls: caudate head, septum pellucidum, corpus callosum, thalamus.\n - **Fornix:** crura, body, columns to the mammillary bodies.\n - **Limbic system (140):**\n   - Components: cingulate and parahippocampal gyri, hippocampal formation (CA1-3, dentate gyrus, subiculum), amygdala, septal nuclei, mammillary bodies, anterior thalamus.\n   - Papez circuit: hippocampus → fornix → mammillary body → mammillothalamic tract → anterior thalamus → cingulate gyrus → parahippocampal gyrus → hippocampus.\n - **Olfactory pathway and rhinencephalon (183):**\n   - Bulb, tract, trigone, anterior perforated substance, piriform lobe, uncus.\n   - Neuron 1: bipolar cells of the epithelium. Neuron 2: mitral and tufted cells.\n   - **No thalamic relay** before the cortex.\n   - Revise the gustatory pathway (solitary nucleus → VPM → insula).\n - **CSF circuit (150), end to end:**\n   - Choroid plexuses → lateral ventricles → foramen of Monro → 3rd ventricle → aqueduct → 4th ventricle → median and lateral apertures → subarachnoid space and cisterns → arachnoid granulations → superior sagittal sinus.\n   - About 500 mL/day, about 150 mL in circulation. Hydrocephalus at each possible block.\n - **Pathway integration (143-148):**\n| System | Neuron 1 | Neuron 2 | Neuron 3 | Cortex |\n |---|---|---|---|---|\n | Touch and pressure | Spinal ganglion | Gracile/cuneate nuclei (medial lemniscus) | VPL | Postcentral |\n | Pain and temperature | Spinal ganglion | Posterior horn (spinothalamic) | VPL | Postcentral |\n | Trigeminal | Trigeminal ganglion | Principal/spinal nucleus | VPM | Postcentral |\n | Proprioception | Spinal ganglion | Gracile/cuneate or Clarke | VPL / cerebellum | Cortex / cerebellum |\nFor each, ask: \"what is lost if it is cut at the cord, brainstem or capsule?\"\n**See**\n - **Open the right lateral ventricle:** horns, plexus, foramen of Monro.\n - **Open the inferior horn:** pes hippocampi, collateral trigone, calcar avis, gyrus fasciolaris, gyrus dentatus, fornix (columns, body, crura).\n - Separate the temporal lobe to show the limbic lobe and the parahippocampal and occipitotemporal gyri.\n**Consolidation**\n - **Timed mock pin test:** skull (fossae and foramina), meninges, circle of Willis, gyri and sulci, ventricles, brainstem, each named in Latin.\n - **Slide drill, 1-9:** identify each without the label and give 5 recognition features.\n - **One full CNS essay**, timed, on a topic you did not write before (the exam will not choose for you).\n - Repair the last weak items.\n**Draw:** the lateral ventricle in 3D, the Papez circuit, the CSF circuit, and one page per pathway.\n**Latin:** cornu anterius/posterius/inferius, pars centralis, plexus choroideus, septum pellucidum, trigonum collaterale, calcar avis, hippocampus, pes hippocampi, gyrus dentatus, gyrus fasciolaris, fimbria, fornix (columna, corpus, crus), bulbus/tractus olfactorius, lobus piriformis, area subcallosa, cisterna cerebellomedullaris/pontis/interpeduncularis/chiasmatica, sinus sagittalis superior, sinus rectus, sinus transversus, sinus sigmoideus.\n### CNS essay skeleton\n 1. Position and development\n 2. Macroscopic structure (Latin)\n 3. Microscopic structure (cells, layers, nuclei, fibre systems)\n 4. Connections (afferent and efferent)\n 5. Cavity and coverings\n 6. Blood supply\n 7. Function and clinical relevance\n**Closed-book questions**\n 1. Draw the Papez circuit. What does a bilateral hippocampal lesion cause?\n 2. Where would a block cause hydrocephalus, and which ventricles enlarge?\n 3. How does the olfactory pathway differ from every other sensory pathway?",
            "kind": "theory",
            "ref": "141",
            "id": "gotham-atomic-neuro-10-003-topic-141-topic-141-corpus-callosu",
            "sourceRefs": [
              "141"
            ]
          },
          {
            "title": "Topic 183 — Olfactory pathway and rhinencephalon",
            "guide": "## DAY 10: Thu 10 Dec. Lateral ventricle, limbic system, CSF circuit, consolidation\n **Topics 142, 140, 141 (fornix), 183, 150, and integration of 143-148. Slides: all 1-9.**\n **Bridge-in:** Anchor Sheet **plus the full Day 1 rebuild from blank**, Day 9, Day 7 and Day 3.\n\n**Learn**\n - **Lateral ventricle (142):** anterior horn, central part, posterior horn, inferior horn, choroid plexus and fissure, foramen of Monro, collateral eminence and trigone, bulb and calcar avis, hippocampus and pes hippocampi, fimbria. Walls: caudate head, septum pellucidum, corpus callosum, thalamus.\n - **Fornix:** crura, body, columns to the mammillary bodies.\n - **Limbic system (140):**\n   - Components: cingulate and parahippocampal gyri, hippocampal formation (CA1-3, dentate gyrus, subiculum), amygdala, septal nuclei, mammillary bodies, anterior thalamus.\n   - Papez circuit: hippocampus → fornix → mammillary body → mammillothalamic tract → anterior thalamus → cingulate gyrus → parahippocampal gyrus → hippocampus.\n - **Olfactory pathway and rhinencephalon (183):**\n   - Bulb, tract, trigone, anterior perforated substance, piriform lobe, uncus.\n   - Neuron 1: bipolar cells of the epithelium. Neuron 2: mitral and tufted cells.\n   - **No thalamic relay** before the cortex.\n   - Revise the gustatory pathway (solitary nucleus → VPM → insula).\n - **CSF circuit (150), end to end:**\n   - Choroid plexuses → lateral ventricles → foramen of Monro → 3rd ventricle → aqueduct → 4th ventricle → median and lateral apertures → subarachnoid space and cisterns → arachnoid granulations → superior sagittal sinus.\n   - About 500 mL/day, about 150 mL in circulation. Hydrocephalus at each possible block.\n - **Pathway integration (143-148):**\n| System | Neuron 1 | Neuron 2 | Neuron 3 | Cortex |\n |---|---|---|---|---|\n | Touch and pressure | Spinal ganglion | Gracile/cuneate nuclei (medial lemniscus) | VPL | Postcentral |\n | Pain and temperature | Spinal ganglion | Posterior horn (spinothalamic) | VPL | Postcentral |\n | Trigeminal | Trigeminal ganglion | Principal/spinal nucleus | VPM | Postcentral |\n | Proprioception | Spinal ganglion | Gracile/cuneate or Clarke | VPL / cerebellum | Cortex / cerebellum |\nFor each, ask: \"what is lost if it is cut at the cord, brainstem or capsule?\"\n**See**\n - **Open the right lateral ventricle:** horns, plexus, foramen of Monro.\n - **Open the inferior horn:** pes hippocampi, collateral trigone, calcar avis, gyrus fasciolaris, gyrus dentatus, fornix (columns, body, crura).\n - Separate the temporal lobe to show the limbic lobe and the parahippocampal and occipitotemporal gyri.\n**Consolidation**\n - **Timed mock pin test:** skull (fossae and foramina), meninges, circle of Willis, gyri and sulci, ventricles, brainstem, each named in Latin.\n - **Slide drill, 1-9:** identify each without the label and give 5 recognition features.\n - **One full CNS essay**, timed, on a topic you did not write before (the exam will not choose for you).\n - Repair the last weak items.\n**Draw:** the lateral ventricle in 3D, the Papez circuit, the CSF circuit, and one page per pathway.\n**Latin:** cornu anterius/posterius/inferius, pars centralis, plexus choroideus, septum pellucidum, trigonum collaterale, calcar avis, hippocampus, pes hippocampi, gyrus dentatus, gyrus fasciolaris, fimbria, fornix (columna, corpus, crus), bulbus/tractus olfactorius, lobus piriformis, area subcallosa, cisterna cerebellomedullaris/pontis/interpeduncularis/chiasmatica, sinus sagittalis superior, sinus rectus, sinus transversus, sinus sigmoideus.\n### CNS essay skeleton\n 1. Position and development\n 2. Macroscopic structure (Latin)\n 3. Microscopic structure (cells, layers, nuclei, fibre systems)\n 4. Connections (afferent and efferent)\n 5. Cavity and coverings\n 6. Blood supply\n 7. Function and clinical relevance\n**Closed-book questions**\n 1. Draw the Papez circuit. What does a bilateral hippocampal lesion cause?\n 2. Where would a block cause hydrocephalus, and which ventricles enlarge?\n 3. How does the olfactory pathway differ from every other sensory pathway?",
            "kind": "theory",
            "ref": "183",
            "id": "gotham-atomic-neuro-10-004-topic-183-olfactory-pathway-and-rh",
            "sourceRefs": [
              "183"
            ]
          },
          {
            "title": "Topic 150 — Topic 150 — CSF circulation and cerebral cisterns",
            "guide": "## DAY 10: Thu 10 Dec. Lateral ventricle, limbic system, CSF circuit, consolidation\n **Topics 142, 140, 141 (fornix), 183, 150, and integration of 143-148. Slides: all 1-9.**\n **Bridge-in:** Anchor Sheet **plus the full Day 1 rebuild from blank**, Day 9, Day 7 and Day 3.\n\n**Learn**\n - **Lateral ventricle (142):** anterior horn, central part, posterior horn, inferior horn, choroid plexus and fissure, foramen of Monro, collateral eminence and trigone, bulb and calcar avis, hippocampus and pes hippocampi, fimbria. Walls: caudate head, septum pellucidum, corpus callosum, thalamus.\n - **Fornix:** crura, body, columns to the mammillary bodies.\n - **Limbic system (140):**\n   - Components: cingulate and parahippocampal gyri, hippocampal formation (CA1-3, dentate gyrus, subiculum), amygdala, septal nuclei, mammillary bodies, anterior thalamus.\n   - Papez circuit: hippocampus → fornix → mammillary body → mammillothalamic tract → anterior thalamus → cingulate gyrus → parahippocampal gyrus → hippocampus.\n - **Olfactory pathway and rhinencephalon (183):**\n   - Bulb, tract, trigone, anterior perforated substance, piriform lobe, uncus.\n   - Neuron 1: bipolar cells of the epithelium. Neuron 2: mitral and tufted cells.\n   - **No thalamic relay** before the cortex.\n   - Revise the gustatory pathway (solitary nucleus → VPM → insula).\n - **CSF circuit (150), end to end:**\n   - Choroid plexuses → lateral ventricles → foramen of Monro → 3rd ventricle → aqueduct → 4th ventricle → median and lateral apertures → subarachnoid space and cisterns → arachnoid granulations → superior sagittal sinus.\n   - About 500 mL/day, about 150 mL in circulation. Hydrocephalus at each possible block.\n - **Pathway integration (143-148):**\n| System | Neuron 1 | Neuron 2 | Neuron 3 | Cortex |\n |---|---|---|---|---|\n | Touch and pressure | Spinal ganglion | Gracile/cuneate nuclei (medial lemniscus) | VPL | Postcentral |\n | Pain and temperature | Spinal ganglion | Posterior horn (spinothalamic) | VPL | Postcentral |\n | Trigeminal | Trigeminal ganglion | Principal/spinal nucleus | VPM | Postcentral |\n | Proprioception | Spinal ganglion | Gracile/cuneate or Clarke | VPL / cerebellum | Cortex / cerebellum |\nFor each, ask: \"what is lost if it is cut at the cord, brainstem or capsule?\"\n**See**\n - **Open the right lateral ventricle:** horns, plexus, foramen of Monro.\n - **Open the inferior horn:** pes hippocampi, collateral trigone, calcar avis, gyrus fasciolaris, gyrus dentatus, fornix (columns, body, crura).\n - Separate the temporal lobe to show the limbic lobe and the parahippocampal and occipitotemporal gyri.\n**Consolidation**\n - **Timed mock pin test:** skull (fossae and foramina), meninges, circle of Willis, gyri and sulci, ventricles, brainstem, each named in Latin.\n - **Slide drill, 1-9:** identify each without the label and give 5 recognition features.\n - **One full CNS essay**, timed, on a topic you did not write before (the exam will not choose for you).\n - Repair the last weak items.\n**Draw:** the lateral ventricle in 3D, the Papez circuit, the CSF circuit, and one page per pathway.\n**Latin:** cornu anterius/posterius/inferius, pars centralis, plexus choroideus, septum pellucidum, trigonum collaterale, calcar avis, hippocampus, pes hippocampi, gyrus dentatus, gyrus fasciolaris, fimbria, fornix (columna, corpus, crus), bulbus/tractus olfactorius, lobus piriformis, area subcallosa, cisterna cerebellomedullaris/pontis/interpeduncularis/chiasmatica, sinus sagittalis superior, sinus rectus, sinus transversus, sinus sigmoideus.\n### CNS essay skeleton\n 1. Position and development\n 2. Macroscopic structure (Latin)\n 3. Microscopic structure (cells, layers, nuclei, fibre systems)\n 4. Connections (afferent and efferent)\n 5. Cavity and coverings\n 6. Blood supply\n 7. Function and clinical relevance\n**Closed-book questions**\n 1. Draw the Papez circuit. What does a bilateral hippocampal lesion cause?\n 2. Where would a block cause hydrocephalus, and which ventricles enlarge?\n 3. How does the olfactory pathway differ from every other sensory pathway?",
            "kind": "theory",
            "ref": "150",
            "id": "gotham-atomic-neuro-10-005-topic-150-topic-150-csf-circulatio",
            "sourceRefs": [
              "150"
            ]
          },
          {
            "title": "Topic 143 — Touch and pressure pathways",
            "guide": "## DAY 10: Thu 10 Dec. Lateral ventricle, limbic system, CSF circuit, consolidation\n **Topics 142, 140, 141 (fornix), 183, 150, and integration of 143-148. Slides: all 1-9.**\n **Bridge-in:** Anchor Sheet **plus the full Day 1 rebuild from blank**, Day 9, Day 7 and Day 3.\n\n**Learn**\n - **Lateral ventricle (142):** anterior horn, central part, posterior horn, inferior horn, choroid plexus and fissure, foramen of Monro, collateral eminence and trigone, bulb and calcar avis, hippocampus and pes hippocampi, fimbria. Walls: caudate head, septum pellucidum, corpus callosum, thalamus.\n - **Fornix:** crura, body, columns to the mammillary bodies.\n - **Limbic system (140):**\n   - Components: cingulate and parahippocampal gyri, hippocampal formation (CA1-3, dentate gyrus, subiculum), amygdala, septal nuclei, mammillary bodies, anterior thalamus.\n   - Papez circuit: hippocampus → fornix → mammillary body → mammillothalamic tract → anterior thalamus → cingulate gyrus → parahippocampal gyrus → hippocampus.\n - **Olfactory pathway and rhinencephalon (183):**\n   - Bulb, tract, trigone, anterior perforated substance, piriform lobe, uncus.\n   - Neuron 1: bipolar cells of the epithelium. Neuron 2: mitral and tufted cells.\n   - **No thalamic relay** before the cortex.\n   - Revise the gustatory pathway (solitary nucleus → VPM → insula).\n - **CSF circuit (150), end to end:**\n   - Choroid plexuses → lateral ventricles → foramen of Monro → 3rd ventricle → aqueduct → 4th ventricle → median and lateral apertures → subarachnoid space and cisterns → arachnoid granulations → superior sagittal sinus.\n   - About 500 mL/day, about 150 mL in circulation. Hydrocephalus at each possible block.\n - **Pathway integration (143-148):**\n| System | Neuron 1 | Neuron 2 | Neuron 3 | Cortex |\n |---|---|---|---|---|\n | Touch and pressure | Spinal ganglion | Gracile/cuneate nuclei (medial lemniscus) | VPL | Postcentral |\n | Pain and temperature | Spinal ganglion | Posterior horn (spinothalamic) | VPL | Postcentral |\n | Trigeminal | Trigeminal ganglion | Principal/spinal nucleus | VPM | Postcentral |\n | Proprioception | Spinal ganglion | Gracile/cuneate or Clarke | VPL / cerebellum | Cortex / cerebellum |\nFor each, ask: \"what is lost if it is cut at the cord, brainstem or capsule?\"\n**See**\n - **Open the right lateral ventricle:** horns, plexus, foramen of Monro.\n - **Open the inferior horn:** pes hippocampi, collateral trigone, calcar avis, gyrus fasciolaris, gyrus dentatus, fornix (columns, body, crura).\n - Separate the temporal lobe to show the limbic lobe and the parahippocampal and occipitotemporal gyri.\n**Consolidation**\n - **Timed mock pin test:** skull (fossae and foramina), meninges, circle of Willis, gyri and sulci, ventricles, brainstem, each named in Latin.\n - **Slide drill, 1-9:** identify each without the label and give 5 recognition features.\n - **One full CNS essay**, timed, on a topic you did not write before (the exam will not choose for you).\n - Repair the last weak items.\n**Draw:** the lateral ventricle in 3D, the Papez circuit, the CSF circuit, and one page per pathway.\n**Latin:** cornu anterius/posterius/inferius, pars centralis, plexus choroideus, septum pellucidum, trigonum collaterale, calcar avis, hippocampus, pes hippocampi, gyrus dentatus, gyrus fasciolaris, fimbria, fornix (columna, corpus, crus), bulbus/tractus olfactorius, lobus piriformis, area subcallosa, cisterna cerebellomedullaris/pontis/interpeduncularis/chiasmatica, sinus sagittalis superior, sinus rectus, sinus transversus, sinus sigmoideus.\n### CNS essay skeleton\n 1. Position and development\n 2. Macroscopic structure (Latin)\n 3. Microscopic structure (cells, layers, nuclei, fibre systems)\n 4. Connections (afferent and efferent)\n 5. Cavity and coverings\n 6. Blood supply\n 7. Function and clinical relevance\n**Closed-book questions**\n 1. Draw the Papez circuit. What does a bilateral hippocampal lesion cause?\n 2. Where would a block cause hydrocephalus, and which ventricles enlarge?\n 3. How does the olfactory pathway differ from every other sensory pathway?",
            "kind": "theory",
            "ref": "143",
            "id": "gotham-atomic-neuro-10-006-topic-143-touch-and-pressure-pathw",
            "sourceRefs": [
              "143"
            ]
          },
          {
            "title": "Topic 148 — Topic 148 — Extrapyramidal motor systems",
            "guide": "## DAY 10: Thu 10 Dec. Lateral ventricle, limbic system, CSF circuit, consolidation\n **Topics 142, 140, 141 (fornix), 183, 150, and integration of 143-148. Slides: all 1-9.**\n **Bridge-in:** Anchor Sheet **plus the full Day 1 rebuild from blank**, Day 9, Day 7 and Day 3.\n\n**Learn**\n - **Lateral ventricle (142):** anterior horn, central part, posterior horn, inferior horn, choroid plexus and fissure, foramen of Monro, collateral eminence and trigone, bulb and calcar avis, hippocampus and pes hippocampi, fimbria. Walls: caudate head, septum pellucidum, corpus callosum, thalamus.\n - **Fornix:** crura, body, columns to the mammillary bodies.\n - **Limbic system (140):**\n   - Components: cingulate and parahippocampal gyri, hippocampal formation (CA1-3, dentate gyrus, subiculum), amygdala, septal nuclei, mammillary bodies, anterior thalamus.\n   - Papez circuit: hippocampus → fornix → mammillary body → mammillothalamic tract → anterior thalamus → cingulate gyrus → parahippocampal gyrus → hippocampus.\n - **Olfactory pathway and rhinencephalon (183):**\n   - Bulb, tract, trigone, anterior perforated substance, piriform lobe, uncus.\n   - Neuron 1: bipolar cells of the epithelium. Neuron 2: mitral and tufted cells.\n   - **No thalamic relay** before the cortex.\n   - Revise the gustatory pathway (solitary nucleus → VPM → insula).\n - **CSF circuit (150), end to end:**\n   - Choroid plexuses → lateral ventricles → foramen of Monro → 3rd ventricle → aqueduct → 4th ventricle → median and lateral apertures → subarachnoid space and cisterns → arachnoid granulations → superior sagittal sinus.\n   - About 500 mL/day, about 150 mL in circulation. Hydrocephalus at each possible block.\n - **Pathway integration (143-148):**\n| System | Neuron 1 | Neuron 2 | Neuron 3 | Cortex |\n |---|---|---|---|---|\n | Touch and pressure | Spinal ganglion | Gracile/cuneate nuclei (medial lemniscus) | VPL | Postcentral |\n | Pain and temperature | Spinal ganglion | Posterior horn (spinothalamic) | VPL | Postcentral |\n | Trigeminal | Trigeminal ganglion | Principal/spinal nucleus | VPM | Postcentral |\n | Proprioception | Spinal ganglion | Gracile/cuneate or Clarke | VPL / cerebellum | Cortex / cerebellum |\nFor each, ask: \"what is lost if it is cut at the cord, brainstem or capsule?\"\n**See**\n - **Open the right lateral ventricle:** horns, plexus, foramen of Monro.\n - **Open the inferior horn:** pes hippocampi, collateral trigone, calcar avis, gyrus fasciolaris, gyrus dentatus, fornix (columns, body, crura).\n - Separate the temporal lobe to show the limbic lobe and the parahippocampal and occipitotemporal gyri.\n**Consolidation**\n - **Timed mock pin test:** skull (fossae and foramina), meninges, circle of Willis, gyri and sulci, ventricles, brainstem, each named in Latin.\n - **Slide drill, 1-9:** identify each without the label and give 5 recognition features.\n - **One full CNS essay**, timed, on a topic you did not write before (the exam will not choose for you).\n - Repair the last weak items.\n**Draw:** the lateral ventricle in 3D, the Papez circuit, the CSF circuit, and one page per pathway.\n**Latin:** cornu anterius/posterius/inferius, pars centralis, plexus choroideus, septum pellucidum, trigonum collaterale, calcar avis, hippocampus, pes hippocampi, gyrus dentatus, gyrus fasciolaris, fimbria, fornix (columna, corpus, crus), bulbus/tractus olfactorius, lobus piriformis, area subcallosa, cisterna cerebellomedullaris/pontis/interpeduncularis/chiasmatica, sinus sagittalis superior, sinus rectus, sinus transversus, sinus sigmoideus.\n### CNS essay skeleton\n 1. Position and development\n 2. Macroscopic structure (Latin)\n 3. Microscopic structure (cells, layers, nuclei, fibre systems)\n 4. Connections (afferent and efferent)\n 5. Cavity and coverings\n 6. Blood supply\n 7. Function and clinical relevance\n**Closed-book questions**\n 1. Draw the Papez circuit. What does a bilateral hippocampal lesion cause?\n 2. Where would a block cause hydrocephalus, and which ventricles enlarge?\n 3. How does the olfactory pathway differ from every other sensory pathway?",
            "kind": "theory",
            "ref": "148",
            "id": "gotham-atomic-neuro-10-007-topic-148-topic-148-extrapyramidal",
            "sourceRefs": [
              "148"
            ]
          },
          {
            "title": "Slide 1 — Cerebrum — H&E",
            "guide": "Rebuild the full slide identification independently: state stain, low-power architecture, high-power identifiers, ultrastructure, function and differential. This is the cumulative Day 10 slide recall for Slide 1.",
            "kind": "slide",
            "ref": "SLIDE-1-RECALL",
            "id": "gotham-atomic-neuro-10-008-slide-1-cerebrum-h-e",
            "sourceRefs": [
              "SLIDE-1-RECALL"
            ]
          },
          {
            "title": "Slide 2 — Cerebrum — silver stain",
            "guide": "Rebuild the full slide identification independently: state stain, low-power architecture, high-power identifiers, ultrastructure, function and differential. This is the cumulative Day 10 slide recall for Slide 2.",
            "kind": "slide",
            "ref": "SLIDE-2-RECALL",
            "id": "gotham-atomic-neuro-10-009-slide-2-cerebrum-silver-stain",
            "sourceRefs": [
              "SLIDE-2-RECALL"
            ]
          },
          {
            "title": "Slide 3 — Cerebrum — gold sublimate",
            "guide": "Rebuild the full slide identification independently: state stain, low-power architecture, high-power identifiers, ultrastructure, function and differential. This is the cumulative Day 10 slide recall for Slide 3.",
            "kind": "slide",
            "ref": "SLIDE-3-RECALL",
            "id": "gotham-atomic-neuro-10-010-slide-3-cerebrum-gold-sublimate",
            "sourceRefs": [
              "SLIDE-3-RECALL"
            ]
          },
          {
            "title": "Slide 4 — Cerebellum — H&E",
            "guide": "Rebuild the full slide identification independently: state stain, low-power architecture, high-power identifiers, ultrastructure, function and differential. This is the cumulative Day 10 slide recall for Slide 4.",
            "kind": "slide",
            "ref": "SLIDE-4-RECALL",
            "id": "gotham-atomic-neuro-10-011-slide-4-cerebellum-h-e",
            "sourceRefs": [
              "SLIDE-4-RECALL"
            ]
          },
          {
            "title": "Slide 5 — Cerebellum — AgNO₃",
            "guide": "Rebuild the full slide identification independently: state stain, low-power architecture, high-power identifiers, ultrastructure, function and differential. This is the cumulative Day 10 slide recall for Slide 5.",
            "kind": "slide",
            "ref": "SLIDE-5-RECALL",
            "id": "gotham-atomic-neuro-10-012-slide-5-cerebellum-agno",
            "sourceRefs": [
              "SLIDE-5-RECALL"
            ]
          },
          {
            "title": "Slide 6 — Spinal cord — H&E",
            "guide": "Rebuild the full slide identification independently: state stain, low-power architecture, high-power identifiers, ultrastructure, function and differential. This is the cumulative Day 10 slide recall for Slide 6.",
            "kind": "slide",
            "ref": "SLIDE-6-RECALL",
            "id": "gotham-atomic-neuro-10-013-slide-6-spinal-cord-h-e",
            "sourceRefs": [
              "SLIDE-6-RECALL"
            ]
          },
          {
            "title": "Slide 7 — Spinal cord — AgNO₃",
            "guide": "Rebuild the full slide identification independently: state stain, low-power architecture, high-power identifiers, ultrastructure, function and differential. This is the cumulative Day 10 slide recall for Slide 7.",
            "kind": "slide",
            "ref": "SLIDE-7-RECALL",
            "id": "gotham-atomic-neuro-10-014-slide-7-spinal-cord-agno",
            "sourceRefs": [
              "SLIDE-7-RECALL"
            ]
          },
          {
            "title": "Slide 8 — Spinal ganglion — H&E",
            "guide": "Rebuild the full slide identification independently: state stain, low-power architecture, high-power identifiers, ultrastructure, function and differential. This is the cumulative Day 10 slide recall for Slide 8.",
            "kind": "slide",
            "ref": "SLIDE-8-RECALL",
            "id": "gotham-atomic-neuro-10-015-slide-8-spinal-ganglion-h-e",
            "sourceRefs": [
              "SLIDE-8-RECALL"
            ]
          },
          {
            "title": "Slide 9 — Spinal ganglion — AgNO₃",
            "guide": "Rebuild the full slide identification independently: state stain, low-power architecture, high-power identifiers, ultrastructure, function and differential. This is the cumulative Day 10 slide recall for Slide 9.",
            "kind": "slide",
            "ref": "SLIDE-9-RECALL",
            "id": "gotham-atomic-neuro-10-016-slide-9-spinal-ganglion-agno",
            "sourceRefs": [
              "SLIDE-9-RECALL"
            ]
          },
          {
            "title": "Specimen, pathway and essay integration",
            "guide": "**Learn**\n - **Lateral ventricle (142):** anterior horn, central part, posterior horn, inferior horn, choroid plexus and fissure, foramen of Monro, collateral eminence and trigone, bulb and calcar avis, hippocampus and pes hippocampi, fimbria. Walls: caudate head, septum pellucidum, corpus callosum, thalamus.\n - **Fornix:** crura, body, columns to the mammillary bodies.\n - **Limbic system (140):**\n   - Components: cingulate and parahippocampal gyri, hippocampal formation (CA1-3, dentate gyrus, subiculum), amygdala, septal nuclei, mammillary bodies, anterior thalamus.\n   - Papez circuit: hippocampus → fornix → mammillary body → mammillothalamic tract → anterior thalamus → cingulate gyrus → parahippocampal gyrus → hippocampus.\n - **Olfactory pathway and rhinencephalon (183):**\n   - Bulb, tract, trigone, anterior perforated substance, piriform lobe, uncus.\n   - Neuron 1: bipolar cells of the epithelium. Neuron 2: mitral and tufted cells.\n   - **No thalamic relay** before the cortex.\n   - Revise the gustatory pathway (solitary nucleus → VPM → insula).\n - **CSF circuit (150), end to end:**\n   - Choroid plexuses → lateral ventricles → foramen of Monro → 3rd ventricle → aqueduct → 4th ventricle → median and lateral apertures → subarachnoid space and cisterns → arachnoid granulations → superior sagittal sinus.\n   - About 500 mL/day, about 150 mL in circulation. Hydrocephalus at each possible block.\n - **Pathway integration (143-148):**\n| System | Neuron 1 | Neuron 2 | Neuron 3 | Cortex |\n |---|---|---|---|---|\n | Touch and pressure | Spinal ganglion | Gracile/cuneate nuclei (medial lemniscus) | VPL | Postcentral |\n | Pain and temperature | Spinal ganglion | Posterior horn (spinothalamic) | VPL | Postcentral |\n | Trigeminal | Trigeminal ganglion | Principal/spinal nucleus | VPM | Postcentral |\n | Proprioception | Spinal ganglion | Gracile/cuneate or Clarke | VPL / cerebellum | Cortex / cerebellum |\nFor each, ask: \"what is lost if it is cut at the cord, brainstem or capsule?\"\n**See**\n - **Open the right lateral ventricle:** horns, plexus, foramen of Monro.\n - **Open the inferior horn:** pes hippocampi, collateral trigone, calcar avis, gyrus fasciolaris, gyrus dentatus, fornix (columns, body, crura).\n - Separate the temporal lobe to show the limbic lobe and the parahippocampal and occipitotemporal gyri.\n**Consolidation**\n - **Timed mock pin test:** skull (fossae and foramina), meninges, circle of Willis, gyri and sulci, ventricles, brainstem, each named in Latin.\n - **Slide drill, 1-9:** identify each without the label and give 5 recognition features.\n - **One full CNS essay**, timed, on a topic you did not write before (the exam will not choose for you).\n - Repair the last weak items.\n**Draw:** the lateral ventricle in 3D, the Papez circuit, the CSF circuit, and one page per pathway.\n**Latin:** cornu anterius/posterius/inferius, pars centralis, plexus choroideus, septum pellucidum, trigonum collaterale, calcar avis, hippocampus, pes hippocampi, gyrus dentatus, gyrus fasciolaris, fimbria, fornix (columna, corpus, crus), bulbus/tractus olfactorius, lobus piriformis, area subcallosa, cisterna cerebellomedullaris/pontis/interpeduncularis/chiasmatica, sinus sagittalis superior, sinus rectus, sinus transversus, sinus sigmoideus.\n### CNS essay skeleton\n 1. Position and development\n 2. Macroscopic structure (Latin)\n 3. Microscopic structure (cells, layers, nuclei, fibre systems)\n 4. Connections (afferent and efferent)\n 5. Cavity and coverings\n 6. Blood supply\n 7. Function and clinical relevance\n**Closed-book questions**\n 1. Draw the Papez circuit. What does a bilateral hippocampal lesion cause?\n 2. Where would a block cause hydrocephalus, and which ventricles enlarge?\n 3. How does the olfactory pathway differ from every other sensory pathway?",
            "kind": "practical",
            "ref": "INTEGRATE-D10",
            "id": "gotham-atomic-neuro-10-017-specimen-pathway-and-essay-integra",
            "sourceRefs": [
              "INTEGRATE-D10"
            ]
          },
          {
            "title": "Practical identification — Open the right lateral ventricle",
            "guide": "**Open the right lateral ventricle:** horns, plexus, foramen of Monro.",
            "kind": "practical",
            "ref": "NEURO-SEE-D10-1",
            "sourceRefs": [
              "NEURO-SEE-D10-1"
            ],
            "id": "gotham-atomic-neuro-10-018-practical-identification-open-the-"
          },
          {
            "title": "Practical identification — Open the inferior horn",
            "guide": "**Open the inferior horn:** pes hippocampi, collateral trigone, calcar avis, gyrus fasciolaris, gyrus dentatus, fornix (columns, body, crura).",
            "kind": "practical",
            "ref": "NEURO-SEE-D10-2",
            "sourceRefs": [
              "NEURO-SEE-D10-2"
            ],
            "id": "gotham-atomic-neuro-10-019-practical-identification-open-the-"
          },
          {
            "title": "Practical identification — Separate the temporal lobe to show the limbic lobe and the parahippocampal ",
            "guide": "Separate the temporal lobe to show the limbic lobe and the parahippocampal and occipitotemporal gyri.",
            "kind": "practical",
            "ref": "NEURO-SEE-D10-3",
            "sourceRefs": [
              "NEURO-SEE-D10-3"
            ],
            "id": "gotham-atomic-neuro-10-020-practical-identification-separate-"
          },
          {
            "title": "Practical identification — Timed mock pin test",
            "guide": "**Timed mock pin test:** skull (fossae and foramina), meninges, circle of Willis, gyri and sulci, ventricles, brainstem, each named in Latin.",
            "kind": "practical",
            "ref": "NEURO-SEE-D10-4",
            "sourceRefs": [
              "NEURO-SEE-D10-4"
            ],
            "id": "gotham-atomic-neuro-10-021-practical-identification-timed-moc"
          },
          {
            "title": "Practical identification — Slide drill, 1-9",
            "guide": "**Slide drill, 1-9:** identify each without the label and give 5 recognition features.",
            "kind": "practical",
            "ref": "NEURO-SEE-D10-5",
            "sourceRefs": [
              "NEURO-SEE-D10-5"
            ],
            "id": "gotham-atomic-neuro-10-022-practical-identification-slide-dri"
          },
          {
            "title": "Practical identification — One full CNS essay, timed, on a topic you did not write before (the exam wi",
            "guide": "**One full CNS essay**, timed, on a topic you did not write before (the exam will not choose for you).",
            "kind": "practical",
            "ref": "NEURO-SEE-D10-6",
            "sourceRefs": [
              "NEURO-SEE-D10-6"
            ],
            "id": "gotham-atomic-neuro-10-023-practical-identification-one-full-"
          },
          {
            "title": "Practical identification — Repair the last weak items.",
            "guide": "Repair the last weak items.",
            "kind": "practical",
            "ref": "NEURO-SEE-D10-7",
            "sourceRefs": [
              "NEURO-SEE-D10-7"
            ],
            "id": "gotham-atomic-neuro-10-024-practical-identification-repair-th"
          }
        ],
        "brief": [
          [
            "Anchor sheet",
            "Draw before reading; label in Latin; trace pathways and lesion consequences."
          ]
        ],
        "replacesRecall": false
      }
    ]
  },
  {
    "id": "anat",
    "name": "Anatomy",
    "code": "THE BODY MAP",
    "tag": "Build every region from bones to vessels.",
    "hue": "#f2b45c",
    "protocol": [
      [
        "Regional method",
        "Bones → joints → muscles → vessels → nerves → lymphatics; use Latin names aloud."
      ],
      [
        "Practical method",
        "Specimen identification, palpation, dissection sequence and pin drill."
      ]
    ],
    "handoff": [],
    "days": [
      {
        "title": "Grammar of the five systems",
        "load": "Heavy",
        "tasks": [
          {
            "title": "Topic 1 — Bone as an organ",
            "guide": "### Day 1 | Tue 1 Dec | Grammar of the five systems\n **Topics:** 1 Bone as organ · 117 Bone marrow · 2 Joints · 24 Muscle structure/mechanics · 93 Vessel wall · 114 Lymphatic system (general)\n\n**Why first:** these are the working terms for the other 115 topics. They are abstract, so each concept is tied to a physical object today.\n**Tier A:**\n - **Bone:** periosteum, compact and spongy bone, epiphysis, metaphysis, diaphysis, lamina epiphysialis, cavitas medullaris; long, short, flat, irregular, sesamoid and pneumatic bones; intramembranous and endochondral ossification; growth in length (epiphyseal plate) and width (periosteum).\n - **Marrow:** red vs yellow; red marrow in the sternum, ilium, vertebrae and proximal epiphyses; puncture sites are the sternum and iliac crest.\n - **Joints:** synarthroses (syndesmosis, synchondrosis, synostosis) vs diarthroses. Essential elements are facies articularis, cartilago, capsula (stratum fibrosum and synoviale), cavitas and synovia. Accessory elements are labrum, discus, meniscus, ligaments and bursae. Types: plane, hinge, pivot, condylar, ellipsoid, saddle, ball-and-socket.\n - **Muscle:** venter, caput, tendo, aponeurosis; fascia, vagina synovialis tendinis, bursa synovialis, os sesamoideum. Agonist, antagonist and synergist.\n - **Vessels:** tunica intima, media and adventitia; elastic, muscular and mixed arteries; vein valves; capillary types (continuous, fenestrated, sinusoidal).\n - **Lymph:** capillaries, vessels with valves, nodes, trunks, ducts. Principle: lymph passes through at least one regional node before reaching a duct.\n**Tier B:** blood supply of bone (nutrient, periosteal and epiphyseal-metaphyseal arteries); lever classes; fibre architecture (fusiform, pennate, flat).\n **Tier C:** bone age on a child's X-ray; fracture healing.\n**Practical lab (this makes Day 1 stick):**\n - **Specimens:** hold a long bone and name every part. Hold a flat bone (scapula) and a vertebra, then classify each.\n - **Palpation (from your manual):** acromion, processus coracoideus, epicondylus lateralis and medialis humeri, processus styloideus radii. Also clavicle, olecranon, ASIS, trochanter major, patella, malleoli.\n - **Joints on your body:** for every joint you move, say type, axes and movements.\n - **Pulses:** carotid, brachial, radial, femoral.\n - **Dissection manual:** first skin-incision orientation, only if the manual's schedule calls for it.\n**Pin drill:** parts of a long bone, joint elements, joint types, vessel layers.\n **Anchor drawing:** a long bone with all its parts, and a synovial joint with all its elements.\n **Link-back:** none. This day is the base.\n **Pre-read tonight:** names only for Day 2 (scapula, clavicle, humerus, deltoid).",
            "kind": "theory",
            "ref": "1",
            "id": "gotham-atomic-anat-01-001-topic-1-bone-as-an-organ",
            "sourceRefs": [
              "1"
            ]
          },
          {
            "title": "Topic 117 — Bone marrow",
            "guide": "### Day 1 | Tue 1 Dec | Grammar of the five systems\n **Topics:** 1 Bone as organ · 117 Bone marrow · 2 Joints · 24 Muscle structure/mechanics · 93 Vessel wall · 114 Lymphatic system (general)\n\n**Why first:** these are the working terms for the other 115 topics. They are abstract, so each concept is tied to a physical object today.\n**Tier A:**\n - **Bone:** periosteum, compact and spongy bone, epiphysis, metaphysis, diaphysis, lamina epiphysialis, cavitas medullaris; long, short, flat, irregular, sesamoid and pneumatic bones; intramembranous and endochondral ossification; growth in length (epiphyseal plate) and width (periosteum).\n - **Marrow:** red vs yellow; red marrow in the sternum, ilium, vertebrae and proximal epiphyses; puncture sites are the sternum and iliac crest.\n - **Joints:** synarthroses (syndesmosis, synchondrosis, synostosis) vs diarthroses. Essential elements are facies articularis, cartilago, capsula (stratum fibrosum and synoviale), cavitas and synovia. Accessory elements are labrum, discus, meniscus, ligaments and bursae. Types: plane, hinge, pivot, condylar, ellipsoid, saddle, ball-and-socket.\n - **Muscle:** venter, caput, tendo, aponeurosis; fascia, vagina synovialis tendinis, bursa synovialis, os sesamoideum. Agonist, antagonist and synergist.\n - **Vessels:** tunica intima, media and adventitia; elastic, muscular and mixed arteries; vein valves; capillary types (continuous, fenestrated, sinusoidal).\n - **Lymph:** capillaries, vessels with valves, nodes, trunks, ducts. Principle: lymph passes through at least one regional node before reaching a duct.\n**Tier B:** blood supply of bone (nutrient, periosteal and epiphyseal-metaphyseal arteries); lever classes; fibre architecture (fusiform, pennate, flat).\n **Tier C:** bone age on a child's X-ray; fracture healing.\n**Practical lab (this makes Day 1 stick):**\n - **Specimens:** hold a long bone and name every part. Hold a flat bone (scapula) and a vertebra, then classify each.\n - **Palpation (from your manual):** acromion, processus coracoideus, epicondylus lateralis and medialis humeri, processus styloideus radii. Also clavicle, olecranon, ASIS, trochanter major, patella, malleoli.\n - **Joints on your body:** for every joint you move, say type, axes and movements.\n - **Pulses:** carotid, brachial, radial, femoral.\n - **Dissection manual:** first skin-incision orientation, only if the manual's schedule calls for it.\n**Pin drill:** parts of a long bone, joint elements, joint types, vessel layers.\n **Anchor drawing:** a long bone with all its parts, and a synovial joint with all its elements.\n **Link-back:** none. This day is the base.\n **Pre-read tonight:** names only for Day 2 (scapula, clavicle, humerus, deltoid).",
            "kind": "theory",
            "ref": "117",
            "id": "gotham-atomic-anat-01-002-topic-117-bone-marrow",
            "sourceRefs": [
              "117"
            ]
          },
          {
            "title": "Topic 2 — Joints: types, structure and mechanics",
            "guide": "### Day 1 | Tue 1 Dec | Grammar of the five systems\n **Topics:** 1 Bone as organ · 117 Bone marrow · 2 Joints · 24 Muscle structure/mechanics · 93 Vessel wall · 114 Lymphatic system (general)\n\n**Why first:** these are the working terms for the other 115 topics. They are abstract, so each concept is tied to a physical object today.\n**Tier A:**\n - **Bone:** periosteum, compact and spongy bone, epiphysis, metaphysis, diaphysis, lamina epiphysialis, cavitas medullaris; long, short, flat, irregular, sesamoid and pneumatic bones; intramembranous and endochondral ossification; growth in length (epiphyseal plate) and width (periosteum).\n - **Marrow:** red vs yellow; red marrow in the sternum, ilium, vertebrae and proximal epiphyses; puncture sites are the sternum and iliac crest.\n - **Joints:** synarthroses (syndesmosis, synchondrosis, synostosis) vs diarthroses. Essential elements are facies articularis, cartilago, capsula (stratum fibrosum and synoviale), cavitas and synovia. Accessory elements are labrum, discus, meniscus, ligaments and bursae. Types: plane, hinge, pivot, condylar, ellipsoid, saddle, ball-and-socket.\n - **Muscle:** venter, caput, tendo, aponeurosis; fascia, vagina synovialis tendinis, bursa synovialis, os sesamoideum. Agonist, antagonist and synergist.\n - **Vessels:** tunica intima, media and adventitia; elastic, muscular and mixed arteries; vein valves; capillary types (continuous, fenestrated, sinusoidal).\n - **Lymph:** capillaries, vessels with valves, nodes, trunks, ducts. Principle: lymph passes through at least one regional node before reaching a duct.\n**Tier B:** blood supply of bone (nutrient, periosteal and epiphyseal-metaphyseal arteries); lever classes; fibre architecture (fusiform, pennate, flat).\n **Tier C:** bone age on a child's X-ray; fracture healing.\n**Practical lab (this makes Day 1 stick):**\n - **Specimens:** hold a long bone and name every part. Hold a flat bone (scapula) and a vertebra, then classify each.\n - **Palpation (from your manual):** acromion, processus coracoideus, epicondylus lateralis and medialis humeri, processus styloideus radii. Also clavicle, olecranon, ASIS, trochanter major, patella, malleoli.\n - **Joints on your body:** for every joint you move, say type, axes and movements.\n - **Pulses:** carotid, brachial, radial, femoral.\n - **Dissection manual:** first skin-incision orientation, only if the manual's schedule calls for it.\n**Pin drill:** parts of a long bone, joint elements, joint types, vessel layers.\n **Anchor drawing:** a long bone with all its parts, and a synovial joint with all its elements.\n **Link-back:** none. This day is the base.\n **Pre-read tonight:** names only for Day 2 (scapula, clavicle, humerus, deltoid).",
            "kind": "theory",
            "ref": "2",
            "id": "gotham-atomic-anat-01-003-topic-2-joints-types-structure-and",
            "sourceRefs": [
              "2"
            ]
          },
          {
            "title": "Topic 24 — Structure and mechanics of muscles",
            "guide": "### Day 1 | Tue 1 Dec | Grammar of the five systems\n **Topics:** 1 Bone as organ · 117 Bone marrow · 2 Joints · 24 Muscle structure/mechanics · 93 Vessel wall · 114 Lymphatic system (general)\n\n**Why first:** these are the working terms for the other 115 topics. They are abstract, so each concept is tied to a physical object today.\n**Tier A:**\n - **Bone:** periosteum, compact and spongy bone, epiphysis, metaphysis, diaphysis, lamina epiphysialis, cavitas medullaris; long, short, flat, irregular, sesamoid and pneumatic bones; intramembranous and endochondral ossification; growth in length (epiphyseal plate) and width (periosteum).\n - **Marrow:** red vs yellow; red marrow in the sternum, ilium, vertebrae and proximal epiphyses; puncture sites are the sternum and iliac crest.\n - **Joints:** synarthroses (syndesmosis, synchondrosis, synostosis) vs diarthroses. Essential elements are facies articularis, cartilago, capsula (stratum fibrosum and synoviale), cavitas and synovia. Accessory elements are labrum, discus, meniscus, ligaments and bursae. Types: plane, hinge, pivot, condylar, ellipsoid, saddle, ball-and-socket.\n - **Muscle:** venter, caput, tendo, aponeurosis; fascia, vagina synovialis tendinis, bursa synovialis, os sesamoideum. Agonist, antagonist and synergist.\n - **Vessels:** tunica intima, media and adventitia; elastic, muscular and mixed arteries; vein valves; capillary types (continuous, fenestrated, sinusoidal).\n - **Lymph:** capillaries, vessels with valves, nodes, trunks, ducts. Principle: lymph passes through at least one regional node before reaching a duct.\n**Tier B:** blood supply of bone (nutrient, periosteal and epiphyseal-metaphyseal arteries); lever classes; fibre architecture (fusiform, pennate, flat).\n **Tier C:** bone age on a child's X-ray; fracture healing.\n**Practical lab (this makes Day 1 stick):**\n - **Specimens:** hold a long bone and name every part. Hold a flat bone (scapula) and a vertebra, then classify each.\n - **Palpation (from your manual):** acromion, processus coracoideus, epicondylus lateralis and medialis humeri, processus styloideus radii. Also clavicle, olecranon, ASIS, trochanter major, patella, malleoli.\n - **Joints on your body:** for every joint you move, say type, axes and movements.\n - **Pulses:** carotid, brachial, radial, femoral.\n - **Dissection manual:** first skin-incision orientation, only if the manual's schedule calls for it.\n**Pin drill:** parts of a long bone, joint elements, joint types, vessel layers.\n **Anchor drawing:** a long bone with all its parts, and a synovial joint with all its elements.\n **Link-back:** none. This day is the base.\n **Pre-read tonight:** names only for Day 2 (scapula, clavicle, humerus, deltoid).",
            "kind": "theory",
            "ref": "24",
            "id": "gotham-atomic-anat-01-004-topic-24-structure-and-mechanics-o",
            "sourceRefs": [
              "24"
            ]
          },
          {
            "title": "Topic 93 — Blood vessel wall",
            "guide": "### Day 1 | Tue 1 Dec | Grammar of the five systems\n **Topics:** 1 Bone as organ · 117 Bone marrow · 2 Joints · 24 Muscle structure/mechanics · 93 Vessel wall · 114 Lymphatic system (general)\n\n**Why first:** these are the working terms for the other 115 topics. They are abstract, so each concept is tied to a physical object today.\n**Tier A:**\n - **Bone:** periosteum, compact and spongy bone, epiphysis, metaphysis, diaphysis, lamina epiphysialis, cavitas medullaris; long, short, flat, irregular, sesamoid and pneumatic bones; intramembranous and endochondral ossification; growth in length (epiphyseal plate) and width (periosteum).\n - **Marrow:** red vs yellow; red marrow in the sternum, ilium, vertebrae and proximal epiphyses; puncture sites are the sternum and iliac crest.\n - **Joints:** synarthroses (syndesmosis, synchondrosis, synostosis) vs diarthroses. Essential elements are facies articularis, cartilago, capsula (stratum fibrosum and synoviale), cavitas and synovia. Accessory elements are labrum, discus, meniscus, ligaments and bursae. Types: plane, hinge, pivot, condylar, ellipsoid, saddle, ball-and-socket.\n - **Muscle:** venter, caput, tendo, aponeurosis; fascia, vagina synovialis tendinis, bursa synovialis, os sesamoideum. Agonist, antagonist and synergist.\n - **Vessels:** tunica intima, media and adventitia; elastic, muscular and mixed arteries; vein valves; capillary types (continuous, fenestrated, sinusoidal).\n - **Lymph:** capillaries, vessels with valves, nodes, trunks, ducts. Principle: lymph passes through at least one regional node before reaching a duct.\n**Tier B:** blood supply of bone (nutrient, periosteal and epiphyseal-metaphyseal arteries); lever classes; fibre architecture (fusiform, pennate, flat).\n **Tier C:** bone age on a child's X-ray; fracture healing.\n**Practical lab (this makes Day 1 stick):**\n - **Specimens:** hold a long bone and name every part. Hold a flat bone (scapula) and a vertebra, then classify each.\n - **Palpation (from your manual):** acromion, processus coracoideus, epicondylus lateralis and medialis humeri, processus styloideus radii. Also clavicle, olecranon, ASIS, trochanter major, patella, malleoli.\n - **Joints on your body:** for every joint you move, say type, axes and movements.\n - **Pulses:** carotid, brachial, radial, femoral.\n - **Dissection manual:** first skin-incision orientation, only if the manual's schedule calls for it.\n**Pin drill:** parts of a long bone, joint elements, joint types, vessel layers.\n **Anchor drawing:** a long bone with all its parts, and a synovial joint with all its elements.\n **Link-back:** none. This day is the base.\n **Pre-read tonight:** names only for Day 2 (scapula, clavicle, humerus, deltoid).",
            "kind": "theory",
            "ref": "93",
            "id": "gotham-atomic-anat-01-005-topic-93-blood-vessel-wall",
            "sourceRefs": [
              "93"
            ]
          },
          {
            "title": "Topic 114 — Lymphatic system (general)",
            "guide": "### Day 1 | Tue 1 Dec | Grammar of the five systems\n **Topics:** 1 Bone as organ · 117 Bone marrow · 2 Joints · 24 Muscle structure/mechanics · 93 Vessel wall · 114 Lymphatic system (general)\n\n**Why first:** these are the working terms for the other 115 topics. They are abstract, so each concept is tied to a physical object today.\n**Tier A:**\n - **Bone:** periosteum, compact and spongy bone, epiphysis, metaphysis, diaphysis, lamina epiphysialis, cavitas medullaris; long, short, flat, irregular, sesamoid and pneumatic bones; intramembranous and endochondral ossification; growth in length (epiphyseal plate) and width (periosteum).\n - **Marrow:** red vs yellow; red marrow in the sternum, ilium, vertebrae and proximal epiphyses; puncture sites are the sternum and iliac crest.\n - **Joints:** synarthroses (syndesmosis, synchondrosis, synostosis) vs diarthroses. Essential elements are facies articularis, cartilago, capsula (stratum fibrosum and synoviale), cavitas and synovia. Accessory elements are labrum, discus, meniscus, ligaments and bursae. Types: plane, hinge, pivot, condylar, ellipsoid, saddle, ball-and-socket.\n - **Muscle:** venter, caput, tendo, aponeurosis; fascia, vagina synovialis tendinis, bursa synovialis, os sesamoideum. Agonist, antagonist and synergist.\n - **Vessels:** tunica intima, media and adventitia; elastic, muscular and mixed arteries; vein valves; capillary types (continuous, fenestrated, sinusoidal).\n - **Lymph:** capillaries, vessels with valves, nodes, trunks, ducts. Principle: lymph passes through at least one regional node before reaching a duct.\n**Tier B:** blood supply of bone (nutrient, periosteal and epiphyseal-metaphyseal arteries); lever classes; fibre architecture (fusiform, pennate, flat).\n **Tier C:** bone age on a child's X-ray; fracture healing.\n**Practical lab (this makes Day 1 stick):**\n - **Specimens:** hold a long bone and name every part. Hold a flat bone (scapula) and a vertebra, then classify each.\n - **Palpation (from your manual):** acromion, processus coracoideus, epicondylus lateralis and medialis humeri, processus styloideus radii. Also clavicle, olecranon, ASIS, trochanter major, patella, malleoli.\n - **Joints on your body:** for every joint you move, say type, axes and movements.\n - **Pulses:** carotid, brachial, radial, femoral.\n - **Dissection manual:** first skin-incision orientation, only if the manual's schedule calls for it.\n**Pin drill:** parts of a long bone, joint elements, joint types, vessel layers.\n **Anchor drawing:** a long bone with all its parts, and a synovial joint with all its elements.\n **Link-back:** none. This day is the base.\n **Pre-read tonight:** names only for Day 2 (scapula, clavicle, humerus, deltoid).",
            "kind": "theory",
            "ref": "114",
            "id": "gotham-atomic-anat-01-006-topic-114-lymphatic-system-general",
            "sourceRefs": [
              "114"
            ]
          },
          {
            "title": "Practical — Specimens — hold a long bone and name every part",
            "guide": "hold a long bone and name every part",
            "kind": "practical",
            "ref": "LAB-1-1",
            "id": "gotham-atomic-anat-01-007-practical-specimens-hold-a-long-bo",
            "sourceRefs": [
              "LAB-1-1"
            ]
          },
          {
            "title": "Practical — Specimens — Hold a flat bone (scapula) and a vertebra, then classify e",
            "guide": "Hold a flat bone (scapula) and a vertebra, then classify each",
            "kind": "practical",
            "ref": "LAB-1-2",
            "id": "gotham-atomic-anat-01-008-practical-specimens-hold-a-flat-bo",
            "sourceRefs": [
              "LAB-1-2"
            ]
          },
          {
            "title": "Practical — Palpation (from your manual) — acromion",
            "guide": "acromion",
            "kind": "practical",
            "ref": "LAB-1-1",
            "id": "gotham-atomic-anat-01-009-practical-palpation-from-your-manu",
            "sourceRefs": [
              "LAB-1-1"
            ]
          },
          {
            "title": "Practical — Palpation (from your manual) — processus coracoideus",
            "guide": "processus coracoideus",
            "kind": "practical",
            "ref": "LAB-1-2",
            "id": "gotham-atomic-anat-01-010-practical-palpation-from-your-manu",
            "sourceRefs": [
              "LAB-1-2"
            ]
          },
          {
            "title": "Practical — Palpation (from your manual) — epicondylus lateralis and medialis humeri",
            "guide": "epicondylus lateralis and medialis humeri",
            "kind": "practical",
            "ref": "LAB-1-3",
            "id": "gotham-atomic-anat-01-011-practical-palpation-from-your-manu",
            "sourceRefs": [
              "LAB-1-3"
            ]
          },
          {
            "title": "Practical — Palpation (from your manual) — processus styloideus radii. clavicle",
            "guide": "processus styloideus radii. clavicle",
            "kind": "practical",
            "ref": "LAB-1-4",
            "id": "gotham-atomic-anat-01-012-practical-palpation-from-your-manu",
            "sourceRefs": [
              "LAB-1-4"
            ]
          },
          {
            "title": "Practical — Palpation (from your manual) — olecranon",
            "guide": "olecranon",
            "kind": "practical",
            "ref": "LAB-1-5",
            "id": "gotham-atomic-anat-01-013-practical-palpation-from-your-manu",
            "sourceRefs": [
              "LAB-1-5"
            ]
          },
          {
            "title": "Practical — Palpation (from your manual) — ASIS",
            "guide": "ASIS",
            "kind": "practical",
            "ref": "LAB-1-6",
            "id": "gotham-atomic-anat-01-014-practical-palpation-from-your-manu",
            "sourceRefs": [
              "LAB-1-6"
            ]
          },
          {
            "title": "Practical — Palpation (from your manual) — trochanter major",
            "guide": "trochanter major",
            "kind": "practical",
            "ref": "LAB-1-7",
            "id": "gotham-atomic-anat-01-015-practical-palpation-from-your-manu",
            "sourceRefs": [
              "LAB-1-7"
            ]
          },
          {
            "title": "Practical — Palpation (from your manual) — patella",
            "guide": "patella",
            "kind": "practical",
            "ref": "LAB-1-8",
            "id": "gotham-atomic-anat-01-016-practical-palpation-from-your-manu",
            "sourceRefs": [
              "LAB-1-8"
            ]
          },
          {
            "title": "Practical — Palpation (from your manual) — malleoli",
            "guide": "malleoli",
            "kind": "practical",
            "ref": "LAB-1-9",
            "id": "gotham-atomic-anat-01-017-practical-palpation-from-your-manu",
            "sourceRefs": [
              "LAB-1-9"
            ]
          },
          {
            "title": "Practical — Joints on your body",
            "guide": "for every joint you move, say type, axes and movements.",
            "kind": "practical",
            "ref": "LAB-1",
            "id": "gotham-atomic-anat-01-018-practical-joints-on-your-body",
            "sourceRefs": [
              "LAB-1"
            ]
          },
          {
            "title": "Practical — Pulses — carotid",
            "guide": "carotid",
            "kind": "practical",
            "ref": "LAB-1-1",
            "id": "gotham-atomic-anat-01-019-practical-pulses-carotid",
            "sourceRefs": [
              "LAB-1-1"
            ]
          },
          {
            "title": "Practical — Pulses — brachial",
            "guide": "brachial",
            "kind": "practical",
            "ref": "LAB-1-2",
            "id": "gotham-atomic-anat-01-020-practical-pulses-brachial",
            "sourceRefs": [
              "LAB-1-2"
            ]
          },
          {
            "title": "Practical — Pulses — radial",
            "guide": "radial",
            "kind": "practical",
            "ref": "LAB-1-3",
            "id": "gotham-atomic-anat-01-021-practical-pulses-radial",
            "sourceRefs": [
              "LAB-1-3"
            ]
          },
          {
            "title": "Practical — Pulses — femoral",
            "guide": "femoral",
            "kind": "practical",
            "ref": "LAB-1-4",
            "id": "gotham-atomic-anat-01-022-practical-pulses-femoral",
            "sourceRefs": [
              "LAB-1-4"
            ]
          },
          {
            "title": "Practical — Dissection manual",
            "guide": "first skin-incision orientation, only if the manual's schedule calls for it.",
            "kind": "practical",
            "ref": "LAB-1",
            "id": "gotham-atomic-anat-01-023-practical-dissection-manual",
            "sourceRefs": [
              "LAB-1"
            ]
          },
          {
            "title": "Pin drill — daily numbered structures",
            "guide": "parts of a long bone, joint elements, joint types, vessel layers.",
            "kind": "drill",
            "ref": "PIN-D1",
            "sourceRefs": [
              "PIN-D1"
            ],
            "id": "gotham-atomic-anat-01-024-pin-drill-daily-numbered-structure"
          },
          {
            "title": "Anchor drawing — daily anatomical map",
            "guide": "a long bone with all its parts, and a synovial joint with all its elements.",
            "kind": "drill",
            "ref": "DRAW-D1",
            "sourceRefs": [
              "DRAW-D1"
            ],
            "id": "gotham-atomic-anat-01-025-anchor-drawing-daily-anatomical-ma"
          }
        ],
        "brief": [
          [
            "Daily method",
            "Closed-book recall, regional diagrams, Latin naming and practical identification."
          ]
        ],
        "replacesRecall": false
      },
      {
        "title": "Shoulder girdle, shoulder, deltoid region",
        "load": "Standard",
        "tasks": [
          {
            "title": "Topic 13 — Topic 13 — Shoulder girdle joints",
            "guide": "### Day 2 | Wed 2 Dec | Shoulder girdle, shoulder, deltoid region\n **Topics:** 13 · 14 · 32 · 36 · 223\n **Opener:** D1 anchors and Tier A.\n\n**Tier A:**\n - **Bones:** clavicle, scapula (spina, acromion, processus coracoideus, cavitas glenoidalis, fossae), proximal humerus (caput, collum anatomicum and chirurgicum, tubercula, sulcus intertubercularis).\n - **Joints:** articulatio acromioclavicularis, articulatio sternoclavicularis with its discus, articulatio humeri.\n - **Ligaments:** lig. coracoclaviculare (conoideum and trapezoideum), lig. coracoacromiale, lig. coracohumerale, ligg. glenohumeralia, labrum glenoidale. The long head of biceps lies inside the capsule.\n - **Muscles:** all 6 proper shoulder muscles (deltoideus, supraspinatus, infraspinatus, teres minor, teres major, subscapularis) plus the girdle muscles. See muscle table 2.\n - **Rotator cuff:** supraspinatus, infraspinatus, teres minor, subscapularis.\n - **Spaces:**\n   - Foramen axillare laterale: teres minor above, teres major below, long head of triceps medially, humerus laterally. It transmits n. axillaris and a. circumflexa humeri posterior.\n   - Foramen axillare mediale: a. circumflexa scapulae.\n   - Incisura scapulae: n. suprascapularis passes under the ligament, a. suprascapularis over it.\n - **Deltoid region:** n. axillaris and a. circumflexa humeri posterior around the surgical neck; skin branch n. cutaneus brachii lateralis superior.\n**Tier B:** muscle origins and insertions (table 2); bursa subacromialis; 2:1 scapulohumeral rhythm; scapular anastomosis (a. suprascapularis, a. circumflexa scapulae, a. dorsalis scapulae).\n **Tier C:** anterior-inferior dislocation and axillary nerve risk; the painful arc; shoulder X-ray.\n**Practical lab:**\n - **Palpation:** acromion, spina scapulae, processus coracoideus, clavicle curves. Orient a dry scapula by side.\n - **Movement:** abduct against resistance and feel the deltoid and trapezius.\n - **Dissection manual:**\n   - Remove the skin of the deltoid region, keeping the subcutaneous tissue.\n   - Dissect the cutaneous nerves.\n   - Detach the deltoid and expose n. axillaris and aa. circumflexae humeri.\n   - Detach supraspinatus and show n./a. suprascapularis.\n   - Partially cut infraspinatus.\n   - Find the anastomosis between a. circumflexa scapulae and a. subscapularis.\n**Pin drill:** processus coracoideus, acromion, tuberculum majus/minus, sulcus intertubercularis, collum chirurgicum, labrum glenoidale, lig. coracoacromiale, m. supraspinatus, m. teres minor, n. axillaris.\n **Link-back (Day 1):** classify the shoulder joint by axes, and say what the labrum is made of.\n **Anchor drawing:** the posterior scapular region with both foramina and their contents.\n **Pre-read tonight:** names for Day 3 (a. subclavia, a. axillaris, plexus brachialis).",
            "kind": "theory",
            "ref": "13",
            "id": "gotham-atomic-anat-02-001-topic-13-topic-13-shoulder-girdle-",
            "sourceRefs": [
              "13"
            ]
          },
          {
            "title": "Topic 14 — Topic 14 — Shoulder joint",
            "guide": "### Day 2 | Wed 2 Dec | Shoulder girdle, shoulder, deltoid region\n **Topics:** 13 · 14 · 32 · 36 · 223\n **Opener:** D1 anchors and Tier A.\n\n**Tier A:**\n - **Bones:** clavicle, scapula (spina, acromion, processus coracoideus, cavitas glenoidalis, fossae), proximal humerus (caput, collum anatomicum and chirurgicum, tubercula, sulcus intertubercularis).\n - **Joints:** articulatio acromioclavicularis, articulatio sternoclavicularis with its discus, articulatio humeri.\n - **Ligaments:** lig. coracoclaviculare (conoideum and trapezoideum), lig. coracoacromiale, lig. coracohumerale, ligg. glenohumeralia, labrum glenoidale. The long head of biceps lies inside the capsule.\n - **Muscles:** all 6 proper shoulder muscles (deltoideus, supraspinatus, infraspinatus, teres minor, teres major, subscapularis) plus the girdle muscles. See muscle table 2.\n - **Rotator cuff:** supraspinatus, infraspinatus, teres minor, subscapularis.\n - **Spaces:**\n   - Foramen axillare laterale: teres minor above, teres major below, long head of triceps medially, humerus laterally. It transmits n. axillaris and a. circumflexa humeri posterior.\n   - Foramen axillare mediale: a. circumflexa scapulae.\n   - Incisura scapulae: n. suprascapularis passes under the ligament, a. suprascapularis over it.\n - **Deltoid region:** n. axillaris and a. circumflexa humeri posterior around the surgical neck; skin branch n. cutaneus brachii lateralis superior.\n**Tier B:** muscle origins and insertions (table 2); bursa subacromialis; 2:1 scapulohumeral rhythm; scapular anastomosis (a. suprascapularis, a. circumflexa scapulae, a. dorsalis scapulae).\n **Tier C:** anterior-inferior dislocation and axillary nerve risk; the painful arc; shoulder X-ray.\n**Practical lab:**\n - **Palpation:** acromion, spina scapulae, processus coracoideus, clavicle curves. Orient a dry scapula by side.\n - **Movement:** abduct against resistance and feel the deltoid and trapezius.\n - **Dissection manual:**\n   - Remove the skin of the deltoid region, keeping the subcutaneous tissue.\n   - Dissect the cutaneous nerves.\n   - Detach the deltoid and expose n. axillaris and aa. circumflexae humeri.\n   - Detach supraspinatus and show n./a. suprascapularis.\n   - Partially cut infraspinatus.\n   - Find the anastomosis between a. circumflexa scapulae and a. subscapularis.\n**Pin drill:** processus coracoideus, acromion, tuberculum majus/minus, sulcus intertubercularis, collum chirurgicum, labrum glenoidale, lig. coracoacromiale, m. supraspinatus, m. teres minor, n. axillaris.\n **Link-back (Day 1):** classify the shoulder joint by axes, and say what the labrum is made of.\n **Anchor drawing:** the posterior scapular region with both foramina and their contents.\n **Pre-read tonight:** names for Day 3 (a. subclavia, a. axillaris, plexus brachialis).",
            "kind": "theory",
            "ref": "14",
            "id": "gotham-atomic-anat-02-002-topic-14-topic-14-shoulder-joint",
            "sourceRefs": [
              "14"
            ]
          },
          {
            "title": "Topic 32 — Topic 32 — Muscles of the shoulder girdle",
            "guide": "### Day 2 | Wed 2 Dec | Shoulder girdle, shoulder, deltoid region\n **Topics:** 13 · 14 · 32 · 36 · 223\n **Opener:** D1 anchors and Tier A.\n\n**Tier A:**\n - **Bones:** clavicle, scapula (spina, acromion, processus coracoideus, cavitas glenoidalis, fossae), proximal humerus (caput, collum anatomicum and chirurgicum, tubercula, sulcus intertubercularis).\n - **Joints:** articulatio acromioclavicularis, articulatio sternoclavicularis with its discus, articulatio humeri.\n - **Ligaments:** lig. coracoclaviculare (conoideum and trapezoideum), lig. coracoacromiale, lig. coracohumerale, ligg. glenohumeralia, labrum glenoidale. The long head of biceps lies inside the capsule.\n - **Muscles:** all 6 proper shoulder muscles (deltoideus, supraspinatus, infraspinatus, teres minor, teres major, subscapularis) plus the girdle muscles. See muscle table 2.\n - **Rotator cuff:** supraspinatus, infraspinatus, teres minor, subscapularis.\n - **Spaces:**\n   - Foramen axillare laterale: teres minor above, teres major below, long head of triceps medially, humerus laterally. It transmits n. axillaris and a. circumflexa humeri posterior.\n   - Foramen axillare mediale: a. circumflexa scapulae.\n   - Incisura scapulae: n. suprascapularis passes under the ligament, a. suprascapularis over it.\n - **Deltoid region:** n. axillaris and a. circumflexa humeri posterior around the surgical neck; skin branch n. cutaneus brachii lateralis superior.\n**Tier B:** muscle origins and insertions (table 2); bursa subacromialis; 2:1 scapulohumeral rhythm; scapular anastomosis (a. suprascapularis, a. circumflexa scapulae, a. dorsalis scapulae).\n **Tier C:** anterior-inferior dislocation and axillary nerve risk; the painful arc; shoulder X-ray.\n**Practical lab:**\n - **Palpation:** acromion, spina scapulae, processus coracoideus, clavicle curves. Orient a dry scapula by side.\n - **Movement:** abduct against resistance and feel the deltoid and trapezius.\n - **Dissection manual:**\n   - Remove the skin of the deltoid region, keeping the subcutaneous tissue.\n   - Dissect the cutaneous nerves.\n   - Detach the deltoid and expose n. axillaris and aa. circumflexae humeri.\n   - Detach supraspinatus and show n./a. suprascapularis.\n   - Partially cut infraspinatus.\n   - Find the anastomosis between a. circumflexa scapulae and a. subscapularis.\n**Pin drill:** processus coracoideus, acromion, tuberculum majus/minus, sulcus intertubercularis, collum chirurgicum, labrum glenoidale, lig. coracoacromiale, m. supraspinatus, m. teres minor, n. axillaris.\n **Link-back (Day 1):** classify the shoulder joint by axes, and say what the labrum is made of.\n **Anchor drawing:** the posterior scapular region with both foramina and their contents.\n **Pre-read tonight:** names for Day 3 (a. subclavia, a. axillaris, plexus brachialis).",
            "kind": "theory",
            "ref": "32",
            "id": "gotham-atomic-anat-02-003-topic-32-topic-32-muscles-of-the-s",
            "sourceRefs": [
              "32"
            ]
          },
          {
            "title": "Topic 36 — Topic 36 — Proper muscles of the shoulder girdle",
            "guide": "### Day 2 | Wed 2 Dec | Shoulder girdle, shoulder, deltoid region\n **Topics:** 13 · 14 · 32 · 36 · 223\n **Opener:** D1 anchors and Tier A.\n\n**Tier A:**\n - **Bones:** clavicle, scapula (spina, acromion, processus coracoideus, cavitas glenoidalis, fossae), proximal humerus (caput, collum anatomicum and chirurgicum, tubercula, sulcus intertubercularis).\n - **Joints:** articulatio acromioclavicularis, articulatio sternoclavicularis with its discus, articulatio humeri.\n - **Ligaments:** lig. coracoclaviculare (conoideum and trapezoideum), lig. coracoacromiale, lig. coracohumerale, ligg. glenohumeralia, labrum glenoidale. The long head of biceps lies inside the capsule.\n - **Muscles:** all 6 proper shoulder muscles (deltoideus, supraspinatus, infraspinatus, teres minor, teres major, subscapularis) plus the girdle muscles. See muscle table 2.\n - **Rotator cuff:** supraspinatus, infraspinatus, teres minor, subscapularis.\n - **Spaces:**\n   - Foramen axillare laterale: teres minor above, teres major below, long head of triceps medially, humerus laterally. It transmits n. axillaris and a. circumflexa humeri posterior.\n   - Foramen axillare mediale: a. circumflexa scapulae.\n   - Incisura scapulae: n. suprascapularis passes under the ligament, a. suprascapularis over it.\n - **Deltoid region:** n. axillaris and a. circumflexa humeri posterior around the surgical neck; skin branch n. cutaneus brachii lateralis superior.\n**Tier B:** muscle origins and insertions (table 2); bursa subacromialis; 2:1 scapulohumeral rhythm; scapular anastomosis (a. suprascapularis, a. circumflexa scapulae, a. dorsalis scapulae).\n **Tier C:** anterior-inferior dislocation and axillary nerve risk; the painful arc; shoulder X-ray.\n**Practical lab:**\n - **Palpation:** acromion, spina scapulae, processus coracoideus, clavicle curves. Orient a dry scapula by side.\n - **Movement:** abduct against resistance and feel the deltoid and trapezius.\n - **Dissection manual:**\n   - Remove the skin of the deltoid region, keeping the subcutaneous tissue.\n   - Dissect the cutaneous nerves.\n   - Detach the deltoid and expose n. axillaris and aa. circumflexae humeri.\n   - Detach supraspinatus and show n./a. suprascapularis.\n   - Partially cut infraspinatus.\n   - Find the anastomosis between a. circumflexa scapulae and a. subscapularis.\n**Pin drill:** processus coracoideus, acromion, tuberculum majus/minus, sulcus intertubercularis, collum chirurgicum, labrum glenoidale, lig. coracoacromiale, m. supraspinatus, m. teres minor, n. axillaris.\n **Link-back (Day 1):** classify the shoulder joint by axes, and say what the labrum is made of.\n **Anchor drawing:** the posterior scapular region with both foramina and their contents.\n **Pre-read tonight:** names for Day 3 (a. subclavia, a. axillaris, plexus brachialis).",
            "kind": "theory",
            "ref": "36",
            "id": "gotham-atomic-anat-02-004-topic-36-topic-36-proper-muscles-o",
            "sourceRefs": [
              "36"
            ]
          },
          {
            "title": "Topic 223 — Topic 223 — Regio deltoidea",
            "guide": "### Day 2 | Wed 2 Dec | Shoulder girdle, shoulder, deltoid region\n **Topics:** 13 · 14 · 32 · 36 · 223\n **Opener:** D1 anchors and Tier A.\n\n**Tier A:**\n - **Bones:** clavicle, scapula (spina, acromion, processus coracoideus, cavitas glenoidalis, fossae), proximal humerus (caput, collum anatomicum and chirurgicum, tubercula, sulcus intertubercularis).\n - **Joints:** articulatio acromioclavicularis, articulatio sternoclavicularis with its discus, articulatio humeri.\n - **Ligaments:** lig. coracoclaviculare (conoideum and trapezoideum), lig. coracoacromiale, lig. coracohumerale, ligg. glenohumeralia, labrum glenoidale. The long head of biceps lies inside the capsule.\n - **Muscles:** all 6 proper shoulder muscles (deltoideus, supraspinatus, infraspinatus, teres minor, teres major, subscapularis) plus the girdle muscles. See muscle table 2.\n - **Rotator cuff:** supraspinatus, infraspinatus, teres minor, subscapularis.\n - **Spaces:**\n   - Foramen axillare laterale: teres minor above, teres major below, long head of triceps medially, humerus laterally. It transmits n. axillaris and a. circumflexa humeri posterior.\n   - Foramen axillare mediale: a. circumflexa scapulae.\n   - Incisura scapulae: n. suprascapularis passes under the ligament, a. suprascapularis over it.\n - **Deltoid region:** n. axillaris and a. circumflexa humeri posterior around the surgical neck; skin branch n. cutaneus brachii lateralis superior.\n**Tier B:** muscle origins and insertions (table 2); bursa subacromialis; 2:1 scapulohumeral rhythm; scapular anastomosis (a. suprascapularis, a. circumflexa scapulae, a. dorsalis scapulae).\n **Tier C:** anterior-inferior dislocation and axillary nerve risk; the painful arc; shoulder X-ray.\n**Practical lab:**\n - **Palpation:** acromion, spina scapulae, processus coracoideus, clavicle curves. Orient a dry scapula by side.\n - **Movement:** abduct against resistance and feel the deltoid and trapezius.\n - **Dissection manual:**\n   - Remove the skin of the deltoid region, keeping the subcutaneous tissue.\n   - Dissect the cutaneous nerves.\n   - Detach the deltoid and expose n. axillaris and aa. circumflexae humeri.\n   - Detach supraspinatus and show n./a. suprascapularis.\n   - Partially cut infraspinatus.\n   - Find the anastomosis between a. circumflexa scapulae and a. subscapularis.\n**Pin drill:** processus coracoideus, acromion, tuberculum majus/minus, sulcus intertubercularis, collum chirurgicum, labrum glenoidale, lig. coracoacromiale, m. supraspinatus, m. teres minor, n. axillaris.\n **Link-back (Day 1):** classify the shoulder joint by axes, and say what the labrum is made of.\n **Anchor drawing:** the posterior scapular region with both foramina and their contents.\n **Pre-read tonight:** names for Day 3 (a. subclavia, a. axillaris, plexus brachialis).",
            "kind": "theory",
            "ref": "223",
            "id": "gotham-atomic-anat-02-005-topic-223-topic-223-regio-deltoide",
            "sourceRefs": [
              "223"
            ]
          },
          {
            "title": "Practical — Palpation — acromion",
            "guide": "acromion",
            "kind": "practical",
            "ref": "LAB-2-1",
            "id": "gotham-atomic-anat-02-006-practical-palpation-acromion",
            "sourceRefs": [
              "LAB-2-1"
            ]
          },
          {
            "title": "Practical — Palpation — spina scapulae",
            "guide": "spina scapulae",
            "kind": "practical",
            "ref": "LAB-2-2",
            "id": "gotham-atomic-anat-02-007-practical-palpation-spina-scapulae",
            "sourceRefs": [
              "LAB-2-2"
            ]
          },
          {
            "title": "Practical — Palpation — processus coracoideus",
            "guide": "processus coracoideus",
            "kind": "practical",
            "ref": "LAB-2-3",
            "id": "gotham-atomic-anat-02-008-practical-palpation-processus-cora",
            "sourceRefs": [
              "LAB-2-3"
            ]
          },
          {
            "title": "Practical — Palpation — clavicle curves. Orient a dry scapula by side",
            "guide": "clavicle curves. Orient a dry scapula by side",
            "kind": "practical",
            "ref": "LAB-2-4",
            "id": "gotham-atomic-anat-02-009-practical-palpation-clavicle-curve",
            "sourceRefs": [
              "LAB-2-4"
            ]
          },
          {
            "title": "Practical — Movement",
            "guide": "abduct against resistance and feel the deltoid and trapezius.",
            "kind": "practical",
            "ref": "LAB-2",
            "id": "gotham-atomic-anat-02-010-practical-movement",
            "sourceRefs": [
              "LAB-2"
            ]
          },
          {
            "title": "Practical — Dissection manual — Dissect the cutaneous nerves.",
            "guide": "Dissect the cutaneous nerves.",
            "kind": "practical",
            "ref": "LAB-2-1",
            "id": "gotham-atomic-anat-02-011-practical-dissection-manual-dissec",
            "sourceRefs": [
              "LAB-2-1"
            ]
          },
          {
            "title": "Practical — Dissection manual — Detach the deltoid and expose n. axillaris and aa. circumf",
            "guide": "Detach the deltoid and expose n. axillaris and aa. circumflexae humeri.",
            "kind": "practical",
            "ref": "LAB-2-2",
            "id": "gotham-atomic-anat-02-012-practical-dissection-manual-detach",
            "sourceRefs": [
              "LAB-2-2"
            ]
          },
          {
            "title": "Practical — Dissection manual — Detach supraspinatus and show n./a. suprascapularis.",
            "guide": "Detach supraspinatus and show n./a. suprascapularis.",
            "kind": "practical",
            "ref": "LAB-2-3",
            "id": "gotham-atomic-anat-02-013-practical-dissection-manual-detach",
            "sourceRefs": [
              "LAB-2-3"
            ]
          },
          {
            "title": "Practical — Dissection manual — Partially cut infraspinatus.",
            "guide": "Partially cut infraspinatus.",
            "kind": "practical",
            "ref": "LAB-2-4",
            "id": "gotham-atomic-anat-02-014-practical-dissection-manual-partia",
            "sourceRefs": [
              "LAB-2-4"
            ]
          },
          {
            "title": "Practical — Dissection manual — Find the anastomosis between a. circumflexa scapulae and a",
            "guide": "Find the anastomosis between a. circumflexa scapulae and a. subscapularis.",
            "kind": "practical",
            "ref": "LAB-2-5",
            "id": "gotham-atomic-anat-02-015-practical-dissection-manual-find-t",
            "sourceRefs": [
              "LAB-2-5"
            ]
          },
          {
            "title": "Pin drill — daily numbered structures",
            "guide": "processus coracoideus, acromion, tuberculum majus/minus, sulcus intertubercularis, collum chirurgicum, labrum glenoidale, lig. coracoacromiale, m. supraspinatus, m. teres minor, n. axillaris.\n **Link-back (Day 1):** classify the shoulder joint by axes, and say what the labrum is made of.",
            "kind": "drill",
            "ref": "PIN-D2",
            "sourceRefs": [
              "PIN-D2"
            ],
            "id": "gotham-atomic-anat-02-016-pin-drill-daily-numbered-structure"
          },
          {
            "title": "Anchor drawing — daily anatomical map",
            "guide": "the posterior scapular region with both foramina and their contents.\n **Pre-read tonight:** names for Day 3 (a. subclavia, a. axillaris, plexus brachialis).",
            "kind": "drill",
            "ref": "DRAW-D2",
            "sourceRefs": [
              "DRAW-D2"
            ],
            "id": "gotham-atomic-anat-02-017-anchor-drawing-daily-anatomical-ma"
          }
        ],
        "brief": [
          [
            "Daily method",
            "Closed-book recall, regional diagrams, Latin naming and practical identification."
          ]
        ],
        "replacesRecall": false
      },
      {
        "title": "Subclavian artery, infraclavicular region, axilla, plexus, arm muscles",
        "load": "Standard",
        "tasks": [
          {
            "title": "Topic 99 — Subclavian artery",
            "guide": "### Day 3 | Thu 3 Dec | Subclavian artery, infraclavicular region, axilla, plexus, arm muscles\n **Topics:** 99 · 209 · 210 · 100 · 37\n **Opener:** D2 anchors and Tier A, plus a D1 flash.\n\n**Tier A:**\n - **Subclavian artery** (three parts relative to scalenus anterior):\n   - a. vertebralis, a. thoracica interna\n   - truncus thyrocervicalis (thyroidea inferior, cervicalis ascendens, suprascapularis, transversa colli)\n   - truncus costocervicalis (cervicalis profunda, intercostalis suprema)\n - **Axillary artery** (three parts relative to pectoralis minor):\n   - Part 1: thoracica suprema\n   - Part 2: thoracoacromialis, thoracica lateralis\n   - Part 3: subscapularis (with thoracodorsalis and circumflexa scapulae), circumflexae humeri anterior and posterior\n - **Brachial artery:** continues from the lower border of teres major.\n - **Brachial plexus:**\n   - Roots C5–T1 → trunks (superior, medius, inferior) → divisions → cords.\n   - Lateral cord: n. musculocutaneus, lateral root of the median.\n   - Medial cord: n. ulnaris, medial root of the median, nn. cutanei brachii and antebrachii mediales.\n   - Posterior cord: nn. axillaris and radialis, nn. subscapulares, n. thoracodorsalis.\n   - Supraclavicular branches: n. dorsalis scapulae, n. thoracicus longus, n. suprascapularis, n. subclavius.\n - **Axilla walls:**\n   - Anterior: pectoralis major and minor.\n   - Posterior: subscapularis, teres major, latissimus dorsi.\n   - Medial: serratus anterior.\n   - Lateral: humerus.\n   - Apex: cervicoaxillary canal.\n - **Regio infraclavicularis:** trigonum clavipectorale (nn. pectorales, a. thoracoacromialis, v. cephalica entering).\n - **Arm muscles** (table 3): anterior group (biceps, coracobrachialis, brachialis; n. musculocutaneus), posterior group (triceps, anconeus; n. radialis).\n**Tier B:** exact attachments (table 3); pectoralis major and minor (table 2); fascia brachii and septa intermuscularia.\n **Tier C:** axillary lymph levels (previewed here, formalised on Day 10); Erb and Klumpke palsy.\n**Practical lab:**\n - **Surface projection:** draw the axillary-brachial artery line (clavicle midpoint → medial border of coracobrachialis → midpoint of cubital fossa).\n - **Palpation:** axillary and brachial pulses.\n - **Dissection manual:**\n   - Open the axilla and show its walls and the main neurovascular bundle.\n   - Find the plexus (trunks and cords) and the branches of a. axillaris.\n   - Work on the foramen axillare mediale and laterale.\n   - Show the clavipectoral triangle.\n - **Generation task:** draw the whole plexus from memory.\n**Pin drill:** a. subclavia, truncus thyrocervicalis, a. axillaris, fasciculus lateralis/medialis/posterior, n. musculocutaneus, n. medianus, n. ulnaris, n. radialis, m. coracobrachialis, m. pectoralis minor.\n **Link-back (Day 1):** classify the artery types (elastic vs muscular) along the subclavian and axillary course.\n **Anchor drawing:** the brachial plexus. It is the single highest-yield structure in Part 1.\n **Pre-read tonight:** names for Day 4 (fossa cubitalis, a. profunda brachii, carpal bones).",
            "kind": "theory",
            "ref": "99",
            "id": "gotham-atomic-anat-03-001-topic-99-subclavian-artery",
            "sourceRefs": [
              "99"
            ]
          },
          {
            "title": "Topic 209 — Topic 209 — Regio infraclavicularis",
            "guide": "### Day 3 | Thu 3 Dec | Subclavian artery, infraclavicular region, axilla, plexus, arm muscles\n **Topics:** 99 · 209 · 210 · 100 · 37\n **Opener:** D2 anchors and Tier A, plus a D1 flash.\n\n**Tier A:**\n - **Subclavian artery** (three parts relative to scalenus anterior):\n   - a. vertebralis, a. thoracica interna\n   - truncus thyrocervicalis (thyroidea inferior, cervicalis ascendens, suprascapularis, transversa colli)\n   - truncus costocervicalis (cervicalis profunda, intercostalis suprema)\n - **Axillary artery** (three parts relative to pectoralis minor):\n   - Part 1: thoracica suprema\n   - Part 2: thoracoacromialis, thoracica lateralis\n   - Part 3: subscapularis (with thoracodorsalis and circumflexa scapulae), circumflexae humeri anterior and posterior\n - **Brachial artery:** continues from the lower border of teres major.\n - **Brachial plexus:**\n   - Roots C5–T1 → trunks (superior, medius, inferior) → divisions → cords.\n   - Lateral cord: n. musculocutaneus, lateral root of the median.\n   - Medial cord: n. ulnaris, medial root of the median, nn. cutanei brachii and antebrachii mediales.\n   - Posterior cord: nn. axillaris and radialis, nn. subscapulares, n. thoracodorsalis.\n   - Supraclavicular branches: n. dorsalis scapulae, n. thoracicus longus, n. suprascapularis, n. subclavius.\n - **Axilla walls:**\n   - Anterior: pectoralis major and minor.\n   - Posterior: subscapularis, teres major, latissimus dorsi.\n   - Medial: serratus anterior.\n   - Lateral: humerus.\n   - Apex: cervicoaxillary canal.\n - **Regio infraclavicularis:** trigonum clavipectorale (nn. pectorales, a. thoracoacromialis, v. cephalica entering).\n - **Arm muscles** (table 3): anterior group (biceps, coracobrachialis, brachialis; n. musculocutaneus), posterior group (triceps, anconeus; n. radialis).\n**Tier B:** exact attachments (table 3); pectoralis major and minor (table 2); fascia brachii and septa intermuscularia.\n **Tier C:** axillary lymph levels (previewed here, formalised on Day 10); Erb and Klumpke palsy.\n**Practical lab:**\n - **Surface projection:** draw the axillary-brachial artery line (clavicle midpoint → medial border of coracobrachialis → midpoint of cubital fossa).\n - **Palpation:** axillary and brachial pulses.\n - **Dissection manual:**\n   - Open the axilla and show its walls and the main neurovascular bundle.\n   - Find the plexus (trunks and cords) and the branches of a. axillaris.\n   - Work on the foramen axillare mediale and laterale.\n   - Show the clavipectoral triangle.\n - **Generation task:** draw the whole plexus from memory.\n**Pin drill:** a. subclavia, truncus thyrocervicalis, a. axillaris, fasciculus lateralis/medialis/posterior, n. musculocutaneus, n. medianus, n. ulnaris, n. radialis, m. coracobrachialis, m. pectoralis minor.\n **Link-back (Day 1):** classify the artery types (elastic vs muscular) along the subclavian and axillary course.\n **Anchor drawing:** the brachial plexus. It is the single highest-yield structure in Part 1.\n **Pre-read tonight:** names for Day 4 (fossa cubitalis, a. profunda brachii, carpal bones).",
            "kind": "theory",
            "ref": "209",
            "id": "gotham-atomic-anat-03-002-topic-209-topic-209-regio-infracla",
            "sourceRefs": [
              "209"
            ]
          },
          {
            "title": "Topic 210 — Topic 210 — Regio axillaris",
            "guide": "### Day 3 | Thu 3 Dec | Subclavian artery, infraclavicular region, axilla, plexus, arm muscles\n **Topics:** 99 · 209 · 210 · 100 · 37\n **Opener:** D2 anchors and Tier A, plus a D1 flash.\n\n**Tier A:**\n - **Subclavian artery** (three parts relative to scalenus anterior):\n   - a. vertebralis, a. thoracica interna\n   - truncus thyrocervicalis (thyroidea inferior, cervicalis ascendens, suprascapularis, transversa colli)\n   - truncus costocervicalis (cervicalis profunda, intercostalis suprema)\n - **Axillary artery** (three parts relative to pectoralis minor):\n   - Part 1: thoracica suprema\n   - Part 2: thoracoacromialis, thoracica lateralis\n   - Part 3: subscapularis (with thoracodorsalis and circumflexa scapulae), circumflexae humeri anterior and posterior\n - **Brachial artery:** continues from the lower border of teres major.\n - **Brachial plexus:**\n   - Roots C5–T1 → trunks (superior, medius, inferior) → divisions → cords.\n   - Lateral cord: n. musculocutaneus, lateral root of the median.\n   - Medial cord: n. ulnaris, medial root of the median, nn. cutanei brachii and antebrachii mediales.\n   - Posterior cord: nn. axillaris and radialis, nn. subscapulares, n. thoracodorsalis.\n   - Supraclavicular branches: n. dorsalis scapulae, n. thoracicus longus, n. suprascapularis, n. subclavius.\n - **Axilla walls:**\n   - Anterior: pectoralis major and minor.\n   - Posterior: subscapularis, teres major, latissimus dorsi.\n   - Medial: serratus anterior.\n   - Lateral: humerus.\n   - Apex: cervicoaxillary canal.\n - **Regio infraclavicularis:** trigonum clavipectorale (nn. pectorales, a. thoracoacromialis, v. cephalica entering).\n - **Arm muscles** (table 3): anterior group (biceps, coracobrachialis, brachialis; n. musculocutaneus), posterior group (triceps, anconeus; n. radialis).\n**Tier B:** exact attachments (table 3); pectoralis major and minor (table 2); fascia brachii and septa intermuscularia.\n **Tier C:** axillary lymph levels (previewed here, formalised on Day 10); Erb and Klumpke palsy.\n**Practical lab:**\n - **Surface projection:** draw the axillary-brachial artery line (clavicle midpoint → medial border of coracobrachialis → midpoint of cubital fossa).\n - **Palpation:** axillary and brachial pulses.\n - **Dissection manual:**\n   - Open the axilla and show its walls and the main neurovascular bundle.\n   - Find the plexus (trunks and cords) and the branches of a. axillaris.\n   - Work on the foramen axillare mediale and laterale.\n   - Show the clavipectoral triangle.\n - **Generation task:** draw the whole plexus from memory.\n**Pin drill:** a. subclavia, truncus thyrocervicalis, a. axillaris, fasciculus lateralis/medialis/posterior, n. musculocutaneus, n. medianus, n. ulnaris, n. radialis, m. coracobrachialis, m. pectoralis minor.\n **Link-back (Day 1):** classify the artery types (elastic vs muscular) along the subclavian and axillary course.\n **Anchor drawing:** the brachial plexus. It is the single highest-yield structure in Part 1.\n **Pre-read tonight:** names for Day 4 (fossa cubitalis, a. profunda brachii, carpal bones).",
            "kind": "theory",
            "ref": "210",
            "id": "gotham-atomic-anat-03-003-topic-210-topic-210-regio-axillari",
            "sourceRefs": [
              "210"
            ]
          },
          {
            "title": "Topic 100 — Axillary and brachial arteries",
            "guide": "### Day 3 | Thu 3 Dec | Subclavian artery, infraclavicular region, axilla, plexus, arm muscles\n **Topics:** 99 · 209 · 210 · 100 · 37\n **Opener:** D2 anchors and Tier A, plus a D1 flash.\n\n**Tier A:**\n - **Subclavian artery** (three parts relative to scalenus anterior):\n   - a. vertebralis, a. thoracica interna\n   - truncus thyrocervicalis (thyroidea inferior, cervicalis ascendens, suprascapularis, transversa colli)\n   - truncus costocervicalis (cervicalis profunda, intercostalis suprema)\n - **Axillary artery** (three parts relative to pectoralis minor):\n   - Part 1: thoracica suprema\n   - Part 2: thoracoacromialis, thoracica lateralis\n   - Part 3: subscapularis (with thoracodorsalis and circumflexa scapulae), circumflexae humeri anterior and posterior\n - **Brachial artery:** continues from the lower border of teres major.\n - **Brachial plexus:**\n   - Roots C5–T1 → trunks (superior, medius, inferior) → divisions → cords.\n   - Lateral cord: n. musculocutaneus, lateral root of the median.\n   - Medial cord: n. ulnaris, medial root of the median, nn. cutanei brachii and antebrachii mediales.\n   - Posterior cord: nn. axillaris and radialis, nn. subscapulares, n. thoracodorsalis.\n   - Supraclavicular branches: n. dorsalis scapulae, n. thoracicus longus, n. suprascapularis, n. subclavius.\n - **Axilla walls:**\n   - Anterior: pectoralis major and minor.\n   - Posterior: subscapularis, teres major, latissimus dorsi.\n   - Medial: serratus anterior.\n   - Lateral: humerus.\n   - Apex: cervicoaxillary canal.\n - **Regio infraclavicularis:** trigonum clavipectorale (nn. pectorales, a. thoracoacromialis, v. cephalica entering).\n - **Arm muscles** (table 3): anterior group (biceps, coracobrachialis, brachialis; n. musculocutaneus), posterior group (triceps, anconeus; n. radialis).\n**Tier B:** exact attachments (table 3); pectoralis major and minor (table 2); fascia brachii and septa intermuscularia.\n **Tier C:** axillary lymph levels (previewed here, formalised on Day 10); Erb and Klumpke palsy.\n**Practical lab:**\n - **Surface projection:** draw the axillary-brachial artery line (clavicle midpoint → medial border of coracobrachialis → midpoint of cubital fossa).\n - **Palpation:** axillary and brachial pulses.\n - **Dissection manual:**\n   - Open the axilla and show its walls and the main neurovascular bundle.\n   - Find the plexus (trunks and cords) and the branches of a. axillaris.\n   - Work on the foramen axillare mediale and laterale.\n   - Show the clavipectoral triangle.\n - **Generation task:** draw the whole plexus from memory.\n**Pin drill:** a. subclavia, truncus thyrocervicalis, a. axillaris, fasciculus lateralis/medialis/posterior, n. musculocutaneus, n. medianus, n. ulnaris, n. radialis, m. coracobrachialis, m. pectoralis minor.\n **Link-back (Day 1):** classify the artery types (elastic vs muscular) along the subclavian and axillary course.\n **Anchor drawing:** the brachial plexus. It is the single highest-yield structure in Part 1.\n **Pre-read tonight:** names for Day 4 (fossa cubitalis, a. profunda brachii, carpal bones).",
            "kind": "theory",
            "ref": "100",
            "id": "gotham-atomic-anat-03-004-topic-100-axillary-and-brachial-ar",
            "sourceRefs": [
              "100"
            ]
          },
          {
            "title": "Topic 37 — Topic 37 — Muscles of the arm",
            "guide": "### Day 3 | Thu 3 Dec | Subclavian artery, infraclavicular region, axilla, plexus, arm muscles\n **Topics:** 99 · 209 · 210 · 100 · 37\n **Opener:** D2 anchors and Tier A, plus a D1 flash.\n\n**Tier A:**\n - **Subclavian artery** (three parts relative to scalenus anterior):\n   - a. vertebralis, a. thoracica interna\n   - truncus thyrocervicalis (thyroidea inferior, cervicalis ascendens, suprascapularis, transversa colli)\n   - truncus costocervicalis (cervicalis profunda, intercostalis suprema)\n - **Axillary artery** (three parts relative to pectoralis minor):\n   - Part 1: thoracica suprema\n   - Part 2: thoracoacromialis, thoracica lateralis\n   - Part 3: subscapularis (with thoracodorsalis and circumflexa scapulae), circumflexae humeri anterior and posterior\n - **Brachial artery:** continues from the lower border of teres major.\n - **Brachial plexus:**\n   - Roots C5–T1 → trunks (superior, medius, inferior) → divisions → cords.\n   - Lateral cord: n. musculocutaneus, lateral root of the median.\n   - Medial cord: n. ulnaris, medial root of the median, nn. cutanei brachii and antebrachii mediales.\n   - Posterior cord: nn. axillaris and radialis, nn. subscapulares, n. thoracodorsalis.\n   - Supraclavicular branches: n. dorsalis scapulae, n. thoracicus longus, n. suprascapularis, n. subclavius.\n - **Axilla walls:**\n   - Anterior: pectoralis major and minor.\n   - Posterior: subscapularis, teres major, latissimus dorsi.\n   - Medial: serratus anterior.\n   - Lateral: humerus.\n   - Apex: cervicoaxillary canal.\n - **Regio infraclavicularis:** trigonum clavipectorale (nn. pectorales, a. thoracoacromialis, v. cephalica entering).\n - **Arm muscles** (table 3): anterior group (biceps, coracobrachialis, brachialis; n. musculocutaneus), posterior group (triceps, anconeus; n. radialis).\n**Tier B:** exact attachments (table 3); pectoralis major and minor (table 2); fascia brachii and septa intermuscularia.\n **Tier C:** axillary lymph levels (previewed here, formalised on Day 10); Erb and Klumpke palsy.\n**Practical lab:**\n - **Surface projection:** draw the axillary-brachial artery line (clavicle midpoint → medial border of coracobrachialis → midpoint of cubital fossa).\n - **Palpation:** axillary and brachial pulses.\n - **Dissection manual:**\n   - Open the axilla and show its walls and the main neurovascular bundle.\n   - Find the plexus (trunks and cords) and the branches of a. axillaris.\n   - Work on the foramen axillare mediale and laterale.\n   - Show the clavipectoral triangle.\n - **Generation task:** draw the whole plexus from memory.\n**Pin drill:** a. subclavia, truncus thyrocervicalis, a. axillaris, fasciculus lateralis/medialis/posterior, n. musculocutaneus, n. medianus, n. ulnaris, n. radialis, m. coracobrachialis, m. pectoralis minor.\n **Link-back (Day 1):** classify the artery types (elastic vs muscular) along the subclavian and axillary course.\n **Anchor drawing:** the brachial plexus. It is the single highest-yield structure in Part 1.\n **Pre-read tonight:** names for Day 4 (fossa cubitalis, a. profunda brachii, carpal bones).",
            "kind": "theory",
            "ref": "37",
            "id": "gotham-atomic-anat-03-005-topic-37-topic-37-muscles-of-the-a",
            "sourceRefs": [
              "37"
            ]
          },
          {
            "title": "Practical — Surface projection",
            "guide": "draw the axillary-brachial artery line (clavicle midpoint → medial border of coracobrachialis → midpoint of cubital fossa).",
            "kind": "practical",
            "ref": "LAB-3",
            "id": "gotham-atomic-anat-03-006-practical-surface-projection",
            "sourceRefs": [
              "LAB-3"
            ]
          },
          {
            "title": "Practical — Palpation",
            "guide": "axillary and brachial pulses.",
            "kind": "practical",
            "ref": "LAB-3",
            "id": "gotham-atomic-anat-03-007-practical-palpation",
            "sourceRefs": [
              "LAB-3"
            ]
          },
          {
            "title": "Practical — Dissection manual — Find the plexus (trunks and cords) and the branches of a. ",
            "guide": "Find the plexus (trunks and cords) and the branches of a. axillaris.",
            "kind": "practical",
            "ref": "LAB-3-1",
            "id": "gotham-atomic-anat-03-008-practical-dissection-manual-find-t",
            "sourceRefs": [
              "LAB-3-1"
            ]
          },
          {
            "title": "Practical — Dissection manual — Work on the foramen axillare mediale and laterale.",
            "guide": "Work on the foramen axillare mediale and laterale.",
            "kind": "practical",
            "ref": "LAB-3-2",
            "id": "gotham-atomic-anat-03-009-practical-dissection-manual-work-o",
            "sourceRefs": [
              "LAB-3-2"
            ]
          },
          {
            "title": "Practical — Dissection manual — Show the clavipectoral triangle.",
            "guide": "Show the clavipectoral triangle.",
            "kind": "practical",
            "ref": "LAB-3-3",
            "id": "gotham-atomic-anat-03-010-practical-dissection-manual-show-t",
            "sourceRefs": [
              "LAB-3-3"
            ]
          },
          {
            "title": "Practical — Generation task",
            "guide": "draw the whole plexus from memory.",
            "kind": "practical",
            "ref": "LAB-3",
            "id": "gotham-atomic-anat-03-011-practical-generation-task",
            "sourceRefs": [
              "LAB-3"
            ]
          },
          {
            "title": "Pin drill — daily numbered structures",
            "guide": "a. subclavia, truncus thyrocervicalis, a. axillaris, fasciculus lateralis/medialis/posterior, n. musculocutaneus, n. medianus, n. ulnaris, n. radialis, m. coracobrachialis, m. pectoralis minor.\n **Link-back (Day 1):** classify the artery types (elastic vs muscular) along the subclavian and axillary course.",
            "kind": "drill",
            "ref": "PIN-D3",
            "sourceRefs": [
              "PIN-D3"
            ],
            "id": "gotham-atomic-anat-03-012-pin-drill-daily-numbered-structure"
          },
          {
            "title": "Anchor drawing — daily anatomical map",
            "guide": "the brachial plexus. It is the single highest-yield structure in Part 1.\n **Pre-read tonight:** names for Day 4 (fossa cubitalis, a. profunda brachii, carpal bones).",
            "kind": "drill",
            "ref": "DRAW-D3",
            "sourceRefs": [
              "DRAW-D3"
            ],
            "id": "gotham-atomic-anat-03-013-anchor-drawing-daily-anatomical-ma"
          }
        ],
        "brief": [
          [
            "Daily method",
            "Closed-book recall, regional diagrams, Latin naming and practical identification."
          ]
        ],
        "replacesRecall": false
      },
      {
        "title": "Arm regions, elbow, wrist joints, radial and ulnar arteries",
        "load": "Standard",
        "tasks": [
          {
            "title": "Topic 224 — Topic 224 — Regio brachii anterior",
            "guide": "### Day 4 | Fri 4 Dec | Arm regions, elbow, wrist joints, radial and ulnar arteries\n **Topics:** 224 · 225 · 15 · 226 · 101 · 16\n **Opener:** D3 + D1 anchors and Tier A.\n\n**Tier A:**\n - **Anterior brachial region:**\n   - Bundle in the medial bicipital groove: a. brachialis, v. brachiales, n. medianus. n. ulnaris leaves to the posterior side in the lower arm.\n   - n. musculocutaneus lies between biceps and brachialis.\n   - Hiatus basilicus is where v. basilica pierces the fascia (between the middle and distal third).\n   - Collateral arteries: a. collateralis ulnaris superior and inferior.\n - **Posterior brachial region:**\n   - n. radialis and a. profunda brachii in the canalis humeromuscularis (sulcus nervi radialis, between the lateral and medial heads of triceps).\n   - Branches: a. collateralis media and radialis.\n - **Elbow joint** (articulatio cubiti, compound):\n   - Humeroulnar (hinge), humeroradial (limited ball-and-socket), proximal radioulnar (pivot).\n   - Ligaments: lig. collaterale ulnare and radiale, lig. anulare radii.\n   - Movements: flexion/extension and pronation/supination.\n - **Forearm bone connections:** membrana interossea, articulatio radioulnaris distalis with discus articularis.\n - **Regio cubiti anterior (fossa cubitalis):**\n   - Borders: m. pronator teres (medial), m. brachioradialis (lateral), line between the epicondyles (above).\n   - Contents lateral to medial: biceps tendon, a. brachialis (dividing into radial and ulnar), n. medianus.\n   - Superficial: v. mediana cubiti, lacertus fibrosus.\n   - Three patterns of cephalic-basilic connection.\n - **Regio cubiti posterior:** olecranon, n. ulnaris in the sulcus nervi ulnaris, rete articulare cubiti.\n - **Radial artery:** a. recurrens radialis, r. carpalis palmaris, r. palmaris superficialis, a. princeps pollicis.\n - **Ulnar artery:** a. recurrens ulnaris, a. interossea communis (anterior, posterior and recurrent branches), r. carpalis, r. palmaris profundus.\n - **Wrist joints (articulatio radiocarpalis and mediocarpalis):**\n   - The eight carpal bones: scaphoideum, lunatum, triquetrum, pisiforme (proximal row); trapezium, trapezoideum, capitatum, hamatum (distal row).\n   - Radiocarpal: radius and discus articularis vs scaphoid, lunate, triquetrum (ellipsoid). Movements: flexion/extension and radial/ulnar deviation.\n**Tier B:** ligaments of the wrist (collateral, palmar and dorsal radiocarpal); carrying angle; elbow arterial network.\n **Tier C:** scaphoid fracture and its blood supply (distal to proximal); supracondylar fracture and radial nerve palsy; Hueter line and triangle.\n**Practical lab:**\n - **Palpation:** epicondyles and olecranon (equilateral triangle in flexion, straight line in extension), biceps tendon, brachial pulse, n. ulnaris behind the medial epicondyle, scaphoid in the fovea radialis.\n - **Dissection manual:**\n   - Show fascia brachii and septa intermuscularia.\n   - Dissect n. musculocutaneus, n. ulnaris, a. brachialis and its branches, a. profunda brachii, aa. collaterales ulnares superior and inferior.\n   - Cut the lateral head of triceps to expose the canalis humeromuscularis and the radial nerve branches.\n   - Dissect v. cephalica, v. basilica, v. mediana cubiti and the cutaneous nerves.\n   - Look at the muscles, vessels and nerves of the cubital fossa.\n - **Cross-section:** draw the mid-arm cross-section.\n - **Bone lab:** articulate the carpal bones and recite them in order.\n**Pin drill:** epicondylus medialis/lateralis humeri, olecranon, trochlea humeri, capitulum humeri, caput radii, lig. anulare radii, fossa cubitalis, v. mediana cubiti, a. profunda brachii, n. radialis, os scaphoideum, os lunatum.\n **Link-back (Day 1):** classify each elbow articulation by type and axes, and the radiocarpal joint by shape.\n **Anchor drawing:** the cubital fossa (borders and contents), and the arm cross-section.\n **Pre-read tonight (20 minutes, because tomorrow is heavy):** names of the forearm muscles on an atlas plate and the palmar arches.",
            "kind": "theory",
            "ref": "224",
            "id": "gotham-atomic-anat-04-001-topic-224-topic-224-regio-brachii-",
            "sourceRefs": [
              "224"
            ]
          },
          {
            "title": "Topic 225 — Topic 225 — Regio brachii posterior",
            "guide": "### Day 4 | Fri 4 Dec | Arm regions, elbow, wrist joints, radial and ulnar arteries\n **Topics:** 224 · 225 · 15 · 226 · 101 · 16\n **Opener:** D3 + D1 anchors and Tier A.\n\n**Tier A:**\n - **Anterior brachial region:**\n   - Bundle in the medial bicipital groove: a. brachialis, v. brachiales, n. medianus. n. ulnaris leaves to the posterior side in the lower arm.\n   - n. musculocutaneus lies between biceps and brachialis.\n   - Hiatus basilicus is where v. basilica pierces the fascia (between the middle and distal third).\n   - Collateral arteries: a. collateralis ulnaris superior and inferior.\n - **Posterior brachial region:**\n   - n. radialis and a. profunda brachii in the canalis humeromuscularis (sulcus nervi radialis, between the lateral and medial heads of triceps).\n   - Branches: a. collateralis media and radialis.\n - **Elbow joint** (articulatio cubiti, compound):\n   - Humeroulnar (hinge), humeroradial (limited ball-and-socket), proximal radioulnar (pivot).\n   - Ligaments: lig. collaterale ulnare and radiale, lig. anulare radii.\n   - Movements: flexion/extension and pronation/supination.\n - **Forearm bone connections:** membrana interossea, articulatio radioulnaris distalis with discus articularis.\n - **Regio cubiti anterior (fossa cubitalis):**\n   - Borders: m. pronator teres (medial), m. brachioradialis (lateral), line between the epicondyles (above).\n   - Contents lateral to medial: biceps tendon, a. brachialis (dividing into radial and ulnar), n. medianus.\n   - Superficial: v. mediana cubiti, lacertus fibrosus.\n   - Three patterns of cephalic-basilic connection.\n - **Regio cubiti posterior:** olecranon, n. ulnaris in the sulcus nervi ulnaris, rete articulare cubiti.\n - **Radial artery:** a. recurrens radialis, r. carpalis palmaris, r. palmaris superficialis, a. princeps pollicis.\n - **Ulnar artery:** a. recurrens ulnaris, a. interossea communis (anterior, posterior and recurrent branches), r. carpalis, r. palmaris profundus.\n - **Wrist joints (articulatio radiocarpalis and mediocarpalis):**\n   - The eight carpal bones: scaphoideum, lunatum, triquetrum, pisiforme (proximal row); trapezium, trapezoideum, capitatum, hamatum (distal row).\n   - Radiocarpal: radius and discus articularis vs scaphoid, lunate, triquetrum (ellipsoid). Movements: flexion/extension and radial/ulnar deviation.\n**Tier B:** ligaments of the wrist (collateral, palmar and dorsal radiocarpal); carrying angle; elbow arterial network.\n **Tier C:** scaphoid fracture and its blood supply (distal to proximal); supracondylar fracture and radial nerve palsy; Hueter line and triangle.\n**Practical lab:**\n - **Palpation:** epicondyles and olecranon (equilateral triangle in flexion, straight line in extension), biceps tendon, brachial pulse, n. ulnaris behind the medial epicondyle, scaphoid in the fovea radialis.\n - **Dissection manual:**\n   - Show fascia brachii and septa intermuscularia.\n   - Dissect n. musculocutaneus, n. ulnaris, a. brachialis and its branches, a. profunda brachii, aa. collaterales ulnares superior and inferior.\n   - Cut the lateral head of triceps to expose the canalis humeromuscularis and the radial nerve branches.\n   - Dissect v. cephalica, v. basilica, v. mediana cubiti and the cutaneous nerves.\n   - Look at the muscles, vessels and nerves of the cubital fossa.\n - **Cross-section:** draw the mid-arm cross-section.\n - **Bone lab:** articulate the carpal bones and recite them in order.\n**Pin drill:** epicondylus medialis/lateralis humeri, olecranon, trochlea humeri, capitulum humeri, caput radii, lig. anulare radii, fossa cubitalis, v. mediana cubiti, a. profunda brachii, n. radialis, os scaphoideum, os lunatum.\n **Link-back (Day 1):** classify each elbow articulation by type and axes, and the radiocarpal joint by shape.\n **Anchor drawing:** the cubital fossa (borders and contents), and the arm cross-section.\n **Pre-read tonight (20 minutes, because tomorrow is heavy):** names of the forearm muscles on an atlas plate and the palmar arches.",
            "kind": "theory",
            "ref": "225",
            "id": "gotham-atomic-anat-04-002-topic-225-topic-225-regio-brachii-",
            "sourceRefs": [
              "225"
            ]
          },
          {
            "title": "Topic 15 — Topic 15 — Elbow joint and forearm connections",
            "guide": "### Day 4 | Fri 4 Dec | Arm regions, elbow, wrist joints, radial and ulnar arteries\n **Topics:** 224 · 225 · 15 · 226 · 101 · 16\n **Opener:** D3 + D1 anchors and Tier A.\n\n**Tier A:**\n - **Anterior brachial region:**\n   - Bundle in the medial bicipital groove: a. brachialis, v. brachiales, n. medianus. n. ulnaris leaves to the posterior side in the lower arm.\n   - n. musculocutaneus lies between biceps and brachialis.\n   - Hiatus basilicus is where v. basilica pierces the fascia (between the middle and distal third).\n   - Collateral arteries: a. collateralis ulnaris superior and inferior.\n - **Posterior brachial region:**\n   - n. radialis and a. profunda brachii in the canalis humeromuscularis (sulcus nervi radialis, between the lateral and medial heads of triceps).\n   - Branches: a. collateralis media and radialis.\n - **Elbow joint** (articulatio cubiti, compound):\n   - Humeroulnar (hinge), humeroradial (limited ball-and-socket), proximal radioulnar (pivot).\n   - Ligaments: lig. collaterale ulnare and radiale, lig. anulare radii.\n   - Movements: flexion/extension and pronation/supination.\n - **Forearm bone connections:** membrana interossea, articulatio radioulnaris distalis with discus articularis.\n - **Regio cubiti anterior (fossa cubitalis):**\n   - Borders: m. pronator teres (medial), m. brachioradialis (lateral), line between the epicondyles (above).\n   - Contents lateral to medial: biceps tendon, a. brachialis (dividing into radial and ulnar), n. medianus.\n   - Superficial: v. mediana cubiti, lacertus fibrosus.\n   - Three patterns of cephalic-basilic connection.\n - **Regio cubiti posterior:** olecranon, n. ulnaris in the sulcus nervi ulnaris, rete articulare cubiti.\n - **Radial artery:** a. recurrens radialis, r. carpalis palmaris, r. palmaris superficialis, a. princeps pollicis.\n - **Ulnar artery:** a. recurrens ulnaris, a. interossea communis (anterior, posterior and recurrent branches), r. carpalis, r. palmaris profundus.\n - **Wrist joints (articulatio radiocarpalis and mediocarpalis):**\n   - The eight carpal bones: scaphoideum, lunatum, triquetrum, pisiforme (proximal row); trapezium, trapezoideum, capitatum, hamatum (distal row).\n   - Radiocarpal: radius and discus articularis vs scaphoid, lunate, triquetrum (ellipsoid). Movements: flexion/extension and radial/ulnar deviation.\n**Tier B:** ligaments of the wrist (collateral, palmar and dorsal radiocarpal); carrying angle; elbow arterial network.\n **Tier C:** scaphoid fracture and its blood supply (distal to proximal); supracondylar fracture and radial nerve palsy; Hueter line and triangle.\n**Practical lab:**\n - **Palpation:** epicondyles and olecranon (equilateral triangle in flexion, straight line in extension), biceps tendon, brachial pulse, n. ulnaris behind the medial epicondyle, scaphoid in the fovea radialis.\n - **Dissection manual:**\n   - Show fascia brachii and septa intermuscularia.\n   - Dissect n. musculocutaneus, n. ulnaris, a. brachialis and its branches, a. profunda brachii, aa. collaterales ulnares superior and inferior.\n   - Cut the lateral head of triceps to expose the canalis humeromuscularis and the radial nerve branches.\n   - Dissect v. cephalica, v. basilica, v. mediana cubiti and the cutaneous nerves.\n   - Look at the muscles, vessels and nerves of the cubital fossa.\n - **Cross-section:** draw the mid-arm cross-section.\n - **Bone lab:** articulate the carpal bones and recite them in order.\n**Pin drill:** epicondylus medialis/lateralis humeri, olecranon, trochlea humeri, capitulum humeri, caput radii, lig. anulare radii, fossa cubitalis, v. mediana cubiti, a. profunda brachii, n. radialis, os scaphoideum, os lunatum.\n **Link-back (Day 1):** classify each elbow articulation by type and axes, and the radiocarpal joint by shape.\n **Anchor drawing:** the cubital fossa (borders and contents), and the arm cross-section.\n **Pre-read tonight (20 minutes, because tomorrow is heavy):** names of the forearm muscles on an atlas plate and the palmar arches.",
            "kind": "theory",
            "ref": "15",
            "id": "gotham-atomic-anat-04-003-topic-15-topic-15-elbow-joint-and-",
            "sourceRefs": [
              "15"
            ]
          },
          {
            "title": "Topic 226 — Topic 226 — Regio cubiti",
            "guide": "### Day 4 | Fri 4 Dec | Arm regions, elbow, wrist joints, radial and ulnar arteries\n **Topics:** 224 · 225 · 15 · 226 · 101 · 16\n **Opener:** D3 + D1 anchors and Tier A.\n\n**Tier A:**\n - **Anterior brachial region:**\n   - Bundle in the medial bicipital groove: a. brachialis, v. brachiales, n. medianus. n. ulnaris leaves to the posterior side in the lower arm.\n   - n. musculocutaneus lies between biceps and brachialis.\n   - Hiatus basilicus is where v. basilica pierces the fascia (between the middle and distal third).\n   - Collateral arteries: a. collateralis ulnaris superior and inferior.\n - **Posterior brachial region:**\n   - n. radialis and a. profunda brachii in the canalis humeromuscularis (sulcus nervi radialis, between the lateral and medial heads of triceps).\n   - Branches: a. collateralis media and radialis.\n - **Elbow joint** (articulatio cubiti, compound):\n   - Humeroulnar (hinge), humeroradial (limited ball-and-socket), proximal radioulnar (pivot).\n   - Ligaments: lig. collaterale ulnare and radiale, lig. anulare radii.\n   - Movements: flexion/extension and pronation/supination.\n - **Forearm bone connections:** membrana interossea, articulatio radioulnaris distalis with discus articularis.\n - **Regio cubiti anterior (fossa cubitalis):**\n   - Borders: m. pronator teres (medial), m. brachioradialis (lateral), line between the epicondyles (above).\n   - Contents lateral to medial: biceps tendon, a. brachialis (dividing into radial and ulnar), n. medianus.\n   - Superficial: v. mediana cubiti, lacertus fibrosus.\n   - Three patterns of cephalic-basilic connection.\n - **Regio cubiti posterior:** olecranon, n. ulnaris in the sulcus nervi ulnaris, rete articulare cubiti.\n - **Radial artery:** a. recurrens radialis, r. carpalis palmaris, r. palmaris superficialis, a. princeps pollicis.\n - **Ulnar artery:** a. recurrens ulnaris, a. interossea communis (anterior, posterior and recurrent branches), r. carpalis, r. palmaris profundus.\n - **Wrist joints (articulatio radiocarpalis and mediocarpalis):**\n   - The eight carpal bones: scaphoideum, lunatum, triquetrum, pisiforme (proximal row); trapezium, trapezoideum, capitatum, hamatum (distal row).\n   - Radiocarpal: radius and discus articularis vs scaphoid, lunate, triquetrum (ellipsoid). Movements: flexion/extension and radial/ulnar deviation.\n**Tier B:** ligaments of the wrist (collateral, palmar and dorsal radiocarpal); carrying angle; elbow arterial network.\n **Tier C:** scaphoid fracture and its blood supply (distal to proximal); supracondylar fracture and radial nerve palsy; Hueter line and triangle.\n**Practical lab:**\n - **Palpation:** epicondyles and olecranon (equilateral triangle in flexion, straight line in extension), biceps tendon, brachial pulse, n. ulnaris behind the medial epicondyle, scaphoid in the fovea radialis.\n - **Dissection manual:**\n   - Show fascia brachii and septa intermuscularia.\n   - Dissect n. musculocutaneus, n. ulnaris, a. brachialis and its branches, a. profunda brachii, aa. collaterales ulnares superior and inferior.\n   - Cut the lateral head of triceps to expose the canalis humeromuscularis and the radial nerve branches.\n   - Dissect v. cephalica, v. basilica, v. mediana cubiti and the cutaneous nerves.\n   - Look at the muscles, vessels and nerves of the cubital fossa.\n - **Cross-section:** draw the mid-arm cross-section.\n - **Bone lab:** articulate the carpal bones and recite them in order.\n**Pin drill:** epicondylus medialis/lateralis humeri, olecranon, trochlea humeri, capitulum humeri, caput radii, lig. anulare radii, fossa cubitalis, v. mediana cubiti, a. profunda brachii, n. radialis, os scaphoideum, os lunatum.\n **Link-back (Day 1):** classify each elbow articulation by type and axes, and the radiocarpal joint by shape.\n **Anchor drawing:** the cubital fossa (borders and contents), and the arm cross-section.\n **Pre-read tonight (20 minutes, because tomorrow is heavy):** names of the forearm muscles on an atlas plate and the palmar arches.",
            "kind": "theory",
            "ref": "226",
            "id": "gotham-atomic-anat-04-004-topic-226-topic-226-regio-cubiti",
            "sourceRefs": [
              "226"
            ]
          },
          {
            "title": "Topic 101 — Topic 101 — Radial and ulnar arteries",
            "guide": "### Day 4 | Fri 4 Dec | Arm regions, elbow, wrist joints, radial and ulnar arteries\n **Topics:** 224 · 225 · 15 · 226 · 101 · 16\n **Opener:** D3 + D1 anchors and Tier A.\n\n**Tier A:**\n - **Anterior brachial region:**\n   - Bundle in the medial bicipital groove: a. brachialis, v. brachiales, n. medianus. n. ulnaris leaves to the posterior side in the lower arm.\n   - n. musculocutaneus lies between biceps and brachialis.\n   - Hiatus basilicus is where v. basilica pierces the fascia (between the middle and distal third).\n   - Collateral arteries: a. collateralis ulnaris superior and inferior.\n - **Posterior brachial region:**\n   - n. radialis and a. profunda brachii in the canalis humeromuscularis (sulcus nervi radialis, between the lateral and medial heads of triceps).\n   - Branches: a. collateralis media and radialis.\n - **Elbow joint** (articulatio cubiti, compound):\n   - Humeroulnar (hinge), humeroradial (limited ball-and-socket), proximal radioulnar (pivot).\n   - Ligaments: lig. collaterale ulnare and radiale, lig. anulare radii.\n   - Movements: flexion/extension and pronation/supination.\n - **Forearm bone connections:** membrana interossea, articulatio radioulnaris distalis with discus articularis.\n - **Regio cubiti anterior (fossa cubitalis):**\n   - Borders: m. pronator teres (medial), m. brachioradialis (lateral), line between the epicondyles (above).\n   - Contents lateral to medial: biceps tendon, a. brachialis (dividing into radial and ulnar), n. medianus.\n   - Superficial: v. mediana cubiti, lacertus fibrosus.\n   - Three patterns of cephalic-basilic connection.\n - **Regio cubiti posterior:** olecranon, n. ulnaris in the sulcus nervi ulnaris, rete articulare cubiti.\n - **Radial artery:** a. recurrens radialis, r. carpalis palmaris, r. palmaris superficialis, a. princeps pollicis.\n - **Ulnar artery:** a. recurrens ulnaris, a. interossea communis (anterior, posterior and recurrent branches), r. carpalis, r. palmaris profundus.\n - **Wrist joints (articulatio radiocarpalis and mediocarpalis):**\n   - The eight carpal bones: scaphoideum, lunatum, triquetrum, pisiforme (proximal row); trapezium, trapezoideum, capitatum, hamatum (distal row).\n   - Radiocarpal: radius and discus articularis vs scaphoid, lunate, triquetrum (ellipsoid). Movements: flexion/extension and radial/ulnar deviation.\n**Tier B:** ligaments of the wrist (collateral, palmar and dorsal radiocarpal); carrying angle; elbow arterial network.\n **Tier C:** scaphoid fracture and its blood supply (distal to proximal); supracondylar fracture and radial nerve palsy; Hueter line and triangle.\n**Practical lab:**\n - **Palpation:** epicondyles and olecranon (equilateral triangle in flexion, straight line in extension), biceps tendon, brachial pulse, n. ulnaris behind the medial epicondyle, scaphoid in the fovea radialis.\n - **Dissection manual:**\n   - Show fascia brachii and septa intermuscularia.\n   - Dissect n. musculocutaneus, n. ulnaris, a. brachialis and its branches, a. profunda brachii, aa. collaterales ulnares superior and inferior.\n   - Cut the lateral head of triceps to expose the canalis humeromuscularis and the radial nerve branches.\n   - Dissect v. cephalica, v. basilica, v. mediana cubiti and the cutaneous nerves.\n   - Look at the muscles, vessels and nerves of the cubital fossa.\n - **Cross-section:** draw the mid-arm cross-section.\n - **Bone lab:** articulate the carpal bones and recite them in order.\n**Pin drill:** epicondylus medialis/lateralis humeri, olecranon, trochlea humeri, capitulum humeri, caput radii, lig. anulare radii, fossa cubitalis, v. mediana cubiti, a. profunda brachii, n. radialis, os scaphoideum, os lunatum.\n **Link-back (Day 1):** classify each elbow articulation by type and axes, and the radiocarpal joint by shape.\n **Anchor drawing:** the cubital fossa (borders and contents), and the arm cross-section.\n **Pre-read tonight (20 minutes, because tomorrow is heavy):** names of the forearm muscles on an atlas plate and the palmar arches.",
            "kind": "theory",
            "ref": "101",
            "id": "gotham-atomic-anat-04-005-topic-101-topic-101-radial-and-uln",
            "sourceRefs": [
              "101"
            ]
          },
          {
            "title": "Topic 16 — Topic 16 — Wrist joints",
            "guide": "### Day 4 | Fri 4 Dec | Arm regions, elbow, wrist joints, radial and ulnar arteries\n **Topics:** 224 · 225 · 15 · 226 · 101 · 16\n **Opener:** D3 + D1 anchors and Tier A.\n\n**Tier A:**\n - **Anterior brachial region:**\n   - Bundle in the medial bicipital groove: a. brachialis, v. brachiales, n. medianus. n. ulnaris leaves to the posterior side in the lower arm.\n   - n. musculocutaneus lies between biceps and brachialis.\n   - Hiatus basilicus is where v. basilica pierces the fascia (between the middle and distal third).\n   - Collateral arteries: a. collateralis ulnaris superior and inferior.\n - **Posterior brachial region:**\n   - n. radialis and a. profunda brachii in the canalis humeromuscularis (sulcus nervi radialis, between the lateral and medial heads of triceps).\n   - Branches: a. collateralis media and radialis.\n - **Elbow joint** (articulatio cubiti, compound):\n   - Humeroulnar (hinge), humeroradial (limited ball-and-socket), proximal radioulnar (pivot).\n   - Ligaments: lig. collaterale ulnare and radiale, lig. anulare radii.\n   - Movements: flexion/extension and pronation/supination.\n - **Forearm bone connections:** membrana interossea, articulatio radioulnaris distalis with discus articularis.\n - **Regio cubiti anterior (fossa cubitalis):**\n   - Borders: m. pronator teres (medial), m. brachioradialis (lateral), line between the epicondyles (above).\n   - Contents lateral to medial: biceps tendon, a. brachialis (dividing into radial and ulnar), n. medianus.\n   - Superficial: v. mediana cubiti, lacertus fibrosus.\n   - Three patterns of cephalic-basilic connection.\n - **Regio cubiti posterior:** olecranon, n. ulnaris in the sulcus nervi ulnaris, rete articulare cubiti.\n - **Radial artery:** a. recurrens radialis, r. carpalis palmaris, r. palmaris superficialis, a. princeps pollicis.\n - **Ulnar artery:** a. recurrens ulnaris, a. interossea communis (anterior, posterior and recurrent branches), r. carpalis, r. palmaris profundus.\n - **Wrist joints (articulatio radiocarpalis and mediocarpalis):**\n   - The eight carpal bones: scaphoideum, lunatum, triquetrum, pisiforme (proximal row); trapezium, trapezoideum, capitatum, hamatum (distal row).\n   - Radiocarpal: radius and discus articularis vs scaphoid, lunate, triquetrum (ellipsoid). Movements: flexion/extension and radial/ulnar deviation.\n**Tier B:** ligaments of the wrist (collateral, palmar and dorsal radiocarpal); carrying angle; elbow arterial network.\n **Tier C:** scaphoid fracture and its blood supply (distal to proximal); supracondylar fracture and radial nerve palsy; Hueter line and triangle.\n**Practical lab:**\n - **Palpation:** epicondyles and olecranon (equilateral triangle in flexion, straight line in extension), biceps tendon, brachial pulse, n. ulnaris behind the medial epicondyle, scaphoid in the fovea radialis.\n - **Dissection manual:**\n   - Show fascia brachii and septa intermuscularia.\n   - Dissect n. musculocutaneus, n. ulnaris, a. brachialis and its branches, a. profunda brachii, aa. collaterales ulnares superior and inferior.\n   - Cut the lateral head of triceps to expose the canalis humeromuscularis and the radial nerve branches.\n   - Dissect v. cephalica, v. basilica, v. mediana cubiti and the cutaneous nerves.\n   - Look at the muscles, vessels and nerves of the cubital fossa.\n - **Cross-section:** draw the mid-arm cross-section.\n - **Bone lab:** articulate the carpal bones and recite them in order.\n**Pin drill:** epicondylus medialis/lateralis humeri, olecranon, trochlea humeri, capitulum humeri, caput radii, lig. anulare radii, fossa cubitalis, v. mediana cubiti, a. profunda brachii, n. radialis, os scaphoideum, os lunatum.\n **Link-back (Day 1):** classify each elbow articulation by type and axes, and the radiocarpal joint by shape.\n **Anchor drawing:** the cubital fossa (borders and contents), and the arm cross-section.\n **Pre-read tonight (20 minutes, because tomorrow is heavy):** names of the forearm muscles on an atlas plate and the palmar arches.",
            "kind": "theory",
            "ref": "16",
            "id": "gotham-atomic-anat-04-006-topic-16-topic-16-wrist-joints",
            "sourceRefs": [
              "16"
            ]
          },
          {
            "title": "Practical — Anterior brachial region — n. musculocutaneus lies between biceps and brachialis.",
            "guide": "n. musculocutaneus lies between biceps and brachialis.",
            "kind": "practical",
            "ref": "LAB-4-1",
            "id": "gotham-atomic-anat-04-007-practical-anterior-brachial-region",
            "sourceRefs": [
              "LAB-4-1"
            ]
          },
          {
            "title": "Practical — Anterior brachial region — Hiatus basilicus is where v. basilica pierces the fascia (",
            "guide": "Hiatus basilicus is where v. basilica pierces the fascia (between the middle and distal third).",
            "kind": "practical",
            "ref": "LAB-4-2",
            "id": "gotham-atomic-anat-04-008-practical-anterior-brachial-region",
            "sourceRefs": [
              "LAB-4-2"
            ]
          },
          {
            "title": "Practical — Anterior brachial region — Collateral arteries: a. collateralis ulnaris superior and ",
            "guide": "Collateral arteries: a. collateralis ulnaris superior and inferior.",
            "kind": "practical",
            "ref": "LAB-4-3",
            "id": "gotham-atomic-anat-04-009-practical-anterior-brachial-region",
            "sourceRefs": [
              "LAB-4-3"
            ]
          },
          {
            "title": "Practical — Posterior brachial region — Branches: a. collateralis media and radialis.",
            "guide": "Branches: a. collateralis media and radialis.",
            "kind": "practical",
            "ref": "LAB-4-1",
            "id": "gotham-atomic-anat-04-010-practical-posterior-brachial-regio",
            "sourceRefs": [
              "LAB-4-1"
            ]
          },
          {
            "title": "Practical — Posterior brachial region — Elbow joint (articulatio cubiti, compound):",
            "guide": "**Elbow joint** (articulatio cubiti, compound):",
            "kind": "practical",
            "ref": "LAB-4-2",
            "id": "gotham-atomic-anat-04-011-practical-posterior-brachial-regio",
            "sourceRefs": [
              "LAB-4-2"
            ]
          },
          {
            "title": "Practical — Posterior brachial region — Humeroulnar (hinge), humeroradial (limited ball-and-socket",
            "guide": "Humeroulnar (hinge), humeroradial (limited ball-and-socket), proximal radioulnar (pivot).",
            "kind": "practical",
            "ref": "LAB-4-3",
            "id": "gotham-atomic-anat-04-012-practical-posterior-brachial-regio",
            "sourceRefs": [
              "LAB-4-3"
            ]
          },
          {
            "title": "Practical — Posterior brachial region — Ligaments: lig. collaterale ulnare and radiale, lig. anula",
            "guide": "Ligaments: lig. collaterale ulnare and radiale, lig. anulare radii.",
            "kind": "practical",
            "ref": "LAB-4-4",
            "id": "gotham-atomic-anat-04-013-practical-posterior-brachial-regio",
            "sourceRefs": [
              "LAB-4-4"
            ]
          },
          {
            "title": "Practical — Posterior brachial region — Movements: flexion/extension and pronation/supination.",
            "guide": "Movements: flexion/extension and pronation/supination.",
            "kind": "practical",
            "ref": "LAB-4-5",
            "id": "gotham-atomic-anat-04-014-practical-posterior-brachial-regio",
            "sourceRefs": [
              "LAB-4-5"
            ]
          },
          {
            "title": "Practical — Forearm bone connections",
            "guide": "membrana interossea, articulatio radioulnaris distalis with discus articularis.",
            "kind": "practical",
            "ref": "LAB-4",
            "id": "gotham-atomic-anat-04-015-practical-forearm-bone-connections",
            "sourceRefs": [
              "LAB-4"
            ]
          },
          {
            "title": "Practical — Regio cubiti anterior (fossa cubitalis) — Contents lateral to medial: biceps tendon, a. brachialis (",
            "guide": "Contents lateral to medial: biceps tendon, a. brachialis (dividing into radial and ulnar), n. medianus.",
            "kind": "practical",
            "ref": "LAB-4-1",
            "id": "gotham-atomic-anat-04-016-practical-regio-cubiti-anterior-fo",
            "sourceRefs": [
              "LAB-4-1"
            ]
          },
          {
            "title": "Practical — Regio cubiti anterior (fossa cubitalis) — Superficial: v. mediana cubiti, lacertus fibrosus.",
            "guide": "Superficial: v. mediana cubiti, lacertus fibrosus.",
            "kind": "practical",
            "ref": "LAB-4-2",
            "id": "gotham-atomic-anat-04-017-practical-regio-cubiti-anterior-fo",
            "sourceRefs": [
              "LAB-4-2"
            ]
          },
          {
            "title": "Practical — Regio cubiti anterior (fossa cubitalis) — Three patterns of cephalic-basilic connection.",
            "guide": "Three patterns of cephalic-basilic connection.",
            "kind": "practical",
            "ref": "LAB-4-3",
            "id": "gotham-atomic-anat-04-018-practical-regio-cubiti-anterior-fo",
            "sourceRefs": [
              "LAB-4-3"
            ]
          },
          {
            "title": "Practical — Regio cubiti posterior",
            "guide": "olecranon, n. ulnaris in the sulcus nervi ulnaris, rete articulare cubiti.",
            "kind": "practical",
            "ref": "LAB-4",
            "id": "gotham-atomic-anat-04-019-practical-regio-cubiti-posterior",
            "sourceRefs": [
              "LAB-4"
            ]
          },
          {
            "title": "Practical — Radial artery",
            "guide": "a. recurrens radialis, r. carpalis palmaris, r. palmaris superficialis, a. princeps pollicis.",
            "kind": "practical",
            "ref": "LAB-4",
            "id": "gotham-atomic-anat-04-020-practical-radial-artery",
            "sourceRefs": [
              "LAB-4"
            ]
          },
          {
            "title": "Practical — Ulnar artery",
            "guide": "a. recurrens ulnaris, a. interossea communis (anterior, posterior and recurrent branches), r. carpalis, r. palmaris profundus.",
            "kind": "practical",
            "ref": "LAB-4",
            "id": "gotham-atomic-anat-04-021-practical-ulnar-artery",
            "sourceRefs": [
              "LAB-4"
            ]
          },
          {
            "title": "Practical — Wrist joints (articulatio radiocarpalis and mediocarpalis)",
            "guide": "The eight carpal bones: scaphoideum, lunatum, triquetrum, pisiforme (proximal row); trapezium, trapezoideum, capitatum, hamatum (distal row).\n   - Radiocarpal: radius and discus articularis vs scaphoid, lunate, triquetrum (ellipsoid). Movements: flexion/extension and radial/ulnar deviation.",
            "kind": "practical",
            "ref": "LAB-4",
            "id": "gotham-atomic-anat-04-022-practical-wrist-joints-articulatio",
            "sourceRefs": [
              "LAB-4"
            ]
          },
          {
            "title": "Practical — Palpation — epicondyles and olecranon (equilateral triangle in flexion",
            "guide": "epicondyles and olecranon (equilateral triangle in flexion",
            "kind": "practical",
            "ref": "LAB-4-1",
            "id": "gotham-atomic-anat-04-023-practical-palpation-epicondyles-an",
            "sourceRefs": [
              "LAB-4-1"
            ]
          },
          {
            "title": "Practical — Palpation — straight line in extension)",
            "guide": "straight line in extension)",
            "kind": "practical",
            "ref": "LAB-4-2",
            "id": "gotham-atomic-anat-04-024-practical-palpation-straight-line-",
            "sourceRefs": [
              "LAB-4-2"
            ]
          },
          {
            "title": "Practical — Palpation — biceps tendon",
            "guide": "biceps tendon",
            "kind": "practical",
            "ref": "LAB-4-3",
            "id": "gotham-atomic-anat-04-025-practical-palpation-biceps-tendon",
            "sourceRefs": [
              "LAB-4-3"
            ]
          },
          {
            "title": "Practical — Palpation — brachial pulse",
            "guide": "brachial pulse",
            "kind": "practical",
            "ref": "LAB-4-4",
            "id": "gotham-atomic-anat-04-026-practical-palpation-brachial-pulse",
            "sourceRefs": [
              "LAB-4-4"
            ]
          },
          {
            "title": "Practical — Palpation — n. ulnaris behind the medial epicondyle",
            "guide": "n. ulnaris behind the medial epicondyle",
            "kind": "practical",
            "ref": "LAB-4-5",
            "id": "gotham-atomic-anat-04-027-practical-palpation-n-ulnaris-behi",
            "sourceRefs": [
              "LAB-4-5"
            ]
          },
          {
            "title": "Practical — Palpation — scaphoid in the fovea radialis",
            "guide": "scaphoid in the fovea radialis",
            "kind": "practical",
            "ref": "LAB-4-6",
            "id": "gotham-atomic-anat-04-028-practical-palpation-scaphoid-in-th",
            "sourceRefs": [
              "LAB-4-6"
            ]
          },
          {
            "title": "Practical — Dissection manual — Dissect n. musculocutaneus, n. ulnaris, a. brachialis and ",
            "guide": "Dissect n. musculocutaneus, n. ulnaris, a. brachialis and its branches, a. profunda brachii, aa. collaterales ulnares superior and inferior.",
            "kind": "practical",
            "ref": "LAB-4-1",
            "id": "gotham-atomic-anat-04-029-practical-dissection-manual-dissec",
            "sourceRefs": [
              "LAB-4-1"
            ]
          },
          {
            "title": "Practical — Dissection manual — Cut the lateral head of triceps to expose the canalis hume",
            "guide": "Cut the lateral head of triceps to expose the canalis humeromuscularis and the radial nerve branches.",
            "kind": "practical",
            "ref": "LAB-4-2",
            "id": "gotham-atomic-anat-04-030-practical-dissection-manual-cut-th",
            "sourceRefs": [
              "LAB-4-2"
            ]
          },
          {
            "title": "Practical — Dissection manual — Dissect v. cephalica, v. basilica, v. mediana cubiti and t",
            "guide": "Dissect v. cephalica, v. basilica, v. mediana cubiti and the cutaneous nerves.",
            "kind": "practical",
            "ref": "LAB-4-3",
            "id": "gotham-atomic-anat-04-031-practical-dissection-manual-dissec",
            "sourceRefs": [
              "LAB-4-3"
            ]
          },
          {
            "title": "Practical — Dissection manual — Look at the muscles, vessels and nerves of the cubital fos",
            "guide": "Look at the muscles, vessels and nerves of the cubital fossa.",
            "kind": "practical",
            "ref": "LAB-4-4",
            "id": "gotham-atomic-anat-04-032-practical-dissection-manual-look-a",
            "sourceRefs": [
              "LAB-4-4"
            ]
          },
          {
            "title": "Practical — Cross-section",
            "guide": "draw the mid-arm cross-section.",
            "kind": "practical",
            "ref": "LAB-4",
            "id": "gotham-atomic-anat-04-033-practical-cross-section",
            "sourceRefs": [
              "LAB-4"
            ]
          },
          {
            "title": "Practical — Bone lab",
            "guide": "articulate the carpal bones and recite them in order.",
            "kind": "practical",
            "ref": "LAB-4",
            "id": "gotham-atomic-anat-04-034-practical-bone-lab",
            "sourceRefs": [
              "LAB-4"
            ]
          },
          {
            "title": "Pin drill — daily numbered structures",
            "guide": "epicondylus medialis/lateralis humeri, olecranon, trochlea humeri, capitulum humeri, caput radii, lig. anulare radii, fossa cubitalis, v. mediana cubiti, a. profunda brachii, n. radialis, os scaphoideum, os lunatum.\n **Link-back (Day 1):** classify each elbow articulation by type and axes, and the radiocarpal joint by shape.",
            "kind": "drill",
            "ref": "PIN-D4",
            "sourceRefs": [
              "PIN-D4"
            ],
            "id": "gotham-atomic-anat-04-035-pin-drill-daily-numbered-structure"
          },
          {
            "title": "Anchor drawing — daily anatomical map",
            "guide": "the cubital fossa (borders and contents), and the arm cross-section.\n **Pre-read tonight (20 minutes, because tomorrow is heavy):** names of the forearm muscles on an atlas plate and the palmar arches.",
            "kind": "drill",
            "ref": "DRAW-D4",
            "sourceRefs": [
              "DRAW-D4"
            ],
            "id": "gotham-atomic-anat-04-036-anchor-drawing-daily-anatomical-ma"
          }
        ],
        "brief": [
          [
            "Daily method",
            "Closed-book recall, regional diagrams, Latin naming and practical identification."
          ]
        ],
        "replacesRecall": false
      },
      {
        "title": "Forearm and hand (8 topics)",
        "load": "Heavy",
        "tasks": [
          {
            "title": "Topic 38 — Topic 38 — Anterior and lateral forearm muscles",
            "guide": "### Day 5 | **Sat 5 Dec** | Forearm and hand (8 topics)\n **Topics:** 38 · 39 · 227 · 228 · 17 · 40 · 229 · 230\n **Opener (maximum 20 minutes):** D4 + D2 anchors, then a **10-pin mini-check on D1–D4**.\n **Two sittings:** Sitting A is the forearm (38, 39, 227, 228); Sitting B is the hand (17, 40, 229, 230). Open Sitting B with recall of Sitting A. Hardest chunk first: palmar arches and the carpal tunnel.\n\n**Tier A:**\n - **Anterior forearm muscles:**\n   - Superficial: pronator teres, flexor carpi radialis, palmaris longus, flexor carpi ulnaris.\n   - Intermediate: flexor digitorum superficialis.\n   - Deep: flexor digitorum profundus, flexor pollicis longus, pronator quadratus.\n   - Median nerve supplies all except flexor carpi ulnaris and the ulnar half of flexor digitorum profundus (ulnar nerve).\n   - n. interosseus anterior supplies flexor pollicis longus, the radial half of FDP and pronator quadratus.\n - **Lateral group:** brachioradialis, extensor carpi radialis longus and brevis (n. radialis).\n - **Posterior muscles:**\n   - Superficial: extensor digitorum, extensor digiti minimi, extensor carpi ulnaris.\n   - Deep: supinator, abductor pollicis longus, extensor pollicis brevis and longus, extensor indicis.\n   - Nerve: ramus profundus n. radialis (n. interosseus posterior).\n - **Six dorsal compartments:**\n   1. APL and EPB\n   2. ECRL and ECRB\n   3. EPL\n   4. extensor digitorum and extensor indicis\n   5. extensor digiti minimi\n   6. extensor carpi ulnaris\n - **Forearm bundles:**\n   - Radial: a. radialis with the ramus superficialis n. radialis.\n   - Ulnar: a. ulnaris with n. ulnaris under flexor carpi ulnaris.\n   - Median: n. medianus between FDS and FDP.\n   - Interosseous: a. interossea communis, n. interosseus anterior and posterior.\n - **Hand joints:**\n   - CMC of the thumb (saddle joint, allows opposition).\n   - MCP (ellipsoid), IP (hinge).\n   - Ligg. collateralia, ligg. palmaria, lig. metacarpale transversum profundum.\n - **Hand muscles** (table 5): thenar, hypothenar, adductor pollicis, lumbricales, interossei, palmaris brevis.\n   - Median nerve: thenar muscles (except adductor pollicis and the deep head of flexor pollicis brevis) and lumbricales 1–2.\n   - Ulnar nerve: everything else.\n - **Palm:**\n   - Retinaculum flexorum and canalis carpi (9 tendons and the median nerve).\n   - Canalis ulnaris (Guyon): ulnar artery and nerve.\n   - Arcus palmaris superficialis (ulnar artery, at the distal border of the extended thumb) and profundus (radial artery, about 1 cm more proximal).\n   - Digital nerves and arteries.\n   - Vaginae tendinum: bursa ulnaris and radialis, digital sheaths.\n - **Dorsum:**\n   - Ramus superficialis n. radialis, ramus dorsalis n. ulnaris.\n   - Fovea radialis (anatomical snuffbox): APL and EPB radially, EPL ulnarly; contains the radial artery and the scaphoid floor.\n   - Retinaculum extensorum.\n**Tier B:** all origins and insertions (tables 4 and 5); Parona space; thenar and midpalmar spaces; the extensor expansion.\n **Tier C:** Allen test, Froment sign, OK sign (anterior interosseous nerve), claw hand, wrist drop, carpal tunnel signs (Phalen, Tinel).\n**Practical lab (Sitting A):**\n - **Palpation:** processus styloideus radii, tendons of FCR, palmaris longus, FCU, pisiform, radial pulse.\n - **Dissection manual (forearm):**\n   - Remove the skin of the forearm and trace the cutaneous nerves and v. mediana antebrachii.\n   - Cut the fascia antebrachii and dissect the anterior muscles.\n   - Find n. ulnaris, n. medianus, a. radialis, n. interosseus anterior, a. interossea communis.\n   - Find the lateral group and the superficial branch of n. radialis.\n   - Cut the fascia and find the posterior group; open the osteofibrous channels.\n   - Find ramus profundus n. radialis, n./a. interossea posterior, a. interossea anterior.\n - **Cross-section:** draw the mid-forearm.\n**Practical lab (Sitting B):**\n - **Dorsum:** find the skin nerves, cut fascia dorsalis manus, open the retinaculum extensorum compartments, show the extensor tendons while preserving nerves.\n - **Palm:** remove the skin and show aponeurosis palmaris; find digital nn./aa. communes and proprii; show arcus palmaris superficialis, n. medianus and n. ulnaris.\n - **Deep palm:** show the retinaculum flexorum and canalis carpi; find thenar and hypothenar muscles with their innervation; cut the retinaculum and open canalis carpi and the vaginae; find lumbricales; show a. radialis and arcus palmaris profundus after cutting the dorsal interossei and adductor pollicis.\n - **Function tests:** thumb opposition, finger abduction against resistance.\n - **Weekend Tier C extras:** clinical tests above; read a wrist X-ray.\n**Pin drill:** a. radialis, a. ulnaris, n. interosseus anterior, retinaculum flexorum, canalis carpi, tendo m. flexoris carpi radialis, arcus palmaris superficialis, arcus palmaris profundus, hamulus ossis hamati, aponeurosis palmaris, **fovea radialis**, m. abductor pollicis brevis, mm. lumbricales.\n **Link-back (Day 1):** classify the thumb CMC and IP joints by axes, and explain the muscle-tendon sheath relationship (vagina synovialis).\n **Anchor drawing:** carpal tunnel cross-section and the two palmar arches.\n **Pre-read tonight (20 minutes):** names only for Day 6 (os coxae, foramina, hip muscles, a. iliaca interna).",
            "kind": "theory",
            "ref": "38",
            "id": "gotham-atomic-anat-05-001-topic-38-topic-38-anterior-and-lat",
            "sourceRefs": [
              "38"
            ]
          },
          {
            "title": "Topic 39 — Topic 39 — Posterior forearm muscles and fascia",
            "guide": "### Day 5 | **Sat 5 Dec** | Forearm and hand (8 topics)\n **Topics:** 38 · 39 · 227 · 228 · 17 · 40 · 229 · 230\n **Opener (maximum 20 minutes):** D4 + D2 anchors, then a **10-pin mini-check on D1–D4**.\n **Two sittings:** Sitting A is the forearm (38, 39, 227, 228); Sitting B is the hand (17, 40, 229, 230). Open Sitting B with recall of Sitting A. Hardest chunk first: palmar arches and the carpal tunnel.\n\n**Tier A:**\n - **Anterior forearm muscles:**\n   - Superficial: pronator teres, flexor carpi radialis, palmaris longus, flexor carpi ulnaris.\n   - Intermediate: flexor digitorum superficialis.\n   - Deep: flexor digitorum profundus, flexor pollicis longus, pronator quadratus.\n   - Median nerve supplies all except flexor carpi ulnaris and the ulnar half of flexor digitorum profundus (ulnar nerve).\n   - n. interosseus anterior supplies flexor pollicis longus, the radial half of FDP and pronator quadratus.\n - **Lateral group:** brachioradialis, extensor carpi radialis longus and brevis (n. radialis).\n - **Posterior muscles:**\n   - Superficial: extensor digitorum, extensor digiti minimi, extensor carpi ulnaris.\n   - Deep: supinator, abductor pollicis longus, extensor pollicis brevis and longus, extensor indicis.\n   - Nerve: ramus profundus n. radialis (n. interosseus posterior).\n - **Six dorsal compartments:**\n   1. APL and EPB\n   2. ECRL and ECRB\n   3. EPL\n   4. extensor digitorum and extensor indicis\n   5. extensor digiti minimi\n   6. extensor carpi ulnaris\n - **Forearm bundles:**\n   - Radial: a. radialis with the ramus superficialis n. radialis.\n   - Ulnar: a. ulnaris with n. ulnaris under flexor carpi ulnaris.\n   - Median: n. medianus between FDS and FDP.\n   - Interosseous: a. interossea communis, n. interosseus anterior and posterior.\n - **Hand joints:**\n   - CMC of the thumb (saddle joint, allows opposition).\n   - MCP (ellipsoid), IP (hinge).\n   - Ligg. collateralia, ligg. palmaria, lig. metacarpale transversum profundum.\n - **Hand muscles** (table 5): thenar, hypothenar, adductor pollicis, lumbricales, interossei, palmaris brevis.\n   - Median nerve: thenar muscles (except adductor pollicis and the deep head of flexor pollicis brevis) and lumbricales 1–2.\n   - Ulnar nerve: everything else.\n - **Palm:**\n   - Retinaculum flexorum and canalis carpi (9 tendons and the median nerve).\n   - Canalis ulnaris (Guyon): ulnar artery and nerve.\n   - Arcus palmaris superficialis (ulnar artery, at the distal border of the extended thumb) and profundus (radial artery, about 1 cm more proximal).\n   - Digital nerves and arteries.\n   - Vaginae tendinum: bursa ulnaris and radialis, digital sheaths.\n - **Dorsum:**\n   - Ramus superficialis n. radialis, ramus dorsalis n. ulnaris.\n   - Fovea radialis (anatomical snuffbox): APL and EPB radially, EPL ulnarly; contains the radial artery and the scaphoid floor.\n   - Retinaculum extensorum.\n**Tier B:** all origins and insertions (tables 4 and 5); Parona space; thenar and midpalmar spaces; the extensor expansion.\n **Tier C:** Allen test, Froment sign, OK sign (anterior interosseous nerve), claw hand, wrist drop, carpal tunnel signs (Phalen, Tinel).\n**Practical lab (Sitting A):**\n - **Palpation:** processus styloideus radii, tendons of FCR, palmaris longus, FCU, pisiform, radial pulse.\n - **Dissection manual (forearm):**\n   - Remove the skin of the forearm and trace the cutaneous nerves and v. mediana antebrachii.\n   - Cut the fascia antebrachii and dissect the anterior muscles.\n   - Find n. ulnaris, n. medianus, a. radialis, n. interosseus anterior, a. interossea communis.\n   - Find the lateral group and the superficial branch of n. radialis.\n   - Cut the fascia and find the posterior group; open the osteofibrous channels.\n   - Find ramus profundus n. radialis, n./a. interossea posterior, a. interossea anterior.\n - **Cross-section:** draw the mid-forearm.\n**Practical lab (Sitting B):**\n - **Dorsum:** find the skin nerves, cut fascia dorsalis manus, open the retinaculum extensorum compartments, show the extensor tendons while preserving nerves.\n - **Palm:** remove the skin and show aponeurosis palmaris; find digital nn./aa. communes and proprii; show arcus palmaris superficialis, n. medianus and n. ulnaris.\n - **Deep palm:** show the retinaculum flexorum and canalis carpi; find thenar and hypothenar muscles with their innervation; cut the retinaculum and open canalis carpi and the vaginae; find lumbricales; show a. radialis and arcus palmaris profundus after cutting the dorsal interossei and adductor pollicis.\n - **Function tests:** thumb opposition, finger abduction against resistance.\n - **Weekend Tier C extras:** clinical tests above; read a wrist X-ray.\n**Pin drill:** a. radialis, a. ulnaris, n. interosseus anterior, retinaculum flexorum, canalis carpi, tendo m. flexoris carpi radialis, arcus palmaris superficialis, arcus palmaris profundus, hamulus ossis hamati, aponeurosis palmaris, **fovea radialis**, m. abductor pollicis brevis, mm. lumbricales.\n **Link-back (Day 1):** classify the thumb CMC and IP joints by axes, and explain the muscle-tendon sheath relationship (vagina synovialis).\n **Anchor drawing:** carpal tunnel cross-section and the two palmar arches.\n **Pre-read tonight (20 minutes):** names only for Day 6 (os coxae, foramina, hip muscles, a. iliaca interna).",
            "kind": "theory",
            "ref": "39",
            "id": "gotham-atomic-anat-05-002-topic-39-topic-39-posterior-forear",
            "sourceRefs": [
              "39"
            ]
          },
          {
            "title": "Topic 227 — Topic 227 — Regio antebrachii anterior",
            "guide": "### Day 5 | **Sat 5 Dec** | Forearm and hand (8 topics)\n **Topics:** 38 · 39 · 227 · 228 · 17 · 40 · 229 · 230\n **Opener (maximum 20 minutes):** D4 + D2 anchors, then a **10-pin mini-check on D1–D4**.\n **Two sittings:** Sitting A is the forearm (38, 39, 227, 228); Sitting B is the hand (17, 40, 229, 230). Open Sitting B with recall of Sitting A. Hardest chunk first: palmar arches and the carpal tunnel.\n\n**Tier A:**\n - **Anterior forearm muscles:**\n   - Superficial: pronator teres, flexor carpi radialis, palmaris longus, flexor carpi ulnaris.\n   - Intermediate: flexor digitorum superficialis.\n   - Deep: flexor digitorum profundus, flexor pollicis longus, pronator quadratus.\n   - Median nerve supplies all except flexor carpi ulnaris and the ulnar half of flexor digitorum profundus (ulnar nerve).\n   - n. interosseus anterior supplies flexor pollicis longus, the radial half of FDP and pronator quadratus.\n - **Lateral group:** brachioradialis, extensor carpi radialis longus and brevis (n. radialis).\n - **Posterior muscles:**\n   - Superficial: extensor digitorum, extensor digiti minimi, extensor carpi ulnaris.\n   - Deep: supinator, abductor pollicis longus, extensor pollicis brevis and longus, extensor indicis.\n   - Nerve: ramus profundus n. radialis (n. interosseus posterior).\n - **Six dorsal compartments:**\n   1. APL and EPB\n   2. ECRL and ECRB\n   3. EPL\n   4. extensor digitorum and extensor indicis\n   5. extensor digiti minimi\n   6. extensor carpi ulnaris\n - **Forearm bundles:**\n   - Radial: a. radialis with the ramus superficialis n. radialis.\n   - Ulnar: a. ulnaris with n. ulnaris under flexor carpi ulnaris.\n   - Median: n. medianus between FDS and FDP.\n   - Interosseous: a. interossea communis, n. interosseus anterior and posterior.\n - **Hand joints:**\n   - CMC of the thumb (saddle joint, allows opposition).\n   - MCP (ellipsoid), IP (hinge).\n   - Ligg. collateralia, ligg. palmaria, lig. metacarpale transversum profundum.\n - **Hand muscles** (table 5): thenar, hypothenar, adductor pollicis, lumbricales, interossei, palmaris brevis.\n   - Median nerve: thenar muscles (except adductor pollicis and the deep head of flexor pollicis brevis) and lumbricales 1–2.\n   - Ulnar nerve: everything else.\n - **Palm:**\n   - Retinaculum flexorum and canalis carpi (9 tendons and the median nerve).\n   - Canalis ulnaris (Guyon): ulnar artery and nerve.\n   - Arcus palmaris superficialis (ulnar artery, at the distal border of the extended thumb) and profundus (radial artery, about 1 cm more proximal).\n   - Digital nerves and arteries.\n   - Vaginae tendinum: bursa ulnaris and radialis, digital sheaths.\n - **Dorsum:**\n   - Ramus superficialis n. radialis, ramus dorsalis n. ulnaris.\n   - Fovea radialis (anatomical snuffbox): APL and EPB radially, EPL ulnarly; contains the radial artery and the scaphoid floor.\n   - Retinaculum extensorum.\n**Tier B:** all origins and insertions (tables 4 and 5); Parona space; thenar and midpalmar spaces; the extensor expansion.\n **Tier C:** Allen test, Froment sign, OK sign (anterior interosseous nerve), claw hand, wrist drop, carpal tunnel signs (Phalen, Tinel).\n**Practical lab (Sitting A):**\n - **Palpation:** processus styloideus radii, tendons of FCR, palmaris longus, FCU, pisiform, radial pulse.\n - **Dissection manual (forearm):**\n   - Remove the skin of the forearm and trace the cutaneous nerves and v. mediana antebrachii.\n   - Cut the fascia antebrachii and dissect the anterior muscles.\n   - Find n. ulnaris, n. medianus, a. radialis, n. interosseus anterior, a. interossea communis.\n   - Find the lateral group and the superficial branch of n. radialis.\n   - Cut the fascia and find the posterior group; open the osteofibrous channels.\n   - Find ramus profundus n. radialis, n./a. interossea posterior, a. interossea anterior.\n - **Cross-section:** draw the mid-forearm.\n**Practical lab (Sitting B):**\n - **Dorsum:** find the skin nerves, cut fascia dorsalis manus, open the retinaculum extensorum compartments, show the extensor tendons while preserving nerves.\n - **Palm:** remove the skin and show aponeurosis palmaris; find digital nn./aa. communes and proprii; show arcus palmaris superficialis, n. medianus and n. ulnaris.\n - **Deep palm:** show the retinaculum flexorum and canalis carpi; find thenar and hypothenar muscles with their innervation; cut the retinaculum and open canalis carpi and the vaginae; find lumbricales; show a. radialis and arcus palmaris profundus after cutting the dorsal interossei and adductor pollicis.\n - **Function tests:** thumb opposition, finger abduction against resistance.\n - **Weekend Tier C extras:** clinical tests above; read a wrist X-ray.\n**Pin drill:** a. radialis, a. ulnaris, n. interosseus anterior, retinaculum flexorum, canalis carpi, tendo m. flexoris carpi radialis, arcus palmaris superficialis, arcus palmaris profundus, hamulus ossis hamati, aponeurosis palmaris, **fovea radialis**, m. abductor pollicis brevis, mm. lumbricales.\n **Link-back (Day 1):** classify the thumb CMC and IP joints by axes, and explain the muscle-tendon sheath relationship (vagina synovialis).\n **Anchor drawing:** carpal tunnel cross-section and the two palmar arches.\n **Pre-read tonight (20 minutes):** names only for Day 6 (os coxae, foramina, hip muscles, a. iliaca interna).",
            "kind": "theory",
            "ref": "227",
            "id": "gotham-atomic-anat-05-003-topic-227-topic-227-regio-antebrac",
            "sourceRefs": [
              "227"
            ]
          },
          {
            "title": "Topic 228 — Topic 228 — Regio antebrachii posterior",
            "guide": "### Day 5 | **Sat 5 Dec** | Forearm and hand (8 topics)\n **Topics:** 38 · 39 · 227 · 228 · 17 · 40 · 229 · 230\n **Opener (maximum 20 minutes):** D4 + D2 anchors, then a **10-pin mini-check on D1–D4**.\n **Two sittings:** Sitting A is the forearm (38, 39, 227, 228); Sitting B is the hand (17, 40, 229, 230). Open Sitting B with recall of Sitting A. Hardest chunk first: palmar arches and the carpal tunnel.\n\n**Tier A:**\n - **Anterior forearm muscles:**\n   - Superficial: pronator teres, flexor carpi radialis, palmaris longus, flexor carpi ulnaris.\n   - Intermediate: flexor digitorum superficialis.\n   - Deep: flexor digitorum profundus, flexor pollicis longus, pronator quadratus.\n   - Median nerve supplies all except flexor carpi ulnaris and the ulnar half of flexor digitorum profundus (ulnar nerve).\n   - n. interosseus anterior supplies flexor pollicis longus, the radial half of FDP and pronator quadratus.\n - **Lateral group:** brachioradialis, extensor carpi radialis longus and brevis (n. radialis).\n - **Posterior muscles:**\n   - Superficial: extensor digitorum, extensor digiti minimi, extensor carpi ulnaris.\n   - Deep: supinator, abductor pollicis longus, extensor pollicis brevis and longus, extensor indicis.\n   - Nerve: ramus profundus n. radialis (n. interosseus posterior).\n - **Six dorsal compartments:**\n   1. APL and EPB\n   2. ECRL and ECRB\n   3. EPL\n   4. extensor digitorum and extensor indicis\n   5. extensor digiti minimi\n   6. extensor carpi ulnaris\n - **Forearm bundles:**\n   - Radial: a. radialis with the ramus superficialis n. radialis.\n   - Ulnar: a. ulnaris with n. ulnaris under flexor carpi ulnaris.\n   - Median: n. medianus between FDS and FDP.\n   - Interosseous: a. interossea communis, n. interosseus anterior and posterior.\n - **Hand joints:**\n   - CMC of the thumb (saddle joint, allows opposition).\n   - MCP (ellipsoid), IP (hinge).\n   - Ligg. collateralia, ligg. palmaria, lig. metacarpale transversum profundum.\n - **Hand muscles** (table 5): thenar, hypothenar, adductor pollicis, lumbricales, interossei, palmaris brevis.\n   - Median nerve: thenar muscles (except adductor pollicis and the deep head of flexor pollicis brevis) and lumbricales 1–2.\n   - Ulnar nerve: everything else.\n - **Palm:**\n   - Retinaculum flexorum and canalis carpi (9 tendons and the median nerve).\n   - Canalis ulnaris (Guyon): ulnar artery and nerve.\n   - Arcus palmaris superficialis (ulnar artery, at the distal border of the extended thumb) and profundus (radial artery, about 1 cm more proximal).\n   - Digital nerves and arteries.\n   - Vaginae tendinum: bursa ulnaris and radialis, digital sheaths.\n - **Dorsum:**\n   - Ramus superficialis n. radialis, ramus dorsalis n. ulnaris.\n   - Fovea radialis (anatomical snuffbox): APL and EPB radially, EPL ulnarly; contains the radial artery and the scaphoid floor.\n   - Retinaculum extensorum.\n**Tier B:** all origins and insertions (tables 4 and 5); Parona space; thenar and midpalmar spaces; the extensor expansion.\n **Tier C:** Allen test, Froment sign, OK sign (anterior interosseous nerve), claw hand, wrist drop, carpal tunnel signs (Phalen, Tinel).\n**Practical lab (Sitting A):**\n - **Palpation:** processus styloideus radii, tendons of FCR, palmaris longus, FCU, pisiform, radial pulse.\n - **Dissection manual (forearm):**\n   - Remove the skin of the forearm and trace the cutaneous nerves and v. mediana antebrachii.\n   - Cut the fascia antebrachii and dissect the anterior muscles.\n   - Find n. ulnaris, n. medianus, a. radialis, n. interosseus anterior, a. interossea communis.\n   - Find the lateral group and the superficial branch of n. radialis.\n   - Cut the fascia and find the posterior group; open the osteofibrous channels.\n   - Find ramus profundus n. radialis, n./a. interossea posterior, a. interossea anterior.\n - **Cross-section:** draw the mid-forearm.\n**Practical lab (Sitting B):**\n - **Dorsum:** find the skin nerves, cut fascia dorsalis manus, open the retinaculum extensorum compartments, show the extensor tendons while preserving nerves.\n - **Palm:** remove the skin and show aponeurosis palmaris; find digital nn./aa. communes and proprii; show arcus palmaris superficialis, n. medianus and n. ulnaris.\n - **Deep palm:** show the retinaculum flexorum and canalis carpi; find thenar and hypothenar muscles with their innervation; cut the retinaculum and open canalis carpi and the vaginae; find lumbricales; show a. radialis and arcus palmaris profundus after cutting the dorsal interossei and adductor pollicis.\n - **Function tests:** thumb opposition, finger abduction against resistance.\n - **Weekend Tier C extras:** clinical tests above; read a wrist X-ray.\n**Pin drill:** a. radialis, a. ulnaris, n. interosseus anterior, retinaculum flexorum, canalis carpi, tendo m. flexoris carpi radialis, arcus palmaris superficialis, arcus palmaris profundus, hamulus ossis hamati, aponeurosis palmaris, **fovea radialis**, m. abductor pollicis brevis, mm. lumbricales.\n **Link-back (Day 1):** classify the thumb CMC and IP joints by axes, and explain the muscle-tendon sheath relationship (vagina synovialis).\n **Anchor drawing:** carpal tunnel cross-section and the two palmar arches.\n **Pre-read tonight (20 minutes):** names only for Day 6 (os coxae, foramina, hip muscles, a. iliaca interna).",
            "kind": "theory",
            "ref": "228",
            "id": "gotham-atomic-anat-05-004-topic-228-topic-228-regio-antebrac",
            "sourceRefs": [
              "228"
            ]
          },
          {
            "title": "Topic 17 — Topic 17 — Carpometacarpal and finger joints",
            "guide": "### Day 5 | **Sat 5 Dec** | Forearm and hand (8 topics)\n **Topics:** 38 · 39 · 227 · 228 · 17 · 40 · 229 · 230\n **Opener (maximum 20 minutes):** D4 + D2 anchors, then a **10-pin mini-check on D1–D4**.\n **Two sittings:** Sitting A is the forearm (38, 39, 227, 228); Sitting B is the hand (17, 40, 229, 230). Open Sitting B with recall of Sitting A. Hardest chunk first: palmar arches and the carpal tunnel.\n\n**Tier A:**\n - **Anterior forearm muscles:**\n   - Superficial: pronator teres, flexor carpi radialis, palmaris longus, flexor carpi ulnaris.\n   - Intermediate: flexor digitorum superficialis.\n   - Deep: flexor digitorum profundus, flexor pollicis longus, pronator quadratus.\n   - Median nerve supplies all except flexor carpi ulnaris and the ulnar half of flexor digitorum profundus (ulnar nerve).\n   - n. interosseus anterior supplies flexor pollicis longus, the radial half of FDP and pronator quadratus.\n - **Lateral group:** brachioradialis, extensor carpi radialis longus and brevis (n. radialis).\n - **Posterior muscles:**\n   - Superficial: extensor digitorum, extensor digiti minimi, extensor carpi ulnaris.\n   - Deep: supinator, abductor pollicis longus, extensor pollicis brevis and longus, extensor indicis.\n   - Nerve: ramus profundus n. radialis (n. interosseus posterior).\n - **Six dorsal compartments:**\n   1. APL and EPB\n   2. ECRL and ECRB\n   3. EPL\n   4. extensor digitorum and extensor indicis\n   5. extensor digiti minimi\n   6. extensor carpi ulnaris\n - **Forearm bundles:**\n   - Radial: a. radialis with the ramus superficialis n. radialis.\n   - Ulnar: a. ulnaris with n. ulnaris under flexor carpi ulnaris.\n   - Median: n. medianus between FDS and FDP.\n   - Interosseous: a. interossea communis, n. interosseus anterior and posterior.\n - **Hand joints:**\n   - CMC of the thumb (saddle joint, allows opposition).\n   - MCP (ellipsoid), IP (hinge).\n   - Ligg. collateralia, ligg. palmaria, lig. metacarpale transversum profundum.\n - **Hand muscles** (table 5): thenar, hypothenar, adductor pollicis, lumbricales, interossei, palmaris brevis.\n   - Median nerve: thenar muscles (except adductor pollicis and the deep head of flexor pollicis brevis) and lumbricales 1–2.\n   - Ulnar nerve: everything else.\n - **Palm:**\n   - Retinaculum flexorum and canalis carpi (9 tendons and the median nerve).\n   - Canalis ulnaris (Guyon): ulnar artery and nerve.\n   - Arcus palmaris superficialis (ulnar artery, at the distal border of the extended thumb) and profundus (radial artery, about 1 cm more proximal).\n   - Digital nerves and arteries.\n   - Vaginae tendinum: bursa ulnaris and radialis, digital sheaths.\n - **Dorsum:**\n   - Ramus superficialis n. radialis, ramus dorsalis n. ulnaris.\n   - Fovea radialis (anatomical snuffbox): APL and EPB radially, EPL ulnarly; contains the radial artery and the scaphoid floor.\n   - Retinaculum extensorum.\n**Tier B:** all origins and insertions (tables 4 and 5); Parona space; thenar and midpalmar spaces; the extensor expansion.\n **Tier C:** Allen test, Froment sign, OK sign (anterior interosseous nerve), claw hand, wrist drop, carpal tunnel signs (Phalen, Tinel).\n**Practical lab (Sitting A):**\n - **Palpation:** processus styloideus radii, tendons of FCR, palmaris longus, FCU, pisiform, radial pulse.\n - **Dissection manual (forearm):**\n   - Remove the skin of the forearm and trace the cutaneous nerves and v. mediana antebrachii.\n   - Cut the fascia antebrachii and dissect the anterior muscles.\n   - Find n. ulnaris, n. medianus, a. radialis, n. interosseus anterior, a. interossea communis.\n   - Find the lateral group and the superficial branch of n. radialis.\n   - Cut the fascia and find the posterior group; open the osteofibrous channels.\n   - Find ramus profundus n. radialis, n./a. interossea posterior, a. interossea anterior.\n - **Cross-section:** draw the mid-forearm.\n**Practical lab (Sitting B):**\n - **Dorsum:** find the skin nerves, cut fascia dorsalis manus, open the retinaculum extensorum compartments, show the extensor tendons while preserving nerves.\n - **Palm:** remove the skin and show aponeurosis palmaris; find digital nn./aa. communes and proprii; show arcus palmaris superficialis, n. medianus and n. ulnaris.\n - **Deep palm:** show the retinaculum flexorum and canalis carpi; find thenar and hypothenar muscles with their innervation; cut the retinaculum and open canalis carpi and the vaginae; find lumbricales; show a. radialis and arcus palmaris profundus after cutting the dorsal interossei and adductor pollicis.\n - **Function tests:** thumb opposition, finger abduction against resistance.\n - **Weekend Tier C extras:** clinical tests above; read a wrist X-ray.\n**Pin drill:** a. radialis, a. ulnaris, n. interosseus anterior, retinaculum flexorum, canalis carpi, tendo m. flexoris carpi radialis, arcus palmaris superficialis, arcus palmaris profundus, hamulus ossis hamati, aponeurosis palmaris, **fovea radialis**, m. abductor pollicis brevis, mm. lumbricales.\n **Link-back (Day 1):** classify the thumb CMC and IP joints by axes, and explain the muscle-tendon sheath relationship (vagina synovialis).\n **Anchor drawing:** carpal tunnel cross-section and the two palmar arches.\n **Pre-read tonight (20 minutes):** names only for Day 6 (os coxae, foramina, hip muscles, a. iliaca interna).",
            "kind": "theory",
            "ref": "17",
            "id": "gotham-atomic-anat-05-005-topic-17-topic-17-carpometacarpal-",
            "sourceRefs": [
              "17"
            ]
          },
          {
            "title": "Topic 40 — Topic 40 — Muscles of the hand",
            "guide": "### Day 5 | **Sat 5 Dec** | Forearm and hand (8 topics)\n **Topics:** 38 · 39 · 227 · 228 · 17 · 40 · 229 · 230\n **Opener (maximum 20 minutes):** D4 + D2 anchors, then a **10-pin mini-check on D1–D4**.\n **Two sittings:** Sitting A is the forearm (38, 39, 227, 228); Sitting B is the hand (17, 40, 229, 230). Open Sitting B with recall of Sitting A. Hardest chunk first: palmar arches and the carpal tunnel.\n\n**Tier A:**\n - **Anterior forearm muscles:**\n   - Superficial: pronator teres, flexor carpi radialis, palmaris longus, flexor carpi ulnaris.\n   - Intermediate: flexor digitorum superficialis.\n   - Deep: flexor digitorum profundus, flexor pollicis longus, pronator quadratus.\n   - Median nerve supplies all except flexor carpi ulnaris and the ulnar half of flexor digitorum profundus (ulnar nerve).\n   - n. interosseus anterior supplies flexor pollicis longus, the radial half of FDP and pronator quadratus.\n - **Lateral group:** brachioradialis, extensor carpi radialis longus and brevis (n. radialis).\n - **Posterior muscles:**\n   - Superficial: extensor digitorum, extensor digiti minimi, extensor carpi ulnaris.\n   - Deep: supinator, abductor pollicis longus, extensor pollicis brevis and longus, extensor indicis.\n   - Nerve: ramus profundus n. radialis (n. interosseus posterior).\n - **Six dorsal compartments:**\n   1. APL and EPB\n   2. ECRL and ECRB\n   3. EPL\n   4. extensor digitorum and extensor indicis\n   5. extensor digiti minimi\n   6. extensor carpi ulnaris\n - **Forearm bundles:**\n   - Radial: a. radialis with the ramus superficialis n. radialis.\n   - Ulnar: a. ulnaris with n. ulnaris under flexor carpi ulnaris.\n   - Median: n. medianus between FDS and FDP.\n   - Interosseous: a. interossea communis, n. interosseus anterior and posterior.\n - **Hand joints:**\n   - CMC of the thumb (saddle joint, allows opposition).\n   - MCP (ellipsoid), IP (hinge).\n   - Ligg. collateralia, ligg. palmaria, lig. metacarpale transversum profundum.\n - **Hand muscles** (table 5): thenar, hypothenar, adductor pollicis, lumbricales, interossei, palmaris brevis.\n   - Median nerve: thenar muscles (except adductor pollicis and the deep head of flexor pollicis brevis) and lumbricales 1–2.\n   - Ulnar nerve: everything else.\n - **Palm:**\n   - Retinaculum flexorum and canalis carpi (9 tendons and the median nerve).\n   - Canalis ulnaris (Guyon): ulnar artery and nerve.\n   - Arcus palmaris superficialis (ulnar artery, at the distal border of the extended thumb) and profundus (radial artery, about 1 cm more proximal).\n   - Digital nerves and arteries.\n   - Vaginae tendinum: bursa ulnaris and radialis, digital sheaths.\n - **Dorsum:**\n   - Ramus superficialis n. radialis, ramus dorsalis n. ulnaris.\n   - Fovea radialis (anatomical snuffbox): APL and EPB radially, EPL ulnarly; contains the radial artery and the scaphoid floor.\n   - Retinaculum extensorum.\n**Tier B:** all origins and insertions (tables 4 and 5); Parona space; thenar and midpalmar spaces; the extensor expansion.\n **Tier C:** Allen test, Froment sign, OK sign (anterior interosseous nerve), claw hand, wrist drop, carpal tunnel signs (Phalen, Tinel).\n**Practical lab (Sitting A):**\n - **Palpation:** processus styloideus radii, tendons of FCR, palmaris longus, FCU, pisiform, radial pulse.\n - **Dissection manual (forearm):**\n   - Remove the skin of the forearm and trace the cutaneous nerves and v. mediana antebrachii.\n   - Cut the fascia antebrachii and dissect the anterior muscles.\n   - Find n. ulnaris, n. medianus, a. radialis, n. interosseus anterior, a. interossea communis.\n   - Find the lateral group and the superficial branch of n. radialis.\n   - Cut the fascia and find the posterior group; open the osteofibrous channels.\n   - Find ramus profundus n. radialis, n./a. interossea posterior, a. interossea anterior.\n - **Cross-section:** draw the mid-forearm.\n**Practical lab (Sitting B):**\n - **Dorsum:** find the skin nerves, cut fascia dorsalis manus, open the retinaculum extensorum compartments, show the extensor tendons while preserving nerves.\n - **Palm:** remove the skin and show aponeurosis palmaris; find digital nn./aa. communes and proprii; show arcus palmaris superficialis, n. medianus and n. ulnaris.\n - **Deep palm:** show the retinaculum flexorum and canalis carpi; find thenar and hypothenar muscles with their innervation; cut the retinaculum and open canalis carpi and the vaginae; find lumbricales; show a. radialis and arcus palmaris profundus after cutting the dorsal interossei and adductor pollicis.\n - **Function tests:** thumb opposition, finger abduction against resistance.\n - **Weekend Tier C extras:** clinical tests above; read a wrist X-ray.\n**Pin drill:** a. radialis, a. ulnaris, n. interosseus anterior, retinaculum flexorum, canalis carpi, tendo m. flexoris carpi radialis, arcus palmaris superficialis, arcus palmaris profundus, hamulus ossis hamati, aponeurosis palmaris, **fovea radialis**, m. abductor pollicis brevis, mm. lumbricales.\n **Link-back (Day 1):** classify the thumb CMC and IP joints by axes, and explain the muscle-tendon sheath relationship (vagina synovialis).\n **Anchor drawing:** carpal tunnel cross-section and the two palmar arches.\n **Pre-read tonight (20 minutes):** names only for Day 6 (os coxae, foramina, hip muscles, a. iliaca interna).",
            "kind": "theory",
            "ref": "40",
            "id": "gotham-atomic-anat-05-006-topic-40-topic-40-muscles-of-the-h",
            "sourceRefs": [
              "40"
            ]
          },
          {
            "title": "Topic 229 — Topic 229 — Dorsum manus",
            "guide": "### Day 5 | **Sat 5 Dec** | Forearm and hand (8 topics)\n **Topics:** 38 · 39 · 227 · 228 · 17 · 40 · 229 · 230\n **Opener (maximum 20 minutes):** D4 + D2 anchors, then a **10-pin mini-check on D1–D4**.\n **Two sittings:** Sitting A is the forearm (38, 39, 227, 228); Sitting B is the hand (17, 40, 229, 230). Open Sitting B with recall of Sitting A. Hardest chunk first: palmar arches and the carpal tunnel.\n\n**Tier A:**\n - **Anterior forearm muscles:**\n   - Superficial: pronator teres, flexor carpi radialis, palmaris longus, flexor carpi ulnaris.\n   - Intermediate: flexor digitorum superficialis.\n   - Deep: flexor digitorum profundus, flexor pollicis longus, pronator quadratus.\n   - Median nerve supplies all except flexor carpi ulnaris and the ulnar half of flexor digitorum profundus (ulnar nerve).\n   - n. interosseus anterior supplies flexor pollicis longus, the radial half of FDP and pronator quadratus.\n - **Lateral group:** brachioradialis, extensor carpi radialis longus and brevis (n. radialis).\n - **Posterior muscles:**\n   - Superficial: extensor digitorum, extensor digiti minimi, extensor carpi ulnaris.\n   - Deep: supinator, abductor pollicis longus, extensor pollicis brevis and longus, extensor indicis.\n   - Nerve: ramus profundus n. radialis (n. interosseus posterior).\n - **Six dorsal compartments:**\n   1. APL and EPB\n   2. ECRL and ECRB\n   3. EPL\n   4. extensor digitorum and extensor indicis\n   5. extensor digiti minimi\n   6. extensor carpi ulnaris\n - **Forearm bundles:**\n   - Radial: a. radialis with the ramus superficialis n. radialis.\n   - Ulnar: a. ulnaris with n. ulnaris under flexor carpi ulnaris.\n   - Median: n. medianus between FDS and FDP.\n   - Interosseous: a. interossea communis, n. interosseus anterior and posterior.\n - **Hand joints:**\n   - CMC of the thumb (saddle joint, allows opposition).\n   - MCP (ellipsoid), IP (hinge).\n   - Ligg. collateralia, ligg. palmaria, lig. metacarpale transversum profundum.\n - **Hand muscles** (table 5): thenar, hypothenar, adductor pollicis, lumbricales, interossei, palmaris brevis.\n   - Median nerve: thenar muscles (except adductor pollicis and the deep head of flexor pollicis brevis) and lumbricales 1–2.\n   - Ulnar nerve: everything else.\n - **Palm:**\n   - Retinaculum flexorum and canalis carpi (9 tendons and the median nerve).\n   - Canalis ulnaris (Guyon): ulnar artery and nerve.\n   - Arcus palmaris superficialis (ulnar artery, at the distal border of the extended thumb) and profundus (radial artery, about 1 cm more proximal).\n   - Digital nerves and arteries.\n   - Vaginae tendinum: bursa ulnaris and radialis, digital sheaths.\n - **Dorsum:**\n   - Ramus superficialis n. radialis, ramus dorsalis n. ulnaris.\n   - Fovea radialis (anatomical snuffbox): APL and EPB radially, EPL ulnarly; contains the radial artery and the scaphoid floor.\n   - Retinaculum extensorum.\n**Tier B:** all origins and insertions (tables 4 and 5); Parona space; thenar and midpalmar spaces; the extensor expansion.\n **Tier C:** Allen test, Froment sign, OK sign (anterior interosseous nerve), claw hand, wrist drop, carpal tunnel signs (Phalen, Tinel).\n**Practical lab (Sitting A):**\n - **Palpation:** processus styloideus radii, tendons of FCR, palmaris longus, FCU, pisiform, radial pulse.\n - **Dissection manual (forearm):**\n   - Remove the skin of the forearm and trace the cutaneous nerves and v. mediana antebrachii.\n   - Cut the fascia antebrachii and dissect the anterior muscles.\n   - Find n. ulnaris, n. medianus, a. radialis, n. interosseus anterior, a. interossea communis.\n   - Find the lateral group and the superficial branch of n. radialis.\n   - Cut the fascia and find the posterior group; open the osteofibrous channels.\n   - Find ramus profundus n. radialis, n./a. interossea posterior, a. interossea anterior.\n - **Cross-section:** draw the mid-forearm.\n**Practical lab (Sitting B):**\n - **Dorsum:** find the skin nerves, cut fascia dorsalis manus, open the retinaculum extensorum compartments, show the extensor tendons while preserving nerves.\n - **Palm:** remove the skin and show aponeurosis palmaris; find digital nn./aa. communes and proprii; show arcus palmaris superficialis, n. medianus and n. ulnaris.\n - **Deep palm:** show the retinaculum flexorum and canalis carpi; find thenar and hypothenar muscles with their innervation; cut the retinaculum and open canalis carpi and the vaginae; find lumbricales; show a. radialis and arcus palmaris profundus after cutting the dorsal interossei and adductor pollicis.\n - **Function tests:** thumb opposition, finger abduction against resistance.\n - **Weekend Tier C extras:** clinical tests above; read a wrist X-ray.\n**Pin drill:** a. radialis, a. ulnaris, n. interosseus anterior, retinaculum flexorum, canalis carpi, tendo m. flexoris carpi radialis, arcus palmaris superficialis, arcus palmaris profundus, hamulus ossis hamati, aponeurosis palmaris, **fovea radialis**, m. abductor pollicis brevis, mm. lumbricales.\n **Link-back (Day 1):** classify the thumb CMC and IP joints by axes, and explain the muscle-tendon sheath relationship (vagina synovialis).\n **Anchor drawing:** carpal tunnel cross-section and the two palmar arches.\n **Pre-read tonight (20 minutes):** names only for Day 6 (os coxae, foramina, hip muscles, a. iliaca interna).",
            "kind": "theory",
            "ref": "229",
            "id": "gotham-atomic-anat-05-007-topic-229-topic-229-dorsum-manus",
            "sourceRefs": [
              "229"
            ]
          },
          {
            "title": "Topic 230 — Topic 230 — Palma manus",
            "guide": "### Day 5 | **Sat 5 Dec** | Forearm and hand (8 topics)\n **Topics:** 38 · 39 · 227 · 228 · 17 · 40 · 229 · 230\n **Opener (maximum 20 minutes):** D4 + D2 anchors, then a **10-pin mini-check on D1–D4**.\n **Two sittings:** Sitting A is the forearm (38, 39, 227, 228); Sitting B is the hand (17, 40, 229, 230). Open Sitting B with recall of Sitting A. Hardest chunk first: palmar arches and the carpal tunnel.\n\n**Tier A:**\n - **Anterior forearm muscles:**\n   - Superficial: pronator teres, flexor carpi radialis, palmaris longus, flexor carpi ulnaris.\n   - Intermediate: flexor digitorum superficialis.\n   - Deep: flexor digitorum profundus, flexor pollicis longus, pronator quadratus.\n   - Median nerve supplies all except flexor carpi ulnaris and the ulnar half of flexor digitorum profundus (ulnar nerve).\n   - n. interosseus anterior supplies flexor pollicis longus, the radial half of FDP and pronator quadratus.\n - **Lateral group:** brachioradialis, extensor carpi radialis longus and brevis (n. radialis).\n - **Posterior muscles:**\n   - Superficial: extensor digitorum, extensor digiti minimi, extensor carpi ulnaris.\n   - Deep: supinator, abductor pollicis longus, extensor pollicis brevis and longus, extensor indicis.\n   - Nerve: ramus profundus n. radialis (n. interosseus posterior).\n - **Six dorsal compartments:**\n   1. APL and EPB\n   2. ECRL and ECRB\n   3. EPL\n   4. extensor digitorum and extensor indicis\n   5. extensor digiti minimi\n   6. extensor carpi ulnaris\n - **Forearm bundles:**\n   - Radial: a. radialis with the ramus superficialis n. radialis.\n   - Ulnar: a. ulnaris with n. ulnaris under flexor carpi ulnaris.\n   - Median: n. medianus between FDS and FDP.\n   - Interosseous: a. interossea communis, n. interosseus anterior and posterior.\n - **Hand joints:**\n   - CMC of the thumb (saddle joint, allows opposition).\n   - MCP (ellipsoid), IP (hinge).\n   - Ligg. collateralia, ligg. palmaria, lig. metacarpale transversum profundum.\n - **Hand muscles** (table 5): thenar, hypothenar, adductor pollicis, lumbricales, interossei, palmaris brevis.\n   - Median nerve: thenar muscles (except adductor pollicis and the deep head of flexor pollicis brevis) and lumbricales 1–2.\n   - Ulnar nerve: everything else.\n - **Palm:**\n   - Retinaculum flexorum and canalis carpi (9 tendons and the median nerve).\n   - Canalis ulnaris (Guyon): ulnar artery and nerve.\n   - Arcus palmaris superficialis (ulnar artery, at the distal border of the extended thumb) and profundus (radial artery, about 1 cm more proximal).\n   - Digital nerves and arteries.\n   - Vaginae tendinum: bursa ulnaris and radialis, digital sheaths.\n - **Dorsum:**\n   - Ramus superficialis n. radialis, ramus dorsalis n. ulnaris.\n   - Fovea radialis (anatomical snuffbox): APL and EPB radially, EPL ulnarly; contains the radial artery and the scaphoid floor.\n   - Retinaculum extensorum.\n**Tier B:** all origins and insertions (tables 4 and 5); Parona space; thenar and midpalmar spaces; the extensor expansion.\n **Tier C:** Allen test, Froment sign, OK sign (anterior interosseous nerve), claw hand, wrist drop, carpal tunnel signs (Phalen, Tinel).\n**Practical lab (Sitting A):**\n - **Palpation:** processus styloideus radii, tendons of FCR, palmaris longus, FCU, pisiform, radial pulse.\n - **Dissection manual (forearm):**\n   - Remove the skin of the forearm and trace the cutaneous nerves and v. mediana antebrachii.\n   - Cut the fascia antebrachii and dissect the anterior muscles.\n   - Find n. ulnaris, n. medianus, a. radialis, n. interosseus anterior, a. interossea communis.\n   - Find the lateral group and the superficial branch of n. radialis.\n   - Cut the fascia and find the posterior group; open the osteofibrous channels.\n   - Find ramus profundus n. radialis, n./a. interossea posterior, a. interossea anterior.\n - **Cross-section:** draw the mid-forearm.\n**Practical lab (Sitting B):**\n - **Dorsum:** find the skin nerves, cut fascia dorsalis manus, open the retinaculum extensorum compartments, show the extensor tendons while preserving nerves.\n - **Palm:** remove the skin and show aponeurosis palmaris; find digital nn./aa. communes and proprii; show arcus palmaris superficialis, n. medianus and n. ulnaris.\n - **Deep palm:** show the retinaculum flexorum and canalis carpi; find thenar and hypothenar muscles with their innervation; cut the retinaculum and open canalis carpi and the vaginae; find lumbricales; show a. radialis and arcus palmaris profundus after cutting the dorsal interossei and adductor pollicis.\n - **Function tests:** thumb opposition, finger abduction against resistance.\n - **Weekend Tier C extras:** clinical tests above; read a wrist X-ray.\n**Pin drill:** a. radialis, a. ulnaris, n. interosseus anterior, retinaculum flexorum, canalis carpi, tendo m. flexoris carpi radialis, arcus palmaris superficialis, arcus palmaris profundus, hamulus ossis hamati, aponeurosis palmaris, **fovea radialis**, m. abductor pollicis brevis, mm. lumbricales.\n **Link-back (Day 1):** classify the thumb CMC and IP joints by axes, and explain the muscle-tendon sheath relationship (vagina synovialis).\n **Anchor drawing:** carpal tunnel cross-section and the two palmar arches.\n **Pre-read tonight (20 minutes):** names only for Day 6 (os coxae, foramina, hip muscles, a. iliaca interna).",
            "kind": "theory",
            "ref": "230",
            "id": "gotham-atomic-anat-05-008-topic-230-topic-230-palma-manus",
            "sourceRefs": [
              "230"
            ]
          },
          {
            "title": "Practical — Palpation — processus styloideus radii",
            "guide": "processus styloideus radii",
            "kind": "practical",
            "ref": "LAB-5-1",
            "id": "gotham-atomic-anat-05-009-practical-palpation-processus-styl",
            "sourceRefs": [
              "LAB-5-1"
            ]
          },
          {
            "title": "Practical — Palpation — tendons of FCR",
            "guide": "tendons of FCR",
            "kind": "practical",
            "ref": "LAB-5-2",
            "id": "gotham-atomic-anat-05-010-practical-palpation-tendons-of-fcr",
            "sourceRefs": [
              "LAB-5-2"
            ]
          },
          {
            "title": "Practical — Palpation — palmaris longus",
            "guide": "palmaris longus",
            "kind": "practical",
            "ref": "LAB-5-3",
            "id": "gotham-atomic-anat-05-011-practical-palpation-palmaris-longu",
            "sourceRefs": [
              "LAB-5-3"
            ]
          },
          {
            "title": "Practical — Palpation — FCU",
            "guide": "FCU",
            "kind": "practical",
            "ref": "LAB-5-4",
            "id": "gotham-atomic-anat-05-012-practical-palpation-fcu",
            "sourceRefs": [
              "LAB-5-4"
            ]
          },
          {
            "title": "Practical — Palpation — pisiform",
            "guide": "pisiform",
            "kind": "practical",
            "ref": "LAB-5-5",
            "id": "gotham-atomic-anat-05-013-practical-palpation-pisiform",
            "sourceRefs": [
              "LAB-5-5"
            ]
          },
          {
            "title": "Practical — Palpation — radial pulse",
            "guide": "radial pulse",
            "kind": "practical",
            "ref": "LAB-5-6",
            "id": "gotham-atomic-anat-05-014-practical-palpation-radial-pulse",
            "sourceRefs": [
              "LAB-5-6"
            ]
          },
          {
            "title": "Practical — Dissection manual (forearm) — Cut the fascia antebrachii and dissect the anterior muscle",
            "guide": "Cut the fascia antebrachii and dissect the anterior muscles.",
            "kind": "practical",
            "ref": "LAB-5-1",
            "id": "gotham-atomic-anat-05-015-practical-dissection-manual-forear",
            "sourceRefs": [
              "LAB-5-1"
            ]
          },
          {
            "title": "Practical — Dissection manual (forearm) — Find n. ulnaris, n. medianus, a. radialis, n. interosseus ",
            "guide": "Find n. ulnaris, n. medianus, a. radialis, n. interosseus anterior, a. interossea communis.",
            "kind": "practical",
            "ref": "LAB-5-2",
            "id": "gotham-atomic-anat-05-016-practical-dissection-manual-forear",
            "sourceRefs": [
              "LAB-5-2"
            ]
          },
          {
            "title": "Practical — Dissection manual (forearm) — Find the lateral group and the superficial branch of n. ra",
            "guide": "Find the lateral group and the superficial branch of n. radialis.",
            "kind": "practical",
            "ref": "LAB-5-3",
            "id": "gotham-atomic-anat-05-017-practical-dissection-manual-forear",
            "sourceRefs": [
              "LAB-5-3"
            ]
          },
          {
            "title": "Practical — Dissection manual (forearm) — Cut the fascia and find the posterior group; open the oste",
            "guide": "Cut the fascia and find the posterior group; open the osteofibrous channels.",
            "kind": "practical",
            "ref": "LAB-5-4",
            "id": "gotham-atomic-anat-05-018-practical-dissection-manual-forear",
            "sourceRefs": [
              "LAB-5-4"
            ]
          },
          {
            "title": "Practical — Dissection manual (forearm) — Find ramus profundus n. radialis, n./a. interossea posteri",
            "guide": "Find ramus profundus n. radialis, n./a. interossea posterior, a. interossea anterior.",
            "kind": "practical",
            "ref": "LAB-5-5",
            "id": "gotham-atomic-anat-05-019-practical-dissection-manual-forear",
            "sourceRefs": [
              "LAB-5-5"
            ]
          },
          {
            "title": "Practical — Cross-section",
            "guide": "draw the mid-forearm.",
            "kind": "practical",
            "ref": "LAB-5",
            "id": "gotham-atomic-anat-05-020-practical-cross-section",
            "sourceRefs": [
              "LAB-5"
            ]
          },
          {
            "title": "Practical — Dorsum",
            "guide": "find the skin nerves, cut fascia dorsalis manus, open the retinaculum extensorum compartments, show the extensor tendons while preserving nerves.",
            "kind": "practical",
            "ref": "LAB-5",
            "id": "gotham-atomic-anat-05-021-practical-dorsum",
            "sourceRefs": [
              "LAB-5"
            ]
          },
          {
            "title": "Practical — Palm",
            "guide": "remove the skin and show aponeurosis palmaris; find digital nn./aa. communes and proprii; show arcus palmaris superficialis, n. medianus and n. ulnaris.",
            "kind": "practical",
            "ref": "LAB-5",
            "id": "gotham-atomic-anat-05-022-practical-palm",
            "sourceRefs": [
              "LAB-5"
            ]
          },
          {
            "title": "Practical — Deep palm",
            "guide": "show the retinaculum flexorum and canalis carpi; find thenar and hypothenar muscles with their innervation; cut the retinaculum and open canalis carpi and the vaginae; find lumbricales; show a. radialis and arcus palmaris profundus after cutting the dorsal interossei and adductor pollicis.",
            "kind": "practical",
            "ref": "LAB-5",
            "id": "gotham-atomic-anat-05-023-practical-deep-palm",
            "sourceRefs": [
              "LAB-5"
            ]
          },
          {
            "title": "Practical — Function tests",
            "guide": "thumb opposition, finger abduction against resistance.",
            "kind": "practical",
            "ref": "LAB-5",
            "id": "gotham-atomic-anat-05-024-practical-function-tests",
            "sourceRefs": [
              "LAB-5"
            ]
          },
          {
            "title": "Practical — Weekend Tier C extras",
            "guide": "clinical tests above; read a wrist X-ray.",
            "kind": "practical",
            "ref": "LAB-5",
            "id": "gotham-atomic-anat-05-025-practical-weekend-tier-c-extras",
            "sourceRefs": [
              "LAB-5"
            ]
          },
          {
            "title": "Pin drill — daily numbered structures",
            "guide": "a. radialis, a. ulnaris, n. interosseus anterior, retinaculum flexorum, canalis carpi, tendo m. flexoris carpi radialis, arcus palmaris superficialis, arcus palmaris profundus, hamulus ossis hamati, aponeurosis palmaris, **fovea radialis**, m. abductor pollicis brevis, mm. lumbricales.\n **Link-back (Day 1):** classify the thumb CMC and IP joints by axes, and explain the muscle-tendon sheath relationship (vagina synovialis).",
            "kind": "drill",
            "ref": "PIN-D5",
            "sourceRefs": [
              "PIN-D5"
            ],
            "id": "gotham-atomic-anat-05-026-pin-drill-daily-numbered-structure"
          },
          {
            "title": "Anchor drawing — daily anatomical map",
            "guide": "carpal tunnel cross-section and the two palmar arches.\n **Pre-read tonight (20 minutes):** names only for Day 6 (os coxae, foramina, hip muscles, a. iliaca interna).",
            "kind": "drill",
            "ref": "DRAW-D5",
            "sourceRefs": [
              "DRAW-D5"
            ],
            "id": "gotham-atomic-anat-05-027-anchor-drawing-daily-anatomical-ma"
          }
        ],
        "brief": [
          [
            "Daily method",
            "Closed-book recall, regional diagrams, Latin naming and practical identification."
          ]
        ],
        "replacesRecall": false
      },
      {
        "title": "Pelvis, hip, gluteal region, femoral artery, thigh front (8 topics)",
        "load": "Heavy",
        "tasks": [
          {
            "title": "Topic 18 — Topic 18 — Pelvic connections, form and dimensions",
            "guide": "### Day 6 | **Sun 6 Dec** | Pelvis, hip, gluteal region, femoral artery, thigh front (8 topics)\n **Topics:** 18 · 106 · 19 · 41 · 231 · 105 · 42 · 232\n **Opener:** D5 + D3 anchors and Tier A.\n **Two sittings:** Sitting A is the pelvis, hip, gluteal region (18, 106, 19, 41, 231); Sitting B is the thigh (105, 42, 232). Use **template transfer**: shoulder ↔ hip, arm ↔ thigh, axilla ↔ femoral triangle.\n\n**Tier A:**\n - **Pelvis:**\n   - Os coxae (ilium, ischium, pubis), acetabulum, sacrum.\n   - Articulatio sacroiliaca, symphysis pubica.\n   - Lig. sacrotuberale and lig. sacrospinale form the foramen ischiadicum majus and minus.\n   - Pelvis major and minor, linea terminalis.\n   - Conjugata vera about 11 cm, distantia spinarum about 25 cm, distantia cristarum about 28 cm, distantia trochanterica about 31 cm, conjugata externa about 20 cm.\n - **A. iliaca interna:**\n   - Parietal: iliolumbalis, sacrales laterales, obturatoria, glutea superior, glutea inferior.\n   - Visceral: umbilicalis, vesicalis inferior, rectalis media, uterina or ductus deferentis, pudenda interna.\n - **Hip joint:**\n   - Ball-and-socket: labrum acetabulare, lig. transversum acetabuli, lig. capitis femoris.\n   - Ligg. iliofemorale (strongest), pubofemorale, ischiofemorale; zona orbicularis.\n   - Blood supply of the head: a. circumflexa femoris medialis (main), a. obturatoria (via the ligament of the head).\n - **Hip muscles** (table 6): iliopsoas, gluteus maximus/medius/minimus, tensor fasciae latae, piriformis, obturator internus and externus, gemelli, quadratus femoris.\n - **Regio glutea:**\n   - Foramen suprapiriforme: a. and n. glutea superior.\n   - Foramen infrapiriforme: n. ischiadicus, n. cutaneus femoris posterior, n. gluteus inferior, a. glutea inferior, a. pudenda interna and n. pudendus.\n - **Femoral artery:** from the external iliac (a. epigastrica inferior and a. circumflexa ilium profunda) and its own branches (epigastrica superficialis, circumflexa ilium superficialis, pudendae externae, profunda femoris, genus descendens).\n   - **A. profunda femoris:** circumflexae femoris medialis and lateralis, aa. perforantes.\n - **Thigh muscles and fascia** (table 7): anterior (sartorius, quadriceps), medial (pectineus, adductors, gracilis).\n   - Nerves: femoral (anterior group), obturator (medial group), sciatic (posterior group, tomorrow).\n   - Fascia lata, tractus iliotibialis, hiatus saphenus.\n - **Regio femoris anterior:**\n   - Trigonum femorale: inguinal ligament, sartorius, adductor longus; floor iliopsoas and pectineus.\n   - Contents lateral to medial: nerve, artery, vein, canalis femoralis.\n   - Lacuna musculorum (iliopsoas, n. femoralis) and lacuna vasorum.\n   - Canalis adductorius.\n**Tier B:** exact origins and insertions (tables 6 and 7); sex differences of the pelvis; cruciate and trochanteric anastomoses; neck-shaft angle about 125°.\n **Tier C:** Trendelenburg test; Nélaton line; hip fracture and avascular necrosis; injection quadrant (upper outer); Shenton line on X-ray.\n**Practical lab:**\n - **Palpation:** ASIS, iliac crest, pubic tubercle, ischial tuberosity, trochanter major, femoral pulse at the mid-inguinal point.\n - **Bone lab:** articulated pelvis; identify the foramina and measure the conjugata.\n - **Dissection manual:**\n   - Remove the skin and show the subcutaneous nerves and v. saphena magna.\n   - Show the muscles around the coxal joint and the branches of the lumbar and sacral plexuses.\n   - Show a. iliaca externa with a. epigastrica inferior and a. circumflexa ilium profunda; lacuna musculorum and lacuna vasorum.\n   - Dissect a. iliaca interna and its branches.\n   - Cut gluteus maximus; find the contents of both piriformis foramina; lift gluteus medius.\n   - Show the anastomosis between a. glutea superior and the ascending branch of a. circumflexa femoris lateralis.\n   - Find n. obturatorius, the medial thigh group and the canalis obturatorius.\n   - Show the fascia and tractus iliotibialis, trigonum femorale, fossa iliopectinea, canalis femoralis, n. femoralis, a. and v. femoralis and the branches of a. profunda femoris.\n - **Weekend Tier C extras:** Trendelenburg, Nélaton line and an AP hip X-ray.\n**Pin drill:** acetabulum, foramen obturatum, spina ischiadica, lig. sacrospinale, foramen ischiadicum majus, caput femoris, collum femoris, trochanter major, lig. iliofemorale, m. gluteus maximus, n. ischiadicus, a. glutea superior, trigonum femorale, lacuna vasorum, hiatus saphenus, a. profunda femoris, canalis adductorius.\n **Link-back (Day 1):** classify the hip and compare its stability with the shoulder.\n **Anchor drawing:** the piriformis and its two foramina with contents, and the femoral triangle.\n **Pre-read tonight:** names for Day 7 (femoral condyles, cruciate ligaments, fossa poplitea).",
            "kind": "theory",
            "ref": "18",
            "id": "gotham-atomic-anat-06-001-topic-18-topic-18-pelvic-connectio",
            "sourceRefs": [
              "18"
            ]
          },
          {
            "title": "Topic 106 — Femoral artery and its branches",
            "guide": "### Day 6 | **Sun 6 Dec** | Pelvis, hip, gluteal region, femoral artery, thigh front (8 topics)\n **Topics:** 18 · 106 · 19 · 41 · 231 · 105 · 42 · 232\n **Opener:** D5 + D3 anchors and Tier A.\n **Two sittings:** Sitting A is the pelvis, hip, gluteal region (18, 106, 19, 41, 231); Sitting B is the thigh (105, 42, 232). Use **template transfer**: shoulder ↔ hip, arm ↔ thigh, axilla ↔ femoral triangle.\n\n**Tier A:**\n - **Pelvis:**\n   - Os coxae (ilium, ischium, pubis), acetabulum, sacrum.\n   - Articulatio sacroiliaca, symphysis pubica.\n   - Lig. sacrotuberale and lig. sacrospinale form the foramen ischiadicum majus and minus.\n   - Pelvis major and minor, linea terminalis.\n   - Conjugata vera about 11 cm, distantia spinarum about 25 cm, distantia cristarum about 28 cm, distantia trochanterica about 31 cm, conjugata externa about 20 cm.\n - **A. iliaca interna:**\n   - Parietal: iliolumbalis, sacrales laterales, obturatoria, glutea superior, glutea inferior.\n   - Visceral: umbilicalis, vesicalis inferior, rectalis media, uterina or ductus deferentis, pudenda interna.\n - **Hip joint:**\n   - Ball-and-socket: labrum acetabulare, lig. transversum acetabuli, lig. capitis femoris.\n   - Ligg. iliofemorale (strongest), pubofemorale, ischiofemorale; zona orbicularis.\n   - Blood supply of the head: a. circumflexa femoris medialis (main), a. obturatoria (via the ligament of the head).\n - **Hip muscles** (table 6): iliopsoas, gluteus maximus/medius/minimus, tensor fasciae latae, piriformis, obturator internus and externus, gemelli, quadratus femoris.\n - **Regio glutea:**\n   - Foramen suprapiriforme: a. and n. glutea superior.\n   - Foramen infrapiriforme: n. ischiadicus, n. cutaneus femoris posterior, n. gluteus inferior, a. glutea inferior, a. pudenda interna and n. pudendus.\n - **Femoral artery:** from the external iliac (a. epigastrica inferior and a. circumflexa ilium profunda) and its own branches (epigastrica superficialis, circumflexa ilium superficialis, pudendae externae, profunda femoris, genus descendens).\n   - **A. profunda femoris:** circumflexae femoris medialis and lateralis, aa. perforantes.\n - **Thigh muscles and fascia** (table 7): anterior (sartorius, quadriceps), medial (pectineus, adductors, gracilis).\n   - Nerves: femoral (anterior group), obturator (medial group), sciatic (posterior group, tomorrow).\n   - Fascia lata, tractus iliotibialis, hiatus saphenus.\n - **Regio femoris anterior:**\n   - Trigonum femorale: inguinal ligament, sartorius, adductor longus; floor iliopsoas and pectineus.\n   - Contents lateral to medial: nerve, artery, vein, canalis femoralis.\n   - Lacuna musculorum (iliopsoas, n. femoralis) and lacuna vasorum.\n   - Canalis adductorius.\n**Tier B:** exact origins and insertions (tables 6 and 7); sex differences of the pelvis; cruciate and trochanteric anastomoses; neck-shaft angle about 125°.\n **Tier C:** Trendelenburg test; Nélaton line; hip fracture and avascular necrosis; injection quadrant (upper outer); Shenton line on X-ray.\n**Practical lab:**\n - **Palpation:** ASIS, iliac crest, pubic tubercle, ischial tuberosity, trochanter major, femoral pulse at the mid-inguinal point.\n - **Bone lab:** articulated pelvis; identify the foramina and measure the conjugata.\n - **Dissection manual:**\n   - Remove the skin and show the subcutaneous nerves and v. saphena magna.\n   - Show the muscles around the coxal joint and the branches of the lumbar and sacral plexuses.\n   - Show a. iliaca externa with a. epigastrica inferior and a. circumflexa ilium profunda; lacuna musculorum and lacuna vasorum.\n   - Dissect a. iliaca interna and its branches.\n   - Cut gluteus maximus; find the contents of both piriformis foramina; lift gluteus medius.\n   - Show the anastomosis between a. glutea superior and the ascending branch of a. circumflexa femoris lateralis.\n   - Find n. obturatorius, the medial thigh group and the canalis obturatorius.\n   - Show the fascia and tractus iliotibialis, trigonum femorale, fossa iliopectinea, canalis femoralis, n. femoralis, a. and v. femoralis and the branches of a. profunda femoris.\n - **Weekend Tier C extras:** Trendelenburg, Nélaton line and an AP hip X-ray.\n**Pin drill:** acetabulum, foramen obturatum, spina ischiadica, lig. sacrospinale, foramen ischiadicum majus, caput femoris, collum femoris, trochanter major, lig. iliofemorale, m. gluteus maximus, n. ischiadicus, a. glutea superior, trigonum femorale, lacuna vasorum, hiatus saphenus, a. profunda femoris, canalis adductorius.\n **Link-back (Day 1):** classify the hip and compare its stability with the shoulder.\n **Anchor drawing:** the piriformis and its two foramina with contents, and the femoral triangle.\n **Pre-read tonight:** names for Day 7 (femoral condyles, cruciate ligaments, fossa poplitea).",
            "kind": "theory",
            "ref": "106",
            "id": "gotham-atomic-anat-06-002-topic-106-femoral-artery-and-its-b",
            "sourceRefs": [
              "106"
            ]
          },
          {
            "title": "Topic 19 — Topic 19 — Hip joint",
            "guide": "### Day 6 | **Sun 6 Dec** | Pelvis, hip, gluteal region, femoral artery, thigh front (8 topics)\n **Topics:** 18 · 106 · 19 · 41 · 231 · 105 · 42 · 232\n **Opener:** D5 + D3 anchors and Tier A.\n **Two sittings:** Sitting A is the pelvis, hip, gluteal region (18, 106, 19, 41, 231); Sitting B is the thigh (105, 42, 232). Use **template transfer**: shoulder ↔ hip, arm ↔ thigh, axilla ↔ femoral triangle.\n\n**Tier A:**\n - **Pelvis:**\n   - Os coxae (ilium, ischium, pubis), acetabulum, sacrum.\n   - Articulatio sacroiliaca, symphysis pubica.\n   - Lig. sacrotuberale and lig. sacrospinale form the foramen ischiadicum majus and minus.\n   - Pelvis major and minor, linea terminalis.\n   - Conjugata vera about 11 cm, distantia spinarum about 25 cm, distantia cristarum about 28 cm, distantia trochanterica about 31 cm, conjugata externa about 20 cm.\n - **A. iliaca interna:**\n   - Parietal: iliolumbalis, sacrales laterales, obturatoria, glutea superior, glutea inferior.\n   - Visceral: umbilicalis, vesicalis inferior, rectalis media, uterina or ductus deferentis, pudenda interna.\n - **Hip joint:**\n   - Ball-and-socket: labrum acetabulare, lig. transversum acetabuli, lig. capitis femoris.\n   - Ligg. iliofemorale (strongest), pubofemorale, ischiofemorale; zona orbicularis.\n   - Blood supply of the head: a. circumflexa femoris medialis (main), a. obturatoria (via the ligament of the head).\n - **Hip muscles** (table 6): iliopsoas, gluteus maximus/medius/minimus, tensor fasciae latae, piriformis, obturator internus and externus, gemelli, quadratus femoris.\n - **Regio glutea:**\n   - Foramen suprapiriforme: a. and n. glutea superior.\n   - Foramen infrapiriforme: n. ischiadicus, n. cutaneus femoris posterior, n. gluteus inferior, a. glutea inferior, a. pudenda interna and n. pudendus.\n - **Femoral artery:** from the external iliac (a. epigastrica inferior and a. circumflexa ilium profunda) and its own branches (epigastrica superficialis, circumflexa ilium superficialis, pudendae externae, profunda femoris, genus descendens).\n   - **A. profunda femoris:** circumflexae femoris medialis and lateralis, aa. perforantes.\n - **Thigh muscles and fascia** (table 7): anterior (sartorius, quadriceps), medial (pectineus, adductors, gracilis).\n   - Nerves: femoral (anterior group), obturator (medial group), sciatic (posterior group, tomorrow).\n   - Fascia lata, tractus iliotibialis, hiatus saphenus.\n - **Regio femoris anterior:**\n   - Trigonum femorale: inguinal ligament, sartorius, adductor longus; floor iliopsoas and pectineus.\n   - Contents lateral to medial: nerve, artery, vein, canalis femoralis.\n   - Lacuna musculorum (iliopsoas, n. femoralis) and lacuna vasorum.\n   - Canalis adductorius.\n**Tier B:** exact origins and insertions (tables 6 and 7); sex differences of the pelvis; cruciate and trochanteric anastomoses; neck-shaft angle about 125°.\n **Tier C:** Trendelenburg test; Nélaton line; hip fracture and avascular necrosis; injection quadrant (upper outer); Shenton line on X-ray.\n**Practical lab:**\n - **Palpation:** ASIS, iliac crest, pubic tubercle, ischial tuberosity, trochanter major, femoral pulse at the mid-inguinal point.\n - **Bone lab:** articulated pelvis; identify the foramina and measure the conjugata.\n - **Dissection manual:**\n   - Remove the skin and show the subcutaneous nerves and v. saphena magna.\n   - Show the muscles around the coxal joint and the branches of the lumbar and sacral plexuses.\n   - Show a. iliaca externa with a. epigastrica inferior and a. circumflexa ilium profunda; lacuna musculorum and lacuna vasorum.\n   - Dissect a. iliaca interna and its branches.\n   - Cut gluteus maximus; find the contents of both piriformis foramina; lift gluteus medius.\n   - Show the anastomosis between a. glutea superior and the ascending branch of a. circumflexa femoris lateralis.\n   - Find n. obturatorius, the medial thigh group and the canalis obturatorius.\n   - Show the fascia and tractus iliotibialis, trigonum femorale, fossa iliopectinea, canalis femoralis, n. femoralis, a. and v. femoralis and the branches of a. profunda femoris.\n - **Weekend Tier C extras:** Trendelenburg, Nélaton line and an AP hip X-ray.\n**Pin drill:** acetabulum, foramen obturatum, spina ischiadica, lig. sacrospinale, foramen ischiadicum majus, caput femoris, collum femoris, trochanter major, lig. iliofemorale, m. gluteus maximus, n. ischiadicus, a. glutea superior, trigonum femorale, lacuna vasorum, hiatus saphenus, a. profunda femoris, canalis adductorius.\n **Link-back (Day 1):** classify the hip and compare its stability with the shoulder.\n **Anchor drawing:** the piriformis and its two foramina with contents, and the femoral triangle.\n **Pre-read tonight:** names for Day 7 (femoral condyles, cruciate ligaments, fossa poplitea).",
            "kind": "theory",
            "ref": "19",
            "id": "gotham-atomic-anat-06-003-topic-19-topic-19-hip-joint",
            "sourceRefs": [
              "19"
            ]
          },
          {
            "title": "Topic 41 — Topic 41 — Muscles around the hip joint",
            "guide": "### Day 6 | **Sun 6 Dec** | Pelvis, hip, gluteal region, femoral artery, thigh front (8 topics)\n **Topics:** 18 · 106 · 19 · 41 · 231 · 105 · 42 · 232\n **Opener:** D5 + D3 anchors and Tier A.\n **Two sittings:** Sitting A is the pelvis, hip, gluteal region (18, 106, 19, 41, 231); Sitting B is the thigh (105, 42, 232). Use **template transfer**: shoulder ↔ hip, arm ↔ thigh, axilla ↔ femoral triangle.\n\n**Tier A:**\n - **Pelvis:**\n   - Os coxae (ilium, ischium, pubis), acetabulum, sacrum.\n   - Articulatio sacroiliaca, symphysis pubica.\n   - Lig. sacrotuberale and lig. sacrospinale form the foramen ischiadicum majus and minus.\n   - Pelvis major and minor, linea terminalis.\n   - Conjugata vera about 11 cm, distantia spinarum about 25 cm, distantia cristarum about 28 cm, distantia trochanterica about 31 cm, conjugata externa about 20 cm.\n - **A. iliaca interna:**\n   - Parietal: iliolumbalis, sacrales laterales, obturatoria, glutea superior, glutea inferior.\n   - Visceral: umbilicalis, vesicalis inferior, rectalis media, uterina or ductus deferentis, pudenda interna.\n - **Hip joint:**\n   - Ball-and-socket: labrum acetabulare, lig. transversum acetabuli, lig. capitis femoris.\n   - Ligg. iliofemorale (strongest), pubofemorale, ischiofemorale; zona orbicularis.\n   - Blood supply of the head: a. circumflexa femoris medialis (main), a. obturatoria (via the ligament of the head).\n - **Hip muscles** (table 6): iliopsoas, gluteus maximus/medius/minimus, tensor fasciae latae, piriformis, obturator internus and externus, gemelli, quadratus femoris.\n - **Regio glutea:**\n   - Foramen suprapiriforme: a. and n. glutea superior.\n   - Foramen infrapiriforme: n. ischiadicus, n. cutaneus femoris posterior, n. gluteus inferior, a. glutea inferior, a. pudenda interna and n. pudendus.\n - **Femoral artery:** from the external iliac (a. epigastrica inferior and a. circumflexa ilium profunda) and its own branches (epigastrica superficialis, circumflexa ilium superficialis, pudendae externae, profunda femoris, genus descendens).\n   - **A. profunda femoris:** circumflexae femoris medialis and lateralis, aa. perforantes.\n - **Thigh muscles and fascia** (table 7): anterior (sartorius, quadriceps), medial (pectineus, adductors, gracilis).\n   - Nerves: femoral (anterior group), obturator (medial group), sciatic (posterior group, tomorrow).\n   - Fascia lata, tractus iliotibialis, hiatus saphenus.\n - **Regio femoris anterior:**\n   - Trigonum femorale: inguinal ligament, sartorius, adductor longus; floor iliopsoas and pectineus.\n   - Contents lateral to medial: nerve, artery, vein, canalis femoralis.\n   - Lacuna musculorum (iliopsoas, n. femoralis) and lacuna vasorum.\n   - Canalis adductorius.\n**Tier B:** exact origins and insertions (tables 6 and 7); sex differences of the pelvis; cruciate and trochanteric anastomoses; neck-shaft angle about 125°.\n **Tier C:** Trendelenburg test; Nélaton line; hip fracture and avascular necrosis; injection quadrant (upper outer); Shenton line on X-ray.\n**Practical lab:**\n - **Palpation:** ASIS, iliac crest, pubic tubercle, ischial tuberosity, trochanter major, femoral pulse at the mid-inguinal point.\n - **Bone lab:** articulated pelvis; identify the foramina and measure the conjugata.\n - **Dissection manual:**\n   - Remove the skin and show the subcutaneous nerves and v. saphena magna.\n   - Show the muscles around the coxal joint and the branches of the lumbar and sacral plexuses.\n   - Show a. iliaca externa with a. epigastrica inferior and a. circumflexa ilium profunda; lacuna musculorum and lacuna vasorum.\n   - Dissect a. iliaca interna and its branches.\n   - Cut gluteus maximus; find the contents of both piriformis foramina; lift gluteus medius.\n   - Show the anastomosis between a. glutea superior and the ascending branch of a. circumflexa femoris lateralis.\n   - Find n. obturatorius, the medial thigh group and the canalis obturatorius.\n   - Show the fascia and tractus iliotibialis, trigonum femorale, fossa iliopectinea, canalis femoralis, n. femoralis, a. and v. femoralis and the branches of a. profunda femoris.\n - **Weekend Tier C extras:** Trendelenburg, Nélaton line and an AP hip X-ray.\n**Pin drill:** acetabulum, foramen obturatum, spina ischiadica, lig. sacrospinale, foramen ischiadicum majus, caput femoris, collum femoris, trochanter major, lig. iliofemorale, m. gluteus maximus, n. ischiadicus, a. glutea superior, trigonum femorale, lacuna vasorum, hiatus saphenus, a. profunda femoris, canalis adductorius.\n **Link-back (Day 1):** classify the hip and compare its stability with the shoulder.\n **Anchor drawing:** the piriformis and its two foramina with contents, and the femoral triangle.\n **Pre-read tonight:** names for Day 7 (femoral condyles, cruciate ligaments, fossa poplitea).",
            "kind": "theory",
            "ref": "41",
            "id": "gotham-atomic-anat-06-004-topic-41-topic-41-muscles-around-t",
            "sourceRefs": [
              "41"
            ]
          },
          {
            "title": "Topic 231 — Topic 231 — Regio glutea",
            "guide": "### Day 6 | **Sun 6 Dec** | Pelvis, hip, gluteal region, femoral artery, thigh front (8 topics)\n **Topics:** 18 · 106 · 19 · 41 · 231 · 105 · 42 · 232\n **Opener:** D5 + D3 anchors and Tier A.\n **Two sittings:** Sitting A is the pelvis, hip, gluteal region (18, 106, 19, 41, 231); Sitting B is the thigh (105, 42, 232). Use **template transfer**: shoulder ↔ hip, arm ↔ thigh, axilla ↔ femoral triangle.\n\n**Tier A:**\n - **Pelvis:**\n   - Os coxae (ilium, ischium, pubis), acetabulum, sacrum.\n   - Articulatio sacroiliaca, symphysis pubica.\n   - Lig. sacrotuberale and lig. sacrospinale form the foramen ischiadicum majus and minus.\n   - Pelvis major and minor, linea terminalis.\n   - Conjugata vera about 11 cm, distantia spinarum about 25 cm, distantia cristarum about 28 cm, distantia trochanterica about 31 cm, conjugata externa about 20 cm.\n - **A. iliaca interna:**\n   - Parietal: iliolumbalis, sacrales laterales, obturatoria, glutea superior, glutea inferior.\n   - Visceral: umbilicalis, vesicalis inferior, rectalis media, uterina or ductus deferentis, pudenda interna.\n - **Hip joint:**\n   - Ball-and-socket: labrum acetabulare, lig. transversum acetabuli, lig. capitis femoris.\n   - Ligg. iliofemorale (strongest), pubofemorale, ischiofemorale; zona orbicularis.\n   - Blood supply of the head: a. circumflexa femoris medialis (main), a. obturatoria (via the ligament of the head).\n - **Hip muscles** (table 6): iliopsoas, gluteus maximus/medius/minimus, tensor fasciae latae, piriformis, obturator internus and externus, gemelli, quadratus femoris.\n - **Regio glutea:**\n   - Foramen suprapiriforme: a. and n. glutea superior.\n   - Foramen infrapiriforme: n. ischiadicus, n. cutaneus femoris posterior, n. gluteus inferior, a. glutea inferior, a. pudenda interna and n. pudendus.\n - **Femoral artery:** from the external iliac (a. epigastrica inferior and a. circumflexa ilium profunda) and its own branches (epigastrica superficialis, circumflexa ilium superficialis, pudendae externae, profunda femoris, genus descendens).\n   - **A. profunda femoris:** circumflexae femoris medialis and lateralis, aa. perforantes.\n - **Thigh muscles and fascia** (table 7): anterior (sartorius, quadriceps), medial (pectineus, adductors, gracilis).\n   - Nerves: femoral (anterior group), obturator (medial group), sciatic (posterior group, tomorrow).\n   - Fascia lata, tractus iliotibialis, hiatus saphenus.\n - **Regio femoris anterior:**\n   - Trigonum femorale: inguinal ligament, sartorius, adductor longus; floor iliopsoas and pectineus.\n   - Contents lateral to medial: nerve, artery, vein, canalis femoralis.\n   - Lacuna musculorum (iliopsoas, n. femoralis) and lacuna vasorum.\n   - Canalis adductorius.\n**Tier B:** exact origins and insertions (tables 6 and 7); sex differences of the pelvis; cruciate and trochanteric anastomoses; neck-shaft angle about 125°.\n **Tier C:** Trendelenburg test; Nélaton line; hip fracture and avascular necrosis; injection quadrant (upper outer); Shenton line on X-ray.\n**Practical lab:**\n - **Palpation:** ASIS, iliac crest, pubic tubercle, ischial tuberosity, trochanter major, femoral pulse at the mid-inguinal point.\n - **Bone lab:** articulated pelvis; identify the foramina and measure the conjugata.\n - **Dissection manual:**\n   - Remove the skin and show the subcutaneous nerves and v. saphena magna.\n   - Show the muscles around the coxal joint and the branches of the lumbar and sacral plexuses.\n   - Show a. iliaca externa with a. epigastrica inferior and a. circumflexa ilium profunda; lacuna musculorum and lacuna vasorum.\n   - Dissect a. iliaca interna and its branches.\n   - Cut gluteus maximus; find the contents of both piriformis foramina; lift gluteus medius.\n   - Show the anastomosis between a. glutea superior and the ascending branch of a. circumflexa femoris lateralis.\n   - Find n. obturatorius, the medial thigh group and the canalis obturatorius.\n   - Show the fascia and tractus iliotibialis, trigonum femorale, fossa iliopectinea, canalis femoralis, n. femoralis, a. and v. femoralis and the branches of a. profunda femoris.\n - **Weekend Tier C extras:** Trendelenburg, Nélaton line and an AP hip X-ray.\n**Pin drill:** acetabulum, foramen obturatum, spina ischiadica, lig. sacrospinale, foramen ischiadicum majus, caput femoris, collum femoris, trochanter major, lig. iliofemorale, m. gluteus maximus, n. ischiadicus, a. glutea superior, trigonum femorale, lacuna vasorum, hiatus saphenus, a. profunda femoris, canalis adductorius.\n **Link-back (Day 1):** classify the hip and compare its stability with the shoulder.\n **Anchor drawing:** the piriformis and its two foramina with contents, and the femoral triangle.\n **Pre-read tonight:** names for Day 7 (femoral condyles, cruciate ligaments, fossa poplitea).",
            "kind": "theory",
            "ref": "231",
            "id": "gotham-atomic-anat-06-005-topic-231-topic-231-regio-glutea",
            "sourceRefs": [
              "231"
            ]
          },
          {
            "title": "Topic 105 — Topic 105 — Iliac and femoral arteries",
            "guide": "### Day 6 | **Sun 6 Dec** | Pelvis, hip, gluteal region, femoral artery, thigh front (8 topics)\n **Topics:** 18 · 106 · 19 · 41 · 231 · 105 · 42 · 232\n **Opener:** D5 + D3 anchors and Tier A.\n **Two sittings:** Sitting A is the pelvis, hip, gluteal region (18, 106, 19, 41, 231); Sitting B is the thigh (105, 42, 232). Use **template transfer**: shoulder ↔ hip, arm ↔ thigh, axilla ↔ femoral triangle.\n\n**Tier A:**\n - **Pelvis:**\n   - Os coxae (ilium, ischium, pubis), acetabulum, sacrum.\n   - Articulatio sacroiliaca, symphysis pubica.\n   - Lig. sacrotuberale and lig. sacrospinale form the foramen ischiadicum majus and minus.\n   - Pelvis major and minor, linea terminalis.\n   - Conjugata vera about 11 cm, distantia spinarum about 25 cm, distantia cristarum about 28 cm, distantia trochanterica about 31 cm, conjugata externa about 20 cm.\n - **A. iliaca interna:**\n   - Parietal: iliolumbalis, sacrales laterales, obturatoria, glutea superior, glutea inferior.\n   - Visceral: umbilicalis, vesicalis inferior, rectalis media, uterina or ductus deferentis, pudenda interna.\n - **Hip joint:**\n   - Ball-and-socket: labrum acetabulare, lig. transversum acetabuli, lig. capitis femoris.\n   - Ligg. iliofemorale (strongest), pubofemorale, ischiofemorale; zona orbicularis.\n   - Blood supply of the head: a. circumflexa femoris medialis (main), a. obturatoria (via the ligament of the head).\n - **Hip muscles** (table 6): iliopsoas, gluteus maximus/medius/minimus, tensor fasciae latae, piriformis, obturator internus and externus, gemelli, quadratus femoris.\n - **Regio glutea:**\n   - Foramen suprapiriforme: a. and n. glutea superior.\n   - Foramen infrapiriforme: n. ischiadicus, n. cutaneus femoris posterior, n. gluteus inferior, a. glutea inferior, a. pudenda interna and n. pudendus.\n - **Femoral artery:** from the external iliac (a. epigastrica inferior and a. circumflexa ilium profunda) and its own branches (epigastrica superficialis, circumflexa ilium superficialis, pudendae externae, profunda femoris, genus descendens).\n   - **A. profunda femoris:** circumflexae femoris medialis and lateralis, aa. perforantes.\n - **Thigh muscles and fascia** (table 7): anterior (sartorius, quadriceps), medial (pectineus, adductors, gracilis).\n   - Nerves: femoral (anterior group), obturator (medial group), sciatic (posterior group, tomorrow).\n   - Fascia lata, tractus iliotibialis, hiatus saphenus.\n - **Regio femoris anterior:**\n   - Trigonum femorale: inguinal ligament, sartorius, adductor longus; floor iliopsoas and pectineus.\n   - Contents lateral to medial: nerve, artery, vein, canalis femoralis.\n   - Lacuna musculorum (iliopsoas, n. femoralis) and lacuna vasorum.\n   - Canalis adductorius.\n**Tier B:** exact origins and insertions (tables 6 and 7); sex differences of the pelvis; cruciate and trochanteric anastomoses; neck-shaft angle about 125°.\n **Tier C:** Trendelenburg test; Nélaton line; hip fracture and avascular necrosis; injection quadrant (upper outer); Shenton line on X-ray.\n**Practical lab:**\n - **Palpation:** ASIS, iliac crest, pubic tubercle, ischial tuberosity, trochanter major, femoral pulse at the mid-inguinal point.\n - **Bone lab:** articulated pelvis; identify the foramina and measure the conjugata.\n - **Dissection manual:**\n   - Remove the skin and show the subcutaneous nerves and v. saphena magna.\n   - Show the muscles around the coxal joint and the branches of the lumbar and sacral plexuses.\n   - Show a. iliaca externa with a. epigastrica inferior and a. circumflexa ilium profunda; lacuna musculorum and lacuna vasorum.\n   - Dissect a. iliaca interna and its branches.\n   - Cut gluteus maximus; find the contents of both piriformis foramina; lift gluteus medius.\n   - Show the anastomosis between a. glutea superior and the ascending branch of a. circumflexa femoris lateralis.\n   - Find n. obturatorius, the medial thigh group and the canalis obturatorius.\n   - Show the fascia and tractus iliotibialis, trigonum femorale, fossa iliopectinea, canalis femoralis, n. femoralis, a. and v. femoralis and the branches of a. profunda femoris.\n - **Weekend Tier C extras:** Trendelenburg, Nélaton line and an AP hip X-ray.\n**Pin drill:** acetabulum, foramen obturatum, spina ischiadica, lig. sacrospinale, foramen ischiadicum majus, caput femoris, collum femoris, trochanter major, lig. iliofemorale, m. gluteus maximus, n. ischiadicus, a. glutea superior, trigonum femorale, lacuna vasorum, hiatus saphenus, a. profunda femoris, canalis adductorius.\n **Link-back (Day 1):** classify the hip and compare its stability with the shoulder.\n **Anchor drawing:** the piriformis and its two foramina with contents, and the femoral triangle.\n **Pre-read tonight:** names for Day 7 (femoral condyles, cruciate ligaments, fossa poplitea).",
            "kind": "theory",
            "ref": "105",
            "id": "gotham-atomic-anat-06-006-topic-105-topic-105-iliac-and-femo",
            "sourceRefs": [
              "105"
            ]
          },
          {
            "title": "Topic 42 — Topic 42 — Thigh muscles and fascia",
            "guide": "### Day 6 | **Sun 6 Dec** | Pelvis, hip, gluteal region, femoral artery, thigh front (8 topics)\n **Topics:** 18 · 106 · 19 · 41 · 231 · 105 · 42 · 232\n **Opener:** D5 + D3 anchors and Tier A.\n **Two sittings:** Sitting A is the pelvis, hip, gluteal region (18, 106, 19, 41, 231); Sitting B is the thigh (105, 42, 232). Use **template transfer**: shoulder ↔ hip, arm ↔ thigh, axilla ↔ femoral triangle.\n\n**Tier A:**\n - **Pelvis:**\n   - Os coxae (ilium, ischium, pubis), acetabulum, sacrum.\n   - Articulatio sacroiliaca, symphysis pubica.\n   - Lig. sacrotuberale and lig. sacrospinale form the foramen ischiadicum majus and minus.\n   - Pelvis major and minor, linea terminalis.\n   - Conjugata vera about 11 cm, distantia spinarum about 25 cm, distantia cristarum about 28 cm, distantia trochanterica about 31 cm, conjugata externa about 20 cm.\n - **A. iliaca interna:**\n   - Parietal: iliolumbalis, sacrales laterales, obturatoria, glutea superior, glutea inferior.\n   - Visceral: umbilicalis, vesicalis inferior, rectalis media, uterina or ductus deferentis, pudenda interna.\n - **Hip joint:**\n   - Ball-and-socket: labrum acetabulare, lig. transversum acetabuli, lig. capitis femoris.\n   - Ligg. iliofemorale (strongest), pubofemorale, ischiofemorale; zona orbicularis.\n   - Blood supply of the head: a. circumflexa femoris medialis (main), a. obturatoria (via the ligament of the head).\n - **Hip muscles** (table 6): iliopsoas, gluteus maximus/medius/minimus, tensor fasciae latae, piriformis, obturator internus and externus, gemelli, quadratus femoris.\n - **Regio glutea:**\n   - Foramen suprapiriforme: a. and n. glutea superior.\n   - Foramen infrapiriforme: n. ischiadicus, n. cutaneus femoris posterior, n. gluteus inferior, a. glutea inferior, a. pudenda interna and n. pudendus.\n - **Femoral artery:** from the external iliac (a. epigastrica inferior and a. circumflexa ilium profunda) and its own branches (epigastrica superficialis, circumflexa ilium superficialis, pudendae externae, profunda femoris, genus descendens).\n   - **A. profunda femoris:** circumflexae femoris medialis and lateralis, aa. perforantes.\n - **Thigh muscles and fascia** (table 7): anterior (sartorius, quadriceps), medial (pectineus, adductors, gracilis).\n   - Nerves: femoral (anterior group), obturator (medial group), sciatic (posterior group, tomorrow).\n   - Fascia lata, tractus iliotibialis, hiatus saphenus.\n - **Regio femoris anterior:**\n   - Trigonum femorale: inguinal ligament, sartorius, adductor longus; floor iliopsoas and pectineus.\n   - Contents lateral to medial: nerve, artery, vein, canalis femoralis.\n   - Lacuna musculorum (iliopsoas, n. femoralis) and lacuna vasorum.\n   - Canalis adductorius.\n**Tier B:** exact origins and insertions (tables 6 and 7); sex differences of the pelvis; cruciate and trochanteric anastomoses; neck-shaft angle about 125°.\n **Tier C:** Trendelenburg test; Nélaton line; hip fracture and avascular necrosis; injection quadrant (upper outer); Shenton line on X-ray.\n**Practical lab:**\n - **Palpation:** ASIS, iliac crest, pubic tubercle, ischial tuberosity, trochanter major, femoral pulse at the mid-inguinal point.\n - **Bone lab:** articulated pelvis; identify the foramina and measure the conjugata.\n - **Dissection manual:**\n   - Remove the skin and show the subcutaneous nerves and v. saphena magna.\n   - Show the muscles around the coxal joint and the branches of the lumbar and sacral plexuses.\n   - Show a. iliaca externa with a. epigastrica inferior and a. circumflexa ilium profunda; lacuna musculorum and lacuna vasorum.\n   - Dissect a. iliaca interna and its branches.\n   - Cut gluteus maximus; find the contents of both piriformis foramina; lift gluteus medius.\n   - Show the anastomosis between a. glutea superior and the ascending branch of a. circumflexa femoris lateralis.\n   - Find n. obturatorius, the medial thigh group and the canalis obturatorius.\n   - Show the fascia and tractus iliotibialis, trigonum femorale, fossa iliopectinea, canalis femoralis, n. femoralis, a. and v. femoralis and the branches of a. profunda femoris.\n - **Weekend Tier C extras:** Trendelenburg, Nélaton line and an AP hip X-ray.\n**Pin drill:** acetabulum, foramen obturatum, spina ischiadica, lig. sacrospinale, foramen ischiadicum majus, caput femoris, collum femoris, trochanter major, lig. iliofemorale, m. gluteus maximus, n. ischiadicus, a. glutea superior, trigonum femorale, lacuna vasorum, hiatus saphenus, a. profunda femoris, canalis adductorius.\n **Link-back (Day 1):** classify the hip and compare its stability with the shoulder.\n **Anchor drawing:** the piriformis and its two foramina with contents, and the femoral triangle.\n **Pre-read tonight:** names for Day 7 (femoral condyles, cruciate ligaments, fossa poplitea).",
            "kind": "theory",
            "ref": "42",
            "id": "gotham-atomic-anat-06-007-topic-42-topic-42-thigh-muscles-an",
            "sourceRefs": [
              "42"
            ]
          },
          {
            "title": "Topic 232 — Topic 232 — Regio femoris anterior",
            "guide": "### Day 6 | **Sun 6 Dec** | Pelvis, hip, gluteal region, femoral artery, thigh front (8 topics)\n **Topics:** 18 · 106 · 19 · 41 · 231 · 105 · 42 · 232\n **Opener:** D5 + D3 anchors and Tier A.\n **Two sittings:** Sitting A is the pelvis, hip, gluteal region (18, 106, 19, 41, 231); Sitting B is the thigh (105, 42, 232). Use **template transfer**: shoulder ↔ hip, arm ↔ thigh, axilla ↔ femoral triangle.\n\n**Tier A:**\n - **Pelvis:**\n   - Os coxae (ilium, ischium, pubis), acetabulum, sacrum.\n   - Articulatio sacroiliaca, symphysis pubica.\n   - Lig. sacrotuberale and lig. sacrospinale form the foramen ischiadicum majus and minus.\n   - Pelvis major and minor, linea terminalis.\n   - Conjugata vera about 11 cm, distantia spinarum about 25 cm, distantia cristarum about 28 cm, distantia trochanterica about 31 cm, conjugata externa about 20 cm.\n - **A. iliaca interna:**\n   - Parietal: iliolumbalis, sacrales laterales, obturatoria, glutea superior, glutea inferior.\n   - Visceral: umbilicalis, vesicalis inferior, rectalis media, uterina or ductus deferentis, pudenda interna.\n - **Hip joint:**\n   - Ball-and-socket: labrum acetabulare, lig. transversum acetabuli, lig. capitis femoris.\n   - Ligg. iliofemorale (strongest), pubofemorale, ischiofemorale; zona orbicularis.\n   - Blood supply of the head: a. circumflexa femoris medialis (main), a. obturatoria (via the ligament of the head).\n - **Hip muscles** (table 6): iliopsoas, gluteus maximus/medius/minimus, tensor fasciae latae, piriformis, obturator internus and externus, gemelli, quadratus femoris.\n - **Regio glutea:**\n   - Foramen suprapiriforme: a. and n. glutea superior.\n   - Foramen infrapiriforme: n. ischiadicus, n. cutaneus femoris posterior, n. gluteus inferior, a. glutea inferior, a. pudenda interna and n. pudendus.\n - **Femoral artery:** from the external iliac (a. epigastrica inferior and a. circumflexa ilium profunda) and its own branches (epigastrica superficialis, circumflexa ilium superficialis, pudendae externae, profunda femoris, genus descendens).\n   - **A. profunda femoris:** circumflexae femoris medialis and lateralis, aa. perforantes.\n - **Thigh muscles and fascia** (table 7): anterior (sartorius, quadriceps), medial (pectineus, adductors, gracilis).\n   - Nerves: femoral (anterior group), obturator (medial group), sciatic (posterior group, tomorrow).\n   - Fascia lata, tractus iliotibialis, hiatus saphenus.\n - **Regio femoris anterior:**\n   - Trigonum femorale: inguinal ligament, sartorius, adductor longus; floor iliopsoas and pectineus.\n   - Contents lateral to medial: nerve, artery, vein, canalis femoralis.\n   - Lacuna musculorum (iliopsoas, n. femoralis) and lacuna vasorum.\n   - Canalis adductorius.\n**Tier B:** exact origins and insertions (tables 6 and 7); sex differences of the pelvis; cruciate and trochanteric anastomoses; neck-shaft angle about 125°.\n **Tier C:** Trendelenburg test; Nélaton line; hip fracture and avascular necrosis; injection quadrant (upper outer); Shenton line on X-ray.\n**Practical lab:**\n - **Palpation:** ASIS, iliac crest, pubic tubercle, ischial tuberosity, trochanter major, femoral pulse at the mid-inguinal point.\n - **Bone lab:** articulated pelvis; identify the foramina and measure the conjugata.\n - **Dissection manual:**\n   - Remove the skin and show the subcutaneous nerves and v. saphena magna.\n   - Show the muscles around the coxal joint and the branches of the lumbar and sacral plexuses.\n   - Show a. iliaca externa with a. epigastrica inferior and a. circumflexa ilium profunda; lacuna musculorum and lacuna vasorum.\n   - Dissect a. iliaca interna and its branches.\n   - Cut gluteus maximus; find the contents of both piriformis foramina; lift gluteus medius.\n   - Show the anastomosis between a. glutea superior and the ascending branch of a. circumflexa femoris lateralis.\n   - Find n. obturatorius, the medial thigh group and the canalis obturatorius.\n   - Show the fascia and tractus iliotibialis, trigonum femorale, fossa iliopectinea, canalis femoralis, n. femoralis, a. and v. femoralis and the branches of a. profunda femoris.\n - **Weekend Tier C extras:** Trendelenburg, Nélaton line and an AP hip X-ray.\n**Pin drill:** acetabulum, foramen obturatum, spina ischiadica, lig. sacrospinale, foramen ischiadicum majus, caput femoris, collum femoris, trochanter major, lig. iliofemorale, m. gluteus maximus, n. ischiadicus, a. glutea superior, trigonum femorale, lacuna vasorum, hiatus saphenus, a. profunda femoris, canalis adductorius.\n **Link-back (Day 1):** classify the hip and compare its stability with the shoulder.\n **Anchor drawing:** the piriformis and its two foramina with contents, and the femoral triangle.\n **Pre-read tonight:** names for Day 7 (femoral condyles, cruciate ligaments, fossa poplitea).",
            "kind": "theory",
            "ref": "232",
            "id": "gotham-atomic-anat-06-008-topic-232-topic-232-regio-femoris-",
            "sourceRefs": [
              "232"
            ]
          },
          {
            "title": "Practical — Palpation — ASIS",
            "guide": "ASIS",
            "kind": "practical",
            "ref": "LAB-6-1",
            "id": "gotham-atomic-anat-06-009-practical-palpation-asis",
            "sourceRefs": [
              "LAB-6-1"
            ]
          },
          {
            "title": "Practical — Palpation — iliac crest",
            "guide": "iliac crest",
            "kind": "practical",
            "ref": "LAB-6-2",
            "id": "gotham-atomic-anat-06-010-practical-palpation-iliac-crest",
            "sourceRefs": [
              "LAB-6-2"
            ]
          },
          {
            "title": "Practical — Palpation — pubic tubercle",
            "guide": "pubic tubercle",
            "kind": "practical",
            "ref": "LAB-6-3",
            "id": "gotham-atomic-anat-06-011-practical-palpation-pubic-tubercle",
            "sourceRefs": [
              "LAB-6-3"
            ]
          },
          {
            "title": "Practical — Palpation — ischial tuberosity",
            "guide": "ischial tuberosity",
            "kind": "practical",
            "ref": "LAB-6-4",
            "id": "gotham-atomic-anat-06-012-practical-palpation-ischial-tubero",
            "sourceRefs": [
              "LAB-6-4"
            ]
          },
          {
            "title": "Practical — Palpation — trochanter major",
            "guide": "trochanter major",
            "kind": "practical",
            "ref": "LAB-6-5",
            "id": "gotham-atomic-anat-06-013-practical-palpation-trochanter-maj",
            "sourceRefs": [
              "LAB-6-5"
            ]
          },
          {
            "title": "Practical — Palpation — femoral pulse at the mid-inguinal point",
            "guide": "femoral pulse at the mid-inguinal point",
            "kind": "practical",
            "ref": "LAB-6-6",
            "id": "gotham-atomic-anat-06-014-practical-palpation-femoral-pulse-",
            "sourceRefs": [
              "LAB-6-6"
            ]
          },
          {
            "title": "Practical — Bone lab",
            "guide": "articulated pelvis; identify the foramina and measure the conjugata.",
            "kind": "practical",
            "ref": "LAB-6",
            "id": "gotham-atomic-anat-06-015-practical-bone-lab",
            "sourceRefs": [
              "LAB-6"
            ]
          },
          {
            "title": "Practical — Dissection manual — Show the muscles around the coxal joint and the branches o",
            "guide": "Show the muscles around the coxal joint and the branches of the lumbar and sacral plexuses.",
            "kind": "practical",
            "ref": "LAB-6-1",
            "id": "gotham-atomic-anat-06-016-practical-dissection-manual-show-t",
            "sourceRefs": [
              "LAB-6-1"
            ]
          },
          {
            "title": "Practical — Dissection manual — Show a. iliaca externa with a. epigastrica inferior and a.",
            "guide": "Show a. iliaca externa with a. epigastrica inferior and a. circumflexa ilium profunda; lacuna musculorum and lacuna vasorum.",
            "kind": "practical",
            "ref": "LAB-6-2",
            "id": "gotham-atomic-anat-06-017-practical-dissection-manual-show-a",
            "sourceRefs": [
              "LAB-6-2"
            ]
          },
          {
            "title": "Practical — Dissection manual — Dissect a. iliaca interna and its branches.",
            "guide": "Dissect a. iliaca interna and its branches.",
            "kind": "practical",
            "ref": "LAB-6-3",
            "id": "gotham-atomic-anat-06-018-practical-dissection-manual-dissec",
            "sourceRefs": [
              "LAB-6-3"
            ]
          },
          {
            "title": "Practical — Dissection manual — Cut gluteus maximus; find the contents of both piriformis ",
            "guide": "Cut gluteus maximus; find the contents of both piriformis foramina; lift gluteus medius.",
            "kind": "practical",
            "ref": "LAB-6-4",
            "id": "gotham-atomic-anat-06-019-practical-dissection-manual-cut-gl",
            "sourceRefs": [
              "LAB-6-4"
            ]
          },
          {
            "title": "Practical — Dissection manual — Show the anastomosis between a. glutea superior and the as",
            "guide": "Show the anastomosis between a. glutea superior and the ascending branch of a. circumflexa femoris lateralis.",
            "kind": "practical",
            "ref": "LAB-6-5",
            "id": "gotham-atomic-anat-06-020-practical-dissection-manual-show-t",
            "sourceRefs": [
              "LAB-6-5"
            ]
          },
          {
            "title": "Practical — Dissection manual — Find n. obturatorius, the medial thigh group and the canal",
            "guide": "Find n. obturatorius, the medial thigh group and the canalis obturatorius.",
            "kind": "practical",
            "ref": "LAB-6-6",
            "id": "gotham-atomic-anat-06-021-practical-dissection-manual-find-n",
            "sourceRefs": [
              "LAB-6-6"
            ]
          },
          {
            "title": "Practical — Dissection manual — Show the fascia and tractus iliotibialis, trigonum femoral",
            "guide": "Show the fascia and tractus iliotibialis, trigonum femorale, fossa iliopectinea, canalis femoralis, n. femoralis, a. and v. femoralis and the branches of a. profunda femoris.",
            "kind": "practical",
            "ref": "LAB-6-7",
            "id": "gotham-atomic-anat-06-022-practical-dissection-manual-show-t",
            "sourceRefs": [
              "LAB-6-7"
            ]
          },
          {
            "title": "Practical — Weekend Tier C extras",
            "guide": "Trendelenburg, Nélaton line and an AP hip X-ray.",
            "kind": "practical",
            "ref": "LAB-6",
            "id": "gotham-atomic-anat-06-023-practical-weekend-tier-c-extras",
            "sourceRefs": [
              "LAB-6"
            ]
          },
          {
            "title": "Pin drill — daily numbered structures",
            "guide": "acetabulum, foramen obturatum, spina ischiadica, lig. sacrospinale, foramen ischiadicum majus, caput femoris, collum femoris, trochanter major, lig. iliofemorale, m. gluteus maximus, n. ischiadicus, a. glutea superior, trigonum femorale, lacuna vasorum, hiatus saphenus, a. profunda femoris, canalis adductorius.\n **Link-back (Day 1):** classify the hip and compare its stability with the shoulder.",
            "kind": "drill",
            "ref": "PIN-D6",
            "sourceRefs": [
              "PIN-D6"
            ],
            "id": "gotham-atomic-anat-06-024-pin-drill-daily-numbered-structure"
          },
          {
            "title": "Anchor drawing — daily anatomical map",
            "guide": "the piriformis and its two foramina with contents, and the femoral triangle.\n **Pre-read tonight:** names for Day 7 (femoral condyles, cruciate ligaments, fossa poplitea).",
            "kind": "drill",
            "ref": "DRAW-D6",
            "sourceRefs": [
              "DRAW-D6"
            ],
            "id": "gotham-atomic-anat-06-025-anchor-drawing-daily-anatomical-ma"
          }
        ],
        "brief": [
          [
            "Daily method",
            "Closed-book recall, regional diagrams, Latin naming and practical identification."
          ]
        ],
        "replacesRecall": false
      },
      {
        "title": "Posterior thigh, knee, leg joints, ankle",
        "load": "Standard",
        "tasks": [
          {
            "title": "Topic 233 — Topic 233 — Regio femoris posterior",
            "guide": "### Day 7 | Mon 7 Dec | Posterior thigh, knee, leg joints, ankle\n **Topics:** 233 · 20 · 234 · 21 · 22\n **Opener:** D6 + D4 anchors and Tier A.\n\n**Tier A:**\n - **Posterior thigh:** biceps femoris, semitendinosus, semimembranosus (table 7); n. ischiadicus divides into n. tibialis and n. peroneus communis.\n - **Fossa poplitea:**\n   - Borders: biceps femoris (superolateral), semitendinosus and semimembranosus (superomedial), two heads of gastrocnemius (inferior).\n   - Contents superficial to deep: n. tibialis, v. poplitea, a. poplitea; n. peroneus communis along the biceps tendon.\n   - Floor: planum popliteum, lig. popliteum obliquum, popliteus.\n   - Genicular arteries and the genicular anastomosis.\n - **Knee joint:**\n   - Condylar joint (modified hinge) with the patella.\n   - Menisci: medial (C-shaped, fixed to the tibial collateral ligament), lateral (O-shaped, more mobile).\n   - Lig. cruciatum anterius and posterius, lig. collaterale tibiale and fibulare, lig. patellae.\n   - Bursae: the suprapatellar communicates with the joint.\n   - Movements: flexion/extension and rotation when flexed. Popliteus unlocks the knee.\n - **Regio genus:** anterior (patellar tendon, bursae, n. infrapatellaris) and posterior (the fossa).\n - **Leg-bone connections:** articulatio tibiofibularis (proximal), syndesmosis tibiofibularis (distal), membrana interossea cruris.\n - **Ankle joint** (articulatio talocruralis, hinge, malleolar mortise): lig. deltoideum (medial); ligg. talofibulare anterius and posterius, calcaneofibulare (lateral). Movements: dorsiflexion and plantarflexion.\n - **Articulatio talocalcaneonavicularis:** with the subtalar joint, allows inversion and eversion. Lig. calcaneonaviculare plantare (spring ligament).\n**Tier B:** lig. transversum genus, ligg. meniscofemoralia, popliteal ligaments, sinus tarsi, lig. talocalcaneum interosseum, lig. bifurcatum, transverse tarsal joint (Chopart).\n **Tier C:** ACL and drawer test; unhappy triad; ATFL sprain; X-ray of the knee and ankle mortise.\n**Practical lab:**\n - **Palpation:** patella, tibial tuberosity, adductor tubercle, fibular head (feel n. peroneus communis), joint line, hamstring tendons, popliteal pulse (knee flexed), malleoli.\n - **Specimens:** the knee (menisci, cruciates, bursae).\n - **Dissection manual:** find the muscles around the popliteal fossa, a. poplitea and its branches, n. tibialis and n. peroneus communis; show the canalis adductorius (walls and contents: a. and v. femoralis, n. saphenus, a. and v. genus descendens).\n - **Drawing:** the popliteal fossa from memory.\n**Pin drill:** condylus medialis/lateralis femoris, eminentia intercondylaris, patella, lig. cruciatum anterius/posterius, meniscus medialis/lateralis, lig. collaterale tibiale, fossa poplitea, a. poplitea, n. peroneus communis, lig. deltoideum, lig. talofibulare anterius.\n **Link-back (Day 1):** classify the knee and ankle; compare with elbow and wrist.\n **Anchor drawing:** the popliteal fossa, and the knee in sagittal section.\n **Pre-read tonight:** names for Day 8 (leg compartments).",
            "kind": "theory",
            "ref": "233",
            "id": "gotham-atomic-anat-07-001-topic-233-topic-233-regio-femoris-",
            "sourceRefs": [
              "233"
            ]
          },
          {
            "title": "Topic 20 — Topic 20 — Knee joint",
            "guide": "### Day 7 | Mon 7 Dec | Posterior thigh, knee, leg joints, ankle\n **Topics:** 233 · 20 · 234 · 21 · 22\n **Opener:** D6 + D4 anchors and Tier A.\n\n**Tier A:**\n - **Posterior thigh:** biceps femoris, semitendinosus, semimembranosus (table 7); n. ischiadicus divides into n. tibialis and n. peroneus communis.\n - **Fossa poplitea:**\n   - Borders: biceps femoris (superolateral), semitendinosus and semimembranosus (superomedial), two heads of gastrocnemius (inferior).\n   - Contents superficial to deep: n. tibialis, v. poplitea, a. poplitea; n. peroneus communis along the biceps tendon.\n   - Floor: planum popliteum, lig. popliteum obliquum, popliteus.\n   - Genicular arteries and the genicular anastomosis.\n - **Knee joint:**\n   - Condylar joint (modified hinge) with the patella.\n   - Menisci: medial (C-shaped, fixed to the tibial collateral ligament), lateral (O-shaped, more mobile).\n   - Lig. cruciatum anterius and posterius, lig. collaterale tibiale and fibulare, lig. patellae.\n   - Bursae: the suprapatellar communicates with the joint.\n   - Movements: flexion/extension and rotation when flexed. Popliteus unlocks the knee.\n - **Regio genus:** anterior (patellar tendon, bursae, n. infrapatellaris) and posterior (the fossa).\n - **Leg-bone connections:** articulatio tibiofibularis (proximal), syndesmosis tibiofibularis (distal), membrana interossea cruris.\n - **Ankle joint** (articulatio talocruralis, hinge, malleolar mortise): lig. deltoideum (medial); ligg. talofibulare anterius and posterius, calcaneofibulare (lateral). Movements: dorsiflexion and plantarflexion.\n - **Articulatio talocalcaneonavicularis:** with the subtalar joint, allows inversion and eversion. Lig. calcaneonaviculare plantare (spring ligament).\n**Tier B:** lig. transversum genus, ligg. meniscofemoralia, popliteal ligaments, sinus tarsi, lig. talocalcaneum interosseum, lig. bifurcatum, transverse tarsal joint (Chopart).\n **Tier C:** ACL and drawer test; unhappy triad; ATFL sprain; X-ray of the knee and ankle mortise.\n**Practical lab:**\n - **Palpation:** patella, tibial tuberosity, adductor tubercle, fibular head (feel n. peroneus communis), joint line, hamstring tendons, popliteal pulse (knee flexed), malleoli.\n - **Specimens:** the knee (menisci, cruciates, bursae).\n - **Dissection manual:** find the muscles around the popliteal fossa, a. poplitea and its branches, n. tibialis and n. peroneus communis; show the canalis adductorius (walls and contents: a. and v. femoralis, n. saphenus, a. and v. genus descendens).\n - **Drawing:** the popliteal fossa from memory.\n**Pin drill:** condylus medialis/lateralis femoris, eminentia intercondylaris, patella, lig. cruciatum anterius/posterius, meniscus medialis/lateralis, lig. collaterale tibiale, fossa poplitea, a. poplitea, n. peroneus communis, lig. deltoideum, lig. talofibulare anterius.\n **Link-back (Day 1):** classify the knee and ankle; compare with elbow and wrist.\n **Anchor drawing:** the popliteal fossa, and the knee in sagittal section.\n **Pre-read tonight:** names for Day 8 (leg compartments).",
            "kind": "theory",
            "ref": "20",
            "id": "gotham-atomic-anat-07-002-topic-20-topic-20-knee-joint",
            "sourceRefs": [
              "20"
            ]
          },
          {
            "title": "Topic 234 — Topic 234 — Regio genus",
            "guide": "### Day 7 | Mon 7 Dec | Posterior thigh, knee, leg joints, ankle\n **Topics:** 233 · 20 · 234 · 21 · 22\n **Opener:** D6 + D4 anchors and Tier A.\n\n**Tier A:**\n - **Posterior thigh:** biceps femoris, semitendinosus, semimembranosus (table 7); n. ischiadicus divides into n. tibialis and n. peroneus communis.\n - **Fossa poplitea:**\n   - Borders: biceps femoris (superolateral), semitendinosus and semimembranosus (superomedial), two heads of gastrocnemius (inferior).\n   - Contents superficial to deep: n. tibialis, v. poplitea, a. poplitea; n. peroneus communis along the biceps tendon.\n   - Floor: planum popliteum, lig. popliteum obliquum, popliteus.\n   - Genicular arteries and the genicular anastomosis.\n - **Knee joint:**\n   - Condylar joint (modified hinge) with the patella.\n   - Menisci: medial (C-shaped, fixed to the tibial collateral ligament), lateral (O-shaped, more mobile).\n   - Lig. cruciatum anterius and posterius, lig. collaterale tibiale and fibulare, lig. patellae.\n   - Bursae: the suprapatellar communicates with the joint.\n   - Movements: flexion/extension and rotation when flexed. Popliteus unlocks the knee.\n - **Regio genus:** anterior (patellar tendon, bursae, n. infrapatellaris) and posterior (the fossa).\n - **Leg-bone connections:** articulatio tibiofibularis (proximal), syndesmosis tibiofibularis (distal), membrana interossea cruris.\n - **Ankle joint** (articulatio talocruralis, hinge, malleolar mortise): lig. deltoideum (medial); ligg. talofibulare anterius and posterius, calcaneofibulare (lateral). Movements: dorsiflexion and plantarflexion.\n - **Articulatio talocalcaneonavicularis:** with the subtalar joint, allows inversion and eversion. Lig. calcaneonaviculare plantare (spring ligament).\n**Tier B:** lig. transversum genus, ligg. meniscofemoralia, popliteal ligaments, sinus tarsi, lig. talocalcaneum interosseum, lig. bifurcatum, transverse tarsal joint (Chopart).\n **Tier C:** ACL and drawer test; unhappy triad; ATFL sprain; X-ray of the knee and ankle mortise.\n**Practical lab:**\n - **Palpation:** patella, tibial tuberosity, adductor tubercle, fibular head (feel n. peroneus communis), joint line, hamstring tendons, popliteal pulse (knee flexed), malleoli.\n - **Specimens:** the knee (menisci, cruciates, bursae).\n - **Dissection manual:** find the muscles around the popliteal fossa, a. poplitea and its branches, n. tibialis and n. peroneus communis; show the canalis adductorius (walls and contents: a. and v. femoralis, n. saphenus, a. and v. genus descendens).\n - **Drawing:** the popliteal fossa from memory.\n**Pin drill:** condylus medialis/lateralis femoris, eminentia intercondylaris, patella, lig. cruciatum anterius/posterius, meniscus medialis/lateralis, lig. collaterale tibiale, fossa poplitea, a. poplitea, n. peroneus communis, lig. deltoideum, lig. talofibulare anterius.\n **Link-back (Day 1):** classify the knee and ankle; compare with elbow and wrist.\n **Anchor drawing:** the popliteal fossa, and the knee in sagittal section.\n **Pre-read tonight:** names for Day 8 (leg compartments).",
            "kind": "theory",
            "ref": "234",
            "id": "gotham-atomic-anat-07-003-topic-234-topic-234-regio-genus",
            "sourceRefs": [
              "234"
            ]
          },
          {
            "title": "Topic 21 — Topic 21 — Leg bone connections and ankle",
            "guide": "### Day 7 | Mon 7 Dec | Posterior thigh, knee, leg joints, ankle\n **Topics:** 233 · 20 · 234 · 21 · 22\n **Opener:** D6 + D4 anchors and Tier A.\n\n**Tier A:**\n - **Posterior thigh:** biceps femoris, semitendinosus, semimembranosus (table 7); n. ischiadicus divides into n. tibialis and n. peroneus communis.\n - **Fossa poplitea:**\n   - Borders: biceps femoris (superolateral), semitendinosus and semimembranosus (superomedial), two heads of gastrocnemius (inferior).\n   - Contents superficial to deep: n. tibialis, v. poplitea, a. poplitea; n. peroneus communis along the biceps tendon.\n   - Floor: planum popliteum, lig. popliteum obliquum, popliteus.\n   - Genicular arteries and the genicular anastomosis.\n - **Knee joint:**\n   - Condylar joint (modified hinge) with the patella.\n   - Menisci: medial (C-shaped, fixed to the tibial collateral ligament), lateral (O-shaped, more mobile).\n   - Lig. cruciatum anterius and posterius, lig. collaterale tibiale and fibulare, lig. patellae.\n   - Bursae: the suprapatellar communicates with the joint.\n   - Movements: flexion/extension and rotation when flexed. Popliteus unlocks the knee.\n - **Regio genus:** anterior (patellar tendon, bursae, n. infrapatellaris) and posterior (the fossa).\n - **Leg-bone connections:** articulatio tibiofibularis (proximal), syndesmosis tibiofibularis (distal), membrana interossea cruris.\n - **Ankle joint** (articulatio talocruralis, hinge, malleolar mortise): lig. deltoideum (medial); ligg. talofibulare anterius and posterius, calcaneofibulare (lateral). Movements: dorsiflexion and plantarflexion.\n - **Articulatio talocalcaneonavicularis:** with the subtalar joint, allows inversion and eversion. Lig. calcaneonaviculare plantare (spring ligament).\n**Tier B:** lig. transversum genus, ligg. meniscofemoralia, popliteal ligaments, sinus tarsi, lig. talocalcaneum interosseum, lig. bifurcatum, transverse tarsal joint (Chopart).\n **Tier C:** ACL and drawer test; unhappy triad; ATFL sprain; X-ray of the knee and ankle mortise.\n**Practical lab:**\n - **Palpation:** patella, tibial tuberosity, adductor tubercle, fibular head (feel n. peroneus communis), joint line, hamstring tendons, popliteal pulse (knee flexed), malleoli.\n - **Specimens:** the knee (menisci, cruciates, bursae).\n - **Dissection manual:** find the muscles around the popliteal fossa, a. poplitea and its branches, n. tibialis and n. peroneus communis; show the canalis adductorius (walls and contents: a. and v. femoralis, n. saphenus, a. and v. genus descendens).\n - **Drawing:** the popliteal fossa from memory.\n**Pin drill:** condylus medialis/lateralis femoris, eminentia intercondylaris, patella, lig. cruciatum anterius/posterius, meniscus medialis/lateralis, lig. collaterale tibiale, fossa poplitea, a. poplitea, n. peroneus communis, lig. deltoideum, lig. talofibulare anterius.\n **Link-back (Day 1):** classify the knee and ankle; compare with elbow and wrist.\n **Anchor drawing:** the popliteal fossa, and the knee in sagittal section.\n **Pre-read tonight:** names for Day 8 (leg compartments).",
            "kind": "theory",
            "ref": "21",
            "id": "gotham-atomic-anat-07-004-topic-21-topic-21-leg-bone-connect",
            "sourceRefs": [
              "21"
            ]
          },
          {
            "title": "Topic 22 — Topic 22 — Talocalcaneonavicular joint",
            "guide": "### Day 7 | Mon 7 Dec | Posterior thigh, knee, leg joints, ankle\n **Topics:** 233 · 20 · 234 · 21 · 22\n **Opener:** D6 + D4 anchors and Tier A.\n\n**Tier A:**\n - **Posterior thigh:** biceps femoris, semitendinosus, semimembranosus (table 7); n. ischiadicus divides into n. tibialis and n. peroneus communis.\n - **Fossa poplitea:**\n   - Borders: biceps femoris (superolateral), semitendinosus and semimembranosus (superomedial), two heads of gastrocnemius (inferior).\n   - Contents superficial to deep: n. tibialis, v. poplitea, a. poplitea; n. peroneus communis along the biceps tendon.\n   - Floor: planum popliteum, lig. popliteum obliquum, popliteus.\n   - Genicular arteries and the genicular anastomosis.\n - **Knee joint:**\n   - Condylar joint (modified hinge) with the patella.\n   - Menisci: medial (C-shaped, fixed to the tibial collateral ligament), lateral (O-shaped, more mobile).\n   - Lig. cruciatum anterius and posterius, lig. collaterale tibiale and fibulare, lig. patellae.\n   - Bursae: the suprapatellar communicates with the joint.\n   - Movements: flexion/extension and rotation when flexed. Popliteus unlocks the knee.\n - **Regio genus:** anterior (patellar tendon, bursae, n. infrapatellaris) and posterior (the fossa).\n - **Leg-bone connections:** articulatio tibiofibularis (proximal), syndesmosis tibiofibularis (distal), membrana interossea cruris.\n - **Ankle joint** (articulatio talocruralis, hinge, malleolar mortise): lig. deltoideum (medial); ligg. talofibulare anterius and posterius, calcaneofibulare (lateral). Movements: dorsiflexion and plantarflexion.\n - **Articulatio talocalcaneonavicularis:** with the subtalar joint, allows inversion and eversion. Lig. calcaneonaviculare plantare (spring ligament).\n**Tier B:** lig. transversum genus, ligg. meniscofemoralia, popliteal ligaments, sinus tarsi, lig. talocalcaneum interosseum, lig. bifurcatum, transverse tarsal joint (Chopart).\n **Tier C:** ACL and drawer test; unhappy triad; ATFL sprain; X-ray of the knee and ankle mortise.\n**Practical lab:**\n - **Palpation:** patella, tibial tuberosity, adductor tubercle, fibular head (feel n. peroneus communis), joint line, hamstring tendons, popliteal pulse (knee flexed), malleoli.\n - **Specimens:** the knee (menisci, cruciates, bursae).\n - **Dissection manual:** find the muscles around the popliteal fossa, a. poplitea and its branches, n. tibialis and n. peroneus communis; show the canalis adductorius (walls and contents: a. and v. femoralis, n. saphenus, a. and v. genus descendens).\n - **Drawing:** the popliteal fossa from memory.\n**Pin drill:** condylus medialis/lateralis femoris, eminentia intercondylaris, patella, lig. cruciatum anterius/posterius, meniscus medialis/lateralis, lig. collaterale tibiale, fossa poplitea, a. poplitea, n. peroneus communis, lig. deltoideum, lig. talofibulare anterius.\n **Link-back (Day 1):** classify the knee and ankle; compare with elbow and wrist.\n **Anchor drawing:** the popliteal fossa, and the knee in sagittal section.\n **Pre-read tonight:** names for Day 8 (leg compartments).",
            "kind": "theory",
            "ref": "22",
            "id": "gotham-atomic-anat-07-005-topic-22-topic-22-talocalcaneonavi",
            "sourceRefs": [
              "22"
            ]
          },
          {
            "title": "Practical — Posterior thigh",
            "guide": "biceps femoris, semitendinosus, semimembranosus (table 7); n. ischiadicus divides into n. tibialis and n. peroneus communis.",
            "kind": "practical",
            "ref": "LAB-7",
            "id": "gotham-atomic-anat-07-006-practical-posterior-thigh",
            "sourceRefs": [
              "LAB-7"
            ]
          },
          {
            "title": "Practical — Fossa poplitea — Contents superficial to deep: n. tibialis, v. poplitea, a.",
            "guide": "Contents superficial to deep: n. tibialis, v. poplitea, a. poplitea; n. peroneus communis along the biceps tendon.",
            "kind": "practical",
            "ref": "LAB-7-1",
            "id": "gotham-atomic-anat-07-007-practical-fossa-poplitea-contents-",
            "sourceRefs": [
              "LAB-7-1"
            ]
          },
          {
            "title": "Practical — Fossa poplitea — Floor: planum popliteum, lig. popliteum obliquum, popliteu",
            "guide": "Floor: planum popliteum, lig. popliteum obliquum, popliteus.",
            "kind": "practical",
            "ref": "LAB-7-2",
            "id": "gotham-atomic-anat-07-008-practical-fossa-poplitea-floor-pla",
            "sourceRefs": [
              "LAB-7-2"
            ]
          },
          {
            "title": "Practical — Fossa poplitea — Genicular arteries and the genicular anastomosis.",
            "guide": "Genicular arteries and the genicular anastomosis.",
            "kind": "practical",
            "ref": "LAB-7-3",
            "id": "gotham-atomic-anat-07-009-practical-fossa-poplitea-genicular",
            "sourceRefs": [
              "LAB-7-3"
            ]
          },
          {
            "title": "Practical — Knee joint — Menisci: medial (C-shaped, fixed to the tibial collateral ",
            "guide": "Menisci: medial (C-shaped, fixed to the tibial collateral ligament), lateral (O-shaped, more mobile).",
            "kind": "practical",
            "ref": "LAB-7-1",
            "id": "gotham-atomic-anat-07-010-practical-knee-joint-menisci-media",
            "sourceRefs": [
              "LAB-7-1"
            ]
          },
          {
            "title": "Practical — Knee joint — Lig. cruciatum anterius and posterius, lig. collaterale ti",
            "guide": "Lig. cruciatum anterius and posterius, lig. collaterale tibiale and fibulare, lig. patellae.",
            "kind": "practical",
            "ref": "LAB-7-2",
            "id": "gotham-atomic-anat-07-011-practical-knee-joint-lig-cruciatum",
            "sourceRefs": [
              "LAB-7-2"
            ]
          },
          {
            "title": "Practical — Knee joint — Bursae: the suprapatellar communicates with the joint.",
            "guide": "Bursae: the suprapatellar communicates with the joint.",
            "kind": "practical",
            "ref": "LAB-7-3",
            "id": "gotham-atomic-anat-07-012-practical-knee-joint-bursae-the-su",
            "sourceRefs": [
              "LAB-7-3"
            ]
          },
          {
            "title": "Practical — Knee joint — Movements: flexion/extension and rotation when flexed. Pop",
            "guide": "Movements: flexion/extension and rotation when flexed. Popliteus unlocks the knee.",
            "kind": "practical",
            "ref": "LAB-7-4",
            "id": "gotham-atomic-anat-07-013-practical-knee-joint-movements-fle",
            "sourceRefs": [
              "LAB-7-4"
            ]
          },
          {
            "title": "Practical — Regio genus",
            "guide": "anterior (patellar tendon, bursae, n. infrapatellaris) and posterior (the fossa).",
            "kind": "practical",
            "ref": "LAB-7",
            "id": "gotham-atomic-anat-07-014-practical-regio-genus",
            "sourceRefs": [
              "LAB-7"
            ]
          },
          {
            "title": "Practical — Leg-bone connections",
            "guide": "articulatio tibiofibularis (proximal), syndesmosis tibiofibularis (distal), membrana interossea cruris.\n - **Ankle joint** (articulatio talocruralis, hinge, malleolar mortise): lig. deltoideum (medial); ligg. talofibulare anterius and posterius, calcaneofibulare (lateral). Movements: dorsiflexion and plantarflexion.",
            "kind": "practical",
            "ref": "LAB-7",
            "id": "gotham-atomic-anat-07-015-practical-leg-bone-connections",
            "sourceRefs": [
              "LAB-7"
            ]
          },
          {
            "title": "Practical — Articulatio talocalcaneonavicularis",
            "guide": "with the subtalar joint, allows inversion and eversion. Lig. calcaneonaviculare plantare (spring ligament).",
            "kind": "practical",
            "ref": "LAB-7",
            "id": "gotham-atomic-anat-07-016-practical-articulatio-talocalcaneo",
            "sourceRefs": [
              "LAB-7"
            ]
          },
          {
            "title": "Practical — Palpation — patella",
            "guide": "patella",
            "kind": "practical",
            "ref": "LAB-7-1",
            "id": "gotham-atomic-anat-07-017-practical-palpation-patella",
            "sourceRefs": [
              "LAB-7-1"
            ]
          },
          {
            "title": "Practical — Palpation — tibial tuberosity",
            "guide": "tibial tuberosity",
            "kind": "practical",
            "ref": "LAB-7-2",
            "id": "gotham-atomic-anat-07-018-practical-palpation-tibial-tuberos",
            "sourceRefs": [
              "LAB-7-2"
            ]
          },
          {
            "title": "Practical — Palpation — adductor tubercle",
            "guide": "adductor tubercle",
            "kind": "practical",
            "ref": "LAB-7-3",
            "id": "gotham-atomic-anat-07-019-practical-palpation-adductor-tuber",
            "sourceRefs": [
              "LAB-7-3"
            ]
          },
          {
            "title": "Practical — Palpation — fibular head (feel n. peroneus communis)",
            "guide": "fibular head (feel n. peroneus communis)",
            "kind": "practical",
            "ref": "LAB-7-4",
            "id": "gotham-atomic-anat-07-020-practical-palpation-fibular-head-f",
            "sourceRefs": [
              "LAB-7-4"
            ]
          },
          {
            "title": "Practical — Palpation — joint line",
            "guide": "joint line",
            "kind": "practical",
            "ref": "LAB-7-5",
            "id": "gotham-atomic-anat-07-021-practical-palpation-joint-line",
            "sourceRefs": [
              "LAB-7-5"
            ]
          },
          {
            "title": "Practical — Palpation — hamstring tendons",
            "guide": "hamstring tendons",
            "kind": "practical",
            "ref": "LAB-7-6",
            "id": "gotham-atomic-anat-07-022-practical-palpation-hamstring-tend",
            "sourceRefs": [
              "LAB-7-6"
            ]
          },
          {
            "title": "Practical — Palpation — popliteal pulse (knee flexed)",
            "guide": "popliteal pulse (knee flexed)",
            "kind": "practical",
            "ref": "LAB-7-7",
            "id": "gotham-atomic-anat-07-023-practical-palpation-popliteal-puls",
            "sourceRefs": [
              "LAB-7-7"
            ]
          },
          {
            "title": "Practical — Palpation — malleoli",
            "guide": "malleoli",
            "kind": "practical",
            "ref": "LAB-7-8",
            "id": "gotham-atomic-anat-07-024-practical-palpation-malleoli",
            "sourceRefs": [
              "LAB-7-8"
            ]
          },
          {
            "title": "Practical — Specimens",
            "guide": "the knee (menisci, cruciates, bursae).",
            "kind": "practical",
            "ref": "LAB-7",
            "id": "gotham-atomic-anat-07-025-practical-specimens",
            "sourceRefs": [
              "LAB-7"
            ]
          },
          {
            "title": "Practical — Dissection manual",
            "guide": "find the muscles around the popliteal fossa, a. poplitea and its branches, n. tibialis and n. peroneus communis; show the canalis adductorius (walls and contents: a. and v. femoralis, n. saphenus, a. and v. genus descendens).",
            "kind": "practical",
            "ref": "LAB-7",
            "id": "gotham-atomic-anat-07-026-practical-dissection-manual",
            "sourceRefs": [
              "LAB-7"
            ]
          },
          {
            "title": "Practical — Drawing",
            "guide": "the popliteal fossa from memory.",
            "kind": "practical",
            "ref": "LAB-7",
            "id": "gotham-atomic-anat-07-027-practical-drawing",
            "sourceRefs": [
              "LAB-7"
            ]
          },
          {
            "title": "Pin drill — daily numbered structures",
            "guide": "condylus medialis/lateralis femoris, eminentia intercondylaris, patella, lig. cruciatum anterius/posterius, meniscus medialis/lateralis, lig. collaterale tibiale, fossa poplitea, a. poplitea, n. peroneus communis, lig. deltoideum, lig. talofibulare anterius.\n **Link-back (Day 1):** classify the knee and ankle; compare with elbow and wrist.",
            "kind": "drill",
            "ref": "PIN-D7",
            "sourceRefs": [
              "PIN-D7"
            ],
            "id": "gotham-atomic-anat-07-028-pin-drill-daily-numbered-structure"
          },
          {
            "title": "Anchor drawing — daily anatomical map",
            "guide": "the popliteal fossa, and the knee in sagittal section.\n **Pre-read tonight:** names for Day 8 (leg compartments).",
            "kind": "drill",
            "ref": "DRAW-D7",
            "sourceRefs": [
              "DRAW-D7"
            ],
            "id": "gotham-atomic-anat-07-029-anchor-drawing-daily-anatomical-ma"
          }
        ],
        "brief": [
          [
            "Daily method",
            "Closed-book recall, regional diagrams, Latin naming and practical identification."
          ]
        ],
        "replacesRecall": false
      },
      {
        "title": "Leg",
        "load": "Standard",
        "tasks": [
          {
            "title": "Topic 107 — Topic 107 — Popliteal, leg and foot arteries",
            "guide": "### Day 8 | Tue 8 Dec | Leg\n **Topics:** 107 · 43 · 44 · 235\n **Opener:** D7 + D5 + **D1** (the +7-day hit on Day 1).\n\n**Tier A:**\n - **Anterior group** (n. peroneus profundus): tibialis anterior, extensor digitorum longus, extensor hallucis longus, peroneus (fibularis) tertius.\n - **Lateral group** (n. peroneus superficialis): peroneus (fibularis) longus and brevis.\n - **Posterior group** (n. tibialis): gastrocnemius, soleus, plantaris (tendo calcaneus); tibialis posterior, flexor digitorum longus, flexor hallucis longus.\n - **Fascia cruris** with its compartments and retinacula (extensorum, peroneorum, flexorum).\n - **Arteries:**\n   - a. poplitea → a. tibialis anterior (through the membrane, then a. dorsalis pedis) and a. tibialis posterior (with a. fibularis).\n   - Malleolar anastomoses.\n - **Canalis cruropopliteus (Gruber):** n. tibialis, a. tibialis posterior, a. peronea.\n - **Nerves:** n. peroneus communis divides at the fibular neck into superficialis and profundus; cutaneous nerves (saphenus, cutaneus surae medialis and lateralis, suralis).\n**Tier B:** exact origins and insertions (table 8); canalis musculoperoneus superior and inferior; arcus tendineus m. solei.\n **Tier C:** foot drop; Achilles reflex; Thompson test; compartment syndrome; heel and toe walking tests.\n**Practical lab:**\n - **Palpation:** tibial crest, fibular head, malleoli, pulses behind the medial malleolus (a. tibialis posterior) and on the dorsum of the foot (a. dorsalis pedis).\n - **Dissection manual:**\n   - Remove the skin of the leg and trace v. saphena magna and parva, n. saphenus, n. suralis, nn. cutanei surae medialis and lateralis.\n   - Remove fascia cruris; show the retinaculum.\n   - Find the superficial posterior muscles; detach the medial head of gastrocnemius.\n   - Dissect arcus tendineus m. solei; detach the soleus and move it aside without damaging the deep fascia; cut the deep layer.\n   - Trace the neurovascular bundle to the medial malleolus (n. tibialis, a. tibialis posterior and branches); canalis cruropopliteus.\n   - Dissect the anterior group, a. tibialis anterior and n. peroneus profundus.\n   - Find the lateral group; follow n. peroneus superficialis proximally.\n - **Drawing:** leg cross-section at mid-third (four compartments, bundles, bones).\n**Pin drill:** tibia, fibula, membrana interossea cruris, m. tibialis anterior, m. extensor hallucis longus, m. peroneus (fibularis) longus, m. gastrocnemius, m. soleus, tendo calcaneus, m. tibialis posterior, a. tibialis posterior, n. tibialis, n. peroneus superficialis, n. peroneus profundus, canalis cruropopliteus, retinaculum mm. extensorum.\n **Link-back (Day 1):** why do the deep leg veins have the muscle pump, and what do valves do?\n **Anchor drawing:** the leg cross-section.\n **Pre-read tonight:** names for Day 9 (foot bones, plantar layers).",
            "kind": "theory",
            "ref": "107",
            "id": "gotham-atomic-anat-08-001-topic-107-topic-107-popliteal-leg-",
            "sourceRefs": [
              "107"
            ]
          },
          {
            "title": "Topic 43 — Topic 43 — Anterior and lateral leg muscles",
            "guide": "### Day 8 | Tue 8 Dec | Leg\n **Topics:** 107 · 43 · 44 · 235\n **Opener:** D7 + D5 + **D1** (the +7-day hit on Day 1).\n\n**Tier A:**\n - **Anterior group** (n. peroneus profundus): tibialis anterior, extensor digitorum longus, extensor hallucis longus, peroneus (fibularis) tertius.\n - **Lateral group** (n. peroneus superficialis): peroneus (fibularis) longus and brevis.\n - **Posterior group** (n. tibialis): gastrocnemius, soleus, plantaris (tendo calcaneus); tibialis posterior, flexor digitorum longus, flexor hallucis longus.\n - **Fascia cruris** with its compartments and retinacula (extensorum, peroneorum, flexorum).\n - **Arteries:**\n   - a. poplitea → a. tibialis anterior (through the membrane, then a. dorsalis pedis) and a. tibialis posterior (with a. fibularis).\n   - Malleolar anastomoses.\n - **Canalis cruropopliteus (Gruber):** n. tibialis, a. tibialis posterior, a. peronea.\n - **Nerves:** n. peroneus communis divides at the fibular neck into superficialis and profundus; cutaneous nerves (saphenus, cutaneus surae medialis and lateralis, suralis).\n**Tier B:** exact origins and insertions (table 8); canalis musculoperoneus superior and inferior; arcus tendineus m. solei.\n **Tier C:** foot drop; Achilles reflex; Thompson test; compartment syndrome; heel and toe walking tests.\n**Practical lab:**\n - **Palpation:** tibial crest, fibular head, malleoli, pulses behind the medial malleolus (a. tibialis posterior) and on the dorsum of the foot (a. dorsalis pedis).\n - **Dissection manual:**\n   - Remove the skin of the leg and trace v. saphena magna and parva, n. saphenus, n. suralis, nn. cutanei surae medialis and lateralis.\n   - Remove fascia cruris; show the retinaculum.\n   - Find the superficial posterior muscles; detach the medial head of gastrocnemius.\n   - Dissect arcus tendineus m. solei; detach the soleus and move it aside without damaging the deep fascia; cut the deep layer.\n   - Trace the neurovascular bundle to the medial malleolus (n. tibialis, a. tibialis posterior and branches); canalis cruropopliteus.\n   - Dissect the anterior group, a. tibialis anterior and n. peroneus profundus.\n   - Find the lateral group; follow n. peroneus superficialis proximally.\n - **Drawing:** leg cross-section at mid-third (four compartments, bundles, bones).\n**Pin drill:** tibia, fibula, membrana interossea cruris, m. tibialis anterior, m. extensor hallucis longus, m. peroneus (fibularis) longus, m. gastrocnemius, m. soleus, tendo calcaneus, m. tibialis posterior, a. tibialis posterior, n. tibialis, n. peroneus superficialis, n. peroneus profundus, canalis cruropopliteus, retinaculum mm. extensorum.\n **Link-back (Day 1):** why do the deep leg veins have the muscle pump, and what do valves do?\n **Anchor drawing:** the leg cross-section.\n **Pre-read tonight:** names for Day 9 (foot bones, plantar layers).",
            "kind": "theory",
            "ref": "43",
            "id": "gotham-atomic-anat-08-002-topic-43-topic-43-anterior-and-lat",
            "sourceRefs": [
              "43"
            ]
          },
          {
            "title": "Topic 44 — Topic 44 — Posterior leg muscles and fascia",
            "guide": "### Day 8 | Tue 8 Dec | Leg\n **Topics:** 107 · 43 · 44 · 235\n **Opener:** D7 + D5 + **D1** (the +7-day hit on Day 1).\n\n**Tier A:**\n - **Anterior group** (n. peroneus profundus): tibialis anterior, extensor digitorum longus, extensor hallucis longus, peroneus (fibularis) tertius.\n - **Lateral group** (n. peroneus superficialis): peroneus (fibularis) longus and brevis.\n - **Posterior group** (n. tibialis): gastrocnemius, soleus, plantaris (tendo calcaneus); tibialis posterior, flexor digitorum longus, flexor hallucis longus.\n - **Fascia cruris** with its compartments and retinacula (extensorum, peroneorum, flexorum).\n - **Arteries:**\n   - a. poplitea → a. tibialis anterior (through the membrane, then a. dorsalis pedis) and a. tibialis posterior (with a. fibularis).\n   - Malleolar anastomoses.\n - **Canalis cruropopliteus (Gruber):** n. tibialis, a. tibialis posterior, a. peronea.\n - **Nerves:** n. peroneus communis divides at the fibular neck into superficialis and profundus; cutaneous nerves (saphenus, cutaneus surae medialis and lateralis, suralis).\n**Tier B:** exact origins and insertions (table 8); canalis musculoperoneus superior and inferior; arcus tendineus m. solei.\n **Tier C:** foot drop; Achilles reflex; Thompson test; compartment syndrome; heel and toe walking tests.\n**Practical lab:**\n - **Palpation:** tibial crest, fibular head, malleoli, pulses behind the medial malleolus (a. tibialis posterior) and on the dorsum of the foot (a. dorsalis pedis).\n - **Dissection manual:**\n   - Remove the skin of the leg and trace v. saphena magna and parva, n. saphenus, n. suralis, nn. cutanei surae medialis and lateralis.\n   - Remove fascia cruris; show the retinaculum.\n   - Find the superficial posterior muscles; detach the medial head of gastrocnemius.\n   - Dissect arcus tendineus m. solei; detach the soleus and move it aside without damaging the deep fascia; cut the deep layer.\n   - Trace the neurovascular bundle to the medial malleolus (n. tibialis, a. tibialis posterior and branches); canalis cruropopliteus.\n   - Dissect the anterior group, a. tibialis anterior and n. peroneus profundus.\n   - Find the lateral group; follow n. peroneus superficialis proximally.\n - **Drawing:** leg cross-section at mid-third (four compartments, bundles, bones).\n**Pin drill:** tibia, fibula, membrana interossea cruris, m. tibialis anterior, m. extensor hallucis longus, m. peroneus (fibularis) longus, m. gastrocnemius, m. soleus, tendo calcaneus, m. tibialis posterior, a. tibialis posterior, n. tibialis, n. peroneus superficialis, n. peroneus profundus, canalis cruropopliteus, retinaculum mm. extensorum.\n **Link-back (Day 1):** why do the deep leg veins have the muscle pump, and what do valves do?\n **Anchor drawing:** the leg cross-section.\n **Pre-read tonight:** names for Day 9 (foot bones, plantar layers).",
            "kind": "theory",
            "ref": "44",
            "id": "gotham-atomic-anat-08-003-topic-44-topic-44-posterior-leg-mu",
            "sourceRefs": [
              "44"
            ]
          },
          {
            "title": "Topic 235 — Topic 235 — Regio cruris",
            "guide": "### Day 8 | Tue 8 Dec | Leg\n **Topics:** 107 · 43 · 44 · 235\n **Opener:** D7 + D5 + **D1** (the +7-day hit on Day 1).\n\n**Tier A:**\n - **Anterior group** (n. peroneus profundus): tibialis anterior, extensor digitorum longus, extensor hallucis longus, peroneus (fibularis) tertius.\n - **Lateral group** (n. peroneus superficialis): peroneus (fibularis) longus and brevis.\n - **Posterior group** (n. tibialis): gastrocnemius, soleus, plantaris (tendo calcaneus); tibialis posterior, flexor digitorum longus, flexor hallucis longus.\n - **Fascia cruris** with its compartments and retinacula (extensorum, peroneorum, flexorum).\n - **Arteries:**\n   - a. poplitea → a. tibialis anterior (through the membrane, then a. dorsalis pedis) and a. tibialis posterior (with a. fibularis).\n   - Malleolar anastomoses.\n - **Canalis cruropopliteus (Gruber):** n. tibialis, a. tibialis posterior, a. peronea.\n - **Nerves:** n. peroneus communis divides at the fibular neck into superficialis and profundus; cutaneous nerves (saphenus, cutaneus surae medialis and lateralis, suralis).\n**Tier B:** exact origins and insertions (table 8); canalis musculoperoneus superior and inferior; arcus tendineus m. solei.\n **Tier C:** foot drop; Achilles reflex; Thompson test; compartment syndrome; heel and toe walking tests.\n**Practical lab:**\n - **Palpation:** tibial crest, fibular head, malleoli, pulses behind the medial malleolus (a. tibialis posterior) and on the dorsum of the foot (a. dorsalis pedis).\n - **Dissection manual:**\n   - Remove the skin of the leg and trace v. saphena magna and parva, n. saphenus, n. suralis, nn. cutanei surae medialis and lateralis.\n   - Remove fascia cruris; show the retinaculum.\n   - Find the superficial posterior muscles; detach the medial head of gastrocnemius.\n   - Dissect arcus tendineus m. solei; detach the soleus and move it aside without damaging the deep fascia; cut the deep layer.\n   - Trace the neurovascular bundle to the medial malleolus (n. tibialis, a. tibialis posterior and branches); canalis cruropopliteus.\n   - Dissect the anterior group, a. tibialis anterior and n. peroneus profundus.\n   - Find the lateral group; follow n. peroneus superficialis proximally.\n - **Drawing:** leg cross-section at mid-third (four compartments, bundles, bones).\n**Pin drill:** tibia, fibula, membrana interossea cruris, m. tibialis anterior, m. extensor hallucis longus, m. peroneus (fibularis) longus, m. gastrocnemius, m. soleus, tendo calcaneus, m. tibialis posterior, a. tibialis posterior, n. tibialis, n. peroneus superficialis, n. peroneus profundus, canalis cruropopliteus, retinaculum mm. extensorum.\n **Link-back (Day 1):** why do the deep leg veins have the muscle pump, and what do valves do?\n **Anchor drawing:** the leg cross-section.\n **Pre-read tonight:** names for Day 9 (foot bones, plantar layers).",
            "kind": "theory",
            "ref": "235",
            "id": "gotham-atomic-anat-08-004-topic-235-topic-235-regio-cruris",
            "sourceRefs": [
              "235"
            ]
          },
          {
            "title": "Practical — Palpation — tibial crest",
            "guide": "tibial crest",
            "kind": "practical",
            "ref": "LAB-8-1",
            "id": "gotham-atomic-anat-08-005-practical-palpation-tibial-crest",
            "sourceRefs": [
              "LAB-8-1"
            ]
          },
          {
            "title": "Practical — Palpation — fibular head",
            "guide": "fibular head",
            "kind": "practical",
            "ref": "LAB-8-2",
            "id": "gotham-atomic-anat-08-006-practical-palpation-fibular-head",
            "sourceRefs": [
              "LAB-8-2"
            ]
          },
          {
            "title": "Practical — Palpation — malleoli",
            "guide": "malleoli",
            "kind": "practical",
            "ref": "LAB-8-3",
            "id": "gotham-atomic-anat-08-007-practical-palpation-malleoli",
            "sourceRefs": [
              "LAB-8-3"
            ]
          },
          {
            "title": "Practical — Palpation — pulses behind the medial malleolus (a. tibialis posterior)",
            "guide": "pulses behind the medial malleolus (a. tibialis posterior) and on the dorsum of the foot (a. dorsalis pedis)",
            "kind": "practical",
            "ref": "LAB-8-4",
            "id": "gotham-atomic-anat-08-008-practical-palpation-pulses-behind-",
            "sourceRefs": [
              "LAB-8-4"
            ]
          },
          {
            "title": "Practical — Dissection manual — Remove fascia cruris; show the retinaculum.",
            "guide": "Remove fascia cruris; show the retinaculum.",
            "kind": "practical",
            "ref": "LAB-8-1",
            "id": "gotham-atomic-anat-08-009-practical-dissection-manual-remove",
            "sourceRefs": [
              "LAB-8-1"
            ]
          },
          {
            "title": "Practical — Dissection manual — Find the superficial posterior muscles; detach the medial ",
            "guide": "Find the superficial posterior muscles; detach the medial head of gastrocnemius.",
            "kind": "practical",
            "ref": "LAB-8-2",
            "id": "gotham-atomic-anat-08-010-practical-dissection-manual-find-t",
            "sourceRefs": [
              "LAB-8-2"
            ]
          },
          {
            "title": "Practical — Dissection manual — Dissect arcus tendineus m. solei; detach the soleus and mo",
            "guide": "Dissect arcus tendineus m. solei; detach the soleus and move it aside without damaging the deep fascia; cut the deep layer.",
            "kind": "practical",
            "ref": "LAB-8-3",
            "id": "gotham-atomic-anat-08-011-practical-dissection-manual-dissec",
            "sourceRefs": [
              "LAB-8-3"
            ]
          },
          {
            "title": "Practical — Dissection manual — Trace the neurovascular bundle to the medial malleolus (n.",
            "guide": "Trace the neurovascular bundle to the medial malleolus (n. tibialis, a. tibialis posterior and branches); canalis cruropopliteus.",
            "kind": "practical",
            "ref": "LAB-8-4",
            "id": "gotham-atomic-anat-08-012-practical-dissection-manual-trace-",
            "sourceRefs": [
              "LAB-8-4"
            ]
          },
          {
            "title": "Practical — Dissection manual — Dissect the anterior group, a. tibialis anterior and n. pe",
            "guide": "Dissect the anterior group, a. tibialis anterior and n. peroneus profundus.",
            "kind": "practical",
            "ref": "LAB-8-5",
            "id": "gotham-atomic-anat-08-013-practical-dissection-manual-dissec",
            "sourceRefs": [
              "LAB-8-5"
            ]
          },
          {
            "title": "Practical — Dissection manual — Find the lateral group; follow n. peroneus superficialis p",
            "guide": "Find the lateral group; follow n. peroneus superficialis proximally.",
            "kind": "practical",
            "ref": "LAB-8-6",
            "id": "gotham-atomic-anat-08-014-practical-dissection-manual-find-t",
            "sourceRefs": [
              "LAB-8-6"
            ]
          },
          {
            "title": "Practical — Drawing",
            "guide": "leg cross-section at mid-third (four compartments, bundles, bones).",
            "kind": "practical",
            "ref": "LAB-8",
            "id": "gotham-atomic-anat-08-015-practical-drawing",
            "sourceRefs": [
              "LAB-8"
            ]
          },
          {
            "title": "Pin drill — daily numbered structures",
            "guide": "tibia, fibula, membrana interossea cruris, m. tibialis anterior, m. extensor hallucis longus, m. peroneus (fibularis) longus, m. gastrocnemius, m. soleus, tendo calcaneus, m. tibialis posterior, a. tibialis posterior, n. tibialis, n. peroneus superficialis, n. peroneus profundus, canalis cruropopliteus, retinaculum mm. extensorum.\n **Link-back (Day 1):** why do the deep leg veins have the muscle pump, and what do valves do?",
            "kind": "drill",
            "ref": "PIN-D8",
            "sourceRefs": [
              "PIN-D8"
            ],
            "id": "gotham-atomic-anat-08-016-pin-drill-daily-numbered-structure"
          },
          {
            "title": "Anchor drawing — daily anatomical map",
            "guide": "the leg cross-section.\n **Pre-read tonight:** names for Day 9 (foot bones, plantar layers).",
            "kind": "drill",
            "ref": "DRAW-D8",
            "sourceRefs": [
              "DRAW-D8"
            ],
            "id": "gotham-atomic-anat-08-017-anchor-drawing-daily-anatomical-ma"
          }
        ],
        "brief": [
          [
            "Daily method",
            "Closed-book recall, regional diagrams, Latin naming and practical identification."
          ]
        ],
        "replacesRecall": false
      },
      {
        "title": "Foot",
        "load": "Standard",
        "tasks": [
          {
            "title": "Topic 23 — Topic 23 — Foot and toe joints",
            "guide": "### Day 9 | Wed 9 Dec | Foot\n **Topics:** 23 · 45 · 236 · 237\n **Opener:** D8 + D6 + D2 anchors and Tier A.\n\n**Tier A:**\n - **Foot bones:** talus, calcaneus, os naviculare, os cuboideum, three ossa cuneiformia, metatarsals, phalanges.\n - **Joints:** tarsometatarsal (Lisfranc), intermetatarsal, MTP and IP joints.\n - **Arches:** medial and lateral longitudinal, transverse. Supports: lig. plantare longum, lig. calcaneonaviculare plantare, aponeurosis plantaris, and the muscles (tibialis posterior, peroneus longus).\n - **Dorsal muscles:** extensor digitorum brevis and extensor hallucis brevis (n. peroneus profundus).\n - **Plantar muscles (four layers)** (table 9): medial (abductor hallucis, flexor hallucis brevis, adductor hallucis), lateral (abductor digiti minimi, flexor digiti minimi brevis), middle (flexor digitorum brevis, quadratus plantae, lumbricales, interossei).\n   - n. plantaris medialis supplies abductor hallucis, flexor digitorum brevis, flexor hallucis brevis and the first lumbrical; n. plantaris lateralis supplies the rest.\n - **Aponeurosis plantaris** and the vaginae tendinum.\n - **Dorsum pedis:**\n   - Skin nerves: n. peroneus superficialis (nn. cutanei dorsales medialis and intermedius), n. suralis (lateralis), n. peroneus profundus (first web space).\n   - A. dorsalis pedis: a. arcuata, a. plantaris profunda, a. metatarsea dorsalis prima.\n - **Planta pedis:** aa. plantares medialis and lateralis, arcus plantaris, digital branches.\n**Tier B:** exact attachments (table 9); crossing of the FHL and FDL tendons (Henry knot); plantar spaces.\n **Tier C:** flatfoot; footprint test; Lisfranc injury; plantar fasciitis.\n**Practical lab:**\n - **Palpation:** navicular tuberosity, sustentaculum tali, base of the fifth metatarsal, tendons at the ankle, a. dorsalis pedis (lateral to extensor hallucis longus), a. tibialis posterior.\n - **Footprint test** on paper.\n - **Dissection manual:**\n   - Dorsum: remove the skin, find the nerves, cut fascia dorsalis pedis, cut the retinaculum, show a. dorsalis pedis and n. peroneus profundus, find extensor digitorum brevis and the dorsal tendons.\n   - Planta: remove the skin, find aponeurosis plantaris, the branches of n. plantaris lateralis and aa. digitales plantares; lift the aponeurosis toward the calcaneus.\n   - Open the vaginae tendinum; move FDB aside; cut FDL; find and cut quadratus plantae.\n   - Lift adductor hallucis; show arcus plantaris, the deep branch of n. plantaris lateralis and the interossei.\n - **Bone lab:** articulate the foot and label the arches.\n**Pin drill:** talus, calcaneus, os naviculare, os cuboideum, ossa cuneiformia, tuber calcanei, sustentaculum tali, aponeurosis plantaris, m. abductor hallucis, m. flexor digitorum brevis, m. quadratus plantae, a. dorsalis pedis, arcus plantaris, n. plantaris medialis, n. plantaris lateralis, m. extensor digitorum brevis.\n **Link-back (Day 1):** compare the foot's joints and intrinsic muscles with the hand's.\n **Anchor drawing:** the plantar layers and the arch supports.\n **Pre-read tonight:** names for lymph nodes and veins (Day 10).",
            "kind": "theory",
            "ref": "23",
            "id": "gotham-atomic-anat-09-001-topic-23-topic-23-foot-and-toe-joi",
            "sourceRefs": [
              "23"
            ]
          },
          {
            "title": "Topic 45 — Topic 45 — Muscles and fascia of the foot",
            "guide": "### Day 9 | Wed 9 Dec | Foot\n **Topics:** 23 · 45 · 236 · 237\n **Opener:** D8 + D6 + D2 anchors and Tier A.\n\n**Tier A:**\n - **Foot bones:** talus, calcaneus, os naviculare, os cuboideum, three ossa cuneiformia, metatarsals, phalanges.\n - **Joints:** tarsometatarsal (Lisfranc), intermetatarsal, MTP and IP joints.\n - **Arches:** medial and lateral longitudinal, transverse. Supports: lig. plantare longum, lig. calcaneonaviculare plantare, aponeurosis plantaris, and the muscles (tibialis posterior, peroneus longus).\n - **Dorsal muscles:** extensor digitorum brevis and extensor hallucis brevis (n. peroneus profundus).\n - **Plantar muscles (four layers)** (table 9): medial (abductor hallucis, flexor hallucis brevis, adductor hallucis), lateral (abductor digiti minimi, flexor digiti minimi brevis), middle (flexor digitorum brevis, quadratus plantae, lumbricales, interossei).\n   - n. plantaris medialis supplies abductor hallucis, flexor digitorum brevis, flexor hallucis brevis and the first lumbrical; n. plantaris lateralis supplies the rest.\n - **Aponeurosis plantaris** and the vaginae tendinum.\n - **Dorsum pedis:**\n   - Skin nerves: n. peroneus superficialis (nn. cutanei dorsales medialis and intermedius), n. suralis (lateralis), n. peroneus profundus (first web space).\n   - A. dorsalis pedis: a. arcuata, a. plantaris profunda, a. metatarsea dorsalis prima.\n - **Planta pedis:** aa. plantares medialis and lateralis, arcus plantaris, digital branches.\n**Tier B:** exact attachments (table 9); crossing of the FHL and FDL tendons (Henry knot); plantar spaces.\n **Tier C:** flatfoot; footprint test; Lisfranc injury; plantar fasciitis.\n**Practical lab:**\n - **Palpation:** navicular tuberosity, sustentaculum tali, base of the fifth metatarsal, tendons at the ankle, a. dorsalis pedis (lateral to extensor hallucis longus), a. tibialis posterior.\n - **Footprint test** on paper.\n - **Dissection manual:**\n   - Dorsum: remove the skin, find the nerves, cut fascia dorsalis pedis, cut the retinaculum, show a. dorsalis pedis and n. peroneus profundus, find extensor digitorum brevis and the dorsal tendons.\n   - Planta: remove the skin, find aponeurosis plantaris, the branches of n. plantaris lateralis and aa. digitales plantares; lift the aponeurosis toward the calcaneus.\n   - Open the vaginae tendinum; move FDB aside; cut FDL; find and cut quadratus plantae.\n   - Lift adductor hallucis; show arcus plantaris, the deep branch of n. plantaris lateralis and the interossei.\n - **Bone lab:** articulate the foot and label the arches.\n**Pin drill:** talus, calcaneus, os naviculare, os cuboideum, ossa cuneiformia, tuber calcanei, sustentaculum tali, aponeurosis plantaris, m. abductor hallucis, m. flexor digitorum brevis, m. quadratus plantae, a. dorsalis pedis, arcus plantaris, n. plantaris medialis, n. plantaris lateralis, m. extensor digitorum brevis.\n **Link-back (Day 1):** compare the foot's joints and intrinsic muscles with the hand's.\n **Anchor drawing:** the plantar layers and the arch supports.\n **Pre-read tonight:** names for lymph nodes and veins (Day 10).",
            "kind": "theory",
            "ref": "45",
            "id": "gotham-atomic-anat-09-002-topic-45-topic-45-muscles-and-fasc",
            "sourceRefs": [
              "45"
            ]
          },
          {
            "title": "Topic 236 — Topic 236 — Dorsum pedis",
            "guide": "### Day 9 | Wed 9 Dec | Foot\n **Topics:** 23 · 45 · 236 · 237\n **Opener:** D8 + D6 + D2 anchors and Tier A.\n\n**Tier A:**\n - **Foot bones:** talus, calcaneus, os naviculare, os cuboideum, three ossa cuneiformia, metatarsals, phalanges.\n - **Joints:** tarsometatarsal (Lisfranc), intermetatarsal, MTP and IP joints.\n - **Arches:** medial and lateral longitudinal, transverse. Supports: lig. plantare longum, lig. calcaneonaviculare plantare, aponeurosis plantaris, and the muscles (tibialis posterior, peroneus longus).\n - **Dorsal muscles:** extensor digitorum brevis and extensor hallucis brevis (n. peroneus profundus).\n - **Plantar muscles (four layers)** (table 9): medial (abductor hallucis, flexor hallucis brevis, adductor hallucis), lateral (abductor digiti minimi, flexor digiti minimi brevis), middle (flexor digitorum brevis, quadratus plantae, lumbricales, interossei).\n   - n. plantaris medialis supplies abductor hallucis, flexor digitorum brevis, flexor hallucis brevis and the first lumbrical; n. plantaris lateralis supplies the rest.\n - **Aponeurosis plantaris** and the vaginae tendinum.\n - **Dorsum pedis:**\n   - Skin nerves: n. peroneus superficialis (nn. cutanei dorsales medialis and intermedius), n. suralis (lateralis), n. peroneus profundus (first web space).\n   - A. dorsalis pedis: a. arcuata, a. plantaris profunda, a. metatarsea dorsalis prima.\n - **Planta pedis:** aa. plantares medialis and lateralis, arcus plantaris, digital branches.\n**Tier B:** exact attachments (table 9); crossing of the FHL and FDL tendons (Henry knot); plantar spaces.\n **Tier C:** flatfoot; footprint test; Lisfranc injury; plantar fasciitis.\n**Practical lab:**\n - **Palpation:** navicular tuberosity, sustentaculum tali, base of the fifth metatarsal, tendons at the ankle, a. dorsalis pedis (lateral to extensor hallucis longus), a. tibialis posterior.\n - **Footprint test** on paper.\n - **Dissection manual:**\n   - Dorsum: remove the skin, find the nerves, cut fascia dorsalis pedis, cut the retinaculum, show a. dorsalis pedis and n. peroneus profundus, find extensor digitorum brevis and the dorsal tendons.\n   - Planta: remove the skin, find aponeurosis plantaris, the branches of n. plantaris lateralis and aa. digitales plantares; lift the aponeurosis toward the calcaneus.\n   - Open the vaginae tendinum; move FDB aside; cut FDL; find and cut quadratus plantae.\n   - Lift adductor hallucis; show arcus plantaris, the deep branch of n. plantaris lateralis and the interossei.\n - **Bone lab:** articulate the foot and label the arches.\n**Pin drill:** talus, calcaneus, os naviculare, os cuboideum, ossa cuneiformia, tuber calcanei, sustentaculum tali, aponeurosis plantaris, m. abductor hallucis, m. flexor digitorum brevis, m. quadratus plantae, a. dorsalis pedis, arcus plantaris, n. plantaris medialis, n. plantaris lateralis, m. extensor digitorum brevis.\n **Link-back (Day 1):** compare the foot's joints and intrinsic muscles with the hand's.\n **Anchor drawing:** the plantar layers and the arch supports.\n **Pre-read tonight:** names for lymph nodes and veins (Day 10).",
            "kind": "theory",
            "ref": "236",
            "id": "gotham-atomic-anat-09-003-topic-236-topic-236-dorsum-pedis",
            "sourceRefs": [
              "236"
            ]
          },
          {
            "title": "Topic 237 — Topic 237 — Planta pedis",
            "guide": "### Day 9 | Wed 9 Dec | Foot\n **Topics:** 23 · 45 · 236 · 237\n **Opener:** D8 + D6 + D2 anchors and Tier A.\n\n**Tier A:**\n - **Foot bones:** talus, calcaneus, os naviculare, os cuboideum, three ossa cuneiformia, metatarsals, phalanges.\n - **Joints:** tarsometatarsal (Lisfranc), intermetatarsal, MTP and IP joints.\n - **Arches:** medial and lateral longitudinal, transverse. Supports: lig. plantare longum, lig. calcaneonaviculare plantare, aponeurosis plantaris, and the muscles (tibialis posterior, peroneus longus).\n - **Dorsal muscles:** extensor digitorum brevis and extensor hallucis brevis (n. peroneus profundus).\n - **Plantar muscles (four layers)** (table 9): medial (abductor hallucis, flexor hallucis brevis, adductor hallucis), lateral (abductor digiti minimi, flexor digiti minimi brevis), middle (flexor digitorum brevis, quadratus plantae, lumbricales, interossei).\n   - n. plantaris medialis supplies abductor hallucis, flexor digitorum brevis, flexor hallucis brevis and the first lumbrical; n. plantaris lateralis supplies the rest.\n - **Aponeurosis plantaris** and the vaginae tendinum.\n - **Dorsum pedis:**\n   - Skin nerves: n. peroneus superficialis (nn. cutanei dorsales medialis and intermedius), n. suralis (lateralis), n. peroneus profundus (first web space).\n   - A. dorsalis pedis: a. arcuata, a. plantaris profunda, a. metatarsea dorsalis prima.\n - **Planta pedis:** aa. plantares medialis and lateralis, arcus plantaris, digital branches.\n**Tier B:** exact attachments (table 9); crossing of the FHL and FDL tendons (Henry knot); plantar spaces.\n **Tier C:** flatfoot; footprint test; Lisfranc injury; plantar fasciitis.\n**Practical lab:**\n - **Palpation:** navicular tuberosity, sustentaculum tali, base of the fifth metatarsal, tendons at the ankle, a. dorsalis pedis (lateral to extensor hallucis longus), a. tibialis posterior.\n - **Footprint test** on paper.\n - **Dissection manual:**\n   - Dorsum: remove the skin, find the nerves, cut fascia dorsalis pedis, cut the retinaculum, show a. dorsalis pedis and n. peroneus profundus, find extensor digitorum brevis and the dorsal tendons.\n   - Planta: remove the skin, find aponeurosis plantaris, the branches of n. plantaris lateralis and aa. digitales plantares; lift the aponeurosis toward the calcaneus.\n   - Open the vaginae tendinum; move FDB aside; cut FDL; find and cut quadratus plantae.\n   - Lift adductor hallucis; show arcus plantaris, the deep branch of n. plantaris lateralis and the interossei.\n - **Bone lab:** articulate the foot and label the arches.\n**Pin drill:** talus, calcaneus, os naviculare, os cuboideum, ossa cuneiformia, tuber calcanei, sustentaculum tali, aponeurosis plantaris, m. abductor hallucis, m. flexor digitorum brevis, m. quadratus plantae, a. dorsalis pedis, arcus plantaris, n. plantaris medialis, n. plantaris lateralis, m. extensor digitorum brevis.\n **Link-back (Day 1):** compare the foot's joints and intrinsic muscles with the hand's.\n **Anchor drawing:** the plantar layers and the arch supports.\n **Pre-read tonight:** names for lymph nodes and veins (Day 10).",
            "kind": "theory",
            "ref": "237",
            "id": "gotham-atomic-anat-09-004-topic-237-topic-237-planta-pedis",
            "sourceRefs": [
              "237"
            ]
          },
          {
            "title": "Practical — Palpation",
            "guide": "navicular tuberosity, sustentaculum tali, base of the fifth metatarsal, tendons at the ankle, a. dorsalis pedis (lateral to extensor hallucis longus), a. tibialis posterior.\n - **Footprint test** on paper.",
            "kind": "practical",
            "ref": "LAB-9",
            "id": "gotham-atomic-anat-09-005-practical-palpation",
            "sourceRefs": [
              "LAB-9"
            ]
          },
          {
            "title": "Practical — Dissection manual — Planta: remove the skin, find aponeurosis plantaris, the b",
            "guide": "Planta: remove the skin, find aponeurosis plantaris, the branches of n. plantaris lateralis and aa. digitales plantares; lift the aponeurosis toward the calcaneus.",
            "kind": "practical",
            "ref": "LAB-9-1",
            "id": "gotham-atomic-anat-09-006-practical-dissection-manual-planta",
            "sourceRefs": [
              "LAB-9-1"
            ]
          },
          {
            "title": "Practical — Dissection manual — Open the vaginae tendinum; move FDB aside; cut FDL; find a",
            "guide": "Open the vaginae tendinum; move FDB aside; cut FDL; find and cut quadratus plantae.",
            "kind": "practical",
            "ref": "LAB-9-2",
            "id": "gotham-atomic-anat-09-007-practical-dissection-manual-open-t",
            "sourceRefs": [
              "LAB-9-2"
            ]
          },
          {
            "title": "Practical — Dissection manual — Lift adductor hallucis; show arcus plantaris, the deep bra",
            "guide": "Lift adductor hallucis; show arcus plantaris, the deep branch of n. plantaris lateralis and the interossei.",
            "kind": "practical",
            "ref": "LAB-9-3",
            "id": "gotham-atomic-anat-09-008-practical-dissection-manual-lift-a",
            "sourceRefs": [
              "LAB-9-3"
            ]
          },
          {
            "title": "Practical — Bone lab",
            "guide": "articulate the foot and label the arches.",
            "kind": "practical",
            "ref": "LAB-9",
            "id": "gotham-atomic-anat-09-009-practical-bone-lab",
            "sourceRefs": [
              "LAB-9"
            ]
          },
          {
            "title": "Pin drill — daily numbered structures",
            "guide": "talus, calcaneus, os naviculare, os cuboideum, ossa cuneiformia, tuber calcanei, sustentaculum tali, aponeurosis plantaris, m. abductor hallucis, m. flexor digitorum brevis, m. quadratus plantae, a. dorsalis pedis, arcus plantaris, n. plantaris medialis, n. plantaris lateralis, m. extensor digitorum brevis.\n **Link-back (Day 1):** compare the foot's joints and intrinsic muscles with the hand's.",
            "kind": "drill",
            "ref": "PIN-D9",
            "sourceRefs": [
              "PIN-D9"
            ],
            "id": "gotham-atomic-anat-09-010-pin-drill-daily-numbered-structure"
          },
          {
            "title": "Anchor drawing — daily anatomical map",
            "guide": "the plantar layers and the arch supports.\n **Pre-read tonight:** names for lymph nodes and veins (Day 10).",
            "kind": "drill",
            "ref": "DRAW-D9",
            "sourceRefs": [
              "DRAW-D9"
            ],
            "id": "gotham-atomic-anat-09-011-anchor-drawing-daily-anatomical-ma"
          }
        ],
        "brief": [
          [
            "Daily method",
            "Closed-book recall, regional diagrams, Latin naming and practical identification."
          ]
        ],
        "replacesRecall": false
      },
      {
        "title": "Systems cut and capstone",
        "load": "Standard",
        "tasks": [
          {
            "title": "Topic 119 — Lymph of the upper limb",
            "guide": "### Day 10 | Thu 10 Dec | Systems cut and capstone\n **Topics:** 119 · 120 · 111\n **Opener:** D9 + D7 + D3, then the full-limb sweep of every anchor drawing (about 30 minutes total).\n\n**Why now:** you have learned the limbs by region. Now you cut them by system, which is the interleaving that links the venous and lymphatic pathways you met in each dissection.\n**Tier A:**\n - **Upper limb lymph:**\n   - Superficial and deep vessels; nodi cubitales (supratrochleares), then the axillary nodes (pectorales, subscapulares, laterales, centrales, apicales).\n   - Outflow: truncus subclavius → ductus thoracicus (left) or ductus lymphaticus dexter (right).\n - **Lower limb lymph:**\n   - Nodi inguinales superficiales (horizontal group for the lower trunk, perineum and buttock; vertical group along v. saphena magna).\n   - Nodi inguinales profundi (Cloquet node in the femoral canal), nodi poplitei.\n   - Drainage to nodi iliaci externi, then lumbar nodes.\n - **Veins, upper limb:** superficial (v. cephalica, v. basilica, v. mediana cubiti, v. mediana antebrachii); deep (paired veins with arteries to v. axillaris).\n - **Veins, lower limb:**\n   - V. saphena magna: anterior to the medial malleolus → hiatus saphenus → v. femoralis.\n   - V. saphena parva: behind the lateral malleolus → v. poplitea.\n   - Deep veins with their arteries; perforating veins.\n**Tier B:** tributaries of the saphenous vein at the saphenofemoral junction; axillary node levels I–III; sites of venepuncture.\n **Tier C:** varices; thrombosis; breast lymphatic drainage link; why inguinal nodes enlarge with foot infection.\n**Practical lab:**\n - **Surface work:** map the saphenofemoral junction (about 3–4 cm below and lateral to the pubic tubercle) and the axillary and inguinal node areas.\n - **Capstone integration (blank page):** homology table: shoulder ↔ hip, elbow ↔ knee, wrist ↔ ankle, hand ↔ foot; brachial plexus ↔ lumbosacral plexus; axilla ↔ femoral triangle; cubital fossa ↔ popliteal fossa.\n - **Full-limb pin mock:** 45 pins in 45 minutes (bones, joints, muscles, vessels, nerves, regions of both limbs). Score out of 45.\n - **Error triage:** sort the log into \"never knew\", \"confused\" and \"spelling\".\n - **Day 1 retest:** redraw Day 1 anchors and recite the Latin glossary from a blank page.\n## 6. End-of-Part-1 gate\n| Mock score | Action |\n |---|---|\n | ≥ 40/45 | Proceed to Part 2 as planned |\n | 36–39 | Add a 20-minute weak-spot repair to the openers of Days 11–13 |\n | < 36 | Repair daily until Day 15, and run an extra mini-mock of the weakest region at each checkpoint |\nSend me your Day 10 score and the error-log summary, and I'll tune Part 2 to your actual weak spots.\n## 7. Muscle tables (Tier B: read each the evening before its day)\n**Table 2 | Day 2–3: shoulder girdle and proper shoulder muscles**\n| Muscle | Origin | Insertion | Nerve | Function |\n |---|---|---|---|---|\n | Trapezius | Occiput, lig. nuchae, spinous processes C7–T12 | Lateral clavicle, acromion, spina scapulae | n. accessorius (+ C3–4) | Elevates, retracts, depresses, rotates scapula |\n | Levator scapulae | Transverse processes C1–C4 | Superior angle of scapula | n. dorsalis scapulae (+ C3–4) | Elevates scapula |\n | Rhomboids major/minor | Spinous processes T2–T5 / C7–T1 | Medial border of scapula | n. dorsalis scapulae | Retract scapula |\n | Serratus anterior | Ribs 1–8/9 | Medial border and inferior angle of scapula | n. thoracicus longus | Protracts, rotates upward, fixes scapula |\n | Pectoralis minor | Ribs 3–5 | Processus coracoideus | nn. pectorales medialis and lateralis | Draws scapula forward and down |\n | Subclavius | Rib 1 | Underside of clavicle | n. subclavius | Fixes clavicle |\n | Pectoralis major | Clavicle, sternum, costal cartilages 1–6, rectus sheath | Crista tuberculi majoris | nn. pectorales medialis and lateralis | Adducts, medially rotates, flexes arm |\n | Latissimus dorsi | Spinous processes T7–L5, thoracolumbar fascia, iliac crest, ribs 9–12 | Crista tuberculi minoris | n. thoracodorsalis | Adducts, extends, medially rotates arm |\n | Deltoideus | Lateral third of clavicle, acromion, spina scapulae | Tuberositas deltoidea | n. axillaris | Abducts (mainly), flexes (anterior part), extends (posterior part) |\n | Supraspinatus | Fossa supraspinata | Tuberculum majus (upper facet) | n. suprascapularis | Initiates abduction |\n | Infraspinatus | Fossa infraspinata | Tuberculum majus (middle facet) | n. suprascapularis | Lateral rotation |\n | Teres minor | Lateral border of scapula | Tuberculum majus (lower facet) | n. axillaris | Lateral rotation |\n | Teres major | Inferior angle of scapula | Crista tuberculi minoris | n. subscapularis (lower) | Medial rotation, adduction, extension |\n | Subscapularis | Fossa subscapularis | Tuberculum minus | nn. subscapulares | Medial rotation |\n**Table 3 | Day 3: arm**\n| Muscle | Origin | Insertion | Nerve | Function |\n |---|---|---|---|---|\n | Biceps brachii | Long head: tuberculum supraglenoidale; short head: processus coracoideus | Tuberositas radii, lacertus fibrosus | n. musculocutaneus | Flexes elbow, supinates |\n | Coracobrachialis | Processus coracoideus | Medial mid-humerus | n. musculocutaneus | Flexes and adducts arm |\n | Brachialis | Distal anterior humerus | Tuberositas ulnae | n. musculocutaneus (+ radial) | Flexes elbow |\n | Triceps brachii | Long head: tuberculum infraglenoidale; lateral head: above sulcus nervi radialis; medial head: below it | Olecranon | n. radialis | Extends elbow |\n | Anconeus | Lateral epicondyle | Olecranon, upper ulna | n. radialis | Extends elbow |\n**Table 4 | Day 5: forearm**\n| Muscle | Origin | Insertion | Nerve | Function |\n |---|---|---|---|---|\n | Pronator teres | Medial epicondyle, coronoid process | Mid-lateral radius | n. medianus | Pronation |\n | Flexor carpi radialis | Medial epicondyle | Base of metacarpal II | n. medianus | Flexes and abducts wrist |\n | Palmaris longus | Medial epicondyle | Aponeurosis palmaris | n. medianus | Tenses palmar aponeurosis |\n | Flexor carpi ulnaris | Medial epicondyle, olecranon | Pisiform, hamate, metacarpal V | n. ulnaris | Flexes and adducts wrist |\n | Flexor digitorum superficialis | Medial epicondyle, coronoid, radius | Middle phalanges 2–5 | n. medianus | Flexes PIP joints |\n | Flexor digitorum profundus | Anterior ulna, membrana interossea | Distal phalanges 2–5 | n. medianus (AIN, digits 2–3), n. ulnaris (digits 4–5) | Flexes DIP joints |\n | Flexor pollicis longus | Anterior radius | Distal phalanx of thumb | n. interosseus anterior | Flexes thumb |\n | Pronator quadratus | Distal ulna | Distal radius | n. interosseus anterior | Pronation |\n | Brachioradialis | Lateral supracondylar ridge | Processus styloideus radii | n. radialis | Flexes elbow (midpronation) |\n | Extensor carpi radialis longus | Lateral supracondylar ridge | Base of metacarpal II | n. radialis | Extends and abducts wrist |\n | Extensor carpi radialis brevis | Lateral epicondyle | Base of metacarpal III | n. radialis (deep branch) | Extends wrist |\n | Extensor digitorum | Lateral epicondyle | Dorsal aponeuroses of digits 2–5 | n. interosseus posterior | Extends fingers |\n | Extensor digiti minimi | Lateral epicondyle | Dorsal aponeurosis of digit 5 | n. interosseus posterior | Extends little finger |\n | Extensor carpi ulnaris | Lateral epicondyle, ulna | Base of metacarpal V | n. interosseus posterior | Extends and adducts wrist |\n | Supinator | Lateral epicondyle, supinator crest of ulna | Proximal radius | n. interosseus posterior | Supination |\n | Abductor pollicis longus | Posterior ulna and radius, membrane | Base of metacarpal I | n. interosseus posterior | Abducts thumb |\n | Extensor pollicis brevis | Posterior radius | Base of proximal phalanx of thumb | n. interosseus posterior | Extends thumb (MCP) |\n | Extensor pollicis longus | Posterior ulna | Distal phalanx of thumb | n. interosseus posterior | Extends thumb (IP) |\n | Extensor indicis | Posterior ulna | Dorsal aponeurosis of index | n. interosseus posterior | Extends index |\n**Table 5 | Day 5: hand**\n| Muscle | Origin | Insertion | Nerve | Function |\n |---|---|---|---|---|\n | Abductor pollicis brevis | Scaphoid tubercle, retinaculum, trapezium | Base of proximal phalanx, radial side | n. medianus | Abducts thumb |\n | Flexor pollicis brevis | Superficial: retinaculum, trapezium; deep: trapezoid, capitate | Base of proximal phalanx | n. medianus (superficial), n. ulnaris (deep) | Flexes thumb |\n | Opponens pollicis | Trapezium | Radial border of metacarpal I | n. medianus | Opposition |\n | Adductor pollicis | Capitate, metacarpals II–III | Ulnar base of proximal phalanx | n. ulnaris | Adducts thumb |\n | Abductor digiti minimi | Pisiform | Base of proximal phalanx V | n. ulnaris | Abducts little finger |\n | Flexor digiti minimi brevis | Hamulus ossis hamati | Base of proximal phalanx V | n. ulnaris | Flexes little finger |\n | Opponens digiti minimi | Hamulus ossis hamati | Metacarpal V | n. ulnaris | Opposition |\n | Palmaris brevis | Aponeurosis palmaris | Skin | n. ulnaris | Tenses skin |\n | Lumbricales | FDP tendons | Dorsal aponeuroses | 1–2: n. medianus; 3–4: n. ulnaris | Flex MCP, extend IP |\n | Interossei dorsales (4) | Adjacent metacarpals | Proximal phalanx, dorsal aponeurosis | n. ulnaris | Abduct (DAB) |\n | Interossei palmares (3) | Metacarpals II, IV, V | Proximal phalanx, dorsal aponeurosis | n. ulnaris | Adduct (PAD) |\n**Table 6 | Day 6: hip**\n| Muscle | Origin | Insertion | Nerve | Function |\n |---|---|---|---|---|\n | Iliopsoas | Iliac fossa; T12–L5 vertebral bodies | Trochanter minor | n. femoralis, direct lumbar branches | Flexes hip |\n | Gluteus maximus | Posterior ilium, sacrum, coccyx, lig. sacrotuberale | Tractus iliotibialis, tuberositas glutea | n. gluteus inferior | Extends and laterally rotates hip |\n | Gluteus medius | Outer ilium | Trochanter major (lateral) | n. gluteus superior | Abducts, stabilises pelvis |\n | Gluteus minimus | Outer ilium | Trochanter major (anterior) | n. gluteus superior | Abducts, medially rotates |\n | Tensor fasciae latae | ASIS | Tractus iliotibialis | n. gluteus superior | Tenses fascia lata |\n | Piriformis | Anterior sacrum | Apex of trochanter major | Sacral plexus branches | Lateral rotation |\n | Obturator internus | Inner surface of obturator membrane | Fossa trochanterica region | n. obturatorius internus | Lateral rotation |\n | Gemelli sup./inf. | Spina ischiadica / tuber ischiadicum | With obturator internus tendon | Nerves to obturator internus and quadratus | Lateral rotation |\n | Quadratus femoris | Tuber ischiadicum | Crista intertrochanterica | Nerve to quadratus femoris | Lateral rotation |\n | Obturator externus | Outer surface of obturator membrane | Fossa trochanterica | n. obturatorius | Lateral rotation |\n**Table 7 | Days 6–7: thigh**\n| Muscle | Origin | Insertion | Nerve | Function |\n |---|---|---|---|---|\n | Sartorius | ASIS | Pes anserinus (medial tibia) | n. femoralis | Flexes hip and knee, lateral rotation |\n | Rectus femoris | AIIS, acetabular roof | Patella → tuberositas tibiae | n. femoralis | Extends knee, flexes hip |\n | Vasti medialis/lateralis/intermedius | Linea aspera, femoral shaft | Patella → tuberositas tibiae | n. femoralis | Extend knee |\n | Pectineus | Pecten ossis pubis | Linea pectinea | n. femoralis (+ obturator) | Adducts, flexes hip |\n | Adductor longus | Pubis | Linea aspera | n. obturatorius | Adducts |\n | Adductor brevis | Inferior pubic ramus | Linea aspera (proximal) | n. obturatorius | Adducts |\n | Adductor magnus | Ischiopubic ramus, tuber ischiadicum | Linea aspera, tuberculum adductorium | n. obturatorius and n. tibialis | Adducts, extends |\n | Gracilis | Inferior pubic ramus | Pes anserinus | n. obturatorius | Adducts, flexes knee |\n | Biceps femoris | Long head: tuber ischiadicum; short head: linea aspera | Caput fibulae | n. tibialis (long), n. peroneus communis (short) | Flexes knee, extends hip |\n | Semitendinosus | Tuber ischiadicum | Pes anserinus | n. tibialis | Flexes knee, extends hip |\n | Semimembranosus | Tuber ischiadicum | Medial tibial condyle | n. tibialis | Flexes knee, extends hip |\n | Popliteus | Lateral femoral condyle | Posterior tibia | n. tibialis | Unlocks the knee |\n**Table 8 | Day 8: leg**\n| Muscle | Origin | Insertion | Nerve | Function |\n |---|---|---|---|---|\n | Tibialis anterior | Lateral tibia, membrane | Medial cuneiform, metatarsal I | n. peroneus profundus | Dorsiflexes, inverts |\n | Extensor hallucis longus | Mid-fibula, membrane | Distal phalanx of hallux | n. peroneus profundus | Extends hallux |\n | Extensor digitorum longus | Lateral tibial condyle, fibula | Dorsal aponeuroses of toes 2–5 | n. peroneus profundus | Extends toes |\n | Peroneus tertius | Distal fibula | Base of metatarsal V | n. peroneus profundus | Dorsiflexes, everts |\n | Peroneus longus | Fibular head, upper lateral fibula | Medial cuneiform, metatarsal I | n. peroneus superficialis | Everts, plantarflexes, supports arch |\n | Peroneus brevis | Distal fibula | Tuberosity of metatarsal V | n. peroneus superficialis | Everts |\n | Gastrocnemius | Femoral condyles | Calcaneus (tendo calcaneus) | n. tibialis | Plantarflexes, flexes knee |\n | Soleus | Fibular head, soleal line | Tendo calcaneus | n. tibialis | Plantarflexes |\n | Plantaris | Lateral supracondylar line | Calcaneus | n. tibialis | Weak plantarflexion |\n | Tibialis posterior | Membrane, posterior tibia and fibula | Navicular, cuneiforms | n. tibialis | Inverts, supports arch |\n | Flexor digitorum longus | Posterior tibia | Distal phalanges 2–5 | n. tibialis | Flexes toes |\n | Flexor hallucis longus | Posterior fibula | Distal phalanx of hallux | n. tibialis | Flexes hallux |\n**Table 9 | Day 9: foot intrinsic muscles**\n| Muscle | Nerve |\n |---|---|\n | Extensor digitorum brevis, extensor hallucis brevis | n. peroneus profundus |\n | Abductor hallucis, flexor hallucis brevis (medial head), flexor digitorum brevis, lumbrical I | n. plantaris medialis |\n | Adductor hallucis, flexor hallucis brevis (lateral head), abductor and flexor digiti minimi brevis, quadratus plantae, lumbricales II–IV, interossei | n. plantaris lateralis |\nMemorise the origins and insertions of the foot's intrinsic muscles after the nerve pattern is secure (Tier B).\n## 8. Self-rating scorecard\n| Criterion | Score | Reason |\n |---|---|---|\n | Topic coverage and logic | 9.7 | All 54 topics are covered; weekends are heavy but cohesive. |\n | Anatomical accuracy | 9.5 | Errors fixed (fovea radialis; peroneus/fibularis naming). |\n | Learning-science design | 9.6 | Retrieval, spacing, interleaving, generation, pre-testing and tiering are all built in. |\n | Revision integration | 9.7 | Capped openers, the 1-3-7 ledger, and the Part 2 rotation close the spacing gap. |\n | Practical and pin-test alignment | 9.6 | Dissection manual tasks per day, with a fallback, pin lists and palpation. |\n | Workload realism | 9.3 | Tiering and a minimum viable day help; it depends on your hours, which I assumed. |\n | Mentor quality | 9.6 | Daily 0–2 scoring, rules for missed days and failing items, and a gate at the end. |\n | **Overall** | **9.6** | |\nOne caveat: my \"9.6\" is a self-assessment. The main thing it cannot verify is whether the weekday hours I assumed match your real schedule. Tell me your hours and cadaver access, and I'll adjust Tier B/C sizing.",
            "kind": "theory",
            "ref": "119",
            "id": "gotham-atomic-anat-10-001-topic-119-lymph-of-the-upper-limb",
            "sourceRefs": [
              "119"
            ]
          },
          {
            "title": "Topic 120 — Lymph of the lower limb",
            "guide": "### Day 10 | Thu 10 Dec | Systems cut and capstone\n **Topics:** 119 · 120 · 111\n **Opener:** D9 + D7 + D3, then the full-limb sweep of every anchor drawing (about 30 minutes total).\n\n**Why now:** you have learned the limbs by region. Now you cut them by system, which is the interleaving that links the venous and lymphatic pathways you met in each dissection.\n**Tier A:**\n - **Upper limb lymph:**\n   - Superficial and deep vessels; nodi cubitales (supratrochleares), then the axillary nodes (pectorales, subscapulares, laterales, centrales, apicales).\n   - Outflow: truncus subclavius → ductus thoracicus (left) or ductus lymphaticus dexter (right).\n - **Lower limb lymph:**\n   - Nodi inguinales superficiales (horizontal group for the lower trunk, perineum and buttock; vertical group along v. saphena magna).\n   - Nodi inguinales profundi (Cloquet node in the femoral canal), nodi poplitei.\n   - Drainage to nodi iliaci externi, then lumbar nodes.\n - **Veins, upper limb:** superficial (v. cephalica, v. basilica, v. mediana cubiti, v. mediana antebrachii); deep (paired veins with arteries to v. axillaris).\n - **Veins, lower limb:**\n   - V. saphena magna: anterior to the medial malleolus → hiatus saphenus → v. femoralis.\n   - V. saphena parva: behind the lateral malleolus → v. poplitea.\n   - Deep veins with their arteries; perforating veins.\n**Tier B:** tributaries of the saphenous vein at the saphenofemoral junction; axillary node levels I–III; sites of venepuncture.\n **Tier C:** varices; thrombosis; breast lymphatic drainage link; why inguinal nodes enlarge with foot infection.\n**Practical lab:**\n - **Surface work:** map the saphenofemoral junction (about 3–4 cm below and lateral to the pubic tubercle) and the axillary and inguinal node areas.\n - **Capstone integration (blank page):** homology table: shoulder ↔ hip, elbow ↔ knee, wrist ↔ ankle, hand ↔ foot; brachial plexus ↔ lumbosacral plexus; axilla ↔ femoral triangle; cubital fossa ↔ popliteal fossa.\n - **Full-limb pin mock:** 45 pins in 45 minutes (bones, joints, muscles, vessels, nerves, regions of both limbs). Score out of 45.\n - **Error triage:** sort the log into \"never knew\", \"confused\" and \"spelling\".\n - **Day 1 retest:** redraw Day 1 anchors and recite the Latin glossary from a blank page.\n## 6. End-of-Part-1 gate\n| Mock score | Action |\n |---|---|\n | ≥ 40/45 | Proceed to Part 2 as planned |\n | 36–39 | Add a 20-minute weak-spot repair to the openers of Days 11–13 |\n | < 36 | Repair daily until Day 15, and run an extra mini-mock of the weakest region at each checkpoint |\nSend me your Day 10 score and the error-log summary, and I'll tune Part 2 to your actual weak spots.\n## 7. Muscle tables (Tier B: read each the evening before its day)\n**Table 2 | Day 2–3: shoulder girdle and proper shoulder muscles**\n| Muscle | Origin | Insertion | Nerve | Function |\n |---|---|---|---|---|\n | Trapezius | Occiput, lig. nuchae, spinous processes C7–T12 | Lateral clavicle, acromion, spina scapulae | n. accessorius (+ C3–4) | Elevates, retracts, depresses, rotates scapula |\n | Levator scapulae | Transverse processes C1–C4 | Superior angle of scapula | n. dorsalis scapulae (+ C3–4) | Elevates scapula |\n | Rhomboids major/minor | Spinous processes T2–T5 / C7–T1 | Medial border of scapula | n. dorsalis scapulae | Retract scapula |\n | Serratus anterior | Ribs 1–8/9 | Medial border and inferior angle of scapula | n. thoracicus longus | Protracts, rotates upward, fixes scapula |\n | Pectoralis minor | Ribs 3–5 | Processus coracoideus | nn. pectorales medialis and lateralis | Draws scapula forward and down |\n | Subclavius | Rib 1 | Underside of clavicle | n. subclavius | Fixes clavicle |\n | Pectoralis major | Clavicle, sternum, costal cartilages 1–6, rectus sheath | Crista tuberculi majoris | nn. pectorales medialis and lateralis | Adducts, medially rotates, flexes arm |\n | Latissimus dorsi | Spinous processes T7–L5, thoracolumbar fascia, iliac crest, ribs 9–12 | Crista tuberculi minoris | n. thoracodorsalis | Adducts, extends, medially rotates arm |\n | Deltoideus | Lateral third of clavicle, acromion, spina scapulae | Tuberositas deltoidea | n. axillaris | Abducts (mainly), flexes (anterior part), extends (posterior part) |\n | Supraspinatus | Fossa supraspinata | Tuberculum majus (upper facet) | n. suprascapularis | Initiates abduction |\n | Infraspinatus | Fossa infraspinata | Tuberculum majus (middle facet) | n. suprascapularis | Lateral rotation |\n | Teres minor | Lateral border of scapula | Tuberculum majus (lower facet) | n. axillaris | Lateral rotation |\n | Teres major | Inferior angle of scapula | Crista tuberculi minoris | n. subscapularis (lower) | Medial rotation, adduction, extension |\n | Subscapularis | Fossa subscapularis | Tuberculum minus | nn. subscapulares | Medial rotation |\n**Table 3 | Day 3: arm**\n| Muscle | Origin | Insertion | Nerve | Function |\n |---|---|---|---|---|\n | Biceps brachii | Long head: tuberculum supraglenoidale; short head: processus coracoideus | Tuberositas radii, lacertus fibrosus | n. musculocutaneus | Flexes elbow, supinates |\n | Coracobrachialis | Processus coracoideus | Medial mid-humerus | n. musculocutaneus | Flexes and adducts arm |\n | Brachialis | Distal anterior humerus | Tuberositas ulnae | n. musculocutaneus (+ radial) | Flexes elbow |\n | Triceps brachii | Long head: tuberculum infraglenoidale; lateral head: above sulcus nervi radialis; medial head: below it | Olecranon | n. radialis | Extends elbow |\n | Anconeus | Lateral epicondyle | Olecranon, upper ulna | n. radialis | Extends elbow |\n**Table 4 | Day 5: forearm**\n| Muscle | Origin | Insertion | Nerve | Function |\n |---|---|---|---|---|\n | Pronator teres | Medial epicondyle, coronoid process | Mid-lateral radius | n. medianus | Pronation |\n | Flexor carpi radialis | Medial epicondyle | Base of metacarpal II | n. medianus | Flexes and abducts wrist |\n | Palmaris longus | Medial epicondyle | Aponeurosis palmaris | n. medianus | Tenses palmar aponeurosis |\n | Flexor carpi ulnaris | Medial epicondyle, olecranon | Pisiform, hamate, metacarpal V | n. ulnaris | Flexes and adducts wrist |\n | Flexor digitorum superficialis | Medial epicondyle, coronoid, radius | Middle phalanges 2–5 | n. medianus | Flexes PIP joints |\n | Flexor digitorum profundus | Anterior ulna, membrana interossea | Distal phalanges 2–5 | n. medianus (AIN, digits 2–3), n. ulnaris (digits 4–5) | Flexes DIP joints |\n | Flexor pollicis longus | Anterior radius | Distal phalanx of thumb | n. interosseus anterior | Flexes thumb |\n | Pronator quadratus | Distal ulna | Distal radius | n. interosseus anterior | Pronation |\n | Brachioradialis | Lateral supracondylar ridge | Processus styloideus radii | n. radialis | Flexes elbow (midpronation) |\n | Extensor carpi radialis longus | Lateral supracondylar ridge | Base of metacarpal II | n. radialis | Extends and abducts wrist |\n | Extensor carpi radialis brevis | Lateral epicondyle | Base of metacarpal III | n. radialis (deep branch) | Extends wrist |\n | Extensor digitorum | Lateral epicondyle | Dorsal aponeuroses of digits 2–5 | n. interosseus posterior | Extends fingers |\n | Extensor digiti minimi | Lateral epicondyle | Dorsal aponeurosis of digit 5 | n. interosseus posterior | Extends little finger |\n | Extensor carpi ulnaris | Lateral epicondyle, ulna | Base of metacarpal V | n. interosseus posterior | Extends and adducts wrist |\n | Supinator | Lateral epicondyle, supinator crest of ulna | Proximal radius | n. interosseus posterior | Supination |\n | Abductor pollicis longus | Posterior ulna and radius, membrane | Base of metacarpal I | n. interosseus posterior | Abducts thumb |\n | Extensor pollicis brevis | Posterior radius | Base of proximal phalanx of thumb | n. interosseus posterior | Extends thumb (MCP) |\n | Extensor pollicis longus | Posterior ulna | Distal phalanx of thumb | n. interosseus posterior | Extends thumb (IP) |\n | Extensor indicis | Posterior ulna | Dorsal aponeurosis of index | n. interosseus posterior | Extends index |\n**Table 5 | Day 5: hand**\n| Muscle | Origin | Insertion | Nerve | Function |\n |---|---|---|---|---|\n | Abductor pollicis brevis | Scaphoid tubercle, retinaculum, trapezium | Base of proximal phalanx, radial side | n. medianus | Abducts thumb |\n | Flexor pollicis brevis | Superficial: retinaculum, trapezium; deep: trapezoid, capitate | Base of proximal phalanx | n. medianus (superficial), n. ulnaris (deep) | Flexes thumb |\n | Opponens pollicis | Trapezium | Radial border of metacarpal I | n. medianus | Opposition |\n | Adductor pollicis | Capitate, metacarpals II–III | Ulnar base of proximal phalanx | n. ulnaris | Adducts thumb |\n | Abductor digiti minimi | Pisiform | Base of proximal phalanx V | n. ulnaris | Abducts little finger |\n | Flexor digiti minimi brevis | Hamulus ossis hamati | Base of proximal phalanx V | n. ulnaris | Flexes little finger |\n | Opponens digiti minimi | Hamulus ossis hamati | Metacarpal V | n. ulnaris | Opposition |\n | Palmaris brevis | Aponeurosis palmaris | Skin | n. ulnaris | Tenses skin |\n | Lumbricales | FDP tendons | Dorsal aponeuroses | 1–2: n. medianus; 3–4: n. ulnaris | Flex MCP, extend IP |\n | Interossei dorsales (4) | Adjacent metacarpals | Proximal phalanx, dorsal aponeurosis | n. ulnaris | Abduct (DAB) |\n | Interossei palmares (3) | Metacarpals II, IV, V | Proximal phalanx, dorsal aponeurosis | n. ulnaris | Adduct (PAD) |\n**Table 6 | Day 6: hip**\n| Muscle | Origin | Insertion | Nerve | Function |\n |---|---|---|---|---|\n | Iliopsoas | Iliac fossa; T12–L5 vertebral bodies | Trochanter minor | n. femoralis, direct lumbar branches | Flexes hip |\n | Gluteus maximus | Posterior ilium, sacrum, coccyx, lig. sacrotuberale | Tractus iliotibialis, tuberositas glutea | n. gluteus inferior | Extends and laterally rotates hip |\n | Gluteus medius | Outer ilium | Trochanter major (lateral) | n. gluteus superior | Abducts, stabilises pelvis |\n | Gluteus minimus | Outer ilium | Trochanter major (anterior) | n. gluteus superior | Abducts, medially rotates |\n | Tensor fasciae latae | ASIS | Tractus iliotibialis | n. gluteus superior | Tenses fascia lata |\n | Piriformis | Anterior sacrum | Apex of trochanter major | Sacral plexus branches | Lateral rotation |\n | Obturator internus | Inner surface of obturator membrane | Fossa trochanterica region | n. obturatorius internus | Lateral rotation |\n | Gemelli sup./inf. | Spina ischiadica / tuber ischiadicum | With obturator internus tendon | Nerves to obturator internus and quadratus | Lateral rotation |\n | Quadratus femoris | Tuber ischiadicum | Crista intertrochanterica | Nerve to quadratus femoris | Lateral rotation |\n | Obturator externus | Outer surface of obturator membrane | Fossa trochanterica | n. obturatorius | Lateral rotation |\n**Table 7 | Days 6–7: thigh**\n| Muscle | Origin | Insertion | Nerve | Function |\n |---|---|---|---|---|\n | Sartorius | ASIS | Pes anserinus (medial tibia) | n. femoralis | Flexes hip and knee, lateral rotation |\n | Rectus femoris | AIIS, acetabular roof | Patella → tuberositas tibiae | n. femoralis | Extends knee, flexes hip |\n | Vasti medialis/lateralis/intermedius | Linea aspera, femoral shaft | Patella → tuberositas tibiae | n. femoralis | Extend knee |\n | Pectineus | Pecten ossis pubis | Linea pectinea | n. femoralis (+ obturator) | Adducts, flexes hip |\n | Adductor longus | Pubis | Linea aspera | n. obturatorius | Adducts |\n | Adductor brevis | Inferior pubic ramus | Linea aspera (proximal) | n. obturatorius | Adducts |\n | Adductor magnus | Ischiopubic ramus, tuber ischiadicum | Linea aspera, tuberculum adductorium | n. obturatorius and n. tibialis | Adducts, extends |\n | Gracilis | Inferior pubic ramus | Pes anserinus | n. obturatorius | Adducts, flexes knee |\n | Biceps femoris | Long head: tuber ischiadicum; short head: linea aspera | Caput fibulae | n. tibialis (long), n. peroneus communis (short) | Flexes knee, extends hip |\n | Semitendinosus | Tuber ischiadicum | Pes anserinus | n. tibialis | Flexes knee, extends hip |\n | Semimembranosus | Tuber ischiadicum | Medial tibial condyle | n. tibialis | Flexes knee, extends hip |\n | Popliteus | Lateral femoral condyle | Posterior tibia | n. tibialis | Unlocks the knee |\n**Table 8 | Day 8: leg**\n| Muscle | Origin | Insertion | Nerve | Function |\n |---|---|---|---|---|\n | Tibialis anterior | Lateral tibia, membrane | Medial cuneiform, metatarsal I | n. peroneus profundus | Dorsiflexes, inverts |\n | Extensor hallucis longus | Mid-fibula, membrane | Distal phalanx of hallux | n. peroneus profundus | Extends hallux |\n | Extensor digitorum longus | Lateral tibial condyle, fibula | Dorsal aponeuroses of toes 2–5 | n. peroneus profundus | Extends toes |\n | Peroneus tertius | Distal fibula | Base of metatarsal V | n. peroneus profundus | Dorsiflexes, everts |\n | Peroneus longus | Fibular head, upper lateral fibula | Medial cuneiform, metatarsal I | n. peroneus superficialis | Everts, plantarflexes, supports arch |\n | Peroneus brevis | Distal fibula | Tuberosity of metatarsal V | n. peroneus superficialis | Everts |\n | Gastrocnemius | Femoral condyles | Calcaneus (tendo calcaneus) | n. tibialis | Plantarflexes, flexes knee |\n | Soleus | Fibular head, soleal line | Tendo calcaneus | n. tibialis | Plantarflexes |\n | Plantaris | Lateral supracondylar line | Calcaneus | n. tibialis | Weak plantarflexion |\n | Tibialis posterior | Membrane, posterior tibia and fibula | Navicular, cuneiforms | n. tibialis | Inverts, supports arch |\n | Flexor digitorum longus | Posterior tibia | Distal phalanges 2–5 | n. tibialis | Flexes toes |\n | Flexor hallucis longus | Posterior fibula | Distal phalanx of hallux | n. tibialis | Flexes hallux |\n**Table 9 | Day 9: foot intrinsic muscles**\n| Muscle | Nerve |\n |---|---|\n | Extensor digitorum brevis, extensor hallucis brevis | n. peroneus profundus |\n | Abductor hallucis, flexor hallucis brevis (medial head), flexor digitorum brevis, lumbrical I | n. plantaris medialis |\n | Adductor hallucis, flexor hallucis brevis (lateral head), abductor and flexor digiti minimi brevis, quadratus plantae, lumbricales II–IV, interossei | n. plantaris lateralis |\nMemorise the origins and insertions of the foot's intrinsic muscles after the nerve pattern is secure (Tier B).\n## 8. Self-rating scorecard\n| Criterion | Score | Reason |\n |---|---|---|\n | Topic coverage and logic | 9.7 | All 54 topics are covered; weekends are heavy but cohesive. |\n | Anatomical accuracy | 9.5 | Errors fixed (fovea radialis; peroneus/fibularis naming). |\n | Learning-science design | 9.6 | Retrieval, spacing, interleaving, generation, pre-testing and tiering are all built in. |\n | Revision integration | 9.7 | Capped openers, the 1-3-7 ledger, and the Part 2 rotation close the spacing gap. |\n | Practical and pin-test alignment | 9.6 | Dissection manual tasks per day, with a fallback, pin lists and palpation. |\n | Workload realism | 9.3 | Tiering and a minimum viable day help; it depends on your hours, which I assumed. |\n | Mentor quality | 9.6 | Daily 0–2 scoring, rules for missed days and failing items, and a gate at the end. |\n | **Overall** | **9.6** | |\nOne caveat: my \"9.6\" is a self-assessment. The main thing it cannot verify is whether the weekday hours I assumed match your real schedule. Tell me your hours and cadaver access, and I'll adjust Tier B/C sizing.",
            "kind": "theory",
            "ref": "120",
            "id": "gotham-atomic-anat-10-002-topic-120-lymph-of-the-lower-limb",
            "sourceRefs": [
              "120"
            ]
          },
          {
            "title": "Topic 111 — Superficial and deep veins of the limbs",
            "guide": "### Day 10 | Thu 10 Dec | Systems cut and capstone\n **Topics:** 119 · 120 · 111\n **Opener:** D9 + D7 + D3, then the full-limb sweep of every anchor drawing (about 30 minutes total).\n\n**Why now:** you have learned the limbs by region. Now you cut them by system, which is the interleaving that links the venous and lymphatic pathways you met in each dissection.\n**Tier A:**\n - **Upper limb lymph:**\n   - Superficial and deep vessels; nodi cubitales (supratrochleares), then the axillary nodes (pectorales, subscapulares, laterales, centrales, apicales).\n   - Outflow: truncus subclavius → ductus thoracicus (left) or ductus lymphaticus dexter (right).\n - **Lower limb lymph:**\n   - Nodi inguinales superficiales (horizontal group for the lower trunk, perineum and buttock; vertical group along v. saphena magna).\n   - Nodi inguinales profundi (Cloquet node in the femoral canal), nodi poplitei.\n   - Drainage to nodi iliaci externi, then lumbar nodes.\n - **Veins, upper limb:** superficial (v. cephalica, v. basilica, v. mediana cubiti, v. mediana antebrachii); deep (paired veins with arteries to v. axillaris).\n - **Veins, lower limb:**\n   - V. saphena magna: anterior to the medial malleolus → hiatus saphenus → v. femoralis.\n   - V. saphena parva: behind the lateral malleolus → v. poplitea.\n   - Deep veins with their arteries; perforating veins.\n**Tier B:** tributaries of the saphenous vein at the saphenofemoral junction; axillary node levels I–III; sites of venepuncture.\n **Tier C:** varices; thrombosis; breast lymphatic drainage link; why inguinal nodes enlarge with foot infection.\n**Practical lab:**\n - **Surface work:** map the saphenofemoral junction (about 3–4 cm below and lateral to the pubic tubercle) and the axillary and inguinal node areas.\n - **Capstone integration (blank page):** homology table: shoulder ↔ hip, elbow ↔ knee, wrist ↔ ankle, hand ↔ foot; brachial plexus ↔ lumbosacral plexus; axilla ↔ femoral triangle; cubital fossa ↔ popliteal fossa.\n - **Full-limb pin mock:** 45 pins in 45 minutes (bones, joints, muscles, vessels, nerves, regions of both limbs). Score out of 45.\n - **Error triage:** sort the log into \"never knew\", \"confused\" and \"spelling\".\n - **Day 1 retest:** redraw Day 1 anchors and recite the Latin glossary from a blank page.\n## 6. End-of-Part-1 gate\n| Mock score | Action |\n |---|---|\n | ≥ 40/45 | Proceed to Part 2 as planned |\n | 36–39 | Add a 20-minute weak-spot repair to the openers of Days 11–13 |\n | < 36 | Repair daily until Day 15, and run an extra mini-mock of the weakest region at each checkpoint |\nSend me your Day 10 score and the error-log summary, and I'll tune Part 2 to your actual weak spots.\n## 7. Muscle tables (Tier B: read each the evening before its day)\n**Table 2 | Day 2–3: shoulder girdle and proper shoulder muscles**\n| Muscle | Origin | Insertion | Nerve | Function |\n |---|---|---|---|---|\n | Trapezius | Occiput, lig. nuchae, spinous processes C7–T12 | Lateral clavicle, acromion, spina scapulae | n. accessorius (+ C3–4) | Elevates, retracts, depresses, rotates scapula |\n | Levator scapulae | Transverse processes C1–C4 | Superior angle of scapula | n. dorsalis scapulae (+ C3–4) | Elevates scapula |\n | Rhomboids major/minor | Spinous processes T2–T5 / C7–T1 | Medial border of scapula | n. dorsalis scapulae | Retract scapula |\n | Serratus anterior | Ribs 1–8/9 | Medial border and inferior angle of scapula | n. thoracicus longus | Protracts, rotates upward, fixes scapula |\n | Pectoralis minor | Ribs 3–5 | Processus coracoideus | nn. pectorales medialis and lateralis | Draws scapula forward and down |\n | Subclavius | Rib 1 | Underside of clavicle | n. subclavius | Fixes clavicle |\n | Pectoralis major | Clavicle, sternum, costal cartilages 1–6, rectus sheath | Crista tuberculi majoris | nn. pectorales medialis and lateralis | Adducts, medially rotates, flexes arm |\n | Latissimus dorsi | Spinous processes T7–L5, thoracolumbar fascia, iliac crest, ribs 9–12 | Crista tuberculi minoris | n. thoracodorsalis | Adducts, extends, medially rotates arm |\n | Deltoideus | Lateral third of clavicle, acromion, spina scapulae | Tuberositas deltoidea | n. axillaris | Abducts (mainly), flexes (anterior part), extends (posterior part) |\n | Supraspinatus | Fossa supraspinata | Tuberculum majus (upper facet) | n. suprascapularis | Initiates abduction |\n | Infraspinatus | Fossa infraspinata | Tuberculum majus (middle facet) | n. suprascapularis | Lateral rotation |\n | Teres minor | Lateral border of scapula | Tuberculum majus (lower facet) | n. axillaris | Lateral rotation |\n | Teres major | Inferior angle of scapula | Crista tuberculi minoris | n. subscapularis (lower) | Medial rotation, adduction, extension |\n | Subscapularis | Fossa subscapularis | Tuberculum minus | nn. subscapulares | Medial rotation |\n**Table 3 | Day 3: arm**\n| Muscle | Origin | Insertion | Nerve | Function |\n |---|---|---|---|---|\n | Biceps brachii | Long head: tuberculum supraglenoidale; short head: processus coracoideus | Tuberositas radii, lacertus fibrosus | n. musculocutaneus | Flexes elbow, supinates |\n | Coracobrachialis | Processus coracoideus | Medial mid-humerus | n. musculocutaneus | Flexes and adducts arm |\n | Brachialis | Distal anterior humerus | Tuberositas ulnae | n. musculocutaneus (+ radial) | Flexes elbow |\n | Triceps brachii | Long head: tuberculum infraglenoidale; lateral head: above sulcus nervi radialis; medial head: below it | Olecranon | n. radialis | Extends elbow |\n | Anconeus | Lateral epicondyle | Olecranon, upper ulna | n. radialis | Extends elbow |\n**Table 4 | Day 5: forearm**\n| Muscle | Origin | Insertion | Nerve | Function |\n |---|---|---|---|---|\n | Pronator teres | Medial epicondyle, coronoid process | Mid-lateral radius | n. medianus | Pronation |\n | Flexor carpi radialis | Medial epicondyle | Base of metacarpal II | n. medianus | Flexes and abducts wrist |\n | Palmaris longus | Medial epicondyle | Aponeurosis palmaris | n. medianus | Tenses palmar aponeurosis |\n | Flexor carpi ulnaris | Medial epicondyle, olecranon | Pisiform, hamate, metacarpal V | n. ulnaris | Flexes and adducts wrist |\n | Flexor digitorum superficialis | Medial epicondyle, coronoid, radius | Middle phalanges 2–5 | n. medianus | Flexes PIP joints |\n | Flexor digitorum profundus | Anterior ulna, membrana interossea | Distal phalanges 2–5 | n. medianus (AIN, digits 2–3), n. ulnaris (digits 4–5) | Flexes DIP joints |\n | Flexor pollicis longus | Anterior radius | Distal phalanx of thumb | n. interosseus anterior | Flexes thumb |\n | Pronator quadratus | Distal ulna | Distal radius | n. interosseus anterior | Pronation |\n | Brachioradialis | Lateral supracondylar ridge | Processus styloideus radii | n. radialis | Flexes elbow (midpronation) |\n | Extensor carpi radialis longus | Lateral supracondylar ridge | Base of metacarpal II | n. radialis | Extends and abducts wrist |\n | Extensor carpi radialis brevis | Lateral epicondyle | Base of metacarpal III | n. radialis (deep branch) | Extends wrist |\n | Extensor digitorum | Lateral epicondyle | Dorsal aponeuroses of digits 2–5 | n. interosseus posterior | Extends fingers |\n | Extensor digiti minimi | Lateral epicondyle | Dorsal aponeurosis of digit 5 | n. interosseus posterior | Extends little finger |\n | Extensor carpi ulnaris | Lateral epicondyle, ulna | Base of metacarpal V | n. interosseus posterior | Extends and adducts wrist |\n | Supinator | Lateral epicondyle, supinator crest of ulna | Proximal radius | n. interosseus posterior | Supination |\n | Abductor pollicis longus | Posterior ulna and radius, membrane | Base of metacarpal I | n. interosseus posterior | Abducts thumb |\n | Extensor pollicis brevis | Posterior radius | Base of proximal phalanx of thumb | n. interosseus posterior | Extends thumb (MCP) |\n | Extensor pollicis longus | Posterior ulna | Distal phalanx of thumb | n. interosseus posterior | Extends thumb (IP) |\n | Extensor indicis | Posterior ulna | Dorsal aponeurosis of index | n. interosseus posterior | Extends index |\n**Table 5 | Day 5: hand**\n| Muscle | Origin | Insertion | Nerve | Function |\n |---|---|---|---|---|\n | Abductor pollicis brevis | Scaphoid tubercle, retinaculum, trapezium | Base of proximal phalanx, radial side | n. medianus | Abducts thumb |\n | Flexor pollicis brevis | Superficial: retinaculum, trapezium; deep: trapezoid, capitate | Base of proximal phalanx | n. medianus (superficial), n. ulnaris (deep) | Flexes thumb |\n | Opponens pollicis | Trapezium | Radial border of metacarpal I | n. medianus | Opposition |\n | Adductor pollicis | Capitate, metacarpals II–III | Ulnar base of proximal phalanx | n. ulnaris | Adducts thumb |\n | Abductor digiti minimi | Pisiform | Base of proximal phalanx V | n. ulnaris | Abducts little finger |\n | Flexor digiti minimi brevis | Hamulus ossis hamati | Base of proximal phalanx V | n. ulnaris | Flexes little finger |\n | Opponens digiti minimi | Hamulus ossis hamati | Metacarpal V | n. ulnaris | Opposition |\n | Palmaris brevis | Aponeurosis palmaris | Skin | n. ulnaris | Tenses skin |\n | Lumbricales | FDP tendons | Dorsal aponeuroses | 1–2: n. medianus; 3–4: n. ulnaris | Flex MCP, extend IP |\n | Interossei dorsales (4) | Adjacent metacarpals | Proximal phalanx, dorsal aponeurosis | n. ulnaris | Abduct (DAB) |\n | Interossei palmares (3) | Metacarpals II, IV, V | Proximal phalanx, dorsal aponeurosis | n. ulnaris | Adduct (PAD) |\n**Table 6 | Day 6: hip**\n| Muscle | Origin | Insertion | Nerve | Function |\n |---|---|---|---|---|\n | Iliopsoas | Iliac fossa; T12–L5 vertebral bodies | Trochanter minor | n. femoralis, direct lumbar branches | Flexes hip |\n | Gluteus maximus | Posterior ilium, sacrum, coccyx, lig. sacrotuberale | Tractus iliotibialis, tuberositas glutea | n. gluteus inferior | Extends and laterally rotates hip |\n | Gluteus medius | Outer ilium | Trochanter major (lateral) | n. gluteus superior | Abducts, stabilises pelvis |\n | Gluteus minimus | Outer ilium | Trochanter major (anterior) | n. gluteus superior | Abducts, medially rotates |\n | Tensor fasciae latae | ASIS | Tractus iliotibialis | n. gluteus superior | Tenses fascia lata |\n | Piriformis | Anterior sacrum | Apex of trochanter major | Sacral plexus branches | Lateral rotation |\n | Obturator internus | Inner surface of obturator membrane | Fossa trochanterica region | n. obturatorius internus | Lateral rotation |\n | Gemelli sup./inf. | Spina ischiadica / tuber ischiadicum | With obturator internus tendon | Nerves to obturator internus and quadratus | Lateral rotation |\n | Quadratus femoris | Tuber ischiadicum | Crista intertrochanterica | Nerve to quadratus femoris | Lateral rotation |\n | Obturator externus | Outer surface of obturator membrane | Fossa trochanterica | n. obturatorius | Lateral rotation |\n**Table 7 | Days 6–7: thigh**\n| Muscle | Origin | Insertion | Nerve | Function |\n |---|---|---|---|---|\n | Sartorius | ASIS | Pes anserinus (medial tibia) | n. femoralis | Flexes hip and knee, lateral rotation |\n | Rectus femoris | AIIS, acetabular roof | Patella → tuberositas tibiae | n. femoralis | Extends knee, flexes hip |\n | Vasti medialis/lateralis/intermedius | Linea aspera, femoral shaft | Patella → tuberositas tibiae | n. femoralis | Extend knee |\n | Pectineus | Pecten ossis pubis | Linea pectinea | n. femoralis (+ obturator) | Adducts, flexes hip |\n | Adductor longus | Pubis | Linea aspera | n. obturatorius | Adducts |\n | Adductor brevis | Inferior pubic ramus | Linea aspera (proximal) | n. obturatorius | Adducts |\n | Adductor magnus | Ischiopubic ramus, tuber ischiadicum | Linea aspera, tuberculum adductorium | n. obturatorius and n. tibialis | Adducts, extends |\n | Gracilis | Inferior pubic ramus | Pes anserinus | n. obturatorius | Adducts, flexes knee |\n | Biceps femoris | Long head: tuber ischiadicum; short head: linea aspera | Caput fibulae | n. tibialis (long), n. peroneus communis (short) | Flexes knee, extends hip |\n | Semitendinosus | Tuber ischiadicum | Pes anserinus | n. tibialis | Flexes knee, extends hip |\n | Semimembranosus | Tuber ischiadicum | Medial tibial condyle | n. tibialis | Flexes knee, extends hip |\n | Popliteus | Lateral femoral condyle | Posterior tibia | n. tibialis | Unlocks the knee |\n**Table 8 | Day 8: leg**\n| Muscle | Origin | Insertion | Nerve | Function |\n |---|---|---|---|---|\n | Tibialis anterior | Lateral tibia, membrane | Medial cuneiform, metatarsal I | n. peroneus profundus | Dorsiflexes, inverts |\n | Extensor hallucis longus | Mid-fibula, membrane | Distal phalanx of hallux | n. peroneus profundus | Extends hallux |\n | Extensor digitorum longus | Lateral tibial condyle, fibula | Dorsal aponeuroses of toes 2–5 | n. peroneus profundus | Extends toes |\n | Peroneus tertius | Distal fibula | Base of metatarsal V | n. peroneus profundus | Dorsiflexes, everts |\n | Peroneus longus | Fibular head, upper lateral fibula | Medial cuneiform, metatarsal I | n. peroneus superficialis | Everts, plantarflexes, supports arch |\n | Peroneus brevis | Distal fibula | Tuberosity of metatarsal V | n. peroneus superficialis | Everts |\n | Gastrocnemius | Femoral condyles | Calcaneus (tendo calcaneus) | n. tibialis | Plantarflexes, flexes knee |\n | Soleus | Fibular head, soleal line | Tendo calcaneus | n. tibialis | Plantarflexes |\n | Plantaris | Lateral supracondylar line | Calcaneus | n. tibialis | Weak plantarflexion |\n | Tibialis posterior | Membrane, posterior tibia and fibula | Navicular, cuneiforms | n. tibialis | Inverts, supports arch |\n | Flexor digitorum longus | Posterior tibia | Distal phalanges 2–5 | n. tibialis | Flexes toes |\n | Flexor hallucis longus | Posterior fibula | Distal phalanx of hallux | n. tibialis | Flexes hallux |\n**Table 9 | Day 9: foot intrinsic muscles**\n| Muscle | Nerve |\n |---|---|\n | Extensor digitorum brevis, extensor hallucis brevis | n. peroneus profundus |\n | Abductor hallucis, flexor hallucis brevis (medial head), flexor digitorum brevis, lumbrical I | n. plantaris medialis |\n | Adductor hallucis, flexor hallucis brevis (lateral head), abductor and flexor digiti minimi brevis, quadratus plantae, lumbricales II–IV, interossei | n. plantaris lateralis |\nMemorise the origins and insertions of the foot's intrinsic muscles after the nerve pattern is secure (Tier B).\n## 8. Self-rating scorecard\n| Criterion | Score | Reason |\n |---|---|---|\n | Topic coverage and logic | 9.7 | All 54 topics are covered; weekends are heavy but cohesive. |\n | Anatomical accuracy | 9.5 | Errors fixed (fovea radialis; peroneus/fibularis naming). |\n | Learning-science design | 9.6 | Retrieval, spacing, interleaving, generation, pre-testing and tiering are all built in. |\n | Revision integration | 9.7 | Capped openers, the 1-3-7 ledger, and the Part 2 rotation close the spacing gap. |\n | Practical and pin-test alignment | 9.6 | Dissection manual tasks per day, with a fallback, pin lists and palpation. |\n | Workload realism | 9.3 | Tiering and a minimum viable day help; it depends on your hours, which I assumed. |\n | Mentor quality | 9.6 | Daily 0–2 scoring, rules for missed days and failing items, and a gate at the end. |\n | **Overall** | **9.6** | |\nOne caveat: my \"9.6\" is a self-assessment. The main thing it cannot verify is whether the weekday hours I assumed match your real schedule. Tell me your hours and cadaver access, and I'll adjust Tier B/C sizing.",
            "kind": "theory",
            "ref": "111",
            "id": "gotham-atomic-anat-10-003-topic-111-superficial-and-deep-vei",
            "sourceRefs": [
              "111"
            ]
          },
          {
            "title": "Practical — Surface work",
            "guide": "map the saphenofemoral junction (about 3–4 cm below and lateral to the pubic tubercle) and the axillary and inguinal node areas.",
            "kind": "practical",
            "ref": "LAB-10",
            "id": "gotham-atomic-anat-10-004-practical-surface-work",
            "sourceRefs": [
              "LAB-10"
            ]
          },
          {
            "title": "Practical — Capstone integration (blank page)",
            "guide": "homology table: shoulder ↔ hip, elbow ↔ knee, wrist ↔ ankle, hand ↔ foot; brachial plexus ↔ lumbosacral plexus; axilla ↔ femoral triangle; cubital fossa ↔ popliteal fossa.",
            "kind": "practical",
            "ref": "LAB-10",
            "id": "gotham-atomic-anat-10-005-practical-capstone-integration-bla",
            "sourceRefs": [
              "LAB-10"
            ]
          },
          {
            "title": "Practical — Full-limb pin mock",
            "guide": "45 pins in 45 minutes (bones, joints, muscles, vessels, nerves, regions of both limbs). Score out of 45.",
            "kind": "practical",
            "ref": "LAB-10",
            "id": "gotham-atomic-anat-10-006-practical-full-limb-pin-mock",
            "sourceRefs": [
              "LAB-10"
            ]
          },
          {
            "title": "Practical — Error triage",
            "guide": "sort the log into \"never knew\", \"confused\" and \"spelling\".",
            "kind": "practical",
            "ref": "LAB-10",
            "id": "gotham-atomic-anat-10-007-practical-error-triage",
            "sourceRefs": [
              "LAB-10"
            ]
          },
          {
            "title": "Practical — Day 1 retest",
            "guide": "redraw Day 1 anchors and recite the Latin glossary from a blank page.\n| Criterion | Score | Reason |\n |---|---|---|\n | Topic coverage and logic | 9.7 | All 54 topics are covered; weekends are heavy but cohesive. |\n | Anatomical accuracy | 9.5 | Errors fixed (fovea radialis; peroneus/fibularis naming). |\n | Learning-science design | 9.6 | Retrieval, spacing, interleaving, generation, pre-testing and tiering are all built in. |\n | Revision integration | 9.7 | Capped openers, the 1-3-7 ledger, and the Part 2 rotation close the spacing gap. |\n | Practical and pin-test alignment | 9.6 | Dissection manual tasks per day, with a fallback, pin lists and palpation. |\n | Workload realism | 9.3 | Tiering and a minimum viable day help; it depends on your hours, which I assumed. |\n | Mentor quality | 9.6 | Daily 0–2 scoring, rules for missed days and failing items, and a gate at the end. |\n | **Overall** | **9.6** | |",
            "kind": "practical",
            "ref": "LAB-10",
            "id": "gotham-atomic-anat-10-008-practical-day-1-retest",
            "sourceRefs": [
              "LAB-10"
            ]
          }
        ],
        "brief": [
          [
            "Daily method",
            "Closed-book recall, regional diagrams, Latin naming and practical identification."
          ]
        ],
        "replacesRecall": false
      }
    ]
  },
  {
    "id": "micro",
    "name": "Microbiology",
    "code": "THE CULTURE LAB",
    "tag": "From organism to diagnosis, one practical at a time.",
    "hue": "#a88cff",
    "protocol": [
      [
        "K1 anchors",
        "Build and revisit the 12 core anchors."
      ],
      [
        "Practical answer",
        "Specimen → stain → morphology → culture → interpretation."
      ],
      [
        "Exam drill",
        "Daily MCQs, essay outline, practical protocol and error log."
      ]
    ],
    "handoff": [],
    "days": [
      {
        "title": "Cell, staining, culture and sterilisation",
        "load": "Standard",
        "tasks": [
          {
            "title": "Theory 1 — General characteristics of microorganisms",
            "guide": "Theory 1 · bacterial cell\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "theory",
            "ref": "T1",
            "id": "gotham-atomic-micro-01-001-theory-1-general-characteristics-o",
            "sourceRefs": [
              "T1"
            ]
          },
          {
            "title": "Theory 2 — Bacterial morphology and cell structure",
            "guide": "Theory 2 · morphology and arrangements\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "theory",
            "ref": "T2",
            "id": "gotham-atomic-micro-01-002-theory-2-bacterial-morphology-and-",
            "sourceRefs": [
              "T2"
            ]
          },
          {
            "title": "Theory 3 — Bacterial cell wall and staining",
            "guide": "Theory 3 · staining\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "theory",
            "ref": "T3",
            "id": "gotham-atomic-micro-01-003-theory-3-bacterial-cell-wall-and-s",
            "sourceRefs": [
              "T3"
            ]
          },
          {
            "title": "Theory 4 — Bacterial capsules, glycocalyx, flagella, pili and endospores",
            "guide": "Theory 4 · culture\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "theory",
            "ref": "T4",
            "id": "gotham-atomic-micro-01-004-theory-4-bacterial-capsules-glycoc",
            "sourceRefs": [
              "T4"
            ]
          },
          {
            "title": "Theory 7 — Bacterial growth and reproduction",
            "guide": "Theory 7 · sterilisation and disinfection\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "theory",
            "ref": "T7",
            "id": "gotham-atomic-micro-01-005-theory-7-bacterial-growth-and-repr",
            "sourceRefs": [
              "T7"
            ]
          },
          {
            "title": "Practical 1 — Unstained microscopy",
            "guide": "**Practical 1 — Unstained microscopy.**\n\nStudy this practical as a separate numbered objective. From your course manual, identify the specimen or material, diagnostic principle, method sequence, expected findings, interpretation, limitations and relevant safety or referral considerations. Explain how the result supports the diagnosis. Do not combine this practical with another number.",
            "kind": "practical",
            "ref": "P1",
            "id": "gotham-atomic-micro-01-006-practical-1-unstained-microscopy",
            "sourceRefs": [
              "P1"
            ]
          },
          {
            "title": "Practical 2 — Loeffler methylene blue and Gram staining",
            "guide": "**Practical 2 — Loeffler methylene blue and Gram staining.**\n\nStudy this practical as a separate numbered objective. From your course manual, identify the specimen or material, diagnostic principle, method sequence, expected findings, interpretation, limitations and relevant safety or referral considerations. Explain how the result supports the diagnosis. Do not combine this practical with another number.",
            "kind": "practical",
            "ref": "P2",
            "id": "gotham-atomic-micro-01-007-practical-2-loeffler-methylene-blu",
            "sourceRefs": [
              "P2"
            ]
          },
          {
            "title": "Practical 3 — Ziehl–Neelsen and spore staining",
            "guide": "**Practical 3 — Ziehl–Neelsen and spore staining.**\n\nStudy this practical as a separate numbered objective. From your course manual, identify the specimen or material, diagnostic principle, method sequence, expected findings, interpretation, limitations and relevant safety or referral considerations. Explain how the result supports the diagnosis. Do not combine this practical with another number.",
            "kind": "practical",
            "ref": "P3",
            "id": "gotham-atomic-micro-01-008-practical-3-ziehl-neelsen-and-spor",
            "sourceRefs": [
              "P3"
            ]
          },
          {
            "title": "Practical 4 — Cultivation: media, aerobic and anaerobic methods",
            "guide": "**Practical 4 — Cultivation: media, aerobic and anaerobic methods.**\n\nStudy this practical as a separate numbered objective. From your course manual, identify the specimen or material, diagnostic principle, method sequence, expected findings, interpretation, limitations and relevant safety or referral considerations. Explain how the result supports the diagnosis. Do not combine this practical with another number.",
            "kind": "practical",
            "ref": "P4",
            "id": "gotham-atomic-micro-01-009-practical-4-cultivation-media-aero",
            "sourceRefs": [
              "P4"
            ]
          },
          {
            "title": "Practical 10 — Disinfection and sterilisation",
            "guide": "**Practical 10 — Disinfection and sterilisation.**\n\nStudy this practical as a separate numbered objective. From your course manual, identify the specimen or material, diagnostic principle, method sequence, expected findings, interpretation, limitations and relevant safety or referral considerations. Explain how the result supports the diagnosis. Do not combine this practical with another number.",
            "kind": "practical",
            "ref": "P10",
            "id": "gotham-atomic-micro-01-010-practical-10-disinfection-and-ster",
            "sourceRefs": [
              "P10"
            ]
          },
          {
            "title": "Spaced recall and error log",
            "guide": "Recall K1 anchors and scheduled earlier days. Record errors, then retrieve without notes. Day 1 checkpoint: explain the organism and practical workflow aloud.",
            "kind": "drill",
            "ref": "MIC-RECALL-1",
            "id": "gotham-atomic-micro-01-011-spaced-recall-and-error-log",
            "sourceRefs": [
              "MIC-RECALL-1"
            ]
          }
        ],
        "brief": [
          [
            "Daily method",
            "Weekdays about 4.5 hours; weekends about 6 hours. Retrieval first, then theory, practical rehearsal and MCQ/essay drill."
          ]
        ],
        "replacesRecall": false
      },
      {
        "title": "Taxonomy, metabolism, genetics and pathogenesis",
        "load": "Standard",
        "tasks": [
          {
            "title": "Theory 5 — Theory 5 — Cell wall and special structures",
            "guide": "Theory 5 · taxonomy\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "theory",
            "ref": "T5",
            "id": "gotham-atomic-micro-02-001-theory-5-theory-5-cell-wall-and-sp",
            "sourceRefs": [
              "T5"
            ]
          },
          {
            "title": "Theory 6 — Theory 6 — metabolism",
            "guide": "Theory 6 · metabolism\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "theory",
            "ref": "T6",
            "id": "gotham-atomic-micro-02-002-theory-6-theory-6-metabolism",
            "sourceRefs": [
              "T6"
            ]
          },
          {
            "title": "Theory 8 — Bacterial metabolism",
            "guide": "Theory 8–14 · genetics and pathogenesis\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "theory",
            "ref": "T8",
            "id": "gotham-atomic-micro-02-003-theory-8-bacterial-metabolism",
            "sourceRefs": [
              "T8"
            ]
          },
          {
            "title": "Theory 9 — Peptidoglycan biosynthesis",
            "guide": "Theory 8–14 · genetics and pathogenesis\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "theory",
            "ref": "T9",
            "id": "gotham-atomic-micro-02-004-theory-9-peptidoglycan-biosynthesi",
            "sourceRefs": [
              "T9"
            ]
          },
          {
            "title": "Theory 10 — Bacterial genetic material: chromosome, plasmids and bacteriophages",
            "guide": "Theory 8–14 · genetics and pathogenesis\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "theory",
            "ref": "T10",
            "id": "gotham-atomic-micro-02-005-theory-10-bacterial-genetic-materi",
            "sourceRefs": [
              "T10"
            ]
          },
          {
            "title": "Theory 11 — Mutation and bacterial conjugation",
            "guide": "Theory 8–14 · genetics and pathogenesis\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "theory",
            "ref": "T11",
            "id": "gotham-atomic-micro-02-006-theory-11-mutation-and-bacterial-c",
            "sourceRefs": [
              "T11"
            ]
          },
          {
            "title": "Theory 12 — Transduction and transformation",
            "guide": "Theory 8–14 · genetics and pathogenesis\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "theory",
            "ref": "T12",
            "id": "gotham-atomic-micro-02-007-theory-12-transduction-and-transfo",
            "sourceRefs": [
              "T12"
            ]
          },
          {
            "title": "Theory 13 — Virulence factors and toxins",
            "guide": "Theory 8–14 · genetics and pathogenesis\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "theory",
            "ref": "T13",
            "id": "gotham-atomic-micro-02-008-theory-13-virulence-factors-and-to",
            "sourceRefs": [
              "T13"
            ]
          },
          {
            "title": "Theory 14 — Koch postulates and stages of infection",
            "guide": "Theory 8–14 · genetics and pathogenesis\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "theory",
            "ref": "T14",
            "id": "gotham-atomic-micro-02-009-theory-14-koch-postulates-and-stag",
            "sourceRefs": [
              "T14"
            ]
          },
          {
            "title": "Practical 5 — Conventional biochemical identification",
            "guide": "**Practical 5 — Conventional biochemical identification.**\n\nStudy this practical as a separate numbered objective. From your course manual, identify the specimen or material, diagnostic principle, method sequence, expected findings, interpretation, limitations and relevant safety or referral considerations. Explain how the result supports the diagnosis. Do not combine this practical with another number.",
            "kind": "practical",
            "ref": "P5",
            "id": "gotham-atomic-micro-02-010-practical-5-conventional-biochemic",
            "sourceRefs": [
              "P5"
            ]
          },
          {
            "title": "Practical 6 — Rapid biochemical tests",
            "guide": "**Practical 6 — Rapid biochemical tests.**\n\nStudy this practical as a separate numbered objective. From your course manual, identify the specimen or material, diagnostic principle, method sequence, expected findings, interpretation, limitations and relevant safety or referral considerations. Explain how the result supports the diagnosis. Do not combine this practical with another number.",
            "kind": "practical",
            "ref": "P6",
            "id": "gotham-atomic-micro-02-011-practical-6-rapid-biochemical-test",
            "sourceRefs": [
              "P6"
            ]
          },
          {
            "title": "Spaced recall and error log",
            "guide": "Recall K1 anchors and scheduled earlier days. Record errors, then retrieve without notes. Day 2 checkpoint: explain the organism and practical workflow aloud.",
            "kind": "drill",
            "ref": "MIC-RECALL-2",
            "id": "gotham-atomic-micro-02-012-spaced-recall-and-error-log",
            "sourceRefs": [
              "MIC-RECALL-2"
            ]
          }
        ],
        "brief": [
          [
            "Daily method",
            "Weekdays about 4.5 hours; weekends about 6 hours. Retrieval first, then theory, practical rehearsal and MCQ/essay drill."
          ]
        ],
        "replacesRecall": false
      },
      {
        "title": "Host defence and immunity",
        "load": "Standard",
        "tasks": [
          {
            "title": "Theory 15 — Innate immunity and complement",
            "guide": "Theory 15–23 · host defence, immunity, hypersensitivity and prophylaxis\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "theory",
            "ref": "T15",
            "id": "gotham-atomic-micro-03-001-theory-15-innate-immunity-and-comp",
            "sourceRefs": [
              "T15"
            ]
          },
          {
            "title": "Theory 16 — Phagocytosis and inflammation",
            "guide": "Theory 15–23 · host defence, immunity, hypersensitivity and prophylaxis\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "theory",
            "ref": "T16",
            "id": "gotham-atomic-micro-03-002-theory-16-phagocytosis-and-inflamm",
            "sourceRefs": [
              "T16"
            ]
          },
          {
            "title": "Theory 17 — Normal microbiota and colonisation resistance",
            "guide": "Theory 15–23 · host defence, immunity, hypersensitivity and prophylaxis\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "theory",
            "ref": "T17",
            "id": "gotham-atomic-micro-03-003-theory-17-normal-microbiota-and-co",
            "sourceRefs": [
              "T17"
            ]
          },
          {
            "title": "Theory 18 — Antigens and active/passive immunity",
            "guide": "Theory 15–23 · host defence, immunity, hypersensitivity and prophylaxis\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "theory",
            "ref": "T18",
            "id": "gotham-atomic-micro-03-004-theory-18-antigens-and-active-pass",
            "sourceRefs": [
              "T18"
            ]
          },
          {
            "title": "Theory 19 — Immunoglobulins and antibody response",
            "guide": "Theory 15–23 · host defence, immunity, hypersensitivity and prophylaxis\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "theory",
            "ref": "T19",
            "id": "gotham-atomic-micro-03-005-theory-19-immunoglobulins-and-anti",
            "sourceRefs": [
              "T19"
            ]
          },
          {
            "title": "Theory 20 — T-cell and NK-cell immunity",
            "guide": "Theory 15–23 · host defence, immunity, hypersensitivity and prophylaxis\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "theory",
            "ref": "T20",
            "id": "gotham-atomic-micro-03-006-theory-20-t-cell-and-nk-cell-immun",
            "sourceRefs": [
              "T20"
            ]
          },
          {
            "title": "Theory 21 — Type I and II hypersensitivity",
            "guide": "Theory 15–23 · host defence, immunity, hypersensitivity and prophylaxis\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "theory",
            "ref": "T21",
            "id": "gotham-atomic-micro-03-007-theory-21-type-i-and-ii-hypersensi",
            "sourceRefs": [
              "T21"
            ]
          },
          {
            "title": "Theory 22 — Type III and IV hypersensitivity",
            "guide": "Theory 15–23 · host defence, immunity, hypersensitivity and prophylaxis\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "theory",
            "ref": "T22",
            "id": "gotham-atomic-micro-03-008-theory-22-type-iii-and-iv-hypersen",
            "sourceRefs": [
              "T22"
            ]
          },
          {
            "title": "Theory 23 — Immunoprophylaxis and vaccines",
            "guide": "Theory 15–23 · host defence, immunity, hypersensitivity and prophylaxis\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "theory",
            "ref": "T23",
            "id": "gotham-atomic-micro-03-009-theory-23-immunoprophylaxis-and-va",
            "sourceRefs": [
              "T23"
            ]
          },
          {
            "title": "Practical 7 — Immunological methods and agglutination",
            "guide": "**Practical 7 — Immunological methods and agglutination.**\n\nStudy this practical as a separate numbered objective. From your course manual, identify the specimen or material, diagnostic principle, method sequence, expected findings, interpretation, limitations and relevant safety or referral considerations. Explain how the result supports the diagnosis. Do not combine this practical with another number.",
            "kind": "practical",
            "ref": "P7",
            "id": "gotham-atomic-micro-03-010-practical-7-immunological-methods-",
            "sourceRefs": [
              "P7"
            ]
          },
          {
            "title": "Spaced recall and error log",
            "guide": "Recall K1 anchors and scheduled earlier days. Record errors, then retrieve without notes. Day 3 checkpoint: explain the organism and practical workflow aloud.",
            "kind": "drill",
            "ref": "MIC-RECALL-3",
            "id": "gotham-atomic-micro-03-011-spaced-recall-and-error-log",
            "sourceRefs": [
              "MIC-RECALL-3"
            ]
          }
        ],
        "brief": [
          [
            "Daily method",
            "Weekdays about 4.5 hours; weekends about 6 hours. Retrieval first, then theory, practical rehearsal and MCQ/essay drill."
          ]
        ],
        "replacesRecall": false
      },
      {
        "title": "Antimicrobials and susceptibility",
        "load": "Standard",
        "tasks": [
          {
            "title": "Theory 24 — Antimicrobial drugs: principles and targets",
            "guide": "Theory 24–31 · antimicrobials and susceptibility testing\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "theory",
            "ref": "T24",
            "id": "gotham-atomic-micro-04-001-theory-24-antimicrobial-drugs-prin",
            "sourceRefs": [
              "T24"
            ]
          },
          {
            "title": "Theory 25 — Beta-lactam antibiotics",
            "guide": "Theory 24–31 · antimicrobials and susceptibility testing\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "theory",
            "ref": "T25",
            "id": "gotham-atomic-micro-04-002-theory-25-beta-lactam-antibiotics",
            "sourceRefs": [
              "T25"
            ]
          },
          {
            "title": "Theory 26 — 30S ribosomal inhibitors",
            "guide": "Theory 24–31 · antimicrobials and susceptibility testing\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "theory",
            "ref": "T26",
            "id": "gotham-atomic-micro-04-003-theory-26-30s-ribosomal-inhibitors",
            "sourceRefs": [
              "T26"
            ]
          },
          {
            "title": "Theory 27 — 50S ribosomal inhibitors",
            "guide": "Theory 24–31 · antimicrobials and susceptibility testing\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "theory",
            "ref": "T27",
            "id": "gotham-atomic-micro-04-004-theory-27-50s-ribosomal-inhibitors",
            "sourceRefs": [
              "T27"
            ]
          },
          {
            "title": "Theory 28 — Nucleic-acid synthesis inhibitors",
            "guide": "Theory 24–31 · antimicrobials and susceptibility testing\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "theory",
            "ref": "T28",
            "id": "gotham-atomic-micro-04-005-theory-28-nucleic-acid-synthesis-i",
            "sourceRefs": [
              "T28"
            ]
          },
          {
            "title": "Theory 29 — Cell-membrane inhibitors and antifungals",
            "guide": "Theory 24–31 · antimicrobials and susceptibility testing\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "theory",
            "ref": "T29",
            "id": "gotham-atomic-micro-04-006-theory-29-cell-membrane-inhibitors",
            "sourceRefs": [
              "T29"
            ]
          },
          {
            "title": "Theory 30 — Antimicrobial resistance mechanisms",
            "guide": "Theory 24–31 · antimicrobials and susceptibility testing\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "theory",
            "ref": "T30",
            "id": "gotham-atomic-micro-04-007-theory-30-antimicrobial-resistance",
            "sourceRefs": [
              "T30"
            ]
          },
          {
            "title": "Theory 31 — Antimicrobial selection and stewardship",
            "guide": "Theory 24–31 · antimicrobials and susceptibility testing\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "theory",
            "ref": "T31",
            "id": "gotham-atomic-micro-04-008-theory-31-antimicrobial-selection-",
            "sourceRefs": [
              "T31"
            ]
          },
          {
            "title": "Practical 8 — Broth dilution: minimum inhibitory concentration (MIC)",
            "guide": "**Practical 8 — Broth dilution: minimum inhibitory concentration (MIC).**\n\nStudy this practical as a separate numbered objective. From your course manual, identify the specimen or material, diagnostic principle, method sequence, expected findings, interpretation, limitations and relevant safety or referral considerations. Explain how the result supports the diagnosis. Do not combine this practical with another number.",
            "kind": "practical",
            "ref": "P8",
            "id": "gotham-atomic-micro-04-009-practical-8-broth-dilution-minimum",
            "sourceRefs": [
              "P8"
            ]
          },
          {
            "title": "Practical 9 — Disk diffusion (Kirby–Bauer)",
            "guide": "**Practical 9 — Disk diffusion (Kirby–Bauer).**\n\nStudy this practical as a separate numbered objective. From your course manual, identify the specimen or material, diagnostic principle, method sequence, expected findings, interpretation, limitations and relevant safety or referral considerations. Explain how the result supports the diagnosis. Do not combine this practical with another number.",
            "kind": "practical",
            "ref": "P9",
            "id": "gotham-atomic-micro-04-010-practical-9-disk-diffusion-kirby-b",
            "sourceRefs": [
              "P9"
            ]
          },
          {
            "title": "Spaced recall and error log",
            "guide": "Recall K1 anchors and scheduled earlier days. Record errors, then retrieve without notes. Day 4 checkpoint: explain the organism and practical workflow aloud.",
            "kind": "drill",
            "ref": "MIC-RECALL-4",
            "id": "gotham-atomic-micro-04-011-spaced-recall-and-error-log",
            "sourceRefs": [
              "MIC-RECALL-4"
            ]
          }
        ],
        "brief": [
          [
            "Daily method",
            "Weekdays about 4.5 hours; weekends about 6 hours. Retrieval first, then theory, practical rehearsal and MCQ/essay drill."
          ]
        ],
        "replacesRecall": false
      },
      {
        "title": "Gram-positive cocci",
        "load": "Heavy",
        "tasks": [
          {
            "title": "Theory 32 — Staphylococcus aureus",
            "guide": "Theory 32–36 · Gram-positive cocci\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "theory",
            "ref": "T32",
            "id": "gotham-atomic-micro-05-001-theory-32-staphylococcus-aureus",
            "sourceRefs": [
              "T32"
            ]
          },
          {
            "title": "Theory 33 — Streptococcus pyogenes",
            "guide": "Theory 32–36 · Gram-positive cocci\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "theory",
            "ref": "T33",
            "id": "gotham-atomic-micro-05-002-theory-33-streptococcus-pyogenes",
            "sourceRefs": [
              "T33"
            ]
          },
          {
            "title": "Theory 34 — Group B streptococci and viridans streptococci",
            "guide": "Theory 32–36 · Gram-positive cocci\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "theory",
            "ref": "T34",
            "id": "gotham-atomic-micro-05-003-theory-34-group-b-streptococci-and",
            "sourceRefs": [
              "T34"
            ]
          },
          {
            "title": "Theory 35 — Streptococcus pneumoniae",
            "guide": "Theory 32–36 · Gram-positive cocci\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "theory",
            "ref": "T35",
            "id": "gotham-atomic-micro-05-004-theory-35-streptococcus-pneumoniae",
            "sourceRefs": [
              "T35"
            ]
          },
          {
            "title": "Theory 36 — Enterococci",
            "guide": "Theory 32–36 · Gram-positive cocci\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "theory",
            "ref": "T36",
            "id": "gotham-atomic-micro-05-005-theory-36-enterococci",
            "sourceRefs": [
              "T36"
            ]
          },
          {
            "title": "Theory 93 — Bloodstream infection diagnosis",
            "guide": "Clinical link 93 · bloodstream infections\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "theory",
            "ref": "T93",
            "id": "gotham-atomic-micro-05-006-theory-93-bloodstream-infection-di",
            "sourceRefs": [
              "T93"
            ]
          },
          {
            "title": "Theory 98 — Wound infection diagnosis",
            "guide": "Clinical link 98 · wound infections\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "theory",
            "ref": "T98",
            "id": "gotham-atomic-micro-05-007-theory-98-wound-infection-diagnosi",
            "sourceRefs": [
              "T98"
            ]
          },
          {
            "title": "Practical 11 — Staphylococcal diagnosis",
            "guide": "**Practical 11 — Staphylococcal diagnosis.**\n\nStudy this practical as a separate numbered objective. From your course manual, identify the specimen or material, diagnostic principle, method sequence, expected findings, interpretation, limitations and relevant safety or referral considerations. Explain how the result supports the diagnosis. Do not combine this practical with another number.",
            "kind": "practical",
            "ref": "P11",
            "id": "gotham-atomic-micro-05-008-practical-11-staphylococcal-diagno",
            "sourceRefs": [
              "P11"
            ]
          },
          {
            "title": "Practical 12 — Diagnosis of beta-haemolytic streptococci",
            "guide": "**Practical 12 — Diagnosis of beta-haemolytic streptococci.**\n\nStudy this practical as a separate numbered objective. From your course manual, identify the specimen or material, diagnostic principle, method sequence, expected findings, interpretation, limitations and relevant safety or referral considerations. Explain how the result supports the diagnosis. Do not combine this practical with another number.",
            "kind": "practical",
            "ref": "P12",
            "id": "gotham-atomic-micro-05-009-practical-12-diagnosis-of-beta-hae",
            "sourceRefs": [
              "P12"
            ]
          },
          {
            "title": "Practical 13 — Pneumococcal diagnosis",
            "guide": "**Practical 13 — Pneumococcal diagnosis.**\n\nStudy this practical as a separate numbered objective. From your course manual, identify the specimen or material, diagnostic principle, method sequence, expected findings, interpretation, limitations and relevant safety or referral considerations. Explain how the result supports the diagnosis. Do not combine this practical with another number.",
            "kind": "practical",
            "ref": "P13",
            "id": "gotham-atomic-micro-05-010-practical-13-pneumococcal-diagnosi",
            "sourceRefs": [
              "P13"
            ]
          },
          {
            "title": "Practical 14 — Diagnosis of viridans streptococci and enterococci",
            "guide": "**Practical 14 — Diagnosis of viridans streptococci and enterococci.**\n\nStudy this practical as a separate numbered objective. From your course manual, identify the specimen or material, diagnostic principle, method sequence, expected findings, interpretation, limitations and relevant safety or referral considerations. Explain how the result supports the diagnosis. Do not combine this practical with another number.",
            "kind": "practical",
            "ref": "P14",
            "id": "gotham-atomic-micro-05-011-practical-14-diagnosis-of-viridans",
            "sourceRefs": [
              "P14"
            ]
          },
          {
            "title": "Bridge topic 73 · hepatitis A/E · first exposure",
            "guide": "Bridge topic 73 · hepatitis A/E · first exposure\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "drill",
            "ref": "MIC-5-5",
            "id": "gotham-atomic-micro-05-012-bridge-topic-73-hepatitis-a-e-firs",
            "sourceRefs": [
              "MIC-5-5"
            ]
          },
          {
            "title": "Bridge topic 74 · hepatitis B/C/D · first exposure",
            "guide": "Bridge topic 74 · hepatitis B/C/D · first exposure\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "drill",
            "ref": "MIC-5-6",
            "id": "gotham-atomic-micro-05-013-bridge-topic-74-hepatitis-b-c-d-fi",
            "sourceRefs": [
              "MIC-5-6"
            ]
          },
          {
            "title": "Spaced recall and error log",
            "guide": "Recall K1 anchors and scheduled earlier days. Record errors, then retrieve without notes. Day 5 checkpoint: explain the organism and practical workflow aloud.",
            "kind": "drill",
            "ref": "MIC-RECALL-5",
            "id": "gotham-atomic-micro-05-014-spaced-recall-and-error-log",
            "sourceRefs": [
              "MIC-RECALL-5"
            ]
          }
        ],
        "brief": [
          [
            "Daily method",
            "Weekdays about 4.5 hours; weekends about 6 hours. Retrieval first, then theory, practical rehearsal and MCQ/essay drill."
          ]
        ],
        "replacesRecall": false
      },
      {
        "title": "Neisseria and sexually transmitted infections",
        "load": "Heavy",
        "tasks": [
          {
            "title": "Theory 37 — Neisseria gonorrhoeae",
            "guide": "Theory 37–38 · Neisseria and STI organisms\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "theory",
            "ref": "T37",
            "id": "gotham-atomic-micro-06-001-theory-37-neisseria-gonorrhoeae",
            "sourceRefs": [
              "T37"
            ]
          },
          {
            "title": "Theory 38 — Neisseria meningitidis",
            "guide": "Theory 37–38 · Neisseria and STI organisms\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "theory",
            "ref": "T38",
            "id": "gotham-atomic-micro-06-002-theory-38-neisseria-meningitidis",
            "sourceRefs": [
              "T38"
            ]
          },
          {
            "title": "Theory 96 — Sexually transmitted infection diagnosis",
            "guide": "Clinical link 96 · STI diagnosis\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "theory",
            "ref": "T96",
            "id": "gotham-atomic-micro-06-003-theory-96-sexually-transmitted-inf",
            "sourceRefs": [
              "T96"
            ]
          },
          {
            "title": "Practical 19 — Microbiological diagnosis of meningococcal infection",
            "guide": "**Practical 19 — Microbiological diagnosis of meningococcal infection.**\n\nStudy this practical as a separate numbered objective. From your course manual, identify the specimen or material, diagnostic principle, method sequence, expected findings, interpretation, limitations and relevant safety or referral considerations. Explain how the result supports the diagnosis. Do not combine this practical with another number.",
            "kind": "practical",
            "ref": "P19",
            "id": "gotham-atomic-micro-06-004-practical-19-microbiological-diagn",
            "sourceRefs": [
              "P19"
            ]
          },
          {
            "title": "Practical 20 — Microbiological diagnosis of gonococcal infection",
            "guide": "**Practical 20 — Microbiological diagnosis of gonococcal infection.**\n\nStudy this practical as a separate numbered objective. From your course manual, identify the specimen or material, diagnostic principle, method sequence, expected findings, interpretation, limitations and relevant safety or referral considerations. Explain how the result supports the diagnosis. Do not combine this practical with another number.",
            "kind": "practical",
            "ref": "P20",
            "id": "gotham-atomic-micro-06-005-practical-20-microbiological-diagn",
            "sourceRefs": [
              "P20"
            ]
          },
          {
            "title": "Bridge topic 76 · HSV · first exposure",
            "guide": "Bridge topic 76 · HSV · first exposure\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "drill",
            "ref": "MIC-6-4",
            "id": "gotham-atomic-micro-06-006-bridge-topic-76-hsv-first-exposure",
            "sourceRefs": [
              "MIC-6-4"
            ]
          },
          {
            "title": "Bridge topic 80 · HPV · first exposure",
            "guide": "Bridge topic 80 · HPV · first exposure\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "drill",
            "ref": "MIC-6-5",
            "id": "gotham-atomic-micro-06-007-bridge-topic-80-hpv-first-exposure",
            "sourceRefs": [
              "MIC-6-5"
            ]
          },
          {
            "title": "Bridge topic 90 · HIV · first exposure",
            "guide": "Bridge topic 90 · HIV · first exposure\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "drill",
            "ref": "MIC-6-6",
            "id": "gotham-atomic-micro-06-008-bridge-topic-90-hiv-first-exposure",
            "sourceRefs": [
              "MIC-6-6"
            ]
          },
          {
            "title": "Spaced recall and error log",
            "guide": "Recall K1 anchors and scheduled earlier days. Record errors, then retrieve without notes. Day 6 checkpoint: explain the organism and practical workflow aloud.",
            "kind": "drill",
            "ref": "MIC-RECALL-6",
            "id": "gotham-atomic-micro-06-009-spaced-recall-and-error-log",
            "sourceRefs": [
              "MIC-RECALL-6"
            ]
          }
        ],
        "brief": [
          [
            "Daily method",
            "Weekdays about 4.5 hours; weekends about 6 hours. Retrieval first, then theory, practical rehearsal and MCQ/essay drill."
          ]
        ],
        "replacesRecall": false
      },
      {
        "title": "Enterobacterales and enteric pathogens",
        "load": "Standard",
        "tasks": [
          {
            "title": "Theory 39 — Enterobacterales: general characteristics",
            "guide": "Theory 39 · Enterobacterales overview\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "theory",
            "ref": "T39",
            "id": "gotham-atomic-micro-07-001-theory-39-enterobacterales-general",
            "sourceRefs": [
              "T39"
            ]
          },
          {
            "title": "Theory 40 — Escherichia coli",
            "guide": "Theory 40–42 · enteric pathogens\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "theory",
            "ref": "T40",
            "id": "gotham-atomic-micro-07-002-theory-40-escherichia-coli",
            "sourceRefs": [
              "T40"
            ]
          },
          {
            "title": "Theory 41 — Shigella",
            "guide": "Theory 40–42 · enteric pathogens\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "theory",
            "ref": "T41",
            "id": "gotham-atomic-micro-07-003-theory-41-shigella",
            "sourceRefs": [
              "T41"
            ]
          },
          {
            "title": "Theory 42 — Salmonella",
            "guide": "Theory 40–42 · enteric pathogens\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "theory",
            "ref": "T42",
            "id": "gotham-atomic-micro-07-004-theory-42-salmonella",
            "sourceRefs": [
              "T42"
            ]
          },
          {
            "title": "Theory 47 — Enteric pathogens and related organisms",
            "guide": "Theory 47 · enteric pathogens\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "theory",
            "ref": "T47",
            "id": "gotham-atomic-micro-07-005-theory-47-enteric-pathogens-and-re",
            "sourceRefs": [
              "T47"
            ]
          },
          {
            "title": "Theory 97 — Gastrointestinal infection diagnosis",
            "guide": "Clinical link 97 · gastrointestinal infections\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "theory",
            "ref": "T97",
            "id": "gotham-atomic-micro-07-006-theory-97-gastrointestinal-infecti",
            "sourceRefs": [
              "T97"
            ]
          },
          {
            "title": "Practical 22 — Microbiological diagnosis of Shigella infection",
            "guide": "**Practical 22 — Microbiological diagnosis of Shigella infection.**\n\nStudy this practical as a separate numbered objective. From your course manual, identify the specimen or material, diagnostic principle, method sequence, expected findings, interpretation, limitations and relevant safety or referral considerations. Explain how the result supports the diagnosis. Do not combine this practical with another number.",
            "kind": "practical",
            "ref": "P22",
            "id": "gotham-atomic-micro-07-007-practical-22-microbiological-diagn",
            "sourceRefs": [
              "P22"
            ]
          },
          {
            "title": "Practical 23 — Microbiological diagnosis of typhoid fever",
            "guide": "**Practical 23 — Microbiological diagnosis of typhoid fever.**\n\nStudy this practical as a separate numbered objective. From your course manual, identify the specimen or material, diagnostic principle, method sequence, expected findings, interpretation, limitations and relevant safety or referral considerations. Explain how the result supports the diagnosis. Do not combine this practical with another number.",
            "kind": "practical",
            "ref": "P23",
            "id": "gotham-atomic-micro-07-008-practical-23-microbiological-diagn",
            "sourceRefs": [
              "P23"
            ]
          },
          {
            "title": "Practical 24 — Microbiological diagnosis of Salmonella enterocolitis",
            "guide": "**Practical 24 — Microbiological diagnosis of Salmonella enterocolitis.**\n\nStudy this practical as a separate numbered objective. From your course manual, identify the specimen or material, diagnostic principle, method sequence, expected findings, interpretation, limitations and relevant safety or referral considerations. Explain how the result supports the diagnosis. Do not combine this practical with another number.",
            "kind": "practical",
            "ref": "P24",
            "id": "gotham-atomic-micro-07-009-practical-24-microbiological-diagn",
            "sourceRefs": [
              "P24"
            ]
          },
          {
            "title": "Practical 25 — Microbiological diagnosis of Escherichia coli infections",
            "guide": "**Practical 25 — Microbiological diagnosis of Escherichia coli infections.**\n\nStudy this practical as a separate numbered objective. From your course manual, identify the specimen or material, diagnostic principle, method sequence, expected findings, interpretation, limitations and relevant safety or referral considerations. Explain how the result supports the diagnosis. Do not combine this practical with another number.",
            "kind": "practical",
            "ref": "P25",
            "id": "gotham-atomic-micro-07-010-practical-25-microbiological-diagn",
            "sourceRefs": [
              "P25"
            ]
          },
          {
            "title": "Practical 26 — Microbiological diagnosis of cholera",
            "guide": "**Practical 26 — Microbiological diagnosis of cholera.**\n\nStudy this practical as a separate numbered objective. From your course manual, identify the specimen or material, diagnostic principle, method sequence, expected findings, interpretation, limitations and relevant safety or referral considerations. Explain how the result supports the diagnosis. Do not combine this practical with another number.",
            "kind": "practical",
            "ref": "P26",
            "id": "gotham-atomic-micro-07-011-practical-26-microbiological-diagn",
            "sourceRefs": [
              "P26"
            ]
          },
          {
            "title": "Spaced recall and error log",
            "guide": "Recall K1 anchors and scheduled earlier days. Record errors, then retrieve without notes. Day 7 checkpoint: explain the organism and practical workflow aloud.",
            "kind": "drill",
            "ref": "MIC-RECALL-7",
            "id": "gotham-atomic-micro-07-012-spaced-recall-and-error-log",
            "sourceRefs": [
              "MIC-RECALL-7"
            ]
          }
        ],
        "brief": [
          [
            "Daily method",
            "Weekdays about 4.5 hours; weekends about 6 hours. Retrieval first, then theory, practical rehearsal and MCQ/essay drill."
          ]
        ],
        "replacesRecall": false
      },
      {
        "title": "Non-enteric Gram-negatives and diagnosis",
        "load": "Standard",
        "tasks": [
          {
            "title": "Theory 50 — Haemophilus influenzae",
            "guide": "Theory 50–51 · non-enteric Gram-negatives\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "theory",
            "ref": "T50",
            "id": "gotham-atomic-micro-08-001-theory-50-haemophilus-influenzae",
            "sourceRefs": [
              "T50"
            ]
          },
          {
            "title": "Theory 51 — Non-enteric Gram-negative bacteria",
            "guide": "Theory 50–51 · non-enteric Gram-negatives\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "theory",
            "ref": "T51",
            "id": "gotham-atomic-micro-08-002-theory-51-non-enteric-gram-negativ",
            "sourceRefs": [
              "T51"
            ]
          },
          {
            "title": "Theory 53 — Respiratory and urinary pathogens",
            "guide": "Theory 53 · respiratory and urinary pathogens\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "theory",
            "ref": "T53",
            "id": "gotham-atomic-micro-08-003-theory-53-respiratory-and-urinary-",
            "sourceRefs": [
              "T53"
            ]
          },
          {
            "title": "Theory 94 — Respiratory infection diagnosis",
            "guide": "Clinical link 94 · respiratory diagnosis\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "theory",
            "ref": "T94",
            "id": "gotham-atomic-micro-08-004-theory-94-respiratory-infection-di",
            "sourceRefs": [
              "T94"
            ]
          },
          {
            "title": "Theory 95 — Urinary infection diagnosis",
            "guide": "Clinical link 95 · urinary diagnosis\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "theory",
            "ref": "T95",
            "id": "gotham-atomic-micro-08-005-theory-95-urinary-infection-diagno",
            "sourceRefs": [
              "T95"
            ]
          },
          {
            "title": "Practical 17 — Microbiological diagnosis of pertussis",
            "guide": "**Practical 17 — Microbiological diagnosis of pertussis.**\n\nStudy this practical as a separate numbered objective. From your course manual, identify the specimen or material, diagnostic principle, method sequence, expected findings, interpretation, limitations and relevant safety or referral considerations. Explain how the result supports the diagnosis. Do not combine this practical with another number.",
            "kind": "practical",
            "ref": "P17",
            "id": "gotham-atomic-micro-08-006-practical-17-microbiological-diagn",
            "sourceRefs": [
              "P17"
            ]
          },
          {
            "title": "Practical 21 — Microbiological diagnosis of Haemophilus influenzae infection",
            "guide": "**Practical 21 — Microbiological diagnosis of Haemophilus influenzae infection.**\n\nStudy this practical as a separate numbered objective. From your course manual, identify the specimen or material, diagnostic principle, method sequence, expected findings, interpretation, limitations and relevant safety or referral considerations. Explain how the result supports the diagnosis. Do not combine this practical with another number.",
            "kind": "practical",
            "ref": "P21",
            "id": "gotham-atomic-micro-08-007-practical-21-microbiological-diagn",
            "sourceRefs": [
              "P21"
            ]
          },
          {
            "title": "Practical 27 — Microbiological diagnosis of Pseudomonas aeruginosa infections",
            "guide": "**Practical 27 — Microbiological diagnosis of Pseudomonas aeruginosa infections.**\n\nStudy this practical as a separate numbered objective. From your course manual, identify the specimen or material, diagnostic principle, method sequence, expected findings, interpretation, limitations and relevant safety or referral considerations. Explain how the result supports the diagnosis. Do not combine this practical with another number.",
            "kind": "practical",
            "ref": "P27",
            "id": "gotham-atomic-micro-08-008-practical-27-microbiological-diagn",
            "sourceRefs": [
              "P27"
            ]
          },
          {
            "title": "Spaced recall and error log",
            "guide": "Recall K1 anchors and scheduled earlier days. Record errors, then retrieve without notes. Day 8 checkpoint: explain the organism and practical workflow aloud.",
            "kind": "drill",
            "ref": "MIC-RECALL-8",
            "id": "gotham-atomic-micro-08-009-spaced-recall-and-error-log",
            "sourceRefs": [
              "MIC-RECALL-8"
            ]
          }
        ],
        "brief": [
          [
            "Daily method",
            "Weekdays about 4.5 hours; weekends about 6 hours. Retrieval first, then theory, practical rehearsal and MCQ/essay drill."
          ]
        ],
        "replacesRecall": false
      },
      {
        "title": "Gram-positive rods, clostridia and CNS infections",
        "load": "Standard",
        "tasks": [
          {
            "title": "Theory 55 — Corynebacterium diphtheriae",
            "guide": "Theory 55–56 · Gram-positive rods and clostridia\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "theory",
            "ref": "T55",
            "id": "gotham-atomic-micro-09-001-theory-55-corynebacterium-diphther",
            "sourceRefs": [
              "T55"
            ]
          },
          {
            "title": "Theory 56 — Listeria monocytogenes",
            "guide": "Theory 55–56 · Gram-positive rods and clostridia\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "theory",
            "ref": "T56",
            "id": "gotham-atomic-micro-09-002-theory-56-listeria-monocytogenes",
            "sourceRefs": [
              "T56"
            ]
          },
          {
            "title": "Theory 60 — Bacillus anthracis and Bacillus cereus",
            "guide": "Theory 60–61 · CNS infection organisms\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "theory",
            "ref": "T60",
            "id": "gotham-atomic-micro-09-003-theory-60-bacillus-anthracis-and-b",
            "sourceRefs": [
              "T60"
            ]
          },
          {
            "title": "Theory 61 — Clostridium perfringens and histotoxic clostridia",
            "guide": "Theory 60–61 · CNS infection organisms\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "theory",
            "ref": "T61",
            "id": "gotham-atomic-micro-09-004-theory-61-clostridium-perfringens-",
            "sourceRefs": [
              "T61"
            ]
          },
          {
            "title": "Theory 92 — CNS infections",
            "guide": "Clinical link 92 · CNS infections\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "theory",
            "ref": "T92",
            "id": "gotham-atomic-micro-09-005-theory-92-cns-infections",
            "sourceRefs": [
              "T92"
            ]
          },
          {
            "title": "Practical 15 — Microbiological diagnosis of anthrax",
            "guide": "**Practical 15 — Microbiological diagnosis of anthrax.**\n\nStudy this practical as a separate numbered objective. From your course manual, identify the specimen or material, diagnostic principle, method sequence, expected findings, interpretation, limitations and relevant safety or referral considerations. Explain how the result supports the diagnosis. Do not combine this practical with another number.",
            "kind": "practical",
            "ref": "P15",
            "id": "gotham-atomic-micro-09-006-practical-15-microbiological-diagn",
            "sourceRefs": [
              "P15"
            ]
          },
          {
            "title": "Practical 16 — Microbiological diagnosis of diphtheria",
            "guide": "**Practical 16 — Microbiological diagnosis of diphtheria.**\n\nStudy this practical as a separate numbered objective. From your course manual, identify the specimen or material, diagnostic principle, method sequence, expected findings, interpretation, limitations and relevant safety or referral considerations. Explain how the result supports the diagnosis. Do not combine this practical with another number.",
            "kind": "practical",
            "ref": "P16",
            "id": "gotham-atomic-micro-09-007-practical-16-microbiological-diagn",
            "sourceRefs": [
              "P16"
            ]
          },
          {
            "title": "Practical 18 — Microbiological diagnosis of Listeria infection",
            "guide": "**Practical 18 — Microbiological diagnosis of Listeria infection.**\n\nStudy this practical as a separate numbered objective. From your course manual, identify the specimen or material, diagnostic principle, method sequence, expected findings, interpretation, limitations and relevant safety or referral considerations. Explain how the result supports the diagnosis. Do not combine this practical with another number.",
            "kind": "practical",
            "ref": "P18",
            "id": "gotham-atomic-micro-09-008-practical-18-microbiological-diagn",
            "sourceRefs": [
              "P18"
            ]
          },
          {
            "title": "Practical 28 — Microbiological diagnosis of Clostridium perfringens infections",
            "guide": "**Practical 28 — Microbiological diagnosis of Clostridium perfringens infections.**\n\nStudy this practical as a separate numbered objective. From your course manual, identify the specimen or material, diagnostic principle, method sequence, expected findings, interpretation, limitations and relevant safety or referral considerations. Explain how the result supports the diagnosis. Do not combine this practical with another number.",
            "kind": "practical",
            "ref": "P28",
            "id": "gotham-atomic-micro-09-009-practical-28-microbiological-diagn",
            "sourceRefs": [
              "P28"
            ]
          },
          {
            "title": "Link-up 62 · tetanus and botulism",
            "guide": "Link-up 62–63 · tetanus and botulism\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "drill",
            "ref": "MIC-9-7",
            "id": "gotham-atomic-micro-09-010-link-up-62-tetanus-and-botulism",
            "sourceRefs": [
              "MIC-9-7"
            ]
          },
          {
            "title": "Link-up 63 · tetanus and botulism",
            "guide": "Link-up 62–63 · tetanus and botulism\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "drill",
            "ref": "MIC-9-7",
            "id": "gotham-atomic-micro-09-011-link-up-63-tetanus-and-botulism",
            "sourceRefs": [
              "MIC-9-7"
            ]
          },
          {
            "title": "Link-up 81 · enteroviruses · first exposure",
            "guide": "Link-up 81–83 · enteroviruses · first exposure\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "drill",
            "ref": "MIC-9-8",
            "id": "gotham-atomic-micro-09-012-link-up-81-enteroviruses-first-exp",
            "sourceRefs": [
              "MIC-9-8"
            ]
          },
          {
            "title": "Link-up 82 · enteroviruses · first exposure",
            "guide": "Link-up 81–83 · enteroviruses · first exposure\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "drill",
            "ref": "MIC-9-8",
            "id": "gotham-atomic-micro-09-013-link-up-82-enteroviruses-first-exp",
            "sourceRefs": [
              "MIC-9-8"
            ]
          },
          {
            "title": "Link-up 83 · enteroviruses · first exposure",
            "guide": "Link-up 81–83 · enteroviruses · first exposure\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "drill",
            "ref": "MIC-9-8",
            "id": "gotham-atomic-micro-09-014-link-up-83-enteroviruses-first-exp",
            "sourceRefs": [
              "MIC-9-8"
            ]
          },
          {
            "title": "Spaced recall and error log",
            "guide": "Recall K1 anchors and scheduled earlier days. Record errors, then retrieve without notes. Day 9 checkpoint: explain the organism and practical workflow aloud.",
            "kind": "drill",
            "ref": "MIC-RECALL-9",
            "id": "gotham-atomic-micro-09-015-spaced-recall-and-error-log",
            "sourceRefs": [
              "MIC-RECALL-9"
            ]
          }
        ],
        "brief": [
          [
            "Daily method",
            "Weekdays about 4.5 hours; weekends about 6 hours. Retrieval first, then theory, practical rehearsal and MCQ/essay drill."
          ]
        ],
        "replacesRecall": false
      },
      {
        "title": "TB, fungi and integration",
        "load": "Heavy",
        "tasks": [
          {
            "title": "Theory 57 — Mycobacterium tuberculosis",
            "guide": "Theory 57 · tuberculosis\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "theory",
            "ref": "T57",
            "id": "gotham-atomic-micro-10-001-theory-57-mycobacterium-tuberculos",
            "sourceRefs": [
              "T57"
            ]
          },
          {
            "title": "Theory 70 — General medical mycology",
            "guide": "Theory 70 · general mycology\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "theory",
            "ref": "T70",
            "id": "gotham-atomic-micro-10-002-theory-70-general-medical-mycology",
            "sourceRefs": [
              "T70"
            ]
          },
          {
            "title": "Theory 71 — Opportunistic fungal pathogens",
            "guide": "Theory 71 · fungal pathogens\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "theory",
            "ref": "T71",
            "id": "gotham-atomic-micro-10-003-theory-71-opportunistic-fungal-pat",
            "sourceRefs": [
              "T71"
            ]
          },
          {
            "title": "Practical 29 — Microbiological diagnosis of tuberculosis",
            "guide": "**Practical 29 — Microbiological diagnosis of tuberculosis.**\n\nStudy this practical as a separate numbered objective. From your course manual, identify the specimen or material, diagnostic principle, method sequence, expected findings, interpretation, limitations and relevant safety or referral considerations. Explain how the result supports the diagnosis. Do not combine this practical with another number.",
            "kind": "practical",
            "ref": "P29",
            "id": "gotham-atomic-micro-10-004-practical-29-microbiological-diagn",
            "sourceRefs": [
              "P29"
            ]
          },
          {
            "title": "Practical 30 — Microbiological diagnosis of Candida infections",
            "guide": "**Practical 30 — Microbiological diagnosis of Candida infections.**\n\nStudy this practical as a separate numbered objective. From your course manual, identify the specimen or material, diagnostic principle, method sequence, expected findings, interpretation, limitations and relevant safety or referral considerations. Explain how the result supports the diagnosis. Do not combine this practical with another number.",
            "kind": "practical",
            "ref": "P30",
            "id": "gotham-atomic-micro-10-005-practical-30-microbiological-diagn",
            "sourceRefs": [
              "P30"
            ]
          },
          {
            "title": "K1 comeback · 12 anchor concepts",
            "guide": "K1 comeback · 12 anchor concepts\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "drill",
            "ref": "MIC-10-5",
            "id": "gotham-atomic-micro-10-006-k1-comeback-12-anchor-concepts",
            "sourceRefs": [
              "MIC-10-5"
            ]
          },
          {
            "title": "30 mixed MCQs",
            "guide": "30 mixed MCQs\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "exam",
            "ref": "MIC-10-6",
            "id": "gotham-atomic-micro-10-007-30-mixed-mcqs",
            "sourceRefs": [
              "MIC-10-6"
            ]
          },
          {
            "title": "Three random practicals",
            "guide": "Three random practicals\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "exam",
            "ref": "MIC-10-7",
            "id": "gotham-atomic-micro-10-008-three-random-practicals",
            "sourceRefs": [
              "MIC-10-7"
            ]
          },
          {
            "title": "500-word essay and diagram",
            "guide": "500-word essay and diagram\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "exam",
            "ref": "MIC-10-8",
            "id": "gotham-atomic-micro-10-009-500-word-essay-and-diagram",
            "sourceRefs": [
              "MIC-10-8"
            ]
          },
          {
            "title": "Confidence sweep and error-log repair",
            "guide": "Confidence sweep and error-log repair\nUse organism → morphology/stain → culture → virulence/pathogenesis → disease → specimen → diagnosis → prevention/treatment as the recall chain.",
            "kind": "drill",
            "ref": "MIC-10-9",
            "id": "gotham-atomic-micro-10-010-confidence-sweep-and-error-log-rep",
            "sourceRefs": [
              "MIC-10-9"
            ]
          },
          {
            "title": "Spaced recall and error log",
            "guide": "Recall K1 anchors and scheduled earlier days. Record errors, then retrieve without notes. Day 10 checkpoint: explain the organism and practical workflow aloud.",
            "kind": "drill",
            "ref": "MIC-RECALL-10",
            "id": "gotham-atomic-micro-10-011-spaced-recall-and-error-log",
            "sourceRefs": [
              "MIC-RECALL-10"
            ]
          }
        ],
        "brief": [
          [
            "Daily method",
            "Weekdays about 4.5 hours; weekends about 6 hours. Retrieval first, then theory, practical rehearsal and MCQ/essay drill."
          ]
        ],
        "replacesRecall": false
      }
    ]
  },
  {
    "id": "bg",
    "name": "Bulgarian Language",
    "code": "THE LANGUAGE LAB",
    "tag": "Turn vocabulary and grammar into usable speech.",
    "hue": "#f0c66b",
    "protocol": [
      [
        "Recall",
        "Yesterday, three days ago and seven days ago, closed-book."
      ],
      [
        "Speaking",
        "Read aloud in phrase chunks, then produce 8–10 original sentences."
      ],
      [
        "Vocabulary",
        "Recognition before production; maintain a red list."
      ]
    ],
    "handoff": [],
    "days": [
      {
        "title": "Light launch",
        "load": "Light",
        "tasks": [
          {
            "title": "Map files and syllabus; build red list",
            "guide": "Map files and syllabus; build red list\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "drill",
            "ref": "BG-1-1",
            "id": "gotham-atomic-bg-01-001-map-files-and-syllabus-build-red-l",
            "sourceRefs": [
              "BG-1-1"
            ]
          },
          {
            "title": "Cyrillic drill",
            "guide": "Cyrillic drill\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "drill",
            "ref": "BG-1-2",
            "id": "gotham-atomic-bg-01-002-cyrillic-drill",
            "sourceRefs": [
              "BG-1-2"
            ]
          },
          {
            "title": "G1 §10 · present tense of СЪМ",
            "guide": "G1 §10 · present tense of СЪМ\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "theory",
            "ref": "BG-1-3",
            "id": "gotham-atomic-bg-01-003-g1-10-present-tense-of",
            "sourceRefs": [
              "BG-1-3"
            ]
          },
          {
            "title": "Vocabulary I — greetings",
            "guide": "Vocabulary I–II · greetings and acquaintance\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "theory",
            "ref": "BG-VOC-I",
            "id": "gotham-atomic-bg-01-004-vocabulary-i-greetings",
            "sourceRefs": [
              "BG-VOC-I"
            ]
          },
          {
            "title": "Vocabulary II — acquaintance",
            "guide": "Vocabulary I–II · greetings and acquaintance\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "theory",
            "ref": "BG-VOC-II",
            "id": "gotham-atomic-bg-01-005-vocabulary-ii-acquaintance",
            "sourceRefs": [
              "BG-VOC-II"
            ]
          },
          {
            "title": "S1 Unit 1 — individual unit practice",
            "guide": "S1 U1–2 · introduce yourself\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "drill",
            "ref": "S1-U1",
            "id": "gotham-atomic-bg-01-006-s1-unit-1-individual-unit-practice",
            "sourceRefs": [
              "S1-U1"
            ]
          },
          {
            "title": "S1 Unit 2 — individual unit practice",
            "guide": "S1 U1–2 · introduce yourself\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "drill",
            "ref": "S1-U2",
            "id": "gotham-atomic-bg-01-007-s1-unit-2-individual-unit-practice",
            "sourceRefs": [
              "S1-U2"
            ]
          },
          {
            "title": "Daily Bulgarian speaking practice",
            "guide": "Recall yesterday, three days ago and seven days ago where applicable. Speak 8–10 original sentences. At night answer five self-test questions; do not add new material. Vocabulary: recognise first, produce later. If behind, drop the speaking extension, never double up.",
            "kind": "drill",
            "ref": "BG-SPEAK-1",
            "id": "gotham-atomic-bg-01-008-daily-bulgarian-speaking-practice",
            "sourceRefs": [
              "BG-SPEAK-1"
            ]
          },
          {
            "title": "Spaced vocabulary and grammar recall",
            "guide": "Recall yesterday, three days ago and seven days ago where applicable. Speak 8–10 original sentences. At night answer five self-test questions; do not add new material. Vocabulary: recognise first, produce later. If behind, drop the speaking extension, never double up.",
            "kind": "drill",
            "ref": "BG-RECALL-1",
            "id": "gotham-atomic-bg-01-009-spaced-vocabulary-and-grammar-reca",
            "sourceRefs": [
              "BG-RECALL-1"
            ]
          }
        ],
        "brief": [
          [
            "Daily method",
            "Read aloud 5–6 example sentences three times; practise phrase chunks and natural speech."
          ]
        ],
        "replacesRecall": false
      },
      {
        "title": "Nouns and adjectives",
        "load": "Standard",
        "tasks": [
          {
            "title": "G1 §1 · noun plurals and countability",
            "guide": "G1 §1 · noun plurals and countability\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "theory",
            "ref": "BG-2-1",
            "id": "gotham-atomic-bg-02-001-g1-1-noun-plurals-and-countability",
            "sourceRefs": [
              "BG-2-1"
            ]
          },
          {
            "title": "G1 §2 · definite article",
            "guide": "G1 §2 · definite article\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "theory",
            "ref": "BG-2-2",
            "id": "gotham-atomic-bg-02-002-g1-2-definite-article",
            "sourceRefs": [
              "BG-2-2"
            ]
          },
          {
            "title": "G1 §3 · adjective gender and number",
            "guide": "G1 §3 · adjective gender and number\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "theory",
            "ref": "BG-2-3",
            "id": "gotham-atomic-bg-02-003-g1-3-adjective-gender-and-number",
            "sourceRefs": [
              "BG-2-3"
            ]
          },
          {
            "title": "Vocabulary III · university",
            "guide": "Vocabulary III · university\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "theory",
            "ref": "BG-2-4",
            "id": "gotham-atomic-bg-02-004-vocabulary-iii-university",
            "sourceRefs": [
              "BG-2-4"
            ]
          },
          {
            "title": "S1 Unit 3 — individual unit practice",
            "guide": "S1 U3–5 + countability from U11\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "drill",
            "ref": "S1-U3",
            "id": "gotham-atomic-bg-02-005-s1-unit-3-individual-unit-practice",
            "sourceRefs": [
              "S1-U3"
            ]
          },
          {
            "title": "S1 Unit 4 — individual unit practice",
            "guide": "S1 U3–5 + countability from U11\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "drill",
            "ref": "S1-U4",
            "id": "gotham-atomic-bg-02-006-s1-unit-4-individual-unit-practice",
            "sourceRefs": [
              "S1-U4"
            ]
          },
          {
            "title": "S1 Unit 5 — individual unit practice",
            "guide": "S1 U3–5 + countability from U11\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "drill",
            "ref": "S1-U5",
            "id": "gotham-atomic-bg-02-007-s1-unit-5-individual-unit-practice",
            "sourceRefs": [
              "S1-U5"
            ]
          },
          {
            "title": "Daily Bulgarian speaking practice",
            "guide": "Recall yesterday, three days ago and seven days ago where applicable. Speak 8–10 original sentences. At night answer five self-test questions; do not add new material. Vocabulary: recognise first, produce later. If behind, drop the speaking extension, never double up.",
            "kind": "drill",
            "ref": "BG-SPEAK-2",
            "id": "gotham-atomic-bg-02-008-daily-bulgarian-speaking-practice",
            "sourceRefs": [
              "BG-SPEAK-2"
            ]
          },
          {
            "title": "Spaced vocabulary and grammar recall",
            "guide": "Recall yesterday, three days ago and seven days ago where applicable. Speak 8–10 original sentences. At night answer five self-test questions; do not add new material. Vocabulary: recognise first, produce later. If behind, drop the speaking extension, never double up.",
            "kind": "drill",
            "ref": "BG-RECALL-2",
            "id": "gotham-atomic-bg-02-009-spaced-vocabulary-and-grammar-reca",
            "sourceRefs": [
              "BG-RECALL-2"
            ]
          }
        ],
        "brief": [
          [
            "Daily method",
            "Read aloud 5–6 example sentences three times; practise phrase chunks and natural speech."
          ]
        ],
        "replacesRecall": false
      },
      {
        "title": "Verbs, pronouns and home",
        "load": "Standard",
        "tasks": [
          {
            "title": "G1 §11 · present tense all conjugations",
            "guide": "G1 §11 · present tense all conjugations\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "theory",
            "ref": "BG-3-1",
            "id": "gotham-atomic-bg-03-001-g1-11-present-tense-all-conjugatio",
            "sourceRefs": [
              "BG-3-1"
            ]
          },
          {
            "title": "G1 §12 · reflexive verbs",
            "guide": "G1 §12 · reflexive verbs\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "theory",
            "ref": "BG-3-2",
            "id": "gotham-atomic-bg-03-002-g1-12-reflexive-verbs",
            "sourceRefs": [
              "BG-3-2"
            ]
          },
          {
            "title": "G1 §9 · interrogative, demonstrative and relative pronouns",
            "guide": "G1 §9 · interrogative, demonstrative and relative pronouns\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "theory",
            "ref": "BG-3-3",
            "id": "gotham-atomic-bg-03-003-g1-9-interrogative-demonstrative-a",
            "sourceRefs": [
              "BG-3-3"
            ]
          },
          {
            "title": "Vocabulary IV · home",
            "guide": "Vocabulary IV · home\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "theory",
            "ref": "BG-3-4",
            "id": "gotham-atomic-bg-03-004-vocabulary-iv-home",
            "sourceRefs": [
              "BG-3-4"
            ]
          },
          {
            "title": "S1 Unit 7 — individual unit practice",
            "guide": "S1 U7–10 + S2 U18 apartment\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "drill",
            "ref": "S1-U7",
            "id": "gotham-atomic-bg-03-005-s1-unit-7-individual-unit-practice",
            "sourceRefs": [
              "S1-U7"
            ]
          },
          {
            "title": "S1 Unit 8 — individual unit practice",
            "guide": "S1 U7–10 + S2 U18 apartment\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "drill",
            "ref": "S1-U8",
            "id": "gotham-atomic-bg-03-006-s1-unit-8-individual-unit-practice",
            "sourceRefs": [
              "S1-U8"
            ]
          },
          {
            "title": "S1 Unit 9 — individual unit practice",
            "guide": "S1 U7–10 + S2 U18 apartment\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "drill",
            "ref": "S1-U9",
            "id": "gotham-atomic-bg-03-007-s1-unit-9-individual-unit-practice",
            "sourceRefs": [
              "S1-U9"
            ]
          },
          {
            "title": "S1 Unit 10 — individual unit practice",
            "guide": "S1 U7–10 + S2 U18 apartment\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "drill",
            "ref": "S1-U10",
            "id": "gotham-atomic-bg-03-008-s1-unit-10-individual-unit-practic",
            "sourceRefs": [
              "S1-U10"
            ]
          },
          {
            "title": "S2 Unit 18 — individual unit practice",
            "guide": "S1 U7–10 + S2 U18 apartment\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "drill",
            "ref": "S2-U18",
            "id": "gotham-atomic-bg-03-009-s2-unit-18-individual-unit-practic",
            "sourceRefs": [
              "S2-U18"
            ]
          },
          {
            "title": "Daily Bulgarian speaking practice",
            "guide": "Recall yesterday, three days ago and seven days ago where applicable. Speak 8–10 original sentences. At night answer five self-test questions; do not add new material. Vocabulary: recognise first, produce later. If behind, drop the speaking extension, never double up.",
            "kind": "drill",
            "ref": "BG-SPEAK-3",
            "id": "gotham-atomic-bg-03-010-daily-bulgarian-speaking-practice",
            "sourceRefs": [
              "BG-SPEAK-3"
            ]
          },
          {
            "title": "Spaced vocabulary and grammar recall",
            "guide": "Recall yesterday, three days ago and seven days ago where applicable. Speak 8–10 original sentences. At night answer five self-test questions; do not add new material. Vocabulary: recognise first, produce later. If behind, drop the speaking extension, never double up.",
            "kind": "drill",
            "ref": "BG-RECALL-3",
            "id": "gotham-atomic-bg-03-011-spaced-vocabulary-and-grammar-reca",
            "sourceRefs": [
              "BG-RECALL-3"
            ]
          }
        ],
        "brief": [
          [
            "Daily method",
            "Read aloud 5–6 example sentences three times; practise phrase chunks and natural speech."
          ]
        ],
        "replacesRecall": false
      },
      {
        "title": "Numbers, time and town",
        "load": "Standard",
        "tasks": [
          {
            "title": "G1 §16 · numbers",
            "guide": "G1 §16 · numbers\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "theory",
            "ref": "BG-4-1",
            "id": "gotham-atomic-bg-04-001-g1-16-numbers",
            "sourceRefs": [
              "BG-4-1"
            ]
          },
          {
            "title": "G1 §10 · past and future of СЪМ",
            "guide": "G1 §10 · past and future of СЪМ\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "theory",
            "ref": "BG-4-2",
            "id": "gotham-atomic-bg-04-002-g1-10-past-and-future-of",
            "sourceRefs": [
              "BG-4-2"
            ]
          },
          {
            "title": "Vocabulary V · town",
            "guide": "Vocabulary V · town\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "theory",
            "ref": "BG-4-3",
            "id": "gotham-atomic-bg-04-003-vocabulary-v-town",
            "sourceRefs": [
              "BG-4-3"
            ]
          },
          {
            "title": "Vocabulary VII · time, days, months and seasons",
            "guide": "Vocabulary VII · time, days, months and seasons\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "theory",
            "ref": "BG-4-4",
            "id": "gotham-atomic-bg-04-004-vocabulary-vii-time-days-months-an",
            "sourceRefs": [
              "BG-4-4"
            ]
          },
          {
            "title": "S1 Unit 6 — individual unit practice",
            "guide": "S1 U6 + S2 U16–17 + S3 U2 numbers to one million\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "drill",
            "ref": "S1-U6",
            "id": "gotham-atomic-bg-04-005-s1-unit-6-individual-unit-practice",
            "sourceRefs": [
              "S1-U6"
            ]
          },
          {
            "title": "S2 Unit 16 — individual unit practice",
            "guide": "S1 U6 + S2 U16–17 + S3 U2 numbers to one million\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "drill",
            "ref": "S2-U16",
            "id": "gotham-atomic-bg-04-006-s2-unit-16-individual-unit-practic",
            "sourceRefs": [
              "S2-U16"
            ]
          },
          {
            "title": "S2 Unit 17 — individual unit practice",
            "guide": "S1 U6 + S2 U16–17 + S3 U2 numbers to one million\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "drill",
            "ref": "S2-U17",
            "id": "gotham-atomic-bg-04-007-s2-unit-17-individual-unit-practic",
            "sourceRefs": [
              "S2-U17"
            ]
          },
          {
            "title": "S3 Unit 2 — individual unit practice",
            "guide": "S1 U6 + S2 U16–17 + S3 U2 numbers to one million\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "drill",
            "ref": "S3-U2",
            "id": "gotham-atomic-bg-04-008-s3-unit-2-individual-unit-practice",
            "sourceRefs": [
              "S3-U2"
            ]
          },
          {
            "title": "Daily Bulgarian speaking practice",
            "guide": "Recall yesterday, three days ago and seven days ago where applicable. Speak 8–10 original sentences. At night answer five self-test questions; do not add new material. Vocabulary: recognise first, produce later. If behind, drop the speaking extension, never double up.",
            "kind": "drill",
            "ref": "BG-SPEAK-4",
            "id": "gotham-atomic-bg-04-009-daily-bulgarian-speaking-practice",
            "sourceRefs": [
              "BG-SPEAK-4"
            ]
          },
          {
            "title": "Spaced vocabulary and grammar recall",
            "guide": "Recall yesterday, three days ago and seven days ago where applicable. Speak 8–10 original sentences. At night answer five self-test questions; do not add new material. Vocabulary: recognise first, produce later. If behind, drop the speaking extension, never double up.",
            "kind": "drill",
            "ref": "BG-RECALL-4",
            "id": "gotham-atomic-bg-04-010-spaced-vocabulary-and-grammar-reca",
            "sourceRefs": [
              "BG-RECALL-4"
            ]
          }
        ],
        "brief": [
          [
            "Daily method",
            "Read aloud 5–6 example sentences three times; practise phrase chunks and natural speech."
          ]
        ],
        "replacesRecall": false
      },
      {
        "title": "Pronoun cluster",
        "load": "Heavy",
        "tasks": [
          {
            "title": "G1 §5 · short possessive pronouns",
            "guide": "G1 §5 · short possessive pronouns\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "theory",
            "ref": "BG-5-1",
            "id": "gotham-atomic-bg-05-001-g1-5-short-possessive-pronouns",
            "sourceRefs": [
              "BG-5-1"
            ]
          },
          {
            "title": "G1 §6 · accusative pronouns and БОЛИ/БОЛЯТ МЕ",
            "guide": "G1 §6 · accusative pronouns and БОЛИ/БОЛЯТ МЕ\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "theory",
            "ref": "BG-5-2",
            "id": "gotham-atomic-bg-05-002-g1-6-accusative-pronouns-and",
            "sourceRefs": [
              "BG-5-2"
            ]
          },
          {
            "title": "G1 §7 · dative pronouns",
            "guide": "G1 §7 · dative pronouns\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "theory",
            "ref": "BG-5-3",
            "id": "gotham-atomic-bg-05-003-g1-7-dative-pronouns",
            "sourceRefs": [
              "BG-5-3"
            ]
          },
          {
            "title": "G1 §8 · word order",
            "guide": "G1 §8 · word order\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "theory",
            "ref": "BG-5-4",
            "id": "gotham-atomic-bg-05-004-g1-8-word-order",
            "sourceRefs": [
              "BG-5-4"
            ]
          },
          {
            "title": "Vocabulary VI · family and body parts 1–21",
            "guide": "Vocabulary VI · family and body parts 1–21\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "theory",
            "ref": "BG-5-5",
            "id": "gotham-atomic-bg-05-005-vocabulary-vi-family-and-body-part",
            "sourceRefs": [
              "BG-5-5"
            ]
          },
          {
            "title": "S1 Unit 11 — individual unit practice",
            "guide": "S1 U11 + S2 U18–21\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "drill",
            "ref": "S1-U11",
            "id": "gotham-atomic-bg-05-006-s1-unit-11-individual-unit-practic",
            "sourceRefs": [
              "S1-U11"
            ]
          },
          {
            "title": "S2 Unit 18 — individual unit practice",
            "guide": "S1 U11 + S2 U18–21\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "drill",
            "ref": "S2-U18",
            "id": "gotham-atomic-bg-05-007-s2-unit-18-individual-unit-practic",
            "sourceRefs": [
              "S2-U18"
            ]
          },
          {
            "title": "S2 Unit 19 — individual unit practice",
            "guide": "S1 U11 + S2 U18–21\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "drill",
            "ref": "S2-U19",
            "id": "gotham-atomic-bg-05-008-s2-unit-19-individual-unit-practic",
            "sourceRefs": [
              "S2-U19"
            ]
          },
          {
            "title": "S2 Unit 20 — individual unit practice",
            "guide": "S1 U11 + S2 U18–21\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "drill",
            "ref": "S2-U20",
            "id": "gotham-atomic-bg-05-009-s2-unit-20-individual-unit-practic",
            "sourceRefs": [
              "S2-U20"
            ]
          },
          {
            "title": "S2 Unit 21 — individual unit practice",
            "guide": "S1 U11 + S2 U18–21\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "drill",
            "ref": "S2-U21",
            "id": "gotham-atomic-bg-05-010-s2-unit-21-individual-unit-practic",
            "sourceRefs": [
              "S2-U21"
            ]
          },
          {
            "title": "Mini-test · Days 2–5",
            "guide": "Mini-test · Days 2–5\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "exam",
            "ref": "BG-5-7",
            "id": "gotham-atomic-bg-05-011-mini-test-days-2-5",
            "sourceRefs": [
              "BG-5-7"
            ]
          },
          {
            "title": "Daily Bulgarian speaking practice",
            "guide": "Recall yesterday, three days ago and seven days ago where applicable. Speak 8–10 original sentences. At night answer five self-test questions; do not add new material. Vocabulary: recognise first, produce later. If behind, drop the speaking extension, never double up.",
            "kind": "drill",
            "ref": "BG-SPEAK-5",
            "id": "gotham-atomic-bg-05-012-daily-bulgarian-speaking-practice",
            "sourceRefs": [
              "BG-SPEAK-5"
            ]
          },
          {
            "title": "Spaced vocabulary and grammar recall",
            "guide": "Recall yesterday, three days ago and seven days ago where applicable. Speak 8–10 original sentences. At night answer five self-test questions; do not add new material. Vocabulary: recognise first, produce later. If behind, drop the speaking extension, never double up.",
            "kind": "drill",
            "ref": "BG-RECALL-5",
            "id": "gotham-atomic-bg-05-013-spaced-vocabulary-and-grammar-reca",
            "sourceRefs": [
              "BG-RECALL-5"
            ]
          }
        ],
        "brief": [
          [
            "Daily method",
            "Read aloud 5–6 example sentences three times; practise phrase chunks and natural speech."
          ]
        ],
        "replacesRecall": false
      },
      {
        "title": "Comparison and motion",
        "load": "Heavy",
        "tasks": [
          {
            "title": "G1 §4 · comparative and superlative",
            "guide": "G1 §4 · comparative and superlative\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "theory",
            "ref": "BG-6-1",
            "id": "gotham-atomic-bg-06-001-g1-4-comparative-and-superlative",
            "sourceRefs": [
              "BG-6-1"
            ]
          },
          {
            "title": "G1 §13 · motion verbs and prepositions",
            "guide": "G1 §13 · motion verbs and prepositions\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "theory",
            "ref": "BG-6-2",
            "id": "gotham-atomic-bg-06-002-g1-13-motion-verbs-and-preposition",
            "sourceRefs": [
              "BG-6-2"
            ]
          },
          {
            "title": "G1 §14 · compound predicate",
            "guide": "G1 §14 · compound predicate\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "theory",
            "ref": "BG-6-3",
            "id": "gotham-atomic-bg-06-003-g1-14-compound-predicate",
            "sourceRefs": [
              "BG-6-3"
            ]
          },
          {
            "title": "G1 §15 · future imperfective",
            "guide": "G1 §15 · future imperfective\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "theory",
            "ref": "BG-6-4",
            "id": "gotham-atomic-bg-06-004-g1-15-future-imperfective",
            "sourceRefs": [
              "BG-6-4"
            ]
          },
          {
            "title": "Vocabulary VIII · food and drinks",
            "guide": "Vocabulary VIII · food and drinks\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "theory",
            "ref": "BG-6-5",
            "id": "gotham-atomic-bg-06-005-vocabulary-viii-food-and-drinks",
            "sourceRefs": [
              "BG-6-5"
            ]
          },
          {
            "title": "S1 Unit 12 — individual unit practice",
            "guide": "S1 U12–15 + S2 U17, U22–27\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "drill",
            "ref": "S1-U12",
            "id": "gotham-atomic-bg-06-006-s1-unit-12-individual-unit-practic",
            "sourceRefs": [
              "S1-U12"
            ]
          },
          {
            "title": "S1 Unit 13 — individual unit practice",
            "guide": "S1 U12–15 + S2 U17, U22–27\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "drill",
            "ref": "S1-U13",
            "id": "gotham-atomic-bg-06-007-s1-unit-13-individual-unit-practic",
            "sourceRefs": [
              "S1-U13"
            ]
          },
          {
            "title": "S1 Unit 14 — individual unit practice",
            "guide": "S1 U12–15 + S2 U17, U22–27\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "drill",
            "ref": "S1-U14",
            "id": "gotham-atomic-bg-06-008-s1-unit-14-individual-unit-practic",
            "sourceRefs": [
              "S1-U14"
            ]
          },
          {
            "title": "S1 Unit 15 — individual unit practice",
            "guide": "S1 U12–15 + S2 U17, U22–27\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "drill",
            "ref": "S1-U15",
            "id": "gotham-atomic-bg-06-009-s1-unit-15-individual-unit-practic",
            "sourceRefs": [
              "S1-U15"
            ]
          },
          {
            "title": "S2 Unit 17 — individual unit practice",
            "guide": "S1 U12–15 + S2 U17, U22–27\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "drill",
            "ref": "S2-U17",
            "id": "gotham-atomic-bg-06-010-s2-unit-17-individual-unit-practic",
            "sourceRefs": [
              "S2-U17"
            ]
          },
          {
            "title": "S2 Unit 22 — individual unit practice",
            "guide": "S1 U12–15 + S2 U17, U22–27\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "drill",
            "ref": "S2-U22",
            "id": "gotham-atomic-bg-06-011-s2-unit-22-individual-unit-practic",
            "sourceRefs": [
              "S2-U22"
            ]
          },
          {
            "title": "S2 Unit 23 — individual unit practice",
            "guide": "S1 U12–15 + S2 U17, U22–27\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "drill",
            "ref": "S2-U23",
            "id": "gotham-atomic-bg-06-012-s2-unit-23-individual-unit-practic",
            "sourceRefs": [
              "S2-U23"
            ]
          },
          {
            "title": "S2 Unit 24 — individual unit practice",
            "guide": "S1 U12–15 + S2 U17, U22–27\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "drill",
            "ref": "S2-U24",
            "id": "gotham-atomic-bg-06-013-s2-unit-24-individual-unit-practic",
            "sourceRefs": [
              "S2-U24"
            ]
          },
          {
            "title": "S2 Unit 25 — individual unit practice",
            "guide": "S1 U12–15 + S2 U17, U22–27\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "drill",
            "ref": "S2-U25",
            "id": "gotham-atomic-bg-06-014-s2-unit-25-individual-unit-practic",
            "sourceRefs": [
              "S2-U25"
            ]
          },
          {
            "title": "S2 Unit 26 — individual unit practice",
            "guide": "S1 U12–15 + S2 U17, U22–27\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "drill",
            "ref": "S2-U26",
            "id": "gotham-atomic-bg-06-015-s2-unit-26-individual-unit-practic",
            "sourceRefs": [
              "S2-U26"
            ]
          },
          {
            "title": "S2 Unit 27 — individual unit practice",
            "guide": "S1 U12–15 + S2 U17, U22–27\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "drill",
            "ref": "S2-U27",
            "id": "gotham-atomic-bg-06-016-s2-unit-27-individual-unit-practic",
            "sourceRefs": [
              "S2-U27"
            ]
          },
          {
            "title": "Mixed recall — Semester 2 Unit 23",
            "guide": "Mixed recall · U23 and U28–29\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "exam",
            "ref": "BG-MIX-U23",
            "id": "gotham-atomic-bg-06-017-mixed-recall-semester-2-unit-23",
            "sourceRefs": [
              "BG-MIX-U23"
            ]
          },
          {
            "title": "Mixed recall — Semester 2 Unit 28",
            "guide": "Mixed recall · U23 and U28–29\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "exam",
            "ref": "BG-MIX-U28",
            "id": "gotham-atomic-bg-06-018-mixed-recall-semester-2-unit-28",
            "sourceRefs": [
              "BG-MIX-U28"
            ]
          },
          {
            "title": "Mixed recall — Semester 2 Unit 29",
            "guide": "Mixed recall · U23 and U28–29\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "exam",
            "ref": "BG-MIX-U29",
            "id": "gotham-atomic-bg-06-019-mixed-recall-semester-2-unit-29",
            "sourceRefs": [
              "BG-MIX-U29"
            ]
          },
          {
            "title": "Daily Bulgarian speaking practice",
            "guide": "Recall yesterday, three days ago and seven days ago where applicable. Speak 8–10 original sentences. At night answer five self-test questions; do not add new material. Vocabulary: recognise first, produce later. If behind, drop the speaking extension, never double up.",
            "kind": "drill",
            "ref": "BG-SPEAK-6",
            "id": "gotham-atomic-bg-06-020-daily-bulgarian-speaking-practice",
            "sourceRefs": [
              "BG-SPEAK-6"
            ]
          },
          {
            "title": "Spaced vocabulary and grammar recall",
            "guide": "Recall yesterday, three days ago and seven days ago where applicable. Speak 8–10 original sentences. At night answer five self-test questions; do not add new material. Vocabulary: recognise first, produce later. If behind, drop the speaking extension, never double up.",
            "kind": "drill",
            "ref": "BG-RECALL-6",
            "id": "gotham-atomic-bg-06-021-spaced-vocabulary-and-grammar-reca",
            "sourceRefs": [
              "BG-RECALL-6"
            ]
          }
        ],
        "brief": [
          [
            "Daily method",
            "Read aloud 5–6 example sentences three times; practise phrase chunks and natural speech."
          ]
        ],
        "replacesRecall": false
      },
      {
        "title": "Future, aspect and clothing",
        "load": "Standard",
        "tasks": [
          {
            "title": "G2 §1 · future tense",
            "guide": "G2 §1 · future tense\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "theory",
            "ref": "BG-7-1",
            "id": "gotham-atomic-bg-07-001-g2-1-future-tense",
            "sourceRefs": [
              "BG-7-1"
            ]
          },
          {
            "title": "G2 §2 · aspect",
            "guide": "G2 §2 · aspect\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "theory",
            "ref": "BG-7-2",
            "id": "gotham-atomic-bg-07-002-g2-2-aspect",
            "sourceRefs": [
              "BG-7-2"
            ]
          },
          {
            "title": "G2 §9 · possessives and СИ",
            "guide": "G2 §9 · possessives and СИ\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "theory",
            "ref": "BG-7-3",
            "id": "gotham-atomic-bg-07-003-g2-9-possessives-and",
            "sourceRefs": [
              "BG-7-3"
            ]
          },
          {
            "title": "Vocabulary IX · clothes and adjectives",
            "guide": "Vocabulary IX · clothes and adjectives\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "theory",
            "ref": "BG-7-4",
            "id": "gotham-atomic-bg-07-004-vocabulary-ix-clothes-and-adjectiv",
            "sourceRefs": [
              "BG-7-4"
            ]
          },
          {
            "title": "S3 Unit 1 — individual unit practice",
            "guide": "S3 U1–5 · perfective verbs, word formation, time clauses and future\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "drill",
            "ref": "S3-U1",
            "id": "gotham-atomic-bg-07-005-s3-unit-1-individual-unit-practice",
            "sourceRefs": [
              "S3-U1"
            ]
          },
          {
            "title": "S3 Unit 2 — individual unit practice",
            "guide": "S3 U1–5 · perfective verbs, word formation, time clauses and future\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "drill",
            "ref": "S3-U2",
            "id": "gotham-atomic-bg-07-006-s3-unit-2-individual-unit-practice",
            "sourceRefs": [
              "S3-U2"
            ]
          },
          {
            "title": "S3 Unit 3 — individual unit practice",
            "guide": "S3 U1–5 · perfective verbs, word formation, time clauses and future\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "drill",
            "ref": "S3-U3",
            "id": "gotham-atomic-bg-07-007-s3-unit-3-individual-unit-practice",
            "sourceRefs": [
              "S3-U3"
            ]
          },
          {
            "title": "S3 Unit 4 — individual unit practice",
            "guide": "S3 U1–5 · perfective verbs, word formation, time clauses and future\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "drill",
            "ref": "S3-U4",
            "id": "gotham-atomic-bg-07-008-s3-unit-4-individual-unit-practice",
            "sourceRefs": [
              "S3-U4"
            ]
          },
          {
            "title": "S3 Unit 5 — individual unit practice",
            "guide": "S3 U1–5 · perfective verbs, word formation, time clauses and future\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "drill",
            "ref": "S3-U5",
            "id": "gotham-atomic-bg-07-009-s3-unit-5-individual-unit-practice",
            "sourceRefs": [
              "S3-U5"
            ]
          },
          {
            "title": "Daily Bulgarian speaking practice",
            "guide": "Recall yesterday, three days ago and seven days ago where applicable. Speak 8–10 original sentences. At night answer five self-test questions; do not add new material. Vocabulary: recognise first, produce later. If behind, drop the speaking extension, never double up.",
            "kind": "drill",
            "ref": "BG-SPEAK-7",
            "id": "gotham-atomic-bg-07-010-daily-bulgarian-speaking-practice",
            "sourceRefs": [
              "BG-SPEAK-7"
            ]
          },
          {
            "title": "Spaced vocabulary and grammar recall",
            "guide": "Recall yesterday, three days ago and seven days ago where applicable. Speak 8–10 original sentences. At night answer five self-test questions; do not add new material. Vocabulary: recognise first, produce later. If behind, drop the speaking extension, never double up.",
            "kind": "drill",
            "ref": "BG-RECALL-7",
            "id": "gotham-atomic-bg-07-011-spaced-vocabulary-and-grammar-reca",
            "sourceRefs": [
              "BG-RECALL-7"
            ]
          }
        ],
        "brief": [
          [
            "Daily method",
            "Read aloud 5–6 example sentences three times; practise phrase chunks and natural speech."
          ]
        ],
        "replacesRecall": false
      },
      {
        "title": "Past tense and body",
        "load": "Light",
        "tasks": [
          {
            "title": "G2 §3 · past simple (-АХ/-ИХ/-ЯХ/-ЕХ/-УХ/-ОХ and exceptions)",
            "guide": "G2 §3 · past simple (-АХ/-ИХ/-ЯХ/-ЕХ/-УХ/-ОХ and exceptions)\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "theory",
            "ref": "BG-8-1",
            "id": "gotham-atomic-bg-08-001-g2-3-past-simple-and-exceptions",
            "sourceRefs": [
              "BG-8-1"
            ]
          },
          {
            "title": "Body parts and organs vocabulary 22–41",
            "guide": "Body parts and organs 22–41; second pass 1–21\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "drill",
            "ref": "BG-BODY-22-41",
            "id": "gotham-atomic-bg-08-002-body-parts-and-organs-vocabulary-2",
            "sourceRefs": [
              "BG-BODY-22-41"
            ]
          },
          {
            "title": "Body parts and organs vocabulary 1–21 — second pass",
            "guide": "Body parts and organs 22–41; second pass 1–21\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "drill",
            "ref": "BG-BODY-1-21",
            "id": "gotham-atomic-bg-08-003-body-parts-and-organs-vocabulary-1",
            "sourceRefs": [
              "BG-BODY-1-21"
            ]
          },
          {
            "title": "S3 Unit 11 — individual unit practice",
            "guide": "S3 U11–14\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "drill",
            "ref": "S3-U11",
            "id": "gotham-atomic-bg-08-004-s3-unit-11-individual-unit-practic",
            "sourceRefs": [
              "S3-U11"
            ]
          },
          {
            "title": "S3 Unit 12 — individual unit practice",
            "guide": "S3 U11–14\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "drill",
            "ref": "S3-U12",
            "id": "gotham-atomic-bg-08-005-s3-unit-12-individual-unit-practic",
            "sourceRefs": [
              "S3-U12"
            ]
          },
          {
            "title": "S3 Unit 13 — individual unit practice",
            "guide": "S3 U11–14\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "drill",
            "ref": "S3-U13",
            "id": "gotham-atomic-bg-08-006-s3-unit-13-individual-unit-practic",
            "sourceRefs": [
              "S3-U13"
            ]
          },
          {
            "title": "S3 Unit 14 — individual unit practice",
            "guide": "S3 U11–14\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "drill",
            "ref": "S3-U14",
            "id": "gotham-atomic-bg-08-007-s3-unit-14-individual-unit-practic",
            "sourceRefs": [
              "S3-U14"
            ]
          },
          {
            "title": "Daily Bulgarian speaking practice",
            "guide": "Recall yesterday, three days ago and seven days ago where applicable. Speak 8–10 original sentences. At night answer five self-test questions; do not add new material. Vocabulary: recognise first, produce later. If behind, drop the speaking extension, never double up.",
            "kind": "drill",
            "ref": "BG-SPEAK-8",
            "id": "gotham-atomic-bg-08-008-daily-bulgarian-speaking-practice",
            "sourceRefs": [
              "BG-SPEAK-8"
            ]
          },
          {
            "title": "Spaced vocabulary and grammar recall",
            "guide": "Recall yesterday, three days ago and seven days ago where applicable. Speak 8–10 original sentences. At night answer five self-test questions; do not add new material. Vocabulary: recognise first, produce later. If behind, drop the speaking extension, never double up.",
            "kind": "drill",
            "ref": "BG-RECALL-8",
            "id": "gotham-atomic-bg-08-009-spaced-vocabulary-and-grammar-reca",
            "sourceRefs": [
              "BG-RECALL-8"
            ]
          }
        ],
        "brief": [
          [
            "Daily method",
            "Read aloud 5–6 example sentences three times; practise phrase chunks and natural speech."
          ]
        ],
        "replacesRecall": false
      },
      {
        "title": "Imperative and impersonal forms",
        "load": "Standard",
        "tasks": [
          {
            "title": "G2 §5 · simple and compound imperative; medical language",
            "guide": "G2 §5 · simple and compound imperative; medical language\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "theory",
            "ref": "BG-9-1",
            "id": "gotham-atomic-bg-09-001-g2-5-simple-and-compound-imperativ",
            "sourceRefs": [
              "BG-9-1"
            ]
          },
          {
            "title": "G2 §7 · impersonal sentences with short pronouns, БОЛЕШЕ/БОЛЯХА",
            "guide": "G2 §7 · impersonal sentences with short pronouns, БОЛЕШЕ/БОЛЯХА\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "theory",
            "ref": "BG-9-2",
            "id": "gotham-atomic-bg-09-002-g2-7-impersonal-sentences-with-sho",
            "sourceRefs": [
              "BG-9-2"
            ]
          },
          {
            "title": "G2 §8 · word order",
            "guide": "G2 §8 · word order\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "theory",
            "ref": "BG-9-3",
            "id": "gotham-atomic-bg-09-003-g2-8-word-order",
            "sourceRefs": [
              "BG-9-3"
            ]
          },
          {
            "title": "Verb conjugation lists",
            "guide": "Verb conjugation lists\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "drill",
            "ref": "BG-9-4",
            "id": "gotham-atomic-bg-09-004-verb-conjugation-lists",
            "sourceRefs": [
              "BG-9-4"
            ]
          },
          {
            "title": "S3 Unit 6 — individual unit practice",
            "guide": "S3 U6–10 and U14\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "drill",
            "ref": "S3-U6",
            "id": "gotham-atomic-bg-09-005-s3-unit-6-individual-unit-practice",
            "sourceRefs": [
              "S3-U6"
            ]
          },
          {
            "title": "S3 Unit 7 — individual unit practice",
            "guide": "S3 U6–10 and U14\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "drill",
            "ref": "S3-U7",
            "id": "gotham-atomic-bg-09-006-s3-unit-7-individual-unit-practice",
            "sourceRefs": [
              "S3-U7"
            ]
          },
          {
            "title": "S3 Unit 8 — individual unit practice",
            "guide": "S3 U6–10 and U14\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "drill",
            "ref": "S3-U8",
            "id": "gotham-atomic-bg-09-007-s3-unit-8-individual-unit-practice",
            "sourceRefs": [
              "S3-U8"
            ]
          },
          {
            "title": "S3 Unit 9 — individual unit practice",
            "guide": "S3 U6–10 and U14\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "drill",
            "ref": "S3-U9",
            "id": "gotham-atomic-bg-09-008-s3-unit-9-individual-unit-practice",
            "sourceRefs": [
              "S3-U9"
            ]
          },
          {
            "title": "S3 Unit 10 — individual unit practice",
            "guide": "S3 U6–10 and U14\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "drill",
            "ref": "S3-U10",
            "id": "gotham-atomic-bg-09-009-s3-unit-10-individual-unit-practic",
            "sourceRefs": [
              "S3-U10"
            ]
          },
          {
            "title": "Daily Bulgarian speaking practice",
            "guide": "Recall yesterday, three days ago and seven days ago where applicable. Speak 8–10 original sentences. At night answer five self-test questions; do not add new material. Vocabulary: recognise first, produce later. If behind, drop the speaking extension, never double up.",
            "kind": "drill",
            "ref": "BG-SPEAK-9",
            "id": "gotham-atomic-bg-09-010-daily-bulgarian-speaking-practice",
            "sourceRefs": [
              "BG-SPEAK-9"
            ]
          },
          {
            "title": "Spaced vocabulary and grammar recall",
            "guide": "Recall yesterday, three days ago and seven days ago where applicable. Speak 8–10 original sentences. At night answer five self-test questions; do not add new material. Vocabulary: recognise first, produce later. If behind, drop the speaking extension, never double up.",
            "kind": "drill",
            "ref": "BG-RECALL-9",
            "id": "gotham-atomic-bg-09-011-spaced-vocabulary-and-grammar-reca",
            "sourceRefs": [
              "BG-RECALL-9"
            ]
          }
        ],
        "brief": [
          [
            "Daily method",
            "Read aloud 5–6 example sentences three times; practise phrase chunks and natural speech."
          ]
        ],
        "replacesRecall": false
      },
      {
        "title": "Integration and mock",
        "load": "Standard",
        "tasks": [
          {
            "title": "Mixed mock · all semesters, written and spoken",
            "guide": "Mixed mock · all semesters, written and spoken\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "exam",
            "ref": "BG-10-1",
            "id": "gotham-atomic-bg-10-001-mixed-mock-all-semesters-written-a",
            "sourceRefs": [
              "BG-10-1"
            ]
          },
          {
            "title": "Doctor–patient roleplay · present, past, future and imperative",
            "guide": "Doctor–patient roleplay · present, past, future and imperative\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "drill",
            "ref": "BG-10-2",
            "id": "gotham-atomic-bg-10-002-doctor-patient-roleplay-present-pa",
            "sourceRefs": [
              "BG-10-2"
            ]
          },
          {
            "title": "S3 Unit 15 — individual unit practice",
            "guide": "S3 U15 and S2 U30\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "drill",
            "ref": "S3-U15",
            "id": "gotham-atomic-bg-10-003-s3-unit-15-individual-unit-practic",
            "sourceRefs": [
              "S3-U15"
            ]
          },
          {
            "title": "S2 Unit 30 — individual unit practice",
            "guide": "S3 U15 and S2 U30\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "drill",
            "ref": "S2-U30",
            "id": "gotham-atomic-bg-10-004-s2-unit-30-individual-unit-practic",
            "sourceRefs": [
              "S2-U30"
            ]
          },
          {
            "title": "Red-list repair",
            "guide": "Red-list repair\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "drill",
            "ref": "BG-10-4",
            "id": "gotham-atomic-bg-10-005-red-list-repair",
            "sourceRefs": [
              "BG-10-4"
            ]
          },
          {
            "title": "G2 §4 Present Perfect and §6 Passive · preview only",
            "guide": "G2 §4 Present Perfect and §6 Passive · preview only\nPractise closed-book, read example sentences aloud slowly then naturally, and produce original sentences.",
            "kind": "theory",
            "ref": "BG-10-5",
            "id": "gotham-atomic-bg-10-006-g2-4-present-perfect-and-6-passive",
            "sourceRefs": [
              "BG-10-5"
            ]
          },
          {
            "title": "Daily Bulgarian speaking practice",
            "guide": "Recall yesterday, three days ago and seven days ago where applicable. Speak 8–10 original sentences. At night answer five self-test questions; do not add new material. Vocabulary: recognise first, produce later. If behind, drop the speaking extension, never double up.",
            "kind": "drill",
            "ref": "BG-SPEAK-10",
            "id": "gotham-atomic-bg-10-007-daily-bulgarian-speaking-practice",
            "sourceRefs": [
              "BG-SPEAK-10"
            ]
          },
          {
            "title": "Spaced vocabulary and grammar recall",
            "guide": "Recall yesterday, three days ago and seven days ago where applicable. Speak 8–10 original sentences. At night answer five self-test questions; do not add new material. Vocabulary: recognise first, produce later. If behind, drop the speaking extension, never double up.",
            "kind": "drill",
            "ref": "BG-RECALL-10",
            "id": "gotham-atomic-bg-10-008-spaced-vocabulary-and-grammar-reca",
            "sourceRefs": [
              "BG-RECALL-10"
            ]
          }
        ],
        "brief": [
          [
            "Daily method",
            "Read aloud 5–6 example sentences three times; practise phrase chunks and natural speech."
          ]
        ],
        "replacesRecall": false
      }
    ]
  },
  {
    "id": "organs",
    "name": "Organs & Histology",
    "code": "THE INNER CITY",
    "tag": "Read every organ from lumen to outer wall.",
    "hue": "#71d7b2",
    "protocol": [
      [
        "Histology answer",
        "Organ → stain → architecture → layers → cells/glands → special features → ultrastructure."
      ],
      [
        "Slide practice",
        "Identify each slide without labels and state stain plus recognition features."
      ]
    ],
    "handoff": [],
    "days": [
      {
        "title": "Oral cavity, palate, tongue",
        "load": "Heavy",
        "tasks": [
          {
            "title": "Topic 46 — Oral cavity, hard and soft palate",
            "guide": "### DAY 1: Oral cavity, palate, tongue\n **Theory:** 46 Oral cavity/hard and soft palate. 47 Tongue.\n - **46:** Vestibule and proper cavity, boundaries, hard vs soft palate (bones, aponeurosis, muscles: tensor and levator veli palatini, palatoglossus, palatopharyngeus, uvulae), innervation (V2 and X, with tensor veli palatini by V3), blood supply.\n - **47:** Parts (root, body, apex), papillae, muscles (intrinsic and extrinsic), **nerve supply** (the classic exam question: general sensation V3 and IX, taste VII and IX, motor XII, X for the palatoglossus), blood supply (lingual artery) and lymph drainage.\n\n**Slides (2):**\n| Slide | Stain | 5-second ID | Light microscopy | Ultrastructure |\n |---|---|---|---|---|\n | **Lip** | HE | Skin on one side, mucosa on the other, skeletal muscle in the centre | **Three zones:** (1) skin with hair follicles, sebaceous and sweat glands. (2) Red zone (vermilion) with thin keratinized epithelium, **tall dermal papillae with capillaries**, and **no glands**. (3) Mucosa with non-keratinized stratified squamous epithelium and **minor labial glands** in the submucosa. The core is the **orbicularis oris** | Keratinocytes with tonofilaments and desmosomes. Eleidin in the red zone makes it translucent, so the blood shows through |\n | **Tongue** | HE | Papillae on top and interlacing skeletal muscle | **Filiform** (most numerous, keratinized tips, no taste buds). **Fungiform** (mushroom-shaped, taste buds on top). **Circumvallate** (trench, taste buds on the lateral walls, **von Ebner serous glands** opening into the trench). Muscle fibres run in three planes. Lingual glands: anterior mixed, posterior mucous (Weber), and serous (von Ebner) | **Taste bud:** type I dark (supporting), type II light (receptor), type III (synaptic), basal (stem) cells. Microvilli project into the taste pore. Synapses with afferent nerve endings |\n**Spatial task:** Draw the tongue from above with the V-shaped sulcus terminalis, papillae types and nerve territories (anterior 2/3 vs posterior 1/3). Add the lingual artery, hypoglossal nerve and lingual nerve crossing at the floor of the mouth.",
            "kind": "theory",
            "ref": "46",
            "id": "gotham-atomic-organs-01-001-topic-46-oral-cavity-hard-and-soft",
            "sourceRefs": [
              "46"
            ]
          },
          {
            "title": "Topic 47 — Tongue",
            "guide": "### DAY 1: Oral cavity, palate, tongue\n **Theory:** 46 Oral cavity/hard and soft palate. 47 Tongue.\n - **46:** Vestibule and proper cavity, boundaries, hard vs soft palate (bones, aponeurosis, muscles: tensor and levator veli palatini, palatoglossus, palatopharyngeus, uvulae), innervation (V2 and X, with tensor veli palatini by V3), blood supply.\n - **47:** Parts (root, body, apex), papillae, muscles (intrinsic and extrinsic), **nerve supply** (the classic exam question: general sensation V3 and IX, taste VII and IX, motor XII, X for the palatoglossus), blood supply (lingual artery) and lymph drainage.\n\n**Slides (2):**\n| Slide | Stain | 5-second ID | Light microscopy | Ultrastructure |\n |---|---|---|---|---|\n | **Lip** | HE | Skin on one side, mucosa on the other, skeletal muscle in the centre | **Three zones:** (1) skin with hair follicles, sebaceous and sweat glands. (2) Red zone (vermilion) with thin keratinized epithelium, **tall dermal papillae with capillaries**, and **no glands**. (3) Mucosa with non-keratinized stratified squamous epithelium and **minor labial glands** in the submucosa. The core is the **orbicularis oris** | Keratinocytes with tonofilaments and desmosomes. Eleidin in the red zone makes it translucent, so the blood shows through |\n | **Tongue** | HE | Papillae on top and interlacing skeletal muscle | **Filiform** (most numerous, keratinized tips, no taste buds). **Fungiform** (mushroom-shaped, taste buds on top). **Circumvallate** (trench, taste buds on the lateral walls, **von Ebner serous glands** opening into the trench). Muscle fibres run in three planes. Lingual glands: anterior mixed, posterior mucous (Weber), and serous (von Ebner) | **Taste bud:** type I dark (supporting), type II light (receptor), type III (synaptic), basal (stem) cells. Microvilli project into the taste pore. Synapses with afferent nerve endings |\n**Spatial task:** Draw the tongue from above with the V-shaped sulcus terminalis, papillae types and nerve territories (anterior 2/3 vs posterior 1/3). Add the lingual artery, hypoglossal nerve and lingual nerve crossing at the floor of the mouth.",
            "kind": "theory",
            "ref": "47",
            "id": "gotham-atomic-organs-01-002-topic-47-tongue",
            "sourceRefs": [
              "47"
            ]
          },
          {
            "title": "Slide — Lip (HE)",
            "guide": "Identify **Lip** using **HE**. Skin on one side, mucosa on the other, skeletal muscle in the centre | **Three zones:** (1) skin with hair follicles, sebaceous and sweat glands. (2) Red zone (vermilion) with thin keratinized epithelium, **tall dermal papillae with capillaries**, and **no glands**. (3) Mucosa with non-keratinized stratified squamous epithelium and **minor labial glands** in the submucosa. The core is the **orbicularis oris** | Keratinocytes with tonofilaments and desmosomes. Eleidin in the red zone makes it translucent, so the blood shows through\n\nUse the five-line slide answer formula: organ and stain; low-power layout; high-power identifiers; ultrastructure; function and differential.",
            "kind": "slide",
            "ref": "SLIDE-1-3",
            "id": "gotham-atomic-organs-01-003-slide-lip-he",
            "sourceRefs": [
              "SLIDE-1-3"
            ]
          },
          {
            "title": "Slide — Tongue (HE)",
            "guide": "Identify **Tongue** using **HE**. Papillae on top and interlacing skeletal muscle | **Filiform** (most numerous, keratinized tips, no taste buds). **Fungiform** (mushroom-shaped, taste buds on top). **Circumvallate** (trench, taste buds on the lateral walls, **von Ebner serous glands** opening into the trench). Muscle fibres run in three planes. Lingual glands: anterior mixed, posterior mucous (Weber), and serous (von Ebner) | **Taste bud:** type I dark (supporting), type II light (receptor), type III (synaptic), basal (stem) cells. Microvilli project into the taste pore. Synapses with afferent nerve endings\n\nUse the five-line slide answer formula: organ and stain; low-power layout; high-power identifiers; ultrastructure; function and differential.",
            "kind": "slide",
            "ref": "SLIDE-1-4",
            "id": "gotham-atomic-organs-01-004-slide-tongue-he",
            "sourceRefs": [
              "SLIDE-1-4"
            ]
          },
          {
            "title": "Spatial anatomy task — daily organ map",
            "guide": "Draw the tongue from above with the V-shaped sulcus terminalis, papillae types and nerve territories (anterior 2/3 vs posterior 1/3). Add the lingual artery, hypoglossal nerve and lingual nerve crossing at the floor of the mouth.",
            "kind": "drill",
            "ref": "ORG-SPATIAL-1",
            "sourceRefs": [
              "ORG-SPATIAL-1"
            ],
            "id": "gotham-atomic-organs-01-005-spatial-anatomy-task-daily-organ-m"
          }
        ],
        "brief": [
          [
            "Slide-answer formula",
            "Identify organ → stain → architecture → layers/cells → special features → ultrastructure."
          ]
        ],
        "replacesRecall": false
      },
      {
        "title": "Salivary glands and the isthmus of the fauces",
        "load": "Standard",
        "tasks": [
          {
            "title": "Topic 48 — Isthmus faucium (anatomy)",
            "guide": "### DAY 2: Salivary glands and the isthmus of the fauces\n **Theory:** 48 Isthmus faucium (the anatomy part only; tonsil histology is on Day 3). 49 Principal salivary glands.\n - **48:** Boundaries (soft palate, palatoglossal and palatopharyngeal arches, tongue root), palatine tonsil location (tonsillar fossa), blood supply (tonsillar branch of the facial artery) and innervation (IX).\n - **49:** For parotid, submandibular and sublingual: location, relations, duct and its opening, **nerve supply (secretomotor pathways)**, blood supply, and type of secretion. **Parotid:** facial nerve passes through it, Stensen duct opens opposite the upper 2nd molar, secretomotor fibres come from IX via the otic ganglion. **Submandibular:** Wharton duct, lingual nerve, VII via chorda tympani and submandibular ganglion. **Sublingual:** many small ducts (Bartholin and Rivinus).\n\n**Slides (3):**\n| Slide | Stain | Key identifiers | Ultrastructure |\n |---|---|---|---|\n | **Parotid** | HE | **Purely serous.** Basophilic acini with round basal nuclei. **Many fat cells.** Long intercalated and striated ducts | Serous cells: abundant RER (basophilia), supranuclear Golgi, apical **zymogen granules** (amylase). Striated duct cells: basal infoldings packed with mitochondria (ion transport) |\n | **Submandibular** | HE | **Mixed, mostly serous.** Serous acini plus mucous tubules capped by **serous demilunes**. Striated ducts prominent | Mucous cells: pale, foamy, flattened basal nuclei, mucinogen droplets, large Golgi. **Myoepithelial (basket) cells** around the acini, with actin filaments |\n | **Sublingual** | HE | **Mixed, mostly mucous.** Pale foamy cells, few demilunes, **poorly developed striated and intercalated ducts** | As above. The mucous cell dominates |\n**Compare table (build this today):** serous vs mucous cell, three glands side by side. This single table scores in both theory and the practical.\n**Spatial task:** Draw the lateral face with the facial nerve branching *through* the parotid, with the retromandibular vein and external carotid artery. Draw the floor of the mouth with the submandibular and sublingual glands, the lingual nerve looping under Wharton's duct, and the hypoglossal nerve.",
            "kind": "theory",
            "ref": "48",
            "id": "gotham-atomic-organs-02-001-topic-48-isthmus-faucium-anatomy",
            "sourceRefs": [
              "48"
            ]
          },
          {
            "title": "Topic 49 — Principal salivary glands",
            "guide": "### DAY 2: Salivary glands and the isthmus of the fauces\n **Theory:** 48 Isthmus faucium (the anatomy part only; tonsil histology is on Day 3). 49 Principal salivary glands.\n - **48:** Boundaries (soft palate, palatoglossal and palatopharyngeal arches, tongue root), palatine tonsil location (tonsillar fossa), blood supply (tonsillar branch of the facial artery) and innervation (IX).\n - **49:** For parotid, submandibular and sublingual: location, relations, duct and its opening, **nerve supply (secretomotor pathways)**, blood supply, and type of secretion. **Parotid:** facial nerve passes through it, Stensen duct opens opposite the upper 2nd molar, secretomotor fibres come from IX via the otic ganglion. **Submandibular:** Wharton duct, lingual nerve, VII via chorda tympani and submandibular ganglion. **Sublingual:** many small ducts (Bartholin and Rivinus).\n\n**Slides (3):**\n| Slide | Stain | Key identifiers | Ultrastructure |\n |---|---|---|---|\n | **Parotid** | HE | **Purely serous.** Basophilic acini with round basal nuclei. **Many fat cells.** Long intercalated and striated ducts | Serous cells: abundant RER (basophilia), supranuclear Golgi, apical **zymogen granules** (amylase). Striated duct cells: basal infoldings packed with mitochondria (ion transport) |\n | **Submandibular** | HE | **Mixed, mostly serous.** Serous acini plus mucous tubules capped by **serous demilunes**. Striated ducts prominent | Mucous cells: pale, foamy, flattened basal nuclei, mucinogen droplets, large Golgi. **Myoepithelial (basket) cells** around the acini, with actin filaments |\n | **Sublingual** | HE | **Mixed, mostly mucous.** Pale foamy cells, few demilunes, **poorly developed striated and intercalated ducts** | As above. The mucous cell dominates |\n**Compare table (build this today):** serous vs mucous cell, three glands side by side. This single table scores in both theory and the practical.\n**Spatial task:** Draw the lateral face with the facial nerve branching *through* the parotid, with the retromandibular vein and external carotid artery. Draw the floor of the mouth with the submandibular and sublingual glands, the lingual nerve looping under Wharton's duct, and the hypoglossal nerve.",
            "kind": "theory",
            "ref": "49",
            "id": "gotham-atomic-organs-02-002-topic-49-principal-salivary-glands",
            "sourceRefs": [
              "49"
            ]
          },
          {
            "title": "Slide — Parotid (HE)",
            "guide": "Identify **Parotid** using **HE**. **Purely serous.** Basophilic acini with round basal nuclei. **Many fat cells.** Long intercalated and striated ducts | Serous cells: abundant RER (basophilia), supranuclear Golgi, apical **zymogen granules** (amylase). Striated duct cells: basal infoldings packed with mitochondria (ion transport)\n\nUse the five-line slide answer formula: organ and stain; low-power layout; high-power identifiers; ultrastructure; function and differential.",
            "kind": "slide",
            "ref": "SLIDE-2-4",
            "id": "gotham-atomic-organs-02-003-slide-parotid-he",
            "sourceRefs": [
              "SLIDE-2-4"
            ]
          },
          {
            "title": "Slide — Submandibular (HE)",
            "guide": "Identify **Submandibular** using **HE**. **Mixed, mostly serous.** Serous acini plus mucous tubules capped by **serous demilunes**. Striated ducts prominent | Mucous cells: pale, foamy, flattened basal nuclei, mucinogen droplets, large Golgi. **Myoepithelial (basket) cells** around the acini, with actin filaments\n\nUse the five-line slide answer formula: organ and stain; low-power layout; high-power identifiers; ultrastructure; function and differential.",
            "kind": "slide",
            "ref": "SLIDE-2-5",
            "id": "gotham-atomic-organs-02-004-slide-submandibular-he",
            "sourceRefs": [
              "SLIDE-2-5"
            ]
          },
          {
            "title": "Slide — Sublingual (HE)",
            "guide": "Identify **Sublingual** using **HE**. **Mixed, mostly mucous.** Pale foamy cells, few demilunes, **poorly developed striated and intercalated ducts** | As above. The mucous cell dominates\n\nUse the five-line slide answer formula: organ and stain; low-power layout; high-power identifiers; ultrastructure; function and differential.",
            "kind": "slide",
            "ref": "SLIDE-2-6",
            "id": "gotham-atomic-organs-02-005-slide-sublingual-he",
            "sourceRefs": [
              "SLIDE-2-6"
            ]
          },
          {
            "title": "Spatial anatomy task — daily organ map",
            "guide": "Draw the lateral face with the facial nerve branching *through* the parotid, with the retromandibular vein and external carotid artery. Draw the floor of the mouth with the submandibular and sublingual glands, the lingual nerve looping under Wharton's duct, and the hypoglossal nerve.",
            "kind": "drill",
            "ref": "ORG-SPATIAL-2",
            "sourceRefs": [
              "ORG-SPATIAL-2"
            ],
            "id": "gotham-atomic-organs-02-006-spatial-anatomy-task-daily-organ-m"
          },
          {
            "title": "Comparison table — serous vs mucous cell, three glands side by side. This single table sc",
            "guide": "serous vs mucous cell, three glands side by side. This single table scores in both theory and the practical.",
            "kind": "drill",
            "ref": "ORG-COMPARE-2",
            "sourceRefs": [
              "ORG-COMPARE-2"
            ],
            "id": "gotham-atomic-organs-02-007-comparison-table-serous-vs-mucous-"
          }
        ],
        "brief": [
          [
            "Slide-answer formula",
            "Identify organ → stain → architecture → layers/cells → special features → ultrastructure."
          ]
        ],
        "replacesRecall": false
      },
      {
        "title": "Pharynx, tonsils, oesophagus",
        "load": "Standard",
        "tasks": [
          {
            "title": "Topic 48 — Tonsils (histology)",
            "guide": "### DAY 3: Pharynx, tonsils, oesophagus\n **Theory:** 48 Tonsils (histology part). 50 Pharynx. 51 Oesophagus.\n - **50:** Three parts (naso-, oro-, laryngopharynx), constrictor muscles and gaps (the Killian triangle), the muscles of swallowing, nerve supply (**pharyngeal plexus: IX, X, cranial accessory**), **Waldeyer's ring** (pharyngeal, tubal, palatine and lingual tonsils), the piriform recess, swallowing stages.\n - **51:** Parts (cervical, thoracic, abdominal), **three constrictions** (cricoid, aortic arch/left main bronchus, diaphragm), relations, blood supply by segment, lymph drainage, wall layers, sphincters.\n\n**Slides (2):**\n| Slide | Stain | Key identifiers | Ultrastructure |\n |---|---|---|---|\n | **Palatine tonsil** | HE | **Deep crypts** lined by stratified squamous epithelium, **lymphoid follicles with germinal centres**, partial capsule on the deep surface, **no sinuses and no afferent lymphatics** | Crypt epithelium infiltrated by lymphocytes (reticulated epithelium) and antigen-presenting cells. Germinal centre: centroblasts, follicular dendritic cells, **tingible-body macrophages** |\n | **Oesophagus** | HE | **Star-shaped collapsed lumen.** Non-keratinized stratified squamous epithelium, **thick muscularis mucosae**, submucosa with **oesophageal glands proper** (mucous), **muscularis externa** (skeletal top 1/3, mixed middle, smooth lower 1/3) | Membrane-coating granules in the upper cells. Tonofilaments and desmosomes. Mucous gland cells with mucinogen granules |\n**Spatial task:** Draw the pharynx from behind (posterior view), with the three constrictors, Killian's triangle, and the stylopharyngeus passing between superior and middle constrictors. Then draw the oesophagus in the mediastinum with its **three constrictions**.\n**End of Block 1:** Mini slide test (7 slides, blind ID plus the 5-line answer).\n## BLOCK 2: Stomach to rectum, with the peritoneum (Days 4-6)\nThe peritoneum is taught **in three instalments**, matched to the part of the gut it suspends.",
            "kind": "theory",
            "ref": "48",
            "id": "gotham-atomic-organs-03-001-topic-48-tonsils-histology",
            "sourceRefs": [
              "48"
            ]
          },
          {
            "title": "Topic 50 — Pharynx",
            "guide": "### DAY 3: Pharynx, tonsils, oesophagus\n **Theory:** 48 Tonsils (histology part). 50 Pharynx. 51 Oesophagus.\n - **50:** Three parts (naso-, oro-, laryngopharynx), constrictor muscles and gaps (the Killian triangle), the muscles of swallowing, nerve supply (**pharyngeal plexus: IX, X, cranial accessory**), **Waldeyer's ring** (pharyngeal, tubal, palatine and lingual tonsils), the piriform recess, swallowing stages.\n - **51:** Parts (cervical, thoracic, abdominal), **three constrictions** (cricoid, aortic arch/left main bronchus, diaphragm), relations, blood supply by segment, lymph drainage, wall layers, sphincters.\n\n**Slides (2):**\n| Slide | Stain | Key identifiers | Ultrastructure |\n |---|---|---|---|\n | **Palatine tonsil** | HE | **Deep crypts** lined by stratified squamous epithelium, **lymphoid follicles with germinal centres**, partial capsule on the deep surface, **no sinuses and no afferent lymphatics** | Crypt epithelium infiltrated by lymphocytes (reticulated epithelium) and antigen-presenting cells. Germinal centre: centroblasts, follicular dendritic cells, **tingible-body macrophages** |\n | **Oesophagus** | HE | **Star-shaped collapsed lumen.** Non-keratinized stratified squamous epithelium, **thick muscularis mucosae**, submucosa with **oesophageal glands proper** (mucous), **muscularis externa** (skeletal top 1/3, mixed middle, smooth lower 1/3) | Membrane-coating granules in the upper cells. Tonofilaments and desmosomes. Mucous gland cells with mucinogen granules |\n**Spatial task:** Draw the pharynx from behind (posterior view), with the three constrictors, Killian's triangle, and the stylopharyngeus passing between superior and middle constrictors. Then draw the oesophagus in the mediastinum with its **three constrictions**.\n**End of Block 1:** Mini slide test (7 slides, blind ID plus the 5-line answer).\n## BLOCK 2: Stomach to rectum, with the peritoneum (Days 4-6)\nThe peritoneum is taught **in three instalments**, matched to the part of the gut it suspends.",
            "kind": "theory",
            "ref": "50",
            "id": "gotham-atomic-organs-03-002-topic-50-pharynx",
            "sourceRefs": [
              "50"
            ]
          },
          {
            "title": "Topic 51 — Oesophagus",
            "guide": "### DAY 3: Pharynx, tonsils, oesophagus\n **Theory:** 48 Tonsils (histology part). 50 Pharynx. 51 Oesophagus.\n - **50:** Three parts (naso-, oro-, laryngopharynx), constrictor muscles and gaps (the Killian triangle), the muscles of swallowing, nerve supply (**pharyngeal plexus: IX, X, cranial accessory**), **Waldeyer's ring** (pharyngeal, tubal, palatine and lingual tonsils), the piriform recess, swallowing stages.\n - **51:** Parts (cervical, thoracic, abdominal), **three constrictions** (cricoid, aortic arch/left main bronchus, diaphragm), relations, blood supply by segment, lymph drainage, wall layers, sphincters.\n\n**Slides (2):**\n| Slide | Stain | Key identifiers | Ultrastructure |\n |---|---|---|---|\n | **Palatine tonsil** | HE | **Deep crypts** lined by stratified squamous epithelium, **lymphoid follicles with germinal centres**, partial capsule on the deep surface, **no sinuses and no afferent lymphatics** | Crypt epithelium infiltrated by lymphocytes (reticulated epithelium) and antigen-presenting cells. Germinal centre: centroblasts, follicular dendritic cells, **tingible-body macrophages** |\n | **Oesophagus** | HE | **Star-shaped collapsed lumen.** Non-keratinized stratified squamous epithelium, **thick muscularis mucosae**, submucosa with **oesophageal glands proper** (mucous), **muscularis externa** (skeletal top 1/3, mixed middle, smooth lower 1/3) | Membrane-coating granules in the upper cells. Tonofilaments and desmosomes. Mucous gland cells with mucinogen granules |\n**Spatial task:** Draw the pharynx from behind (posterior view), with the three constrictors, Killian's triangle, and the stylopharyngeus passing between superior and middle constrictors. Then draw the oesophagus in the mediastinum with its **three constrictions**.\n**End of Block 1:** Mini slide test (7 slides, blind ID plus the 5-line answer).\n## BLOCK 2: Stomach to rectum, with the peritoneum (Days 4-6)\nThe peritoneum is taught **in three instalments**, matched to the part of the gut it suspends.",
            "kind": "theory",
            "ref": "51",
            "id": "gotham-atomic-organs-03-003-topic-51-oesophagus",
            "sourceRefs": [
              "51"
            ]
          },
          {
            "title": "Slide — Palatine tonsil (HE)",
            "guide": "Identify **Palatine tonsil** using **HE**. **Deep crypts** lined by stratified squamous epithelium, **lymphoid follicles with germinal centres**, partial capsule on the deep surface, **no sinuses and no afferent lymphatics** | Crypt epithelium infiltrated by lymphocytes (reticulated epithelium) and antigen-presenting cells. Germinal centre: centroblasts, follicular dendritic cells, **tingible-body macrophages**\n\nUse the five-line slide answer formula: organ and stain; low-power layout; high-power identifiers; ultrastructure; function and differential.",
            "kind": "slide",
            "ref": "SLIDE-3-4",
            "id": "gotham-atomic-organs-03-004-slide-palatine-tonsil-he",
            "sourceRefs": [
              "SLIDE-3-4"
            ]
          },
          {
            "title": "Slide — Oesophagus (HE)",
            "guide": "Identify **Oesophagus** using **HE**. **Star-shaped collapsed lumen.** Non-keratinized stratified squamous epithelium, **thick muscularis mucosae**, submucosa with **oesophageal glands proper** (mucous), **muscularis externa** (skeletal top 1/3, mixed middle, smooth lower 1/3) | Membrane-coating granules in the upper cells. Tonofilaments and desmosomes. Mucous gland cells with mucinogen granules\n\nUse the five-line slide answer formula: organ and stain; low-power layout; high-power identifiers; ultrastructure; function and differential.",
            "kind": "slide",
            "ref": "SLIDE-3-5",
            "id": "gotham-atomic-organs-03-005-slide-oesophagus-he",
            "sourceRefs": [
              "SLIDE-3-5"
            ]
          },
          {
            "title": "Spatial anatomy task — daily organ map",
            "guide": "Draw the pharynx from behind (posterior view), with the three constrictors, Killian's triangle, and the stylopharyngeus passing between superior and middle constrictors. Then draw the oesophagus in the mediastinum with its **three constrictions**.",
            "kind": "drill",
            "ref": "ORG-SPATIAL-3",
            "sourceRefs": [
              "ORG-SPATIAL-3"
            ],
            "id": "gotham-atomic-organs-03-006-spatial-anatomy-task-daily-organ-m"
          }
        ],
        "brief": [
          [
            "Slide-answer formula",
            "Identify organ → stain → architecture → layers/cells → special features → ultrastructure."
          ]
        ],
        "replacesRecall": false
      },
      {
        "title": "Peritoneum (general) and stomach",
        "load": "Standard",
        "tasks": [
          {
            "title": "Topic 60 — Peritoneum (Part 1 — peritoneal cavity and omenta)",
            "guide": "### DAY 4: Peritoneum (general) and stomach\n **Theory:** 60 Peritoneum (part 1). 52 Stomach.\n - **60:** Parietal and visceral layers, peritoneal cavity, **intra-, retro- and extraperitoneal organs**, greater and lesser omentum, **lesser sac and the epiploic foramen (of Winslow)**, supracolic and infracolic compartments, innervation of parietal peritoneum.\n - **52:** Parts (cardia, fundus, body, pylorus), curvatures, relations (stomach bed), blood supply (coeliac trunk: left gastric, splenic, common hepatic, right and left gastroepiploic, short gastric), nerve supply (vagus and sympathetic), lymph drainage, wall layers, **gastric glands and their cells**.\n\n**Slides (2):**\n| Slide | Stain | Key identifiers | Ultrastructure |\n |---|---|---|---|\n | **Stomach, fundus** | HE | **Shallow gastric pits, long straight fundic glands.** **Parietal cells:** large, round, pink, central nucleus (\"fried egg\"). **Chief cells:** basophilic, in the base. Three-layered muscularis externa (oblique, circular, longitudinal) | **Parietal:** intracellular canaliculi with microvilli, **tubulovesicular system**, abundant mitochondria (HCl and intrinsic factor). **Chief:** RER, Golgi, zymogen granules (pepsinogen). **Mucous neck cells.** **Enteroendocrine cells** with basal dense-core granules |\n | **Stomach, pylorus** | HE | **Deep gastric pits (half the mucosa)**, short coiled mucous **pyloric glands**, few parietal cells, **thick circular muscle** (pyloric sphincter) | Mucous cells. **G cells** (gastrin) with dense granules |\n**Spatial task:** Draw the stomach in the **epigastrium and left hypochondrium** with its omenta. Mark the lesser sac behind it, and the epiploic foramen with the **portal triad** in the free edge of the lesser omentum in front. Add the coeliac trunk branches as arterial arcades along the curvatures.",
            "kind": "theory",
            "ref": "60",
            "id": "gotham-atomic-organs-04-001-topic-60-peritoneum-part-1-periton",
            "sourceRefs": [
              "60"
            ]
          },
          {
            "title": "Topic 52 — Stomach",
            "guide": "### DAY 4: Peritoneum (general) and stomach\n **Theory:** 60 Peritoneum (part 1). 52 Stomach.\n - **60:** Parietal and visceral layers, peritoneal cavity, **intra-, retro- and extraperitoneal organs**, greater and lesser omentum, **lesser sac and the epiploic foramen (of Winslow)**, supracolic and infracolic compartments, innervation of parietal peritoneum.\n - **52:** Parts (cardia, fundus, body, pylorus), curvatures, relations (stomach bed), blood supply (coeliac trunk: left gastric, splenic, common hepatic, right and left gastroepiploic, short gastric), nerve supply (vagus and sympathetic), lymph drainage, wall layers, **gastric glands and their cells**.\n\n**Slides (2):**\n| Slide | Stain | Key identifiers | Ultrastructure |\n |---|---|---|---|\n | **Stomach, fundus** | HE | **Shallow gastric pits, long straight fundic glands.** **Parietal cells:** large, round, pink, central nucleus (\"fried egg\"). **Chief cells:** basophilic, in the base. Three-layered muscularis externa (oblique, circular, longitudinal) | **Parietal:** intracellular canaliculi with microvilli, **tubulovesicular system**, abundant mitochondria (HCl and intrinsic factor). **Chief:** RER, Golgi, zymogen granules (pepsinogen). **Mucous neck cells.** **Enteroendocrine cells** with basal dense-core granules |\n | **Stomach, pylorus** | HE | **Deep gastric pits (half the mucosa)**, short coiled mucous **pyloric glands**, few parietal cells, **thick circular muscle** (pyloric sphincter) | Mucous cells. **G cells** (gastrin) with dense granules |\n**Spatial task:** Draw the stomach in the **epigastrium and left hypochondrium** with its omenta. Mark the lesser sac behind it, and the epiploic foramen with the **portal triad** in the free edge of the lesser omentum in front. Add the coeliac trunk branches as arterial arcades along the curvatures.",
            "kind": "theory",
            "ref": "52",
            "id": "gotham-atomic-organs-04-002-topic-52-stomach",
            "sourceRefs": [
              "52"
            ]
          },
          {
            "title": "Slide — Stomach, fundus (HE)",
            "guide": "Identify **Stomach, fundus** using **HE**. **Shallow gastric pits, long straight fundic glands.** **Parietal cells:** large, round, pink, central nucleus (\"fried egg\"). **Chief cells:** basophilic, in the base. Three-layered muscularis externa (oblique, circular, longitudinal) | **Parietal:** intracellular canaliculi with microvilli, **tubulovesicular system**, abundant mitochondria (HCl and intrinsic factor). **Chief:** RER, Golgi, zymogen granules (pepsinogen). **Mucous neck cells.** **Enteroendocrine cells** with basal dense-core granules\n\nUse the five-line slide answer formula: organ and stain; low-power layout; high-power identifiers; ultrastructure; function and differential.",
            "kind": "slide",
            "ref": "SLIDE-4-4",
            "id": "gotham-atomic-organs-04-003-slide-stomach-fundus-he",
            "sourceRefs": [
              "SLIDE-4-4"
            ]
          },
          {
            "title": "Slide — Stomach, pylorus (HE)",
            "guide": "Identify **Stomach, pylorus** using **HE**. **Deep gastric pits (half the mucosa)**, short coiled mucous **pyloric glands**, few parietal cells, **thick circular muscle** (pyloric sphincter) | Mucous cells. **G cells** (gastrin) with dense granules\n\nUse the five-line slide answer formula: organ and stain; low-power layout; high-power identifiers; ultrastructure; function and differential.",
            "kind": "slide",
            "ref": "SLIDE-4-5",
            "id": "gotham-atomic-organs-04-004-slide-stomach-pylorus-he",
            "sourceRefs": [
              "SLIDE-4-5"
            ]
          },
          {
            "title": "Spatial anatomy task — daily organ map",
            "guide": "Draw the stomach in the **epigastrium and left hypochondrium** with its omenta. Mark the lesser sac behind it, and the epiploic foramen with the **portal triad** in the free edge of the lesser omentum in front. Add the coeliac trunk branches as arterial arcades along the curvatures.",
            "kind": "drill",
            "ref": "ORG-SPATIAL-4",
            "sourceRefs": [
              "ORG-SPATIAL-4"
            ],
            "id": "gotham-atomic-organs-04-005-spatial-anatomy-task-daily-organ-m"
          }
        ],
        "brief": [
          [
            "Slide-answer formula",
            "Identify organ → stain → architecture → layers/cells → special features → ultrastructure."
          ]
        ],
        "replacesRecall": false
      },
      {
        "title": "Duodenum and small intestine",
        "load": "Heavy",
        "tasks": [
          {
            "title": "Topic 60 — Peritoneum (Part 2 — mesentery and compartments)",
            "guide": "### DAY 5: Duodenum and small intestine\n **Theory:** 60 Peritoneum (part 2: mesentery). 53 Duodenum. 54 Small intestine.\n - **60:** Root of the mesentery (from duodenojejunal flexure to ileocaecal junction), mesenteric vessels and nodes, infracolic compartments, paracolic gutters.\n - **53:** Four parts, C-shape around the pancreas head, **retroperitoneal** except the first part, **major and minor duodenal papillae**, relations, blood supply (celiac and SMA arcades), the suspensory ligament (Treitz), duodenojejunal flexure.\n - **54:** Jejunum vs ileum (macro differences: calibre, wall thickness, vasa recta and arcades, fat in mesentery, plicae circulares, Peyer's patches), Meckel's diverticulum, blood supply (SMA), innervation.\n\n**Slides (3):**\n| Slide | Stain | Key identifiers | Ultrastructure |\n |---|---|---|---|\n | **Duodenum** | HE | Broad leaf-shaped villi, **Brunner's glands in the submucosa** (the diagnostic feature), few goblet cells | Brunner's cells: mucous-secreting, with alkaline mucus (neutralizes acid chyme) |\n | **Small intestine** | HE | **Villi** with **lacteals**, crypts of Lieberkühn, plicae circulares, **Paneth cells at the base of crypts**. Ileum: Peyer's patches | **Enterocyte:** microvilli (~1 µm) with actin, **glycocalyx**, terminal web, junctional complexes. **Paneth:** RER, large apical eosinophilic granules (lysozyme, defensins). **Goblet:** mucinogen granules, theca. **M cell** over Peyer's patches: basal pocket with lymphocytes |\n | **Small intestine** | **Mucicarmine** | Same organ, but **mucus stained red/pink**. Goblet cells stand out in the villus epithelium and crypts | Goblet cells: apical mucinogen granules, large supranuclear Golgi |\n**Spatial task:** Draw the **mesentery** as a fan (root diagonal from left upper to right lower), with SMA, arcades and vasa recta, and lymph nodes. Mark where the duodenum is crossed by the SMA and the transverse mesocolon root.",
            "kind": "theory",
            "ref": "60",
            "id": "gotham-atomic-organs-05-001-topic-60-peritoneum-part-2-mesente",
            "sourceRefs": [
              "60"
            ]
          },
          {
            "title": "Topic 53 — Duodenum",
            "guide": "### DAY 5: Duodenum and small intestine\n **Theory:** 60 Peritoneum (part 2: mesentery). 53 Duodenum. 54 Small intestine.\n - **60:** Root of the mesentery (from duodenojejunal flexure to ileocaecal junction), mesenteric vessels and nodes, infracolic compartments, paracolic gutters.\n - **53:** Four parts, C-shape around the pancreas head, **retroperitoneal** except the first part, **major and minor duodenal papillae**, relations, blood supply (celiac and SMA arcades), the suspensory ligament (Treitz), duodenojejunal flexure.\n - **54:** Jejunum vs ileum (macro differences: calibre, wall thickness, vasa recta and arcades, fat in mesentery, plicae circulares, Peyer's patches), Meckel's diverticulum, blood supply (SMA), innervation.\n\n**Slides (3):**\n| Slide | Stain | Key identifiers | Ultrastructure |\n |---|---|---|---|\n | **Duodenum** | HE | Broad leaf-shaped villi, **Brunner's glands in the submucosa** (the diagnostic feature), few goblet cells | Brunner's cells: mucous-secreting, with alkaline mucus (neutralizes acid chyme) |\n | **Small intestine** | HE | **Villi** with **lacteals**, crypts of Lieberkühn, plicae circulares, **Paneth cells at the base of crypts**. Ileum: Peyer's patches | **Enterocyte:** microvilli (~1 µm) with actin, **glycocalyx**, terminal web, junctional complexes. **Paneth:** RER, large apical eosinophilic granules (lysozyme, defensins). **Goblet:** mucinogen granules, theca. **M cell** over Peyer's patches: basal pocket with lymphocytes |\n | **Small intestine** | **Mucicarmine** | Same organ, but **mucus stained red/pink**. Goblet cells stand out in the villus epithelium and crypts | Goblet cells: apical mucinogen granules, large supranuclear Golgi |\n**Spatial task:** Draw the **mesentery** as a fan (root diagonal from left upper to right lower), with SMA, arcades and vasa recta, and lymph nodes. Mark where the duodenum is crossed by the SMA and the transverse mesocolon root.",
            "kind": "theory",
            "ref": "53",
            "id": "gotham-atomic-organs-05-002-topic-53-duodenum",
            "sourceRefs": [
              "53"
            ]
          },
          {
            "title": "Topic 54 — Small intestine",
            "guide": "### DAY 5: Duodenum and small intestine\n **Theory:** 60 Peritoneum (part 2: mesentery). 53 Duodenum. 54 Small intestine.\n - **60:** Root of the mesentery (from duodenojejunal flexure to ileocaecal junction), mesenteric vessels and nodes, infracolic compartments, paracolic gutters.\n - **53:** Four parts, C-shape around the pancreas head, **retroperitoneal** except the first part, **major and minor duodenal papillae**, relations, blood supply (celiac and SMA arcades), the suspensory ligament (Treitz), duodenojejunal flexure.\n - **54:** Jejunum vs ileum (macro differences: calibre, wall thickness, vasa recta and arcades, fat in mesentery, plicae circulares, Peyer's patches), Meckel's diverticulum, blood supply (SMA), innervation.\n\n**Slides (3):**\n| Slide | Stain | Key identifiers | Ultrastructure |\n |---|---|---|---|\n | **Duodenum** | HE | Broad leaf-shaped villi, **Brunner's glands in the submucosa** (the diagnostic feature), few goblet cells | Brunner's cells: mucous-secreting, with alkaline mucus (neutralizes acid chyme) |\n | **Small intestine** | HE | **Villi** with **lacteals**, crypts of Lieberkühn, plicae circulares, **Paneth cells at the base of crypts**. Ileum: Peyer's patches | **Enterocyte:** microvilli (~1 µm) with actin, **glycocalyx**, terminal web, junctional complexes. **Paneth:** RER, large apical eosinophilic granules (lysozyme, defensins). **Goblet:** mucinogen granules, theca. **M cell** over Peyer's patches: basal pocket with lymphocytes |\n | **Small intestine** | **Mucicarmine** | Same organ, but **mucus stained red/pink**. Goblet cells stand out in the villus epithelium and crypts | Goblet cells: apical mucinogen granules, large supranuclear Golgi |\n**Spatial task:** Draw the **mesentery** as a fan (root diagonal from left upper to right lower), with SMA, arcades and vasa recta, and lymph nodes. Mark where the duodenum is crossed by the SMA and the transverse mesocolon root.",
            "kind": "theory",
            "ref": "54",
            "id": "gotham-atomic-organs-05-003-topic-54-small-intestine",
            "sourceRefs": [
              "54"
            ]
          },
          {
            "title": "Slide — Duodenum (HE)",
            "guide": "Identify **Duodenum** using **HE**. Broad leaf-shaped villi, **Brunner's glands in the submucosa** (the diagnostic feature), few goblet cells | Brunner's cells: mucous-secreting, with alkaline mucus (neutralizes acid chyme)\n\nUse the five-line slide answer formula: organ and stain; low-power layout; high-power identifiers; ultrastructure; function and differential.",
            "kind": "slide",
            "ref": "SLIDE-5-5",
            "id": "gotham-atomic-organs-05-004-slide-duodenum-he",
            "sourceRefs": [
              "SLIDE-5-5"
            ]
          },
          {
            "title": "Slide — Small intestine (HE)",
            "guide": "Identify **Small intestine** using **HE**. **Villi** with **lacteals**, crypts of Lieberkühn, plicae circulares, **Paneth cells at the base of crypts**. Ileum: Peyer's patches | **Enterocyte:** microvilli (~1 µm) with actin, **glycocalyx**, terminal web, junctional complexes. **Paneth:** RER, large apical eosinophilic granules (lysozyme, defensins). **Goblet:** mucinogen granules, theca. **M cell** over Peyer's patches: basal pocket with lymphocytes\n\nUse the five-line slide answer formula: organ and stain; low-power layout; high-power identifiers; ultrastructure; function and differential.",
            "kind": "slide",
            "ref": "SLIDE-5-6",
            "id": "gotham-atomic-organs-05-005-slide-small-intestine-he",
            "sourceRefs": [
              "SLIDE-5-6"
            ]
          },
          {
            "title": "Slide — Small intestine (**Mucicarmine**)",
            "guide": "Identify **Small intestine** using ****Mucicarmine****. Same organ, but **mucus stained red/pink**. Goblet cells stand out in the villus epithelium and crypts | Goblet cells: apical mucinogen granules, large supranuclear Golgi\n\nUse the five-line slide answer formula: organ and stain; low-power layout; high-power identifiers; ultrastructure; function and differential.",
            "kind": "slide",
            "ref": "SLIDE-5-7",
            "id": "gotham-atomic-organs-05-006-slide-small-intestine-mucicarmine",
            "sourceRefs": [
              "SLIDE-5-7"
            ]
          },
          {
            "title": "Spatial anatomy task — daily organ map",
            "guide": "Draw the **mesentery** as a fan (root diagonal from left upper to right lower), with SMA, arcades and vasa recta, and lymph nodes. Mark where the duodenum is crossed by the SMA and the transverse mesocolon root.",
            "kind": "drill",
            "ref": "ORG-SPATIAL-5",
            "sourceRefs": [
              "ORG-SPATIAL-5"
            ],
            "id": "gotham-atomic-organs-05-007-spatial-anatomy-task-daily-organ-m"
          }
        ],
        "brief": [
          [
            "Slide-answer formula",
            "Identify organ → stain → architecture → layers/cells → special features → ultrastructure."
          ]
        ],
        "replacesRecall": false
      },
      {
        "title": "Large intestine, rectum, appendix, and peritoneum final",
        "load": "Heavy",
        "tasks": [
          {
            "title": "Topic 60 — Peritoneum (Part 3 — mesocolon, pouches and reflections)",
            "guide": "### DAY 6: Large intestine, rectum, appendix, and peritoneum final\n **Theory:** 60 Peritoneum (part 3). 55 Large intestine (caecum, appendix, colon). 56 Rectum.\n - **60:** Mesocolon, rectouterine and rectovesical pouches (the lowest points of the peritoneal cavity), reflections, peritoneal ligaments of the liver and spleen.\n - **55:** Macroscopic features that distinguish colon from small intestine (**taeniae coli, haustra, appendices epiploicae**), ileocaecal valve, appendix position (McBurney's point), colon parts (ascending and descending retroperitoneal; transverse and sigmoid intraperitoneal), blood supply (SMA and IMA, marginal artery of Drummond), watershed area.\n - **56:** Parts, flexures, **rectal valves**, peritoneal relations in male and female, blood supply (superior, middle, inferior rectal arteries), venous drainage (portal-systemic anastomosis), anal canal (pectinate line), sphincters.\n\n**Slides (2):**\n| Slide | Stain | Key identifiers | Ultrastructure |\n |---|---|---|---|\n | **Large intestine** | HE | **No villi.** Flat surface, **long straight crypts packed with goblet cells**, lymphoid nodules, longitudinal muscle gathered into taeniae | Colonocytes with short microvilli (water absorption). Goblet cells. Enteroendocrine cells |\n | **Appendix** | HE | **Small lumen, often irregular or with faecal material. Abundant lymphoid follicles** in the mucosa and submucosa, few crypts, **continuous outer longitudinal layer** | M cells, lymphoid follicles with germinal centres, **enteroendocrine (argentaffin) cells** in the crypt base |\n**Spatial task:** Draw the whole abdominal cavity in **coronal section**: intraperitoneal vs retroperitoneal organs, the omenta, the mesocolons, the pelvic pouches. Use two colours: peritoneal organs and retroperitoneal organs.\n**Master table (build today):** Wall layers of oesophagus, stomach, duodenum, jejunum, ileum, colon, appendix: epithelium, glands, villi, muscularis, serosa/adventitia.\n**End of Block 2:** Mini slide test (7 slides). Re-test Block 1 slides.\n## BLOCK 3: Liver, bile, pancreas (Days 7-8)",
            "kind": "theory",
            "ref": "60",
            "id": "gotham-atomic-organs-06-001-topic-60-peritoneum-part-3-mesocol",
            "sourceRefs": [
              "60"
            ]
          },
          {
            "title": "Topic 55 — Large intestine: caecum, appendix and colon",
            "guide": "### DAY 6: Large intestine, rectum, appendix, and peritoneum final\n **Theory:** 60 Peritoneum (part 3). 55 Large intestine (caecum, appendix, colon). 56 Rectum.\n - **60:** Mesocolon, rectouterine and rectovesical pouches (the lowest points of the peritoneal cavity), reflections, peritoneal ligaments of the liver and spleen.\n - **55:** Macroscopic features that distinguish colon from small intestine (**taeniae coli, haustra, appendices epiploicae**), ileocaecal valve, appendix position (McBurney's point), colon parts (ascending and descending retroperitoneal; transverse and sigmoid intraperitoneal), blood supply (SMA and IMA, marginal artery of Drummond), watershed area.\n - **56:** Parts, flexures, **rectal valves**, peritoneal relations in male and female, blood supply (superior, middle, inferior rectal arteries), venous drainage (portal-systemic anastomosis), anal canal (pectinate line), sphincters.\n\n**Slides (2):**\n| Slide | Stain | Key identifiers | Ultrastructure |\n |---|---|---|---|\n | **Large intestine** | HE | **No villi.** Flat surface, **long straight crypts packed with goblet cells**, lymphoid nodules, longitudinal muscle gathered into taeniae | Colonocytes with short microvilli (water absorption). Goblet cells. Enteroendocrine cells |\n | **Appendix** | HE | **Small lumen, often irregular or with faecal material. Abundant lymphoid follicles** in the mucosa and submucosa, few crypts, **continuous outer longitudinal layer** | M cells, lymphoid follicles with germinal centres, **enteroendocrine (argentaffin) cells** in the crypt base |\n**Spatial task:** Draw the whole abdominal cavity in **coronal section**: intraperitoneal vs retroperitoneal organs, the omenta, the mesocolons, the pelvic pouches. Use two colours: peritoneal organs and retroperitoneal organs.\n**Master table (build today):** Wall layers of oesophagus, stomach, duodenum, jejunum, ileum, colon, appendix: epithelium, glands, villi, muscularis, serosa/adventitia.\n**End of Block 2:** Mini slide test (7 slides). Re-test Block 1 slides.\n## BLOCK 3: Liver, bile, pancreas (Days 7-8)",
            "kind": "theory",
            "ref": "55",
            "id": "gotham-atomic-organs-06-002-topic-55-large-intestine-caecum-ap",
            "sourceRefs": [
              "55"
            ]
          },
          {
            "title": "Topic 56 — Rectum",
            "guide": "### DAY 6: Large intestine, rectum, appendix, and peritoneum final\n **Theory:** 60 Peritoneum (part 3). 55 Large intestine (caecum, appendix, colon). 56 Rectum.\n - **60:** Mesocolon, rectouterine and rectovesical pouches (the lowest points of the peritoneal cavity), reflections, peritoneal ligaments of the liver and spleen.\n - **55:** Macroscopic features that distinguish colon from small intestine (**taeniae coli, haustra, appendices epiploicae**), ileocaecal valve, appendix position (McBurney's point), colon parts (ascending and descending retroperitoneal; transverse and sigmoid intraperitoneal), blood supply (SMA and IMA, marginal artery of Drummond), watershed area.\n - **56:** Parts, flexures, **rectal valves**, peritoneal relations in male and female, blood supply (superior, middle, inferior rectal arteries), venous drainage (portal-systemic anastomosis), anal canal (pectinate line), sphincters.\n\n**Slides (2):**\n| Slide | Stain | Key identifiers | Ultrastructure |\n |---|---|---|---|\n | **Large intestine** | HE | **No villi.** Flat surface, **long straight crypts packed with goblet cells**, lymphoid nodules, longitudinal muscle gathered into taeniae | Colonocytes with short microvilli (water absorption). Goblet cells. Enteroendocrine cells |\n | **Appendix** | HE | **Small lumen, often irregular or with faecal material. Abundant lymphoid follicles** in the mucosa and submucosa, few crypts, **continuous outer longitudinal layer** | M cells, lymphoid follicles with germinal centres, **enteroendocrine (argentaffin) cells** in the crypt base |\n**Spatial task:** Draw the whole abdominal cavity in **coronal section**: intraperitoneal vs retroperitoneal organs, the omenta, the mesocolons, the pelvic pouches. Use two colours: peritoneal organs and retroperitoneal organs.\n**Master table (build today):** Wall layers of oesophagus, stomach, duodenum, jejunum, ileum, colon, appendix: epithelium, glands, villi, muscularis, serosa/adventitia.\n**End of Block 2:** Mini slide test (7 slides). Re-test Block 1 slides.\n## BLOCK 3: Liver, bile, pancreas (Days 7-8)",
            "kind": "theory",
            "ref": "56",
            "id": "gotham-atomic-organs-06-003-topic-56-rectum",
            "sourceRefs": [
              "56"
            ]
          },
          {
            "title": "Slide — Large intestine (HE)",
            "guide": "Identify **Large intestine** using **HE**. **No villi.** Flat surface, **long straight crypts packed with goblet cells**, lymphoid nodules, longitudinal muscle gathered into taeniae | Colonocytes with short microvilli (water absorption). Goblet cells. Enteroendocrine cells\n\nUse the five-line slide answer formula: organ and stain; low-power layout; high-power identifiers; ultrastructure; function and differential.",
            "kind": "slide",
            "ref": "SLIDE-6-5",
            "id": "gotham-atomic-organs-06-004-slide-large-intestine-he",
            "sourceRefs": [
              "SLIDE-6-5"
            ]
          },
          {
            "title": "Slide — Appendix (HE)",
            "guide": "Identify **Appendix** using **HE**. **Small lumen, often irregular or with faecal material. Abundant lymphoid follicles** in the mucosa and submucosa, few crypts, **continuous outer longitudinal layer** | M cells, lymphoid follicles with germinal centres, **enteroendocrine (argentaffin) cells** in the crypt base\n\nUse the five-line slide answer formula: organ and stain; low-power layout; high-power identifiers; ultrastructure; function and differential.",
            "kind": "slide",
            "ref": "SLIDE-6-6",
            "id": "gotham-atomic-organs-06-005-slide-appendix-he",
            "sourceRefs": [
              "SLIDE-6-6"
            ]
          },
          {
            "title": "Spatial anatomy task — daily organ map",
            "guide": "Draw the whole abdominal cavity in **coronal section**: intraperitoneal vs retroperitoneal organs, the omenta, the mesocolons, the pelvic pouches. Use two colours: peritoneal organs and retroperitoneal organs.",
            "kind": "drill",
            "ref": "ORG-SPATIAL-6",
            "sourceRefs": [
              "ORG-SPATIAL-6"
            ],
            "id": "gotham-atomic-organs-06-006-spatial-anatomy-task-daily-organ-m"
          }
        ],
        "brief": [
          [
            "Slide-answer formula",
            "Identify organ → stain → architecture → layers/cells → special features → ultrastructure."
          ]
        ],
        "replacesRecall": false
      },
      {
        "title": "Liver",
        "load": "Standard",
        "tasks": [
          {
            "title": "Topic 57 — Liver",
            "guide": "### DAY 7: Liver\n **Theory:** 57 Liver.\n - Surface anatomy and position, lobes (right, left, caudate, quadrate), **porta hepatis**, ligaments (falciform, coronary, triangular, hepatogastric, hepatoduodenal), peritoneal relations, **Couinaud's segments** (this is your neurosurgeon-grade spatial exercise: 8 segments with portal pedicles and hepatic veins), blood supply (**dual: portal vein 75% and hepatic artery 25%**), hepatic veins to the IVC, lymph drainage, innervation.\n\n**Slides (3):**\n| Slide | Stain | Key identifiers | Ultrastructure |\n |---|---|---|---|\n | **Liver** | HE | **Classic lobule** (hexagonal): central vein, radiating plates of hepatocytes, sinusoids between. **Portal triad** at corners: portal vein branch (large lumen), hepatic artery branch (small, thick wall), bile duct (cuboidal epithelium) | **Hepatocyte:** many mitochondria, RER and SER, Golgi, peroxisomes, glycogen, lysosomes. **Bile canaliculi** (tight junctions). **Space of Disse** with microvilli. **Fenestrated endothelium without a basement membrane.** **Kupffer cells** (macrophages). **Ito cells** (vitamin A) |\n | **Liver** | **Azan** | **Collagen blue:** capsule, portal tracts, around the central vein | As above |\n | **Liver** | **Van Gieson** | **Collagen red/pink**, cells yellow, nuclei dark. Shows the portal connective tissue and septa | As above |\n**Trap:** The same organ in three stains. Practise saying \"Same organ, here is what the stain adds: collagen distribution.\"\n**Three ways of describing the liver unit (write these on one page):** Classic lobule (central vein), portal lobule (bile duct as the centre), and **Rappaport acinus** (zones 1-3: oxygen gradient, with zone 3 most sensitive to ischaemia).\n**Spatial task:** Draw the porta hepatis as a surgeon sees it: bile duct anterior-right, hepatic artery anterior-left, portal vein posterior. Draw the liver with Couinaud segments in anterior and inferior views.",
            "kind": "theory",
            "ref": "57",
            "id": "gotham-atomic-organs-07-001-topic-57-liver",
            "sourceRefs": [
              "57"
            ]
          },
          {
            "title": "Slide — Liver (HE)",
            "guide": "Identify **Liver** using **HE**. **Classic lobule** (hexagonal): central vein, radiating plates of hepatocytes, sinusoids between. **Portal triad** at corners: portal vein branch (large lumen), hepatic artery branch (small, thick wall), bile duct (cuboidal epithelium) | **Hepatocyte:** many mitochondria, RER and SER, Golgi, peroxisomes, glycogen, lysosomes. **Bile canaliculi** (tight junctions). **Space of Disse** with microvilli. **Fenestrated endothelium without a basement membrane.** **Kupffer cells** (macrophages). **Ito cells** (vitamin A)\n\nUse the five-line slide answer formula: organ and stain; low-power layout; high-power identifiers; ultrastructure; function and differential.",
            "kind": "slide",
            "ref": "SLIDE-7-2",
            "id": "gotham-atomic-organs-07-002-slide-liver-he",
            "sourceRefs": [
              "SLIDE-7-2"
            ]
          },
          {
            "title": "Slide — Liver (**Azan**)",
            "guide": "Identify **Liver** using ****Azan****. **Collagen blue:** capsule, portal tracts, around the central vein | As above\n\nUse the five-line slide answer formula: organ and stain; low-power layout; high-power identifiers; ultrastructure; function and differential.",
            "kind": "slide",
            "ref": "SLIDE-7-3",
            "id": "gotham-atomic-organs-07-003-slide-liver-azan",
            "sourceRefs": [
              "SLIDE-7-3"
            ]
          },
          {
            "title": "Slide — Liver (**Van Gieson**)",
            "guide": "Identify **Liver** using ****Van Gieson****. **Collagen red/pink**, cells yellow, nuclei dark. Shows the portal connective tissue and septa | As above\n\nUse the five-line slide answer formula: organ and stain; low-power layout; high-power identifiers; ultrastructure; function and differential.",
            "kind": "slide",
            "ref": "SLIDE-7-4",
            "id": "gotham-atomic-organs-07-004-slide-liver-van-gieson",
            "sourceRefs": [
              "SLIDE-7-4"
            ]
          },
          {
            "title": "Spatial anatomy task — daily organ map",
            "guide": "Draw the porta hepatis as a surgeon sees it: bile duct anterior-right, hepatic artery anterior-left, portal vein posterior. Draw the liver with Couinaud segments in anterior and inferior views.",
            "kind": "drill",
            "ref": "ORG-SPATIAL-7",
            "sourceRefs": [
              "ORG-SPATIAL-7"
            ],
            "id": "gotham-atomic-organs-07-005-spatial-anatomy-task-daily-organ-m"
          }
        ],
        "brief": [
          [
            "Slide-answer formula",
            "Identify organ → stain → architecture → layers/cells → special features → ultrastructure."
          ]
        ],
        "replacesRecall": false
      },
      {
        "title": "Biliary system, pancreas, GEP system",
        "load": "Heavy",
        "tasks": [
          {
            "title": "Topic 58 — Intra- and extrahepatic bile ducts and gall bladder",
            "guide": "### DAY 8: Biliary system, pancreas, GEP system\n **Theory:** 58 Intra- and extrahepatic bile ducts and gall bladder. 59 Exocrine pancreas. 87 Endocrine pancreas and gastro-entero-pancreatic (GEP) system.\n - **58:** Bile canaliculi to the right and left hepatic ducts, common hepatic duct, cystic duct, common bile duct (4 parts), **Calot's triangle** (cystic artery), the **ampulla of Vater and sphincter of Oddi**, gall bladder parts and blood supply, bile flow.\n - **59:** Parts (head, neck, body, tail), relations, **retroperitoneal**, main (Wirsung) and accessory (Santorini) ducts, blood supply, innervation.\n - **87:** Islets of Langerhans (A, B, D, PP cells and their hormones), the diffuse neuroendocrine system, GEP cells (G, S, CCK-producing I cells, enterochromaffin cells) and their locations.\n\n**Slides (3):**\n| Slide | Stain | Key identifiers | Ultrastructure |\n |---|---|---|---|\n | **Gall bladder** | HE | **Tall folds** (empty), **simple columnar epithelium with no goblet cells**, **no muscularis mucosae and no submucosa**, thin muscle, thick perimuscular connective tissue, **Rokitansky-Aschoff sinuses** | Microvilli, lateral interdigitations, junctional complexes, **many mitochondria** (water absorption, concentrates bile) |\n | **Pancreas** | HE | **Serous acini**, **centroacinar cells** (pale nuclei in the acinus; unique to the pancreas), **no striated ducts**, **islets** (pale clusters with capillaries), interlobular ducts | **Acinar cells:** RER, Golgi, **zymogen granules**. Islet cells with secretory granules |\n | **Pancreas** | **PAF** | **Beta cells: dark purple granules** (centre of the islet). **Alpha cells** (periphery) take the counterstain (colour depends on the lab's counterstain, so check your slide) | **B:** granules with a crystalline core and a wide halo. **A:** dense round core with a narrow halo. **D:** less dense, homogeneous |\n**Compare table:** Pancreas vs parotid (both serous). Differences: centroacinar cells, islets, no striated ducts, no fat. This is a classic exam question.\n**Spatial task:** Draw the **duodenum, pancreas head and bile duct** as one unit (the \"Whipple block\"): bile duct passing behind the duodenum's first part and through the pancreatic head, joining the pancreatic duct at the ampulla.\n**End of Block 3:** Mini slide test (6 slides).\n## BLOCK 4: Lymphoid organs (Day 9)",
            "kind": "theory",
            "ref": "58",
            "id": "gotham-atomic-organs-08-001-topic-58-intra-and-extrahepatic-bi",
            "sourceRefs": [
              "58"
            ]
          },
          {
            "title": "Topic 59 — Exocrine pancreas",
            "guide": "### DAY 8: Biliary system, pancreas, GEP system\n **Theory:** 58 Intra- and extrahepatic bile ducts and gall bladder. 59 Exocrine pancreas. 87 Endocrine pancreas and gastro-entero-pancreatic (GEP) system.\n - **58:** Bile canaliculi to the right and left hepatic ducts, common hepatic duct, cystic duct, common bile duct (4 parts), **Calot's triangle** (cystic artery), the **ampulla of Vater and sphincter of Oddi**, gall bladder parts and blood supply, bile flow.\n - **59:** Parts (head, neck, body, tail), relations, **retroperitoneal**, main (Wirsung) and accessory (Santorini) ducts, blood supply, innervation.\n - **87:** Islets of Langerhans (A, B, D, PP cells and their hormones), the diffuse neuroendocrine system, GEP cells (G, S, CCK-producing I cells, enterochromaffin cells) and their locations.\n\n**Slides (3):**\n| Slide | Stain | Key identifiers | Ultrastructure |\n |---|---|---|---|\n | **Gall bladder** | HE | **Tall folds** (empty), **simple columnar epithelium with no goblet cells**, **no muscularis mucosae and no submucosa**, thin muscle, thick perimuscular connective tissue, **Rokitansky-Aschoff sinuses** | Microvilli, lateral interdigitations, junctional complexes, **many mitochondria** (water absorption, concentrates bile) |\n | **Pancreas** | HE | **Serous acini**, **centroacinar cells** (pale nuclei in the acinus; unique to the pancreas), **no striated ducts**, **islets** (pale clusters with capillaries), interlobular ducts | **Acinar cells:** RER, Golgi, **zymogen granules**. Islet cells with secretory granules |\n | **Pancreas** | **PAF** | **Beta cells: dark purple granules** (centre of the islet). **Alpha cells** (periphery) take the counterstain (colour depends on the lab's counterstain, so check your slide) | **B:** granules with a crystalline core and a wide halo. **A:** dense round core with a narrow halo. **D:** less dense, homogeneous |\n**Compare table:** Pancreas vs parotid (both serous). Differences: centroacinar cells, islets, no striated ducts, no fat. This is a classic exam question.\n**Spatial task:** Draw the **duodenum, pancreas head and bile duct** as one unit (the \"Whipple block\"): bile duct passing behind the duodenum's first part and through the pancreatic head, joining the pancreatic duct at the ampulla.\n**End of Block 3:** Mini slide test (6 slides).\n## BLOCK 4: Lymphoid organs (Day 9)",
            "kind": "theory",
            "ref": "59",
            "id": "gotham-atomic-organs-08-002-topic-59-exocrine-pancreas",
            "sourceRefs": [
              "59"
            ]
          },
          {
            "title": "Topic 87 — Endocrine pancreas and gastro-entero-pancreatic system",
            "guide": "### DAY 8: Biliary system, pancreas, GEP system\n **Theory:** 58 Intra- and extrahepatic bile ducts and gall bladder. 59 Exocrine pancreas. 87 Endocrine pancreas and gastro-entero-pancreatic (GEP) system.\n - **58:** Bile canaliculi to the right and left hepatic ducts, common hepatic duct, cystic duct, common bile duct (4 parts), **Calot's triangle** (cystic artery), the **ampulla of Vater and sphincter of Oddi**, gall bladder parts and blood supply, bile flow.\n - **59:** Parts (head, neck, body, tail), relations, **retroperitoneal**, main (Wirsung) and accessory (Santorini) ducts, blood supply, innervation.\n - **87:** Islets of Langerhans (A, B, D, PP cells and their hormones), the diffuse neuroendocrine system, GEP cells (G, S, CCK-producing I cells, enterochromaffin cells) and their locations.\n\n**Slides (3):**\n| Slide | Stain | Key identifiers | Ultrastructure |\n |---|---|---|---|\n | **Gall bladder** | HE | **Tall folds** (empty), **simple columnar epithelium with no goblet cells**, **no muscularis mucosae and no submucosa**, thin muscle, thick perimuscular connective tissue, **Rokitansky-Aschoff sinuses** | Microvilli, lateral interdigitations, junctional complexes, **many mitochondria** (water absorption, concentrates bile) |\n | **Pancreas** | HE | **Serous acini**, **centroacinar cells** (pale nuclei in the acinus; unique to the pancreas), **no striated ducts**, **islets** (pale clusters with capillaries), interlobular ducts | **Acinar cells:** RER, Golgi, **zymogen granules**. Islet cells with secretory granules |\n | **Pancreas** | **PAF** | **Beta cells: dark purple granules** (centre of the islet). **Alpha cells** (periphery) take the counterstain (colour depends on the lab's counterstain, so check your slide) | **B:** granules with a crystalline core and a wide halo. **A:** dense round core with a narrow halo. **D:** less dense, homogeneous |\n**Compare table:** Pancreas vs parotid (both serous). Differences: centroacinar cells, islets, no striated ducts, no fat. This is a classic exam question.\n**Spatial task:** Draw the **duodenum, pancreas head and bile duct** as one unit (the \"Whipple block\"): bile duct passing behind the duodenum's first part and through the pancreatic head, joining the pancreatic duct at the ampulla.\n**End of Block 3:** Mini slide test (6 slides).\n## BLOCK 4: Lymphoid organs (Day 9)",
            "kind": "theory",
            "ref": "87",
            "id": "gotham-atomic-organs-08-003-topic-87-endocrine-pancreas-and-ga",
            "sourceRefs": [
              "87"
            ]
          },
          {
            "title": "Slide — Gall bladder (HE)",
            "guide": "Identify **Gall bladder** using **HE**. **Tall folds** (empty), **simple columnar epithelium with no goblet cells**, **no muscularis mucosae and no submucosa**, thin muscle, thick perimuscular connective tissue, **Rokitansky-Aschoff sinuses** | Microvilli, lateral interdigitations, junctional complexes, **many mitochondria** (water absorption, concentrates bile)\n\nUse the five-line slide answer formula: organ and stain; low-power layout; high-power identifiers; ultrastructure; function and differential.",
            "kind": "slide",
            "ref": "SLIDE-8-4",
            "id": "gotham-atomic-organs-08-004-slide-gall-bladder-he",
            "sourceRefs": [
              "SLIDE-8-4"
            ]
          },
          {
            "title": "Slide — Pancreas (HE)",
            "guide": "Identify **Pancreas** using **HE**. **Serous acini**, **centroacinar cells** (pale nuclei in the acinus; unique to the pancreas), **no striated ducts**, **islets** (pale clusters with capillaries), interlobular ducts | **Acinar cells:** RER, Golgi, **zymogen granules**. Islet cells with secretory granules\n\nUse the five-line slide answer formula: organ and stain; low-power layout; high-power identifiers; ultrastructure; function and differential.",
            "kind": "slide",
            "ref": "SLIDE-8-5",
            "id": "gotham-atomic-organs-08-005-slide-pancreas-he",
            "sourceRefs": [
              "SLIDE-8-5"
            ]
          },
          {
            "title": "Slide — Pancreas (**PAF**)",
            "guide": "Identify **Pancreas** using ****PAF****. **Beta cells: dark purple granules** (centre of the islet). **Alpha cells** (periphery) take the counterstain (colour depends on the lab's counterstain, so check your slide) | **B:** granules with a crystalline core and a wide halo. **A:** dense round core with a narrow halo. **D:** less dense, homogeneous\n\nUse the five-line slide answer formula: organ and stain; low-power layout; high-power identifiers; ultrastructure; function and differential.",
            "kind": "slide",
            "ref": "SLIDE-8-6",
            "id": "gotham-atomic-organs-08-006-slide-pancreas-paf",
            "sourceRefs": [
              "SLIDE-8-6"
            ]
          },
          {
            "title": "Spatial anatomy task — daily organ map",
            "guide": "Draw the **duodenum, pancreas head and bile duct** as one unit (the \"Whipple block\"): bile duct passing behind the duodenum's first part and through the pancreatic head, joining the pancreatic duct at the ampulla.",
            "kind": "drill",
            "ref": "ORG-SPATIAL-8",
            "sourceRefs": [
              "ORG-SPATIAL-8"
            ],
            "id": "gotham-atomic-organs-08-007-spatial-anatomy-task-daily-organ-m"
          },
          {
            "title": "Comparison table — Pancreas vs parotid (both serous). Differences: centroacinar cells, is",
            "guide": "Pancreas vs parotid (both serous). Differences: centroacinar cells, islets, no striated ducts, no fat. This is a classic exam question.",
            "kind": "drill",
            "ref": "ORG-COMPARE-8",
            "sourceRefs": [
              "ORG-COMPARE-8"
            ],
            "id": "gotham-atomic-organs-08-008-comparison-table-pancreas-vs-parot"
          }
        ],
        "brief": [
          [
            "Slide-answer formula",
            "Identify organ → stain → architecture → layers/cells → special features → ultrastructure."
          ]
        ],
        "replacesRecall": false
      },
      {
        "title": "Spleen, lymph node, GALT synthesis",
        "load": "Standard",
        "tasks": [
          {
            "title": "Slide — Spleen (HE)",
            "guide": "Identify **Spleen** using **HE**. Capsule and trabeculae. **White pulp:** lymphoid sheath around an eccentric central artery, follicles with germinal centres. **Red pulp:** splenic cords (Billroth) and venous sinuses. **No cortex or medulla** | **Sinus endothelium:** rod-shaped cells with interendothelial slits. **Cord macrophages** phagocytose old red cells. Open and closed circulation\n\nUse the five-line slide answer formula: organ and stain; low-power layout; high-power identifiers; ultrastructure; function and differential.",
            "kind": "slide",
            "ref": "SLIDE-9-1",
            "id": "gotham-atomic-organs-09-001-slide-spleen-he",
            "sourceRefs": [
              "SLIDE-9-1"
            ]
          },
          {
            "title": "Slide — Spleen (**Azan**)",
            "guide": "Identify **Spleen** using ****Azan****. **Capsule, trabeculae and reticular network blue**, red pulp reticulin clear | Rod cells encircled by annular reticular fibres\n\nUse the five-line slide answer formula: organ and stain; low-power layout; high-power identifiers; ultrastructure; function and differential.",
            "kind": "slide",
            "ref": "SLIDE-9-2",
            "id": "gotham-atomic-organs-09-002-slide-spleen-azan",
            "sourceRefs": [
              "SLIDE-9-2"
            ]
          },
          {
            "title": "Slide — Lymph node (HE)",
            "guide": "Identify **Lymph node** using **HE**. Capsule, **subcapsular sinus**, **cortex** (follicles, germinal centres), **paracortex** (T-zone, **high endothelial venules**), **medulla** (cords and sinuses). Afferent vessels enter via the capsule, efferent leave at the hilum | HEV: cuboidal endothelium for lymphocyte homing. Reticular cells and fibres. Sinus macrophages. **Plasma cells:** abundant RER, \"clock-face\" nucleus\n\nUse the five-line slide answer formula: organ and stain; low-power layout; high-power identifiers; ultrastructure; function and differential.",
            "kind": "slide",
            "ref": "SLIDE-9-3",
            "id": "gotham-atomic-organs-09-003-slide-lymph-node-he",
            "sourceRefs": [
              "SLIDE-9-3"
            ]
          },
          {
            "title": "Daily recall and practical identification",
            "guide": "**Slides (3):**\n| Slide | Stain | Key identifiers | Ultrastructure |\n |---|---|---|---|\n | **Spleen** | HE | Capsule and trabeculae. **White pulp:** lymphoid sheath around an eccentric central artery, follicles with germinal centres. **Red pulp:** splenic cords (Billroth) and venous sinuses. **No cortex or medulla** | **Sinus endothelium:** rod-shaped cells with interendothelial slits. **Cord macrophages** phagocytose old red cells. Open and closed circulation |\n | **Spleen** | **Azan** | **Capsule, trabeculae and reticular network blue**, red pulp reticulin clear | Rod cells encircled by annular reticular fibres |\n | **Lymph node** | HE | Capsule, **subcapsular sinus**, **cortex** (follicles, germinal centres), **paracortex** (T-zone, **high endothelial venules**), **medulla** (cords and sinuses). Afferent vessels enter via the capsule, efferent leave at the hilum | HEV: cuboidal endothelium for lymphocyte homing. Reticular cells and fibres. Sinus macrophages. **Plasma cells:** abundant RER, \"clock-face\" nucleus |\n**Compare table:** Lymph node vs spleen vs tonsil: filters what, capsule, sinuses, afferent lymphatics, and what's special.\n**Afternoon:** Catch-up and weak-spot repair (use your error log from Days 1-8). Re-test all 23 slides quickly as flashcards (10 seconds per slide).",
            "kind": "drill",
            "ref": "RECALL-D9",
            "id": "gotham-atomic-organs-09-004-daily-recall-and-practical-identif",
            "sourceRefs": [
              "RECALL-D9"
            ]
          }
        ],
        "brief": [
          [
            "Slide-answer formula",
            "Identify organ → stain → architecture → layers/cells → special features → ultrastructure."
          ]
        ],
        "replacesRecall": false
      },
      {
        "title": "Mock exam and consolidation",
        "load": "Standard",
        "tasks": [
          {
            "title": "Mock practical — four random histology slides",
            "guide": "Select four random slides. For each, identify the organ and stain, then give the complete five-line description including ultrastructure.",
            "kind": "exam",
            "ref": "ORG-MOCK-SLIDES",
            "sourceRefs": [
              "ORG-MOCK-SLIDES"
            ],
            "id": "gotham-atomic-organs-10-001-mock-practical-four-random-histolo"
          },
          {
            "title": "Self-grade the histology mock",
            "guide": "Grade the four slide identifications strictly and write one correction card for every error.",
            "kind": "drill",
            "ref": "ORG-GRADE-SLIDES",
            "sourceRefs": [
              "ORG-GRADE-SLIDES"
            ],
            "id": "gotham-atomic-organs-10-002-self-grade-the-histology-mock"
          },
          {
            "title": "Oral mock — six random theory topics",
            "guide": "Select six random topics from 46–60 and 87. Speak for five minutes on each, using a one-page written résumé first.",
            "kind": "exam",
            "ref": "ORG-ORAL-MOCK",
            "sourceRefs": [
              "ORG-ORAL-MOCK"
            ],
            "id": "gotham-atomic-organs-10-003-oral-mock-six-random-theory-topics"
          },
          {
            "title": "Revision table — gut wall layers",
            "guide": "Rebuild the gut wall layer comparison table from memory.",
            "kind": "drill",
            "ref": "ORG-TABLE-GUT",
            "sourceRefs": [
              "ORG-TABLE-GUT"
            ],
            "id": "gotham-atomic-organs-10-004-revision-table-gut-wall-layers"
          },
          {
            "title": "Revision table — salivary glands",
            "guide": "Rebuild the serous-versus-mucous and three-gland comparison table from memory.",
            "kind": "drill",
            "ref": "ORG-TABLE-GLANDS",
            "sourceRefs": [
              "ORG-TABLE-GLANDS"
            ],
            "id": "gotham-atomic-organs-10-005-revision-table-salivary-glands"
          },
          {
            "title": "Revision table — lymphoid organs",
            "guide": "Rebuild the lymphoid-organ comparison table from memory.",
            "kind": "drill",
            "ref": "ORG-TABLE-LYMPHOID",
            "sourceRefs": [
              "ORG-TABLE-LYMPHOID"
            ],
            "id": "gotham-atomic-organs-10-006-revision-table-lymphoid-organs"
          },
          {
            "title": "Spatial drawing — peritoneal coronal section",
            "guide": "Redraw the peritoneal coronal section from memory.",
            "kind": "drill",
            "ref": "ORG-DRAW-PERITONEUM",
            "sourceRefs": [
              "ORG-DRAW-PERITONEUM"
            ],
            "id": "gotham-atomic-organs-10-007-spatial-drawing-peritoneal-coronal"
          },
          {
            "title": "Spatial drawing — Whipple block",
            "guide": "Redraw the Whipple block from memory.",
            "kind": "drill",
            "ref": "ORG-DRAW-WHIPPLE",
            "sourceRefs": [
              "ORG-DRAW-WHIPPLE"
            ],
            "id": "gotham-atomic-organs-10-008-spatial-drawing-whipple-block"
          },
          {
            "title": "Spatial drawing — porta hepatis",
            "guide": "Redraw the porta hepatis from memory.",
            "kind": "drill",
            "ref": "ORG-DRAW-PORTA",
            "sourceRefs": [
              "ORG-DRAW-PORTA"
            ],
            "id": "gotham-atomic-organs-10-009-spatial-drawing-porta-hepatis"
          },
          {
            "title": "Part 2 handoff — daily recall slots",
            "guide": "Plan the 20-minute daily Part 1 recall slots for Part 2.",
            "kind": "drill",
            "ref": "ORG-PART2-HANDOFF",
            "sourceRefs": [
              "ORG-PART2-HANDOFF"
            ],
            "id": "gotham-atomic-organs-10-010-part-2-handoff-daily-recall-slots"
          }
        ],
        "brief": [
          [
            "Slide-answer formula",
            "Identify organ → stain → architecture → layers/cells → special features → ultrastructure."
          ]
        ],
        "replacesRecall": false
      }
    ]
  }
] as unknown as Subject[];

export const NEW_SUBJECTS: Subject[] = RAW.map(subject => ({
  ...subject,
  days: subject.days.map(day => ({ ...day, tasks: day.tasks.map(task => ({ ...task, sourceRefs: task.ref ? [task.ref] : [] })) })),
}));
