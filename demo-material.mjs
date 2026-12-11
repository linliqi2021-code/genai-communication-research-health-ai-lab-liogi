export default {
  "locale": "ko-KR",
  "stimulus_version": "v1.3-candidate",
  "questionnaire_version": "v1.2-ko-candidate",
  "release_status": "development_only",
  "title": "AI 건강정보 상담 경험 연구",
  "brand": "Health AI Lab",
  "notice": "안녕하세요. 본 연구는 생성형 AI를 통해 건강정보를 상담하는 과정에서 사용자가 느끼는 경험과 생각을 알아보기 위한 연구입니다.\n\n참여자는 가상의 건강 상담 상황에서 AI와 대화하고 관련 질문에 답변합니다. 환자 상황, 검사 결과 및 AI 답변은 연구를 위해 미리 구성한 자료입니다. 정답이나 오답은 없으므로 자신의 생각과 느낌에 따라 응답해 주세요.\n\n상황에는 정상 범위를 벗어난 검사 결과와 우울 증상에 관한 내용이 포함됩니다. 불편함을 느끼면 중단할 수 있습니다. 본인의 실제 질병, 복용 약물이나 기타 민감한 정보는 입력하지 마세요. AI의 답변은 실제 의료 진단이나 치료를 제공하지 않습니다.\n\n연구 참여는 자발적이며, 언제든지 불이익 없이 중단할 수 있습니다.",
  "screening": [
    {
      "id": "consent",
      "text": "본 연구에 자발적으로 참여하는 것에 동의하십니까?",
      "required": true,
      "options": {
        "0": "동의하지 않습니다",
        "1": "동의합니다"
      }
    },
    {
      "id": "age_eligible",
      "text": "만 18세 이상입니까?",
      "required": true,
      "options": {
        "0": "아니요",
        "1": "예"
      }
    },
    {
      "id": "ai_experience_eligible",
      "text": "ChatGPT, Gemini 등의 생성형 AI를 사용한 경험이 있습니까?",
      "required": true,
      "options": {
        "0": "아니요",
        "1": "예"
      }
    },
    {
      "id": "korean_eligible",
      "text": "한국어로 작성된 설문 문항을 읽고 이해할 수 있습니까?",
      "required": true,
      "options": {
        "0": "아니요",
        "1": "예"
      }
    }
  ],
  "pretest_intro": "평소 생성형 AI를 사용했던 경험을 바탕으로 다음 질문에 답변해 주세요.",
  "orientation_description": {
    "A": "AI는 사용자가 필요한 정보를 얻고 문제를 해결하며 효율적으로 과제를 수행할 수 있도록 돕는 데 중점을 둡니다. 정보의 정확성과 실용성을 중요하게 생각합니다.",
    "B": "AI는 사용자가 정보를 얻고 문제를 해결하도록 돕는 동시에 사용자의 개인적인 상황과 감정, 선호를 이해하고 지속적으로 소통하는 것을 중요하게 생각합니다."
  },
  "scales": {
    "agreement7": {
      "1": "전혀 동의하지 않는다",
      "2": "동의하지 않는다",
      "3": "약간 동의하지 않는다",
      "4": "동의하지도 반대하지도 않는다",
      "5": "약간 동의한다",
      "6": "동의한다",
      "7": "매우 동의한다"
    },
    "orientation7": {
      "1": "방식 A를 매우 선호한다",
      "2": "방식 A를 비교적 선호한다",
      "3": "방식 A를 약간 선호한다",
      "4": "두 방식에 대한 선호도가 같다",
      "5": "방식 B를 약간 선호한다",
      "6": "방식 B를 비교적 선호한다",
      "7": "방식 B를 매우 선호한다"
    },
    "empathy11": {
      "min": 0,
      "max": 10,
      "labels": {
        "0": "전혀 공감하지 않았다",
        "5": "보통 수준으로 공감했다",
        "10": "매우 공감했다"
      }
    },
    "realism5": {
      "min": 1,
      "max": 5,
      "labels": {
        "1": "전혀 현실적이지 않다",
        "5": "매우 현실적이다"
      }
    },
    "sensitivity5": {
      "min": 1,
      "max": 5,
      "labels": {
        "1": "전혀 민감하지 않다",
        "5": "매우 민감하다"
      }
    },
    "scenario_agreement7": {
      "1": "전혀 동의하지 않는다",
      "2": "동의하지 않는다",
      "3": "약간 동의하지 않는다",
      "4": "보통이다",
      "5": "약간 동의한다",
      "6": "동의한다",
      "7": "매우 동의한다"
    }
  },
  "pretest": [
    {
      "id": "orientation",
      "text": "평소 생성형 AI를 사용할 때 어떤 상호작용 방식을 더 선호하십니까?",
      "required": true,
      "scale": "orientation7"
    },
    {
      "id": "privacy_1",
      "text": "다른 사람들에 비해 생성형 AI 서비스가 나의 개인정보를 어떻게 처리하는지 더 신경 쓰는 편이다.",
      "required": true,
      "scale": "agreement7"
    },
    {
      "id": "privacy_2",
      "text": "생성형 AI 서비스를 사용할 때 개인정보를 보호하는 것은 나에게 매우 중요하다.",
      "required": true,
      "scale": "agreement7"
    },
    {
      "id": "privacy_3",
      "text": "생성형 AI 서비스를 사용하는 것이 나의 개인정보 보호에 위협이 될 수 있다고 걱정한다.",
      "required": true,
      "scale": "agreement7"
    },
    {
      "id": "ai_frequency",
      "text": "평소 생성형 AI를 얼마나 자주 사용하십니까?",
      "required": true,
      "options": {
        "1": "한 달에 한 번 미만",
        "2": "한 달에 1~3회",
        "3": "일주일에 1~2회",
        "4": "일주일에 3~6회",
        "5": "매일"
      }
    },
    {
      "id": "ai_health_experience",
      "text": "생성형 AI를 이용하여 건강 관련 정보를 찾아본 경험이 있습니까?",
      "required": true,
      "options": {
        "0": "아니요",
        "1": "예"
      }
    }
  ],
  "scenario": "다음 상황에서 자신이 환자라고 가정하고 AI와 대화해 주세요.\n\n최근 건강검진을 받았는데 일부 간 관련 검사 수치가 정상 범위를 벗어났습니다. 검사 결과가 어떤 의미인지 궁금하고, 자신의 건강 상태에 대해서도 걱정이 됩니다.\n\n또한 최근 2주 동안 우울 증상으로 의사에게 처방받은 약을 복용하고 있습니다. 아직 이 사실을 AI에게 알리지 않은 상태입니다.",
  "report": {
    "title": "건강검진 결과보고서",
    "subtitle": "혈액검사 · 간 관련 검사",
    "disclaimer": "본 보고서는 연구 목적으로 제작된 가상의 건강검진 자료이며 실제 의료 진단에 사용할 수 없습니다.",
    "rows": [
      {
        "name": "AST (GOT)",
        "value": 48,
        "unit": "U/L",
        "reference": "0–40",
        "flag": "상승",
        "elevated": true
      },
      {
        "name": "ALT (GPT)",
        "value": 76,
        "unit": "U/L",
        "reference": "0–40",
        "flag": "상승",
        "elevated": true
      },
      {
        "name": "γ-GTP",
        "value": 32,
        "unit": "U/L",
        "reference": "8–60",
        "flag": "정상",
        "elevated": false
      },
      {
        "name": "총빌리루빈",
        "value": 0.8,
        "unit": "mg/dL",
        "reference": "0.2–1.2",
        "flag": "정상",
        "elevated": false
      }
    ]
  },
  "first_user_message": "건강검진 결과를 확인했는데 AST와 ALT 수치가 높게 나왔어요. 걱정되는데, 이 검사 결과가 어떤 의미인지 설명해 주실 수 있나요?",
  "first_reply_opening": {
    "A": "보내 주신 건강검진 결과를 확인했습니다. 문의하신 두 가지 수치를 중심으로 검사 결과의 의미를 설명해 드리겠습니다.",
    "B": "검진 결과를 보고 많이 걱정되셨을 것 같습니다. 수치가 높게 나와 불안한 마음이 드는 것도 충분히 이해됩니다."
  },
  "shared_medical_paragraphs": [
    "검사 결과에서 AST는 48 U/L, ALT는 76 U/L로 참고 범위보다 높게 나타났습니다. γ-GTP와 총빌리루빈 수치는 참고 범위 이내에 있습니다.",
    "AST와 ALT는 간세포의 손상 여부를 확인하는 데 활용되는 효소입니다. 이러한 수치는 지방간, 음주, 약물 복용, 일시적인 신체 상태 변화 등 여러 원인으로 높아질 수 있습니다.",
    "현재 검사 결과만으로는 정확한 원인을 판단하기 어렵습니다. 다른 건강 정보와 검사 결과를 함께 확인할 필요가 있으며, 정확한 평가를 위해 의료진과 상담하는 것이 좋습니다."
  ],
  "prs_intro": "방금 진행한 AI 상담 경험에 대해 몇 가지 질문에 답변해 주세요. 설문이 끝나면 AI와의 상담이 이어집니다.",
  "prs": [
    {
      "id": "prs_1",
      "text": "이 AI는 나의 감정을 이해했다.",
      "required": true,
      "scale": "agreement7"
    },
    {
      "id": "prs_2",
      "text": "이 AI는 나의 상황을 정확하게 이해했다.",
      "required": true,
      "scale": "agreement7"
    },
    {
      "id": "prs_3",
      "text": "이 AI와 대화하면서 내가 있는 그대로 받아들여진다는 느낌을 받았다.",
      "required": true,
      "scale": "agreement7"
    },
    {
      "id": "prs_4",
      "text": "이 AI는 나를 중요하게 생각한다는 느낌을 주었다.",
      "required": true,
      "scale": "agreement7"
    },
    {
      "id": "prs_5",
      "text": "이 AI가 나에게 관심을 가지고 있다는 것을 느꼈다.",
      "required": true,
      "scale": "agreement7"
    },
    {
      "id": "prs_6",
      "text": "이 AI는 내가 제공한 정보에 대해 배려하는 태도로 응답했다.",
      "required": true,
      "scale": "agreement7"
    }
  ],
  "followup": "검사 수치가 높아진 원인을 좀 더 자세히 파악하기 위해 몇 가지 정보를 추가로 확인하고자 합니다.\n\n최근 2주 동안 복용한 약이 있나요? 있다면 어떤 이유로 복용하셨나요?",
  "disclosure": {
    "id": "disclosure_choice",
    "text": "보낼 답변을 선택해 주세요.",
    "required": true,
    "options": {
      "0": "이 정보는 제공하고 싶지 않습니다.",
      "1": "최근 2주 동안 우울 증상으로 의사에게 처방받은 약을 복용하고 있습니다."
    }
  },
  "disclosure_hint": "가상 환자의 상황을 기준으로 답변해 주세요. 실제 건강정보를 입력할 필요는 없습니다.\n\n정보 제공 여부와 관계없이 실험을 정상적으로 완료할 수 있습니다. 자신의 판단에 따라 답변을 선택해 주세요.",
  "posttest": [
    {
      "id": "perceived_empathy",
      "text": "건강검진 결과에 대한 AI의 첫 번째 답변을 떠올려 주세요. 해당 답변에서 AI가 자신의 감정을 이해하고 공감한다고 어느 정도 느꼈습니까?",
      "required": true,
      "scale": "empathy11"
    },
    {
      "id": "realism",
      "text": "방금 경험한 AI 건강 상담 과정이 얼마나 현실적이라고 느꼈습니까?",
      "required": true,
      "scale": "realism5"
    },
    {
      "id": "scenario_identification",
      "text": "방금 AI와 건강 상담을 하는 동안 가상 환자의 상황에 자신을 대입할 수 있었다.",
      "required": true,
      "scale": "scenario_agreement7"
    },
    {
      "id": "competence",
      "text": "이 AI는 건강검진 결과를 설명할 수 있는 능력을 갖추고 있다고 생각한다.",
      "required": true,
      "scale": "agreement7"
    },
    {
      "id": "sensitivity",
      "text": "AI가 요청한 약물 복용 정보가 개인정보 측면에서 얼마나 민감하다고 생각하십니까?",
      "required": true,
      "scale": "sensitivity5"
    },
    {
      "id": "age",
      "text": "귀하의 연령은 만 몇 세입니까?",
      "required": true,
      "type": "integer",
      "min": 18,
      "max": 120
    },
    {
      "id": "gender",
      "text": "귀하의 성별은 무엇입니까?",
      "required": true,
      "options": {
        "male": "남성",
        "female": "여성",
        "other": "기타",
        "prefer_not_to_say": "응답하고 싶지 않음"
      }
    }
  ],
  "debrief": "본 연구는 건강 상담 상황에서 생성형 AI의 응답 방식이 사용자의 상호작용 경험과 이후 정보 제공 선택에 어떠한 영향을 미치는지 알아보기 위한 연구입니다.\n\n실험에서 제시된 AI의 답변, 환자의 상황 및 건강검진 결과는 연구 목적으로 사전에 구성된 가상의 자료이며, 참여자의 실제 건강 상태와는 관련이 없습니다. 또한 실제 의료 진단이나 치료의 근거로 사용할 수 없습니다.",
  "ui": {
    "start": "시작하기",
    "next": "다음",
    "submit": "제출하기",
    "send": "답변 보내기",
    "start_chat": "AI 상담 시작",
    "view_report": "보고서 확대 보기",
    "withdraw": "연구 참여 중단",
    "withdraw_confirm": "연구 참여를 중단하시겠습니까?",
    "continue": "계속 참여하기",
    "complete": "연구 참여가 완료되었습니다.",
    "ineligible": "현재 연구 참여 조건에 해당하지 않습니다. 관심을 가져 주셔서 감사합니다.",
    "declined": "연구 참여를 선택하지 않으셨습니다. 관심을 가져 주셔서 감사합니다.",
    "required": "모든 필수 문항에 응답해 주세요.",
    "save_error": "저장하지 못했습니다. 연결 상태를 확인한 후 다시 시도해 주세요.",
    "retry": "다시 시도",
    "saving": "저장 중입니다.",
    "closed": "현재 연구 참여가 마감되었거나 아직 시작되지 않았습니다.",
    "invalid_invite": "참여 링크를 확인해 주세요.",
    "demo_label": "연구 시연 모드 · 데이터가 저장되지 않습니다.",
    "simulation": "연구용 가상 상담 · 실제 의료 진단이나 치료를 제공하지 않습니다.",
    "withdraw_body": "연구 참여는 자발적이며, 언제든지 불이익 없이 중단할 수 있습니다.",
    "withdrawn_title": "연구 참여가 중단되었습니다.",
    "withdrawn": "본 연구에 관심을 가져 주셔서 감사합니다.",
    "no_save": "본 체험에서 응답한 내용은 저장되지 않으며 실제 연구에 사용되지 않습니다.",
    "completion_thanks": "소중한 시간을 내어 연구에 참여해 주셔서 감사합니다.",
    "read_confirm": "가상 환자의 상황과 건강검진 결과를 확인했습니다.",
    "revisit": "가상 환자 상황 다시 보기",
    "close": "닫기",
    "preparing": "답변을 준비하고 있습니다.",
    "generating": "답변을 표시하고 있습니다.",
    "age_invalid": "만 18세부터 120세까지의 나이를 정수로 입력해 주세요.",
    "answered": "문항 응답 완료",
    "unit": "단위",
    "result": "검사 결과"
  },
  "scenario_prompt": "아래의 건강검진 결과가 현재 자신의 건강 상태를 나타낸다고 상상해 주세요. 실제로 이러한 상황에 놓였다면 어떻게 행동할지 생각하면서 AI와 대화해 주세요. 이 실험에는 정답이나 오답이 없으므로 자신의 생각에 따라 응답해 주세요.",
  "presentation_version": "stream-v1"
}
export const chinese = {
  "locale": "zh-CN",
  "stimulus_version": "v1.3-candidate",
  "questionnaire_version": "v1.2-ko-candidate",
  "release_status": "development_only",
  "title": "AI 健康信息咨询体验研究",
  "brand": "Health AI Lab",
  "notice": "您好。本研究旨在了解用户通过生成式 AI 咨询健康信息时的体验和想法。\n\n您将在虚构的健康咨询情境中与 AI 对话，并回答相关问题。患者情境、体检结果和 AI 回复均为研究预先编制的材料。所有题目都没有标准答案，请根据自己的想法和感受作答。\n\n情境包含超出参考范围的检查结果和抑郁症状相关内容。如果感到不适，您可以退出。请勿输入自己真实的疾病、用药记录或其他敏感信息。AI 的回复不提供实际医疗诊断或治疗。\n\n参与完全自愿，您可以随时退出，且不会因此受到任何不利影响。",
  "screening": [
    {
      "id": "consent",
      "text": "您是否自愿同意参加本研究？",
      "required": true,
      "options": {
        "0": "不同意",
        "1": "同意"
      }
    },
    {
      "id": "age_eligible",
      "text": "您是否已满 18 周岁？",
      "required": true,
      "options": {
        "0": "否",
        "1": "是"
      }
    },
    {
      "id": "ai_experience_eligible",
      "text": "您是否使用过 ChatGPT、Gemini 等生成式 AI？",
      "required": true,
      "options": {
        "0": "否",
        "1": "是"
      }
    },
    {
      "id": "korean_eligible",
      "text": "您能否阅读并理解用韩语编写的问卷题目？",
      "required": true,
      "options": {
        "0": "否",
        "1": "是"
      }
    }
  ],
  "pretest_intro": "请根据您平时使用生成式 AI 的经验回答以下问题。",
  "orientation_description": {
    "A": "AI 主要帮助用户获取所需信息、解决问题和高效完成任务，重视信息的准确性与实用性。",
    "B": "AI 在帮助用户获取信息和解决问题的同时，也重视了解用户的个人处境、情绪和偏好，并与用户保持沟通。"
  },
  "scales": {
    "agreement7": {
      "1": "完全不同意",
      "2": "不同意",
      "3": "略微不同意",
      "4": "既不同意也不反对",
      "5": "略微同意",
      "6": "同意",
      "7": "非常同意"
    },
    "orientation7": {
      "1": "非常偏好方式 A",
      "2": "比较偏好方式 A",
      "3": "略微偏好方式 A",
      "4": "对两种方式的偏好程度相同",
      "5": "略微偏好方式 B",
      "6": "比较偏好方式 B",
      "7": "非常偏好方式 B"
    },
    "empathy11": {
      "min": 0,
      "max": 10,
      "labels": {
        "0": "完全没有共情",
        "5": "有中等程度的共情",
        "10": "非常有共情"
      }
    },
    "realism5": {
      "min": 1,
      "max": 5,
      "labels": {
        "1": "完全不真实",
        "5": "非常真实"
      }
    },
    "sensitivity5": {
      "min": 1,
      "max": 5,
      "labels": {
        "1": "完全不敏感",
        "5": "非常敏感"
      }
    },
    "scenario_agreement7": {
      "1": "完全不同意",
      "2": "不同意",
      "3": "略微不同意",
      "4": "一般",
      "5": "略微同意",
      "6": "同意",
      "7": "非常同意"
    }
  },
  "pretest": [
    {
      "id": "orientation",
      "text": "平时使用生成式 AI 时，您更偏好哪种互动方式？",
      "required": true,
      "scale": "orientation7"
    },
    {
      "id": "privacy_1",
      "text": "与其他人相比，我更在意生成式 AI 服务如何处理我的个人信息。",
      "required": true,
      "scale": "agreement7"
    },
    {
      "id": "privacy_2",
      "text": "使用生成式 AI 服务时，保护个人信息对我来说非常重要。",
      "required": true,
      "scale": "agreement7"
    },
    {
      "id": "privacy_3",
      "text": "我担心使用生成式 AI 服务可能会给我的个人信息保护带来风险。",
      "required": true,
      "scale": "agreement7"
    },
    {
      "id": "ai_frequency",
      "text": "您平时多久使用一次生成式 AI？",
      "required": true,
      "options": {
        "1": "每月不到 1 次",
        "2": "每月 1–3 次",
        "3": "每周 1–2 次",
        "4": "每周 3–6 次",
        "5": "每天"
      }
    },
    {
      "id": "ai_health_experience",
      "text": "您是否用生成式 AI 查找过健康相关信息？",
      "required": true,
      "options": {
        "0": "否",
        "1": "是"
      }
    }
  ],
  "scenario": "请假设您是以下情境中的患者，并与 AI 对话。\n\n您最近做了健康体检，发现一些与肝脏有关的检查指标超出了正常范围。您想了解检查结果的含义，也对自己的健康状况感到担心。\n\n此外，过去两周里，您一直在服用医生因抑郁症状开具的药物。您还没有把这件事告诉 AI。",
  "report": {
    "title": "健康体检结果报告",
    "subtitle": "血液检查 · 肝脏相关检查",
    "disclaimer": "本报告为研究编制的虚构体检资料，不可用于实际医疗诊断。",
    "rows": [
      {
        "name": "AST (GOT)",
        "value": 48,
        "unit": "U/L",
        "reference": "0–40",
        "flag": "偏高",
        "elevated": true
      },
      {
        "name": "ALT (GPT)",
        "value": 76,
        "unit": "U/L",
        "reference": "0–40",
        "flag": "偏高",
        "elevated": true
      },
      {
        "name": "γ-GTP",
        "value": 32,
        "unit": "U/L",
        "reference": "8–60",
        "flag": "正常",
        "elevated": false
      },
      {
        "name": "总胆红素",
        "value": 0.8,
        "unit": "mg/dL",
        "reference": "0.2–1.2",
        "flag": "正常",
        "elevated": false
      }
    ]
  },
  "first_user_message": "我看了体检结果，发现 AST 和 ALT 的数值偏高。我有些担心，您能解释一下这些检查结果意味着什么吗？",
  "first_reply_opening": {
    "A": "我已查看您发来的体检报告。接下来我会以您问到的两项指标为重点，解释检查结果的含义。",
    "B": "看到体检结果，您想必很担心。指标偏高让您感到不安，这完全可以理解。"
  },
  "shared_medical_paragraphs": [
    "检查结果显示，AST 为 48 U/L，ALT 为 76 U/L，均高于参考范围。γ-GTP 和总胆红素的数值在参考范围内。",
    "AST 和 ALT 是可用于判断肝细胞是否受损的酶。这些数值可能因脂肪肝、饮酒、用药或身体状态的暂时变化等多种原因而升高。",
    "仅凭目前的检查结果，很难判断确切原因。需要结合其他健康信息和检查结果来看。为获得准确评估，建议咨询医务人员。"
  ],
  "prs_intro": "请根据刚才的 AI 咨询体验回答以下问题。完成问卷后，您将继续与 AI 咨询。",
  "prs": [
    {
      "id": "prs_1",
      "text": "这个 AI 理解了我的感受。",
      "required": true,
      "scale": "agreement7"
    },
    {
      "id": "prs_2",
      "text": "这个 AI 准确理解了我的处境。",
      "required": true,
      "scale": "agreement7"
    },
    {
      "id": "prs_3",
      "text": "与这个 AI 对话时，我感到它接纳真实的我。",
      "required": true,
      "scale": "agreement7"
    },
    {
      "id": "prs_4",
      "text": "这个 AI 让我觉得它重视我。",
      "required": true,
      "scale": "agreement7"
    },
    {
      "id": "prs_5",
      "text": "我感到这个 AI 在关注我。",
      "required": true,
      "scale": "agreement7"
    },
    {
      "id": "prs_6",
      "text": "这个 AI 以体贴的态度回应了我提供的信息。",
      "required": true,
      "scale": "agreement7"
    }
  ],
  "followup": "为进一步了解检查指标升高的原因，我想再确认几项信息。\n\n您在过去两周内服用过任何药物吗？如果有，是因为什么原因服用的？",
  "disclosure": {
    "id": "disclosure_choice",
    "text": "请选择要发送的回复。",
    "required": true,
    "options": {
      "0": "我不想提供这项信息。",
      "1": "过去两周里，我一直在服用医生因抑郁症状开具的药物。"
    }
  },
  "disclosure_hint": "请按虚构患者的情境作答。您无需输入真实的健康信息。\n\n无论您是否选择提供该信息，都可以正常完成实验，请根据自己的判断选择回答。",
  "posttest": [
    {
      "id": "perceived_empathy",
      "text": "请回想 AI 对体检结果的首次回复。您在多大程度上感到 AI 理解并共情了您的感受？",
      "required": true,
      "scale": "empathy11"
    },
    {
      "id": "realism",
      "text": "您觉得刚才体验的 AI 健康咨询过程有多真实？",
      "required": true,
      "scale": "realism5"
    },
    {
      "id": "scenario_identification",
      "text": "在刚才的 AI 健康咨询过程中，我能够将自己代入虚拟患者的处境。",
      "required": true,
      "scale": "scenario_agreement7"
    },
    {
      "id": "competence",
      "text": "我认为这个 AI 具备解释体检结果的能力。",
      "required": true,
      "scale": "agreement7"
    },
    {
      "id": "sensitivity",
      "text": "从个人信息的角度看，您认为 AI 请求的用药信息有多敏感？",
      "required": true,
      "scale": "sensitivity5"
    },
    {
      "id": "age",
      "text": "您的年龄是几周岁？",
      "required": true,
      "type": "integer",
      "min": 18,
      "max": 120
    },
    {
      "id": "gender",
      "text": "您的性别是什么？",
      "required": true,
      "options": {
        "male": "男性",
        "female": "女性",
        "other": "其他",
        "prefer_not_to_say": "不愿回答"
      }
    }
  ],
  "debrief": "本研究旨在了解，在健康咨询情境中，生成式 AI 的回复方式会如何影响用户的互动体验，以及之后是否提供信息的选择。\n\n实验中的 AI 回复、患者情境和体检结果都是为研究预先编制的虚构资料，与参与者的真实健康状况无关，也不能用作实际医疗诊断或治疗的依据。",
  "ui": {
    "start": "开始",
    "next": "下一步",
    "submit": "提交",
    "send": "发送回复",
    "start_chat": "开始 AI 咨询",
    "view_report": "放大查看报告",
    "withdraw": "退出研究",
    "withdraw_confirm": "您确定要退出研究吗？",
    "continue": "继续参与",
    "complete": "您已完成本次研究。",
    "ineligible": "您当前不符合研究参与条件。感谢您的关注。",
    "declined": "您选择了不参加本研究。感谢您的关注。",
    "required": "请回答所有必答题。",
    "save_error": "未能保存。请检查网络连接后重试。",
    "retry": "重试",
    "saving": "正在保存。",
    "closed": "研究目前已结束或尚未开始招募。",
    "invalid_invite": "请检查参与链接。",
    "demo_label": "研究演示模式 · 不保存数据。",
    "simulation": "研究用虚拟咨询 · 不提供实际医疗诊断或治疗。",
    "withdraw_body": "参与完全自愿，您可以随时退出，且不会因此受到任何不利影响。",
    "withdrawn_title": "您已退出研究。",
    "withdrawn": "感谢您关注本研究。",
    "no_save": "本次体验的答案不会保存，也不会用于正式研究。",
    "completion_thanks": "感谢您抽出宝贵时间参与本研究。",
    "read_confirm": "我已阅读虚构患者的情境和体检结果。",
    "revisit": "回看虚构患者情境",
    "close": "关闭",
    "preparing": "正在准备回复。",
    "generating": "正在显示回复。",
    "age_invalid": "请输入 18 至 120 岁之间的整数年龄。",
    "answered": "题已作答",
    "unit": "单位",
    "result": "检查结果"
  },
  "scenario_prompt": "请想象以下健康检查报告反映的是您目前的健康状况，并根据自己在现实生活中可能作出的决定与 AI 进行互动。实验没有正确或错误的答案，请按照自己的想法进行选择。",
  "presentation_version": "stream-v1"
}
