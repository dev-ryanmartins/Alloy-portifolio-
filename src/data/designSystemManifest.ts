import { CatalogItem } from './catalogTypes';
import {
  getBubbleMaterialPbr,
  getFrameMaterialPbr,
  getBorderMaterialPbr,
  getRarityGlowOpacity,
  PbrMaterialSpec,
} from './materialPbrConfig';
import {
  CosmeticBundleConfig,
  getCosmeticBundleForItem,
} from './profileCosmeticsConfig';
import { GraphicsFxConfig, getBubbleFxConfig, getFrameFxConfig } from './graphicsFxConfig';

export interface RenderPipelineStage {
  id: 'surface-houdini' | 'particle-canvas' | 'webgl-shader' | 'svg-pbr-relief' | 'motion-gsap-smil';
  order: number;
  engine: string;
  compositorSafe: boolean;
}

export interface DesignArchitectureNode {
  itemId: string;
  category: CatalogItem['category'];
  material: PbrMaterialSpec;
  fx: GraphicsFxConfig;
  bundle: CosmeticBundleConfig;
  glowIntensity: number;
  stages: RenderPipelineStage[];
}

export const DESIGN_SYSTEM_PIPELINE: readonly RenderPipelineStage[] = [
  {
    id: 'surface-houdini',
    order: 1,
    engine: 'CSS Houdini @property + Multi-Layer PBR Shadow Tokens',
    compositorSafe: true,
  },
  {
    id: 'particle-canvas',
    order: 2,
    engine: 'HTML5 Canvas Phyllotaxis Procedural Particle System',
    compositorSafe: true,
  },
  {
    id: 'webgl-shader',
    order: 3,
    engine: 'WebGL GLSL Blinn-Phong + Schlick Fresnel & FBM Caustics',
    compositorSafe: true,
  },
  {
    id: 'svg-pbr-relief',
    order: 4,
    engine: 'SVG Native Lighting Filters & Parametric Vector Symmetry',
    compositorSafe: true,
  },
  {
    id: 'motion-gsap-smil',
    order: 5,
    engine: 'GSAP Hardware Transforms + Declarative SVG SMIL Glints',
    compositorSafe: true,
  },
];

export function resolveItemDesignArchitecture(item: CatalogItem): DesignArchitectureNode {
  const bundle = getCosmeticBundleForItem(item);
  const material = item.frameVariant
    ? getFrameMaterialPbr(item.frameVariant)
    : item.borderVariant
      ? getBorderMaterialPbr(item.borderVariant)
      : item.bubbleVariant
        ? getBubbleMaterialPbr(item.bubbleVariant)
        : getBorderMaterialPbr(bundle.borderVariant);

  const fx = item.frameVariant
    ? getFrameFxConfig(item.frameVariant)
    : item.bubbleVariant
      ? getBubbleFxConfig(item.bubbleVariant)
      : bundle.fx;

  return {
    itemId: item.id,
    category: item.category,
    material,
    fx,
    bundle,
    glowIntensity: getRarityGlowOpacity(item.rarity),
    stages: [...DESIGN_SYSTEM_PIPELINE],
  };
}
