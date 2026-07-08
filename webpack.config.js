const path = require('path')
module.exports = {
  // 入口
  entry: './src/main.js',
  // 输出
  output: {
    // path: 文件输出目录，必须是绝对路径
    // path.resolve()方法返回一个绝对路径
    // __dirname:当前文件所在目录
    path: path.resolve(__dirname, 'dist'),
    filename: 'static/js/main.js'
  },
  // 加载器
  module: {
    rules: [
      {
        test: /\.css$/i, //  只检查.css文件
        use: [ // 执行顺序：从右到左执行(从下到上)
          'style-loader',  // 将js中css通过创建style标签添加到html文件中生效
          'css-loader' // 将css资源编译成CommonJS的模块插入到js中
        ]
      },
      {
        test: /\.less$/i, //  只检查.less文件
        use: [ // 执行顺序：从右到左执行(从下到上)
          'style-loader',  // 将js中css通过创建style标签添加到html文件中生效
          'css-loader', // 将css资源编译成CommonJS的模块插入到js中
          'less-loader' // 将less资源编译成css
        ]
      },
      {
        test: /\.s[ac]ss$/i, //  只检查.s[ac]ss文件
        use: [ // 执行顺序：从右到左执行(从下到上)
          'style-loader',  // 将js中css通过创建style标签添加到html文件中生效
          'css-loader', // 将css资源编译成CommonJS的模块插入到js中
          'sass-loader' // 将s[ac]ss资源编译成css
        ]
      },
      {
        test: /\.styl$/i, //  只检查.styl文件
        use: [
          'style-loader',  // 将js中styl通过创建style标签添加到html文件中生效
          'css-loader', // 将css资源编译成CommonJS的模块插入到js中
          'stylus-loader' // 将styl资源编译成css
        ]
      },
      {
        test: /\.(png|jpe?g|gif|webp)$/,
        type: 'asset',
        parser: {
          dataUrlCondition: {
            maxSize: 10 * 1024  // 小于10kb的图片，会被转成base64编码
          }
        },
        generator: {
          // 将图片文件输出到 static/imgs 目录中
          // 将图片文件命名 [hash:8][ext][query]
          // [hash:8]: hash取值8位
          // [ext]: 使用之前的文件扩展名
          // [query]: 添加之前的query参数
          filename: 'static/imgs/[hash:8][ext][query]'
        }
      }
    ]
  },
  // 插件
  plugins: [],
  // 模式
  mode: 'development'
}