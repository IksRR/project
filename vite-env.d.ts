// Type declarations for Node.js built-in modules
declare module 'path' {
  export function resolve(...paths: string[]): string;
  // Add other path methods as needed
}

declare module 'url' {
  export function fileURLToPath(url: string | URL): string;
  // Add other url methods as needed
}

// Type declarations for vite and related plugins
declare module 'vite' {
  import { Plugin } from 'vite';

  export function defineConfig(config: UserConfig): UserConfig;
  export interface UserConfig {
    plugins?: Plugin[];
    resolve?: {
      alias?: Record<string, string>;
    };
    assetsInclude?: string[];
    base?: string;
    publicDir?: string;
    build?: {
      outDir?: string;
      assetsDir?: string;
      emptyOutDir?: boolean;
      rollupOptions?: any;
    };
    server?: {
      port?: number;
      open?: boolean;
      proxy?: Record<string, string>;
    };
    preview?: {
      port?: number;
      open?: boolean;
    };
    optimizeDeps?: {
      include?: string[];
      exclude?: string[];
    };
    css?: {
      modules?: boolean;
      postcss?: any;
    };
    json?: {
      namedExports?: boolean;
      stringify?: boolean;
    };
    esbuild?: {
      jsxFactory?: string;
      jsxFragment?: string;
    };
    worker?: {
      format?: string;
    };
  }

  export interface Plugin {
    name: string;
    enforce?: 'pre' | 'post';
    apply?: 'serve' | 'build';
    config?: (config: UserConfig) => UserConfig | void;
    configResolved?: (config: UserConfig) => void;
    configureServer?: (server: any) => void;
    transformIndexHtml?: {
      enforce?: 'pre' | 'post';
      transform?: (html: string, ctx: any) => string | Promise<string>;
    };
    handleHotUpdate?: (ctx: any) => any[];
    resolveId?: (id: string) => string | null | Promise<string | null>;
    load?: (id: string) => string | null | Promise<string | null>;
    transform?: (code: string, id: string) => string | null | Promise<string | null>;
  }
}

declare module '@tailwindcss/vite' {
  function tailwindcss(): any;
  export default tailwindcss;
}

declare module '@vitejs/plugin-react' {
  function react(): any;
  export default react;
}
