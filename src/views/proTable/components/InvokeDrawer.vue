<template>
  <el-drawer v-model="drawerVisible" :destroy-on-close="true" size="600px" title="⚡ 在线测试接口">
    <el-form label-width="90px">
      <el-form-item label="接口名称">
        <el-tag type="info">{{ drawerProps.row.name }}</el-tag>
      </el-form-item>
      <el-form-item label="接口地址">
        <el-input v-model="drawerProps.row.url" disabled>
          <template #prepend>{{ drawerProps.row.method }}</template>
        </el-input>
      </el-form-item>

      <el-form-item label="请求参数">
        <el-input v-model="requestParams" type="textarea" :rows="6" placeholder="请输入 JSON 格式的请求参数" />
      </el-form-item>

      <el-form-item>
        <el-button type="primary" :icon="Lightning" :loading="loading" @click="handleInvoke"> 发起调用 </el-button>
      </el-form-item>

      <el-divider content-position="left">✨ 响应结果</el-divider>

      <el-form-item label="返回数据">
        <el-input v-model="invokeResult" type="textarea" :rows="12" readonly placeholder="等待发起请求..." />
      </el-form-item>
    </el-form>
  </el-drawer>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { ElMessage } from "element-plus";
import { Lightning } from "@element-plus/icons-vue";
import { invokeInterfaceInfo } from "@/api/modules/interfaceInfo";

const drawerVisible = ref(false);
const loading = ref(false);
const drawerProps = ref<any>({ row: {} });

// 绑定的表单数据
const requestParams = ref("");
const invokeResult = ref("");

// 接收父组件传参
const acceptParams = (params: any) => {
  drawerProps.value = params;
  // 自动把接口自带的示例参数填进去，方便用户修改
  requestParams.value = params.row.requestParams || "";
  invokeResult.value = ""; // 清空上次的调用结果
  drawerVisible.value = true;
};

// 发起真实调用
const handleInvoke = async () => {
  if (!drawerProps.value.row.id) return;

  loading.value = true;
  try {
    const res = await invokeInterfaceInfo({
      id: drawerProps.value.row.id,
      userRequestParams: requestParams.value
    });

    if (res.data === undefined || res.data === null) {
      invokeResult.value = "后端未返回任何数据";
    } else if (typeof res.data === "object") {
      // 如果是对象，必须转成字符串才能赋给 string 类型的 ref
      invokeResult.value = JSON.stringify(res.data, null, 2);
    } else {
      // 强制转换为 string，确保类型安全
      invokeResult.value = String(res.data);
    }
    ElMessage.success("调用成功！");
  } catch (error: any) {
    // 如果调用失败，显示错误信息
    invokeResult.value = "调用异常：\n" + (error.message || "未知错误");
  } finally {
    loading.value = false;
  }
};

defineExpose({ acceptParams });
</script>
