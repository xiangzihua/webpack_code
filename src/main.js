import count from "./js/count";
import sum from "./js/sum";
// import { mul } from "./js/math";
// 想要webpack打包资源，必须引入资源
import "./css/iconfont.css";
import "./css/index.css";
import "./css/index.less";
import "./css/index.sass";
import "./css/index.scss";
import "./css/index.styl";

// console.log(mul(3, 3));
console.log(count(2, 1));
console.log(sum(1, 2, 3, 4, 5, 6));

if (module.hot) {
  // js模块不能做到热模块替换
  // 判断是否支持热模块替换功能
  // 接收这个count.js模块,如果这个模块发生变化,就只更新这个模块
  module.hot.accept("./js/count");
  module.hot.accept("./js/sum");

  // module.hot.accept("./js/count", function (count) { // 还可接收一个函数,一旦文件发生变化就调用这个函数,在函数里面可以做一些其他的事情
  //   const result1 = count(2, 1);
  //   console.log(result1);
  // });
  // module.hot.accept("./js/sum", function (sum) { // 还可接收一个函数,一旦文件发生变化就调用这个函数,在函数里面可以做一些其他的事情
  //   const result2 = sum(1, 2, 3, 4, 5, 6);
  //   console.log(result2);
  // });
}

document.getElementById("btn").onclick = function () {
  // eslint不能识别动态导入需要，需要额外追加配置
  /* webpackChunkName: "math" */ // webpack魔法命名 动态导入模块打包输出文件名  
  // 动态导入模块,会生成一个独立的js文件,文件名就是 webpackChunkName: "math" 后面的值
  import(/* webpackChunkName: "math" */ "./js/math")
    .then(({ mul }) => {
      console.log("模块加载成功", mul(3, 2));
    })
    .catch((err) => {
      console.log("模块加载失败", err);
    });
};
