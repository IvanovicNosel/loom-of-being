
import type { RawNode } from '../types';

export const initialData: { Human_Metaphysical_Orientation: RawNode } = {
  Human_Metaphysical_Orientation: {
    description:
      'The fundamental human drive to understand the nature of reality, existence, meaning, and the ultimate. All religious and non-religious worldviews emerge from this root.',
    quote: "What is real?",
    quote_author: "Inquiry I",
    branches: {
      Theistic_Orientation: {
        description: 'Belief that reality is grounded in one or more divine beings.',
        quote: "The fortress of the mind. Control what is within, accept what is without.",
        icon: 'Shield',
        subtypes: {
          Monotheism: {
            description: 'Belief in a single supreme deity.',
            historical_lineages: {
              Abrahamic_Lineage: {
                branches: {
                  Judaism: {
                    branches: [
                      'Rabbinic_Judaism',
                      'Karaite_Judaism',
                      'Kabbalah',
                    ],
                    philosophical_attributes: {
                      theism: 'monotheism',
                      metaphysics: 'dualist',
                      epistemology: 'revelation',
                      soteriology: 'covenant_obedience',
                    },
                    organizational_structure: 'distributed_rabbinic_authority',
                  },
                  Christianity: {
                    branches: {
                      Catholic: {
                        organizational_structure: 'centralized_hierarchy',
                      },
                      Eastern_Orthodox: {
                        organizational_structure: 'synodal_hierarchy',
                      },
                      Oriental_Orthodox: {
                        organizational_structure: 'synodal_hierarchy',
                      },
                      Protestant: {
                        branches: [
                          'Lutheran',
                          'Reformed',
                          'Anglican',
                          'Baptist',
                          'Pentecostal',
                          'Non_Denominational',
                        ],
                        organizational_structure: 'congregational_or_presbyterian',
                      },
                    },
                    philosophical_attributes: {
                      theism: 'monotheism',
                      metaphysics: 'dualist',
                      epistemology: 'revelation',
                      soteriology: 'salvation_by_grace',
                    },
                  },
                  Islam: {
                    branches: ['Sunni', 'Shia', 'Ibadi', 'Sufi_Orders'],
                    philosophical_attributes: {
                      theism: 'monotheism',
                      metaphysics: 'dualist',
                      epistemology: 'revelation',
                      soteriology: 'submission_to_God',
                    },
                    organizational_structure: 'distributed_scholarly_authority',
                  },
                },
              },
              Other_Monotheisms: {
                branches: {
                  Sikhism: {
                    philosophical_attributes: {
                      theism: 'monotheism',
                      metaphysics: 'monistic',
                      epistemology: 'scripture_and_experience',
                      soteriology: 'union_with_God',
                    },
                    organizational_structure: 'symbolic_central_authority',
                  },
                },
              },
            },
          },
          Polytheism: {
            description: 'Belief in many gods or divine beings.',
            historical_lineages: {
              Indo_European_Polytheism: {
                branches: {
                  Vedic_Religion: {
                    leads_to: 'Hinduism',
                  },
                  Greek_Religion: {},
                  Roman_Religion: {},
                  Norse_Religion: {},
                },
              },
              Hinduism: {
                branches: [
                  'Shaivism',
                  'Vaishnavism',
                  'Shaktism',
                  'Vedanta_Schools',
                ],
                philosophical_attributes: {
                  theism: 'polytheism_or_henotheism_or_monism',
                  metaphysics: 'varies_by_school',
                  epistemology: 'scripture_reason_experience',
                  soteriology: 'liberation_from_samsara',
                },
                organizational_structure: 'decentralized_lineages',
              },
            },
          },
        },
      },
      Non_Theistic_Orientation: {
        description: 'Worldviews that do not rely on a creator deity.',
        quote: "Man is the measure of all things.",
        icon: 'Feather',
        subtypes: {
          Philosophical_Naturalism: {
            examples: {
              Stoicism: {
                description: "The fortress of the mind. Control what is within, accept what is without.",
                quote: "Virtue is the only good.",
                philosophical_attributes: {
                  metaphysics: 'natural_law',
                  epistemology: 'rationalism',
                  ethics: 'virtue_ethics',
                },
              },
            }
          }
        }
      },
      Trans_Theistic_Orientation: {
        description: 'Traditions that transcend or bypass the category of "god".',
        quote: "Dissolving into the whole. Where the self ends, the universe begins.",
        icon: 'Infinity',
        subtypes: {
          Buddhism: {
            quote: "The self is a river.",
            quote_author: "Heraclitus (as a placeholder concept)",
            branches: {
              Theravada: {
                organizational_structure: 'monastic_orders',
              },
              Mahayana: {
                branches: ['Zen', 'Pure_Land'],
              },
              Vajrayana: {
                branches: ['Tibetan_Schools'],
              },
            },
            philosophical_attributes: {
              theism: 'non_theistic',
              metaphysics: 'non_dual_or_empty',
              epistemology: 'experiential_insight',
              soteriology: 'liberation_from_suffering',
            },
          },
          Taoism: {
            quote: "Flow with whatever may happen and let your mind be free.",
            quote_author: "Zhuangzi",
            branches: ['Philosophical_Taoism', 'Religious_Taoism'],
            philosophical_attributes: {
              theism: 'trans_theistic',
              metaphysics: 'tao_as_ultimate',
              epistemology: 'intuition_and_harmony',
              soteriology: 'alignment_with_tao',
            },
          },
        },
      },
    },
  },
};
