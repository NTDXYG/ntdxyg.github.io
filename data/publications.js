window.HOMEPAGE = window.HOMEPAGE || { files: {} };
window.HOMEPAGE.files["data/publications.js"] = {
  "title": {
    "zh": "代表性成果",
    "en": "Selected Publications"
  },
  "note": {
    "zh": "<sup>*</sup> 通讯作者；<span class=\"me\">下划线</span>为第一作者。",
    "en": "<sup>*</sup> Corresponding author; <span class=\"me\">underlined</span> First author."
  },
  "rank": {
    "label": {
      "zh": "分区体系",
      "en": "Ranking system"
    },
    "default": "jcr",
    "systems": [
      {
        "key": "cas",
        "label": {
          "zh": "中科院",
          "en": "CAS"
        }
      },
      {
        "key": "jcr",
        "label": {
          "zh": "JCR",
          "en": "JCR"
        }
      },
      {
        "key": "xr",
        "label": {
          "zh": "新锐",
          "en": "XR"
        }
      }
    ],
    "ccf": {
      "label": {
        "zh": "是否使用 CCF",
        "en": "Use CCF"
      },
      "default": true,
      "options": [
        {
          "use": true,
          "label": {
            "zh": "使用 CCF",
            "en": "Use CCF"
          }
        },
        {
          "use": false,
          "label": {
            "zh": "不使用 CCF",
            "en": "Don't use CCF"
          }
        }
      ]
    },
    "buckets": [
      {
        "id": 1,
        "label": {
          "zh": "CCF-A / 一区",
          "en": "CCF-A / Q1"
        }
      },
      {
        "id": 2,
        "label": {
          "zh": "CCF-B / 二区",
          "en": "CCF-B / Q2"
        }
      }
    ],
    "zones": [
      {
        "id": 1,
        "label": {
          "zh": "一区",
          "en": "Q1"
        }
      },
      {
        "id": 2,
        "label": {
          "zh": "二区",
          "en": "Q2"
        }
      }
    ]
  },
  "self": [
    "Yang G",
    "杨光"
  ],
  "journalImpactFactors": {
    "jcr": {
      "dataYear": 2025,
      "releaseYear": 2026,
      "journals": {
        "ACM Computing Surveys": {
          "jif": 30.4,
          "source": "https://www.acm.org/media-center/2026/july/impact-factors-2026"
        },
        "IEEE Transactions on Software Engineering": {
          "jif": 6.0,
          "source": "https://www.bioxbio.com/journal/IEEE-T-SOFTWARE-ENG"
        },
        "ACM Transactions on Software Engineering and Methodology": {
          "jif": 6.9,
          "source": "https://www.ablesci.com/journal/detail?id=85mnD9"
        },
        "Information Processing & Management": {
          "jif": 8.1,
          "source": "https://www.sciencedirect.com/journal/information-processing-and-management/about/insights"
        },
        "Knowledge-Based Systems": {
          "jif": 8.0,
          "source": "https://www.sciencedirect.com/journal/knowledge-based-systems/about/insights"
        },
        "Engineering Applications of Artificial Intelligence": {
          "jif": 9.0,
          "source": "https://www.sciencedirect.com/journal/engineering-applications-of-artificial-intelligence/about/insights"
        },
        "Information and Software Technology": {
          "jif": 4.6,
          "source": "https://shop.elsevier.com/journals/subjects/physical-sciences-and-engineering/computer-science/information-systems/information-systems-general"
        },
        "Journal of Systems and Software": {
          "jif": 3.8,
          "source": "https://shop.elsevier.com/journals/subjects/physical-sciences-and-engineering/computer-science/information-systems/information-systems-general"
        },
        "Empirical Software Engineering": {
          "jif": 3.4,
          "source": "https://link.springer.com/collections/jcjfecgfii"
        },
        "Information Sciences": {
          "jif": 6.0,
          "source": "https://www.sciencedirect.com/journal/information-sciences/about/insights"
        },
        "Electronics": {
          "jif": 2.9,
          "source": "https://www.mdpi.com/journal/electronics/imprint"
        },
        "IEEE Access": {
          "jif": 4.2,
          "source": "https://ieeeaccess.ieee.org/about/bibliometrics"
        }
      }
    },
    "cnki": {
      "editionYear": 2025,
      "journals": {
        "计算机研究与发展": {
          "compositeImpactFactor": 4.262,
          "comprehensiveImpactFactor": 2.228,
          "source": "https://chn.oversea.cnki.net/KNavi/JournalDetail?pcode=CJFD&pykm=JFYZ&Year=&Issue=&uniplatform=OVERSEA&language=chs"
        }
      }
    }
  },
  "items": [
    {
      "title": "PRO-DIFF: Detecting Backdoor Triggers in Code LLMs via Memorization-Generalization Differences",
      "authors": "Yang G, Hu X, Chen X, Dong Y, Xia X.",
      "venue": "IEEE/ACM International Conference on Software Engineering (ICSE), 2027. Just Accept.",
      "ccf": 1
    },
    {
      "title": "Code-DiTing: Automatic Evaluation of Code Generation without References or Test Cases",
      "authors": "Yang G, Zhou Y, Chen X, et al.",
      "venue": "IEEE/ACM International Conference on Automated Software Engineering (ASE), 2025: 154–165.",
      "ccf": 1
    },
    {
      "rank": 1,
      "title": "Large Language Model for Verilog Code Generation: Literature Review and the Road Ahead",
      "authors": "Yang G, Zheng W, Liang D, et al.",
      "venue": "ACM Computing Surveys, 2026, 58(16): 1–35."
    },
    {
      "rank": {
        "cas": 1,
        "jcr": 1,
        "xr": 2
      },
      "title": "Semantic Consensus Decoding: Backdoor Defense for Verilog Code Generation",
      "authors": "Yang G, Hu X, Chen X, Xia X.",
      "venue": "IEEE Transactions on Software Engineering, 2026, 52(11): 3253–3269.",
      "doi": "10.1109/TSE.2026.3713510",
      "bibtex": "@ARTICLE{11610927,\n  author={Yang, Guang and Hu, Xing and Chen, Xiang and Xia, Xin},\n  journal={IEEE Transactions on Software Engineering},\n  title={Semantic Consensus Decoding: Backdoor Defense for Verilog Code Generation},\n  year={2026},\n  volume={52},\n  number={11},\n  pages={3253-3269},\n  doi={10.1109/TSE.2026.3713510}}",
      "ccf": 1
    },
    {
      "rank": {
        "cas": 1,
        "jcr": 1,
        "xr": 2
      },
      "title": "Less is More: Docstring Compression in Code Generation",
      "authors": "Yang G, Zhou Y, Cheng W, et al.",
      "venue": "ACM Transactions on Software Engineering and Methodology, 2026, 35(2): 1–31.",
      "ccf": 1
    },
    {
      "rank": {
        "cas": 1,
        "jcr": 1,
        "xr": 2
      },
      "title": "Defending Code Language Models against Backdoor Attacks with Deceptive Cross-Entropy Loss",
      "authors": "Yang G, Zhou Y, Zhang X, et al.",
      "venue": "ACM Transactions on Software Engineering and Methodology, 2026, 35(2): 1–27.",
      "ccf": 1
    },
    {
      "rank": 1,
      "title": "Less is More: Towards Green Code Large Language Models via Unified Structural Pruning",
      "authors": "Yang G, Zhou Y, Zhang X, et al.",
      "venue": "Information Processing & Management, 2026, 63(4): 104580.",
      "ccf": 2
    },
    {
      "rank": {
        "cas": 1,
        "jcr": 1,
        "xr": 2
      },
      "title": "Chain-of-Thought in Neural Code Generation: From and for Lightweight Language Models",
      "authors": "Yang G, Zhou Y, Chen X, et al.",
      "venue": "IEEE Transactions on Software Engineering, 2024, 50(9): 2437–2457.",
      "ccf": 1
    },
    {
      "rank": {
        "cas": 1,
        "jcr": 1,
        "xr": 2
      },
      "title": "How Important Are Good Method Names in Neural Code Generation? A Model Robustness Perspective",
      "authors": "Yang G, Zhou Y, Yang W, et al.",
      "venue": "ACM Transactions on Software Engineering and Methodology, 2024, 33(3): 1–35.",
      "ccf": 1
    },
    {
      "title": "CodeScore-R：用于评估代码合成功能准确性的自动化鲁棒指标",
      "authors": "杨光, 周宇, 陈翔, 张翔宇",
      "venue": "计算机研究与发展, 2024, 61(2): 291–306.",
      "ccf": 1
    },
    {
      "rank": 1,
      "title": "CCGIR: Information Retrieval-Based Code Comment Generation for Smart Contracts",
      "authors": "Yang G, Liu K, Chen X, et al.",
      "venue": "Knowledge-Based Systems, 2022, 237: 107858."
    },
    {
      "rank": 1,
      "title": "Divide and Conquer: Optimizing Code Chain-of-Thought in Small Language Model",
      "authors": "Shen Y, Yang G*, Sun Y.",
      "venue": "Engineering Applications of Artificial Intelligence, 2026, 172: 114360."
    },
    {
      "rank": {
        "cas": 1,
        "jcr": 1,
        "xr": 2
      },
      "title": "From Mirage to Grounding: Towards Reliable Multimodal Circuit-to-Verilog Code Generation",
      "authors": "Yang G, Hu X, Chen X, et al.",
      "venue": "IEEE Transactions on Software Engineering. Major Revision.",
      "ccf": 1
    },
    {
      "rank": {
        "cas": 2,
        "jcr": 1
      },
      "title": "Assessing and Improving Syntactic Adversarial Robustness of Pre-trained Models for Code Translation",
      "authors": "Yang G, Zhou Y, Zhang X, et al.",
      "venue": "Information and Software Technology, 2025, 181: 107699.",
      "ccf": 2
    },
    {
      "rank": 2,
      "title": "ExploitGen: Template-Augmented Exploit Code Generation Based on CodeBERT",
      "authors": "Yang G, Zhou Y, Chen X, et al.",
      "venue": "Journal of Systems and Software, 2023, 197: 111577.",
      "ccf": 2
    },
    {
      "rank": {
        "cas": 2,
        "jcr": 2
      },
      "title": "A Syntax-Guided Multi-Task Learning Approach for Turducken-Style Code Generation",
      "authors": "Yang G, Zhou Y, Chen X, et al.",
      "venue": "Empirical Software Engineering, 2023, 28(6): 141.",
      "ccf": 2
    },
    {
      "title": "DualSC: Automatic Generation and Summarization of Shellcode via Transformer and Dual Learning",
      "authors": "Yang G, Chen X, Zhou Y, et al.",
      "venue": "IEEE International Conference on Software Analysis, Evolution and Reengineering (SANER), 2022: 361–372.",
      "ccf": 2
    },
    {
      "rank": {
        "cas": 2,
        "jcr": 1,
        "xr": 1
      },
      "title": "Quality over Quantity: Diversity-Aware Data Selection for Efficient Verilog Code Generation",
      "authors": "Shen Y, Zheng W, Wei X, Shen H, Chen X, Yang G*.",
      "venue": "Information Sciences, 2026. Available online.",
      "ccf": 2
    },
    {
      "rank": {
        "jcr": 2
      },
      "title": "Understanding and Mitigating Multilingual Bias in LLM-Driven Verilog Code Generation via Hard-Example In-Context Learning",
      "authors": "Yang G*.",
      "venue": "Electronics, 2026, 15(11): 2275."
    },
    {
      "rank": {
        "jcr": 2
      },
      "title": "VeriTiny: Efficient Verilog Generation via Dual Learning and Dynamic Fine-Tuning",
      "authors": "Huang S, Tang L, Wang Y, Yang G*.",
      "venue": "IEEE Access, 2026, 14: 73732–73743."
    }
  ]
};
