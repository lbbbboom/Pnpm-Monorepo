import typescript from 'rollup-plugin-typescript2';
import resolve from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';

export default {
  input: 'src/index.tsx', // 你的 TSX 文件入口
  output: {
    file: 'dist/my-component.umd.js', // 输出的 UMD 文件
    format: 'umd', // 打包成 UMD 格式
    name: 'MyComponent', // UMD 全局变量名称
    globals: {
      react: 'React', // 如果你依赖 React，指定全局变量名称
      'react-dom': 'ReactDOM' // 同样，ReactDOM 的全局变量
    }
  },
  external: ['react', 'react-dom'], // 排除 react 和 react-dom 依赖（它们不需要打包进你的文件）
  plugins: [
    resolve(),
    commonjs(),
    typescript({ tsconfig: './tsconfig.json' }) // 使用 TypeScript 插件
  ]
};
