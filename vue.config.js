const { defineConfig } = require("@vue/cli-service");

module.exports = defineConfig({
  transpileDependencies: true,
  css: {
    loaderOptions: {
      scss: {
        additionalData: `
          @use "@/styles/variables.scss" as *;
          @use "@/styles/mixins.scss" as *;
        `,
      },
      postcss: {
        postcssOptions: {
          plugins: [
            require("postcss-pxtorem")({
              rootValue: 37.5,           // 与 amfe-flexible 保持一致：375 设计稿 / 10
              propList: ["*", "!border*"], // 转换所有 px，但排除 border
              selectorBlackList: [".norem"], // 添加 .norem 类名的元素不转换
            }),
          ],
        },
      },
    },
  },
});
