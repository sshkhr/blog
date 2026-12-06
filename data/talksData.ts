interface Talk {
  title: string
  venue: string
  year: number
  imgSrc?: string | string[]
  youtubeURL?: string
  videoURL?: string // a recording hosted somewhere other than YouTube
  slidesURL?: string
  githubURL?: string
  codeURL?: string // code that isn't on GitHub, e.g. a Colab notebook
  articleURL?: string // a write-up of the talk
  websiteURL?: string
  summary: string
}

const talksData: Talk[] = [
  {
    title: 'Recursive Self-Improvement on a Budget',
    venue: 'MLOps World North',
    year: 2026,
    imgSrc: [
      '/static/images/talks/mlops-north-logo.png',
      '/static/images/talks/2026-rsi-on-a-budget.webp',
    ],
    slidesURL: '/static/talks/rsi-on-a-budget.pdf',
    summary:
      "Gave a talk in the Recursive Self-Improvement track on where self-improving AI really stands, and what's possible on a small budget: agents that rewrite their own prompts, memory, and tools for a few dollars a run, and small models retrained on their own logs. At every budget, a system only gets better at what you can check.",
  },
  {
    title: 'Transformer Accounting',
    venue: 'Toronto Machine Learning Systems Group',
    year: 2026,
    imgSrc: [
      '/static/images/talks/tmlsg-logo.webp',
      '/static/images/talks/2026-transformer-accounting.webp',
    ],
    slidesURL:
      'https://docs.google.com/presentation/d/1qZgylvYNTyl4MlsgnPuCY7U-obzz0K3x85SxHDRY9AI/edit?usp=sharing',
    websiteURL: 'https://luma.com/91k6tym8',
    summary:
      "Ran an interactive, bring-your-laptop lecture on transformer math: counting a model's parameters, then working out what they cost in training data, compute, memory, and GPU time, with one thread on sharded training and one on inference.",
  },
  {
    title: 'An Overview of Post-training of Large Language Models and Agents',
    venue: 'East Carolina University, Computer Science Seminar',
    year: 2026,
    imgSrc: [
      '/static/images/talks/ecu-cs-logo.png',
      '/static/images/talks/2026-ecu-post-training.webp',
    ],
    videoURL: 'https://cs.ecu.edu/sartipik16/CSseminar/Recordings/MrShekhar16Oct2026.mp4',
    slidesURL: 'https://cs.ecu.edu/sartipik16/CSseminar/Speakers/2026-10-16-Shekhar/Slides.pdf',
    websiteURL: 'https://cs.ecu.edu/sartipik16/CSseminar/',
    summary:
      "Gave an invited seminar on how post-training turns pretrained LLMs into assistants and agents, from supervised finetuning and distillation to reward modeling and RL with verifiable rewards, and what's achievable on an academic or individual budget compared with a frontier lab.",
  },
  {
    title: 'The State of Post-Training Systems: Async RL and On-Policy Distillation',
    venue: 'ML Systems Roundtable, Georgian × Bay Labs',
    year: 2026,
    imgSrc: [
      '/static/images/talks/georgian-tl-irl-roundtable.webp',
      '/static/images/talks/2026-post-training-systems.webp',
    ],
    articleURL: 'https://georgianailab.substack.com/p/the-state-of-post-training-systems',
    websiteURL: 'https://luma.com/tlirl-mlsys-roundtable',
    summary:
      'Presented a field survey of post-training systems at a roundtable hosted by Georgian and Bay Labs: async RL with verifiable rewards, on-policy distillation, the producer-consumer architecture the field converged on, and when to build your own stack versus buy one. Co-wrote the write-up of the discussion for the Georgian AI Lab blog.',
  },
  {
    title: 'Intro to GPUs and Kernels',
    venue: 'Toronto Machine Learning Systems Group',
    year: 2026,
    imgSrc: [
      '/static/images/talks/tmlsg-logo.webp',
      '/static/images/talks/2026-intro-to-kernels.webp',
    ],
    slidesURL:
      'https://docs.google.com/presentation/d/1LIZT5MUPKsddKgVCGyPTVvJirAFzaUf2iOYLzvLDvnQ/edit?usp=drivesdk',
    codeURL:
      'https://colab.research.google.com/drive/1r-MZDj6nYe6LJEa6bLP8b1mTRO945q08?usp=sharing',
    websiteURL: 'https://luma.com/09b9k5qx',
    summary:
      'Ran a hands-on workshop on writing GPU kernels in Triton, a Python-like language that needs no CUDA experience. We covered how GPUs run programs, then wrote kernels live in a Colab notebook.',
  },
  {
    title: 'The State of Automatic Kernel Generation',
    venue: 'Toronto Machine Learning Systems Group',
    year: 2026,
    imgSrc: ['/static/images/talks/tmlsg-logo.webp', '/static/images/talks/2026-kernel-gen.webp'],
    slidesURL: '/static/talks/kernel-gen.html',
    websiteURL: 'https://luma.com/oai725c3',
    summary:
      "Gave a talk at the group's first meetup on whether AI can write correct and fast GPU kernels: what KernelBench measures, the reward hacks behind some early 100× speedup claims, the benchmarks and specialist models that followed, and what's still hard.",
  },
  {
    title: 'Energy-Based Models: From Basics to LLMs',
    venue: 'Toronto LLM Meetup',
    year: 2026,
    imgSrc: ['/static/talks/toronto-llm-meetup.avif', '/static/talks/classifier-ebm.png'],
    slidesURL: '/static/talks/ebm.html',
    articleURL: '/blog/ebm-talk',
    summary:
      'A whirlwind tour of energy-based models (EBMs) paradigms, from basics to modern LLM applications.',
  },
  {
    title: "Case Study: How Does DeepSeek's FlashMLA Speed up Inference",
    venue: 'Toronto Machine Learning Summit',
    year: 2025,
    imgSrc: '/static/images/talks/tmls-logo.png',
    youtubeURL: 'https://www.youtube.com/watch?v=KnaT7utCvl8',
    slidesURL:
      'https://docs.google.com/presentation/d/1r8hnsOp6EOYgkhmn-hlJLwXLqvPiIyVEZHtyQzdoWUU/edit?usp=sharing',
    summary:
      'Gave a talk in the Inference Scaling track on how the Flash Multi-Head Latent Attention algorithm for NVIDIA Hopper GPUs works.',
  },
  {
    title:
      'Scaling Large Language Models: Getting Started with Large-Scale Parallel Training of LLMs',
    venue: 'TMLS Workshop',
    year: 2025,
    imgSrc: '/static/images/talks/tmls-logo.png',
    youtubeURL: 'https://www.youtube.com/watch?v=wC_2dO2lKWk',
    githubURL: 'https://github.com/sshkhr/MinText',
    summary:
      'Conducted a workshop on distributed training (data parallelism, FSDP, Tensor Parallelism) of Large Language Models (LLMs) using the MinText JAX library I wrote.',
  },
  {
    title: "A Practitioner's Guide to Safeguarding Your LLM Applications",
    venue: 'Toronto Machine Learning Summit',
    year: 2024,
    imgSrc: '/static/images/talks/tmls-logo.png',
    youtubeURL: 'https://www.youtube.com/watch?v=NMYIj1U8DRM',
    slidesURL:
      'https://docs.google.com/presentation/d/1mpyrzLCw1aqfBZtVxVJhBcnDp4iCgL0Woo4YcNa1yaM/',
    githubURL: 'https://github.com/sshkhr/safeguarding-llms',
    summary:
      'Conducted workshop to explore safeguarding of Large Language Models (LLMs) in production for data scientists, researchers, and CTOs.',
  },
  {
    title: 'Implementing Structure Mapping in Deep Learning Models for Abstract Reasoning',
    venue: 'Analogical Minds Seminar Spring Series',
    year: 2022,
    imgSrc: '/static/images/talks/analogy-logo.png',
    youtubeURL: 'https://www.youtube.com/watch?v=v5al6mJKrHQ',
    summary:
      'Presented seminar on my paper Neural Structure Mapping (NSM) for systematic analogical reasoning to an audience of cognitive scientists, psychologists, and computer scientists.',
  },
  {
    title: 'Breaking into AI: Industry Speaker Panel',
    venue: 'University of Toronto Machine Intelligence Unit Panel',
    year: 2021,
    imgSrc: '/static/images/talks/utmist-logo.svg',
    youtubeURL: 'https://www.youtube.com/watch?v=y_JF5-adrCY&t=243s',
    slidesURL: 'https://utmist.gitlab.io/events/breaking-into-ai/',
    summary:
      'Appeared on a panel to educate University of Toronto undergraduate students about the different career avenues available to pursue within Artificial Intelligence',
  },
]

export default talksData
