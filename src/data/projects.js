export const projects = [
  {
    "slug": "gold-of-historia",
    "title": "Gold of Historia",
    "category": "课程项目 / 文字类游戏",
    "date": "2026.10–2026.12",
    "tools": "Photoshop",
    "description": "2026.10–2026.12 课程项目，文字类游戏。",
    "role": "美术：使用 Photoshop 制作美术资产和绘制卡牌",
    "cover": "/media/gold-of-historia/cover.png",
    "video": "/media/gold-of-historia/preview.mp4",
    "gallery": [
    {
        "src": "/media/gold-of-historia/final-01.png",
        "caption": "最终效果 01"
    },
    {
        "src": "/media/gold-of-historia/final-02.png",
        "caption": "最终效果 02"
    },
    {
        "src": "/media/gold-of-historia/concept.png",
        "caption": "概念设计"
    },
    {
        "src": "/media/gold-of-historia/process-2d.png",
        "caption": "2D 制作过程"
    },
    {
        "src": "/media/gold-of-historia/process-3d.png",
        "caption": "3D 制作过程"
    }
]
  },
  {
    "slug": "arclighter",
    "title": "ArcLighter",
    "category": "MODELING / ANIMATION",
    "tools": "Maya · Mixamo · Unity",
    "description": "Ludum Dare 59 合作作品，72 小时完成并发布，Overall 第 74 名。",
    "role": "场景与角色模型、渲染、宣传图及 Unity 动画配置",
    "url": "https://ldjam.com/events/ludum-dare/59/arc-lighter"
  },
  {
    "slug": "in-crowd",
    "title": "In Crowd",
    "category": "GAME ART / 2D",
    "tools": "Unity · 2D",
    "description": "Global Game Jam 2026 合作作品，48 小时完成并发布。",
    "role": "CG、视觉设计、全部 2D 视觉资源与 Unity 动画效果",
    "url": "https://globalgamejam.org/games/2026/crowd-1"
  },
  {
    "slug": "heart-keys",
    "title": "Heart-Keys / 心·键",
    "category": "GAME ART / 3D",
    "tools": "Maya · Blender · Unity",
    "description": "Ludum Dare 58 合作作品，72 小时完成并发布，Overall 第 19 名。",
    "role": "场景与角色建模、UV、材质、动作绑定、渲染及 Unity 资产整合",
    "url": "https://ldjam.com/events/ludum-dare/58/heart-keys"
  },
  {
    "slug": "ue-tools",
    "title": "UE5 头像资产批处理",
    "category": "TOOLS / PIPELINE",
    "tools": "Python · Unreal Engine 5",
    "description": "编写 Python 编辑器脚本，将不同头像纹理与通用头像框组合，批量生成头像展示材质资产。",
    "role": "Python 编辑器脚本开发"
  },
  {
    "slug": "capture",
    "title": "多视角数据采集",
    "category": "TOOLS / PIPELINE",
    "tools": "Blender · Python · iCity · Shot Cam",
    "description": "面向 Gaussian Splatting，搭建程序化城市场景，自动布置摄像机、批量渲染并导出图像。单批次可自动输出 24 张图像。",
    "role": "合作项目：程序化场景与自动采集技术实现"
  },
  {
    "slug": "clip",
    "title": "素材归档与检索",
    "category": "TOOLS / PIPELINE",
    "tools": "CLIP · Eagle",
    "description": "开发基于 CLIP 图文相似度的初步打标插件，并制作 Eagle 插件，辅助生成素材归档与检索。",
    "role": "插件开发"
  }
];

const english = [
  {
    "title": "Gold of Historia",
    "category": "COURSE PROJECT / TEXT-BASED GAME",
    "description": "A text-based game developed as a course project, October–December 2026.",
    "role": "Artist: created art assets and illustrated cards using Photoshop",
    "gallery": [
    {
        "src": "/media/gold-of-historia/final-01.png",
        "caption": "Final result 01"
    },
    {
        "src": "/media/gold-of-historia/final-02.png",
        "caption": "Final result 02"
    },
    {
        "src": "/media/gold-of-historia/concept.png",
        "caption": "Concept design"
    },
    {
        "src": "/media/gold-of-historia/process-2d.png",
        "caption": "2D process"
    },
    {
        "src": "/media/gold-of-historia/process-3d.png",
        "caption": "3D process"
    }
]
  },
  {
    "title": "ArcLighter",
    "description": "Ludum Dare 59 collaborative entry. Completed and released in 72 hours; ranked 74th Overall.",
    "role": "Environment and character models, rendering, promotional images and Unity animation setup"
  },
  {
    "title": "In Crowd",
    "description": "Global Game Jam 2026 collaborative entry, completed and released in 48 hours.",
    "role": "CG, visual design, all 2D visual assets and Unity animation effects"
  },
  {
    "title": "Heart-Keys",
    "description": "Ludum Dare 58 collaborative entry. Completed and released in 72 hours; ranked 19th Overall.",
    "role": "Environment and character modeling, UVs, materials, rigging, rendering and Unity asset integration"
  },
  {
    "title": "UE5 Asset Batch Processing",
    "description": "Developed Python editor scripts to combine avatar textures with a shared frame and batch-create avatar display material assets.",
    "role": "Python editor scripting"
  },
  {
    "title": "Multi-view Data Capture",
    "description": "Built procedural city scenes for Gaussian Splatting, automated camera placement and batch rendering, and exported 24 images per batch.",
    "role": "Collaborative project: procedural scenes and automated data capture"
  },
  {
    "title": "Asset Tagging & Retrieval",
    "description": "Developed a preliminary tagging plugin using CLIP image-text similarity and an Eagle plugin to assist with generated asset organization and retrieval.",
    "role": "Plugin development"
  }
];
export const getProjects = lang => projects.map((p,i)=>({...p,...(lang === "en" ? english[i] : {})}));
