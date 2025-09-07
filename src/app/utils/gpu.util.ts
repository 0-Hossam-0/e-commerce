export const getGpu = (): string | undefined => {
  if (typeof document === 'undefined') return undefined;

  try {
    const canvas = document.createElement('canvas');
    const gl = (canvas.getContext('webgl') ||
      canvas.getContext('experimental-webgl')) as WebGLRenderingContext | null;
    if (!gl) return undefined;

    const dbgExt = gl.getExtension('WEBGL_debug_renderer_info');
    if (dbgExt) {
      const renderer = gl.getParameter((dbgExt as any).UNMASKED_RENDERER_WEBGL);
      const vendor = gl.getParameter((dbgExt as any).UNMASKED_VENDOR_WEBGL);
      if (renderer || vendor)
        return `${vendor ?? 'unknown'} - ${renderer ?? 'unknown'}`;
    }

    const rendererFallback = gl.getParameter(gl.RENDERER);
    const vendorFallback = gl.getParameter(gl.VENDOR);
    if (rendererFallback || vendorFallback)
      return `${vendorFallback ?? 'unknown'} - ${
        rendererFallback ?? 'unknown'
      }`;

    return undefined;
  } catch {
    return undefined;
  }
};
