import { Question } from '../types/game';

export const questions: Question[] = [
  // ─── FLOOR 1: 入門 (Beginner) ───────────────────────────────────────────────

  {
    id: 1,
    floor: 1,
    correctIndex: 1,
    ja: {
      question: 'LLM（大規模言語モデル）に対して送る指示や質問のテキストを何と呼ぶ？',
      options: ['トークン', 'プロンプト', 'パラメータ', 'ウェイト'],
      explanation: 'AIへの指示・質問テキストは「プロンプト」と呼ばれます。プロンプトエンジニアリングはこれを最適化する技術です。',
    },
    en: {
      question: 'What do you call the text of instructions or questions sent to an LLM?',
      options: ['Token', 'Prompt', 'Parameter', 'Weight'],
      explanation: 'The instruction or question text sent to an AI is called a "prompt". Prompt engineering is the art of optimizing these.',
    },
  },
  {
    id: 2,
    floor: 1,
    correctIndex: 0,
    ja: {
      question: '例示なしでLLMにタスクをこなさせる手法を何と呼ぶ？',
      options: ['ゼロショットプロンプティング', 'ワンショットプロンプティング', 'フューショットプロンプティング', 'チェーン・オブ・ソートプロンプティング'],
      explanation: 'ゼロショット（Zero-shot）は例なしでそのまま指示する手法です。Few-shotは複数の例を提示してから本番の質問をします。',
    },
    en: {
      question: 'What is the technique of giving an LLM a task with NO examples called?',
      options: ['Zero-shot prompting', 'One-shot prompting', 'Few-shot prompting', 'Chain-of-thought prompting'],
      explanation: 'Zero-shot prompting means giving the model a task without any examples. Few-shot provides a few examples before the real question.',
    },
  },
  {
    id: 3,
    floor: 1,
    correctIndex: 2,
    ja: {
      question: 'LLMの出力のランダム性を制御するパラメータは？（0に近いほど決定的、高いほど多様）',
      options: ['トップP', 'コンテキスト長', 'temperature（温度）', 'ストップシーケンス'],
      explanation: 'temperature（温度）パラメータが出力のランダム性を制御します。0に近いと毎回ほぼ同じ回答、高いと創造的・多様な回答になります。',
    },
    en: {
      question: 'Which parameter controls the randomness of LLM output? (near 0 = deterministic, high = diverse)',
      options: ['Top-P', 'Context length', 'Temperature', 'Stop sequence'],
      explanation: 'The "temperature" parameter controls output randomness. Near 0 gives nearly identical answers each time; higher values produce more creative, varied responses.',
    },
  },
  {
    id: 4,
    floor: 1,
    correctIndex: 3,
    ja: {
      question: 'AIに思考のステップを書き出させてから答えを出すプロンプト手法は？',
      options: ['RAG', 'Few-shot', 'System prompt', 'Chain-of-Thought（CoT）'],
      explanation: 'Chain-of-Thought（CoT）は「ステップごとに考えてください」などと促し、推論の過程を出力させてから最終回答を得る手法です。精度が向上します。',
    },
    en: {
      question: 'Which prompting technique asks the AI to write out reasoning steps before giving an answer?',
      options: ['RAG', 'Few-shot', 'System prompt', 'Chain-of-Thought (CoT)'],
      explanation: 'Chain-of-Thought (CoT) prompts the model to "think step by step," producing reasoning before the final answer, which improves accuracy on complex tasks.',
    },
  },
  {
    id: 5,
    floor: 1,
    correctIndex: 1,
    ja: {
      question: 'チャットAIでユーザーの見えない場所に設定される、AIの役割や制約を定義するメッセージは？',
      options: ['ユーザープロンプト', 'システムプロンプト', 'アシスタントメッセージ', 'ファインチューニング'],
      explanation: 'システムプロンプトはユーザーには見えない場所に設定され、AIの役割・制約・出力スタイルを指示します。多くのAIサービスで利用されています。',
    },
    en: {
      question: 'What is the hidden message that defines the AI\'s role and constraints in a chat application?',
      options: ['User prompt', 'System prompt', 'Assistant message', 'Fine-tuning'],
      explanation: 'The system prompt is set behind the scenes to define the AI\'s persona, constraints, and output style. It\'s widely used in AI-powered chat services.',
    },
  },
  {
    id: 6,
    floor: 1,
    correctIndex: 0,
    ja: {
      question: 'LLMが一度に処理できる最大テキスト量を何と呼ぶ？',
      options: ['コンテキストウィンドウ', 'ハイパーパラメータ', 'トレーニングデータ', 'エンベディング'],
      explanation: 'コンテキストウィンドウはLLMが一度に保持・参照できるテキストの最大長です。これを超えた情報はモデルが参照できなくなります。',
    },
    en: {
      question: 'What is the maximum amount of text an LLM can process in a single interaction called?',
      options: ['Context window', 'Hyperparameter', 'Training data', 'Embedding'],
      explanation: 'The context window is the maximum text length an LLM can hold and reference at once. Information beyond this limit is not accessible to the model.',
    },
  },
  {
    id: 7,
    floor: 1,
    correctIndex: 2,
    ja: {
      question: 'AIが事実と異なる内容をもっともらしく生成してしまう現象を何と呼ぶ？',
      options: ['バイアス', 'オーバーフィット', 'ハルシネーション', 'プロンプトインジェクション'],
      explanation: 'ハルシネーション（幻覚）はAIが事実に反する内容を自信ありげに生成してしまう現象です。生成AIを使う上で最も注意すべき問題の一つです。',
    },
    en: {
      question: 'What is the phenomenon where an AI generates plausible-sounding but factually incorrect content?',
      options: ['Bias', 'Overfitting', 'Hallucination', 'Prompt injection'],
      explanation: 'Hallucination is when an AI confidently generates content that is factually wrong. It\'s one of the most important issues to be aware of when using generative AI.',
    },
  },
  {
    id: 8,
    floor: 1,
    correctIndex: 3,
    ja: {
      question: 'プロンプトに複数の例（入力と望ましい出力のペア）を含めてAIに学習させる手法は？',
      options: ['ゼロショット', 'CoT', 'RAG', 'フューショット（Few-shot）'],
      explanation: 'Few-shot prompting（フューショット）では、いくつかの「例」をプロンプトに含めることで、AIが望ましい回答形式や内容を理解しやすくなります。',
    },
    en: {
      question: 'Which technique includes multiple input-output example pairs in the prompt to guide the AI?',
      options: ['Zero-shot', 'CoT', 'RAG', 'Few-shot'],
      explanation: 'Few-shot prompting includes several examples in the prompt, helping the AI understand the desired output format and content.',
    },
  },
  {
    id: 9,
    floor: 1,
    correctIndex: 1,
    ja: {
      question: 'テキストをAIが扱いやすい数値ベクトルに変換したものを何と呼ぶ？',
      options: ['ファインチューニング', 'エンベディング（Embedding）', 'シードプロンプト', 'スキャフォールディング'],
      explanation: 'エンベディング（埋め込み）はテキストを数値ベクトルに変換したものです。意味が近いテキスト同士は空間的にも近くなり、検索や比較に活用されます。',
    },
    en: {
      question: 'What is text converted into a numerical vector that AI can work with called?',
      options: ['Fine-tuning', 'Embedding', 'Seed prompt', 'Scaffolding'],
      explanation: 'An embedding converts text into a numerical vector. Texts with similar meaning are placed close together in vector space, enabling efficient search and comparison.',
    },
  },
  {
    id: 10,
    floor: 1,
    correctIndex: 0,
    ja: {
      question: 'ユーザーが悪意あるプロンプトを入力してAIのシステムプロンプトを無効化させる攻撃手法は？',
      options: ['プロンプトインジェクション', 'データポイズニング', 'アドバーサリアル攻撃', 'モデルインバージョン'],
      explanation: 'プロンプトインジェクションは悪意あるプロンプトでAIのシステム指示を上書き・無効化する攻撃です。AIアプリ開発では重要なセキュリティ考慮事項です。',
    },
    en: {
      question: 'What is the attack where a malicious prompt overrides an AI\'s system instructions?',
      options: ['Prompt injection', 'Data poisoning', 'Adversarial attack', 'Model inversion'],
      explanation: 'Prompt injection is an attack where malicious input overrides an AI\'s system instructions. It\'s a key security concern in AI application development.',
    },
  },

  // ─── FLOOR 2: 中級 (Intermediate) ───────────────────────────────────────────

  {
    id: 11,
    floor: 2,
    correctIndex: 2,
    ja: {
      question: 'LLMの知識不足をカバーするため、外部の文書検索結果をプロンプトに追加して回答精度を高める手法は？',
      options: ['ファインチューニング', 'CoT', 'RAG（検索拡張生成）', 'RLHF'],
      explanation: 'RAG（Retrieval-Augmented Generation）は検索エンジンで関連文書を取得し、それをプロンプトに含めてLLMに回答させる手法です。最新情報にも対応できます。',
    },
    en: {
      question: 'Which technique retrieves relevant documents from an external source and adds them to the prompt to improve accuracy?',
      options: ['Fine-tuning', 'CoT', 'RAG (Retrieval-Augmented Generation)', 'RLHF'],
      explanation: 'RAG (Retrieval-Augmented Generation) fetches relevant documents via search and includes them in the prompt, enabling up-to-date and grounded responses.',
    },
  },
  {
    id: 12,
    floor: 2,
    correctIndex: 0,
    ja: {
      question: 'AIエージェントの「計画・行動・観察」のループを繰り返すフレームワークを何と呼ぶ？',
      options: ['ReAct（Reason + Act）', 'RLHF', 'LoRA', 'PEFT'],
      explanation: 'ReActは「Reasoning（推論）+ Acting（行動）」の略で、思考・行動・観察のサイクルをループさせてエージェントが複雑なタスクを解決するフレームワークです。',
    },
    en: {
      question: 'What is the agent framework that loops through "reason, act, observe" cycles called?',
      options: ['ReAct (Reason + Act)', 'RLHF', 'LoRA', 'PEFT'],
      explanation: 'ReAct (Reasoning + Acting) is a framework where an agent iterates through thought, action, and observation cycles to tackle complex tasks.',
    },
  },
  {
    id: 13,
    floor: 2,
    correctIndex: 3,
    ja: {
      question: 'AIエージェントがAPI呼び出しや検索などの外部機能を実行できるようにする仕組みは？',
      options: ['ファインチューニング', 'システムプロンプト', 'RAG', 'ツール使用（Function Calling）'],
      explanation: 'Function Calling（ツール使用）によりLLMは外部APIの呼び出し、検索、コード実行などを行えます。これがAIエージェントの基盤技術です。',
    },
    en: {
      question: 'What mechanism allows an AI agent to call external APIs, perform searches, and execute functions?',
      options: ['Fine-tuning', 'System prompt', 'RAG', 'Tool use (Function Calling)'],
      explanation: 'Function Calling (tool use) enables LLMs to call external APIs, run searches, and execute code. This is the foundational technology for AI agents.',
    },
  },
  {
    id: 14,
    floor: 2,
    correctIndex: 1,
    ja: {
      question: 'AIエージェントが長期的な目標に向けて、自律的にタスクを分解・計画・実行する能力を何と呼ぶ？',
      options: ['ファインチューニング', 'エージェンシー', 'ハルシネーション', 'コンテキスト圧縮'],
      explanation: 'エージェンシーとはAIが自律的に目標を設定・分解し、複数ステップの行動を計画・実行する能力です。現代のAIエージェント設計の核心です。',
    },
    en: {
      question: 'What is the ability of an AI agent to autonomously decompose, plan, and execute tasks toward a long-term goal called?',
      options: ['Fine-tuning', 'Agency', 'Hallucination', 'Context compression'],
      explanation: 'Agency refers to an AI\'s ability to autonomously set, decompose, and pursue goals through multi-step planning and action — the core of modern AI agent design.',
    },
  },
  {
    id: 15,
    floor: 2,
    correctIndex: 2,
    ja: {
      question: 'AIエージェントが行動を起こす前に自己の思考や計画を明示的に記述する手法は？',
      options: ['RAG', 'Few-shot', 'スクラッチパッド（Scratchpad）', 'LoRA'],
      explanation: 'スクラッチパッドは行動前にエージェントが思考を書き出す領域です。計画の可視化・デバッグに役立ち、CoTの拡張版とも言えます。',
    },
    en: {
      question: 'What technique has an AI agent explicitly write out its thoughts and plans before taking action?',
      options: ['RAG', 'Few-shot', 'Scratchpad', 'LoRA'],
      explanation: 'A scratchpad is a space for an agent to write out its thinking before acting. It\'s useful for plan visibility and debugging, and can be seen as an extension of CoT.',
    },
  },
  {
    id: 16,
    floor: 2,
    correctIndex: 0,
    ja: {
      question: '大量の会話履歴を要約してコンテキストウィンドウ内に収める手法は？',
      options: ['コンテキスト圧縮', 'ファインチューニング', 'プロンプトインジェクション', 'トークナイゼーション'],
      explanation: 'コンテキスト圧縮は長い会話を要約や重要部分の抽出でコンパクトにする手法です。コンテキストウィンドウの制限を超える長期対話を可能にします。',
    },
    en: {
      question: 'What technique compresses long conversation histories to fit within the context window?',
      options: ['Context compression', 'Fine-tuning', 'Prompt injection', 'Tokenization'],
      explanation: 'Context compression summarizes or extracts key parts of long conversations to stay within the context window limit, enabling long-running agent interactions.',
    },
  },
  {
    id: 17,
    floor: 2,
    correctIndex: 3,
    ja: {
      question: 'エージェントが自分の行動の結果を観察して次の行動を決める情報フィードバックを何と呼ぶ？',
      options: ['システムプロンプト', 'エンベディング', 'RAG', '観察（Observation）'],
      explanation: 'ReActフレームワークでは「思考→行動→観察」のサイクルを回します。Observationはツール実行の結果などフィードバックを受け取る段階です。',
    },
    en: {
      question: 'In an agent loop, what is the information feedback an agent receives after taking an action called?',
      options: ['System prompt', 'Embedding', 'RAG', 'Observation'],
      explanation: 'In the ReAct framework the cycle is Thought → Action → Observation. The Observation is the feedback (e.g. tool results) the agent receives after each action.',
    },
  },
  {
    id: 18,
    floor: 2,
    correctIndex: 1,
    ja: {
      question: '人間のフィードバック（好き嫌い評価）でAIの回答を改善する学習手法は？',
      options: ['LoRA', 'RLHF（人間フィードバックによる強化学習）', 'RAG', 'CoT'],
      explanation: 'RLHF（Reinforcement Learning from Human Feedback）は人間の評価データを使ってAIの回答を人間の好みに近づける学習手法で、ChatGPTなどに採用されています。',
    },
    en: {
      question: 'What training method improves AI responses using human preference ratings (thumbs up/down)?',
      options: ['LoRA', 'RLHF (Reinforcement Learning from Human Feedback)', 'RAG', 'CoT'],
      explanation: 'RLHF uses human preference data to align AI responses with human values, and is used in models like ChatGPT.',
    },
  },
  {
    id: 19,
    floor: 2,
    correctIndex: 0,
    ja: {
      question: 'プロンプトの先頭に「あなたは○○の専門家です」と役割を設定する手法を何と呼ぶ？',
      options: ['ロールプロンプティング', 'ゼロショット', 'CoT', 'トークンバジェット'],
      explanation: 'ロールプロンプティング（ペルソナ設定）はAIに特定の役割を与えることで、その立場らしい回答を引き出す手法です。専門性の高い回答が得やすくなります。',
    },
    en: {
      question: 'What is the technique of starting a prompt with "You are an expert in X..." to set a persona?',
      options: ['Role prompting', 'Zero-shot', 'CoT', 'Token budget'],
      explanation: 'Role prompting (persona prompting) assigns the AI a specific role or persona, encouraging it to respond with domain expertise and a consistent style.',
    },
  },
  {
    id: 20,
    floor: 2,
    correctIndex: 2,
    ja: {
      question: 'エージェントが複雑なタスクを小さなサブタスクに分割して順番に解決する戦略は？',
      options: ['RAG', 'RLHF', 'タスク分解（Task Decomposition）', 'Few-shot'],
      explanation: 'タスク分解は複雑な目標を達成可能な小タスクに分割し、順番・並行して処理する戦略です。大規模なエージェントシステムで広く使われます。',
    },
    en: {
      question: 'What is the strategy of breaking a complex task into smaller sub-tasks and solving them in order?',
      options: ['RAG', 'RLHF', 'Task decomposition', 'Few-shot'],
      explanation: 'Task decomposition splits a complex goal into achievable sub-tasks to be processed sequentially or in parallel. It\'s widely used in large-scale agent systems.',
    },
  },

  // ─── FLOOR 3: 上級 (Advanced) ────────────────────────────────────────────────

  {
    id: 21,
    floor: 3,
    correctIndex: 1,
    ja: {
      question: 'MCP（Model Context Protocol）とは何を標準化するプロトコル？',
      options: ['モデルのトレーニング手法', 'AIモデルと外部ツール/データソースの接続方法', 'トークンの圧縮アルゴリズム', 'マルチモーダルの画像処理'],
      explanation: 'MCPはAnthropic社が提唱したオープン規格で、LLMが外部ツールやデータソース（ファイル・DB・APIなど）に安全・標準的に接続するためのプロトコルです。',
    },
    en: {
      question: 'What does MCP (Model Context Protocol) standardize?',
      options: ['Model training methods', 'How AI models connect to external tools and data sources', 'Token compression algorithms', 'Multimodal image processing'],
      explanation: 'MCP is an open standard proposed by Anthropic that allows LLMs to connect safely and consistently to external tools and data sources (files, databases, APIs, etc.).',
    },
  },
  {
    id: 22,
    floor: 3,
    correctIndex: 0,
    ja: {
      question: 'MCP アーキテクチャにおいて、AIモデル側からの要求を受け付ける役割を担うのは？',
      options: ['MCPサーバー', 'MCPクライアント', 'MCPルーター', 'MCPコントローラー'],
      explanation: 'MCPサーバーはファイルシステム・API・DBなどのリソースへのアクセスを提供します。AIモデル（クライアント）からの要求に応じてツールを実行します。',
    },
    en: {
      question: 'In MCP architecture, what is the component that receives requests from the AI model side?',
      options: ['MCP Server', 'MCP Client', 'MCP Router', 'MCP Controller'],
      explanation: 'The MCP Server provides access to resources such as filesystems, APIs, and databases. It executes tools in response to requests from the AI model (client).',
    },
  },
  {
    id: 23,
    floor: 3,
    correctIndex: 3,
    ja: {
      question: 'MCPでAIが利用できる機能（外部実行可能な関数）を何と呼ぶ？',
      options: ['リソース', 'サンプリング', 'プロンプトテンプレート', 'ツール（Tools）'],
      explanation: 'MCPにおけるツールは、AIが呼び出せる実行可能な関数です。検索・ファイル操作・コード実行などを抽象化し、標準的なインタフェースで提供します。',
    },
    en: {
      question: 'In MCP, what are the executable functions that an AI can call called?',
      options: ['Resources', 'Sampling', 'Prompt templates', 'Tools'],
      explanation: 'Tools in MCP are executable functions the AI can invoke, abstracting actions like search, file operations, and code execution behind a standardized interface.',
    },
  },
  {
    id: 24,
    floor: 3,
    correctIndex: 2,
    ja: {
      question: 'MCPでAIが読み取れる静的データ（ファイル・URL・DBの中身など）を提供する仕組みは？',
      options: ['ツール', 'サンプリング', 'リソース（Resources）', 'プロンプトテンプレート'],
      explanation: 'MCPのResourcesはファイルやURLなどの静的・半静的なデータをAIが参照できる形で提供します。Toolsが「実行」であるのに対し、Resourcesは「データ参照」です。',
    },
    en: {
      question: 'What MCP feature provides static data (files, URLs, DB contents) that the AI can read?',
      options: ['Tools', 'Sampling', 'Resources', 'Prompt templates'],
      explanation: 'MCP Resources expose static or semi-static data like files and URLs for the AI to read. While Tools are for "execution", Resources are for "data access".',
    },
  },
  {
    id: 25,
    floor: 3,
    correctIndex: 0,
    ja: {
      question: '複数のAIエージェントが役割を分担して協力する構成を何と呼ぶ？',
      options: ['マルチエージェントシステム', 'シングルエージェントループ', 'RAGパイプライン', 'コンテキスト拡張'],
      explanation: 'マルチエージェントシステムでは専門化した複数のエージェントが分担・協調して複雑な問題を解決します。例：調査担当・執筆担当・検証担当の3エージェント構成。',
    },
    en: {
      question: 'What is a system where multiple AI agents share roles and collaborate called?',
      options: ['Multi-agent system', 'Single-agent loop', 'RAG pipeline', 'Context augmentation'],
      explanation: 'In a multi-agent system, specialized agents divide and coordinate to solve complex problems. For example: a research agent, a writing agent, and a verification agent.',
    },
  },
  {
    id: 26,
    floor: 3,
    correctIndex: 1,
    ja: {
      question: 'マルチエージェントシステムで各エージェントに指示を割り当てる役割を担うエージェントを何と呼ぶ？',
      options: ['ワーカーエージェント', 'オーケストレーターエージェント', 'スーパバイザー', 'ルーターモデル'],
      explanation: 'オーケストレーターは全体目標を把握し、各サブエージェント（ワーカー）にタスクを割り当てて結果を統合します。指揮者（conductor）とも呼ばれます。',
    },
    en: {
      question: 'In a multi-agent system, what is the agent that assigns tasks and coordinates other agents called?',
      options: ['Worker agent', 'Orchestrator agent', 'Supervisor', 'Router model'],
      explanation: 'The orchestrator understands the overall goal, assigns tasks to sub-agents (workers), and integrates results. It\'s sometimes called the "conductor".',
    },
  },
  {
    id: 27,
    floor: 3,
    correctIndex: 3,
    ja: {
      question: 'Claude Code（Anthropic社のCLIエージェント）が採用しているMCPサーバー接続設定ファイルはどこに置く？',
      options: ['~/.bashrc', '~/package.json', '~/.env', '~/.claude/claude.json または .mcp.json'],
      explanation: 'Claude CodeではMCPサーバーの設定を~/.claude/claude.jsonや.mcp.jsonに記述します。サーバー名・コマンド・引数を定義してプロジェクトに外部ツールを統合できます。',
    },
    en: {
      question: 'Where does Claude Code (Anthropic\'s CLI agent) store its MCP server connection configuration?',
      options: ['~/.bashrc', '~/package.json', '~/.env', '~/.claude/claude.json or .mcp.json'],
      explanation: 'Claude Code reads MCP server config from ~/.claude/claude.json or .mcp.json, where you define server names, commands, and args to integrate external tools.',
    },
  },
  {
    id: 28,
    floor: 3,
    correctIndex: 2,
    ja: {
      question: 'AIエージェントが人間の確認なしに自律的に実行できる範囲を制限する概念は？',
      options: ['コンテキストウィンドウ', 'RLHF', 'ヒューマン・イン・ザ・ループ', 'コンテキスト圧縮'],
      explanation: 'ヒューマン・イン・ザ・ループ（Human-in-the-loop）は重要な意思決定や危険な操作の前に人間の確認を挟む設計です。AIエージェントの安全な運用に欠かせません。',
    },
    en: {
      question: 'What concept limits how far an AI agent can act autonomously without human confirmation?',
      options: ['Context window', 'RLHF', 'Human-in-the-loop', 'Context compression'],
      explanation: 'Human-in-the-loop inserts human review before critical decisions or risky operations. It\'s essential for safe deployment of autonomous AI agents.',
    },
  },
  {
    id: 29,
    floor: 3,
    correctIndex: 0,
    ja: {
      question: 'MCPのTransport（通信方式）としてローカルプロセス間通信に使われる方式は？',
      options: ['stdio（標準入出力）', 'WebSocket', 'gRPC', 'REST/HTTP'],
      explanation: 'MCPのstdio transportはローカルサブプロセスとして起動したMCPサーバーと標準入出力経由で通信します。シンプルで設定が少なくローカルツールに最適です。',
    },
    en: {
      question: 'Which MCP transport method is used for local inter-process communication?',
      options: ['stdio (standard I/O)', 'WebSocket', 'gRPC', 'REST/HTTP'],
      explanation: 'The stdio transport communicates with an MCP server launched as a local subprocess via standard input/output. It\'s simple, minimal configuration, and ideal for local tools.',
    },
  },
  {
    id: 30,
    floor: 3,
    correctIndex: 1,
    ja: {
      question: 'Anthropicのエージェント管理API（/v1/agents）で複数セッションをまたいでエージェント状態を保持するものは？',
      options: ['コンテキストウィンドウ', 'セッション（Sessions）', 'ファインチューニングジョブ', 'MCPサーバー'],
      explanation: 'Anthropicのエージェント管理APIではSessionがエージェントの状態・メモリ・ツール履歴を複数ターンにわたって保持します。セッションIDで継続的な対話が可能です。',
    },
    en: {
      question: 'In Anthropic\'s agent management API (/v1/agents), what preserves agent state across multiple interactions?',
      options: ['Context window', 'Sessions', 'Fine-tuning job', 'MCP server'],
      explanation: 'In Anthropic\'s agent management API, a Session retains the agent\'s state, memory, and tool history across multiple turns, enabling continuous dialogue via a session ID.',
    },
  },
];

export function getQuestionsForFloor(floor: 1 | 2 | 3): Question[] {
  return questions.filter((q) => q.floor === floor);
}
