import { Login } from "@/api/interface/index";
import authMenuList from "@/assets/json/authMenuList.json";
import authButtonList from "@/assets/json/authButtonList.json";
import http from "@/api";

// 用户登录
export const loginApi = (params: Login.ReqLoginForm) => {
  return http.post(
    `/user/login`,
    {
      userAccount: params.username,
      userPassword: params.password
    },
    { loading: false }
  );
};

// 获取动态菜单 (精准提取 .data 数组)
export const getAuthMenuListApi = () => {
  return Promise.resolve({ data: authMenuList.data });
};

// 获取按钮权限
export const getAuthButtonListApi = () => {
  // 兼容直接是数组或包裹了 data 的情况
  return Promise.resolve({ data: authButtonList.data || authButtonList });
};

// 恢复退出登录接口 (解决 Avatar.vue 崩溃白屏)
export const logoutApi = () => {
  return Promise.resolve({ data: {} });
};
