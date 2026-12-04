import count from "./js/count";
import sum from "./js/sum";
// 想要webpack打包资源，必须引入资源
import "./css/iconfont.css";
import "./css/index.css";
import "./css/index.less";
import "./css/index.sass";
import "./css/index.scss";
import "./css/index.styl";

console.log(count(2, 1));
console.log(sum(1, 2, 3, 4,5,6));
