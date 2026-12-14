const os = require("os"); // node核心模块，直接使用，提供操作系统相关的方法
const path = require("path");
const ESLintPlugin = require("eslint-webpack-plugin");
const HtmlWebpackPlugin = require("html-webpack-plugin");
// cpu核数
const threads = os.cpus().length;

// devtool: 开发者调试工具
// devtoolL: cheap-module-source-map  构建行的映射
// devtoolL: source-map  构建行和列的映射
// source-map技术: 源代码映射技术 是一个用来生成源代码与构建后代码————映射的文件的方案(源代码和构建后的代码映射的一个map文件的一个技术,用来增强开发和生产环境的开发调试体验)

module.exports = {
  // 入口
  entry: "./src/main.js", // 相对路径(运行代码的目录(在根目录下运行),)
  // 输出
  output: {
    // path: 文件输出目录，必须是绝对路径
    // 开发模式没有输出
    path: undefined,
    // 入口文件打包输出文件名
    filename: "static/js/[name].js",
    // 给打包输出的其他文件命名
    chunkFilename: "static/js/[name].chunk.js",
    // 图片、字体等通过type:asset处理资源命名方式(注意hash)
    assetModuleFilename: "static/media/[hash:10][ext][query]",
  },
  // 加载器
  module: {
    rules: [
      {
        oneOf: [
          // 每个文件只能被其中一个loader配置处理
          {
            test: /\.css$/i, //  只检查.css文件
            use: [
              // 执行顺序：从右到左执行(从下到上)
              "style-loader", // 将js中css通过创建style标签添加到html文件中生效
              "css-loader", // 将css资源编译成CommonJS的模块插入到js中
            ],
          },
          {
            test: /\.less$/i, //  只检查.less文件
            use: [
              // 执行顺序：从右到左执行(从下到上)
              "style-loader", // 将js中css通过创建style标签添加到html文件中生效
              "css-loader", // 将css资源编译成CommonJS的模块插入到js中
              "less-loader", // 将less资源编译成css
            ],
          },
          {
            test: /\.s[ac]ss$/i, //  只检查.s[ac]ss文件
            use: [
              // 执行顺序：从右到左执行(从下到上)
              "style-loader", // 将js中css通过创建style标签添加到html文件中生效
              "css-loader", // 将css资源编译成CommonJS的模块插入到js中
              "sass-loader", // 将s[ac]ss资源编译成css
            ],
          },
          {
            test: /\.styl$/i, //  只检查.styl文件
            use: [
              "style-loader", // 将js中styl通过创建style标签添加到html文件中生效
              "css-loader", // 将css资源编译成CommonJS的模块插入到js中
              "stylus-loader", // 将styl资源编译成css
            ],
          },
          {
            test: /\.(png|jpe?g|gif|webp|svg)$/,
            type: "asset",
            parser: {
              dataUrlCondition: {
                // 小于10kb的图片，会被转成base64编码
                // 优点：减少请求  缺点：体积会更大
                maxSize: 10 * 1024,
              },
            },
            // generator: {
            //   // 将图片文件输出到 static/imgs 目录中
            //   // 将图片文件命名 [hash:8][ext][query]
            //   // [hash:8]: hash取值8位
            //   // [ext]: 使用之前的文件扩展名
            //   // [query]: 添加之前的query参数
            //   filename: "static/imgs/[hash:10][ext][query]",
            // },
          },
          {
            // 处理字体图标资源和音视频资源
            test: /\.(ttf|woff2?|map3|map4|avi)$/,
            type: "asset/resource", // 对文件资源原封不动输出
            // generator: {
            //   // 将字体文件输出到 static/media 目录中
            //   filename: "static/media/[hash:10][ext][query]",
            // },
          },
          {
            test: /\.js$/, // 只检查.js文件
            // exclude 和 include 不能同时使用,选择其中一种就可以
            // exclude: /(node_modules)/, // 排除node_modules文件夹下的文件, 其他文件都处理
            include: path.resolve(__dirname, "../src"), // 只处理src下的文件, 其他文件都不处理
            use: [
              {
                loader: "thread-loader", // 开启多进程
                options: {
                  workers: threads, // 进程数量
                },
              },
              {
                loader: "babel-loader", // 用babel-loader处理.js文件
                options: {
                  sourceMap: true, // 开启source-map
                  cacheDirectory: true, // 开启babel缓存
                  cacheCompression: false, // 关闭缓存文件压缩
                  plugins: [
                    "@babel/plugin-transform-runtime", // 减少代码体积
                  ],
                },
              },
            ],
          },
        ],
      },
    ],
  },
  // 插件
  plugins: [
    new ESLintPlugin({
      context: path.resolve(__dirname, "../src"),
      exclude: "node_modules", // 默认值 排除node_modules文件夹下的文件
      cache: true, // 开启eslint缓存
      cacheLocation: path.resolve(
        __dirname,
        "../node_modules/.cache/eslintcache",
      ), // 缓存文件路径
      threads, // 开启多进程和设置进程数量
    }),
    new HtmlWebpackPlugin({
      // 模板：以public/index.html文件创建新的html文件
      // 新的html文件特点：1.结构和原来一致 2.自动引入打包输出的资源
      template: path.resolve(__dirname, "../public/index.html"),
    }),
  ],
  // 开发服务器：不会输出资源，在内存中编译打包的
  devServer: {
    host: "localhost", // 启动服务器域名
    port: "3000", // 启动服务器端口号
    open: true, // 自动打开浏览器
    hot: true, // 开启HMR功能(默认值)
  },
  // 模式
  mode: "development",
  devtool: "cheap-module-source-map", // 开发环境下使用cheap-module-source-map
};
