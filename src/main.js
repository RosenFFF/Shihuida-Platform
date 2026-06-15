import "amfe-flexible";
import { createApp } from "vue";
import { createPinia } from "pinia";
import App from "./App.vue";
import "@/assets/reset.css";
import router from "@/router/index";
import ElementPlus from "element-plus";
import "element-plus/dist/index.css";
import zhCn from "element-plus/dist/locale/zh-cn.mjs";
import Vant from "vant";
import "vant/lib/index.css";

const app = createApp(App);

// Pinia — 全局状态管理
const pinia = createPinia();
app.use(pinia);

app.use(router);
app.use(ElementPlus, { locale: zhCn });
app.use(Vant);
app.mount("#app");
