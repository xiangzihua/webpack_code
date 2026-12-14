module.exports = {
  // 继承 Eslint 规则
  extends: ["eslint:recommended"],
  env: {
    node: true, // 开启node中全局变量
    browser: true, // 开启浏览器中全局变量
  },
  parserOptions: {
    // ecmaVersion: 6, // 解析ES6语法
    // sourceType: "module", // 解析ES6模块化语法
    ecmaVersion: "latest", // 解析最新的ES语法
    sourceType: "module", // 解析ES6模块化语法
  },
  rules: {
    "no-var": "error", // 不能使用var声明变量
  },
  plugins: ["import"], // 解决动态导入语法
};
