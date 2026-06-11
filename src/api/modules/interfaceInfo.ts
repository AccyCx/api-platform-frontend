import http from "@/api";

// 获取接口列表 (对应后端的 /interfaceInfo/page)
export const getInterfaceInfoPage = (params: any) => {
  return http.get(`/interfaceInfo/page`, params);
};

// 发布接口 (Online)
export const onlineInterfaceInfo = (id: number) => {
  return http.post(`/interfaceInfo/${id}/online`);
};

// 下线接口 (Offline)
export const offlineInterfaceInfo = (id: number) => {
  return http.post(`/interfaceInfo/${id}/offline`);
};

// 删除接口 (Delete)
export const deleteInterfaceInfo = (id: number) => {
  return http.delete(`/interfaceInfo/${id}`);
};

// 新建接口
export const addInterfaceInfo = (params: any) => {
  return http.post(`/interfaceInfo`, params);
};

// 修改接口
export const updateInterfaceInfo = (params: any) => {
  return http.put(`/interfaceInfo`, params);
};

// 在线调用接口测试 (对应后端 /interfaceInfo/invoke)
export const invokeInterfaceInfo = (params: { id: number; userRequestParams: string }) => {
  return http.post(`/interfaceInfo/invoke`, params);
};

// 获取接口总览数据 (总数、发布数、下线数)
export const getInterfaceStatistics = () => {
  return http.get(`/interfaceInfo/statistics`);
};

// 获取调用次数 TOP 5 的接口
export const getTopInvokeInterfaces = () => {
  return http.get(`/interfaceInfo/top/invoke`);
};
