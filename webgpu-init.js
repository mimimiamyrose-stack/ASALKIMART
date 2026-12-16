
import * as THREE from './node_modules/three/build/three.webgpu.js';

export async function createNativeRenderer(canvas) {
    if (!navigator.gpu) {
        throw new Error('WebGPU não está disponível neste navegador.');
    }

    const renderer = new THREE.WebGPURenderer({
        canvas,
        antialias: true,
        powerPreference: 'high-performance'
    });

    await renderer.init();

    return renderer;
}

export { THREE };
