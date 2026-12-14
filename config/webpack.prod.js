const os = require("os"); // node核心模块，直接使用，提供操作系统相关的方法
const path = require("path");
const ESLintPlugin = require("eslint-webpack-plugin");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const CssMinimizerPlugin = require("css-minimizer-webpack-plugin");
const TerserWebpackPlugin = require("terser-webpack-plugin");
const ImageMinimizerPlugin = require("image-minimizer-webpack-plugin");
const PreloadWebpackPlugin = require("@vue/preload-webpack-plugin");

// cpu核数
const threads = os.cpus().length;

// 用来获取处理样式的loader
function getStyleLoader(pre) {
  return [
    // 执行顺序：从右到左执行(从下到上)
    MiniCssExtractPlugin.loader, // 将css提取成单独文件
    "css-loader", // 将css资源编译成CommonJS的模块插入到js中
    {
      loader: "postcss-loader",
      options: {
        postcssOptions: {
          plugins: [
            "postcss-preset-env", // 能解决大多数样式兼容性问题
          ],
        },
      },
    },
    pre,
  ].filter(Boolean);
}
module.exports = {
  // 入口
  entry: "./src/main.js",
  // 输出
  output: {
    // path: 文件输出目录，必须是绝对路径
    // path.resolve()方法返回一个绝对路径
    // __dirname: nodejs的变量  代表当前文件的文件夹所在目录
    path: path.resolve(__dirname, "../dist"), // 绝对路径
    // 入口文件打包输出文件名
    filename: "static/js/[name].[contenthash:8].js",
    // 给打包输出的其他文件命名
    chunkFilename: "static/js/[name].[contenthash:8].js",
    // 图片、字体等通过type:asset处理资源命名方式(注意hash)
    assetModuleFilename: "static/media/[hash:10][ext][query]",
    // 自动清空上次 打包目录
    // 原理：在打包前，将path整个目录内容清空，再打包
    clean: true,
  },
  // 加载器
  module: {
    rules: [
      {
        // 每个文件只能被其中一个loader配置处理
        oneOf: [
          {
            test: /\.css$/i, //  只检查.css文件
            use: getStyleLoader(),
          },
          {
            test: /\.less$/i, //  只检查.less文件
            use: getStyleLoader("less-loader"), // 将less资源编译成css
          },
          {
            test: /\.s[ac]ss$/i, //  只检查.s[ac]ss文件
            use: getStyleLoader("sass-loader"), // 将s[ac]ss资源编译成css
          },
          {
            test: /\.styl$/i, //  只检查.styl文件
            use: getStyleLoader("stylus-loader"), // 将styl资源编译成css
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
        "../node_modules/.cache/eslintcache", // 缓存文件路径
      ),
      threads, // 开启多进程和设置进程数量
    }),
    new HtmlWebpackPlugin({
      // 模板：以public/index.html文件创建新的html文件
      // 新的html文件特点：1.结构和原来一致 2.自动引入打包输出的资源
      template: path.resolve(__dirname, "../public/index.html"),
    }),
    // 提取css成单独文件
    new MiniCssExtractPlugin({
      filename: "static/css/[name].[contenthash:8].css", // 提取的css文件输出到static/css目录中
      chunkFilename: "static/css/[name].[contenthash:8].chunk.css", // 动态导入模块打包输出文件名
    }),
    new PreloadWebpackPlugin({
      // rel: "preload",
      // as: "script",
      rel: "prefetch",
    }),
    // // 压缩图片
    // new ImageMinimizerPlugin({
    //   minimizer: {
    //     implementation: ImageMinimizerPlugin.imageminGenerate,
    //     options: {
    //       plugins: [
    //         ["gifsicle", { interlaced: true }],
    //         ["jpegtran", { progressive: true }],
    //         ["optipng", { optimizationLevel: 5 }],
    //         [
    //           "svgo",
    //           {
    //             plugins: [
    //               "preset-default",
    //               "prefixIds",
    //               {
    //                 name: "sortAttrs",
    //                 params: {
    //                   xmlnsOrder: "alphabetical",
    //                 },
    //               },
    //             ],
    //           },
    //         ],
    //       ],
    //     },
    //   },
    // }),
  ],
  optimization: {
    //optimization ：打包优化配置
    // 压缩操作
    minimizer: [
      // 压缩css
      new CssMinimizerPlugin(),
      // 压缩js
      new TerserWebpackPlugin({
        parallel: threads, // 开启多进程和设置进程数量
      }),
      // 压缩图片
      // new ImageMinimizerPlugin({
      //   minimizer: {
      //     implementation: ImageMinimizerPlugin.imageminGenerate,
      //     options: {
      //       plugins: [
      //         ["gifsicle", { interlaced: true }],
      //         ["jpegtran", { progressive: true }],
      //         ["optipng", { optimizationLevel: 5 }],
      //         [
      //           "svgo",
      //           {
      //             plugins: [
      //               "preset-default",
      //               "prefixIds",
      //               {
      //                 name: "sortAttrs",
      //                 params: {
      //                   xmlnsOrder: "alphabetical",
      //                 },
      //               },
      //             ],
      //           },
      //         ],
      //       ],
      //     },
      //   },
      // }),
    ],
    // 代码分割配置
    splitChunks: {
      chunks: "all",
      // 其他都用默认值
    },
    runtimeChunk: {
      name: (entrypoint) => `runtime~${entrypoint.name}`,
    },
  },
  // 模式
  mode: "production", // production开发模式，production生产模式
  devtool: "source-map", // 生产环境下使用source-map
};
