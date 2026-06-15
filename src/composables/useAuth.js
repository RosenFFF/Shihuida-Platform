import { computed } from "vue";
import { useRouter } from "vue-router";
import { useHomeStore } from "@/stores/home";

/**
 * 用户认证组合式函数
 * 集中管理登录拦截、跳转逻辑——任何组件需要鉴权时直接调用
 */
export function useAuth() {
  const store = useHomeStore();
  const router = useRouter();

  const isLoggedIn = computed(() => store.isLoggedIn);
  const user = computed(() => store.user);

  /**
   * 要求登录——未登录则跳转登录页，登录后自动回到当前页
   * @param {string} redirectPath 登录后回到的路径，默认取当前路由
   * @returns {boolean} true=已登录可继续，false=已跳转登录页
   */
  function requireLogin(redirectPath) {
    if (store.isLoggedIn) return true;
    const redirect = redirectPath || router.currentRoute.value.fullPath;
    router.push({ path: "/login", query: { redirect } });
    return false;
  }

  /** 登录 */
  function login(phone) {
    store.login(phone);
  }

  /** 注册 */
  function register(phone, nickname) {
    store.register(phone, nickname);
  }

  /** 登出 */
  function logout() {
    store.logout();
  }

  return {
    isLoggedIn,
    user,
    requireLogin,
    login,
    register,
    logout,
  };
}
